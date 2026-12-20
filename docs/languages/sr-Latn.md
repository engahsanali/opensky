[← Jezici](README.md) · srpski (latinica) · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Najbolja alternativa otvorenog koda za OpenAI Skydive

**Opensky je besplatan AI asistent za macOS, Windows i Linux.** Reci mu ili napiši koje aplikacije da otvori, gde da klikne i šta da upiše u različite prozore. Koristi [ChatGPT](#connections) preko Codexa ili izaberi [Gemini Live](#connections). Za rad bez interneta koristi [Ollama](#local) i [Whisper](#local).

**[Preuzimanje i instalacija](#download)** · [Demonstracija · 33 s](https://saadkamal.github.io/opensky/#demo) · [Prvo pokretanje](#quick-start) · [Poređenje aplikacija Opensky i OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Demonstracija · 33 s"></a>
</p>

**„Možeš li da mi pokažeš recenzije?“** Opensky primećuje da se jedina recenzija na stranici ružičastog fotoaparata odnosi na beli model.

[Izbor veze](#connections) · [Lokalni modeli](#local) · [Kašnjenje i arhitektura](#latency) · [Troškovi](#costs) · [Kompajliranje iz izvornog koda](#build-from-source)

<a id="download"></a>

## Preuzimanje i instalacija

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Kompajliranje iz izvornog koda](#build-from-source)

| Platforma | Preuzmite | Instalacija |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Na Mac računaru prevuci Opensky iz DMG datoteke u fasciklu **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Na Windowsu pokreni `Setup.exe`. Za prenosivi ZIP, izvadite celu fascinu i pokrenute `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | **AppImage** — `chmod +x Opensky-0.9.7-linux-x64.AppImage` → `./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** — Na Linuxu instaliraj potrebne alate, raspakuj arhivu i pokreni `./opensky`. [Linuks vodič](../linux.md) |

Ažuriranja potražite u sistemskoj paleti ili u **Settings → More → Updates**. Opensky jednom dnevno preuzima nove verzije sa GitHub-a i instalira ih kad ga zatvorite. Arhivu `tar.gz` ažurirate sami.

Datoteke za macOS i Windows imaju digitalni potpis. Apple je proverio aplikaciju za Mac i sliku diska putem svoje usluge notarizacije. Za X11 instaliraj `xdotool`. U sistemu Omarchy sa Hyprlandom ostavi aktivan samo jedan ekran. [Omarchy / Hyprland](../linux.md)

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## Demonstracija

[![Opensky kupuje glasnim putem na Linuksu](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

Na demonstraciji Opensky pronalazi roze Instax Mini 13 u prodavnici JB Hi-Fi, otvara recenziju i na zahtev dodaje fotoaparat u korpu. Snimak je nastao na Linuxu koristeći ChatGPT i GPT-6.3 Astra u režimu Fast. Izvršavanje je trajalo 73 sekunde. U snimku od 33 sekunde skraćene su pauze i dodati su sintetički glas i muzika. [Pogledaj sa titlovima](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Druga demonstracija · 3:40 · 2048 → LibreOffice → Excalidraw → pozadina](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[Druga demonstracija · 3:40 · 2048 → LibreOffice → Excalidraw → pozadina](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## Prvo pokretanje

1. Otvorite Opensky i pratite podešavanje. Isprobaće mikrofon, pomoći vam da izaberete AI i zatražiti potreban pristup.
2. Nemate nalog? Izaberite **Decide later** i dovršite podešavanje. Zatim u traku ukucajte `label Zdravo` i pritisnite <kbd>Enter</kbd>. Nakratko se pojavi oznaka. [`open downloads`](../commands.md) otvara fasciklu sa preuzimanjima.
3. Opensky pita pre nego što nešto pošalje, kupi, obriše, premesti ili snimi. Pritisnite ili recite **Allow**. Za plaćanje ili brisanje morate da kliknete ili pritisnete tastere.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Glas je uključen na Macu i Windowsu. Tamo se govor podrazumevano pretvara u tekst na vašem računaru. U razgovoru uživo vaš glas ide toj AI. I ChatGPT vas čuje direktno ako je **Turn speech into text on this computer** isključeno, kao što je u početku na Linuxu. Pre nego što progovorite, pogledajte **Settings → Voice**. Ako je mikrofon isključen, otvorite **Settings → Access**.

> [!IMPORTANT]
> **Stop** — Završi sesiju na traci ili u meniju na sistemskoj traci. Gemini Live i MiniCPM Live dele zvuk mikrofona i sliku glavnog ekrana čak i dok ćutiš. MiniCPM obrađuje prenos lokalno. **Start listening when Opensky opens** — Uz ovu postavku deljenje počinje čim otvoriš Opensky. Zatvori prozore s privatnim sadržajem i prati radnje. [Konfidencialnost i potoci podataka](../../SECURITY.md)

<kbd>Esc</kbd> — Tokom zadatka pritisni jednom za zaustavljanje i još jednom u roku od jedne sekunde da sakriješ traku. Za Omarchy koristi pravila za plutajući prozor i prečice iz vodiča. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/opensky.lua)

### Jezik i lokalne komande

**Settings → Voice → Language** — Izaberite svoj jezik za kratke glasne komande i odgovore, ili koristite automatski detektor za menjanje jezika. **Automatic** · [Kompajliranje iz izvornog koda](#build-from-source) · [Izbor jezika](../screenshots/settings-voice.png)

Unesi ove primere u traku da ih izvršiš bez modela. `Pomeri se nadole` · `Pomeri se nagore` · `Otvori kalkulator` · `Otvori pregledač`

Upišite komandu direktno u bar da biste propustili model. Prestani sa bilo kojim živom sesijom da završiš emisije ekrana i mikrofana. Za prvi test koristite praznu dokumentaciju ili prevarujuću stranicu.

| Tip | Rezultat |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Otvori aplikaciju dostupnu na računarskom računaru. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Prokruti ispod ukazatelя. |
| `click` · `type Hello` | Kliknite na pokazivač ili vnesete u aktivnu aplikaciju. Natisni Enter da biste poslali. |
| `press primary+a` · `select all` | Izaberite sve sa komandom+A na Maku ili KTRL+A na Vindovsu i Linuksu. |
| `next tab` · `zoom in` · `bold the selection` | Koristite skorce klaviature aplikacije. |
| `open downloads` | **Downloads** |
| `label Zdravo` | Pokažite privremenu oznaku. |
| `screenshot` · `record 3` | Zamenite klipbord sa snimkom ekrana, ili spasite tiho VebM u papku Film ili video. Zapis podržava 1 do 15 sekundi. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Duži zahtevi zavise od modela. Za oflajn govor koristite višejezični Visper kada podržava jezik. Šepnje može pogrešno čuti govor i prepoznata komanda može odmah da deluje, tako da ostanete na klaviaturi. [Whisper](../benchmarks/whisper.md)

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Poređenje aplikacija Opensky i OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Preuzimanje i instalacija | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Izbor veze | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Troškovi](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Da li mi treba ChatGPT?** Ne. Ugrađene komande rade bez naloga. Usluge u oblaku mogu se dodatno naplaćivati.

**Mogu li da koristim glasovne komande bez interneta?** Da. **Keep it on this Mac** / **this PC** — Privatno i besplatno posle jednog preuzimanja od 1.9 GB. [Lokalni modeli](#local)

**Šta mogu da zatražim od aplikacije Opensky?** „Pokaži mi dugme za isključivanje mikrofona.“

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Izbor veze

| **Settings → Your AI** | Izbor veze |
| --- | --- |
| **Use ChatGPT** | Koristi vašu ChatGPT pretplatu. |
| **Keep it on this Mac** / **this PC** | Privatno i besplatno posle jednog preuzimanja od 1.9 GB. |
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

- **Keep it on this Mac** / **this PC** — Privatno i besplatno posle jednog preuzimanja od 1.9 GB.
- **Connect your own server** — Na Linuxu ili za sopstveni model pokrenite server i unesite njegovu adresu. Glas na Linuxu zahteva Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## Kašnjenje i arhitektura

Opensky direktno upravlja lokalnim komandama. Za druge zahteve on snima ekran kada je izabranim povezivanjem potrebna slika. Inženjerski članak objašnjava odluku o skrinšotu, zašto je nekoliko modela izgledalo da nedostaje ista kutija za proverenje i kako su se radili živo audio i video testovi. [U Openskiju](https://saadkamal.github.io/opensky/inside-opensky/)

Na simuliranoj radnoj površini pozadina je prešla iz plave u crvenu na polovini glasovnog snimka. Gemini Live je odgovorio „crvena” u svih osam pokušaja, četiri po modelu. Vrednosti su medijane stvarnih API poziva sa sintetičkim govorom. Veza se uspostavlja jednom po sesiji. Drugo vreme se meri od kraja govora do prvog zahteva za radnju, pre klika ili pritiska tastera.

| Živ model | Sprema u sekundi | Kraj reči u akciju za sekundi |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Google ograničava video Gemini Live na jednu sličicu u sekundi. U testu je prvi zahtev za radnju stigao po završetku govora. Skydive meri vreme od prikaza nove informacije do klika, pa rezultati nisu neposredno uporedivi. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Limit videa](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Metod testiranja i podaci](../latency.md)

Sa već učitanim Whisperom na M3 Maxu sa 48 GB memorije, od kraja govora do zahteva za pomeranje prošlo je 369 ms, a u ponovljenom pokušaju 309 ms. Snimci ekrana nisu korišćeni. U 20 pokušaja sa `label` na Apple Siliconu i otvorenom trakom medijana je bila 7,7 ms, a 95. percentil 10,1 ms do osvežavanja sloja, pre osvežavanja ekrana.

Sledeći testovi su zahtevali od modela vidjenja da ukazuju na sedam kontrola. Vreme počinje sa slikom u memoriji i završava se nakon što Opensky proveri predložen znak. U rezultate ulaze i neuspešni pokušaji.

| Model vidjenja | Medijan u sekundama | Znaci unutar ciljeva |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

U drugom testu MiniCPM Live je prepoznao novu boju u svih šest pokušaja sa učitanim modelom. Medijana do tekstualnog odgovora bila je 1,31 s. U odvojenoj sesiji **Memory Saver** je smanjio najveću izmerenu potrošnju memorije servera sa 11,47 na 9,89 GiB. [Lokalni časovi i rezultat modela](../latency.md#local-models) · [Ravi rezultati](../benchmarks/)

<a id="costs"></a>

## Troškovi

Opensky je besplatan. Ugrađene komande i lokalni modeli nemaju API troškove. ChatGPT koristi kvotu za Codex. Procene u američkim dolarima polaze od 30 glasovnih komandi od šest sekundi na sat, jedne radnje i naknadnog zahteva po komandi i nove sesije nakon svake tri komande.

| Sprema | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minuta deljenja na sat | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 minuta deljenja na sat | $3.08 | $15.39 | $24.63 |

Oba reda za Gemini Live računaju istih 30 komandi. Cena zavisi od toga koliko dugo između komandi ostaviš uključeno deljenje mikrofona i ekrana. [Cene i pretpostavke](../costs.md)

## Rešavanje problema i privatnost

- Ako se lenta ne otvara, koristite meni na talinu da biste proverili preskok klaviature. Hiperland može prihvatiti defoltne ključeve. Sledite Omarchy vodič i testirajte prekid za zaustavljanje pre delegacije desktop akcija. [Linuks vodič](../linux.md)
- Ako ne uspete da kliknete, da pišete ili da ulazite, proverite dozvole na makosu i potrebnim nastolnim alatima na Linuksu. Proba protiv praznog dokumenta i proverite upoređivanje ukazatelя ako koristite skaliranje displeja. Na Linuksu, Opensky može primetiti pokret ukaznika tokom zadatka, ali ne može pouzdano otkriti kada počnete da pišete.
- Dostavnici oblaka mogu dobiti snimke ekrana, audio ili transkripte, u zavisnosti od veze. Lokalne službe koriste adrese za povratak. Drugi softver na računaru može se pretstaviti lokalnim serverom, a zaustavljen proces MiniCPM može ostaviti privremeni medijski datoteke iza sebe. [Bezbednost i privatnost](../../SECURITY.md)

<a name="build-from-source"></a>

<a id="build-from-source"></a>

## Kompajliranje iz izvornog koda

Aplikacija, testovi i paketi napravljeni su uz [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) u Codexu.

Koristite Node.js 24 i npm. Na Linuksu, prvo instalirajte računske alate. [Linuks vodič](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Komanda | Cilj |
| --- | --- |
| `npm run check` | Proverite formatiranje i pokrenute oflajn testove. |
| `npm run smoke` | Pokušajte izolovan grafički test sa sintetičnim ekranom podataka i bez modela poziva. |
| `npm run test:gemini` | Izmeri zahtev za Život Blizaca sa simulisanim radnim stopom. Mogu se primene troškove za API-a. [Uputstva za testiranje](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Probajte lokalni model protiv skrinšota uzorka. [Lokalni referentni pokazateli](../latency.md#local-models) |
| `npm run pack` | Izgradite i pregledajte nepakovanu aplikaciju za trenutni operativni sistem. |
| `npm run dist` | Izgradite instalatere i arhive za ciljni sistem. |

Kada prijavite grešku, uključite svoj operativni sistem, ulaz koji ste pokušali i šta se dogodilo. U vodič koji doprinosi objašnjava draйvere za desktop, prepoznavanje komanda, sesije modeli i provere puštanja. [Izvesti problem](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Ulogajući vodič](../../CONTRIBUTING.md)

## Licenca

MIT licenca dozvoljava korišćenje, izmenu i izradu sopstvenih verzija Openskyja. Nisu potrebni nalog za Opensky ni privatni server. Usluge i modeli trećih strana imaju sopstvene uslove. [MIT](../../LICENSE) · [Promerni krediti](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
