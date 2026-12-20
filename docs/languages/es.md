[← Idiomas](README.md) · Español · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — La mejor alternativa de código abierto a OpenAI Skydive

**Opensky es un agente de IA gratuito para el escritorio de macOS, Windows y Linux.** Pídele por voz o por escrito que abra aplicaciones, haga clic o escriba en distintas ventanas. Usa [ChatGPT](#models) a través de Codex o elige [Gemini Live](#models). Con [Ollama](#local) y [Whisper](#local) puedes trabajar sin conexión.

**[Descargar](#install)** · [De compras por voz · 33 s](https://saadkamal.github.io/opensky/#demo) · [Primeros pasos](#start) · [Opensky frente a OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="De compras por voz · 33 s"></a>
</p>

**«¿Me enseñas las reseñas?»** Opensky encuentra una sola reseña en la página de la cámara rosa y avisa de que corresponde al modelo blanco.

[Comandos locales](#commands) · [Conexiones y modelos](#models) · [Cómo trabajar sin conexión](#local) · [¿Cuánto tarda en responder?](#latency) · [Costes](#cost) · [Ejecutar desde el código fuente](#build-from-source)

<a id="install"></a>

## Descargar

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| Sistema | Descargar | Instalación |
| --- | --- | --- |
| macOS · Apple Silicon | [**DMG**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | En Mac, arrastra Opensky del DMG a **Applications**. |
| Windows · x64 | [**Setup.exe**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | En Windows, ejecuta `Setup.exe`. Si usas el ZIP, extrae la carpeta completa antes de abrir `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [**tar.gz**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | **AppImage** · `chmod +x Opensky-0.9.7-linux-x64.AppImage` → `./Opensky-0.9.7-linux-x64.AppImage` · **tar.gz** · En Linux, instala las herramientas, descomprime el archivo y ejecuta `./opensky`. |

Hemos firmado las descargas para Mac y Windows. Apple ha notarizado la aplicación para Mac y la imagen de disco. Para X11 instala `xdotool`. Para usar Hyprland, deja una sola pantalla activa. [Omarchy / Hyprland](../linux.md)

[GNOME / Wayland](../linux.md#gnome-on-wayland)

Busca actualizaciones en la bandeja o en **Settings → More → Updates**. Opensky descarga las versiones nuevas de GitHub una vez al día y las instala cuando lo cierras. El archivo `tar.gz` lo actualizas tú.

## De compras por voz

En la demostración, Opensky encuentra una Instax Mini 13 rosa en JB Hi-Fi, abre una reseña y añade la cámara al carrito cuando se lo piden. La grabación se hizo en Linux con ChatGPT y GPT-6.3 Astra en modo Fast. La ejecución duró 73 segundos. En el vídeo de 33 segundos se recortaron las pausas y se añadieron una voz generada y música.

[![Ver con subtítulos](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[**Ver con subtítulos · 33 s**](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![2048 → LibreOffice → Excalidraw → ESA/Webb · 3:40](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[**2048 → LibreOffice → Excalidraw → ESA/Webb · 3:40**](https://saadkamal.github.io/opensky/#stargazing)

<a id="start"></a>

## Primeros pasos

1. Abre Opensky y sigue la configuración. Prueba el micrófono, te ayuda a elegir una IA y pide el acceso que necesita.
2. ¿No tienes cuenta? Elige **Decide later** y termina la configuración. Después escribe `label Hola` en la barra y pulsa <kbd>Enter</kbd>. Aparece una etiqueta un momento. [`open downloads`](../commands.md) abre tu carpeta de descargas.
3. Opensky pregunta antes de enviar, comprar, borrar, mover o grabar algo. Pulsa o di **Allow**. Para pagar o borrar hay que hacer clic o pulsar las teclas.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

La voz viene incluida en Mac y Windows. Ahí, por defecto, lo que dices se convierte en texto en tu ordenador. En una conversación en directo, tu voz va a esa IA. ChatGPT también te oye directamente si **Turn speech into text on this computer** está desactivado, como ocurre al principio en Linux. Mira **Settings → Voice** antes de hablar. Si el micrófono está apagado, abre **Settings → Access**.

> [!IMPORTANT]
> **Stop** termina la sesión. Con atajos globales, dos pulsaciones de <kbd>Esc</kbd> en un segundo también ocultan la barra.
>
> Gemini Live y MiniCPM Live reciben el audio y la pantalla principal incluso durante los silencios. MiniCPM procesa los datos en tu equipo. Con **Start listening when Opensky opens** se empieza a compartir al abrir la aplicación. Cierra las ventanas privadas. [SECURITY.md](../../SECURITY.md)

### Usar Opensky en español

En **Settings → Voice → Language**, elige español y prueba `Desplázate hacia abajo`. El reconocimiento de voz depende del modelo. Usa **Automatic** para cambiar de idioma. Para hablar sin conexión, instala la versión multilingüe de Whisper. [Whisper](../benchmarks/whisper.md)

`Desplázate hacia abajo` · `Desplázate hacia arriba` · `Abre la calculadora` · `Abre el navegador`

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="commands"></a>

## Comandos locales

Pulsa **Stop** para cerrar cualquier sesión en directo. Escribe un comando a la vez para evitar una consulta al modelo. Si no coincide, el proveedor configurado puede recibir la solicitud.

| Comando | Resultado |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Abre la calculadora, el gestor de archivos o el navegador. |
| `scroll down` · `scroll up 400` | Desplaza el contenido bajo el puntero. |
| `click` · `type Hello` | Hace clic donde está el puntero o escribe «Hello» en la ventana activa. |
| `press primary+a` | Selecciona todo con ⌘A o Ctrl+A. |
| `label Look here` | Muestra una etiqueta unos segundos. |
| `screenshot` | Reemplaza el contenido del portapapeles con una captura. |
| `record 3` | Guarda un WebM sin audio en Vídeos o Películas. Admite de 1 a 15 segundos. |

Prueba estos atajos en inglés. [`open downloads` · `next tab` · `zoom in` · `a little more`](../commands.md)

<a id="compare"></a>

## Opensky frente a OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Descargar | [macOS · Windows · Linux](#install) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Conexiones y modelos | [ChatGPT · Gemini Live · OpenRouter](#models) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Costes](#cost) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**¿Necesito ChatGPT?** No. Los comandos integrados funcionan sin cuenta. Los servicios en la nube pueden tener un coste adicional.

**¿Puedo usar la voz sin conexión?** Sí. **Keep it on this Mac** / **this PC** — Privado y gratis tras una única descarga de 1.9 GB. [Cómo trabajar sin conexión](#local)

**¿Qué puedo pedirle a Opensky?** «Señálame el botón para silenciar el micrófono.»

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="models"></a>

## Conexiones y modelos

| **Settings → Your AI** | Conexiones y modelos |
| --- | --- |
| **Use ChatGPT** | Usa tu plan de ChatGPT. |
| **Keep it on this Mac** / **this PC** | Privado y gratis tras una única descarga de 1.9 GB. |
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

## Cómo trabajar sin conexión

- **Keep it on this Mac** / **this PC** — Privado y gratis tras una única descarga de 1.9 GB.
- **Connect your own server** — En Linux, o para usar tu propio modelo, inicia un servidor y escribe su dirección. La voz en Linux necesita Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## ¿Cuánto tarda en responder?

Cambié el fondo de azul a rojo a mitad de una petición de voz sintética. En los ocho intentos con las API reales, cuatro por modelo, Gemini vio el rojo. La segunda medida es la mediana desde el fin del audio hasta la primera solicitud de acción, antes del clic.

| Gemini Live | Conexión | Fin de voz → acción |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 s | **1.31 s** |
| Gemini 3.8 Live · OpenRouter | 3.47 s | **1.16 s** |

[OpenAI Skydive](https://learn.chatgpt.com/docs/features/skydive) · No encontré una API pública de OpenAI que reproduzca la sesión completa. Gemini Live permite seguir enviando audio e imágenes durante la acción, con un máximo de un fotograma por segundo. [Gemini Live](https://aistudio.google.com/docs/live-api/capabilities#sending-video)

En un M3 Max de 48 GB, con Whisper ya cargado, «Scroll down» tardó 369 ms y al repetirlo 309 ms desde el final de la voz, sin captura. Después pedí señalar siete controles. Medí desde la imagen en memoria hasta la validación de la marca e incluí los fallos.

| Modelo | Mediana | Aciertos |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14 s** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

**MiniCPM Live**. Detectó el cambio de color en seis de seis pruebas, con una mediana de 1.31 s hasta el texto. En otra sesión, Memory Saver bajó el pico de memoria de 11.47 a 9.89 GiB.

[Arquitectura](https://saadkamal.github.io/opensky/inside-opensky/) · [Método](../latency.md) · [Datos](../benchmarks/)

<a id="cost"></a>

## Costes

La aplicación es gratuita. Los comandos y modelos locales no consumen créditos API. Para las API de pago calculé 30 órdenes de seis segundos por hora, una acción y un seguimiento por orden, y una sesión nueva cada tres órdenes.

| API · USD | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

En las dos filas de Gemini Live solo cambia el tiempo que compartes la pantalla y el micrófono. [Ver tarifas y supuestos](../costs.md)

## Solución de problemas

- Si la barra no aparece, usa **Ask Opensky** y comprueba el atajo. En Hyprland configura también `opensky --stop`.
- Si un clic falla, prueba en una ventana normal y revisa **Settings → Access**. En Mac vuelve a abrir la aplicación tras conceder acceso.

<a id="build-from-source"></a>

## Ejecutar desde el código fuente

La aplicación, las pruebas y los paquetes se crearon con [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) en Codex.

Usa Node.js 24 y npm. En Linux instala primero las herramientas del escritorio.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Comando | Resultado |
| --- | --- |
| `npm run check` | Comprueba el formato y ejecuta las pruebas sin conexión. |
| `npm run smoke` | Prueba la interfaz con datos sintéticos. |
| `npm run test:gemini` | Mide la respuesta de la API. Puede generar cargos. [Gemini Live](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Prueba el modelo con capturas de ejemplo. [Ollama](../latency.md#local-models) |
| `npm run pack` · `npm run dist` | Generan la aplicación sin empaquetar o los archivos para distribuir. |

## Contribuir y licencia

Si encuentras un error, indica el sistema operativo, el comando y el resultado. Quita las claves y los datos personales. [Informar de un error](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [CONTRIBUTING.md](../../CONTRIBUTING.md)

Puedes usar, modificar y distribuir tu propia versión de Opensky bajo la licencia MIT. No necesitas cuenta de Opensky. Los servicios y modelos externos tienen sus propias condiciones. [MIT](../../LICENSE) · [Créditos](../../demo/README.md#credits)
