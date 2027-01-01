# Skyrigger Blackout: design

## Overview

Skyrigger Blackout is a third-person 3D game played in the browser. Juno Vale, a line-rigger, crosses the
rooftops of Halden Quay in a power cut. She takes copper coils back from the Magpies, cranks three rooftop
generators, cuts the Magpies' airship loose from the Harbour Beacon, and cranks the Beacon back to life.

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
| `COLOURS.winch` | `#ff9f7a` | a winch holding an airship cable |
| `COLOURS.cell` | `#ffd27a` | a battery cell, shown when the battery is low |
| `COLOURS.beacon` | `#ffe09a` | the Beacon, and the crank dial |
| `LINE` | `#7ff3e0` | the ledge a grapple would catch, and the surge band on the crank dial |
| `ALARM` | `#ff6a40` | a dive, a bolt, a slipped crank, Magpies giving chase |
| `INK` on `SHADE` | `#f6ead2` on `rgba(6, 22, 27, 0.72)` | all overlay words |

Each marker kind also has its own icon (rings, bolt, hook, battery, lamp), so none depends on colour alone.

World: haze `HAZE` `#12333b` (`sky.ts`); Juno's coral `#e8633c`, teal `#1f8f8b` and cream `#f3e6c8` (`juno.ts`);
Magpie torches go from `CALM` `#ffdf9a` to `ANGRY` `#ff5a36` as they notice her (`magpies.ts`).
Three colours keep their meaning in the world too: **teal light** is static she can use (skims, arcs, a good surge, a
boost), **red light** is a threat (Shrike lamps, the searchlight when it has her, the closing ring, the cables), and
**warm light** is power (lit districts, coils, cells, the Beacon).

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
free row, or is left out. The first row of the free area belongs to one warning at a time, worst first: a bolt on its
way, then the searchlight, then a torch. Shrike chevrons sit a little inside the edge the markers use.

## Elevation & Depth

The kit's card has one large soft shadow. The overlay is flat. Depth in the world comes from exponential fog, one
moon that casts shadows, one generated environment map, and bloom (threshold 0.95) after highlights are capped at 6
(`CAP` in `index.ts`). Low quality turns off shadows and bloom.

## Shapes

The kit uses pills for buttons and a 24px radius card. The overlay uses circles for places, one bar for the
warning row, chevrons for Shrikes and two rings for the crank: progress inside, the surge band and needle outside. In the world, copper means rings: coils, balloon collars, generator bands and tank hoops.

## Components

- `Marker` and `drawOverlay` (`overlay.ts`): places to go. Add a kind in `COLOURS` and a drawing in `icon`.
- `Pop` (`overlay.ts`): a few words that rise from where something happened. Raised by `earn` and `pop` in `index.ts`.
- `flare` (`index.ts`): the one light that answers an action or a hit. It lifts itself off Juno, so she never burns white.
- `Bolts` (`bolts.ts`): every lightning ribbon, one mesh.
- `Coach` (`coach.ts`): lessons and news. Words name the button on the device in hand.
- `Shrikes` (`shrikes.ts`) and `Airship` (`airship.ts`): each takes an events object and knows nothing of score.
- `NIGHTS` (`index.ts`): everything a difficulty changes, one row each.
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
- Don't put a strong light within a metre of Juno: her wing passes there. Use `flare`.
- Don't let an effect white out the view. Several bolts at once add up, so keep each one dim.
- Don't add a second overlay text size.

To add a rooftop object: give it a spot in `planCity`, add a solid if she can stand on it, and build it in a
`Batch` with an existing material.

## How a run plays

| Stage | What is new | Pressure |
| --- | --- | --- |
| Opening | lessons as they are needed: leap, wing, look, line, torch | one guard, balloons that only sway |
| One district lit | Shrikes; warm roof vents that lift the wing | balloons lean in, battery drains faster in the dark |
| Two lit | more Shrikes, quicker Magpies, heavier rain | both coils of the last district are guarded in pairs |
| Three lit | the airship moors over the Beacon: three cables, a searchlight, crews on the winch roofs | no roof is a refuge, the battery drains everywhere |
| Cables cut | the climb and the Beacon's own crank | whoever is still in the air |

How the mechanics meet:

- **Battery** pays for flashes and keeps the cold out. Coils, cells, winches and skims refill it.
- **Skims**: pass within 6.2 m of a spark balloon without touching it. Each gives a third of Static, a tenth of the
  battery and a boost back. Touching one costs health and a third of Static. Popping one is safe and wastes it.
- **Arc**: with Static full, Flash drops every Magpie, Shrike and balloon near her and frees a winch in reach.
- **Surge**: Boost on the bright band while cranking adds 16%. A slip costs 8% and wakes the whole roof.
- **Magpies** hold the roofs on foot. **Shrikes** hold the air: they dive at a flying rigger, and over a roof they cry
  out and turn every Magpie below towards her. A Shrike led into a wall or a balloon wrecks itself.
- **The searchlight** calls a bolt that hits whoever is in the ring: Juno, the Magpies, or a winch, which it burns half through.

| Night | Damage | Battery in the dark | Pace | Shrikes by stage | Surge band |
| --- | --- | --- | --- | --- | --- |
| Light air | 0.16 | 92 s | 0.85 | 1, 2, 2 | 20% |
| Steady wind | 0.26 | 78 s | 1 | 1, 2, 3 | 16% |
| Storm watch | 0.30 | 64 s | 1.15 | 2, 3, 5 | 12% |

## Validation record

Checked on Linux with Chromium and software WebGL. Test scripts were scratch files and are not delivered. "Bot" is a
script that plays through `InputState` only; it flies straight, never explores and times no surges.

### Results

| Check | Result |
| --- | --- |
| `npm run build` | passes, including the publisher's source check on 20 files |
| `npx tsc --noEmit` | no errors |
| Player who does nothing | loses at 112 s on Light air, 98 s on Steady wind, 84 s on Storm watch |
| Player who walks off the roof | loses at 4.5 s, "You fell to the street" |
| Bot, Light air, final tuning | wins 9 of 9, in 3:40 to 4:16 |
| Bot, Steady wind | wins 5 of 5, in 3:53 to 4:09 |
| Bot, Storm watch | wins 2 of 5, in 3:45 to 3:49 |
| Pressure, hits taken per stage over those 19 runs | opening 0, one lit 16, two lit 10, under the airship and after 32 |
| Progress | never fell in any run |
| Every mechanic above | its label was seen in bot runs: skim, dodge, surge, slip, Shrike wrecked, fried and blinded, bolt on a winch, bolt on a Magpie, arc |
| Export, wide layout, keyboard | jump, wing, grapple, flash, boost, pause and resume pass. An earlier build passed at 1280 by 720 with real key presses; the final build was run at 900 by 520 with key events dispatched in the page, because software rendering at the larger size delayed real presses by up to 11 s |
| Export at 390 by 844 and 844 by 390, real touches | the same actions pass from the kit's buttons |
| End screen and Play again | pass; a new run starts clean |
| Console errors, failed requests, sideways scroll | none, with the export served from a subpath |
| Scene at 1280 by 720, medium quality | about 180 draw calls and 317,000 triangles |

### Better Interface review

| Domain | Coverage | Outcome |
| --- | --- | --- |
| Accessibility | probe contrast and targets; icons and words beside colour; reduced motion read in source (no shake, slowed time or screen flash; lights at 30%) | fixed: health was only a bar, now a number too (`showHud` in `index.ts`) |
| Layout | screenshots at three shapes, opening to ending | fixed: Cables landed after Score (`COUNTERS` in `index.ts`); the Beacon marker sat under the crank dial (`showHud`) |
| Writing | all strings read; lessons checked on keys and touch | fixed: "jump with Jump" on touch (`words` in `coach.ts`); a low battery named a cell but never pointed to one (cell marker, `showHud`) |
| Typography | probe | no finding |
| Colors | probe and screenshots | fixed: a boost flare washed the wing white (`flare` in `index.ts`) |
| UI | screenshots of crank, dive, skim, searchlight, strike, ending, end screen | fixed: helmet lamp burned out the drum while cranking (`animate` in `index.ts`); searchlight showed hard facets from inside (`hunt` in `airship.ts`); Shrikes crowded the closing shot (`beaconUp` in `index.ts`); an arc whited out the whole view (`arc` in `index.ts`, `strength` in `bolts.ts`) |

The taste probe (320, 390 and 1440 wide) passes 14 of 16 checks. It ran with WebGL drawing skipped, because software
rendering is too slow for its screenshots; it measures the page, not the game picture. The two failures are in
protected files:

- `chrome`: the kit's title card has a border and a shadow (`.toki-panel` in `src/platform/shell.css`).
- `share`: `index.html` has the title "Game" and no favicon, description, `og:title` or `og:image`. The request
  allows no change outside `src/game` and no image files, so these are left for the publisher.

### Limitations

- Frame rate on a real graphics card was not measured. The 30 frames a second target is unconfirmed.
- No person has played it. A first-time player will be slower than the bot; how much was not measured.
- The timing of surges was not tested by a player with good timing. Hits and slips were both seen.
- Controller input was not tested. It reaches the game through the same `InputState`.
- Sound was not listened to.
- WebKit was not tested.
