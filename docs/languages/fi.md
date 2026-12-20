[← Kielet](README.md) · suomi · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Paras avoimen lähdekoodin vaihtoehto OpenAI Skydive -sovellukselle

**Opensky on maksuton tekoälyagentti macOS:lle, Windowsille ja Linuxille.** Pyydä sitä puhumalla tai kirjoittamalla avaamaan sovelluksia, napsauttamaan painikkeita ja syöttämään tekstiä eri ikkunoihin. Käytä [ChatGPT](#connections):tä Codexin kautta tai valitse [Gemini Live](#connections). [Ollama](#local)n ja [Whisper](#local)in avulla voit työskennellä ilman verkkoyhteyttä.

**[Lataus ja asennus](#download)** · [Esittely · 33 s](https://saadkamal.github.io/opensky/#demo) · [Ensimmäinen käynnistys](#quick-start) · [Openskyn ja OpenAI Skydiven vertailu](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Esittely · 33 s"></a>
</p>

**”Voitko näyttää arvostelut?”** Opensky löytää vaaleanpunaisen kameran sivulta yhden arvostelun ja huomaa, että se koskee valkoista mallia.

[Yhteyden valinta](#connections) · [Paikalliset mallit](#local) · [Viive ja arkkitehtuuri](#latency) · [Kustannukset](#costs) · [Kääntäminen lähdekoodista](#build-from-source)

<a id="download"></a>

## Lataus ja asennus

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Kääntäminen lähdekoodista](#build-from-source)

| Alusto | Lasketaan | Asennus |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Avaa Macissa DMG-tiedosto ja vedä Opensky kansioon **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Suorita Windowsissa `Setup.exe`. Lähetettävän ZIP:n osalta otetaan koko kansion ja käynnistetään `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | **AppImage** — `chmod +x Opensky-0.9.7-linux-x64.AppImage` → `./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** — Asenna Linuxissa tarvittavat työkalut, pura paketti ja suorita `./opensky`. [Linux-ohje](../linux.md) |

Etsi päivityksiä ilmaisinalueelta tai kohdasta **Settings → More → Updates**. Opensky hakee uudet versiot GitHubista kerran päivässä ja asentaa ne, kun suljet sen. Päivitä `tar.gz` itse.

macOS- ja Windows-lataukset on allekirjoitettu. Apple on vahvistanut Mac-sovelluksen ja levykuvan notarointipalvelussaan. Asenna X11:tä varten `xdotool`. Käytä Omarchyssa Hyprlandin kanssa vain yhtä aktiivista näyttöä. [Omarchy / Hyprland](../linux.md)

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## Esittely

[![Opensky ostaa äänen kautta Linuxissa](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

Esittelyssä Opensky löytää JB Hi-Fi -kaupasta vaaleanpunaisen Instax Mini 13 -kameran, avaa arvostelun ja lisää kameran pyydettäessä ostoskoriin. Tallenne tehtiin Linuxissa ChatGPT:llä ja GPT-6.3 Astran Fast-tilalla. Suoritus kesti 73 sekuntia. 33 sekunnin videosta on poistettu taukoja ja siihen on lisätty synteettinen kertojaääni ja musiikkia. [Katso tekstitettynä](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Toinen esittely · 3:40 · 2048 → LibreOffice → Excalidraw → taustakuva](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[Toinen esittely · 3:40 · 2048 → LibreOffice → Excalidraw → taustakuva](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## Ensimmäinen käynnistys

1. Avaa Opensky ja seuraa käyttöönottoa. Se kokeilee mikrofonia, auttaa valitsemaan tekoälyn ja pyytää tarvitsemansa luvat.
2. Eikö sinulla ole tiliä? Valitse **Decide later** ja vie käyttöönotto loppuun. Kirjoita sitten palkkiin `label Hei` ja paina <kbd>Enter</kbd>. Näkyviin tulee hetkeksi selite. [`open downloads`](../commands.md) avaa latauskansion.
3. Opensky kysyy ennen kuin se lähettää, ostaa, poistaa, siirtää tai tallentaa mitään. Paina tai sano **Allow**. Maksaminen ja poistaminen vaativat napsautuksen tai näppäimet.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Puhe kuuluu Mac- ja Windows-versioihin. Niissä puheesi muuttuu oletuksena tekstiksi omalla tietokoneellasi. Live-keskustelussa äänesi menee kyseiselle tekoälylle. Myös ChatGPT kuulee sinut suoraan, jos **Turn speech into text on this computer** on pois päältä, kuten se Linuxissa aluksi on. Katso **Settings → Voice** ennen kuin puhut. Jos mikrofoni on pois päältä, avaa **Settings → Access**.

> [!IMPORTANT]
> **Stop** — Lopeta istunto palkista tai ilmaisinalueen valikosta. Gemini Live ja MiniCPM Live lähettävät mikrofonin ääntä ja ensisijaisen näytön kuvaa myös hiljaisuuden aikana. MiniCPM käsittelee lähetteen paikallisesti. **Start listening when Opensky opens** — Kun asetus on käytössä, jakaminen alkaa heti Opensky-sovelluksen avautuessa. Sulje yksityiset ikkunat ja seuraa toimintoja. [Yksityisyys ja tietolähteet](../../SECURITY.md)

<kbd>Esc</kbd> — Keskeytä tehtävä painamalla kerran ja piilota palkki painamalla uudelleen sekunnin sisällä. Omarchyssa käytä oppaan kelluvan ikkunan sääntöjä ja pikanäppäimiä. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/opensky.lua)

### Kieli ja paikalliset komennot

**Settings → Voice → Language** — Valitse kielesi lyhyille ääniohjeille ja vastauksille tai käytä automaattista havaintoa kieleen vaihtamiseksi. **Automatic** · [Kääntäminen lähdekoodista](#build-from-source) · [Kielivalinta](../screenshots/settings-voice.png)

Kokeile näitä komentoja kirjoittamalla ne palkkiin. Niihin ei tarvita mallia. `Vieritä alas` · `Vieritä ylös` · `Avaa laskin` · `Avaa selain`

Kirjoita käsky suoraan baariin, jotta voit ohittaa mallin. Pysäyttäkää kaikki live-sessiot ja lopettakaa näytön ja mikrofonin virtaukset. Ensimmäisessä testissä käytetään tyhjää asiakirjaa tai liukuvaa sivua.

| Tyyppi | Tulos |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Avaa työpöytäsi käytettävissä oleva sovellus. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Käänny näppärin alle. |
| `click` · `type Hello` | Klikkaa osoitteeseen tai kirjoita aktiiviseen sovellukseen. Paina Enter, jotta lähetät. |
| `press primary+a` · `select all` | Valitse kaikki Käsky+A Mac-ohjelmassa tai Ctrl+A Windowsissa ja Linuxissa. |
| `next tab` · `zoom in` · `bold the selection` | Käytä sovelluksen klaviattorit. |
| `open downloads` | **Downloads** |
| `label Hei` | Näytä väliaikainen merkki. |
| `screenshot` · `record 3` | Vaihda levylevylle näytönkuva tai tallenna hiljainen WebM elokuvien tai videoiden kansiossa. Nauhoitus kestää 1-15 sekuntia. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Pitemmät pyynnöt riippuvat mallista. Käytä monikielistä Whisperia offline-puheessa, kun se tukee kieltä. Kuiskaus voi väärin kuulla puhetta ja tunnettava käsky voi toimia välittömästi, joten pysy näppärillä. [Whisper](../benchmarks/whisper.md)

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Openskyn ja OpenAI Skydiven vertailu

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Lataus ja asennus | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Yhteyden valinta | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Kustannukset](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Tarvitsenko ChatGPT:tä?** Et. Sisäänrakennetut komennot toimivat ilman tiliä. Pilvipalveluista voidaan veloittaa erikseen.

**Toimiiko ääniohjaus ilman verkkoyhteyttä?** Kyllä. **Keep it on this Mac** / **this PC** — Yksityinen ja maksuton yhden 1.9 GB:n latauksen jälkeen. [Paikalliset mallit](#local)

**Mitä voin pyytää Openskyltä?** ”Näytä mikrofonin mykistyspainike.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Yhteyden valinta

| **Settings → Your AI** | Yhteyden valinta |
| --- | --- |
| **Use ChatGPT** | Käyttää ChatGPT-tilaustasi. |
| **Keep it on this Mac** / **this PC** | Yksityinen ja maksuton yhden 1.9 GB:n latauksen jälkeen. |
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

## Paikalliset mallit

- **Keep it on this Mac** / **this PC** — Yksityinen ja maksuton yhden 1.9 GB:n latauksen jälkeen.
- **Connect your own server** — Linuxissa tai omaa mallia varten käynnistä palvelin ja anna sen osoite. Puhe vaatii Linuxissa Whisperin.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## Viive ja arkkitehtuuri

Opensky käsittelee paikallisia käskyjä suoraan. Muissa pyyntöissä se kuvaa näyttöä, kun valittu yhteys tarvitsee kuvan. Tekniikan artikkelissa selitetään näytösvalintapäätöstä, miksi useat mallit näyttivät unohtaneen saman tarkistuslaatikon ja miten live-audio- ja videotestit suoritettiin. [Sisällä Opensky](https://saadkamal.github.io/opensky/inside-opensky/)

Simuloidun työpöydän tausta vaihtui sinisestä punaiseksi kesken äänitteen. Gemini Live vastasi kaikissa kahdeksassa kokeessa punainen, neljä kertaa mallia kohti. Taulukossa ovat oikeiden API-kutsujen mediaanit synteettistä puhetta käyttäen. Yhteys avataan kerran istunnossa. Toinen aika alkaa puheen päättyessä ja päättyy ensimmäiseen toimintopyyntöön ennen napsautusta tai näppäinpainallusta.

| Elävä malli | Yhteys sekunnissa | Puhelun loppu toiminnaksi sekunnissa. |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Google rajoittaa Gemini Liven videon yhteen kuvaan sekunnissa. Testeissä ensimmäinen toimintopyyntö tuli vasta puheen päätyttyä. Skydive mittaa ajan uuden tiedon ilmestymisestä napsautukseen, joten tuloksia ei voi verrata suoraan. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Videojen rajoitus](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Testimenetelmä ja tiedot](../latency.md)

Kun Whisper oli jo valmiiksi ladattu 48 Gt:n M3 Max -koneella, vierityskomento vei puheen lopusta toimintopyyntöön 369 ms ja toistossa 309 ms. Kuvakaappausta ei tarvittu. Avoimella palkilla 20 `label`-ajon mediaani Apple Siliconilla oli 7,7 ms ja 95. persentiili 10,1 ms kerroksen päivitykseen asti, ennen näytön virkistymistä.

Seuraavassa olevissa testeissä vaadittiin näkömalleja osoittamaan seitsemän ohjausta. Aika alkaa muistissa olevasta kuvasta ja päättyy, kun Opensky tarkistaa ehdotetun merkkin. Myös kohteen ohi menneet yritykset lasketaan mukaan.

| Näynmalli | Keskimääräinen sekunnissa | Merkit kohteen sisällä |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

MiniCPM Live tunnisti toisessa testissä uuden värin kaikilla kuudella yrityksellä, kun malli oli jo ladattu. Tekstivastauksen mediaani oli 1,31 s. Erillisessä istunnossa **Memory Saver** vähensi palvelimen mitattua muistihuippua 11,47:stä 9,89 GiB:iin. [Paikalliset mallien ajoitukset ja pisteet](../latency.md#local-models) · [Raaka-aineet](../benchmarks/)

<a id="costs"></a>

## Kustannukset

Opensky on ilmainen. Paikallisista malleista ja sisäisistä komennoista ei peritä API-maksuja. ChatGPT käyttää Codex-kiintiötäsi. Arviot ovat Yhdysvaltain dollareina. Oletuksena on 30 kuuden sekunnin puhekomentoa tunnissa, yksi toiminto ja jatkopäivitys komentoa kohti sekä uusi istunto kolmen komennon välein.

| Yhteys | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minuutin jakaminen tunnissa | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 minuuttia jakamista tunnissa | $3.08 | $15.39 | $24.63 |

Molemmilla Gemini Live -riveillä on samat 30 komentoa. Hinta riippuu siitä, kuinka pitkään mikrofoni ja näyttö ovat jaettuina komentojen välissä. [Hinnat ja oletukset](../costs.md)

## Vianmääritys ja tietosuoja

- Jos panee ei avaudu, tarkista näppäilylähdytys laatikossa. Hyprland voi havaita oletus avaimet. Seuraa Omarchy- oppaan ja testaa pysäyttämispisteen ennen työpöytätoimien siirtämistä. [Linux-ohje](../linux.md)
- Jos klikkaukset, kirjoittaminen tai tallentaminen epäonnistuvat, tarkista käyttöoikeudet macOSissa ja tarvittavat työpöydän työkalut Linuxissa. Kokeile tyhjässä asiakirjassa ja tarkista näyttölaitteen asennus, jos näytön mittakaava käytetään. Linuxissa Opensky voi havaita osoittajan liikkuvuutta tehtävän aikana, mutta ei voi luotettavasti havaita, kun aloitat kirjoittaa.
- Pilvipalveluntarjoajat voivat vastaanottaa näytön, äänen tai transkriptien, riippuen yhteydestä. Paikalliset palvelut käyttävät kierroksen osoitteita. Muita tietokoneen ohjelmistoja voi esittää paikallista palvelimen, ja pysähtynyt MiniCPM-prosessi voi jättää väliaikaisia media-tiedostoja. [Turvallisuus ja yksityisyys](../../SECURITY.md)

<a name="build-from-source"></a>

<a id="build-from-source"></a>

## Kääntäminen lähdekoodista

Sovellus, testit ja paketit tehtiin Codexissa [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) -mallilla.

Käytä Node.js 24 ja npm. Linuxissa asennetaan ensin työpöytävälineet. [Linux-ohje](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Komentaja | Tavoitteena |
| --- | --- |
| `npm run check` | Tarkista muotoilu ja suorittaa offline-testit. |
| `npm run smoke` | Käynnistä erillinen graafinen testi, jossa on synteettisiä näytötietoja ja ei ole mallipuheita. |
| `npm run test:gemini` | Mittauta Gemini Live-pyyntö simuloidulla työpöydällä. API-maksuja voidaan soveltaa. [Testiohjeet](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Kokeile paikallista mallia näytönkuviin nähden. [Paikalliset vertailuarvot](../latency.md#local-models) |
| `npm run pack` | Rakenna ja tarkista pakattu sovellus nykyiseen käyttöjärjestelmään. |
| `npm run dist` | Rakenna asentajat ja arkistoja kohdejärjestelmälle. |

Ilmoittaessasi virheen, sisälly operaatiosysteemisi, yritetty sisällö ja mitä tapahtui. Toimittajan oppaan sisältyvä ohje selittää työpöytäpotilaita, käskyn tunnistamista, mallien istuntoja ja vapautuskontrolloja. [Ilmoittakaa ongelma](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Toimittajan ohje](../../CONTRIBUTING.md)

## Lisenssi

MIT-lisenssi sallii Opensky-sovelluksen käytön, muokkaamisen ja omien versioiden tekemisen. Opensky-tiliä tai yksityistä taustapalvelua ei tarvita. Kolmansien osapuolten palveluihin ja malleihin sovelletaan niiden omia ehtoja. [MIT](../../LICENSE) · [Vertailukrediitit](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
