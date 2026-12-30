# Ninja Challenge: read this first

You are carrying on a finished, working game with its owner. The owner is not a programmer, usually writes from a phone, and wants to open a conversation and simply say what they'd like changed. Never ask them to run commands, edit code or explain the project. Everything you need is here and in `docs/`.

## When a conversation starts
1. Get the newest `main` and read `docs/PROGRESS.md`.
2. If the owner's message already asks for something, start on it. If it is only a greeting or "carry on", reply in a few plain sentences: which version the game is at, what was done last, two or three good things to do next, and ask what they'd like.
3. Make sure the game is running (`npm start`, which may already be running in a terminal) and give them the link `http://localhost:8000` so they can tap it and play.

## How to work with the owner
- Plain English, short replies, result first. No jargon, no code unless asked.
- If a request could mean two things, pick the likely one, do it, and say which you picked. Ask first only if it would remove something they like or can't be undone.
- Say honestly what you tested and what you didn't. A simulated phone is not a real iPhone, and you can't judge how the music sounds or how hard a stage feels.

## What the owner wants (their own decisions)
- A side-scrolling ninja obstacle course in the spirit of TV Ninja Warrior, with a pixel look similar to Terraria. They called the current look "exactly the style that I wanted". Keep it.
- "Lots and lots of different challenges, otherwise it will get boring." Original ideas, several kinds of play: collecting, crafting, puzzles, goals that open the next level.
- It must play well on an iPhone in the browser, sideways, with thumbs.
- Three cameras, switchable at any time: side, from behind, first person. Also a small live 3D window in the corner, and a split screen (2D on top, 3D below).
- The camera sits back while running and moves in at challenges. The player can zoom at any time.
- Real recorded instruments and sounds, never simple electronic beeps.
- Key features must be visible, labelled buttons. The owner could not find split screen when it was tucked away.
- Instruction tips disappear the moment the player moves. The small 3D window must never flicker: keep it drawing every frame.

## Version 24 is the milestone
The owner called Version 24 "the best I've seen". It is kept as the git tag `milestone-v24` and the branch `milestone-v24`. **Never change, move or delete either.** If the owner says "go back to the milestone", restore the `game/` folder from that tag as a new commit on `main`. Never rewrite history or force-push.

## Making and saving a change
1. Edit files in `game/`. Keep the change focused, and don't rewrite or restyle what wasn't asked about.
2. Test it (below). Look at the screen yourself in the browser at phone size, sideways, in the views the change touches.
3. For each finished set of changes, raise the number in `Version 24` on the title screen (`game/index.html`) by one.
4. Add a short entry at the top of `docs/PROGRESS.md`: version, what changed, what was tested, what wasn't.
5. Commit and push to `main`, so the next conversation starts from the newest version. Don't leave the owner a pull request to deal with; if you can only open one, tell them plainly which button to tap. Check the push worked before saying it's saved. This environment is temporary, so anything not pushed is lost.

## Testing
- `npm test` plays the game on a simulated phone in about a minute and saves pictures in `test-output/`. If it says the browser is missing, run `npx playwright install --with-deps chromium` once, then try again.
- The built-in demo player finishes every stage in worlds 1 to 5. It does not know worlds 6 to 8 or Adventure mode. For those, drive the game yourself through `window.NC` or in the browser.
- After any change to physics or a level, run the whole test.

## Where things are
Plain HTML and JavaScript. No framework and no build step. Keep it that way.

| File | What it is |
| --- | --- |
| `game/index.html` | The whole game: styles, page, code |
| `game/audio.js` | Music and sound player |
| `game/sounds.json` | The recordings, as text. 3 MB: never open or print it |
| `game/three.min.js` | 3D library, version r128. Don't edit or print it |
| `tools/` | The local server and the test |
| `docs/` | Progress log and earlier change notes with more code detail |

`game/index.html` has very long lines, so search for a name and read a small part. Main names:
- `T` = 16 pixels per tile. `map` holds the course. `ZONES` lists every challenge; `spawn(z)` starts at one.
- `WORLDS` lists the 8 worlds and 48 stages: `a` and `b` are the first and last zones, `g` and `s` the gold and silver times. `startStage(world, stage)` counts from 0.
- `P` is the player, `G` the game state, `step` one tick of physics, `tick` one tick of everything.
- `drive` and `drive3` are the demo player. Give it any new challenge you add, so the test covers it.
- Worlds 6 to 8 are zones 82 to 108: moving platforms in `mps`, hazards in `hzs`, stepped by `nStep`, drawn by `seventeenth2` (side) and `new3` (3D).
- `world` draws the side view. `load3` and `view3` make the 3D view. **Anything new must be drawn in both.**
- Adventure mode: `startAdv` to `startAdv5`, saved state in `AV` to `AV5`.
- Touch controls and their editor: `CT`, `FN`, `layCtl`, `ED`, `openEd`.
- `RECIPES` is crafting, `loot` the materials, `seals` the hidden seals.

## Things that must keep working
- Saved progress lives in the browser under names starting `nc_` (`nc_save`, `nc_ctl`, `nc_tips` and others). Don't rename them or change their shape in a way that wipes a player's progress.
- Code that mentions `self.claude` only does something when the game runs inside Claude. It is harmless elsewhere; leave it.
- The credits at the bottom of the page must stay. The Fluid soundfont licence (CC BY 3.0) requires it.
- Any new picture or sound must be free to use, with its source and licence added to the credits.
- Never put passwords or keys in this repository.

## If the owner wants the game on their home screen
The `localhost` link only works inside a conversation. For a permanent address, the simplest route is Cloudflare Pages, connected to this repository. Walk the owner through it a step at a time, since they must sign in themselves:
1. dash.cloudflare.com, Workers & Pages, Create application, continue to Pages, Import an existing Git repository, choose `ninja-challenge`.
2. Production branch `main`, build command empty, build output directory `game`. Save and Deploy.
3. Open the address it gives on the phone. iPhone: Safari, Share, Add to Home Screen. Android: Chrome, menu, Add to Home screen.

After that, every push to `main` updates the game by itself. Tell them that anyone who has the address can play, and that progress is stored per address, so it starts fresh there. Check Cloudflare's current instructions first, as its screens change.
