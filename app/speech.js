// The renderer sends 20 ms mono PCM16 blocks at the provider’s native rate.
function wave(data, rate = 24000) {
  const h = Buffer.alloc(44);
  h.write("RIFF");
  h.writeUInt32LE(data.length + 36, 4);
  h.write("WAVEfmt ", 8);
  h.writeUInt32LE(16, 16);
  h.writeUInt16LE(1, 20);
  h.writeUInt16LE(1, 22);
  h.writeUInt32LE(rate, 24);
  h.writeUInt32LE(rate * 2, 28);
  h.writeUInt16LE(2, 32);
  h.writeUInt16LE(16, 34);
  h.write("data", 36);
  h.writeUInt32LE(data.length, 40);
  return "data:audio/wav;base64," + Buffer.concat([h, data]).toString("base64");
}
function isLoud(data) {
  let power = 0;
  for (let i = 0; i < data.length; i += 2) power += data.readInt16LE(i) ** 2;
  return power > (data.length / 2) * 380 ** 2;
}
function noTranscript(client) {
  // Clear any provisional words so they don't look like an accepted command.
  client.partial?.("");
  if (client.missed) return client.missed();
  const message = "Whisper didn’t recognize a command. Try again or type it.";
  client.done(client.tr?.(message) ?? message);
}
// How long somebody can think in the middle of a sentence, in 20 ms blocks.
// Leave room to finish a sentence. Known commands can take the shorter path.
const thinkingBlocks = 60;
const onsetBlocks = 4;
function incomplete(text) {
  return (
    !text.trim() ||
    /\b(?:and|then|or|but|to|for|with|the|a|an|in|on|at|of|um+|uh+|so|because|if|from|into|my|your|that|this|by|about|please|like|erm)\b[\s,.!?…]*$/i.test(
      text,
    )
  );
}
function clearCommand(text) {
  return (
    !incomplete(text) &&
    /^(?:please )?(?:(?:open|launch|close|switch to|show me|summarize|describe|refresh|reload|minimize|maximize) (?:the )?[\p{L}\d]+(?: [\p{L}\d]+){0,4}|(?:stop|cancel|abort|never ?mind|quit|halt))[.!?]?$/iu.test(
      text.trim(),
    )
  );
}
const { classify } = require("./step-ledger");
function voiceSpeech(client, submit) {
  let paused = false,
    decoding;
  const speech = new Speech(
    () => {
      decoding?.abort();
      paused = !!(speech.recognize && client.pauseTask?.());
      if (!paused) client.interrupt();
      client.beginSpeech?.(paused);
      client.status("Listening…");
    },
    async (audio, pending) => {
      if (!paused) return submit(audio, pending);
      const controller = (decoding =
        pending?.controller ?? new AbortController());
      try {
        const text = await speech.transcript(audio, controller.signal, pending);
        if (controller.signal.aborted || client.closed) return;
        decoding = null;
        const outcome = classify(text || "");
        client.steer(outcome, text);
      } catch (error) {
        if (!controller.signal.aborted && !client.closed)
          client.fail(error.message);
      }
    },
    () => {
      if (!paused) client.prepare?.();
    },
    client.rate,
  );
  speech.cancelDecode = () => {
    decoding?.abort();
    decoding = null;
  };
  speech.trace = () => client.traceTurn?.();
  speech.prefetch = client.prefetch;
  return speech;
}
class Speech {
  constructor(start, submit, prepare, rate = 24000) {
    this.rate = rate;
    // With direct audio there are no words yet to tell if this is a whole
    // command. Only a known local shortcut can take the shorter path.
    this.pauseBlocks = thinkingBlocks;
    this.prepare = prepare;
    this.start = start;
    this.submit = submit;
    this.reset();
  }
  // `complete` says whether these words are a whole built-in command. It must
  // not act on them.
  useLocalTranscription(recognize, onPartial, complete = () => false) {
    this.pauseBlocks = 13;
    this.recognize = recognize;
    this.onPartial = onPartial;
    this.complete = complete;
  }
  discardTranscript() {
    this.pending?.controller.abort();
    this.pending = null;
  }
  discardPartial() {
    this.partialRequest?.controller.abort();
    this.partialRequest = null;
  }
  startPartial() {
    if (!this.onPartial || this.parts.length < 12 || this.parts.length > 150)
      return;
    const controller = new AbortController();
    const request = { controller };
    this.partialRequest = request;
    this.recognize(
      wave(Buffer.concat(this.parts), this.rate),
      controller.signal,
    )
      .then((text) => {
        if (this.partialRequest === request && text && text.trim())
          this.onPartial(text.trim());
      })
      .catch(() => {})
      .finally(() => {
        if (this.partialRequest === request) this.partialRequest = null;
      });
  }
  async decode(audio, signal) {
    const trace = this.trace?.();
    trace?.mark("whisper_start");
    try {
      return await this.recognize(audio, signal);
    } finally {
      if (!signal.aborted) trace?.mark("whisper_end");
    }
  }
  async transcript(audio, signal, pending) {
    if (pending) {
      const text = await pending.result;
      signal.throwIfAborted();
      const { error, last } = pending;
      // A timed-out clip already used the full Whisper budget. Other failures
      // get one more try.
      if (error && (last || error.cause?.name === "TimeoutError")) throw error;
      if (text || last) return text;
    }
    return this.decode(audio, signal);
  }
  // Turn what was said so far into text, on this computer only.
  hear(last) {
    const controller = new AbortController();
    const pending = { controller, last };
    this.pending = pending;
    pending.result = this.decode(
      wave(Buffer.concat(this.parts), this.rate),
      controller.signal,
    )
      .then(
        (text) => (pending.text = text),
        (error) => (pending.error = error),
      )
      .then(() => {
        pending.settled = true;
        if (this.pending === pending) this.decide();
        return pending.text;
      });
  }
  // The shortest pause is over. A whole command ends the request. Anything
  // else gives the speaker time to go on.
  decide() {
    if (this.quiet < this.pauseBlocks || this.loud) return;
    const { pending } = this;
    if (!pending) {
      // After a false endpoint, wait for the full pause instead of queuing
      // more guesses during dictation. end() submits the complete clip.
      if (this.decodeAt && this.attempts) return;
      return this.hear(true);
    }
    if (!pending.settled || pending.stale) return;
    const { text, error, last } = pending;
    if (text) {
      if (this.complete(text) && (!this.decodeAt || !incomplete(text)))
        this.end(true);
      else if (this.decodeAt && this.quiet >= 20 && clearCommand(text))
        this.end();
    } else if (this.decodeAt && !error) return;
    else if (last || error?.cause?.name === "TimeoutError") this.end();
    else this.hear(true);
  }
  end(command) {
    this.trace?.()?.mark("speech_end");
    this.trace?.()?.endpoint(this.quiet * 20);
    if (this.pending?.stale) this.discardTranscript();
    // The submitted turn now owns cancellation of the local request.
    const { pending } = this;
    this.pending = null;
    const audio = wave(Buffer.concat(this.parts), this.rate);
    this.reset();
    // Local transcription may still be running and may never need a picture.
    // Leave Stop in reach until the request actually asks for the screen.
    if (!this.recognize) this.prepare?.();
    this.submit(audio, pending);
  }
  reset() {
    this.prefetchBlocks = 4;
    this.discardTranscript();
    this.discardPartial();
    this.partialBlocks = 0;
    this.attempts = 0;
    this.parts = [];
    this.loud = 0;
    this.quiet = 0;
    this.active = false;
  }
  push(bytes) {
    const data = Buffer.from(bytes);
    if (data.length !== this.rate / 25) return;
    const loud = isLoud(data);
    this.parts.push(data);
    if (!this.active) {
      if (this.parts.length > 14) this.parts.shift();
      this.loud = loud ? this.loud + 1 : 0;
      if (this.loud >= onsetBlocks) {
        const prefix = this.parts;
        this.start();
        this.parts = prefix;
        this.active = true;
        this.partialBlocks = 0;
      }
    } else {
      this.loud = loud ? this.loud + 1 : 0;
      if (this.prefetch && ++this.prefetchBlocks % 18 === 0 && this.quiet < 13)
        this.prefetch();
      const limit = this.recognize ? thinkingBlocks : this.pauseBlocks;
      // Ignore brief noises in the middle of a pause. Near the end there
      // isn't time to distinguish a noise from the start of the next word,
      // so give the speaker the full pause again.
      const talking =
        loud &&
        (this.quiet < this.pauseBlocks ||
          this.loud >= onsetBlocks ||
          this.quiet >= limit - onsetBlocks);
      if (talking) this.discardTranscript();
      else if (loud && this.pending) this.pending.stale = true;
      if (!loud) this.discardPartial();
      if (talking && this.onPartial && !this.partialRequest) {
        this.partialBlocks++;
        if (this.partialBlocks >= 15) {
          this.partialBlocks = 0;
          this.startPartial();
        }
      }
      this.quiet = talking ? 0 : this.quiet + 1;
      // On a single decoder, use one final-quality request per pause.
      // A resumed sentence invalidates it just like any early transcript.
      if (this.quiet === this.decodeAt && !loud && !this.attempts) {
        this.attempts++;
        this.hear(true);
      }
      // Local capture and Whisper can start early. Keep every action and remote
      // request behind the end of speech. Limit repeat work on the local
      // server during longer dictation.
      if (
        this.recognize &&
        !this.decodeAt &&
        this.quiet === this.pauseBlocks - 7 &&
        this.parts.length <= 150 &&
        this.attempts < 2
      ) {
        this.attempts++;
        this.hear(false);
      }
      if ((!loud && this.quiet >= limit) || this.parts.length >= 1500)
        this.end();
      else if (this.recognize) this.decide();
    }
  }
}
module.exports = {
  voiceSpeech,
  clearCommand,
  Speech,
  wave,
  isLoud,
  noTranscript,
};
