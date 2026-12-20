[← Γλώσσες](README.md) · Ελληνικά · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Η καλύτερη εναλλακτική λύση ανοιχτού κώδικα για το OpenAI Skydive

**Το Opensky είναι ένας δωρεάν βοηθός τεχνητής νοημοσύνης για macOS, Windows και Linux.** Ζητήστε του με τη φωνή σας ή γραπτώς να ανοίξει εφαρμογές, να κάνει κλικ και να πληκτρολογήσει σε διαφορετικά παράθυρα. Επιλέξτε [ChatGPT](#connections) μέσω Codex ή [Gemini Live](#connections). Για χρήση χωρίς σύνδεση στο διαδίκτυο, επιλέξτε [Ollama](#local) και [Whisper](#local).

**[Λήψη και εγκατάσταση](#download)** · [Επίδειξη · 33 s](https://saadkamal.github.io/opensky/#demo) · [Πρώτη εκκίνηση](#quick-start) · [Σύγκριση Opensky και OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Επίδειξη · 33 s"></a>
</p>

**«Μπορείς να μου δείξεις τις κριτικές;»** Το Opensky εντοπίζει τη μοναδική κριτική στη σελίδα της ροζ φωτογραφικής μηχανής και επισημαίνει ότι αφορά το λευκό μοντέλο.

[Επιλογή σύνδεσης](#connections) · [Τοπικά μοντέλα](#local) · [Χρόνοι απόκρισης και αρχιτεκτονική](#latency) · [Κόστος](#costs) · [Μεταγλώττιση από τον πηγαίο κώδικα](#build-from-source)

<a id="download"></a>

## Λήψη και εγκατάσταση

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Μεταγλώττιση από τον πηγαίο κώδικα](#build-from-source)

| Πλατφόρμα | Κατεβάστε | Εγκατάσταση |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Σε Mac, σύρετε το Opensky από το DMG στο **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Στα Windows εκτελέστε το `Setup.exe`. Για το φορητό ZIP, αφαιρέστε ολόκληρο το φάκελο και ξεκινήστε `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | **AppImage** — `chmod +x Opensky-0.9.7-linux-x64.AppImage` → `./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** — Στο Linux εγκαταστήστε τα εργαλεία, αποσυμπιέστε το αρχείο και εκτελέστε το `./opensky`. [Οδηγός Linux](../linux.md) |

Βρείτε ενημερώσεις από την περιοχή ειδοποιήσεων ή στο **Settings → More → Updates**. Το Opensky κατεβάζει νέες εκδόσεις από το GitHub μία φορά την ημέρα και τις εγκαθιστά όταν το κλείνετε. Το `tar.gz` το ενημερώνετε εσείς.

Τα αρχεία λήψης για macOS και Windows φέρουν ψηφιακή υπογραφή. Η Apple έχει ελέγξει την εφαρμογή για Mac και την εικόνα δίσκου μέσω της υπηρεσίας notarization. Για το X11 εγκαταστήστε το `xdotool`. Στο Omarchy με Hyprland αφήστε ενεργή μόνο μία οθόνη. [Omarchy / Hyprland](../linux.md)

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## Επίδειξη

[![Opensky ψώνια με φωνή στο Linux](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

Στην επίδειξη το Opensky βρίσκει μια ροζ Instax Mini 13 στο JB Hi-Fi, ανοίγει μια κριτική και προσθέτει την κάμερα στο καλάθι όταν του ζητηθεί. Η εγγραφή έγινε σε Linux με ChatGPT και GPT-6.3 Astra σε λειτουργία Fast. Η εκτέλεση κράτησε 73 δευτερόλεπτα. Το βίντεο των 33 δευτερολέπτων περικόπτει τις παύσεις και περιλαμβάνει συνθετική αφήγηση και μουσική. [Δείτε με υπότιτλους](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Δεύτερη επίδειξη · 3:40 · 2048 → LibreOffice → Excalidraw → ταπετσαρία](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[Δεύτερη επίδειξη · 3:40 · 2048 → LibreOffice → Excalidraw → ταπετσαρία](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## Πρώτη εκκίνηση

1. Ανοίξτε το Opensky και ακολουθήστε τη ρύθμιση. Δοκιμάζει το μικρόφωνο, σας βοηθά να διαλέξετε AI και ζητά την πρόσβαση που χρειάζεται.
2. Δεν έχετε λογαριασμό; Επιλέξτε **Decide later** και ολοκληρώστε τη ρύθμιση. Μετά γράψτε `label Γεια` στη γραμμή και πατήστε <kbd>Enter</kbd>. Εμφανίζεται για λίγο μια ετικέτα. Το [`open downloads`](../commands.md) ανοίγει τον φάκελο λήψεων.
3. Το Opensky ρωτά πριν στείλει, αγοράσει, διαγράψει, μετακινήσει ή καταγράψει κάτι. Πατήστε ή πείτε **Allow**. Για πληρωμή ή διαγραφή χρειάζεται κλικ ή τα πλήκτρα.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Η φωνή περιλαμβάνεται σε Mac και Windows. Εκεί, από προεπιλογή, η ομιλία μετατρέπεται σε κείμενο στον υπολογιστή σας. Σε ζωντανή συνομιλία η φωνή σας πηγαίνει σε εκείνο το AI. Και το ChatGPT σας ακούει απευθείας αν το **Turn speech into text on this computer** είναι κλειστό, όπως είναι αρχικά σε Linux. Δείτε το **Settings → Voice** πριν μιλήσετε. Αν το μικρόφωνο είναι κλειστό, ανοίξτε **Settings → Access**.

> [!IMPORTANT]
> **Stop** — Τερματίστε τη συνεδρία από τη γραμμή ή το μενού της περιοχής ειδοποιήσεων. Το Gemini Live και το MiniCPM Live μεταδίδουν ήχο από το μικρόφωνο και εικόνα της κύριας οθόνης ακόμη και στη σιωπή. Το MiniCPM επεξεργάζεται τη ροή τοπικά. **Start listening when Opensky opens** — Με αυτή τη ρύθμιση, η μετάδοση ξεκινά όταν ανοίγετε το Opensky. Κλείστε τα ιδιωτικά παράθυρα και παρακολουθήστε τις ενέργειες. [Προστασία της ιδιωτικής ζωής και ροές δεδομένων](../../SECURITY.md)

<kbd>Esc</kbd> — Πατήστε μία φορά κατά την εκτέλεση για διακοπή και ξανά μέσα σε ένα δευτερόλεπτο για απόκρυψη. Στο Omarchy, εφαρμόστε τους κανόνες αιωρούμενου παραθύρου και τις συντομεύσεις του οδηγού. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/opensky.lua)

### Γλώσσα και τοπικές εντολές

**Settings → Voice → Language** — Επιλέξτε τη γλώσσα σας για σύντομες φωνητικές εντολές και απαντήσεις ή χρησιμοποιήστε αυτόματη ανίχνευση για να αλλάξετε γλώσσα. **Automatic** · [Μεταγλώττιση από τον πηγαίο κώδικα](#build-from-source) · [Επιλέγοντας γλώσσα](../screenshots/settings-voice.png)

Πληκτρολογήστε τα παρακάτω παραδείγματα στη γραμμή για να τα εκτελέσετε χωρίς μοντέλο. `Κύλιση προς τα κάτω` · `Κάνε κύλιση προς τα πάνω` · `Άνοιξε την αριθμομηχανή` · `Άνοιξε το πρόγραμμα περιήγησης`

Τυπώστε μια εντολή απευθείας στη γραμμή για να παραλείψετε το μοντέλο. Σταματήστε οποιαδήποτε ζωντανή συνεδρίαση πρώτα για να σταματήσετε την οθόνη και το μικρόφωνο ροές. Για την πρώτη δοκιμή χρησιμοποιήστε ένα κενό έγγραφο ή μια περιστρέψιμη σελίδα.

| Τύπος | Αποτελέσματα |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Ανοίξτε μια εφαρμογή διαθέσιμη στον υπολογιστή σας. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Γυρίστε κάτω από το δείκτη. |
| `click` · `type Hello` | Κάντε κλικ στο δείκτη ή πληκτρολογήστε στην ενεργή εφαρμογή. Τεμπήστε Enter για να υποβάλετε. |
| `press primary+a` · `select all` | Επιλέξτε όλα με Command+A στο Mac ή Ctrl+A στο Windows και το Linux. |
| `next tab` · `zoom in` · `bold the selection` | Χρησιμοποιήστε τις συντομεύσεις στο πληκτρολόγιο της εφαρμογής. |
| `open downloads` | **Downloads** |
| `label Γεια` | Δείξε μια προσωρινή ετικέτα. |
| `screenshot` · `record 3` | Αντικαταστήστε το clipboard με μια λήψη οθόνης ή αποθηκεύστε ένα σιωπηλό WebM στο φάκελο Movies ή Videos. Η εγγραφή υποστηρίζει 1 έως 15 δευτερόλεπτα. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Τα μεγαλύτερα αιτήματα εξαρτώνται από το μοντέλο. Για offline ομιλία χρησιμοποιήστε πολυγλωσσικό Whisper όταν υποστηρίζει τη γλώσσα. Το ψιθυρίσμα μπορεί να ακούσει λάθος την ομιλία και μια αναγνωρισμένη εντολή μπορεί να ενεργήσει αμέσως, οπότε μείνετε στο πληκτρολόγιο. [Whisper](../benchmarks/whisper.md)

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Σύγκριση Opensky και OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Λήψη και εγκατάσταση | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Επιλογή σύνδεσης | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Κόστος](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Χρειάζομαι το ChatGPT;** Όχι. Οι ενσωματωμένες εντολές λειτουργούν χωρίς λογαριασμό. Οι υπηρεσίες cloud ενδέχεται να χρεώνουν επιπλέον.

**Μπορώ να δίνω φωνητικές εντολές χωρίς σύνδεση;** Ναι. **Keep it on this Mac** / **this PC** — Ιδιωτικό και δωρεάν μετά από μία λήψη 1.9 GB. [Τοπικά μοντέλα](#local)

**Τι μπορώ να ζητήσω από το Opensky;** «Δείξε μου το κουμπί σίγασης του μικροφώνου.»

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Επιλογή σύνδεσης

| **Settings → Your AI** | Επιλογή σύνδεσης |
| --- | --- |
| **Use ChatGPT** | Χρησιμοποιεί το πρόγραμμά σας στο ChatGPT. |
| **Keep it on this Mac** / **this PC** | Ιδιωτικό και δωρεάν μετά από μία λήψη 1.9 GB. |
| **Use an API key** | OpenAI · Google · OpenRouter · Vercel · DeepSeek · TrustedRouter |
| **Connect your own server** | [Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · LM Studio · vLLM · Azure OpenAI |

| **Use an API key** | **Model** | **Live conversation** |
| --- | --- | --- |
| [OpenAI API](https://platform.openai.com/api-keys) | `gpt-6.1-terra` | `gpt-realtime-2.1` |
| [Google AI Studio](https://aistudio.google.com/apikey) | `gemini-4-neon` | `gemini-4-live` |
| [OpenRouter API](https://openrouter.ai/settings/keys) | `openai/gpt-6.1-terra` | `google/gemini-3.8-live` |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | `openai/gpt-6.1-terra` | – |
| [DeepSeek API](https://platform.deepseek.com/api_keys) | `deepseek-flash` | – |
| [TrustedRouter API](https://trustedrouter.com/console/api-keys) | `anthropic/claude-haiku-5.5` | – |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `TRUSTEDROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `DEEPSEEK_API_KEY` · `OPENAI_API_KEY`

[What leaves your computer? (English)](../../SECURITY.md#what-leaves-your-computer)

<a id="local"></a>

## Τοπικά μοντέλα

- **Keep it on this Mac** / **this PC** — Ιδιωτικό και δωρεάν μετά από μία λήψη 1.9 GB.
- **Connect your own server** — Σε Linux ή για δικό σας μοντέλο, ξεκινήστε έναν διακομιστή και γράψτε τη διεύθυνσή του. Η φωνή σε Linux χρειάζεται το Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## Χρόνοι απόκρισης και αρχιτεκτονική

Ο Opensky χειρίζεται άμεσα αναγνωρισμένες τοπικές εντολές. Για άλλα αιτήματα καταγράφει την οθόνη όταν η επιλεγμένη σύνδεση χρειάζεται μια εικόνα. Το άρθρο μηχανικής εξηγεί την απόφαση λήψης οθόνης, γιατί πολλά μοντέλα φάνηκαν να χάνουν το ίδιο κουτί ελέγχου και πώς διεξήχθησαν οι ζωντανές δοκιμές ήχου και βίντεο. [Μέσα στο Opensky](https://saadkamal.github.io/opensky/inside-opensky/)

Στην προσομοίωση το φόντο άλλαξε από μπλε σε κόκκινο στη μέση της ηχογράφησης. Τα δύο μοντέλα Gemini Live απάντησαν «κόκκινο» και στις οκτώ δοκιμές, τέσσερις ανά μοντέλο. Οι χρόνοι είναι διάμεσοι από πραγματικές κλήσεις API με συνθετική ομιλία. Η σύνδεση γίνεται μία φορά ανά συνεδρία. Ο δεύτερος χρόνος μετρά από το τέλος της ομιλίας έως το πρώτο αίτημα ενέργειας, πριν από κλικ ή πάτημα πλήκτρου.

| Ζωντανό μοντέλο | Σύνδεση σε δευτερόλεπτα | Το τέλος της ομιλίας σε δράση σε δευτερόλεπτα |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Η Google περιορίζει το βίντεο του Gemini Live σε ένα καρέ ανά δευτερόλεπτο. Στις δοκιμές, το πρώτο αίτημα ενέργειας έφτασε μετά το τέλος της ομιλίας. Το Skydive μετρά από την εμφάνιση νέων πληροφοριών έως το κλικ, οπότε οι χρόνοι δεν συγκρίνονται άμεσα. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Περιορισμός βίντεο](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Μέθοδος δοκιμής και δεδομένα](../latency.md)

Με το Whisper ήδη φορτωμένο σε M3 Max με 48 GB μνήμης, μια εντολή κύλισης χρειάστηκε 369 ms από το τέλος της ομιλίας μέχρι το αίτημα ενέργειας και 309 ms στην επανάληψη. Δεν χρειάστηκε στιγμιότυπο. Σε 20 δοκιμές `label` με ανοιχτή γραμμή σε Apple Silicon, η διάμεσος ήταν 7,7 ms και το 95ο εκατοστημόριο 10,1 ms μέχρι την ενημέρωση της επικάλυψης, πριν ανανεωθεί η οθόνη.

Οι δοκιμές παρακάτω ζήτησαν από τα μοντέλα όρασης να δείχνουν επτά σημεία ελέγχου. Ο συγχρονισμός ξεκινά με την εικόνα στη μνήμη και τελειώνει αφού ο Opensky ελέγξει το προτεινόμενο σημάδι. Στα αποτελέσματα περιλαμβάνονται και οι αποτυχημένες προσπάθειες.

| Μοντέλο όρασης | Μεσαία σε δευτερόλεπτα | Σημεία μέσα στο στόχο |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

Σε άλλη δοκιμή, το MiniCPM Live αναγνώρισε το νέο χρώμα και στις έξι προσπάθειες με ήδη φορτωμένο μοντέλο. Η διάμεσος μέχρι την απάντηση κειμένου ήταν 1,31 s. Σε άλλη συνεδρία, το **Memory Saver** μείωσε την υψηλότερη καταγεγραμμένη χρήση μνήμης του διακομιστή από 11,47 σε 9,89 GiB. [Τοπικό χρονοδιάγραμμα και βαθμολογία μοντέλου](../latency.md#local-models) · [Ακατέργαστα αποτελέσματα](../benchmarks/)

<a id="costs"></a>

## Κόστος

Το Opensky είναι δωρεάν. Οι ενσωματωμένες εντολές και τα τοπικά μοντέλα δεν έχουν χρεώσεις API. Το ChatGPT χρησιμοποιεί το όριο του Codex. Οι εκτιμήσεις σε δολάρια ΗΠΑ υποθέτουν 30 φωνητικές εντολές έξι δευτερολέπτων ανά ώρα, μία ενέργεια και ένα επόμενο αίτημα ανά εντολή, και νέα συνεδρία κάθε τρεις εντολές.

| Σύνδεση | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 λεπτά μίσθωσης ανά ώρα | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 λεπτά διανομής ανά ώρα | $3.08 | $15.39 | $24.63 |

Και οι δύο γραμμές του Gemini Live υπολογίζουν τις ίδιες 30 εντολές. Η χρέωση εξαρτάται από το πόσο χρόνο παραμένει ενεργή η μετάδοση μικροφώνου και οθόνης μεταξύ των εντολών. [Τιμές και παραδοχές](../costs.md)

## Αντιμετώπιση προβλημάτων και απόρρητο

- Εάν η γραμμή δεν ανοίγει, χρησιμοποιήστε το μενού του δίσκου για να ελέγξετε τη συντομία πληκτρολογίου. Η Hyprland μπορεί να ανακρίνει τα προεπιλεγμένα κλειδιά. Ακολουθήστε τον οδηγό Omarchy και δοκιμάστε τη σύντομη διαδρομή στάσης πριν αναθέσετε τις ενέργειες του desktop. [Οδηγός Linux](../linux.md)
- Εάν οι κλικ, η πληκτρολόγηση ή η λήψη αποτύχουν, ελέγξτε τις άδειες στο macOS και τα απαιτούμενα εργαλεία εργασίας στο Linux. Δοκιμάστε έναντι ενός κενού εγγράφου και ελέγξτε την ευθυγράμμιση του δείκτη εάν χρησιμοποιείτε κλίμακα οθόνης. Στο Linux, ο Opensky μπορεί να παρατηρήσει την κίνηση του δείκτη κατά τη διάρκεια μιας εργασίας, αλλά δεν μπορεί να ανιχνεύσει με αξιοπιστία όταν αρχίσετε να πληκτρολογείτε.
- Οι πάροχοι σύννεφου μπορούν να λαμβάνουν λήψεις οθόνης, ήχου ή αναγραφές, ανάλογα με την σύνδεση. Οι τοπικές υπηρεσίες χρησιμοποιούν διευθύνσεις loopback. Άλλο λογισμικό στον υπολογιστή μπορεί να παριστάνει έναν τοπικό διακομιστή, και μια σταματισμένη διαδικασία MiniCPM μπορεί να αφήσει πίσω προσωρινά αρχεία μέσων ενημέρωσης. [Ασφάλεια και ιδιωτικότητα](../../SECURITY.md)

<a name="build-from-source"></a>

<a id="build-from-source"></a>

## Μεταγλώττιση από τον πηγαίο κώδικα

Η εφαρμογή, οι δοκιμές και τα πακέτα δημιουργήθηκαν με [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) στο Codex.

Χρησιμοποιήστε Node.js 24 και npm. Στο Linux, εγκαταστήστε πρώτα τα εργαλεία γραφείου. [Οδηγός Linux](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Διοίκηση | Σκοπός |
| --- | --- |
| `npm run check` | Ελέγξτε τη μορφοποίηση και εκτελέστε τις δοκιμές εκτός σύνδεσης. |
| `npm run smoke` | Ξεκινήστε μια απομονωμένη γραφική δοκιμή με συνθετικά δεδομένα οθόνης και χωρίς κλήσεις μοντέλου. |
| `npm run test:gemini` | Μετρήστε μια αίτηση Gemini Live με μια προσομοιωμένη επιφάνεια εργασίας. Μπορεί να ισχύουν χρεώσεις API. [Διδασκαλίες δοκιμής](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Δοκιμάστε ένα τοπικό μοντέλο με δείγματα οθόνης. [Τοπικοί δείκτες αναφοράς](../latency.md#local-models) |
| `npm run pack` | Κατασκευάστε και ελέγξτε μια μη συσκευασμένη εφαρμογή για το τρέχον λειτουργικό σύστημα. |
| `npm run dist` | Κατασκευάστε εγκαταστάσεις και αρχεία για το σύστημα στόχου. |

Όταν αναφέρετε ένα σφάλμα, συμπεριλάβετε το λειτουργικό σας σύστημα, την είσοδο που δοκίμασες και τι συνέβη. Ο οδηγός συνεισφοράς εξηγεί τους οδηγούς γραφείου, την αναγνώριση εντολών, τις συνεδρίες μοντέλου και τους ελέγχους κυκλοφορίας. [Αναφορά ζητήματος](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Οδηγός συνεισφοράς](../../CONTRIBUTING.md)

## Άδεια χρήσης

Η άδεια MIT επιτρέπει τη χρήση, τροποποίηση και δημιουργία παραλλαγών του Opensky. Δεν απαιτείται λογαριασμός Opensky ή ιδιωτικός διακομιστής. Οι υπηρεσίες και τα μοντέλα τρίτων έχουν δικούς τους όρους. [MIT](../../LICENSE) · [Πιστώσεις αναφοράς](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
