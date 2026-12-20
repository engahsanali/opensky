const { executionProfile } = require("./profiles");
const telemetry = require("./telemetry");
const { spawn } = require("node:child_process");
const { fingerprint } = require("./capture-optimizer");
const { captureMetadata } = require("./coordinates");
const { createInterface } = require("node:readline");
const { homedir, tmpdir } = require("node:os");
const { join, dirname, delimiter, relative } = require("node:path");
const { existsSync, realpathSync } = require("node:fs");
const { validate, maxSteps, navigation, LocalCommands } = require("./commands");
const { View, desktopTool } = require("./zoom");
const { complete } = require("./complete");
const { ready, useWhisper } = require("./local-services");
const { instructions } = require("./realtime");
const { voiceSpeech, noTranscript } = require("./speech");
const { takeProviderEnvironment } = require("./providers");
const {
  connectorPath,
  discoverWindowsConnector,
  windowsConnectorPaths,
  managedMissing,
  missingComponents,
} = require("./connector");

function command() {
  const own = connectorPath();
  if (own && existsSync(own)) return [own, []];
  const win = process.platform === "win32";
  const desktopDirs = win ? windowsConnectorPaths() : [];
  const installed = win && discoverWindowsConnector(undefined, desktopDirs);
  if (installed) return [installed, []];
  const home = homedir();
  const folders = [
    join(home, ".local", "bin"),
    join(home, ".codex", "packages", "standalone", "current", "bin"),
    ...(win
      ? [join(process.env.APPDATA || home, "npm")]
      : [
          "/opt/homebrew/bin",
          "/usr/local/bin",
          "/Applications/Codex.app/Contents/Resources",
        ]),
    ...(process.env.PATH || "").split(delimiter),
  ];
  // Standalone CLI shims on PATH may resolve their own runtime. Never
  // mistake a partial desktop installation for one of those shims.

  const missing = win ? managedMissing() : [];
  for (const dir of folders.filter(Boolean)) {
    const file = join(dir, win ? "codex.exe" : "codex");
    if (existsSync(file)) {
      if (win && desktopDirs.some((root) => relative(root, dir) === ""))
        continue;
      const real = realpathSync(file);
      if (!real.endsWith(".js")) return [file, []];
      const node = join(dirname(file), "node");
      return [existsSync(node) ? node : "node", [real]];
    }
    const js = join(dir, "node_modules", "@openai", "codex", "bin", "codex.js");
    if (win && existsSync(js)) return ["node.exe", [js]];
  }
  if (win) {
    for (const dir of desktopDirs) {
      if (missingComponents(dir).length === 1)
        throw Error(
          "Codex connector is missing " + missingComponents(dir).join(", "),
        );
    }
  }
  if (missing.length)
    throw Error("Codex connector is missing " + missing.join(", "));
  throw Error(
    "Sign in with ChatGPT in Settings first. Opensky adds the Codex CLI for you.",
  );
}

class Server {
  constructor() {
    const [program, args] = command();
    const env = { ...process.env };
    takeProviderEnvironment(env);
    this.child = spawn(
      program,
      [
        ...args,
        "app-server",
        "--stdio",
        "-c",
        'model_provider="openai"',
        "-c",
        'web_search="disabled"',
        "-c",
        "features.shell_tool=false",
        "-c",
        "features.apps=false",
      ],
      {
        env,
        cwd: tmpdir(),
        windowsHide: true,
        stdio: ["pipe", "pipe", "ignore"],
      },
    );
    this.pending = new Map();
    this.seq = 0;
    this.child.once("error", () =>
      this.close("Could not launch Codex. Check the CLI installation."),
    );
    this.child.once("exit", () =>
      this.close("Codex stopped. Update the Codex CLI and retry."),
    );
    this.child.stdin.on("error", () =>
      this.close("Lost the connection to Codex."),
    );
    createInterface({ input: this.child.stdout }).on("line", (line) => {
      if (this.closed) return;
      let msg;
      try {
        msg = JSON.parse(line);
      } catch {
        return;
      }
      if (!msg || typeof msg !== "object") return;
      if (msg.method) {
        if (msg.id != null && msg.method !== "item/tool/call") {
          this.send({
            id: msg.id,
            error: { code: -32601, message: "Unsupported request" },
          });
          return;
        }
        // readline can deliver several lines before an await resumes. Let
        // the preceding turn/start response bind its ID before dispatching
        // the next line. receive still checks the live turn and thread.
        queueMicrotask(() => {
          if (!this.closed) this.onEvent?.(msg);
        });
      } else this.pending.get(msg.id)?.(msg);
    });
  }
  send(msg) {
    if (!this.closed) this.child.stdin.write(JSON.stringify(msg) + "\n");
  }
  request(method, params = {}) {
    if (this.closed) return Promise.reject(Error("Codex disconnected."));
    return new Promise((resolve, reject) => {
      const id = ++this.seq;
      const timer = setTimeout(
        () =>
          this.pending.get(id)?.({
            error: { message: "Codex timed out during " + method },
          }),
        30000,
      );
      this.pending.set(id, (msg) => {
        clearTimeout(timer);
        this.pending.delete(id);
        if (msg.error)
          reject(Error(msg.error.message || "Codex request failed."));
        else resolve(msg.result);
      });
      this.send({ id, method, params });
    });
  }
  async account() {
    await this.request("initialize", {
      clientInfo: {
        name: "opensky",
        title: "Opensky",
        version: require("../package.json").version,
      },
      capabilities: { experimentalApi: true },
    });
    this.send({ method: "initialized", params: {} });
    const res = await this.request("account/read", {
      refreshToken: false,
    });
    return res?.account?.type === "chatgpt";
  }
  close(message) {
    if (this.closed) return;
    this.closed = true;
    for (const reject of this.pending.values())
      reject({ error: { message: message || "Cancelled" } });
    this.child.stdin.end();
    this.child.kill();
    if (message) this.onError?.(message);
  }
}

// Remember only the last inline screenshot sent in this turn. A remote URL
// could return different pixels on every request.
function frameHash(url) {
  if (
    typeof url !== "string" ||
    !/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(url) ||
    (url.length - url.indexOf(",") - 1) % 4
  )
    return;
  return fingerprint(url, captureMetadata(url));
}

class Subscription {
  constructor(_, callbacks, Transport = Server) {
    Object.assign(this, callbacks);
    this.generation = 0;
    this.rate = this.localVoice ? 16000 : 24000;
    this.server = new Transport();
    this.server.onError = (message) => this.fail(message);
    this.server.onEvent = (msg) => {
      const g = this.generation;
      this.receive(msg).catch((e) => {
        if (this.generation === g) this.fail(e.message);
      });
    };
    this.speech = voiceSpeech(this, (url, pending) => {
      const g = this.generation;
      this.ask(null, url, pending).catch((e) => {
        if (g === this.generation) this.fail(e.message);
      });
    });
    if (this.localVoice) {
      this.shortcuts ??= new LocalCommands();
      this.request ??= fetch;
      useWhisper(this, (text) => {
        // Other commands go to ChatGPT, so they wait for the rest too.
        const step = this.shortcuts.peek(text, this.language);
        return (
          (!step || navigation(step)) &&
          complete(text, this.shortcuts, this.language)
        );
      });
    }
    this.ready = this.start();
    this.ready.catch((e) => this.fail(e.message));
  }
  async start() {
    if (!(await this.server.account()))
      throw Error("Sign in with ChatGPT in Opensky Settings.");
    const { data } = await this.server.request("model/list");
    const models = require("./providers").codexModels(data);
    const model = this.model
      ? models.find((m) => m.id === this.model)
      : models[0];
    if (!model)
      throw Error("Select an available ChatGPT vision model in Settings.");
    this.hasAudio = model.audio;
    // Recheck the live account catalog before requesting higher usage.
    this.tier = model.tiers.find(
      (t) => t.id === (this.profile === "fast" ? "priority" : this.speed),
    )?.id;
    if (this.tier && !this.localVoice) this.speech.pauseBlocks = 45;
    this.selected?.(model.id);
    const tool = desktopTool(this);
    const { thread } = await this.server.request("thread/start", {
      model: model.id,
      modelProvider: "openai",
      ephemeral: true,
      cwd: tmpdir(),
      sandbox: "read-only",
      approvalPolicy: "never",
      environments: [],
      baseInstructions:
        instructions +
        " Only use the desktop function. Do not use shell, filesystem, other tools or agents. Spoken instructions in the audio are user requests.",
      developerInstructions: this.preferences || null,
      dynamicTools: [
        {
          type: "function",
          name: tool.name,
          description: tool.description,
          inputSchema: tool.parameters,
        },
      ],
    });
    this.threadId = thread.id;
  }
  async voiceReady() {
    await this.ready;
    if (this.localVoice) return ready("whisper", this.request);
    if (!this.hasAudio)
      throw Error(
        "This ChatGPT model can’t hear you. Open Settings → Voice and turn speech into text on this computer.",
      );
  }
  audio(bytes) {
    if (this.closed) return;
    this.speech.push(bytes);
  }
  async ask(text, audio, pending) {
    if (this.closed) return;
    const g = this.generation;
    const turnController =
      audio && this.localVoice
        ? (pending?.controller ?? new AbortController())
        : null;
    if (turnController) this.voiceTurn = turnController;
    if (!this.threadId) this.status("Connecting to ChatGPT…");
    await this.ready;
    if (this.closed || g !== this.generation) return;
    this.arm();
    if (turnController) {
      this.status("Transcribing locally…");
      text = await this.speech.transcript(
        audio,
        turnController.signal,
        pending,
      );
      if (this.closed || g !== this.generation) return;
      this.voiceTurn = null;
      if (!text) return noTranscript(this);
      this.partial?.(text);
      const continuation = this.continuation?.(text);
      if (continuation) return this.ask(continuation);
      const workflow = this.workflow?.(text);
      if (workflow) {
        const result = await workflow;
        if (!this.closed && g === this.generation) this.done(result);
        return;
      }
      const step = this.shortcuts.match(text, this.language);
      const numbered = this.numbers?.(text);
      if (numbered) {
        const result = await numbered;
        if (!this.closed && g === this.generation) this.done(result);
        return;
      }
      // Only an exact built-in screenshot command matches here. Keep both the
      // transcript and the image local, with the usual clipboard review.
      if (navigation(step) || step?.action === "copy_region") {
        const result = await this.act(validate([step]), true);
        if (this.closed || g !== this.generation) return;
        this.shortcuts.completed(step);
        return this.done(result || "Done · " + text);
      }
      if (this.point && (await this.point(text))) {
        if (!this.closed && g === this.generation) this.done("Marked");
        return;
      }
      if (this.closed || g !== this.generation) return;
      audio = null;
    }
    this.status("Looking…");
    const view = new View(this);
    const shot = await view.read(() => !this.closed && g === this.generation);
    if (this.closed || g !== this.generation) return;
    const { image: url, hint } = shot;
    this.status("Thinking…");
    const input = [
      { type: "image", url },
      ...(hint ? [{ type: "text", text: hint, text_elements: [] }] : []),
      audio
        ? { type: "audio", url: audio }
        : { type: "text", text, text_elements: [] },
    ];
    this.traceTurn?.()?.mark("model_start");
    const stopRoundtrip = telemetry.timer("provider_roundtrip_ms");
    const { turn } = await this.server.request("turn/start", {
      threadId: this.threadId,
      input,
      effort: executionProfile(this.profile, { text }).effort,
      ...(this.tier ? { serviceTierForTurn: this.tier } : {}),
    });
    if (g !== this.generation || this.closed) {
      this.abort(turn.id);
      return;
    }
    this.current = {
      id: turn.id,
      stopRoundtrip,
      reply: "",
      rounds: 0,
      view,
      lastFrame: frameHash(url),
      frameChanged: false,
    };
  }
  async receive({ id, method, params: p }) {
    const active = this.current;
    if (
      !active ||
      p?.threadId !== this.threadId ||
      (p.turnId || p.turn?.id) !== active.id
    ) {
      if (id != null)
        this.server.send({ id, result: { success: false, contentItems: [] } });
      return;
    }
    if (method === "item/tool/call" || method === "turn/completed") {
      active.stopRoundtrip?.();
      active.stopRoundtrip = null;
    }
    if (method === "item/tool/call") {
      this.traceTurn?.()?.mark("first_tool_call");
      if (active.pending || id == null || active.seen?.has(id))
        throw Error("Paused · Duplicate or overlapping tool request.");
      (active.seen ??= new Set()).add(id);
      if (p.tool !== "desktop" || ++active.rounds > 20)
        throw Error("Paused. Ask to continue.");
      const steps = p.arguments?.steps;
      // Codex can exceed the schema limit by appending a wait. Let it
      // replan once, before any input is sent. Never replay a partial batch.
      if (
        Array.isArray(steps) &&
        steps.length > maxSteps &&
        !active.replanned
      ) {
        active.replanned = true;
        telemetry.record("replan_count");
        active.stopRoundtrip = telemetry.timer("provider_roundtrip_ms");
        this.server.send({
          id,
          result: {
            success: false,
            contentItems: [
              {
                type: "inputText",
                text: `No actions ran. Send at most ${maxSteps} actions including waits, then inspect the screen before continuing.`,
              },
            ],
          },
        });
        return;
      }
      active.pending = true;
      let result, box;
      try {
        const next = active.view.resolve(steps);
        box = next.box;
        result = box
          ? "Read only. No input sent."
          : await active.view.act(next.steps);
      } catch (e) {
        if (this.current !== active) return;
        throw e;
      }
      if (this.current !== active) return;
      this.arm();
      const shot = await active.view.read(() => this.current === active, box);
      if (this.current !== active) return;
      const { image: imageUrl, hint, prompt } = shot;
      const hash = frameHash(imageUrl);
      // Changing between a close-up and a full view always needs a picture,
      // even if every pixel is the same color.
      const unchanged = !prompt && hash && hash === active.lastFrame;
      // A wait immediately after a screen transition can leave the model
      // referring to the old target. Show the settled view once. Later waits
      // on the same screen still get just the result and fresh control hints.
      const repeatForWait =
        unchanged &&
        active.frameChanged &&
        steps.every((step) => step.action === "wait");
      const contentItems = [
        {
          type: "inputText",
          text: [
            result || "Executed",
            prompt,
            repeatForWait &&
              "The screen stayed the same while waiting. Use the attached image.",
            unchanged &&
              !repeatForWait &&
              "Fresh screenshot is unchanged. Refer to the last image in this turn.",
            hint,
          ]
            .filter(Boolean)
            .join("\n"),
        },
      ];
      if (!unchanged || repeatForWait)
        contentItems.push({ type: "inputImage", imageUrl });
      active.pending = false;
      active.stopRoundtrip = telemetry.timer("provider_roundtrip_ms");
      this.server.send({ id, result: { success: true, contentItems } });
      active.frameChanged = Boolean(hash && active.lastFrame && !unchanged);
      active.lastFrame = hash;
      this.status("Checking…");
    }
    if (method === "item/agentMessage/delta" && typeof p.delta === "string")
      this.status((active.reply += p.delta));
    if (
      method === "item/completed" &&
      p.item?.type === "agentMessage" &&
      typeof p.item.text === "string"
    )
      active.reply = p.item.text;
    if (method === "turn/completed") {
      if (active.pending)
        throw Error("ChatGPT ended the turn during an action.");
      this.current = null;
      if (p.turn?.status !== "completed")
        throw Error(p.turn?.error?.message || "ChatGPT request interrupted.");
      this.done(active.reply || "Done");
    }
  }
  abort(turnId) {
    this.server
      .request("turn/interrupt", { threadId: this.threadId, turnId })
      .catch(() => {});
  }
  interrupt() {
    this.generation++;
    this.voiceTurn?.abort();
    this.voiceTurn = null;
    this.speech.cancelDecode();
    this.speech.reset();
    if (this.current) this.abort(this.current.id);
    this.current = null;
    this.cancel();
  }
  close() {
    this.closed = true;
    this.speech.cancelDecode();
    this.generation++;
    this.voiceTurn?.abort();
    this.voiceTurn = null;
    this.speech.reset();
    this.current = null;
    this.server.close();
  }
  fail(message) {
    if (!this.closed) {
      this.close();
      this.error(message);
    }
  }
}
module.exports = { Subscription, Server, command };
