# SKATE AFTER DARK — Checkpoint 07 Handover

Build: `SKATE_AFTER_DARK_M2_CHECKPOINT_07.html`
Story reference: `SKATE_AFTER_DARK_M2_STORY_07.md`
Base: Checkpoint 06 (preserved as a separate file).

## New canonical story
Nora suggests a night skate. The player prepares at home, drives with her to a skatepark, then visits a late-night convenience store for snacks. Nora is abducted outside the store and the player loses consciousness. After waking, the player calls Michael. Together they question the shopkeeper, review CCTV and trace the car to Hollow & Loom, an abandoned carpet and furniture store.

The player finds a crowbar, opens a jammed car door through an abstract game interaction, obtains a brass key, enters the shop and solves a fuse puzzle and a BLUE-RED-GOLD carpet-display puzzle. A hidden lift leads to Nora and Daniel, another captive. Daniel explains that children are being held deeper below. The player can send Nora and Daniel to Michael before going deeper, or leave with them.

## Implemented systems
- Expanded home extension: kitchen, dining/living room, bathroom, garage, driveway and furniture.
- New skatepark, convenience store, warehouse yard, carpet/furniture showroom, basement and deeper holding level.
- New item records: phone, snack bag, crowbar, brass shop key, three fuses and evidence.
- New task progression, CCTV investigation, puzzles and three branching endings.
- New 3D NPC cast: Nora, Michael, Mr. Hale, Daniel, the owner and children.
- In-world subtitle/choice overlay; 3D character mouths animate while their lines are displayed. Dialogue temporarily switches to third-person framing and restores the player's view afterward.
- Original procedural music changes by area and cinematic mood. Music is synthesized with Web Audio oscillators; no copyrighted song is included.
- New save key: `skate-after-dark-cp7`; previous Checkpoint 06 saves remain separate.
- English/Persian text for all new dialogue and objective labels.

## Test status
Source changes and expected-string/anchor checks have been completed. This build has **not** been run in a real browser or on Android after modification. Do not treat it as a final release.

## Required playtest
1. Home walls, doors, kitchen tasks, garage keys/board and Nora's arrival.
2. Car travel cinematics and the three skate lines.
3. Store snack purchase and abduction sequence.
4. Michael arrival, store clerk conversation and CCTV direction.
5. Yard search, crowbar, parked car interaction and shop key.
6. Showroom collision, fuse collection, power panel and BLUE-RED-GOLD sequence.
7. Lift, Nora's cell, Daniel's cell, companion exit and deeper route.
8. Stealth/hiding, children's room, evidence and police ending.
9. Each alternate ending and save/continue from reload.
10. Mouth animation and subtitles in English and Persian on PC and Android.

Known limits:
- The driving and skate sequences are short in-engine cinematics, not a fully simulated vehicle or physics skateboard system.
- Characters use the existing procedural low-poly mesh system with added clothing and mouth motion. They are not high-detail scanned or rigged human models.
- Music is synthesized with oscillator-based arrangements, not recorded instrumental tracks.
