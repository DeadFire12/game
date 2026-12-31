# SKATE AFTER DARK — Checkpoint 07 Handover

Build: `SKATE_AFTER_DARK_M2_CHECKPOINT_07.html`
Story reference: `SKATE_AFTER_DARK_M2_STORY_07.md`
Base: Checkpoint 06 (preserved as a separate file).

## New canonical story
Nora suggests a night skate. The player prepares at home, drives with her to a skatepark, then visits a late-night convenience store for snacks. Nora is abducted outside the store and the player loses consciousness. After waking, the player calls Michael. Together they question the shopkeeper, review CCTV and trace the car to Hollow & Loom, an abandoned carpet and furniture store.

The player finds a crowbar, opens a jammed car door through an abstract game interaction, obtains a brass key, enters the shop and solves a fuse puzzle and a BLUE-RED-GOLD carpet-display puzzle. A hidden lift leads to Nora and Daniel, another captive. Daniel explains that children are being held deeper below. The player can send Nora and Daniel to Michael before going deeper, or leave with them.

## Implemented systems
- Expanded home extension: kitchen, dining/living room, bathroom, garage, driveway and furniture. The garage now has a proper doorway from the house, and the starting camera faces the phone interaction.
- New skatepark, convenience store, warehouse yard, carpet/furniture showroom, basement and deeper holding level. The skatepark and store have separate map footprints and zone/music identities, joined by a marked gate.
- New item records: phone, snack bag, crowbar, brass shop key, three fuses and evidence.
- New task progression, an animated CCTV replay, a dedicated Hollow & Loom door-entry cinematic, puzzles and three branching endings.
- New 3D NPC cast: Nora, Michael, Mr. Hale, Daniel, the owner and children.
- In-world subtitle/choice overlay; 3D character mouths animate while their lines are displayed. Dialogue temporarily switches to third-person framing and restores the player's view afterward.
- Original procedural music changes by area and cinematic mood. Music is synthesized with Web Audio oscillators; no copyrighted song is included.
- New save key: `skate-after-dark-cp7`; previous Checkpoint 06 saves remain separate.
- English/Persian text for all new dialogue and objective labels.

## Test status
Source checks are complete, and the single embedded JavaScript script passes a syntax parse. This build has **not** been run in a real browser or on Android after modification. The full route, collisions, animations, music and persistence still need playtesting. Do not treat it as a final release.

## Required playtest
1. Home walls, kitchen tasks, phone view, garage doorway, keys/board and Nora's arrival.
2. Skatepark entrance from the marked gate, correct park/store zone labels and music, car travel cinematics and the three skate lines.
3. Store snack purchase and abduction sequence.
4. Michael arrival, return through the store entrance, clerk conversation and CCTV replay.
5. Yard search, crowbar, parked car interaction and shop key.
6. Showroom entrance cinematic, collision, receipt, all three fuses, power panel and BLUE-RED-GOLD sequence.
7. Lift, Nora's cell, Daniel's cell, companion exit and deeper route.
8. Stealth/hiding, children's room, evidence and police ending.
9. Each alternate ending and save/continue from reload.
10. Mouth animation and subtitles in English and Persian on PC and Android.

Known limits:
- The driving and skate sequences are short in-engine cinematics, not a fully simulated vehicle or physics skateboard system.
- Characters use the existing procedural low-poly mesh system with added clothing and mouth motion. They are not high-detail scanned or rigged human models.
- Music is synthesized with oscillator-based arrangements, not recorded instrumental tracks.
