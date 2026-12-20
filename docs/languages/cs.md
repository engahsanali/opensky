[← Jazyky](README.md) · čeština · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Nejlepší open source alternativa k OpenAI Skydive

**Opensky je bezplatný AI agent pro macOS, Windows a Linux.** Řekněte mu nebo napište, které aplikace má otevřít, kam má kliknout a co má v jednotlivých oknech napsat. Vyberte si [ChatGPT](#connections) přes Codex nebo [Gemini Live](#connections). Pro práci bez internetu použijte [Ollama](#local) a [Whisper](#local).

**[Stažení a instalace](#download)** · [Ukázka · 33 s](https://saadkamal.github.io/opensky/#demo) · [První spuštění](#quick-start) · [Srovnání Opensky a OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Ukázka · 33 s"></a>
</p>

**„Můžeš mi ukázat recenze?“** Opensky upozorní, že jediná recenze na stránce růžového fotoaparátu se týká bílé varianty.

[Výběr připojení](#connections) · [Místní modely](#local) · [Odezva a architektura](#latency) · [Náklady](#costs) · [Sestavení ze zdrojového kódu](#build-from-source)

<a id="download"></a>

## Stažení a instalace

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Sestavení ze zdrojového kódu](#build-from-source)

| Platforma | Stáhnout | Instalace |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Na Macu otevřete soubor DMG a přetáhněte Opensky do složky **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Ve Windows spusťte `Setup.exe`. Pro přenosný ZIP vytáhněte celý složku a spuštějte `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | **AppImage** — `chmod +x Opensky-0.9.7-linux-x64.AppImage` → `./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** — V Linuxu nainstalujte potřebné nástroje, rozbalte archiv a spusťte `./opensky`. [Linuxový průvodce](../linux.md) |

Aktualizace najdete v oznamovací oblasti nebo v **Settings → More → Updates**. Opensky jednou denně stáhne z GitHubu nové verze a nainstaluje je, když ho ukončíte. Archiv `tar.gz` si aktualizujete sami.

Soubory ke stažení pro macOS a Windows jsou podepsané. Apple ověřil aplikaci pro Mac i obraz disku prostřednictvím své notarizační služby. Pro X11 nainstalujte `xdotool`. V Omarchy s Hyprlandem ponechte aktivní jen jednu obrazovku. [Omarchy / Hyprland](../linux.md)

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## Ukázka

[![Opensky nakupování hlasem na Linuxu](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

V ukázce Opensky našel růžový fotoaparát Instax Mini 13 v obchodě JB Hi-Fi, otevřel recenzi a na požádání přidal fotoaparát do košíku. Záznam vznikl v Linuxu s ChatGPT a GPT-6.3 Astra v režimu Fast. Průběh trval 73 sekund. Ve 33sekundovém videu jsou vystřižené pauzy a přidaný syntetický komentář a hudba. [Přehrát s titulky](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Druhá ukázka · 3:40 · 2048 → LibreOffice → Excalidraw → tapeta](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[Druhá ukázka · 3:40 · 2048 → LibreOffice → Excalidraw → tapeta](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## První spuštění

1. Otevřete Opensky a projděte nastavením. Vyzkouší mikrofon, pomůže vybrat AI a požádá o potřebný přístup.
2. Nemáte účet? Zvolte **Decide later** a dokončete nastavení. Potom do lišty napište `label Ahoj` a stiskněte <kbd>Enter</kbd>. Krátce se zobrazí popisek. [`open downloads`](../commands.md) otevře složku Stažené soubory.
3. Opensky se zeptá, než něco odešle, koupí, smaže, přesune nebo nahraje. Stiskněte nebo řekněte **Allow**. Platbu a mazání musíte potvrdit kliknutím nebo klávesami.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Hlas je na Macu a ve Windows součástí aplikace. Řeč se tam ve výchozím stavu převádí na text ve vašem počítači. Při živém rozhovoru jde váš hlas do dané AI. ChatGPT vás také slyší přímo, když je **Turn speech into text on this computer** vypnuté, jako zpočátku v Linuxu. Než promluvíte, podívejte se do **Settings → Voice**. Pokud je mikrofon vypnutý, otevřete **Settings → Access**.

> [!IMPORTANT]
> **Stop** — Ukončete relaci z lišty nebo z nabídky v oznamovací oblasti. Gemini Live a MiniCPM Live sdílejí zvuk z mikrofonu i hlavní obrazovku, i když nemluvíte. MiniCPM zpracovává přenos místně. **Start listening when Opensky opens** — Po zapnutí této volby se sdílení spustí při otevření Opensky. Zavřete soukromá okna a sledujte prováděné akce. [Soukromí a toky dat](../../SECURITY.md)

<kbd>Esc</kbd> — Jedním stiskem během úkolu zastavíte práci a dalším do jedné sekundy skryjete lištu. Pro Omarchy použijte pravidla plovoucího okna a zkratky z příručky. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/opensky.lua)

### Jazyk a místní příkazy

**Settings → Voice → Language** — Vyberte si svůj jazyk pro krátké hlasové příkazy a odpovědi nebo použijte automatické detekci pro změnu jazyka. **Automatic** · [Sestavení ze zdrojového kódu](#build-from-source) · [Výběr jazyka](../screenshots/settings-voice.png)

Zadejte tyto příklady do lišty a vyzkoušejte si příkazy bez modelu. `Posuň stránku dolů` · `Přejdi nahoru` · `Otevři kalkulačku` · `Otevři prohlížeč`

Zapíšejte příkaz přímo do pruhy, abyste přeskočili model. Zastavte jakoukoliv živou sérii, abyste ukončili vysílání obrazovky a mikrofonu. Při první zkoušce použijte prázdný dokument nebo převrátitelnou stránku.

| Typ | Výsledek |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Otevři aplikaci dostupnou na počítači. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Skládejte pod ukazatelem. |
| `click` · `type Hello` | Klikněte na ukazatel nebo zadajte do aktivní aplikace. K podání stiskněte položku Enter. |
| `press primary+a` · `select all` | Vyberte všechny pomocí příkazu + A na Mac nebo Ctrl + A na Windows a Linux. |
| `next tab` · `zoom in` · `bold the selection` | Použijte klávesnice aplikace. |
| `open downloads` | **Downloads** |
| `label Ahoj` | Ukažte dočasnou značku. |
| `screenshot` · `record 3` | Nahradit desku s snímačem obrazovky, nebo uložit tichý WebM v složce Filmy nebo videa. Záznam podporuje 1 až 15 sekund. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Další požadavky závisí na modelu. Pro offline řeč používejte vícejazyčný Whisper, pokud podporuje jazyk. Šepka může špatně slyšet řeč a rozpoznatelný příkaz může okamžitě jednat, takže zůstaňte na klávesnici. [Whisper](../benchmarks/whisper.md)

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Srovnání Opensky a OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Stažení a instalace | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Výběr připojení | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Náklady](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Potřebuji ChatGPT?** Ne. Vestavěné příkazy fungují bez účtu. Cloudové služby mohou být placené.

**Můžu počítač ovládat hlasem i offline?** Ano. **Keep it on this Mac** / **this PC** — Soukromé a zdarma po jednom stažení 1.9 GB. [Místní modely](#local)

**O co můžu Opensky požádat?** „Ukaž mi tlačítko pro ztlumení mikrofonu.“

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Výběr připojení

| **Settings → Your AI** | Výběr připojení |
| --- | --- |
| **Use ChatGPT** | Využívá váš tarif ChatGPT. |
| **Keep it on this Mac** / **this PC** | Soukromé a zdarma po jednom stažení 1.9 GB. |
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

## Místní modely

- **Keep it on this Mac** / **this PC** — Soukromé a zdarma po jednom stažení 1.9 GB.
- **Connect your own server** — V Linuxu nebo pro vlastní model spusťte server a zadejte jeho adresu. Hlas v Linuxu potřebuje Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## Odezva a architektura

Opensky se přímo zabývá rozpoznatelnými místními rozkazy. Pro jiné požadavky zachytí obrazovku, když vybrané připojení potřebuje obraz. V inženýrském článku je vysvětleno rozhodnutí o snímku obrazovky, proč se zdálo, že několik modelů chybí stejnou kontrolní skříňku a jak byly provedeny živé audio a video testy. [Uvnitř Opensky.](https://saadkamal.github.io/opensky/inside-opensky/)

Na simulované ploše se uprostřed hlasového záznamu změnilo pozadí z modrého na červené. Gemini Live ve všech osmi pokusech odpovědělo „červené“, čtyřikrát u každého modelu. Časy jsou mediány skutečných volání API se syntetickou řečí. Připojení probíhá jednou za relaci. Druhý čas začíná na konci řeči a končí požadavkem na první akci před kliknutím nebo stiskem klávesy.

| Živý model | Připojení v sekundách | Konec řeči do akce v sekundách |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Google u Gemini Live povoluje jeden snímek za sekundu. V tomto testu přišel první požadavek na akci až po konci řeči. Skydive měří čas od zobrazení nové informace do kliknutí, takže výsledky nejsou přímo srovnatelné. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Video omezení](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Zkušební metoda a údaje](../latency.md)

S již načteným Whisper na M3 Max s 48 GB paměti trvalo odeslání požadavku na posun od konce řeči 369 ms a při opakování 309 ms. Ani jednou se nepořizoval snímek obrazovky. Při 20 pokusech s příkazem `label` a otevřenou lištou na Apple Silicon byl medián 7,7 ms a 95. percentil 10,1 ms do aktualizace překryvu před překreslením displeje.

Níže uvedené testy požádali modely vidění, aby ukazovaly na sedm ovládacích prvků. Časování začíná s obrázkem v paměti a končí poté, co Opensky zkontroluje navrhovanou značku. Do výsledků se počítají i chybné pokusy.

| Model vidění | Medián v sekundách | Známky uvnitř cíle |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

V samostatném testu MiniCPM Live určil novou barvu ve všech šesti pokusech s již načteným modelem. Medián do textové odpovědi byl 1,31 s. Při jiném měření klesla nejvyšší naměřená spotřeba paměti serveru s **Memory Saver** z 11,47 na 9,89 GiB. [Lokální načasování a hodnocení modelů](../latency.md#local-models) · [Výsledky suroviny](../benchmarks/)

<a id="costs"></a>

## Náklady

Opensky je zdarma. Vestavěné příkazy a místní modely nemají poplatky za API. ChatGPT čerpá váš limit v Codexu. Odhady v amerických dolarech počítají s 30 šestisekundovými hlasovými příkazy za hodinu, jednou akcí a následným požadavkem na příkaz a novou relací po každých třech příkazech.

| Spojení | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minut sdílení na hodinu | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 minut sdílení na hodinu | $3.08 | $15.39 | $24.63 |

Oba řádky Gemini Live počítají se stejnými 30 příkazy. Účtovaná částka se mění podle toho, jak dlouho zůstává zapnuté sdílení mikrofonu a obrazovky mezi příkazy. [Ceny a předpoklady](../costs.md)

## Řešení potíží a ochrana soukromí

- Pokud se pruh neotvírá, zkontrolujte klávesovní zkratku pomocí nabídky na nádobí. Hyprland může zachytit výchozí klíče. Následujte průvodce Omarchy a zkontrolujte zkratku zastavení před delegováním desktopových akcí. [Linuxový průvodce](../linux.md)
- Pokud kliknutí, písemné zadávání nebo zachycení selhávají, zkontrolujte oprávnění na macOS a požadované stolní nástroje na Linuxu. Zkoušejte proti prázdnému dokumentu a zkontrolujte nastavení ukazatele, pokud používáte rozměrování zobrazení. Na Linuxu může Opensky během úkolu zaznamenat pohyb ukazatele, ale nemůže spolehlivě detekovat, kdy začnete psát.
- Poskytovatelé cloudu mohou v závislosti na připojení přijímat snímky obrazovky, zvuk nebo transkripce. Místní služby používají zpětné adresy. Další software na počítači by mohl předstírat místní server, a zastavený proces MiniCPM může zanechat dočasné mediální soubory. [Bezpečnost a soukromí](../../SECURITY.md)

<a name="build-from-source"></a>

<a id="build-from-source"></a>

## Sestavení ze zdrojového kódu

Aplikace, testy a instalační balíčky byly vytvořeny pomocí [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) v Codexu.

Použijte Node.js 24 a npm. Na Linuxu nejdřív nainštalujte nástroje. [Linuxový průvodce](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Velitelství | Účelem |
| --- | --- |
| `npm run check` | Zkontrolujte formátování a běžte offline testy. |
| `npm run smoke` | Začněte izolovaný grafický test s syntetickými daty obrazovky a žádné modelové hovory. |
| `npm run test:gemini` | Měřte žádost Gemini Live pomocí simulovaného pracovního stolu. Může se použít poplatek za API. [Pokyny k zkoušce](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Zkoušejte místní model s vzorky obrazovky. [Místní referenční hodnoty](../latency.md#local-models) |
| `npm run pack` | Vytvořte a zkontrolujte nevybalenou aplikaci pro aktuální operační systém. |
| `npm run dist` | Vytvořte instalatory a archivy pro cílový systém. |

Při hlášení chyby zahrněte svůj operační systém, vstup, který jste vyzkoušeli a co se stalo. V příspěvkovém průvodci se vysvětlují stůlové ovladače, rozpoznávání příkazů, modelové sezení a kontroly propuštění. [Zprávy o problému](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Příspěvkový průvodce](../../CONTRIBUTING.md)

## Licence

Licence MIT dovoluje Opensky používat, upravovat a vytvářet odvozené verze. Nepotřebujete účet Opensky ani soukromý server. Služby a modely třetích stran mají vlastní podmínky. [MIT](../../LICENSE) · [Referenční úvěry](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
