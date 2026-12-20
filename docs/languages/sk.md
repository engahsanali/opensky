[← Jazyky](README.md) · slovenčina · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Najlepšia open source alternatíva k OpenAI Skydive

**Opensky je bezplatný AI asistent pre macOS, Windows a Linux.** Povedzte mu alebo napíšte, ktoré aplikácie má otvoriť, kam má kliknúť a čo má napísať do jednotlivých okien. Vyberte si [ChatGPT](#connections) cez Codex alebo [Gemini Live](#connections). S nástrojmi [Ollama](#local) a [Whisper](#local) môžete pracovať aj bez internetu.

**[Stiahnutie a inštalácia](#download)** · [Ukážka · 33 s](https://saadkamal.github.io/opensky/#demo) · [Prvé spustenie](#quick-start) · [Porovnanie Opensky a OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Ukážka · 33 s"></a>
</p>

**„Môžeš mi ukázať recenzie?“** Opensky si všimne, že jediná recenzia na stránke ružového fotoaparátu sa týka bieleho modelu.

[Výber pripojenia](#connections) · [Lokálne modely](#local) · [Oneskorenie a architektúra](#latency) · [Náklady](#costs) · [Zostavenie zo zdrojového kódu](#build-from-source)

<a id="download"></a>

## Stiahnutie a inštalácia

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Zostavenie zo zdrojového kódu](#build-from-source)

| Platforma | Stiahnite | Inštalácia |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Na Macu otvorte súbor DMG a presuňte Opensky do priečinka **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Vo Windowse spustite `Setup.exe`. Pre prenosný ZIP vytiahnite celý priečink a spusťte `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | **AppImage** — `chmod +x Opensky-0.9.7-linux-x64.AppImage` → `./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** — V Linuxe nainštalujte potrebné nástroje, rozbaľte archív a spustite `./opensky`. [Sprievodca Linuxu](../linux.md) |

Aktualizácie nájdete v oznamovacej oblasti alebo v **Settings → More → Updates**. Opensky raz denne stiahne z GitHubu nové verzie a nainštaluje ich, keď ho ukončíte. Archív `tar.gz` si aktualizujete sami.

Súbory pre macOS a Windows sú digitálne podpísané. Apple overil aplikáciu pre Mac aj obraz disku prostredníctvom svojej notarizačnej služby. Pre X11 nainštalujte `xdotool`. V systéme Omarchy s Hyprlandom nechajte aktívnu iba jednu obrazovku. [Omarchy / Hyprland](../linux.md)

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## Ukážka

[![Opensky nakupovanie hlasom na Linux](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

V ukážke Opensky nájde ružový fotoaparát Instax Mini 13 v obchode JB Hi-Fi, otvorí recenziu a na požiadanie vloží fotoaparát do košíka. Nahrávka vznikla v Linuxe s ChatGPT a GPT-6.3 Astra v režime Fast. Priebeh trval 73 sekúnd. V 33-sekundovom videu sú vystrihnuté pauzy a pridaný syntetický hlas aj hudba. [Pozrieť s titulkami](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Druhá ukážka · 3:40 · 2048 → LibreOffice → Excalidraw → tapeta](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[Druhá ukážka · 3:40 · 2048 → LibreOffice → Excalidraw → tapeta](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## Prvé spustenie

1. Otvorte Opensky a prejdite nastavením. Vyskúša mikrofón, pomôže vybrať AI a požiada o potrebný prístup.
2. Nemáte účet? Zvoľte **Decide later** a dokončite nastavenie. Potom do lišty napíšte `label Ahoj` a stlačte <kbd>Enter</kbd>. Nakrátko sa zobrazí štítok. [`open downloads`](../commands.md) otvorí priečinok so stiahnutými súbormi.
3. Opensky sa opýta, skôr než niečo odošle, kúpi, vymaže, presunie alebo nahrá. Stlačte alebo povedzte **Allow**. Platbu a mazanie treba potvrdiť kliknutím alebo klávesmi.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Hlas je na Macu a vo Windows súčasťou aplikácie. Reč sa tam predvolene prevádza na text vo vašom počítači. Pri živom rozhovore ide váš hlas do danej AI. Aj ChatGPT vás počuje priamo, keď je **Turn speech into text on this computer** vypnuté, ako spočiatku v Linuxe. Skôr než prehovoríte, pozrite si **Settings → Voice**. Ak je mikrofón vypnutý, otvorte **Settings → Access**.

> [!IMPORTANT]
> **Stop** — Ukončite reláciu z lišty alebo z ponuky v oblasti oznámení. Gemini Live a MiniCPM Live zdieľajú zvuk mikrofónu a hlavnú obrazovku aj počas ticha. MiniCPM spracúva prenos lokálne. **Start listening when Opensky opens** — Po zapnutí tejto voľby sa zdieľanie spustí pri otvorení Opensky. Zatvorte súkromné okná a sledujte vykonávané akcie. [Súkromnosť a toky údajov](../../SECURITY.md)

<kbd>Esc</kbd> — Počas úlohy stlačte raz na zastavenie a znova do jednej sekundy na skrytie lišty. V Omarchy použite pravidlá plávajúceho okna a skratky z príručky. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/opensky.lua)

### Jazyk a lokálne príkazy

**Settings → Voice → Language** — Vyberte si jazyk pre krátke hlasové príkazy a odpovede alebo použite automatické detekcie na zmenu jazyka. **Automatic** · [Zostavenie zo zdrojového kódu](#build-from-source) · [Výber jazyka](../screenshots/settings-voice.png)

Zadajte tieto príklady do lišty a vyskúšajte príkazy bez modelu. `Posuň stránku nadol` · `Posuň stránku nahor` · `Otvor kalkulačku` · `Otvor prehliadač`

Vpište príkaz priamo do pruhy, aby ste preskočili model. Zastavte každú živú sériu, aby ste ukončili vysielanie obrazovky a mikrofónu. Pri prvej skúške použite prázdny dokument alebo prezerateľnú stránku.

| Typ | Výsledok |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Otvorte aplikáciu dostupnú na počítači. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Prečítajte si pod ukazovateľom. |
| `click` · `type Hello` | Kliknite na ukazovateľ alebo zadajte do aktívnej aplikácie. Ak chcete podávať, stlačte položku Enter. |
| `press primary+a` · `select all` | Vyberte všetky pomocou príkazu + A na Mac alebo Ctrl + A na Windows a Linux. |
| `next tab` · `zoom in` · `bold the selection` | Použite klávesnice aplikácie skratky. |
| `open downloads` | **Downloads** |
| `label Ahoj` | Ukáž dočasnú značku. |
| `screenshot` · `record 3` | Nahradajte striekačku s snímkou obrazovky alebo uložte tichý WebM v priečinku Filmy alebo videá. Záznam podporuje 1 až 15 sekúnd. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Dlhšie požiadavky závisia od modelu. Pre offline hovor použite viacjazyčný Whisper, keď podporuje jazyk. Šepka môže zle počuť reč a rozpoznané príkazy môžu okamžite konať, takže zostaňte na klávesnici. [Whisper](../benchmarks/whisper.md)

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Porovnanie Opensky a OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Stiahnutie a inštalácia | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Výber pripojenia | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Náklady](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Potrebujem ChatGPT?** Nie. Vstavané príkazy fungujú bez účtu. Cloudové služby môžu byť spoplatnené osobitne.

**Funguje hlasové ovládanie aj bez internetu?** Áno. **Keep it on this Mac** / **this PC** — Súkromné a zadarmo po jednom stiahnutí 1.9 GB. [Lokálne modely](#local)

**O čo môžem požiadať Opensky?** „Ukáž mi tlačidlo na stlmenie mikrofónu.“

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Výber pripojenia

| **Settings → Your AI** | Výber pripojenia |
| --- | --- |
| **Use ChatGPT** | Využíva váš plán ChatGPT. |
| **Keep it on this Mac** / **this PC** | Súkromné a zadarmo po jednom stiahnutí 1.9 GB. |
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

## Lokálne modely

- **Keep it on this Mac** / **this PC** — Súkromné a zadarmo po jednom stiahnutí 1.9 GB.
- **Connect your own server** — V Linuxe alebo pre vlastný model spustite server a zadajte jeho adresu. Hlas v Linuxe potrebuje Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## Oneskorenie a architektúra

Opensky sa priamo zaoberá rozpoznanými miestnymi príkazmi. Pri iných žiadostiach zachytáva obrazovku, keď vybrané pripojenie potrebuje obrázok. V inžinierskom článku sa vysvetľuje rozhodnutie o snímaní obrazovky, prečo sa zdá, že niekoľko modelov chýba rovnaká kontrolná schránka a ako boli vykonané živé audio a video testy. [Vo vnútri Openskyho](https://saadkamal.github.io/opensky/inside-opensky/)

V simulovanom prostredí sa pozadie zmenilo z modrého na červené v polovici hlasového záznamu. Gemini Live vo všetkých ôsmich pokusoch odpovedal „červené“, po štyrikrát na každý model. Časy sú mediány skutočných volaní API so syntetickou rečou. Pripojenie sa vytvára raz za reláciu. Druhý čas plynie od konca reči po prvú požiadavku na akciu pred kliknutím alebo stlačením klávesu.

| Živý model | Spolupráca v sekúndách | Koniec reči do akcie v sekúndách |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Google obmedzuje video Gemini Live na jednu snímku za sekundu. V testoch prišla prvá požiadavka na akciu po skončení reči. Skydive meria čas od zobrazenia novej informácie po kliknutie, preto výsledky nemožno priamo porovnať. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Video limit](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Metóda skúšky a údaje](../latency.md)

S načítaným Whisperom na M3 Max so 48 GB pamäte uplynulo od konca reči po požiadavku na posun 369 ms a pri opakovaní 309 ms. Snímka obrazovky nebola potrebná. Pri 20 pokusoch s `label` na Apple Silicon s otvorenou lištou bol medián 7,7 ms a 95. percentil 10,1 ms po aktualizáciu vrstvy, pred obnovením displeja.

Nižšie uvedené testy požiadali modely videnia, aby ukazovali na sedem ovládacích prvkov. Časovanie začína s obrázkom v pamäti a končí po tom, čo Opensky skontroluje navrhovanú značku. Do výsledkov sú započítané aj neúspešné pokusy.

| Model videnia | Medián v sekúnoch | Známky vnútri cieľa |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

V inom teste MiniCPM Live pomenoval novú farbu vo všetkých šiestich pokusoch s už načítaným modelom. Medián do textovej odpovede bol 1,31 s. V samostatnej relácii **Memory Saver** znížil najvyššiu nameranú spotrebu pamäte servera z 11,47 na 9,89 GiB. [Lokálne načasovanie modelov a skóre](../latency.md#local-models) · [Surové výsledky](../benchmarks/)

<a id="costs"></a>

## Náklady

Opensky je bezplatný. Vstavané príkazy a lokálne modely nemajú poplatky za API. ChatGPT využíva kvótu Codexu. Odhady v amerických dolároch predpokladajú 30 šesťsekundových hlasových príkazov za hodinu, jednu akciu a následnú požiadavku na príkaz a novú reláciu každé tri príkazy.

| Spolupráca | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minút zdieľania na hodinu | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 minút zdieľania na hodinu | $3.08 | $15.39 | $24.63 |

Oba riadky pre Gemini Live počítajú s rovnakými 30 príkazmi. Cena závisí od toho, ako dlho medzi príkazmi zostáva zapnuté zdieľanie mikrofónu a obrazovky. [Ceny a predpoklady](../costs.md)

## Riešenie problémov a súkromie

- Ak sa pruh nie je otvorený, skontrolujte klávesnicu pomocou menu na tanieri. Hyprland môže zasiahnuť predvolené kľúče. Sledujte návod Omarchy a skúste skratku zastaviť pred delegovaním desktopových akcií. [Sprievodca Linuxu](../linux.md)
- Ak kliknutia, písanie alebo zachytávanie zlyhajú, skontrolujte povolenia na macOS a požadované stolové nástroje na Linux. Skúste porovnať s prázdnym dokumentom a skontrolujte zosúladenie ukazovateľa, ak používate rozmerovanie zobrazenia. Na Linuxu môže Opensky zaznamenať pohyb ukazovateľa počas úlohy, ale nemôže spoľahlivo zistiť, keď začnete písať.
- Poskytovatelia cloudu môžu prijímať snímanie obrazovky, zvuk alebo transkripcie v závislosti od pripojenia. Miestne služby používajú loopback adresy. Iné softvéry na počítači by sa mohli prezradiť ako miestny server a zastavený proces MiniCPM môže zanechať dočasné mediálne súbory. [Bezpečnosť a súkromie](../../SECURITY.md)

<a name="build-from-source"></a>

<a id="build-from-source"></a>

## Zostavenie zo zdrojového kódu

Aplikácia, testy a balíky vznikli pomocou [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) v Codexe.

Použite Node.js 24 a npm. Na Linux, nainštalujte najprv stolové nástroje. [Sprievodca Linuxu](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Velenie | Účelom |
| --- | --- |
| `npm run check` | Skontrolujte formátovanie a spustite offline testy. |
| `npm run smoke` | Začni izolovaný grafický test s syntetickými obrazovkami a bez modelových hovorov. |
| `npm run test:gemini` | Zmerajte žiadosť Gemini Live pomocou simulovaného pracovného miesta. Môžu sa uplatniť poplatky za API. [Pokyny na skúšanie](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Skúste miestny model s vzorkami obrazovky. [Lokálne referenčné hodnoty](../latency.md#local-models) |
| `npm run pack` | Vytvorte a skontrolujte nevybalenú aplikáciu pre súčasný operačný systém. |
| `npm run dist` | Vytvorte inštalátory a archívy pre cieľový systém. |

Pri hlásení chyby zahrnite svoj operačný systém, vstup, ktorý ste vyskúšali a čo sa stalo. V príspevkovom príručke sa vysvetľujú ovládače stolových počítačov, rozpoznanie príkazov, modelové zasadnutia a kontroly uvoľňovania. [Vyhlásenie problému](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Príspevok pre prispievateľov](../../CONTRIBUTING.md)

## Licencia

Licencia MIT dovoľuje používať, upravovať a vytvárať vlastné verzie Opensky. Nepotrebujete účet Opensky ani súkromný server. Služby a modely tretích strán majú vlastné podmienky. [MIT](../../LICENSE) · [Referenčné úvery](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
