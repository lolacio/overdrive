# Overdrive handoff for Claude

The player wants the most realistic graphics practical on an M4 iPad in Safari, with 60 FPS as a target. Their reference problem was Emerald Hills with blocky oncoming cars, cone trees and scenery appearing only a few metres away. Keep the detailed player car, existing map layouts, terrain, exploration, night races and offline play. No pedestrians. Prioritize repeated assets and distant backgrounds. The game is hosted at https://lolacio.github.io/overdrive/ from main.

## Start here

1. Select Settings → Graphics → Ultra before entering Open Worlds. Recheck Emerald Hills at speed from town into the hills. Watch the treeline, oncoming traffic, shoulders, shadows and building transitions. Verify town lighting at night, ice and snow in Black Ice, water and palms on Paradise Island, and streets in Red Canyon. Test repeated map changes and offline starts.
2. Measure sustained frame times and memory on a real M4 iPad. This machine has only software WebGL for browser tests. Check thermal throttling and WebGL context loss after several minutes. Capture matched views before further changes. Avoid lowering player-car quality. Profile shadow passes, foliage overdraw and terrain sampling first.
3. The next visual priorities are softer building and road transitions, richer shopfronts, better contact shading and more natural vegetation variation. Buildings still switch discretely between two meshes, terrain changes resolution at 785 m, and the reflection probe is captured once at entry. The original West Coast and campaign renderer remains separate. No career or economy changes in this release.

## Code and assets

- Edit src/ and build.mjs. Keep game-1c78724f6bc013.js as the immutable compiled input. Run node build.mjs from the repo root with Node 20+. Commit the new hashed game script, index.html, sw.js and changed sources and assets together. Keep older tracked releases. Serve locally with python -m http.server 4317 --bind 127.0.0.1.
- src/graphics.js handles preset distances, scanned materials and instanced traffic. Reuse tools/starters.py and the cached grid variants of starter IDs 36, 37, 38 and 42. Preserve the generator's material and wheel node names. No new car downloads are required. src/materials.json lists the CC0 scans in materials/ and NOTICE.txt credits them. The build hashes the scans and adds them to the service worker.
- src/forest.js builds four tree templates, renders their distant silhouettes to a shared atlas and blends levels of detail. It also recycles meadow patches. src/frontier-scene.js handles mountains, water, towns and placement. src/canyon-scene.js handles shared ground, shadows, render and disposal. src/junction-scene.js registers parked cars and runs the fleet. Keep texture, render target and instance cleanup on world exit.
- Run node tests/frontier.cjs, node tests/canyon.cjs, node tests/roster.cjs, node tests/career.cjs and node tests/performance.cjs. Run python tests/frontier.py, python tests/canyon.py and python tests/browser.py with Chromium and Playwright. Check console shader errors on all four expansion maps. The Node tests alone cannot validate shaders or tablet FPS.
