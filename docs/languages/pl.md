[← Języki](README.md) · polski · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Najlepsza otwartoźródłowa alternatywa dla OpenAI Skydive

**Opensky to bezpłatny agent AI dla systemów macOS, Windows i Linux.** Powiedz lub napisz, które aplikacje ma otworzyć, gdzie kliknąć i co wpisać w poszczególnych oknach. Używaj [ChatGPT](#connections) przez Codex albo wybierz [Gemini Live](#connections). Z [Ollama](#local) i [Whisper](#local) możesz pracować bez internetu.

**[Pobieranie i instalacja](#download)** · [Demonstracja · 33 s](https://saadkamal.github.io/opensky/#demo) · [Pierwsze uruchomienie](#quick-start) · [Porównanie Opensky i OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Demonstracja · 33 s"></a>
</p>

**„Pokażesz mi opinie?”** Opensky znajduje jedną opinię na stronie różowego aparatu i zauważa, że dotyczy ona białego modelu.

[Wybór połączenia](#connections) · [Modele lokalne](#local) · [Opóźnienia i architektura](#latency) · [Koszty](#costs) · [Kompilacja z kodu źródłowego](#build-from-source)

<a id="download"></a>

## Pobieranie i instalacja

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Kompilacja z kodu źródłowego](#build-from-source)

| Platforma | Pobierz | Instalacja |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Na Macu otwórz plik DMG i przeciągnij Opensky do folderu **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | W Windows uruchom `Setup.exe`. Dla przenośnego ZIP, wyciągnij cały folder i uruchomić `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | **AppImage** — `chmod +x Opensky-0.9.7-linux-x64.AppImage` → `./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** — W Linuksie zainstaluj potrzebne narzędzia, rozpakuj archiwum i uruchom `./opensky`. [Przewodnik Linux](../linux.md) |

Aktualizacji szukaj w zasobniku systemowym lub w **Settings → More → Updates**. Opensky raz dziennie pobiera nowe wersje z GitHuba i instaluje je, gdy go zamkniesz. Archiwum `tar.gz` aktualizujesz samodzielnie.

Pliki do pobrania dla macOS i Windows są podpisane cyfrowo. Apple zweryfikowało aplikację dla Maca i obraz dysku w ramach usługi notarization. W środowisku X11 zainstaluj `xdotool`. W Omarchy z Hyprlandem pozostaw aktywny tylko jeden ekran. [Omarchy / Hyprland](../linux.md)

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## Demonstracja

[![Opensky zakupy głosowe na Linuxie](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

W demonstracji Opensky znajduje różowy aparat Instax Mini 13 w sklepie JB Hi-Fi, otwiera recenzję i na polecenie dodaje aparat do koszyka. Nagranie powstało na Linuksie z ChatGPT i GPT-6.3 Astra w trybie Fast. Wykonanie zajęło 73 sekundy. W 33-sekundowym filmie usunięto przerwy oraz dodano syntetyczny głos i muzykę. [Obejrzyj z napisami](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Druga demonstracja · 3:40 · 2048 → LibreOffice → Excalidraw → tapeta](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[Druga demonstracja · 3:40 · 2048 → LibreOffice → Excalidraw → tapeta](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## Pierwsze uruchomienie

1. Otwórz Opensky i przejdź przez konfigurację. Wypróbuje mikrofon, pomoże wybrać AI i poprosi o potrzebny dostęp.
2. Nie masz konta? Wybierz **Decide later** i dokończ konfigurację. Potem wpisz na pasku `label Cześć` i naciśnij <kbd>Enter</kbd>. Na chwilę pojawi się etykieta. [`open downloads`](../commands.md) otwiera folder pobranych plików.
3. Opensky pyta, zanim coś wyśle, kupi, usunie, przeniesie lub nagra. Naciśnij **Allow** lub powiedz to. Płatność i usuwanie wymagają kliknięcia lub użycia klawiszy.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Obsługa głosu jest wbudowana na Macu i w Windows. Tam mowa domyślnie zamienia się w tekst na twoim komputerze. W rozmowie na żywo twój głos trafia do danej AI. ChatGPT też słyszy cię bezpośrednio, gdy opcja **Turn speech into text on this computer** jest wyłączona, tak jak na początku w Linuksie. Zanim zaczniesz mówić, sprawdź **Settings → Voice**. Jeśli mikrofon jest wyłączony, otwórz **Settings → Access**.

> [!IMPORTANT]
> **Stop** — Zakończ sesję z paska lub z menu w obszarze powiadomień. Gemini Live i MiniCPM Live przesyłają dźwięk z mikrofonu oraz obraz z głównego ekranu także wtedy, gdy milczysz. MiniCPM przetwarza strumień lokalnie. **Start listening when Opensky opens** — Po włączeniu tej opcji udostępnianie rusza od razu przy otwarciu Opensky. Zamknij prywatne okna i obserwuj wykonywane działania. [Prywatność i przepływy danych](../../SECURITY.md)

<kbd>Esc</kbd> — Naciśnij raz podczas zadania, aby je przerwać, i drugi raz w ciągu sekundy, aby ukryć pasek. W Omarchy użyj reguł pływającego okna i skrótów opisanych w przewodniku. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/opensky.lua)

### Język i polecenia lokalne

**Settings → Voice → Language** — Wybierz język dla krótkich poleceń głosowych i odpowiedzi lub użyj automatycznego wykrywania, aby zmienić język. **Automatic** · [Kompilacja z kodu źródłowego](#build-from-source) · [Wybór języka](../screenshots/settings-voice.png)

Wpisz te przykłady w pasku, aby wykonać polecenia bez modelu. `Przewiń w dół` · `Przewiń w górę` · `Otwórz kalkulator` · `Otwórz przeglądarkę`

Wpisz polecenie bezpośrednio do pasku, aby pominąć model. Przestań każdą sesję na żywo, aby zakończyć transmisję ekranu i mikrofonu. W pierwszym badaniu należy użyć pusty dokument lub stronę przesuwalną.

| Rodzaj | Wynik |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Otwórz aplikację dostępną na komputerze. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Przewiń pod wskaźnikiem. |
| `click` · `type Hello` | Kliknij wskaźnik lub wpisz do aktywnej aplikacji. Naciśnij Enter, aby przesłać. |
| `press primary+a` · `select all` | Wybierz wszystkie za pomocą polecenia + A na Mac lub Ctrl + A na Windows i Linux. |
| `next tab` · `zoom in` · `bold the selection` | Użyj skrótów klawiatury aplikacji. |
| `open downloads` | **Downloads** |
| `label Cześć` | Pokaż tymczasową etykietę. |
| `screenshot` · `record 3` | Wymienić tablicę klipową zdjęciem ekranu lub zapisać ciche WebM w folderze Filmy lub Filmy. Nagrywanie wspiera 1 do 15 sekund. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Dłuższe żądania zależą od modelu. W przypadku mowy offline użyj wielojęzycznego Whisper, gdy obsługuje język. Whisper może źle usłyszeć mowę, a rozpoznawana polecenie może działać natychmiast, więc zostań przy klawiaturze. [Whisper](../benchmarks/whisper.md)

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Porównanie Opensky i OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Pobieranie i instalacja | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Wybór połączenia | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Koszty](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Czy potrzebuję ChatGPT?** Nie. Wbudowane polecenia działają bez konta. Usługi w chmurze mogą być dodatkowo płatne.

**Czy sterowanie głosem działa bez internetu?** Tak. **Keep it on this Mac** / **this PC** — Prywatnie i za darmo po jednym pobraniu 1.9 GB. [Modele lokalne](#local)

**O co mogę poprosić Opensky?** „Wskaż przycisk wyciszania mikrofonu.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Wybór połączenia

| **Settings → Your AI** | Wybór połączenia |
| --- | --- |
| **Use ChatGPT** | Korzysta z twojego planu ChatGPT. |
| **Keep it on this Mac** / **this PC** | Prywatnie i za darmo po jednym pobraniu 1.9 GB. |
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

## Modele lokalne

- **Keep it on this Mac** / **this PC** — Prywatnie i za darmo po jednym pobraniu 1.9 GB.
- **Connect your own server** — W Linuksie lub dla własnego modelu uruchom serwer i wpisz jego adres. Głos w Linuksie wymaga Whispera.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## Opóźnienia i architektura

Opensky bezpośrednio obsługuje lokalne polecenia. W przypadku innych żądań gra ekran, gdy wybrane połączenie potrzebuje obrazu. Artykuł inżynieryjny wyjaśnia decyzję o zdjęciu ekranu, dlaczego kilka modeli wydawało się przegapić tę samą skrzynkę sprawdzania oraz jak przeprowadzono testy audio i wideo na żywo. [Wewnątrz Opensky](https://saadkamal.github.io/opensky/inside-opensky/)

Na symulowanym pulpicie tło zmieniło się z niebieskiego na czerwone w połowie nagrania. Gemini Live w każdej z ośmiu prób odpowiedział „czerwony”, po cztery próby na model. Tabela pokazuje mediany rzeczywistych wywołań API z mową syntetyczną. Połączenie jest nawiązywane raz na sesję. Drugi pomiar trwa od zakończenia mowy do pierwszego żądania akcji przed kliknięciem lub naciśnięciem klawisza.

| Model na żywo | Połączenie w sekundach | Koniec mowy do akcji w sekundy |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Google ogranicza wideo Gemini Live do jednej klatki na sekundę. W testach pierwsze żądanie akcji pojawiało się po zakończeniu mowy. Skydive mierzy czas od pojawienia się nowej informacji do kliknięcia, więc wyników nie da się porównać bezpośrednio. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Ograniczenie wideo](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Metoda badań i dane](../latency.md)

Z już wczytanym Whisperem na M3 Max z 48 GB pamięci przewijanie od końca wypowiedzi do żądania akcji zajęło 369 ms, a w powtórzeniu 309 ms. Zrzut ekranu nie był potrzebny. W 20 próbach z `label` na Apple Silicon przy otwartym pasku mediana do aktualizacji nakładki wyniosła 7,7 ms, a 95. percentyl 10,1 ms, przed odświeżeniem obrazu.

W poniższych testach modelowie widzenia prosili o wskazanie siedmiu elementów sterowania. Czas rozpoczyna się od obrazu w pamięci i kończy się po tym, jak Opensky sprawdza zaproponowany znak. Nieudane próby również wliczają się do wyników.

| Model widzenia | Mediana w sekundach | Znaki wewnątrz celu |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

W innym teście MiniCPM Live rozpoznał nowy kolor we wszystkich sześciu próbach z wczytanym modelem. Mediana do odpowiedzi tekstowej wyniosła 1,31 s. W osobnej sesji **Memory Saver** zmniejszył zmierzone szczytowe zużycie pamięci serwera z 11,47 do 9,89 GiB. [Lokalne harmonogramy i wyniki modeli](../latency.md#local-models) · [Wyniki surowe](../benchmarks/)

<a id="costs"></a>

## Koszty

Opensky jest bezpłatny. Polecenia wbudowane i modele lokalne nie generują opłat za API. ChatGPT korzysta z limitu Codexa. Szacunki w dolarach amerykańskich zakładają 30 sześciusekundowych poleceń głosowych na godzinę, jedną akcję i kolejne żądanie na polecenie i nową sesję co trzy polecenia.

| Połączenie | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minut dzielenia się na godzinę | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 minut dzielenia się na godzinę | $3.08 | $15.39 | $24.63 |

Oba wiersze Gemini Live zakładają te same 30 poleceń. Koszt zależy od tego, jak długo mikrofon i ekran pozostają udostępnione między poleceniami. [Ceny i założenia](../costs.md)

## Rozwiązywanie problemów i prywatność

- Jeśli pasek nie otwiera się, sprawdź skrót klawiatury za pomocą menu na talerzu. Hyprland może przechwycić domyślne klucze. Postępuj zgodnie z przewodnikiem Omarchy i sprawdź skrót do zatrzymania przed delegowaniem działań na komputerze. [Przewodnik Linux](../linux.md)
- Jeśli kliknięcia, wpisywanie lub przechwycenie nie uda się, sprawdź uprawnienia w systemie macOS i wymaganych narzędziach stacjonarnych w systemie Linux. Badanie w stosunku do pustych dokumentów i sprawdzenie wyrównania wskaźnika, jeśli używa się skalingu wyświetlacza. Na Linuxie Opensky może zauważyć ruch wskaźnika podczas wykonywania zadania, ale nie może niezawodnie wykryć, kiedy zaczynasz pisać.
- Dostawcy usług w chmurze mogą otrzymywać zdjęcia ekranu, dźwięk lub transkrypcje, w zależności od połączenia. Lokalne usługi używają adresów zwrotnych. Inne oprogramowanie na komputerze może udawać lokalny serwer, a zatrzymany proces MiniCPM może pozostawić tymczasowe pliki multimedialne. [Bezpieczeństwo i prywatność](../../SECURITY.md)

<a name="build-from-source"></a>

<a id="build-from-source"></a>

## Kompilacja z kodu źródłowego

Aplikacja, testy i pakiety powstały dzięki [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) w Codexie.

Użyj Node.js 24 i npm. Na Linuxie, najpierw zainstaluj narzędzia do pracy. [Przewodnik Linux](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Dowództwo | Celem |
| --- | --- |
| `npm run check` | Sprawdź formatowanie i uruchomi testy offline. |
| `npm run smoke` | Uruchomić wyodrębniony test graficzny z syntetycznymi danymi ekranu i bez modelowych połączeń. |
| `npm run test:gemini` | Wymierz żądanie Gemini Live za pomocą symulowanego desktopu. Może być stosowana opłata za API. [Instrukcje badawcze](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Sprawdź lokalny model z próbkami zdjęć ekranu. [Lokalne wskaźniki odniesienia](../latency.md#local-models) |
| `npm run pack` | Stwórz i sprawdź aplikację dla obecnego systemu operacyjnego. |
| `npm run dist` | Zbuduj instalatory i archiwa dla systemu docelowego. |

Kiedy zgłaszasz błąd, włącz swój system operacyjny, dane wejściowe, które próbowałeś i co się stało. Przewodnik wyjaśnia sterowniki desktopowe, rozpoznawanie poleceń, sesje modelowe i kontrole uwalniania. [Zgłaszaj problem](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Przewodnik przyczyniający się](../../CONTRIBUTING.md)

## Licencja

Licencja MIT pozwala używać Opensky, wprowadzać zmiany i tworzyć własne wersje. Nie potrzeba konta Opensky ani prywatnego serwera. Modele i usługi innych dostawców mają własne warunki. [MIT](../../LICENSE) · [Kredyty referencyjne](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
