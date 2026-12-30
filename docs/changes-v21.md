> These notes were written for an earlier tool. "Duet" and the claude.ai links are history: ignore any instruction about them. Useful for the code details.

# Handover: Ninja Challenge Version 21

Version 21 is your Version 20 (artifact WVQMpkXYPvmgaa1GsWtNF5, unchanged since 30 December 2026, 10:20 am Brisbane) plus 18 bug fixes. Please make it the new base and build Version 22 from it. If you have changed anything since then, keep your changes and add the fixes below.

**Files:** https://claude.ai/artifact/QFCSnFnmGhJKZoeWZDPcDn. If you can't open that, ask Dad000 for ninja-challenge-v21.zip. Changed: index.html and audio.js. New: three.min.js (r128), so 3D needs no outside site; cdnjs is the backup. The other files are the same. Keep your artifact's own account-saving setup.

**Fixes, by function in index.html**
1. Adventure rope could not be swung. `freeMove` only runs on foot, so stick and keys never reached the rope. New `advDir()` turns them into left or right for the current camera, `dirOf(I)` adds it to `In`, and `step` uses it.
2. The mill crate could not be pushed. `seventh` now uses `dirOf`, and the automatic step up skips CRATE.
3. Replaying a finished adventure locked the next one. New `DONE` list, saved as `advDone`, controls the locks in `drawMap`.
4. The account copy could overwrite an adventure in play. `adopt` skips the current one.
5. "Adventure stick: look around" hid the arrows. `advm` is now only set when the stick moves you.
6. `leave` now clears `G.adv`, which had frozen the front page demo.
7. Festival thief: Ken's lines now follow the repair, and the pine tree needs the other three drums first.
8. Pause menu with Settings open cut off "Keep going" on a sideways phone. `#panel` uses `align-content:safe center`.
9. The map's "Main menu" button left the page unable to scroll. It now calls `closeMap()` with no argument.
10. "Start over" was undone by the account copy. New `wiped` flag, stored as `nc_wiped`.
11. "Restart from the start" on a full course now resets the clock.
12. The split screen label now updates when split view turns itself off.
13. `letGo` also clears `KB` and `cdrag`, so keys don't stick after a pause.
14. `AU.note('bell')` crashed a step on each bell in the Paper castle. It is now `AU.hit('bell')`, and `note` in audio.js accepts unknown names.
15. The "let go now" hint in `foresee` was always on for the adventure rope.
16. Rival recordings use the course number, so courses no longer share a slot.
17. Ski jump: falling short and steering back under the ramp threw you up onto it. The ramp check in `step` now has a lower limit.
18. Storm crossing: one of the four papers the glider needs sat just behind the stage start. It is now ahead of you (`loot`, 430.6 moved to 440.5).

Also changed: the built-in demo player (`drive3`) runs to the edge of each floating lantern before it jumps.

**Tested on a simulated phone**
- All five adventures finish, and the rope, crate, touch controls and saving work.
- All 30 Ninja Challenge stages can be cleared with the touch buttons, across the side, behind, first person and split views.
- Random button mashing in every challenge found nothing else that traps or throws the player.
- The game runs and saves outside Claude.

**Not tested:** a real iPhone, and how it sounds.
