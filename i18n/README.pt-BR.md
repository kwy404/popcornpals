<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../assets/readme/banner-dark.svg">
    <img src="../assets/readme/banner.svg" width="880" alt="Banner do popcornpals: cortinas de veludo se abrem para Rocco e Pip, dois guaxinins dividindo pipoca num sofá de cinema">
  </picture>
</p>

<h1 align="center">popcornpals</h1>

<p align="center">Assista ao mesmo vídeo no mesmo instante com até 4 amigos, com chat, voz e câmeras. Ponto a ponto, sem conta.</p>

<p align="center">
  <a href="https://kwy404.github.io/popcornpals/app/"><b>Abrir o app</b></a> &middot;
  <a href="https://kwy404.github.io/popcornpals/">Site</a> &middot;
  <a href="https://kwy404.github.io/popcornpals/#extension">A extensão</a>
</p>

<p align="center"><a href="../README.md">English</a> &middot; <b>Português</b> &middot; <a href="README.es.md">Español</a> &middot; <a href="README.ja.md">日本語</a></p>

O popcornpals é uma sessão de cinema em grupo gratuita que roda inteira no navegador: assista a vídeos do YouTube, aos seus próprios arquivos de vídeo ou a uma tela compartilhada em sincronia com os amigos. Você cria uma sala, passa seis palavras para os amigos e aperta play: tocar, pausar, pular e a velocidade ficam iguais em todas as telas. Vídeo, voz e chat vão direto entre os navegadores por WebRTC. Não existe servidor nosso no meio e nada para cadastrar.

## Começo rápido

1. Abra **[kwy404.github.io/popcornpals/app](https://kwy404.github.io/popcornpals/app/)**, digite seu nome e toque em **Criar uma sala**.
2. Toque em **Convidar amigos**. Seu amigo pode digitar as seis palavras, escanear o código QR ou abrir o link de convite. Os três levam as mesmas palavras.
3. Pronto: seu amigo está na sala assim que as palavras chegam. Ninguém lê nada de volta nem aprova ninguém, e quem já está na sala se conecta ao recém-chegado sozinho.
4. Escolha o que assistir.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../assets/readme/six-words-dark.svg">
    <img src="../assets/readme/six-words.svg" width="420" alt="Um ingresso de cinema com seis palavras, iluminado pelo feixe de um projetor">
  </picture>
</p>

## O que dá para assistir

- **Seu próprio arquivo de vídeo.** O anfitrião escolhe um arquivo local e ele é transmitido do aparelho dele para todos. Os convidados não escolhem nada. A qualidade da imagem depende da velocidade de upload do anfitrião, dividida entre os convidados, e o popcornpals mostra a qualidade que alcança.
- **Modo melhor qualidade.** Quando todos já têm o mesmo arquivo, cada um abre a própria cópia. Uma impressão digital rápida confere se os arquivos são iguais, e só as mensagens de sincronia trafegam.
- **Legendas.** Carregue um arquivo .srt ou .vtt e todos veem.
- **Vídeos do YouTube.** Cole um link. Todos carregam o player oficial incorporado, e tocar, pausar, pular e velocidade ficam em sincronia.
- **Compartilhar a tela.** Compartilhe uma aba, uma janela ou a tela inteira, com o som quando o navegador consegue capturá-lo.
- **Sites de streaming, com a extensão opcional.** Ela toca, pausa e pula o player de cada pessoa no site, logada na própria conta. Nunca captura, grava ou retransmite vídeo e nunca mexe em proteção contra cópia.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../assets/readme/in-sync-dark.svg">
    <img src="../assets/readme/in-sync.svg" width="420" alt="Uma televisão, um notebook e um celular mostrando o mesmo quadro, cada um com um guaxinim">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../assets/readme/screening-room-dark.svg">
    <img src="../assets/readme/screening-room.svg" width="420" alt="Dois guaxinins assistindo a um filme numa pequena sala de cinema, com pipoca">
  </picture>
</p>

## Juntos na sala

- **Chat** com respostas, reações e horários como 1:24:07 que levam todos para aquele momento.
- **Voz** para todos, com silenciar e um leve abaixamento que reduz o volume do filme enquanto alguém fala.
- **Supressão de ruído**: a do navegador e um modo Forte que roda nosso próprio processamento num AudioWorklet (passa-altas e passa-baixas, supressão espectral e um gate de voz, cerca de 11 ms de atraso adicional).
- **Câmeras** como pequenas poltronas embaixo da tela, que somem quando desligadas.
- **Escolha de dispositivos** para microfone, câmera e alto-falantes, nos Ajustes.
- **Menu de contexto** no player, nas pessoas e nas mensagens, com o botão direito, tocando e segurando, Shift+F10 ou a tecla Menu: sincronizar todos com você, copiar o tempo, velocidade, picture in picture, tela cheia, volume ou silenciar alguém só no seu aparelho, passar o papel de anfitrião, e copiar, responder ou reagir a uma mensagem.
- **Reações** que flutuam sobre a imagem, uma fila compartilhada, trava dos controles pelo anfitrião, inglês, português, espanhol e japonês, temas claro e escuro, e um app instalável.

## A extensão

A extensão é opcional e só é necessária para sites de streaming. Baixe o zip no [site](https://kwy404.github.io/popcornpals/#extension), descompacte, ative o modo de desenvolvedor na página de extensões do navegador e escolha **Carregar sem compactação**. O site mostra cada passo e o SHA-256 do zip. Funciona em navegadores baseados em Chromium. Não está em nenhuma loja.

## Privacidade e limites

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../assets/readme/black-screen-dark.svg">
    <img src="../assets/readme/black-screen.svg" width="420" alt="Uma tela compartilhada só com preto e um pequeno cadeado, e um guaxinim dando de ombros">
  </picture>
</p>

- Nenhum servidor nosso vê seu vídeo, sua voz ou suas mensagens. O site e o app são arquivos estáticos.
- O WebRTC criptografa toda conexão com DTLS. As seis palavras se encontram em relays MQTT públicos, criptografadas com uma chave feita das palavras, então os relays só veem texto cifrado. No link de convite as palavras ficam depois do `#`, parte que o navegador nunca envia a servidor nenhum.
- Cada convite vale uma vez, por 10 minutos. As seis palavras são o ingresso inteiro: quem usar primeiro entra, sem segunda conferência. Envie só para o amigo certo e, se vazarem antes de ele entrar, feche o convite e crie outro.
- Até 5 pessoas por sala, todas online ao mesmo tempo.
- Muitos serviços de streaming bloqueiam a captura de vídeo protegido, então a tela compartilhada fica preta. Compartilhar nunca substitui uma assinatura.
- O navegador precisa conseguir reproduzir o arquivo do anfitrião. Alguns formatos, como certos arquivos MKV, não tocam em todos os navegadores.
- Alguns vídeos do YouTube não permitem incorporação, e cada pessoa vê os próprios anúncios. Dentro do player do YouTube aparece o menu de botão direito dele; o menu do popcornpals abre pela barra de controles embaixo.
- Escolher os alto-falantes exige um navegador compatível; nos demais, o som sai pela saída padrão do sistema.
- Quando os dois lados estão em redes muito restritas, a conexão direta pode falhar. Adicione seu próprio servidor TURN nos Ajustes.

## Desenvolvimento

| Comando | O que faz |
| --- | --- |
| `npm test` | Testes unitários (Vitest) |
| `npm run lint` | ESLint |
| `npm run rules` | Regras da casa para todo arquivo de texto |
| `npm run links` | Confere todo link e imagem local |
| `npm run core` | Copia os módulos compartilhados de `src/` para `docs/app/core/` |
| `npm run e2e` | Uma sessão de cinema de verdade em quatro navegadores headless com dispositivos falsos |
| `npm run e2e:ext` | A extensão, carregada sem compactação, numa página de streaming de teste |
| `npm run e2e:yt` | Sincronia do YouTube em dois navegadores (precisa de rede) |
| `npm run readme:art` | Gera a arte animada do README a partir dos desenhos aprovados |
| `npm run site` | Gera o site em quatro idiomas a partir de `scripts/site/` |
| `npm run site:check` | Falha se faltar uma tradução ou se uma página estiver desatualizada |
| `npm run site:og` | Renderiza os cartões sociais a partir da arte do site |
| `npm run serve` | Serve `docs/` em http://127.0.0.1:8080/ |

## Site

O site é um drive-in dos anos 1950 ao entardecer, em inglês, português, espanhol e japonês. Ele é feito com [Monsoon](https://github.com/kwy404/monsoon), [Voodoo.js](https://github.com/kwy404/Voodoo.js) e [glyphfox](https://github.com/kwy404/glyphfox). As páginas são geradas por `npm run site` a partir de um modelo e de um arquivo de textos por idioma em `scripts/site/i18n/`; as notas de design estão em [scripts/site/DESIGN.md](../scripts/site/DESIGN.md).

Veja [CONTRIBUTING.md](../CONTRIBUTING.md) e [SECURITY.md](../SECURITY.md).

## Autor

Feito por **Alexandre Kohler** ([GitHub](https://github.com/kwy404), [LinkedIn](https://www.linkedin.com/in/alexandre-silva-173687256/)). Mais do kwy404: [Monsoon](https://kwy404.github.io/monsoon/), [Voodoo.js](https://kwy404.github.io/Voodoo.js/), [filefinch](https://kwy404.github.io/filefinch/), [howlden](https://kwy404.github.io/howlden/) e outros no [GitHub](https://github.com/kwy404).

## Licença

[MIT](../LICENSE) 2026 Alexandre Kohler
