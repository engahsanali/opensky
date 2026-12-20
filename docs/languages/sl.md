[← Jeziki](README.md) · slovenščina · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Najboljša odprtokodna alternativa za OpenAI Skydive

**Opensky je brezplačen pomočnik z umetno inteligenco za macOS, Windows in Linux.** Povej mu ali napiši, katere programe naj odpre, kam naj klikne in kaj naj vnese v različna okna. Uporabi [ChatGPT](#connections) prek Codexa ali izberi [Gemini Live](#connections). Z orodjema [Ollama](#local) in [Whisper](#local) lahko delaš brez internetne povezave.

**[Prenos in namestitev](#download)** · [Predstavitev · 33 s](https://saadkamal.github.io/opensky/#demo) · [Prvi zagon](#quick-start) · [Primerjava med Opensky in OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Predstavitev · 33 s"></a>
</p>

**„Mi lahko pokažeš ocene?“** Opensky opazi, da se edina ocena na strani rožnatega fotoaparata nanaša na beli model.

[Izbira povezave](#connections) · [Lokalni modeli](#local) · [Zakasnitev in arhitektura](#latency) · [Stroški](#costs) · [Gradnja iz izvorne kode](#build-from-source)

<a id="download"></a>

## Prenos in namestitev

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Gradnja iz izvorne kode](#build-from-source)

| Platforma | Prenesite | Vgradnja |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Na Macu povleci Opensky iz datoteke DMG v mapo **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | V sistemu Windows zaženi `Setup.exe`. Za prenosni ZIP, izvleči celoten map in zagnati `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | **AppImage** — `chmod +x Opensky-0.9.7-linux-x64.AppImage` → `./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** — V Linuxu namesti orodja, razširi arhiv in zaženi `./opensky`. [Vodnik za Linux](../linux.md) |

Posodobitve poiščite v sistemski vrstici ali v **Settings → More → Updates**. Opensky enkrat na dan prenese nove različice z GitHuba in jih namesti, ko ga zaprete. Arhiv `tar.gz` posodobite sami.

Datoteke za macOS in Windows so digitalno podpisane. Apple je preveril aplikacijo za Mac in sliko diska s svojo storitvijo notarizacije. Za X11 namesti `xdotool`. V sistemu Omarchy s Hyprlandom naj bo dejaven samo en zaslon. [Omarchy / Hyprland](../linux.md)

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## Predstavitev

[![Opensky nakupovanje z glasom na Linuxu](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

V predstavitvi Opensky v trgovini JB Hi-Fi najde rožnati Instax Mini 13, odpre oceno in na zahtevo doda fotoaparat v košarico. Posnetek je nastal v Linuxu s ChatGPT in GPT-6.3 Astra v načinu Fast. Izvajanje je trajalo 73 sekund. Iz 33-sekundnega posnetka so izrezani premori, dodana pa sta sintetični glas in glasba. [Ogled s podnapisi](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Druga predstavitev · 3:40 · 2048 → LibreOffice → Excalidraw → ozadje namizja](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[Druga predstavitev · 3:40 · 2048 → LibreOffice → Excalidraw → ozadje namizja](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## Prvi zagon

1. Odprite Opensky in sledite nastavitvi. Preizkusi mikrofon, pomaga izbrati UI in zaprosi za potreben dostop.
2. Nimate računa? Izberite **Decide later** in dokončajte nastavitev. Nato v vrstico vnesite `label Živjo` in pritisnite <kbd>Enter</kbd>. Za kratek čas se prikaže oznaka. [`open downloads`](../commands.md) odpre mapo s prenosi.
3. Opensky vpraša, preden kaj pošlje, kupi, izbriše, premakne ali posname. Pritisnite ali recite **Allow**. Za plačilo ali brisanje morate klikniti ali pritisniti tipki.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Glas je vključen na Macu in v Windows. Tam se govor privzeto pretvori v besedilo v vašem računalniku. Pri pogovoru v živo gre vaš glas k tej UI. Tudi ChatGPT vas sliši neposredno, če je **Turn speech into text on this computer** izklopljeno, kot je na začetku v Linuxu. Preden spregovorite, poglejte **Settings → Voice**. Če je mikrofon izklopljen, odprite **Settings → Access**.

> [!IMPORTANT]
> **Stop** — Končaj sejo v vrstici ali meniju sistemske vrstice. Gemini Live in MiniCPM Live delita zvok mikrofona in sliko glavnega zaslona tudi med tišino. MiniCPM obdeluje tok lokalno. **Start listening when Opensky opens** — Ko je ta možnost vklopljena, se deljenje začne takoj, ko odpreš Opensky. Zapri zasebna okna in spremljaj dejanja. [Zasebnost in tokovi podatkov](../../SECURITY.md)

<kbd>Esc</kbd> — Med opravilom pritisni enkrat za ustavitev in še enkrat v eni sekundi za skrivanje vrstice. V Omarchyju uporabi pravila za plavajoče okno in bližnjice iz vodnika. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/opensky.lua)

### Jezik in lokalni ukazi

**Settings → Voice → Language** — Izberite jezik za kratke glasovne ukaze in odgovore ali uporabite samodejno odkrivanje za izmenjavo jezikov. **Automatic** · [Gradnja iz izvorne kode](#build-from-source) · [Izbirnik jezikov](../screenshots/settings-voice.png)

Vpiši te primere v vrstico, da jih izvedeš brez modela. `Pomakni se navzdol` · `Pomakni se navzgor` · `Odpri kalkulator` · `Odpri brskalnik`

Vpišite ukaz neposredno v vrstico, da preskočite model. Najprej prekinite živahno sejo, da končate zaslon in mikrofone. Za prvi preskus uporabite prazen dokument ali obračunljivo stran.

| Vrsta | Rezultat |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Odpri aplikacijo, ki je na voljo na računalniku. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Priklicite pod kazalnikom. |
| `click` · `type Hello` | Kliknite na kazalnik ali vpišite v aktivno aplikacijo. Pritisnite Enter, da predložite. |
| `press primary+a` · `select all` | Izberite vse z zapovedjo + A na Mac ali Ctrl + A na Windows in Linux. |
| `next tab` · `zoom in` · `bold the selection` | Uporabi bližnjice na tipkovnici. |
| `open downloads` | **Downloads** |
| `label Živjo` | Pokažite začasno oznako. |
| `screenshot` · `record 3` | Preskusno ploščo nadomestite s zaslonom ali shranite tiho WebM v mapi Movije ali videa. Posnetek podpira 1 do 15 sekund. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Daljše zahteve so odvisne od modela. Za govor offline uporabite večjezični šeput, ko podpira jezik. Šepkanje lahko napačno sliši govor in prepoznana ukaz lahko deluje takoj, zato ostani pri tipkovnici. [Whisper](../benchmarks/whisper.md)

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Primerjava med Opensky in OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Prenos in namestitev | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Izbira povezave | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Stroški](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Ali potrebujem ChatGPT?** Ne. Vgrajeni ukazi delujejo brez računa. Storitve v oblaku so lahko plačljive.

**Ali lahko računalnik upravljam z glasom brez interneta?** Da. **Keep it on this Mac** / **this PC** — Zasebno in brezplačno po enem prenosu 1.9 GB. [Lokalni modeli](#local)

**Kaj lahko naročim programu Opensky?** „Pokaži mi gumb za izklop mikrofona.“

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Izbira povezave

| **Settings → Your AI** | Izbira povezave |
| --- | --- |
| **Use ChatGPT** | Uporablja vaš paket ChatGPT. |
| **Keep it on this Mac** / **this PC** | Zasebno in brezplačno po enem prenosu 1.9 GB. |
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

## Lokalni modeli

- **Keep it on this Mac** / **this PC** — Zasebno in brezplačno po enem prenosu 1.9 GB.
- **Connect your own server** — V Linuxu ali za lasten model zaženite strežnik in vnesite njegov naslov. Glas v Linuxu potrebuje Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## Zakasnitev in arhitektura

Opensky se neposredno ukvarja z lokalnimi ukazi. Za druge zahteve zajema zaslon, ko izbrana povezava potrebuje sliko. Inženirski članek pojasnjuje odločitev o zaslonu, zakaj se je zdelo, da je več modelov pogrešalo isto potrditveno škatlo in kako so se izvajali tekoči zvočni in video testi. [V notranjosti Openskyja](https://saadkamal.github.io/opensky/inside-opensky/)

V simuliranem namizju se je ozadje sredi glasovnega posnetka spremenilo iz modrega v rdeče. Gemini Live je v vseh osmih poskusih odgovoril »rdeče«, po štiri poskuse na model. Časi so mediane resničnih klicev API s sintetičnim govorom. Povezava se vzpostavi enkrat na sejo. Drugi čas meri od konca govora do prve zahteve za dejanje, pred klikom ali pritiskom tipke.

| Živ model | Povezava v sekundah | Konec govora v akcijo v sekundah |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Google omejuje video Gemini Live na eno sličico na sekundo. V preizkusih je prva zahteva za dejanje prispela po koncu govora. Skydive meri čas med prikazom novih informacij in klikom, zato rezultati niso neposredno primerljivi. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Omejitev videa](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Metod testiranja in podatki](../latency.md)

Z že naloženim Whisperjem na M3 Maxu z 48 GB pomnilnika je bilo od konca govora do zahteve za pomik 369 ms in ob ponovitvi 309 ms. Posnetek zaslona ni bil potreben. V 20 poskusih z `label` na Apple Siliconu in odprto vrstico je bila mediana 7,7 ms in 95. percentil 10,1 ms do posodobitve prekrivnega sloja pred osvežitvijo zaslona.

V spodnjih preizkusih so modelih videnja zahtevali, da kažejo na sedem kontrolnih ovir. Časovanje se začne s sliko v spomini in se konča, ko Opensky preveri predlagano znamko. V rezultatih so zajeti tudi zgrešeni poskusi.

| Model videnja | Mediana v sekundah | Znaki znotraj cilja |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

V drugem preizkusu je MiniCPM Live prepoznal novo barvo v vseh šestih poskusih z že naloženim modelom. Mediana časa do besedilnega odgovora je bila 1,31 s. V ločeni seji je **Memory Saver** zmanjšal najvišjo izmerjeno porabo pomnilnika strežnika z 11,47 na 9,89 GiB. [Lokalni časovni okvir in ocena modelov](../latency.md#local-models) · [Surovi rezultati](../benchmarks/)

<a id="costs"></a>

## Stroški

Opensky je brezplačen. Vgrajeni ukazi in lokalni modeli nimajo stroškov API. ChatGPT porablja tvojo kvoto za Codex. Ocene v ameriških dolarjih predpostavljajo 30 šestsekundnih glasovnih ukazov na uro, eno dejanje in nadaljnjo zahtevo na ukaz ter novo sejo vsake tri ukaze.

| Povezava | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minut delitve na uro | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 minut delitve na uro | $3.08 | $15.39 | $24.63 |

Obe vrstici za Gemini Live vključujeta istih 30 ukazov. Strošek je odvisen od tega, koliko časa med ukazi še deliš mikrofon in zaslon. [Cene in predpostavke](../costs.md)

## Odpravljanje težav in zasebnost

- Če se traka ne odpre, preverite bližnjico tipkovnice z menijem na posodišču. Hyprland lahko preskrbi privzete ključe. Sledite vodniku Omarchyja in preizkusite bližnjico zaustavitev, preden delegirate dejanja na delovnem mestu. [Vodnik za Linux](../linux.md)
- Če klik, vpis ali snemanje ne uspejo, preverite dovoljenja v sistemu macOS in potrebnih orodjih za računalnik v sistemu Linux. Preskusite proti praznemu dokumentu in preverite uskladitev kazalnika, če uporabljate merjenje prikaza. Na Linuxu lahko Opensky opazi gibanje pokazatelja med opravljanjem naloge, vendar ne more zanesljivo opaziti, ko začnete vpisati.
- Ponudniki v oblaku lahko prejmejo zaslone, zvoke ali transkripte, odvisno od povezave. Lokalne storitve uporabljajo naslove za vračanje. Druga programska oprema na računalniku bi lahko pretvarjala lokalni strežnik, ustavljen proces MiniCPM pa bi lahko zapustil začasne medijske datoteke. [Varnost in zasebnost](../../SECURITY.md)

<a name="build-from-source"></a>

<a id="build-from-source"></a>

## Gradnja iz izvorne kode

Aplikacija, preizkusi in namestitveni paketi so nastali z [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) v Codexu.

Uporabite Node.js 24 in npm. Na Linuxu najprej namestite orodja. [Vodnik za Linux](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Poveljstvo. | Namen |
| --- | --- |
| `npm run check` | Preverite oblikovanje in opravite teste offline. |
| `npm run smoke` | Začnite izoliran grafični test z sintetičnimi podatki o zaslonu in brez modelnih klicev. |
| `npm run test:gemini` | Izmeri zahtevo Gemini Live z simuliranim računalnikom. Uporabljajo se lahko pristojbine za API. [Navodila za preskus](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Poskusite lokalni model z vzorci zaslonov. [Lokalni referenčni vrednosti](../latency.md#local-models) |
| `npm run pack` | Ustvarite in preverite odprto aplikacijo za trenutni operacijski sistem. |
| `npm run dist` | Izgradite namestnike in arhive za ciljni sistem. |

Pri poročanju o napaki vključite operacijski sistem, vnos, ki ste ga poskusili in kaj se je zgodilo. Priročnik, ki prispeva, pojasnjuje zastopne pogone, prepoznavanje ukazov, modelne seje in preverjanje izpustov. [Poročaj o zadevi](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Priročnik prispevkov](../../CONTRIBUTING.md)

## Licenca

Licenca MIT dovoljuje uporabo, spreminjanje in izdelavo lastnih različic Openskyja. Ne potrebuješ računa Opensky ali zasebnega strežnika. Storitve in modeli drugih ponudnikov imajo lastne pogoje. [MIT](../../LICENSE) · [Referenčne kredite](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
