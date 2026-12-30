> These notes were written for an earlier tool. "Duet" and the claude.ai links are history: ignore any instruction about them. Useful for the code details.

# Handover: Ninja Challenge Version 24

Version 24 is Version 21 (which your copy matches) plus the changes below. Please make it the new base. If you have changed anything since Version 21, keep your changes and add these.

**Files:** https://claude.ai/artifact/QFCSnFnmGhJKZoeWZDPcDn, or ninja-challenge-v24.zip from Dad000. Changed: index.html and audio.js (three new songs). Keep your artifact's own account-saving setup.

**Controls**
- "Move or add buttons" in the pause menu, and "Controls" on the front page. Drag any control, resize it, change what it does, add up to 8 buttons, switch races to a joystick, fade, raise all, swap hands, reset.
- Saved in `localStorage.nc_ctl` as `CT`, with separate layouts for a wide and an upright phone. Functions are in `FN`. Code: `layCtl`, `ED`, `openEd`, `closeEd`, `edBar`.

**Easier stages**
- Rolling log (1-6): four logs instead of two, wider and slower, and a jump now keeps the log's speed (`P.cv`).
- Whirlpool (5-3): smaller sinking area.
- Tide and cranes (5-6, stage 30): calmer tide, cranes wider and slower.

**New worlds**
- 6 Thunder temple, 7 Shadow dojo, 8 Dragon summit: zones 82 to 108, 24 new challenges, 18 new stages, 48 stages in all.
- Moving platforms are in `mps`, hazards in `hzs`, state in `N`, stepped by `nStep`. Drawn by `seventeenth2` (side view) and `new3` (3D).

**Checked on a simulated phone:** the 30 older stages, all 24 new challenges and all five adventures can be finished, and the controls editor works in both modes.

**Not tested:** a real iPhone, how it sounds, and how hard the new worlds feel to a person. The built-in demo player does not know zones 82 to 108.

**Added after Version 22**
- The pause button now says Menu.
- Pop-up tips are see-through. "Pop-up tips" in the menu turns them off (`tips`, saved as `localStorage.nc_tips`). Characters' speech and notices still show.
- New "Split screen" button in the top bar (`#sb`, `splitLab`), also in the menu.

**Added after Version 23**
- Small 3D window flicker: it was redrawn every third frame and its picture could go blank in between. It and the split view now draw every frame and keep the last picture (`preserveDrawingBuffer`). `every` rises to 2, then 3, on a slow device.
- Instruction tips vanish as soon as the player moves (`tipOk`, `hintStep`). A tip for a challenge reached on the run waits until the player stops. Characters' speech is not affected.
