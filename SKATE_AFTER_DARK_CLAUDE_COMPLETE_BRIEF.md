# SKATE AFTER DARK: Complete Claude Handover Brief

**Give Claude these two files only:**
1. `SKATE_AFTER_DARK_M2_CHECKPOINT_07.zip` — the complete Checkpoint 07 source package.
2. `SKATE_AFTER_DARK_CLAUDE_COMPLETE_BRIEF.md` — this document, containing the full game brief and the working instructions.

The ZIP contains the playable HTML build and its three project documents: Story, Handover, and Changelog. Treat those files as the source of truth. Do not assume that a feature is complete merely because it is described in a document. Inspect the actual code and verify it.

---

# PROMPT 1: Full game story reboot and improvement brief

You are taking over the existing project **SKATE AFTER DARK**. Act as a senior browser-game developer, technical designer, narrative designer, level designer, animation designer, and audio designer.

Your job is to improve the existing playable game directly. Do not respond with only suggestions, mockups, pseudocode, or a plan. Inspect the supplied project, make the changes, test them, and deliver an improved playable checkpoint.

## 1. First inspect the supplied project

Extract the ZIP and read all four files:

- `SKATE_AFTER_DARK_M2_CHECKPOINT_07.html`
- `SKATE_AFTER_DARK_M2_STORY_07.md`
- `SKATE_AFTER_DARK_M2_HANDOVER_07.md`
- `SKATE_AFTER_DARK_M2_CHANGELOG_07.md`

Read the handover and changelog carefully before editing. Inspect the HTML structure, JavaScript systems, map/zone layout, save logic, controls, dialogue, audio, cutscenes, interactions, and current story progression. The supplied HTML is the actual playable baseline. Documents provide context but do not override what the code really does.

Preserve the previous checkpoints and the supplied Checkpoint 07. Create a new version, **Checkpoint 08**, for your work. Do not silently overwrite or delete the supplied files.

## 2. Project constraints that must be respected

- Keep the existing browser-based game approach. Do not migrate the project to Unity, Unreal, Godot, or another engine.
- Do not require a new server, backend, account, paid service, or complicated build pipeline.
- Avoid unnecessary dependencies and external services. Prefer a self-contained game that can be opened and played in a modern browser.
- Preserve both PC and phone support. Keyboard/mouse and touch controls must remain usable.
- Preserve both first-person and third-person play modes if they exist in the baseline. Improve the switching and make sure neither mode breaks gameplay.
- Preserve the English/Persian language switch. All story dialogue, objectives, prompts, choices, and important UI text should have proper English and Persian versions. Switching language must not reset progress or remove dialogue.
- Preserve and carefully migrate save data. Do not break the existing Checkpoint 07 save. Use a new versioned save key or a safe migration strategy for Checkpoint 08.
- Keep the project’s existing identity, title, characters, and established mechanics unless a change is required to make the new story coherent.
- Do not claim that something works unless you have tested it. Clearly identify anything that remains incomplete.

## 3. Overall quality target

Make the game feel much more complete, atmospheric, detailed, and cohesive in every area:

- Expand the playable world substantially. Make the locations feel connected, spacious, navigable, and worth exploring, rather than tiny disconnected boxes.
- Improve environmental detail, architecture, materials, lighting, shadows, fog, reflections where practical, signage, props, furniture, clutter, landmarks, and visual storytelling.
- Add meaningful interactions to the environment. Props should have a purpose where appropriate, rather than being decoration everywhere.
- Improve the player character and NPC models, proportions, poses, movement, animation transitions, facial expressions, and reactions.
- Improve the cinematics, camera movement, scene transitions, dialogue presentation, subtitles, pacing, and sound design.
- Keep performance reasonable on phones and ordinary PCs. Use efficient geometry, level-of-detail or visibility techniques where useful, and avoid loading everything at maximum detail at once.
- Make objectives understandable without constantly telling the player exactly what to do. Use environmental clues, optional hints, and clear objective updates.
- Keep the mix of horror, suspense, exploration, friendship, and occasional humour. Let quiet moments build attachment and atmosphere before the frightening events.

Do not just enlarge the map by stretching empty terrain. Add distinct areas, useful landmarks, paths, rooms, shortcuts, clues, and reasons to explore.

## 4. Expand and improve the house

The opening home sequence should take place in a much more convincing, larger house with separate, recognizable rooms and connected hallways. Include:

- Bedroom
- Kitchen
- Dining area
- Living room
- Bathroom
- Hallways and entrance
- Garage
- Driveway
- Front porch or outside entrance

The rooms should connect logically. Give each area appropriate furniture, lighting, materials, objects, and interaction points. The kitchen should feel like a kitchen, the bedroom like a bedroom, and the garage like a garage. Avoid making all rooms look like the same empty box.

Give the player small preparation activities that feel natural and optional where possible: read the girlfriend’s message, prepare something to eat, fill a water bottle, collect keys, and pick up the skateboard. These actions should be simple and satisfying, not chores that slow the game down.

The girlfriend should arrive at the house, and the player should have a natural interaction with her before they leave.

## 5. Rebuild and improve the story progression

Use the following story as the intended direction. Fill narrative gaps intelligently, add dialogue, environmental storytelling, and transitions, and keep the sequence coherent. You may improve details, but do not remove the essential events or turn the story into an unrelated plot.

### Chapter A — The invitation

The protagonist is at home at night. His girlfriend contacts him and suggests going out for a night skate. The player explores the expanded house, reads the message, prepares a few things, gets the skateboard and keys, and waits for her. She arrives. Add natural dialogue and a short playable interaction before departure.

### Chapter B — The drive and skatepark

Create a cinematic car journey to a large night-time skatepark. It should feel like an actual journey, not an unexplained teleport. Use character animation, scenery moving past the windows, suitable sound, camera work, and dialogue.

The skatepark should be much larger and more detailed. Give the player and girlfriend room to skate, explore, talk, and enjoy the evening. Add simple, understandable skating activities or trick challenges where feasible. This part should establish their relationship and make the later danger matter emotionally.

When they decide they need snacks, have the player go to a nearby convenience store. The girlfriend waits near the car while the player goes inside.

### Chapter C — The disappearance

While the player is at or near the store, a loud bang is heard. The player discovers a frightening scene: a person is dragging the girlfriend, who is unconscious, toward a vehicle. A second person approaches from behind and the protagonist is overwhelmed.

Keep this sequence suspenseful but non-graphic. Use sound, camera direction, silhouettes, animation, and a controlled fade to black. Do not show graphic injuries or gore.

The player experiences a nightmare or distorted sequence, then wakes up. The girlfriend is missing. The protagonist calls his friend Michael and explains what happened. Michael comes to help.

### Chapter D — The shopkeeper and CCTV

The protagonist and Michael return to the convenience store. The shopkeeper remembers seeing a suspicious person pass shortly before the protagonist returned. The shopkeeper is concerned and agrees to show the security footage.

Create an in-world CCTV interaction or replay. It should clearly show a vehicle or person heading toward an abandoned carpet and furniture business. Make the clue understandable without making the scene a static wall of text.

### Chapter E — The abandoned property

The player and Michael travel to the abandoned business. Build a sizeable exterior area with a yard, parking spaces, signage, overgrown areas, loading space, and a maintenance shed.

The player investigates the property and finds a crowbar as a fictional gameplay tool in the shed. A parked vehicle resembles the one seen on the CCTV. A car door is jammed. Resolve this as a simple abstract game interaction, not a realistic tutorial. The player discovers a brass key inside the vehicle. The key is used to enter the abandoned business.

Keep the interaction readable and fair. Do not turn it into detailed real-world instructions for breaking into vehicles or buildings.

### Chapter F — The showroom

Build a large abandoned carpet and furniture showroom. It should contain distinct areas, display rooms, furniture, carpet samples, storage spaces, counters, offices, a back room, and environmental clues.

Add several connected puzzles, such as:

- A clue trail that helps the player understand where to go.
- A fuse or power-restoration puzzle.
- A carpet colour/order puzzle that uses clues found in the showroom.
- A hidden lift or elevator leading to the underground section.

Puzzles must have logical clues and understandable feedback. Avoid arbitrary trial-and-error. Give the player optional hints if they get stuck.

### Chapter G — The underground rooms

Create multiple underground spaces with a different visual and audio identity from the showroom. Build tension gradually through layout, lighting, distant sounds, environmental details, and discoveries.

The protagonist eventually finds the girlfriend in one room and another captive person in a separate room or cell. The player frees them through a simple fictional interaction. Keep the scene non-graphic.

The rescued captive explains that other kidnapped children may be held deeper inside the complex. The protagonist now faces a difficult decision.

### Chapter H — The decision

Provide a meaningful choice. The player may send the girlfriend and the rescued captive back toward Michael and safety, then continue deeper to look for the children, or choose to escape with them.

Make the consequences clear enough that the choice feels intentional. Do not make the game punish the player with an arbitrary surprise for choosing one of the presented options.

### Chapter I — The deeper complex

If the player continues, create a larger, more dangerous underground section with stealth and exploration. The antagonist or guards patrol defined areas. The player can crouch, hide, observe patrol patterns, and move between cover points. Make stealth rules consistent and fair, with clear feedback when the player is detected.

The player discovers the children, helps free them, and gathers evidence that can lead to the antagonist being identified. Keep all danger and failure scenes non-graphic.

The player escapes and reports what happened. The police arrive and arrest the antagonist. The best ending should feel earned and should resolve the main story.

## 6. Endings and replay value

Implement at least these outcome branches:

1. **Best ending:** The protagonist rescues the girlfriend, the other captive, and the children, escapes, provides evidence, and the antagonist is arrested.
2. **Partial escape ending:** The protagonist escapes with the girlfriend and the other captive but does not rescue the children. Show the emotional and story consequences clearly; do not pretend that everyone was saved.
3. **Caught/failure ending:** The player is caught or fails during the deeper section. Use a non-graphic fade or cinematic transition. Offer a reasonable restart or checkpoint option.

Track the choices and rescued characters correctly. The final ending must reflect what happened during the playthrough.

## 7. Characters, dialogue, and animation

Improve the protagonist, girlfriend, Michael, shopkeeper, antagonist, rescued captive, and children.

Important requirements:

- Characters should not look frozen while talking.
- Give characters natural idle movement, posture changes, gestures, head turns, and reactions.
- Add a visible speaking animation for the player and NPCs during dialogue.
- Use mouth movement or a simple dialogue-timed viseme system where full facial animation is not possible. It should visibly respond to dialogue timing rather than being a random permanent mouth movement.
- Characters should face the person they are speaking to when practical.
- Add appropriate emotion through posture, expression, and animation.
- Keep subtitles readable and synchronized with the dialogue.
- Retain the 3D scene and characters during conversations. Do not replace conversations with a black screen containing only text.
- Give important conversations natural pacing and useful dialogue. Do not remove essential dialogue simply to shorten scenes.
- Every important dialogue line and story objective should be available in both English and Persian.

If advanced motion-capture or facial assets are not available, use polished procedural animation and explain the limitation honestly. Do not pretend simple mouth movement is professional lip-sync.

## 8. Music and audio: a high-priority repair

The current audio/music is not satisfactory: it sounds like noise rather than actual music. This must be treated as a major issue, not a minor polish task.

Replace the noise-like music with coherent, original music. Music should have recognizable musical structure:

- A clear melody or memorable motif.
- Harmony or chord progression.
- A consistent rhythm or pulse where appropriate.
- Bass and supporting layers.
- Musical phrases with beginnings, development, and endings.
- Smooth, intentional looping and transitions.
- Appropriate dynamics and volume.
- Different musical moods for different areas and story moments.

Create distinct musical identities for the home, car journey, skatepark, convenience store, abandoned property, showroom, underground area, stealth section, and endings. Do not play the same generic sound in every location.

**Do not label random oscillator tones, white noise, harsh drones, or unrelated sound effects as music.** If the existing procedural audio is producing noise, inspect and replace it. If using Web Audio synthesis, compose actual note sequences, chords, tempo, rhythm, instrument-like timbres, and arranged phrases. If using audio files, use original or properly licensed assets and include them in the project package. Do not rely on remote audio URLs that may fail offline.

Keep music separate from ambience and sound effects. Add suitable environmental ambience and polished effects for footsteps, skateboard movement, wheels, car doors, engines, room tone, doors, object interactions, distant sounds, puzzle feedback, and cinematic events.

Provide separate volume controls for music, sound effects, and ambience, plus a master mute or volume control. Make sure transitions do not cause sudden loud jumps, overlapping loops, or audio that continues after a scene has ended. Respect browser audio-start restrictions and make the first interaction needed to enable sound clear.

Do not copy copyrighted songs or imitate a specific existing soundtrack. Compose original material that fits the mood.

## 9. Cinematics, camera, lighting, and atmosphere

Improve every major cinematic. Use deliberate framing, camera movement, character blocking, transitions, and timing. Avoid abrupt teleport-like scene changes unless intentionally used as a stylized effect.

Examples include:

- Girlfriend arriving at the house.
- Driving to the skatepark.
- The skating sequence.
- Traveling to the convenience store.
- The disappearance sequence.
- Waking from the nightmare.
- Michael arriving.
- Reviewing CCTV.
- Traveling to the abandoned property.
- Entering the showroom.
- Discovering and using the lift.
- Finding the captives.
- The decision moment.
- The stealth sequence and final rescue.
- The endings.

Improve day/night lighting, practical light sources, shadows, fog, and environmental effects without damaging performance. Horror should come from anticipation, sound, uncertainty, atmosphere, and level design, not gore.

## 10. Gameplay, controls, UI, and accessibility

- Preserve and improve keyboard/mouse and touch controls.
- Ensure buttons and interaction prompts work on both PC and phone.
- Ensure the camera mode switch works and does not break controls.
- Keep UI readable on narrow phone screens and larger desktop screens.
- Keep English and Persian typography readable and Persian layout correctly right-to-left where needed.
- Ensure the language switch updates all relevant text immediately and preserves the player's progress.
- Provide clear interaction range and feedback.
- Make objectives and puzzle hints understandable.
- Avoid softlocks. Important keys, clues, characters, and triggers must remain reachable.
- Add reliable checkpoints before major story sections and before difficult stealth sections.
- Make restarting after failure straightforward.
- Save progress and ending choices reliably.

## 11. Quality assurance and delivery

Test the game rather than relying on visual inspection of the code alone.

At minimum:

- Validate JavaScript syntax.
- Open the actual game in a browser if a browser is available.
- Test the opening home sequence and every major transition.
- Test travel and zone loading.
- Test all important interactions and puzzle solutions.
- Test the CCTV clue and property-entry story sequence.
- Test the captive rescue and decision branches.
- Test each ending.
- Test first-person and third-person modes.
- Test PC controls and mobile/touch controls.
- Test English/Persian switching in menus, dialogue, objectives, and choices.
- Test save/load and confirm that Checkpoint 07 saves are not destroyed.
- Test music, ambience, SFX, and volume controls in multiple zones.
- Check for console errors, missing assets, broken links, duplicate audio, stuck animations, and progression softlocks.

If browser testing is unavailable, state that clearly and perform the strongest available automated checks. Never claim a browser test was performed if it was not.

Deliver a new **Checkpoint 08** without removing Checkpoint 07. Include:

- The new playable HTML or the complete updated project.
- Any local assets needed for the game to run.
- Updated Story document.
- Updated Handover document.
- Updated Changelog.
- A ZIP containing all required files.

The handover must state what changed, what works, what was tested, what was not tested, known bugs or limitations, how to launch the game, and what should happen next.

---

# PROMPT 2: Working instructions to make implementation easier and safer

Use these instructions throughout the task. They are intended to help you work efficiently and avoid breaking the existing project.

## A. Start with a short technical inventory

Before editing, identify:

- The main HTML entry point.
- How the scene/world is created.
- How the player, camera, movement, and controls work.
- How zones and transitions are represented.
- How dialogue, subtitles, and language selection work.
- How audio and music are created and triggered.
- How cutscenes and story flags work.
- How saves and checkpoints work.
- How interactions and puzzles are registered.
- Which features are complete, partial, placeholders, or broken.

Then give a concise summary of the architecture and the implementation order. Do not stop after the summary. Continue with the work.

## B. Work from a protected copy

- Keep the supplied Checkpoint 07 files unchanged.
- Create a new Checkpoint 08 output.
- Make a backup before major structural changes.
- Use incremental, targeted edits. Avoid risky global find-and-replace operations.
- Before changing a shared system, inspect all functions and scenes that depend on it.
- Do not remove existing working mechanics to make a new feature easier.
- Do not introduce an external service or dependency unless it is genuinely essential.

## C. Implement in sensible stages

Use this implementation order unless inspection reveals a dependency that requires a different order:

1. **Stability and architecture:** understand the project, preserve saves and controls, fix existing errors.
2. **Audio repair:** identify exactly why the current music sounds like noise, replace it with coherent original compositions, separate ambience and SFX, and add working volume settings. Test the result in multiple zones.
3. **World and level design:** expand the house, skatepark, store area, abandoned property, showroom, and underground spaces. Make the world connected and navigable.
4. **Story progression:** connect all story beats, clues, puzzles, decisions, checkpoints, and endings. Avoid missing triggers and softlocks.
5. **Characters and animation:** improve movement, gestures, dialogue reactions, mouth timing, and cutscene blocking.
6. **Visual polish:** improve materials, lighting, environmental detail, effects, and camera work.
7. **Mobile/PC and language QA:** verify both control schemes, both camera modes, and both languages.
8. **Final testing and packaging:** run the full checklist and make the Checkpoint 08 ZIP.

Save a stable checkpoint between major stages. If you discover a major issue, fix it before layering more features on top.

## D. Protect the project from incomplete work

- Do not leave half-written functions, unfinished replacements, broken braces, or references to files that are not included.
- Do not use fake buttons or decorative controls that do nothing.
- Do not create story objectives that cannot be completed.
- Do not add a puzzle without implementing its clues, solution, and feedback.
- Do not add a new zone without a valid way to enter and leave it.
- Do not let old story triggers unexpectedly fire in the new story.
- Do not start multiple copies of the same music loop or leave audio playing after leaving an area.
- Do not use placeholder noise as the final soundtrack.
- Do not claim advanced lip-sync, browser compatibility, or mobile testing unless those things have genuinely been achieved.

## E. Use checkpoints and handovers before context limits

If you are approaching a context or token limit, do not rush or leave the project in an unusable state.

1. Save all completed work to disk or the project workspace.
2. Ensure the current HTML or source files are syntactically complete.
3. Create a named checkpoint with a clear version number.
4. Update the Handover and Changelog.
5. Record exactly what is finished, what is unfinished, what is broken, and the next concrete action.
6. State the exact filenames and how to resume.
7. Do not claim the milestone is complete if it is only partially implemented.

Resume from the latest saved checkpoint and handover, not from memory alone.

## F. Keep the implementation practical

Prioritize a fully working, coherent game over a huge list of half-finished features. Use detail where it improves navigation, atmosphere, story, or gameplay. If an ambitious feature cannot be completed with the current architecture, implement the best reliable version that fits the project and document the limitation.

Do not waste time creating a new engine, server, or elaborate tooling setup. Work with the supplied project. Do not repeatedly ask the user questions that can be answered by inspecting the files. Make sensible design decisions and proceed.

## G. Final response format

When finished, report:

1. The Checkpoint 08 files created.
2. The most important improvements made.
3. Whether the audio is now actual composed music and how it is implemented.
4. Which story chapters, puzzles, and endings are playable.
5. Which platforms, controls, camera modes, and languages were tested.
6. What tests were actually run and their results.
7. Any remaining limitations or known bugs.
8. The direct links to the playable HTML and the ZIP.

**Most important instruction:** work directly on the supplied game, preserve the existing project, and deliver a playable improved version. Do not stop at advice or a design document.
