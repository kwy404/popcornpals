<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../assets/readme/banner-dark.svg">
    <img src="../assets/readme/banner.svg" width="880" alt="Banner de popcornpals: cortinas de terciopelo se abren para Rocco y Pip, dos mapaches que comparten palomitas en un sofá de cine">
  </picture>
</p>

<h1 align="center">popcornpals</h1>

<p align="center">Miren el mismo video en el mismo instante con hasta 4 amigos, con chat, voz y cámaras. De persona a persona, sin cuenta.</p>

<p align="center">
  <a href="https://kwy404.github.io/popcornpals/app/"><b>Abrir la app</b></a> &middot;
  <a href="https://kwy404.github.io/popcornpals/">Sitio web</a> &middot;
  <a href="https://kwy404.github.io/popcornpals/#extension">La extensión</a>
</p>

<p align="center"><a href="../README.md">English</a> &middot; <a href="README.pt-BR.md">Português</a> &middot; <b>Español</b> &middot; <a href="README.ja.md">日本語</a></p>

popcornpals es una sala de cine gratuita que funciona por completo en el navegador: miren videos de YouTube, sus propios archivos de video o una pantalla compartida en sincronía con sus amigos. Creas una sala, compartes seis palabras con tus amigos y le das play: reproducir, pausar, avanzar y la velocidad se mantienen al mismo ritmo en todas las pantallas. El video, la voz y el chat van directo entre los navegadores por WebRTC. No hay ningún servidor nuestro de por medio y no hay nada que registrar.

## Inicio rápido

1. Abre **[kwy404.github.io/popcornpals/app](https://kwy404.github.io/popcornpals/app/)**, escribe tu nombre y presiona **Crear una sala**.
2. Presiona **Invitar amigos**. Tu amigo puede escribir las seis palabras, escanear el código QR o abrir el enlace de invitación. Los tres llevan las mismas palabras.
3. Listo: tu amigo está en la sala en cuanto llegan las palabras. Nadie lee nada de vuelta ni aprueba a nadie, y quienes ya están en la sala se conectan solos al recién llegado.
4. Elijan qué ver.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../assets/readme/six-words-dark.svg">
    <img src="../assets/readme/six-words.svg" width="420" alt="Un boleto de cine con seis palabras, iluminado por el haz de un proyector">
  </picture>
</p>

## Qué pueden ver

- **Tu propio archivo de video.** El anfitrión elige un archivo local y se transmite desde su dispositivo a todos los invitados. Los invitados no eligen nada. La calidad de la imagen depende de la velocidad de subida del anfitrión, repartida entre todos los invitados, y popcornpals muestra la calidad que alcanza.
- **Modo de máxima calidad.** Cuando todos ya tienen el mismo archivo, cada uno abre su propia copia. Una huella digital rápida comprueba que los archivos coinciden, y solo viajan mensajes de sincronización.
- **Subtítulos.** Carga un archivo .srt o .vtt y todos los ven.
- **Videos de YouTube.** Pega un enlace. Todos cargan el reproductor oficial incorporado, y reproducir, pausar, avanzar y la velocidad se mantienen en sincronía.
- **Compartir pantalla.** Comparte una pestaña, una ventana o la pantalla completa, con su sonido cuando el navegador puede capturarlo.
- **Sitios de streaming, con la extensión opcional.** Reproduce, pausa y avanza el reproductor de cada persona en el sitio, con su propia cuenta. Nunca captura, graba ni retransmite video y nunca toca la protección contra copias.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../assets/readme/in-sync-dark.svg">
    <img src="../assets/readme/in-sync.svg" width="420" alt="Un televisor, una laptop y un teléfono que muestran el mismo cuadro, cada uno con un mapache">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../assets/readme/screening-room-dark.svg">
    <img src="../assets/readme/screening-room.svg" width="420" alt="Dos mapaches viendo una película en una pequeña sala de proyección, con palomitas">
  </picture>
</p>

## Juntos en la sala

- **Chat de texto** con respuestas, reacciones y horas como 1:24:07 que llevan a todos a ese momento.
- **Voz** para todos, con silenciar y una leve atenuación que baja el volumen de la película mientras alguien habla.
- **Supresión de ruido**: la del navegador, más un modo Fuerte que ejecuta nuestro propio procesamiento de audio en un AudioWorklet (filtros pasa altos y pasa bajos, supresión espectral y una compuerta de voz, unos 11 ms de retraso adicional).
- **Cámaras** que aparecen como pequeños asientos bajo la pantalla y desaparecen al apagarlas.
- **Selección de dispositivos** para el micrófono, la cámara y los altavoces, en Ajustes.
- **Un menú contextual** en el reproductor, las personas y los mensajes, con clic derecho, mantener presionado, Shift+F10 o la tecla Menú: sincronizar a todos conmigo, copiar la marca de tiempo, velocidad, imagen en imagen, pantalla completa, el volumen de una persona o silenciarla solo en tu dispositivo, pasar el rol de anfitrión, y copiar, responder o reaccionar a un mensaje.
- **Reacciones** que flotan sobre la imagen, una cola compartida, un bloqueo de los controles para el anfitrión, inglés, portugués, español y japonés, temas claro y oscuro, y una app instalable.

## La extensión

La extensión es opcional y solo hace falta para los sitios de streaming. Descarga el zip del [sitio web](https://kwy404.github.io/popcornpals/#extension), descomprímelo, activa el modo de desarrollador en la página de extensiones de tu navegador y elige **Cargar descomprimida**. El sitio muestra cada paso y el SHA-256 del zip. Funciona en navegadores basados en Chromium. No está en ninguna tienda.

## Privacidad y límites

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../assets/readme/black-screen-dark.svg">
    <img src="../assets/readme/black-screen.svg" width="420" alt="Una pantalla compartida que solo muestra negro con un pequeño candado, y un mapache encogiéndose de hombros">
  </picture>
</p>

- Ningún servidor nuestro ve tu video, tu voz ni tus mensajes. El sitio web y la app son archivos estáticos.
- WebRTC cifra cada conexión con DTLS. Las seis palabras se encuentran en relays MQTT públicos, cifradas con una clave hecha a partir de las palabras, así que los relays solo ven texto cifrado. En un enlace de invitación las palabras van después del `#`, una parte que los navegadores nunca envían a ningún servidor.
- Cada invitación sirve una vez, durante 10 minutos. Las seis palabras son la entrada completa: quien las use primero entra, sin una segunda verificación. Envíalas solo al amigo indicado y, si se filtran antes de que entre, cierra la invitación y crea otra.
- Hasta 5 personas por sala, todas conectadas al mismo tiempo.
- Muchos servicios de streaming bloquean la captura de pantalla de videos protegidos, así que una pantalla compartida se ve negra. Compartir nunca reemplaza una suscripción.
- El navegador debe poder reproducir el archivo del anfitrión. Algunos formatos, como algunos archivos MKV, no se reproducen en todos los navegadores.
- Algunos videos de YouTube no permiten la inserción, y cada persona ve sus propios anuncios. Dentro del reproductor de YouTube aparece su propio menú de clic derecho; el menú de popcornpals se abre desde la barra de controles que está debajo.
- Elegir los altavoces requiere un navegador que lo admita; en los demás, el sonido sale por la salida predeterminada del sistema.
- Cuando ambos lados están en redes muy restrictivas, la conexión directa puede fallar. Agrega tu propio servidor TURN en Ajustes.

## Desarrollo

| Comando | Qué hace |
| --- | --- |
| `npm test` | Pruebas unitarias (Vitest) |
| `npm run lint` | ESLint |
| `npm run rules` | Reglas de la casa para todo archivo de texto |
| `npm run links` | Revisa cada enlace e imagen local |
| `npm run core` | Copia los módulos compartidos de `src/` a `docs/app/core/` |
| `npm run e2e` | Una sala real en cuatro navegadores sin interfaz con dispositivos falsos |
| `npm run e2e:ext` | La extensión, cargada descomprimida, en una página de streaming de prueba |
| `npm run e2e:yt` | Sincronía de YouTube en dos navegadores (necesita red) |
| `npm run readme:art` | Genera el arte animado del README a partir de los dibujos aprobados |
| `npm run site` | Genera el sitio web en cuatro idiomas desde `scripts/site/` |
| `npm run site:check` | Falla si falta una traducción o si una página está desactualizada |
| `npm run site:og` | Genera las tarjetas para redes sociales a partir del arte del sitio |
| `npm run serve` | Sirve `docs/` en http://127.0.0.1:8080/ |

## Sitio web

El sitio web es un autocine de los años 50 al atardecer, en inglés, portugués, español y japonés. Está hecho con [Monsoon](https://github.com/kwy404/monsoon), [Voodoo.js](https://github.com/kwy404/Voodoo.js) y [glyphfox](https://github.com/kwy404/glyphfox). Las páginas las genera `npm run site` a partir de una plantilla y un archivo de textos por idioma en `scripts/site/i18n/`; las notas de diseño están en [scripts/site/DESIGN.md](../scripts/site/DESIGN.md).

Consulta [CONTRIBUTING.md](../CONTRIBUTING.md) y [SECURITY.md](../SECURITY.md).

## Autor

Creado por **Alexandre Kohler** ([GitHub](https://github.com/kwy404), [LinkedIn](https://www.linkedin.com/in/alexandre-silva-173687256/)). Más de kwy404: [Monsoon](https://kwy404.github.io/monsoon/), [Voodoo.js](https://kwy404.github.io/Voodoo.js/), [filefinch](https://kwy404.github.io/filefinch/), [howlden](https://kwy404.github.io/howlden/) y otros en [GitHub](https://github.com/kwy404).

## Licencia

[MIT](../LICENSE) 2026 Alexandre Kohler
