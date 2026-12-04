# Changelog

All notable changes to popcornpals are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [0.3.0] - 2026-12-04

### Changed

- Joining is one step. Your friend types or pastes the six words, scans the QR code or opens the invite link, and is in the room. There are no confirmation words to read back and nothing for the host to type or approve.
- Everyone already in the room connects to a newcomer on their own, so a third, fourth or fifth friend joins the same way, with no prompt on anyone's screen.
- The invite words still do all the security work: the handshake is encrypted with a key made from them, a relay user without the words cannot get in, and each invite works once, for 10 minutes. Since nothing is checked after the words, send an invite only to the friend you mean. SECURITY.md and the READMEs describe the model as it is now.
- The website ticket shows only the invite words and says there is no check in.

### Removed

- The six confirmation words, the host's "Let them in" form and the "three wrong tries" rule.

## [0.2.0] - 2026-12-04

### Added

- A new website: a 1950s drive-in at dusk, where every friend watches from their own car facing one screen. Hand drawn SVG art, a hang tag that flips between the invite words and the check in words, a snack bar board of features, and roadside signs for the extension install. Light and dark themes, in English, Portuguese, Spanish and Japanese, each at its own address with hreflang links, a sitemap, structured data and a social card per language.
- The app in Spanish and Japanese. On the first visit the browser language picks among all four.
- Custom controls in the app instead of browser defaults: listboxes for the language and for the microphone, camera and speaker pickers, a slider for the seek bar, a switch for ducking, a menu for the playback speed, and a suggestion list for the six word boxes. All of them work with the keyboard and a screen reader.
- `npm run site`, `npm run site:check` and `npm run site:og` build the website, check it and its translations (a missing or broken string fails the check), and render the social cards.
- README translations in Spanish and Japanese.
- Node 24 in the CI matrix.

### Changed

- Monsoon CSS 0.2.1 and Voodoo.js 1.1.1 in the app and the website. Icons on the website come from glyphfox.
- Fonts are served from the site itself instead of a font service.
- CI uses actions/checkout and actions/setup-node v7, which run on the current Node runtime and clear the deprecation warnings.
- The website reads the extension version, size and SHA-256 from `docs/extension/latest.json` when it is built, instead of the extension build editing the page.

### Fixed

- The STUN servers in the settings showed a raw template instead of their addresses.
- The selected choice in the settings rows (language, look, noise suppression) was not highlighted.
- The seek bar thumb follows the pointer while dragging instead of waiting for the release.
- The default host name follows the app language.
- Message times use the clock format of the app language.

## [0.1.0] - 2026-10-16

### Added

- Rooms for up to 5 people, joined with six words, a QR code or an invite link (`#join=`), all carrying the same words. Opening the link joins at once and clears the words from the address bar. Pasting the words into any box spreads them one per box.
- Six confirmation words, made from both connection certificates, that the host types before a guest gets in.
- The host streams one local video file to every guest, with a quality readout, plus a best quality mode where everyone opens the same file and a quick fingerprint checks it.
- Subtitles from .srt and .vtt files for everyone.
- YouTube sync in the official embedded player: play, pause, seek and speed.
- Screen share of a tab, a window or the whole screen.
- An optional browser extension that syncs each person's own player on a streaming site, downloadable as a zip from the website with an install guide and its SHA-256.
- Text chat with replies, reactions and clickable video times; floating reactions; a shared queue; a host lock.
- Voice for everyone with mute, ducking of the movie while someone talks, and noise suppression (the browser's own and a Strong DSP mode in an AudioWorklet).
- Cameras shown as seats under the screen, and pickers for the microphone, the camera and the speakers.
- One accessible context menu (right click, long press, Shift+F10 or the Menu key) with submenus and keyboard support: on the player, play or pause, sync everyone to me, copy timestamp, speed, picture in picture and fullscreen; on people, volume, mute for me and make host; on messages, copy, reply and react.
- A landing page where cinema curtains open on the screen, light and dark themes, English and Portuguese, and an installable app that works offline once loaded.
