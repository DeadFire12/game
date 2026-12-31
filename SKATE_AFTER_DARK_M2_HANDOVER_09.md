# Checkpoint 09 handover

## Launch
Open `SKATE_AFTER_DARK_M2_CHECKPOINT_09.html` in a modern browser and choose New Game or Continue. Sound begins after the first user action. The existing music, effects, ambience and master-volume controls are retained.

## Base and preservation
Checkpoint 09 is built directly from the recovered Checkpoint 08 HTML. The original source and documentation are preserved under `checkpoints/08/` on the development branch. The repository's `main` branch has not been modified.

## Changes
- Home-zone classification is now limited to the home, back garden and porch footprint.
- The park zone includes a small perimeter margin, avoiding a premature switch to the road/forest label at the edge.
- The store check runs before the park check, preserving the store's own zone on the east approach.
- The back-door interaction point is placed on the room side of the threshold. A close-range fallback also lets the player operate the back door when the normal aim prompt is not selected.
- Opening the back door gives feedback that it leads to the backyard.

## Preserved
All existing English and Persian dialogue remains in the build. No story scenes or dialogue lines were removed. The first/third-person toggle, mobile controls, music tracks, separate Music/Effects/Ambience sliders and master volume remain in place.

## Validation
A Node regression test checks the home/porch/backyard boundaries, the park perimeter and store priority, and the back-door interaction/collision behavior. The test is also wired into a GitHub Actions workflow on this development branch.

## Not yet verified
A full visual browser playthrough on desktop and phone has not been completed in this environment. In particular, the entire story route, all endings, touch controls, Persian rendering, music quality and camera switching still need full in-browser playtesting. Do not treat those as certified by the focused regression checks.
