# Skyrigger Blackout: design

## Overview

Skyrigger Blackout is a third-person 3D game played in the browser. Juno Vale, a line-rigger, crosses the
rooftops of Halden Quay in a power cut. She takes copper coils back from the Magpies, cranks three rooftop
generators and climbs to the Harbour Beacon.

One idea carries the look: **a cold teal city that turns warm where the player has been.** Anything asleep is
teal, slate or dark brick. Anything the player needs, or has switched on, is copper, coral or lamp yellow.

**The name, characters and city are original.** The request named the game Gotham Blackout and asked for Batman,
the Joker, Gotham and the Bat-Signal. Those belong to someone else, so this game keeps the structure of the
request (blackout, gliding, grappling, three generators, balloons that hurt, torch patrols, a final light) and has
its own title, people, places, shapes and colours. The criteria that ask for the exact title and the named
characters are therefore not met.

Two owners share the screen:

- The platform kit (`src/platform`, read-only) draws the title, pause, settings, controls and end screens, the
  meters, counters and touch buttons.
- The game (`src/game`) draws the world, and the markers on `kit.hud.canvas`.

## Colors

Kit theme, set in `gameDefinition.theme` (`src/game/index.ts`):

| Token | Value | Used for |
| --- | --- | --- |
| `accent` | `#ff9a5c` | meter fill, objective bar, dot beside the tagline |
| `ink` | `#f6ead2` | read-outs over the world |
| `surface` | `#0b2329` | the kit's base surface |

Kit card colours are `--t-*` in `src/platform/shell.css`: `--t-ink` `#232220`, `--t-mute` `#6b6862`, `--t-card`
`#f8f7f4`, `--t-panel` `#f3f2ee`, `--t-line` `#dcdad4`.

Overlay colours, constants in `src/game/overlay.ts`:

| Constant | Value | Meaning |
| --- | --- | --- |
| `COLOURS.coil` | `#ffb070` | a copper coil |
| `COLOURS.generator` | `#ff7d50` | a generator |
| `COLOURS.beacon` | `#ffe09a` | the Beacon, and the crank dial |
| `LINE` | `#7ff3e0` | the ledge a grapple would catch |
| `INK` on `SHADE` | `#f6ead2` on `rgba(6, 22, 27, 0.72)` | all overlay words |

Each marker kind also has its own icon (rings, bolt, lamp), so none depends on colour alone.

World: haze `HAZE` `#12333b` (`sky.ts`); Juno's coral `#e8633c`, teal `#1f8f8b` and cream `#f3e6c8` (`juno.ts`);
Magpie torches go from `CALM` `#ffdf9a` to `ANGRY` `#ff5a36` as they notice her (`magpies.ts`).

## Typography

- Kit screens: Rubik, embedded in `src/platform/shell.css`. Title `clamp(34px, 5.4vw, 58px)` weight 800, end
  heading `clamp(26px, 3.4vw, 34px)`, body and buttons 15px, labels 13px.
- In play: the system sans stack at 15px from the kit.
- Overlay: one size, `600 13px` system sans (`FONT` in `overlay.ts`), always stroked with `SHADE` first.

## Layout

The game holds no kit sizes. `src/game/hudroom.ts` turns `kit.hud.layout()` into boxes, `keepClear` clips drawing to
them, and `overlay.ts` places everything inside.

| Shape | When | What changes |
| --- | --- | --- |
| wide | desktop, tablet | markers show a name and a distance |
| upright | 600 wide or less, taller than wide | markers show distance only; the camera stands 1.3 times further back and tips down so Juno stays above the buttons |
| short | 500 tall or less, wider than tall | markers show distance only |

Markers off screen move to the edge with an arrow. Two markers never share a spot: the later one takes the nearest
free row, or is left out. The torchlight warning has the first row of the free area to itself.

## Elevation & Depth

The kit's card has one large soft shadow. The overlay is flat. Depth in the world comes from exponential fog, one
moon that casts shadows, one generated environment map, and bloom (threshold 0.95) after highlights are capped at 6
(`CAP` in `index.ts`). Low quality turns off shadows and bloom.

## Shapes

The kit uses pills for buttons and a 24px radius card. The overlay uses circles for places and one bar for the
torchlight warning. In the world, copper means rings: coils, balloon collars, generator bands and tank hoops.

## Components

- `Marker` and `drawOverlay` (`overlay.ts`): places to go. Add a kind in `COLOURS` and a drawing in `icon`.
- `Batch` (`city.ts`): collects tinted pieces into one mesh. Use it for anything built from many parts.
- `lamps` (`city.ts`): each district's glowing materials. `setPower(district, on)` brings them all up together.
- `Ground` (`layout.ts`): floors, walls, line of sight and ledges. Anything solid goes in `planCity().solids`.
- `Mover` (`mover.ts`): running, rolling, wing and line. It knows nothing of goals or enemies.
- `createSound` (`audio.ts`): one entry in `effects` per sound; the score gains layers from `SoundState.lit`.

Button focus, hover and pressed states belong to the kit.

## Do's and Don'ts

- Do keep warm colours for things the player needs or has lit.
- Do give every lit surface a generated map and its own roughness.
- Do place anything on the HUD canvas through `hudRoom` and `keepClear`.
- Don't put a strong light within a metre of Juno: her wing passes there.
- Don't add a second overlay text size.

To add a rooftop object: give it a spot in `planCity`, add a solid if she can stand on it, and build it in a
`Batch` with an existing material.

## Validation record

Checked on Linux with Chromium and software WebGL. Test scripts were scratch files and are not delivered.

### Results

| Check | Result |
| --- | --- |
| `npm run build` | passes, including the publisher's source check on 15 files |
| `npx tsc --noEmit` | no errors |
| Player who does nothing | loses at 104 s on Steady wind, 86 s on Storm watch |
| Player who walks off the roof | loses at 4.5 s, "You fell to the street" |
| Bot playing through `InputState`, Steady wind | wins in 2:13 with 3 of 3 districts; progress never fell |
| Same bot, Storm watch | lost to the Magpies at 2:06 with 2 of 3 districts |
| Export at 1280 by 720, keyboard | run, jump, wing, grapple, turn, flash and pause work |
| Export at 390 by 844 and 844 by 390, touch | stick, jump, wing, look, grapple and flash work |
| End screen and Play again, 390 and 1280 wide | work |
| Console errors, failed requests, sideways scroll | none seen |
| Scene, measured by the kit | about 150 to 195 draw calls and 320,000 triangles; every lit mesh textured |

### Better Interface review

| Domain | Coverage | Outcome |
| --- | --- | --- |
| Accessibility | probe contrast and target checks; icons plus colour; reduced motion read in source | no open finding in `src/game` |
| Layout | screenshots at three shapes | fixed: Juno sat behind the phone read-outs (`placeCamera` in `index.ts`) |
| Writing | all strings read | fixed: the hint said "jump" while the button said "Wing" (`actions` in `index.ts`) |
| Typography | probe | no finding |
| Colors | probe and screenshots | fixed: lit sky too brown (`sky.ts`) |
| UI | screenshots of play, pause and end | fixed: helmet lamp washed the screen white while gliding (`animate` and `CAP` in `index.ts`); light shafts were flat slabs up close (`thin` in `machines.ts`); torch cones cut hard wedges on roofs (`magpies.ts`); a hurried second press shut the wing (`openFor` in `mover.ts`) |

The taste probe (320, 390 and 1440 wide) passes 14 of 16 checks. It ran with WebGL drawing skipped, because software
rendering is too slow for it; it measures the page, not the game picture. The two failures are in protected files:

- `chrome`: the kit's title card has a border and a shadow (`.toki-panel` in `src/platform/shell.css`).
- `share`: `index.html` has the title "Game" and no favicon, description, `og:title` or `og:image`. The request
  allows no change outside `src/game` and no image files, so these are left for the publisher.

### Limitations

- Frame rate on a real graphics card was not measured. The 30 frames a second target is unconfirmed.
- Controller input was not tested. It reaches the game through the same `InputState`.
- Sound was not listened to.
- WebKit was not tested.
- The bot flies directly and wins in under three minutes. How long a person takes was not measured.
