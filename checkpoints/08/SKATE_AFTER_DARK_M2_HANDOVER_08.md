# Checkpoint 08 handover
Launch: open the HTML in a modern browser and press New Game or Continue. Sound starts on that press. The ♪ button (top) holds Music, Effects and Ambience sliders; Settings volume is the master.

## Changed
- Drone "music" replaced by composed, looping Web Audio pieces (melody A/B, chords, bass, arpeggio, drums in some) for home, drive, park, store, yard, showroom, basement, deeper level, abduction and two ending moods. Separate low ambience.
- Fixed: inspecting the parked car threw an error, blocking Chapter E onward.
- NPCs turn to face you, breathe and move while talking.
- Save key is now cp8; a CP07 save is copied over and left untouched.

## Tested
JavaScript syntax check; headless Chromium: New Game loads, audio context runs, home music sequencer advances, no page errors seen.

## Not tested
Listening quality, the car fix in play, full route, endings, puzzles, save migration, touch, phones, Persian, camera modes. The headless browser crashed after a few area jumps, on CP07 too.

## Still to do
World expansion (house, park, showroom, underground), detailed character models and animation, better cinematics, stealth patrol depth, puzzle hints. The zone check reported "house" at the skatepark spawn, in CP07 too: check park zone, objective and music there first.

## Next
Play the whole route once in a real browser and note blockers, then fix the park zone, then expand one area at a time.
