[← Jezici](README.md) · hrvatski · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Najbolja alternativa otvorenog koda za OpenAI Skydive

**Opensky je besplatan AI asistent za macOS, Windows i Linux.** Reci mu ili napiši koje aplikacije da otvori, gdje da klikne i što da upiše u različite prozore. Odaberi [ChatGPT](#connections) putem Codexa ili [Gemini Live](#connections). Za rad bez interneta koristi [Ollama](#local) i [Whisper](#local).

**[Preuzimanje i instalacija](#download)** · [Demonstracija · 33 s](https://saadkamal.github.io/opensky/#demo) · [Prvo pokretanje](#quick-start) · [Usporedba aplikacija Opensky i OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Demonstracija · 33 s"></a>
</p>

**„Možeš li mi pokazati recenzije?”** Opensky primjećuje da se jedina recenzija na stranici ružičastog fotoaparata odnosi na bijeli model.

[Odabir veze](#connections) · [Lokalni modeli](#local) · [Kašnjenje i arhitektura](#latency) · [Troškovi](#costs) · [Izgradnja iz izvornog koda](#build-from-source)

<a id="download"></a>

## Preuzimanje i instalacija

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Izgradnja iz izvornog koda](#build-from-source)

| Platforma | Preuzimanje | Instalacija |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Na Macu otvori DMG datoteku i povuci Opensky u mapu **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Na Windowsima pokreni `Setup.exe`. Ako koristiš ZIP, raspakiraj cijelu mapu i pokreni `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | **AppImage** — `chmod +x Opensky-0.9.7-linux-x64.AppImage` → `./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** — Na Linuxu instaliraj potrebne alate, raspakiraj arhivu i pokreni `./opensky`. [Linux vodič](../linux.md) |

Ažuriranja potražite u programskoj traci ili pod **Settings → More → Updates**. Opensky jednom dnevno preuzima nove verzije s GitHuba i instalira ih kad ga zatvorite. Arhivu `tar.gz` ažurirate sami.

Datoteke za macOS i Windows digitalno su potpisane. Apple je potvrdio aplikaciju za Mac i sliku diska svojim sustavom notarizacije. Za X11 instaliraj `xdotool`. Na sustavu Omarchy s Hyprlandom ostavi aktivan samo jedan zaslon. [Omarchy / Hyprland](../linux.md)

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## Demonstracija

[![Opensky kupovina glasom na Linuxu](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

U demonstraciji Opensky pronalazi ružičasti Instax Mini 13 u trgovini JB Hi-Fi, otvara recenziju i na zahtjev dodaje fotoaparat u košaricu. Snimka je nastala na Linuxu uz ChatGPT i GPT-6.3 Astra u načinu Fast. Izvršavanje je trajalo 73 sekunde. Iz isječka od 33 sekunde izbačene su stanke te su dodani sintetizirani glas i glazba. [Pogledaj s titlovima](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Druga demonstracija · 3:40 · 2048 → LibreOffice → Excalidraw → pozadina](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[Druga demonstracija · 3:40 · 2048 → LibreOffice → Excalidraw → pozadina](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## Prvo pokretanje

1. Otvorite Opensky i slijedite postavljanje. Isprobat će mikrofon, pomoći vam odabrati AI i zatražiti potreban pristup.
2. Nemate račun? Odaberite **Decide later** i dovršite postavljanje. Zatim u traku upišite `label Bok` i pritisnite <kbd>Enter</kbd>. Nakratko se pojavi oznaka. [`open downloads`](../commands.md) otvara mapu s preuzimanjima.
3. Opensky pita prije nego što nešto pošalje, kupi, izbriše, premjesti ili snimi. Pritisnite ili recite **Allow**. Za plaćanje ili brisanje morate kliknuti ili pritisnuti tipke.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Glas je uključen na Macu i Windowsima. Ondje se govor prema zadanim postavkama pretvara u tekst na vašem računalu. U razgovoru uživo vaš glas ide toj AI. I ChatGPT vas čuje izravno ako je **Turn speech into text on this computer** isključeno, kao što je isprva na Linuxu. Prije govora pogledajte **Settings → Voice**. Ako je mikrofon isključen, otvorite **Settings → Access**.

> [!IMPORTANT]
> **Stop** — Završi sesiju iz trake ili izbornika u području obavijesti. Gemini Live i MiniCPM Live dijele zvuk mikrofona i glavni zaslon čak i kad ne govoriš. MiniCPM obrađuje prijenos lokalno. **Start listening when Opensky opens** — Uz ovu postavku dijeljenje počinje čim otvoriš Opensky. Zatvori privatne prozore i prati radnje. [Privatnost i tokovi podataka](../../SECURITY.md)

<kbd>Esc</kbd> — Pritisni jednom za zaustavljanje radnje i ponovno unutar sekunde za skrivanje trake. Za Omarchy primijeni pravila za plutajući prozor i prečace iz vodiča. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/opensky.lua)

### Jezik i lokalne naredbe

**Settings → Voice → Language** — Izaberite jezik za kratke glasovne zapovijedi i odgovore ili koristite automatsko otkrivanje za promjenu jezika. **Automatic** · [Izgradnja iz izvornog koda](#build-from-source) · [Izbornik jezika](../screenshots/settings-voice.png)

Upiši ove primjere u traku da ih pokreneš bez modela. `Pomakni se dolje` · `Pomakni se gore` · `Otvori kalkulator` · `Otvori preglednik`

Napiši komandu direktno u traku da preskočiš model. Zaustavite bilo kakvu uživo sesiju prvo završiti ekran i mikrofone struje. Za prvi test upotrebite prazan dokument ili preglednu stranicu.

| Vrsta | Rezultat |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Otvori aplikaciju dostupnu na svom radnom mjestu. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Pomiče sadržaj ispod pokazivača. |
| `click` · `type Hello` | Klikne na mjestu pokazivača ili upiše tekst u aktivnu aplikaciju. Potvrdi naredbu tipkom Enter. |
| `press primary+a` · `select all` | Odabire sve tipkama Command+A na Macu ili Ctrl+A u Windowsu i Linuxu. |
| `next tab` · `zoom in` · `bold the selection` | Koristi tipkovne prečace aplikacije. |
| `open downloads` | **Downloads** |
| `label Bok` | Pokaži privremenu oznaku. |
| `screenshot` · `record 3` | Kopira snimku zaslona u međuspremnik ili sprema videozapis bez zvuka u formatu WebM u mapu Movies ili Videos. Snimanje može trajati od 1 do 15 sekundi. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Duže zahtjeve zavise od modela. Za offline govor koristite višejezični Whisper kada podržava jezik. Šaptanje može pogrešno čuti govor i prepoznata zapovijed može odmah djelovati, tako da ostanite na tastaturi. [Whisper](../benchmarks/whisper.md)

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Usporedba aplikacija Opensky i OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Preuzimanje i instalacija | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Odabir veze | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Troškovi](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Treba li mi ChatGPT?** Ne. Ugrađene naredbe rade bez računa. Usluge u oblaku mogu se dodatno naplaćivati.

**Mogu li davati glasovne naredbe bez interneta?** Da. **Keep it on this Mac** / **this PC** — Privatno i besplatno nakon jednog preuzimanja od 1.9 GB. [Lokalni modeli](#local)

**Što mogu zatražiti od aplikacije Opensky?** „Pokaži mi gumb za isključivanje mikrofona.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Odabir veze

| **Settings → Your AI** | Odabir veze |
| --- | --- |
| **Use ChatGPT** | Koristi vašu ChatGPT pretplatu. |
| **Keep it on this Mac** / **this PC** | Privatno i besplatno nakon jednog preuzimanja od 1.9 GB. |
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

- **Keep it on this Mac** / **this PC** — Privatno i besplatno nakon jednog preuzimanja od 1.9 GB.
- **Connect your own server** — Na Linuxu ili za vlastiti model pokrenite poslužitelj i upišite njegovu adresu. Glas na Linuxu treba Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## Kašnjenje i arhitektura

Opensky se direktno bavi lokalnim zapovjedama. Za druge zahtjeve snima ekran kada odabrana veza zahtijeva sliku. Tehnički članak objašnjava odluku o snimanju ekrana, zašto se čini da nekoliko modela nedostaje ista kontrolna kutija i kako su provedeni uživo audio i video testovi. [U Openskyju](https://saadkamal.github.io/opensky/inside-opensky/)

U simulaciji se pozadina promijenila iz plave u crvenu usred glasovne snimke. Gemini Live odgovorio je „crvena” u svih osam pokušaja, četiri po modelu. Tablica prikazuje medijane stvarnih API poziva sa sintetiziranim govorom. Povezivanje se obavlja jednom po sesiji. Drugo vrijeme mjeri se od kraja govora do prvog zahtjeva za radnju, prije klika ili pritiska tipke.

| Živ model | Povezivanje u sekundi | Kraj govora do akcije u sekundi |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Google ograničava video za Gemini Live na jednu sličicu u sekundi. U testovima je prvi zahtjev za radnju stigao po završetku govora. Skydive mjeri od prikaza nove informacije do klika, pa rezultati nisu izravno usporedivi. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Video ograničenje](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Metod i podaci o ispitivanju](../latency.md)

S već učitanim Whisperom na M3 Maxu s 48 GB memorije, od kraja govora do zahtjeva za pomicanje prošlo je 369 ms, u ponavljanju 309 ms. Oba pokušaja prošla su bez snimke zaslona. U 20 izvođenja naredbe `label` na Apple Siliconu s otvorenom trakom medijan je bio 7,7 ms, a 95. percentil 10,1 ms do ažuriranja sloja, prije osvježavanja zaslona.

Sljedeći testovi tražili su od modela vida da ukazuju na sedam kontrola. Vrijeme počinje s slikom u pamćenju i završava nakon što Opensky provjeri predloženi znak. U rezultate se ubrajaju i neuspjeli pokušaji.

| Modela vizije | Medijan u sekundi | Znakovi unutar cilja |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

U drugom je testu MiniCPM Live prepoznao novu boju u svih šest pokušaja s učitanim modelom. Medijan do tekstnog odgovora bio je 1,31 s. U zasebnoj sesiji **Memory Saver** smanjio je najveću izmjerenu potrošnju memorije poslužitelja s 11,47 na 9,89 GiB. [Brzina i preciznost lokalnih modela](../latency.md#local-models) · [Izvorni rezultati](../benchmarks/)

<a id="costs"></a>

## Troškovi

Opensky je besplatan. Ugrađene naredbe i lokalni modeli nemaju API naknade. ChatGPT troši tvoju kvotu za Codex. Procjene u američkim dolarima polaze od 30 glasovnih naredbi od šest sekundi po satu, jedne radnje i naknadnog zahtjeva po naredbi te nove sesije nakon svake tri naredbe.

| Povezivanje | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minuta dijeljenja na sat | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 minuta dijeljenja na sat | $3.08 | $15.39 | $24.63 |

Oba retka Gemini Live računaju istih 30 naredbi. Račun ovisi o tome koliko dugo između naredbi ostaviš uključeno dijeljenje zvuka i zaslona. [Cijene i pretpostavke](../costs.md)

## Rješavanje problema i privatnost

- Ako se traka ne otvara, provjeri tipkovne prečace u izborniku na programskoj traci. Hyprland može presresti zadane prečace. Prije prve naredbe provjeri radi li prečac za zaustavljanje. [Vodič za Linux i Omarchy](../linux.md)
- Ako klikovi, unos teksta ili snimanje ne rade, provjeri dopuštenja na Macu i instalirane alate na Linuxu. Otvori prazan dokument i provjeri položaj pokazivača ako koristiš skaliranje zaslona. Na Linuxu Opensky može otkriti pomak pokazivača tijekom zadatka, ali ne prepoznaje pouzdano kad počneš tipkati.
- Ovisno o načinu povezivanja, pružatelji usluga u oblaku mogu dobiti slike zaslona, zvuk ili prijepise. Lokalne usluge koriste povratnu adresu računala. Drugi programi mogu se predstaviti kao lokalni poslužitelj. Nakon prekida procesa MiniCPM mogu ostati privremene medijske datoteke. [Sigurnost i privatnost](../../SECURITY.md)

<a name="build-from-source"></a>

<a id="build-from-source"></a>

## Izgradnja iz izvornog koda

Aplikacija, testovi i paketi izrađeni su uz [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) u Codexu.

Koristite Node.js 24 i npm. Na Linuxu, prvo instaliraj desktop alate. [Linux vodič](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Naredba | Svrha |
| --- | --- |
| `npm run check` | Provjeri oblikovanje koda i pokreni lokalne testove. |
| `npm run smoke` | Pokrenite izolirani grafički test s sintetskim ekranskim podacima i bez modela poziva. |
| `npm run test:gemini` | Izmjeri odziv usluge Gemini Live na simuliranoj radnoj površini. Pozivi API-ja mogu se naplatiti. [Uputstva za ispitivanje](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Provjerite lokalni model s uzorcima ekrana. [Lokalni referentni vrijednosti](../latency.md#local-models) |
| `npm run pack` | Izgradite i provjerite aplikaciju za trenutni operativni sustav. |
| `npm run dist` | Izgradi instalatore i arhive za ciljani sustav. |

Kad prijavljuješ grešku, navedi operativni sustav, naredbu i što se dogodilo. [Prijavite problem](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Vodič za doprinos projektu](../../CONTRIBUTING.md)

## Licenca

Licenca MIT dopušta uporabu, izmjene i izradu vlastitih verzija Openskyja. Ne trebaju ti račun za Opensky ni privatni pozadinski poslužitelj. Usluge i modeli trećih strana imaju vlastite uvjete. [MIT](../../LICENSE) · [Sredstva za referentne vrijednosti](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
