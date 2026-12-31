# SKATE AFTER DARK: Checkpoint 06 handover

Build: `SKATE_AFTER_DARK_M2_CHECKPOINT_06.html`
Base: Checkpoint 05 from `files (2).zip`. Checkpoints 04 and 05 were not edited.

## Implemented
- Corrected TV, poster, mirror, fridge and car-battery interaction targets so they line up with visible objects.
- Added real 3D models for the flashlight, batteries, vault key and relay power cell. Added a visible breaker note and physical pickup stands/crates.
- Added three expanded areas: Old Skatepark (west), Relay Ridge (east), and a Rescue Safehouse yard (west of Mara's shelter). Each has scenery, props, route signposting and a return route.
- Added three optional place-specific endings:
  - Signal Through the Dark: relay cell + Hollow Stop keycard + at least one evidence record.
  - The Last Lap: recover the real skateboard first.
  - Everyone Gets Home: rescue the children first.
- Original endings and story branches remain in place.
- Added faces to humanoid NPCs: eyes, brows, nose, mouth, hair/headwear, and distinct mask/moustache details. Children now use articulated character models. Mara and Vaziri's cutscene figures also get faces.
- Added region-specific objective hints, fog and ambience.
- Added a test hook at `#test`: `window.T.checkpoint6`.

## Routes
- Left marked arch at the forest fork: Old Skatepark.
- Right marked arch: Relay Ridge.
- Arch beside Mara's shelter: Rescue Safehouse, available after the children are safe.
- Each new region has a marked route back to the forest. The safehouse return arch is visibly marked and returns to the forest entrance beside Mara's shelter.

## Test status
This build has been source-patched and checked for expected functions and patch anchors. It has **not** been run in a real browser or on a phone after these changes. Treat it as a new playtest build, not a finished release.

Please test:
1. All three route arches and all three return routes.
2. Each new ending with its requirements both unmet and met.
3. New battery/key/relay-cell pickups and inventory persistence after reload.
4. NPC facial visibility from first- and third-person views and different facing directions.
5. The corrected TV, poster, mirror, fridge, car battery, breaker note, bunker battery and key interactions.
6. Wall collisions and movement around the expanded zones on PC and Android.

Known limitation: the map additions use low-poly geometry in the existing WebGL renderer rather than external high-detail 3D assets. A later art pass can replace the simple meshes without changing route logic.
