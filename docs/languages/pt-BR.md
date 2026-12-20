[← Idiomas](README.md) · português (Brasil) · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — A melhor alternativa de código aberto ao OpenAI Skydive

**O Opensky é um agente de IA gratuito para macOS, Windows e Linux.** Peça por voz ou texto para abrir aplicativos, clicar em botões e digitar em janelas diferentes. Use o [ChatGPT](#connections) pelo Codex ou escolha o [Gemini Live](#connections). Com o [Ollama](#local) e o [Whisper](#local), você pode trabalhar offline.

**[Download e instalação](#download)** · [Demonstração · 33 s](https://saadkamal.github.io/opensky/#demo) · [Primeira execução](#quick-start) · [Opensky e OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Demonstração · 33 s"></a>
</p>

**“Pode me mostrar as avaliações?”** O Opensky encontra uma única avaliação na página da câmera rosa e avisa que ela é do modelo branco.

[Escolha da conexão](#connections) · [Modelos locais](#local) · [Latência e arquitetura](#latency) · [Custos](#costs) · [Compilação a partir do código-fonte](#build-from-source)

<a id="download"></a>

## Download e instalação

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Compilação a partir do código-fonte](#build-from-source)

| Plataforma | Descarregar | Instalação |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | No Mac, arraste o Opensky do DMG para **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | No Windows, execute `Setup.exe`. Para o ZIP portátil, extrair toda a pasta e iniciar `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | **AppImage** — `chmod +x Opensky-0.9.7-linux-x64.AppImage` → `./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** — No Linux, instale as ferramentas, extraia o arquivo e execute `./opensky`. [Guia de Linux](../linux.md) |

Procure atualizações na bandeja ou em **Settings → More → Updates**. O Opensky baixa novas versões do GitHub uma vez por dia e as instala quando você o fecha. O `tar.gz` você atualiza por conta própria.

Os arquivos para macOS e Windows têm assinatura digital. A Apple reconheceu o app para Mac e a imagem de disco por meio do serviço de notarização. No Linux, instale a ferramenta X11 abaixo ou siga o guia Omarchy para usar o Hyprland com uma só tela ativa. `xdotool` (X11) · [Omarchy / Hyprland](../linux.md)

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## Demonstração

[![Opensky compras por voz no Linux](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

Na demonstração, o Opensky encontra uma Instax Mini 13 rosa na JB Hi-Fi, abre uma avaliação e adiciona a câmera ao carrinho quando solicitado. A gravação foi feita no Linux com ChatGPT e GPT-6.3 Astra no modo Fast. A execução levou 73 segundos. No vídeo de 33 segundos, as pausas foram cortadas e uma narração sintética e música foram acrescentadas. [Assistir com legendas](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Segunda demonstração · 3:40 · 2048 → LibreOffice → Excalidraw → papel de parede](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[Segunda demonstração · 3:40 · 2048 → LibreOffice → Excalidraw → papel de parede](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## Primeira execução

1. Abra o Opensky e siga a configuração. Ela testa o microfone, ajuda você a escolher uma IA e pede o acesso necessário.
2. Não tem conta? Escolha **Decide later** e conclua a configuração. Depois digite `label Olá` na barra e pressione <kbd>Enter</kbd>. Um rótulo aparece por um instante. [`open downloads`](../commands.md) abre sua pasta de downloads.
3. O Opensky pergunta antes de enviar, comprar, apagar, mover ou gravar algo. Pressione ou diga **Allow**. Para pagar ou apagar, é preciso clicar ou usar as teclas.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

A voz já vem no Mac e no Windows. Neles, por padrão, sua fala vira texto no seu computador. Em uma conversa ao vivo, sua voz vai para aquela IA. O ChatGPT também ouve você diretamente se **Turn speech into text on this computer** estiver desativado, como no início no Linux. Confira **Settings → Voice** antes de falar. Se o microfone estiver desativado, abra **Settings → Access**.

> [!IMPORTANT]
> **Stop** — Encerre a sessão pela barra ou pelo menu da bandeja do sistema. Gemini Live e MiniCPM Live compartilham o áudio do microfone e a tela principal mesmo durante o silêncio. O MiniCPM processa esse fluxo no computador. **Start listening when Opensky opens** — Com essa opção ativa, o compartilhamento começa assim que você abre o Opensky. Feche janelas privadas e acompanhe as ações. [Privacidade e fluxos de dados](../../SECURITY.md)

<kbd>Esc</kbd> — Durante uma tarefa, pressione uma vez para parar e novamente em até um segundo para ocultar a barra. No Omarchy, use os atalhos e as regras para a janela flutuante do guia. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/opensky.lua)

### Idioma e comandos locais

**Settings → Voice → Language** — Escolha a sua língua para comandos de voz curtos e respostas, ou use detecção automática para trocar de idioma. **Automatic** · [Compilação a partir do código-fonte](#build-from-source) · [Selector de línguas](../screenshots/settings-voice.png)

Digite estes exemplos na barra para executá-los sem usar um modelo. `Role para baixo` · `Role para cima` · `Abra a calculadora` · `Abra o navegador`

Digite um comando diretamente na barra para pular o modelo. Pára qualquer sessão ao vivo primeiro para acabar com o ecrã e o microfone. Para o primeiro ensaio, use um documento em branco ou uma página rolagível.

| Tipo | Resultado |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Abra um aplicativo disponível no seu desktop. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Desliza debaixo do ponteiro. |
| `click` · `type Hello` | Clique no ponteiro ou digite no aplicativo ativo. Pressione Enter para submeter. |
| `press primary+a` · `select all` | Selecione todos com Command+A no Mac ou Ctrl+A no Windows e Linux. |
| `next tab` · `zoom in` · `bold the selection` | Use os atalhos de teclado do aplicativo. |
| `open downloads` | **Downloads** |
| `label Olá` | Mostre um rótulo temporário. |
| `screenshot` · `record 3` | Substitua o clipboard com uma captura de tela, ou salve um WebM silencioso na pasta Filmes ou Vídeos. A gravação suporta 1 a 15 segundos. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Os pedidos mais longos dependem do modelo. Para a fala offline use Whisper multilingue quando ele suporta a linguagem. O Whisper pode ouvir mal a fala e um comando reconhecido pode agir imediatamente, por isso fique no teclado. [Whisper](../benchmarks/whisper.md)

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Opensky e OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Download e instalação | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Escolha da conexão | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Custos](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Preciso do ChatGPT?** Não. Os comandos integrados funcionam sem conta. Os serviços em nuvem podem cobrar à parte.

**Posso usar comandos de voz sem internet?** Sim. **Keep it on this Mac** / **this PC** — Privado e grátis depois de um único download de 1.9 GB. [Modelos locais](#local)

**O que posso pedir ao Opensky?** “Mostre o botão para silenciar o microfone.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Escolha da conexão

| **Settings → Your AI** | Escolha da conexão |
| --- | --- |
| **Use ChatGPT** | Usa o seu plano do ChatGPT. |
| **Keep it on this Mac** / **this PC** | Privado e grátis depois de um único download de 1.9 GB. |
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

## Modelos locais

- **Keep it on this Mac** / **this PC** — Privado e grátis depois de um único download de 1.9 GB.
- **Connect your own server** — No Linux, ou para usar seu próprio modelo, inicie um servidor e digite o endereço. A voz no Linux precisa do Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## Latência e arquitetura

O Opensky lida diretamente com os comandos locais reconhecidos. Para outros pedidos, capta a tela quando a conexão escolhida precisa de uma imagem. O artigo de engenharia explica a decisão de captura de tela, por que vários modelos pareciam perder a mesma caixa de verificação e como os testes de áudio e vídeo ao vivo foram executados. [Dentro de Opensky](https://saadkamal.github.io/opensky/inside-opensky/)

Em uma área de trabalho simulada, o fundo mudou de azul para vermelho no meio da gravação. O Gemini Live respondeu “vermelho” nas oito tentativas, quatro por modelo. Os números são medianas de chamadas reais de API com voz sintética. A conexão é aberta uma vez por sessão. O segundo tempo vai do fim da fala à primeira solicitação de ação, antes do clique ou da tecla.

| Modelo ao vivo | Conexão em segundos | Fim de fala para ação em segundos |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

O Google limita o vídeo do Gemini Live a um quadro por segundo. Nos testes, a primeira solicitação de ação chegou após o fim da fala. O Skydive mede o tempo entre aparecer uma informação nova e o clique, então os resultados não são diretamente comparáveis. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Limite de vídeo](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Método de ensaio e dados](../latency.md)

Com o Whisper já carregado em um M3 Max com 48 GB de memória, a rolagem levou 369 ms do fim da fala à solicitação de ação e 309 ms na repetição. Nenhuma captura de tela foi necessária. Em 20 testes de `label` no Apple Silicon com a barra aberta, a mediana foi de 7,7 ms e o percentil 95 de 10,1 ms até a atualização da sobreposição, antes da atualização da tela.

Os testes a seguir pediram aos modelos de visão que apontassem para sete controles. O tempo começa com a imagem na memória e termina depois que Opensky verifica a marca proposta. A contagem inclui as tentativas que erraram o alvo.

| Modelo de visão | Mediana em segundos | Marcas dentro do alvo |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

Em outro teste, o MiniCPM Live identificou a nova cor nas seis tentativas com o modelo já carregado. A mediana até a resposta em texto foi de 1,31 s. Em uma sessão separada, **Memory Saver** reduziu o pico de memória medido no servidor de 11,47 para 9,89 GiB. [Tempos e pontuação dos modelos locais](../latency.md#local-models) · [Resultados brutos](../benchmarks/)

<a id="costs"></a>

## Custos

O Opensky é gratuito. Os comandos nativos e modelos locais não têm taxas de API. O ChatGPT usa sua cota do Codex. As estimativas em dólares americanos consideram 30 comandos de voz de seis segundos por hora, uma ação e um retorno por comando, e uma nova sessão a cada três comandos.

| Conexão | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minutos de partilha por hora | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 minutos de partilha por hora | $3.08 | $15.39 | $24.63 |

As duas linhas do Gemini Live consideram os mesmos 30 comandos. O custo muda conforme o tempo de compartilhamento do microfone e da tela entre os comandos. [Preços e premissas](../costs.md)

## Solução de problemas e privacidade

- Se a barra não se abrir, use o menu de bandeja para verificar o atalho do teclado. A Hyprland pode interceptar as chaves padrão. Siga o guia Omarchy e teste o atalho de parada antes de delegar ações de desktop. [Guia de Linux](../linux.md)
- Se os cliques, a digitação ou a captura falharem, verifique as permissões no macOS e nas ferramentas de desktop necessárias no Linux. Teste em relação a um documento em branco e verifique o alinhamento do ponteiro se estiver a utilizar uma escala de exibição. No Linux, o Opensky pode notar o movimento do ponteiro durante uma tarefa, mas não pode detectar de forma confiável quando você começa a digitar.
- Os provedores de nuvem podem receber capturas de tela, áudio ou transcrições, dependendo da conexão. Os serviços locais utilizam endereços loopback. Outros softwares no computador poderiam simular um servidor local, e um processo MiniCPM parado pode deixar arquivos de mídia temporários para trás. [Segurança e privacidade](../../SECURITY.md)

<a name="build-from-source"></a>

<a id="build-from-source"></a>

## Compilação a partir do código-fonte

O aplicativo, os testes e os pacotes foram feitos com [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) no Codex.

Use Node.js 24 e npm. No Linux, instale as ferramentas de desktop primeiro. [Guia de Linux](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Comando | Propósito |
| --- | --- |
| `npm run check` | Verifique a formatação e execute os testes offline. |
| `npm run smoke` | Lançar um teste gráfico isolado com dados de tela sintéticos e sem chamadas de modelo. |
| `npm run test:gemini` | Medir uma solicitação Gemini Live com um desktop simulado. Podem ser aplicadas taxas de API. [Instruções de ensaio](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Teste um modelo local contra capturas de tela de amostras. [Indicadores de referência locais](../latency.md#local-models) |
| `npm run pack` | Construir e inspecionar um aplicativo desempacotado para o sistema operacional atual. |
| `npm run dist` | Construa instaladores e arquivos para o sistema-alvo. |

Ao relatar um erro, inclua o seu sistema operacional, a entrada que tentou e o que aconteceu. O guia de contribuição explica os drivers de desktop, o reconhecimento de comandos, as sessões de modelo e as verificações de liberação. [Relatar um problema](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Guia de contribuição](../../CONTRIBUTING.md)

## Licença

A licença MIT permite usar, modificar e criar versões derivadas do Opensky. Você não precisa de uma conta Opensky nem de um servidor privado. Serviços e modelos de terceiros têm termos próprios. [MIT](../../LICENSE) · [Créditos de referência](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
