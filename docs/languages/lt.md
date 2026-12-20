[← Kalbos](README.md) · lietuvių · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Geriausia atvirojo kodo alternatyva „OpenAI Skydive“

**„Opensky“ – nemokamas DI pagalbininkas, skirtas „macOS“, „Windows“ ir „Linux“.** Balsu arba raštu paprašykite atidaryti programas, spustelėti mygtukus ar įvesti tekstą skirtinguose languose. Naudokite „[ChatGPT](#connections)“ per „Codex“ arba rinkitės „[Gemini Live](#connections)“. Be interneto galite dirbti su „[Ollama](#local)“ ir „[Whisper](#local)“.

**[Atsisiuntimas ir diegimas](#download)** · [Demonstracija · 33 s](https://saadkamal.github.io/opensky/#demo) · [Pirmasis paleidimas](#quick-start) · [„Opensky“ ir „OpenAI Skydive“ palyginimas](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Demonstracija · 33 s"></a>
</p>

**„Ar gali parodyti atsiliepimus?”** „Opensky“ pastebi, kad vienintelis atsiliepimas rožinio fotoaparato puslapyje yra apie baltą modelį.

[Ryšio pasirinkimas](#connections) · [Vietiniai modeliai](#local) · [Delsa ir architektūra](#latency) · [Išlaidos](#costs) · [Kompiliavimas iš pirminio kodo](#build-from-source)

<a id="download"></a>

## Atsisiuntimas ir diegimas

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Kompiliavimas iš pirminio kodo](#build-from-source)

| Platforma | Atsisiųsti | Įstatymas |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | „Mac“ kompiuteryje atverkite DMG failą ir nuvilkite „Opensky“ į aplanką **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | „Windows“ sistemoje paleiskite `Setup.exe`. Jei norite naudoti nešiojamą ZIP adresą, ištraukite visą laptą ir paleiskite `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | **AppImage** — `chmod +x Opensky-0.9.7-linux-x64.AppImage` → `./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** — „Linux“ sistemoje įdiekite reikiamus įrankius, išpakuokite archyvą ir paleiskite `./opensky`. [Linux vadovas](../linux.md) |

Naujinimų ieškokite sistemos dėkle arba **Settings → More → Updates**. Opensky kartą per dieną atsisiunčia naujas versijas iš GitHub ir jas įdiegia, kai jį uždarote. `tar.gz` archyvą atnaujinkite patys.

„macOS“ ir „Windows“ atsisiuntimo failai pasirašyti skaitmeniniu parašu. „Apple“ savo notarizavimo paslauga patikrino programą ir disko atvaizdą. Jei naudojate X11, įdiekite `xdotool`. Jei naudojate „Omarchy“ su „Hyprland“, palikite aktyvų tik vieną ekraną. [Omarchy / Hyprland](../linux.md)

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## Demonstracija

[!["Opensky" prekyba balsais "Linux"](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

Demonstracijoje „Opensky“ randa rožinį „Instax Mini 13“ parduotuvėje „JB Hi-Fi“, atveria apžvalgą ir paprašytas įdeda fotoaparatą į krepšelį. Įrašas padarytas „Linux“ sistemoje su „ChatGPT“ ir „GPT-6.3 Astra“ režimu **Fast**. Vykdymas truko 73 sekundes. 33 sekundžių klipe iškirptos pauzės, pridėtas sintetinis balsas ir muzika. [Žiūrėti su subtitrais](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Antroji demonstracija · 3:40 · 2048 → LibreOffice → Excalidraw → darbalaukio fonas](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[Antroji demonstracija · 3:40 · 2048 → LibreOffice → Excalidraw → darbalaukio fonas](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## Pirmasis paleidimas

1. Atidarykite Opensky ir sekite sąranką. Ji išbando mikrofoną, padeda pasirinkti DI ir paprašo reikalingos prieigos.
2. Neturite paskyros? Pasirinkite **Decide later** ir užbaikite sąranką. Tada juostoje įveskite `label Labas` ir paspauskite <kbd>Enter</kbd>. Trumpam pasirodys etiketė. [`open downloads`](../commands.md) atidaro atsisiuntimų aplanką.
3. Opensky paklausia prieš ką nors išsiųsdama, pirkdama, ištrindama, perkeldama ar įrašydama. Paspauskite arba pasakykite **Allow**. Norint mokėti ar ištrinti, reikia spustelėti arba paspausti klavišus.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Balsas įtrauktas į Mac ir Windows versijas. Ten kalba pagal numatytuosius nustatymus paverčiama tekstu jūsų kompiuteryje. Per tiesioginį pokalbį jūsų balsas siunčiamas tam DI. ChatGPT taip pat girdi jus tiesiogiai, jei **Turn speech into text on this computer** išjungta, kaip iš pradžių būna Linux. Prieš kalbėdami pažiūrėkite **Settings → Voice**. Jei mikrofonas išjungtas, atidarykite **Settings → Access**.

> [!IMPORTANT]
> **Stop** — Užbaikite seansą iš juostos arba sistemos dėklo meniu. „Gemini Live“ ir „MiniCPM Live“ perduoda mikrofono garsą ir pagrindinio ekrano vaizdą net tylos metu. „MiniCPM“ srautą apdoroja vietoje. **Start listening when Opensky opens** — Įjungus šį nustatymą bendrinimas prasideda vos paleidus „Opensky“. Užverkite langus su privačiais duomenimis ir stebėkite veiksmus. [Privatumas ir duomenų srautai](../../SECURITY.md)

<kbd>Esc</kbd> — Paspaudę kartą sustabdysite vykdomą užduotį, o paspaudę dar kartą per sekundę paslėpsite juostą. „Omarchy“ naudokite vadove pateiktas slankiojo lango taisykles ir derinius. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/opensky.lua)

### Kalba ir vietinės komandos

**Settings → Voice → Language** — Pasirinkite savo kalbą, kad galėtumėte gauti trumpus balso nurodymus ir atsakymus, arba pakeiskite automatinį atpažinimą, kad galėtumėte keistis kalbomis. **Automatic** · [Kompiliavimas iš pirminio kodo](#build-from-source) · [Kalbos atrankas](../screenshots/settings-voice.png)

Įrašykite šiuos pavyzdžius į juostą, kad juos įvykdytumėte be modelio. `Slink žemyn` · `Slink aukštyn` · `Atidaryk skaičiuotuvą` · `Atidaryk naršyklę`

Įrašykite įsakymą tiesiai į juostą, kad nepaliktumėte modelio. Pirmiausia sustabdykite bet kokią gyvą sesiją, kad baigtumėte ekraną ir mikrofono srautus. Per pirmąjį bandymą naudokite tuštą dokumentą arba lankomą puslapį.

| Tipas | Rezultatas |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Atidarykite kompiuteryje prieinamą programą. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Skelbkitės po nukreipėlio. |
| `click` · `type Hello` | Paspauskite nuorodą arba įrašykite į aktyvią programą. Paslaikyti spustelėkite įvesti. |
| `press primary+a` · `select all` | Pasirinkite visus "Command+A" "Mac" arba "Ctrl+A" "Windows" ir "Linux". |
| `next tab` · `zoom in` · `bold the selection` | Naudokitės programos klaviatūros perjungimo maršrutais. |
| `open downloads` | **Downloads** |
| `label Labas` | Parodyk laikiną etiketę. |
| `screenshot` · `record 3` | Pasikonsultavimo lentelę pakeiskite ekrano nuotrauka arba įrašykite tylių "WebM" filmuose ar vaizdo įrašuose. Įrašymas - nuo 1 iki 15 sekundžių. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Ilgesni prašymai priklauso nuo modelio. Naudokite daugiakalbį "Whisper", kai jis palaiko kalbą. Šlapimas gali klaidingai išgirsti kalbą ir pripažintas įsakymas gali veikti iš karto, todėl likite ant klaviatūros. [Whisper](../benchmarks/whisper.md)

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## „Opensky“ ir „OpenAI Skydive“ palyginimas

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Atsisiuntimas ir diegimas | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Ryšio pasirinkimas | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Išlaidos](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Ar man reikia „ChatGPT“?** Ne. Įtaisytosios komandos veikia be paskyros. Debesijos paslaugos gali kainuoti papildomai.

**Ar galiu valdyti balsu be interneto?** Taip. **Keep it on this Mac** / **this PC** — Privatu ir nemokama po vieno 1.9 GB atsisiuntimo. [Vietiniai modeliai](#local)

**Ko galiu paprašyti „Opensky“?** „Parodyk mikrofono nutildymo mygtuką.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Ryšio pasirinkimas

| **Settings → Your AI** | Ryšio pasirinkimas |
| --- | --- |
| **Use ChatGPT** | Naudoja jūsų ChatGPT planą. |
| **Keep it on this Mac** / **this PC** | Privatu ir nemokama po vieno 1.9 GB atsisiuntimo. |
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

## Vietiniai modeliai

- **Keep it on this Mac** / **this PC** — Privatu ir nemokama po vieno 1.9 GB atsisiuntimo.
- **Connect your own server** — Linux sistemoje arba savo modeliui paleiskite serverį ir įveskite jo adresą. Balsui Linux sistemoje reikia Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## Delsa ir architektūra

Opensky tiesiogiai tvarko pripažintus vietinius komandus. Kitiems prašymams jis užfiksuoja ekraną, kai pasirinktam ryšiui reikalingas vaizdas. Inžinerijos straipsnyje paaiškinamas ekrano nuotraukos sprendimas, kodėl keli modeliai, kaip atrodė, praleido tą pačią patikrinimo dėžutę ir kaip buvo atliekami gyvi garso ir vaizdo bandymai. [Viduje Opensky](https://saadkamal.github.io/opensky/inside-opensky/)

Imituojamo darbalaukio fonas įpusėjus balso įrašui pasikeitė iš mėlyno į raudoną. „Gemini Live“ visus aštuonis kartus atsakė „raudona“, po keturis kartus kiekvienam modeliui. Lentelėje pateikiamos tikrų API užklausų su sintetiniu balsu laiko medianos. Prisijungiama kartą per seansą. Antras laikas skaičiuojamas nuo balso pabaigos iki pirmos veiksmo užklausos, prieš spustelėjant ar spaudžiant klavišą.

| Gyvi modelis | Susisiekimas per sekundes | Kalbos pabaiga iki veiksmo per sekundes |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

„Google“ riboja „Gemini Live“ vaizdą iki vieno kadro per sekundę. Bandymuose pirmoji veiksmo užklausa atėjo po kalbos. „Skydive“ matuoja laiką nuo naujos informacijos pasirodymo iki spustelėjimo, tad rezultatų negalima tiesiogiai palyginti. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Video riba](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Bandymų metodas ir duomenys](../latency.md)

Naudojant jau įkeltą „Whisper“ ir M3 Max su 48 GB atminties, slinkimas nuo balso pabaigos iki veiksmo užklausos užtruko 369 ms, o kartojant 309 ms. Ekrano kopijų nereikėjo. Atvėrus juostą „Apple Silicon“ kompiuteryje, 20 `label` bandymų mediana iki žymos atnaujinimo buvo 7,7 ms, 95-asis procentilis 10,1 ms. Ekrano atnaujinimas į laiką neįtrauktas.

Žemiau pateikiami tyrimai paprašė regėjimo modelių nukreipti į septynias valdymo priemones. Laikas prasideda nuo nuotraukos atmintyje ir baigiasi po to, kai Opensky patikrins siūlomą ženklą. Į rezultatus įtraukti ir nesėkmingi bandymai.

| Žvilgsnio modelis | Medianas sekundėse | Žymais į tikslą |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

Kitame bandyme įkeltas „MiniCPM Live“ visus šešis kartus atpažino naują spalvą. Atsakymo tekstu mediana buvo 1,31 s. Atskirame seanse **Memory Saver** sumažino didžiausią išmatuotą serverio atminties sąnaudą nuo 11,47 iki 9,89 GiB. [Vietiniai modelių laikrodžiai ir įvertinimas](../latency.md#local-models) · [Naujų rezultatų](../benchmarks/)

<a id="costs"></a>

## Išlaidos

„Opensky“ nemokamas. Integruotos komandos ir vietiniai modeliai neturi API mokesčių. „ChatGPT“ naudoja „Codex“ kvotą. Skaičiuojant JAV doleriais daroma prielaida, kad per valandą vykdoma 30 šešių sekundžių balso komandų, kiekvienai tenka vienas veiksmas ir tolesnė užklausa, o naujas seansas pradedamas kas tris komandas.

| Susisiekimas | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minučių pasidalijimo per valandą | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 minučių pasidalijimo per valandą | $3.08 | $15.39 | $24.63 |

Abiejose „Gemini Live“ eilutėse skaičiuojamos tos pačios 30 komandų. Kaina priklauso nuo to, kiek laiko tarp komandų lieka įjungtas mikrofono ir ekrano bendrinimas. [Kainos ir prielaidos](../costs.md)

## Problemų sprendimas ir privatumas

- Jei juostelė nėra atidaroma, naudokite juostelės meniu, kad patikrintumėte klaviatūros perjungimą. Hyprlandas gali užfiksuoti privalomus raktus. Sekite Omarchy vadovą ir išbandykite sustabdymo perjungimą prieš deleguojant darbotvarkinius veiksmus. [Linux vadovas](../linux.md)
- Jei klikai, spausdinimas ar užfiksuoti nepavyksta, patikrinkite leidimus "macOS" ir reikiamus "Linux" darbotvarkinio įrankius. Bandykite prieš tuščią dokumentą ir patikrinkite nuorodų nukreipimą, jei naudojate ekraną. Linux sistemoje Opensky gali pastebėti žymės judėjimą užduočių metu, tačiau negali patikimai pastebėti, kai pradedate rašyti.
- Mėnulio paslaugų teikėjai gali gauti ekrano nuotraukas, garso ar transkripcijas, priklausomai nuo ryšio. Vietinės tarnybos naudoja "loopback" adresus. Kitos kompiuterio programinės įrangos gali paversti vietinį serverį, o sustabdytas MiniCPM procesas gali palikti laikinus žiniasklaidos failus. [Saugumas ir privatumas](../../SECURITY.md)

<a name="build-from-source"></a>

<a id="build-from-source"></a>

## Kompiliavimas iš pirminio kodo

Programa, testai ir paketai sukurti naudojant „[GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra)“ programoje „Codex“.

Naudokite Node.js 24 ir npm. "Linux" programėje pirmiausia įdiegtumėte kompiuterio įrankius. [Linux vadovas](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Komanda | Galutinis tikslas |
| --- | --- |
| `npm run check` | Patikrinkite formatą ir paleiskite bandymus ne internetu. |
| `npm run smoke` | Pradėkite atskirtą grafinį testą su sintetiniais ekrano duomenimis ir be modelio skambučių. |
| `npm run test:gemini` | Išmatuokite "Gemini Live" prašymą, naudodami simuliuotą darbinį kompiuterį. Gali būti taikomi API mokesčiai. [Bandymų instrukcijos](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Išbandykite vietinį modelį su pavyzdinių ekrano nuotraukomis. [Vietiniai lyginamieji rodikliai](../latency.md#local-models) |
| `npm run pack` | Sukurkite ir patikrinkite nepakeptą programą dabartinei operacinės sistemai. |
| `npm run dist` | Sukurkite taikomosios sistemos įrenginius ir archyvus. |

Kai pranešate apie klaidą, įtraukite savo operacinę sistemą, bandytą įvedimą ir tai, kas atsitiko. Dalyvaujantis vadovas paaiškina stafo valdiklius, komandų atpažinimą, modelių sesijas ir išleidimo patikrinimus. [Pranešimas apie problemą](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Dalyvaujantis vadovas](../../CONTRIBUTING.md)

## Licencija

MIT licencija leidžia naudoti, keisti ir kurti savo „Opensky“ versijas. „Opensky“ paskyros ar privataus serverio nereikia. Trečiųjų šalių paslaugoms ir modeliams taikomos jų sąlygos. [MIT](../../LICENSE) · [Bendrosios vertės kreditai](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
