# Hoof Havoc

[Play Hoof Havoc](https://hoof-havoc.isbaba.chatgpt.site/) on a phone or desktop. Fight through ten levels on a seeded trail, steal a rival’s mount, or host a 720 m combat race for up to four riders.

## GitHub Pages

[Play solo on GitHub Pages](https://bobuel.github.io/Hoof-havoc/). The Multiplayer button opens the hosted game. Choose Multiplayer there to create a room or enter a code.

The `gh-pages` branch contains the contents of `web/` at its root. To publish an update from a clean checkout of `main`, rebuild, commit the updated web assets, then publish the matching tree from the repository root.

```sh
git fetch origin gh-pages
pages=$(git commit-tree HEAD:web -p origin/gh-pages -m "Publish Hoof Havoc")
git push origin "$pages:refs/heads/gh-pages"
```

The repository root also redirects to `web/` if Pages serves `main` instead.

## Play solo locally

The browser build is checked in. From the project directory, run `python3 -m http.server 8080 --directory web` and open [localhost:8080](http://localhost:8080). Static hosting supports the solo game. For online races, use the live link or run the Worker with a database.

## Build and test

Use Node.js 24, npm and Bash. The online integration test uses an in-memory SQLite database and simulates four players.

```sh
npm install
npm run build
npm test
node scripts/validate-artifact.mjs
```

Edit the client in `src/`. The build bundles `src/main.js` into `web/game.js` and embeds the web assets in `dist/server/index.js`. The browser runs network requests in `web/race-sync.js`.

## Multiplayer hosting

Use `dist/server/index.js` as the ES module Worker entry point. Bind a D1 database as `DB` and apply `drizzle/0000_races.sql` before hosting a race. The Worker serves both the client and `/api/race` on one origin. The repository contains the schema only.

For a Sites deployment, copy `.openai/hosting.example.json` to `.openai/hosting.json`, replace the placeholder with your own project ID and rebuild. The default manifest is for local validation. Pushing changes to GitHub does not deploy them to the live game.

## Controls and credits

Drag to steer and use Swing, Shoot and Dash in combination. Keyboard controls are A/D or arrow keys, J or Space for the saber, K for the revolver, L or left Shift to dash, P or Escape for pause. Tap Retry Trail for the same procedural seed.

Uses Three.js r180. The Wayfarer toolkit in src/wayfarer.js comes from https://github.com/bobuel/game-visuals-skill/tree/main/.agents/skills/game-visuals with a local adaptation to track the nested blade through the arm and torso transforms. The game builds its own rigs, props, terrain, sand texture, sky and combat simulation. Font and Three.js notices are in `web/`.

## Ember Pass visual revision

The live course is in src/pass.js. It replaces the original canyon with a mountain stronghold, procedural slopes, a layered treeline, and seeded moving roadside sections. src/cavalry.js builds the horse and retargets the Wayfarer champion for mounted combat. The rigid portions use packed roughness, metalness, and colors while the cloak and legs retain separate transforms. src/wayfarer.js includes local changes for mounted joints, reduced tessellation, and a cheaper alternative to the full depth and glow pass. Rendering complexity adapts to sustained frame intervals. The original combat simulation and run seeds are unchanged.

The browser checks used phone-sized viewports and the fixed trail 47192. Browser frame times under shared cloud rendering are unsuitable for estimating frame rates on real mobile hardware.

## Saber and finishing shots

src/slash.js evaluates a time-based blade sweep for the hand, arm and luminous trail. The slash and its follow-through use the original 640 ms attack cycle. Every defeat triggers a camera push that tracks the airborne rider. The camera widens for simultaneous falls and zooms less when a shot or charge threatens the player. Reduced-motion mode keeps the normal camera and shortens the trail. The visual recoil has no collision or damage.

## Riding stances and slow motion

Tap Sit, Stand or Hang above the steering pad, or press 1, 2 or 3. The selected stance changes the melee button. A tap during an attack queues the next stance until recovery. The seated sweep covers a wide area. Standing trades speed for a longer, stronger chop in a narrow lane and armor-piercing shots. Hanging automatically picks the closest side and locks it through a fast low slice. The pistol fires faster when hanging.

Every solo takedown slows the scene to 39% speed and follows the rider while the mount runs past. Chain hits extend one shared slowdown. The rider has separate legs, arms and a moving shadow. The mount and rider rejoin when recycled. Reduced motion uses a short fall at normal speed with a steady camera. The simulation checks in src/test-ride.mjs cover weapon timing, hit areas, armor, queued stances and the one-shot finisher event.

## Ten levels

The trail has 81 enemies. The first four levels introduce the animals, followed by a mammoth siege at Siege Crossing. Hawkwind Ridge brings paired archers, Horn Valley sends armored charges, Stampede Run sends three abreast, and the Iron Guard mixes formations. The Mammoth King closes level ten with an escort and 48 health. Each of nine route stops offers three unused upgrades from a pool of eleven. Retry Trail repeats the seed.

## Regular takedowns

Each visible rider falls on defeat. Seated swings throw riders sideways, standing chops flip them forward, and hanging slices send them cartwheeling. Shots snap them back, dashes launch them down the road and blasts toss them higher. Chops, dashes and blasts also disarm riders. The final blow adds a brighter saber flash. Run node src/test-falls.mjs after installing dependencies to check trajectories, landings and object reuse.

## Stealing mounts

When a different animal runs alongside after a mid-level takedown, tap Steal or press E within 2.25 seconds. A golden marker identifies the available animal. A jump takes 0.52 seconds and protects the rider. The player keeps all stances and perks. The special button changes with the mount. The boar rushes frequently, the bull sweeps a wide lane, the ostrich leaps, the armored rhino rams through a line and the mammoth stomps. Starting a new run restores the horse.

Starting a level on an ostrich adds a ravine. Trigger Leap during the gold cue for 300 points or let the bird cross automatically. Riding a rhino into a non-siege level brings three attackers in formation. The last defeat of a level closes any steal window.

The simulation checks in src/test-ride.mjs cover the offer window, jump protection, mount persistence, bonus timing and line charges. The mounted animation checks in src/test-falls.mjs include the new rhino.

## Routes, raids and multiplayer

Hold Lasso or R to tether the nearest rider within fifteen units. Steer while holding and release to throw. A tumbling rider can hit others or shatter scenery. Stalls, fences and treasure carts award points. Each perk comes with a route. King's Cut compresses enemy arrival times, Silk Market adds treasure carts, and Iron Hills adds armored opposition and doubles armored bounties. The final level has a moving mammoth gun platform with two archers and a triple cannon volley.

Multiplayer is a separate 720 m combat race for two to four players. Host a room, share the five-character code and start when everyone joins. All players use the same course, three stances and basic dash. Lasso pulls a rival back, and three points of damage briefly stun a rider. A broken barrier stays broken for everyone. Online races keep running if a rider opens the leave menu. Solo perks and mount stealing stay in the adventure.

The Worker serves embedded assets and handles /api/race. A single D1 row per race holds the authoritative state with conditional revision writes. Codes expire after 15 minutes. Expired rooms are deleted on the next room creation. Run node src/test-online.mjs under Node 24 for the SQLite integration test with four concurrent simulated clients. Run node src/test-ride.mjs and node src/test-falls.mjs for single-player checks.
