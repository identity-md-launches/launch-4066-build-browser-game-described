# Gotham Blackout: design

## Overview

Gotham Blackout is a third-person 3D game played in the browser. Juno Vale, a line-rigger, crosses the
rooftops of Gotham in a power cut. She takes copper coils back from the Magpies, cranks three rooftop
generators, cuts the Magpies' airship loose from the Harbour Beacon, and cranks the Beacon back to life.

One idea carries the look: **a cold teal city that turns warm where the player has been.** Anything asleep is
teal, slate or dark brick. Anything the player needs, or has switched on, is copper, coral or lamp yellow.

**The title and the city's name are the requested ones; the characters are original.** The request also asked for
Batman, the Joker, his laughing-gas balloons and the Bat-Signal. Those characters and their emblems belong to someone
else, so the game does not draw or name them. It keeps the structure of the request (blackout, gliding, grappling,
three generators, balloons that hurt, torch patrols, a final light) with its own people, shapes and colours. The
criterion that every name in the description is used is therefore met only for the title and for Gotham.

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

The kit's card has one large soft shadow. The overlay is flat. Depth in the world comes from:

- two fogs: one by distance (`sky.ts`) and a mist by height that lies in the streets (`layMist` in `haze.ts`, thickness
  0.021 at the street, thinning to a third every 17 m);
- one moon that casts shadows, and a dark patch under everything that stands on a roof (`Contacts` in `contacts.ts`);
- light shafts with soft edges (`shaftLook` in `shafts.ts`): torches, the searchlight, the columns over goals, the Beacon;
- one generated environment map, which wet patches on the roofs, glass and metal reflect;
- bloom (threshold 0.95) after highlights are capped at 6 (`CAP` in `index.ts`).

Low quality turns off shadows and bloom. The dark patches stay, so nothing floats.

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
- `Blocks` (`city.ts`): the same, split into blocks of the city so that what is out of view is not drawn. Use it for roof clutter.
- `carry` (`wave.ts`): makes a glowing material wait for its district's power, which runs out from the generator with a
  bright edge (no edge with reduced motion). `setPower(district, on)` starts it.
- `roofSkin(kit, kind)` (`textures.ts`): three roofs, tar paper, pavers and gravel, each with its own roughness and wet patches.
- `Scarf` (`scarf.ts`): the loose ends of Juno's scarf, moved by her speed and the wind.
- `Traffic` (`traffic.ts`): cars that wait dark until their district has power, and boats in the bay.
- `Birds` (`birds.ts`): pigeons that go up when she runs at them, and gulls round the Beacon.
- `stage` and `titleShot` (`index.ts`): the picture behind the title card, framed to the right of it, or above it when upright.
- `Ground` (`layout.ts`): floors, walls, line of sight and ledges. Anything solid goes in `planCity().solids`.
- `Mover` (`mover.ts`): running, rolling, wing and line. It knows nothing of goals or enemies.
- `createSound` (`audio.ts`): one entry in `effects` per sound; the score gains layers from `SoundState.lit`. Everything passes one
  limiter. `play(name, at)` places a sound left or right of her and fades it with distance.

Button focus, hover and pressed states belong to the kit.

## Do's and Don'ts

- Do keep warm colours for things the player needs or has lit.
- Do give every lit surface a generated map and its own roughness.
- Do place anything on the HUD canvas through `hudRoom` and `keepClear`.
- Don't put a strong light within a metre of Juno: her wing passes there. Use `flare`.
- Don't let an effect white out the view. Several bolts at once add up, so keep each one dim.
- Don't add a second overlay text size.
- Don't add a light that burns where nobody is. Every light costs every pixel: the generators and the Beacon share one, and
  the airship borrows a torch's. Use `flare` for events.
- Don't hide a light to turn it off. Set its intensity to 0: a change in the number of lights rebuilds every material.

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
  battery and a boost back. Touching one costs health and a third of Static. Popping one is safe and wastes it. A new
  one goes up on the same line after 28 seconds, once she is more than 34 m away.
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

Checked on Linux with Chromium and software WebGL, which draws a frame in seconds. Test scripts were scratch files and
are not delivered. "Bot" is a script that plays through `InputState` only; it flies straight and never explores.

### Results of this stage

| Check | Result |
| --- | --- |
| `npm run build`, final source | passes, including the publisher's source check on 27 files |
| `npx tsc --noEmit`, final source | no errors |
| Final export from a subpath, at 1280 by 720, 390 by 844, 844 by 390, and 320 by 640 with reduced motion | title, play, pause and resume work; no page text is cut off or under a button; no sideways scroll, console error or outside request. WebGL drawing was skipped and frames were spaced out for speed. Canvas markers are not seen by this check |
| Posed scenes, drawn | title, opening, glide, crank, power wave, siege, arc, Beacon and ending looked at, 1280 by 720 and 390 by 844 on High, 800 by 450 on Medium and Low; title, glide and pause at 844 by 390. These came from builds during the stage, before the last tuning of lights and stars |
| Real key, controller and touch events, on a clock the test drives | move, look, jump, wing, boost, flash, grapple, crank, pause and resume pass on all three. Controller events came from a stand-in pad |
| Turning the screen | mid-glide, paused and in the ending, Juno stays framed |
| Player who does nothing, Light air | loses at 112 s |
| Bot, start to finish | one finished win on each night: Light air 2:53 (1 hit), Steady wind 2:57 (2 hits), Storm watch 2:55 (6 hits). Progress never fell. One earlier Light air run was lost at the last ledge through a gap in the bot, since fixed. A further batch of ten runs was stopped by its time limit before any finished |
| Sound, rendered offline | peak 0.37 calm, 0.74 under the airship, 0.78 with many effects at once; no silent gaps; placed sounds lean to their side |
| Scene at 800 by 450 | Medium 259 to 346 draw calls and 343,000 to 485,000 triangles; Low 133 to 142 calls and about 191,000 |
| Cost of one High frame at 640 by 360, software | 5405 ms, against 3970 ms for the stage before: about 36% more. Roof clutter and trim are the largest part. The machine was shared, so treat both as rough |

The stage before ran a simpler bot more widely: Light air 9 of 9, Steady wind 5 of 5, Storm watch 2 of 5. This stage
changed no difficulty number. Its bot also times surges, which is why it finishes sooner. One win a night shows that
each night can be won, not how often.

### Revision after review

| Report | What was found | Change and check |
| --- | --- | --- |
| Title and characters, first report | The game did not use Gotham Blackout, Batman, the Joker or the Bat-Signal | Kept original on purpose |
| Title and characters, second report | True as reported | Title and city are now Gotham Blackout and Gotham, in the title, briefing and win text. The characters stay original, see the overview. Title and briefing read in the drawn export at 1280 by 720, 390 by 844 and 844 by 390, then Play pressed: nothing cut off, no console error, no outside request. The win text was changed in the source and not reached in a run. Build, source check and types pass; the probe result below is from this export |
| Glow drawn at the pixel ratio twice | True: at 390 by 844 and ratio 2 the targets were 1560 by 3376 for a 780 by 1688 buffer | Sizes are divided by the ratio the composer holds. Real WebGL now allocates 780 by 1688 |
| Title not restaged after a run | True: the camera stayed at street level, 4.9 m up | The title picture returns (camera at 68.1 m, as on first load) at 1280 by 720 and 390 by 844. Waiting on the end card or turning the phone leaves the end card's picture alone |
| Balloons never return | True: a popped one stayed gone for the run | Refilled as described under Skims. Tested alone: none returns while she stands at its mooring |
| Not seen in a browser | Title and glide drawn on High at 1280 by 720, and with touch at 390 by 844 and 844 by 390 | Markers, read-outs and notices are clear of the kit's buttons, nothing is cut off, no console error. 457,000 to 512,000 triangles, 299 to 341 draw calls. A player who does nothing on Light air loses at 112.0 s |

The full play-through by the bot was not repeated after this revision, and the returning balloons make a long run
slightly busier.

### Better Interface review

| Domain | Coverage | Outcome |
| --- | --- | --- |
| Accessibility | Checked: probe contrast and targets, export with reduced motion, controller and keys. Not performed: screen reader, native 200% zoom | no new finding. Still in place: health as a number (`showHud` in `src/game/index.ts`) |
| Layout | Checked: export at four sizes; drawn scenes at three shapes | see the findings below |
| Writing | Checked: title, tagline, briefing and lessons read | briefing rewritten to name the goal in order: coils, generators, airship, Beacon |
| Typography | Checked: probe sizes, faces, tracking | no finding |
| Colors | Checked: probe contrast; drawn scenes | see the findings below |
| UI | Checked: crank, glide, siege, ending and pause, drawn | see the findings below |

Findings, all fixed in this stage:

| Severity | Where | What was wrong | Change |
| --- | --- | --- | --- |
| MEDIUM | `resize` in `src/game/index.ts` | turning a phone left Juno badly framed until she moved | the camera is placed again at once |
| MEDIUM | `src/game/overlay.ts:175` | markers sat on top of the thing she had reached | hidden within 9 m |
| MEDIUM | `src/game/machines.ts:100` | each new lamp slowed every pixel | generators and Beacon share one light, the airship borrows a torch's |
| LOW | `src/game/birds.ts:73` | a gull could fill the view | hidden close to the lens |
| LOW | `src/game/sky.ts:26` | stars fell into lines | a new scatter |
| LOW | `src/game/contacts.ts:21` | people and machines seemed to float on Low | a dark patch under each |

The taste probe (320, 390 and 1440 wide, `--offline`, WebGL drawing skipped and frames spaced out) passes 14 of 16 on
the final export. It measures the page, not the game picture. The two failures are in files this request does not
allow changing:

- `chrome`: the kit's title card has a border and a shadow (`.toki-panel` in `src/platform/shell.css`).
- `share`: `index.html` has the title "Game" and no favicon, description, `og:title` or `og:image`.

Completion: **incomplete** against the full request, because of `share`, the requested characters that are not used, and the frame rate below.

### Limitations

- **Frame rate is unconfirmed.** No real graphics card was available, so 30 frames a second at 1280 by 720 was never
  measured. This stage made High about a third dearer in software. Low is the setting for slow machines.
- No person has played it, and nobody has listened to it. Sound was only measured.
- Reduced motion was run on the export without drawing; its look was not seen.
- A pale patch of glare can show on a wet roof close to her lamp.
- No physical phone, physical controller, WebKit or Firefox was tested.
