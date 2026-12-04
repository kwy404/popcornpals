# popcornpals site design: the drive-in

Movie night at a 1950s drive-in. Every friend is parked in their own car, in
their own home, and all of them face one giant screen. Nobody shares a car,
everybody shares the picture: that is exactly what popcornpals does.

## Type

- Display: **Righteous**, the rounded streamline lettering of drive-in signs.
  Headlines and big numbers only.
- Neon: **Yellowtail**, a brush script for the neon tubes (the logo, the
  "Now showing" sign, eyebrows). Never for running text.
- Text: **Plus Jakarta Sans**, open and friendly, for everything people read.
- Mono: **Ubuntu Sans Mono**, for the six words, times, the checksum and code.
- Japanese: **Mochiy Pop One** for headlines, loaded only on the Japanese page;
  Japanese text uses the system Japanese sans.

All fonts are self hosted in `docs/fonts/` with their licenses.

## Palette

Light is a summer matinee on sun bleached stucco; dark is the lot after
sundown, under the stars and the neon.

| Token | Light | Dark |
| --- | --- | --- |
| Paper | matinee stucco `#fbe6d4` | the lot `#110e26` |
| Ink | sign paint navy `#1e1b3c` | screen white `#fdf1e3` |
| Teal | chrome turquoise `#0f7470` (text) / `#17908c` (paint) | `#4fd8cf` |
| Cherry | neon cherry `#c8234a` (text) / `#f03e62` (paint) | `#ff5a7a` |
| Butter | butter popcorn `#f5c03f` | `#ffd15c` |
| Board | snack bar board `#231f45` | `#0b0a1c` |

The snack bar menu board and the footer stay dark in both themes: they are
backlit signs. The big screen is always lit cream with navy text.

## Grid and shapes

- One 1200 px column with a 12 column grid inside; sections change ground
  between stucco, the asphalt board and the night sky.
- Shapes come from signs: rounded marquee boards with bulb borders, arrow
  signs, hang tags with a punched hole, roadside signs on two posts. Corners
  are 14 to 22 px, borders 2 px in ink, shadows are painted offsets, not blur.
- No aurora gradients, no tilted code window, no bento grid, no step cards.

## Hero

The drive-in lot: the giant screen on its scaffold carries the headline and
the two calls to action. Below it, a row of cars seen from behind, speaker
posts between them, the snack bar with its projector window on the right, and
Rocco and Pip in a turquoise convertible in the middle. Pip has turned round
over the seat with the popcorn; Rocco's ringed tail hangs over the trunk.
A projector beam crosses the sky to the screen.

## Sections

1. How it works: one road from the ticket booth to your parking spot, three
   stops along it.
2. The ticket: the six words on a hang tag from a rear view mirror. It swings.
   One side only: the words are the whole ticket, with no check in after.
3. What to watch: the marquee. "Now showing" in neon over four bulb framed
   feature panels.
4. Together: the snack bar menu board, backlit, one item per room feature.
5. Privacy: cars talking straight to each other, a relay tower that only
   carries sealed envelopes.
6. Extension: a box office window for the download, then the install steps as
   serial roadside signs along the highway.
7. FAQ: Intermission, a countdown leader beside the questions.

## Motion

- The screen flickers on when the page opens and the bulbs chase round the
  marquee. Tail lights glow, stars twinkle, popcorn pops from Pip's bucket.
- Hovering or focusing "Start a room" flashes every car's headlights.
- The roadside signs come up one by one as they scroll into view, and a small
  car drives along the road under them with the scroll.
- All of it stops under prefers-reduced-motion.

## Three signature interactions

1. The headlight flash on the main call to action.
2. The swinging hang tag that flips between the two sets of six words.
3. The car that drives past the roadside install signs with the scroll.
