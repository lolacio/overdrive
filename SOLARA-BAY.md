# Solara Bay | Chapter 13 master plan

## Phase 1 · World foundation · 1.15.0

Play → Open Worlds → Solara Bay. The sixth free-drive world is open to all players. The existing chapters and saves are unchanged. There are 12 named starts. Pick one by number or tap near it on the atlas. Map supports travel and a direct bearing to the selected destination. Gold roads are expressways. Dashed paths are gravel.

The current build covers 12 × 12 km with 311.6 km of roads and trails across 106 connected paths. Each path is counted once, irrespective of lane count. The coastline, two island chains, river, wetlands and port channels leave roughly 26% water by terrain samples. This is more than the early 15% estimate. The shorelines leave room for boats, beaches and long bridge approaches. Revisit shore parcels during Phase 4.

Try S3 heading south from Palm Beach for the twin pylons of Sunbridge. Rockridge Heights starts at 289 m on the pass. Crown Tunnel crosses beneath the ridge. S2 rises over the orbital at both diamond junctions. Early roadside props, palm rows, overhead signs and traffic on four loops provide scale. Most building plots are open ground. No Chapter 12 missions or economy changes yet.

## Phase 2 · Architecture and street assets · 1.16.0

Three short streets in free drive preview the new assets. Select **1 Downtown** for the Civic Quarter tower corridor, **4 Neon District** for the Mirage shops and clubs or **3 Pearl Islands** for the villas. Drive straight from each travel point. Streets beyond these samples still use the Phase 1 scenery. Full district layouts, landmarks, interiors and missions come later.

- Six tower designs combine stepped or rounded glass walls, garden terraces, bronze fins and recessed lobbies. Four villa designs include slatted screens, water courts, cantilevers and garages. Eight commercial designs share an original lettering atlas and vary their heights, signs, awnings, lighting and finishes.
- Two new Solara palm crowns use folded fronds. Their distant images come from the same tree geometry. The streets add kerbs, paving, planting, benches, shelters, bollards and lamp posts. Signals are decorative. Parked cars use the same generated fleet as moving traffic.
- In src/solara-assets.js, bayLibrary shares each model and material across placements. Use place(kind, id, x, y, z, yaw) before the first update. Entrances face local +Z. Levels 0, 1 and 2 cover the distant shape, midrange features and close trim. The first use of a level builds its mesh. Keep the tower silhouette and primary glazing consistent at all distances.
- The frontages array in src/solara.js measures signed metres along the road from a zero-based travel point. The walk flag drives both pavement and tyre height. solaraStreets places objects along the arc and registers collision footprints. For Phase 3, extend the street plan with explicit road IDs, reserve landmarks and junctions first, and check adjoining lots for overlaps when populating perpendicular streets.

## Phase 3 · Downtown and Neon District · 1.17.0

Choose Day or Night on the Solara map before entering or during free drive. Lighting stays fixed until you change it. Travel to **1 Downtown** for the Solara arch, skybridges, garden courts and civic rotundas. Travel to **4 Neon District** for the Mirage sunset, observation wheel, hotels and concert halls. The two districts now have street frontages across the grid, traffic on seven additional circuits and new routes. Solara Bay has 116 connected paths totalling 324.5 km.

At either start turn right to head south. The first left takes you through the cyan-marked covered tunnel. The second left leads to the garage. Follow the gold arrows through the parking decks, hold a straight line up to the roof and jump onto the recovery street. The ramps face east. For the Civic Jump the turn is 125 m south of Downtown, for the Prism Jump 135 m south of Neon. Traffic can cross the landing route.

- src/solara-city.js builds the district landmarks, courts, parking structures and tunnel arcades. src/solara-assets.js reserves the landmark footprints before placing the surrounding lots. Large buildings use oriented collision boxes. Distant towers use simplified massing. Repeated models share instanced geometry across the street grid.
- Road IDs 106–109 are Civic Jump, Arbor Tunnel, Prism Jump and Pulse Tunnel. IDs 110–115 add connecting boulevards. Append future roads after 115. Both visible ramps and tyre heights use the profile on world.garages. The kick ends at 220 m. The minimap uses the same origins and tunnel coordinates.
- Focused checks covered connectivity, starts, the two jump profiles, simulated launches and landings, both tunnel runs and daytime and night rendering. The last storefront and finish adjustments followed the visual check. Long drives, tight collision gaps, traffic behaviour and M4 frame timing remain for the wider audit. No campaign events or save changes.

## Phase 4 · Palm Beach, Millionaire's Islands and Coastal Keys · 1.18.0

Solara Bay now has 122 connected paths totalling 339.2 km. The three coastal starts are open in free drive by day or night. Chapter 12 events, saves and the economy are unchanged.

- **2 Palm Beach** starts on Palm Promenade facing east. Keep going under Sunbridge, with resorts on the left and beach clubs, restaurants, pool decks, parasols and white sand on the right. Six access roads return to Ocean Drive. The promenade is 8.1 km end to end.
- **3 Millionaire's Islands** starts on Yacht Basin. The yachts and nine finger piers are on the left. Follow the quay back to Pearl Causeway. Look for three private drives off the causeway, two branching south and the easternmost one heading east. Cross the narrow bridges and circle the estate gardens.
- **11 Coastal Keys** starts on S3. Follow it east through two vaulted reef tunnels and three white steel arches. Look for the lighthouse by the southern end of Beacon Point on the last island. The turquoise dashes on the map mark the covered sections.

The new terrain uses lower sand banks, a dredged marina and three landscaped islands. The water shader reads a depth map made from the terrain and combines foam, moving wave normals, reflections from the game's environment probe and sun glints. The probe captures a single environment when entering free drive. Moving cars and boats do not have individual live mirror reflections. The yachts are scenery.

Road 116 is Palm Promenade, 117 is Yacht Basin, 118–120 are the private drives and 121 is Beacon Point. Keep the two grades at the crossing near (0, 3636) separate. Coastal traffic follows the existing road splines. The shared, instanced resort, estate, pool club, yacht, garden and bridge models live in src/solara-coast.js. The high-detail tiers use the same material library as Downtown.

Focused checks covered network connectivity, all 12 starts, the two Sunbridge heights, marina depth, private islands, tunnel entries and a few driver views in Chromium. Extended play, iPad frame timing and the full terrain and collision audit remain for Phase 8.

## Phase 5 · Laurel Park and the Arts Quarter · 1.19.0

Solara Bay has 139 connected paths totalling 348.1 km. Visit either new start from the Open Worlds map by day or night. This phase changes free drive only.

- **5 Arts Quarter** starts eastbound on Via Aurelia. Look left for the first car showroom, pass beneath the two gallery bridges and follow the boulevard to the bronze fountain. The museum courtyard opens on the left between the bridges. Two garden circles link the shopping street to the grid. Turn south toward Gallery Walk for the other retail blocks and Via Roma.
- **8 Laurel Park** faces south on Country Club Drive. The clubhouse and four tennis courts are on the left, with fairways on both sides of the drive. Turn left at the second Garden Terrace intersection, then right through Cypress Gate for the private loop. The other gated community is south of Villa Verde, west of Country Club Drive.
- Two sets of six golf holes share a grass mask and the map's curved fairway paths. The ponds use the existing water renderer. Tennis, golf and the four dealerships are scenery. The display cars use the generated Senka GT and Rei RS. The player garage, mission progression, credits and saves are unchanged.
- src/solara-suburbs.js contains the models and lot placement. The arch spans and gatehouses leave both lanes clear. Road IDs 122–127 are the garden circles and their approaches, 128–130 are Via Aurelia, 131–134 are the cross streets and Via Roma, and 135–138 are the two private loops and gates.
- Focused checks cover connected routes, all starts, the four approaches at each circle, both gated loops and dry tees and greens. Long drives, detailed collision checks and device frame timing remain for Phase 8.

## Phase 6 · International Airport and Port Solara · 1.20.0

Solara Bay has 166 connected routes totalling 377.2 km. Both districts are in free drive. Aircraft, cranes, cargo ships and parked jets are scenery. Chapter 12 events, cars, saves and the economy are unchanged.

- **7 International Airport** starts eastbound on Terminal Drive. The first right leads to the Baggage Tunnel on the left, followed by the three-level Skypark Jump. Follow its arrows straight through the roof launch. Continue east from the start for the main terminal or take the western taxiway north to Hangar Row. The road passes through three open hangars. The two 1.65 km runways have threshold markings, edge lights and five cross links. The private terminals are south of Skypark.
- **6 Port Solara** starts facing east on Container Weave. Follow the slalom out to Freight Road. Turn left and head north past Meridian for the Bonded Tunnel, or follow a connecting pier road east to Dockside and the four crane berths. South Yard connects the two freight roads below the slalom.
- Roads 139–153 serve the airport. Roads 154–165 serve the port. The mesh library in src/solara-freight.js shares geometry and materials across three detail levels. The Skypark garage uses the existing jump and tyre height profiles. The dock basins, apron levels, taxiways and collision paths are in src/solara.js. Flight and cargo operations are outside this phase.
- Focused validation covered route connectivity, runway elevations, garage decks, berths, model construction and road clearance. Visual checks, full-speed driving and device performance remain for player testing and Phase 8.

## Phase 7 · Northern outskirts and wilderness · 1.21.0

Solara Bay now has 186 connected routes totalling 407.7 km, including two unsigned gravel cuts. Roads 166–185 add 30.5 km. All twelve districts are available in free drive. Campaign events, vehicles, the economy and save data are unchanged.

- **12 Rockridge Heights** faces into Cloudline Drive. Follow the switchbacks to Eyrie Spur and turn south for the skyline. Valley Vista is on Falcon Bend east of the pass. Five cliff villas occupy terraces along those two routes. Take Falls Road south from Crown Tunnel's western approach for the larger lake, or follow Twin Springs north of the tunnel for the smaller one.
- **10 Country Estates** starts on Vintner Lane. Follow it south through the orchards and east to the wine lodges and trellises. Citrus Road and Orchard Row are gravel. Saddle Creek returns to S3.
- **9 Cypress Wetlands** starts beside Heron Trail. Look for the observation towers, reeds and floating lilies. Take Reed Channel for a narrow crossing of the lagoon, or Salt Hammock for a paved drive along its southern edge.
- For the stunt runs, head east off Rockridge Pass near (-4750, -2560) or east off Orchard Row near (-1330, -2790). Quarry Flight and Hayloft Run are omitted from both maps. Timber ramps have amber arrows and open landings.
- src/solara-wild.js defines the roads, scenery and placements. The map, water shader and vehicle recovery use the lake datums in world.lakeLevel. The summit fog eases with altitude. Forest visibility uses 320 m cells and partial instance uploads, with the same detailed tree models supplying the distant images.
- Focused checks covered road connectivity, all starts, new approach grades, terrain, lake boundaries, simulated takeoffs and landings, plus model construction and obstacle clearance. Visual inspection, high-speed district transitions and sustained device performance remain for Phase 8.

## Phase 8 · Lighting and map cleanup · 1.22.0

Try **1 Downtown** in daylight for the new glazing and street shadows, **4 Neon District** at night for the lamps and reflected light, and **12 Rockridge Heights** for the longer skyline view.

- Sun, moon, sky and water share a light direction. A static 2048 × 2048 RGBA field in src/solara-light.js supplies ground contact shading, extended shadows, lamplight and canopy cover. The close shadow map still resolves small details. Road highlights use the existing roughness texture.
- All 600 m terrain sectors now have matching perimeter samples. Pavement clearance uses the terrain triangles, with exemptions for the upper surface of Crown Tunnel and for flyovers. Adjusted camera depth precision, kerb faces, road markings and distant glazing to reduce shimmer.
- Longer detailed views of trees, vehicles and buildings use shared tree transforms, bounded close-tree buffers, partial buffer uploads and cached static instance lists. The skyline reaches 9.1 km. No change to output resolution or shadow texture resolution.
- Infill adds 178 villas, 75 hotels, 56 shops, 13 towers and 5,196 trees across the transitions between districts. Tree clearance accounts for overhead roads and the tunnel roof. Local traffic now brakes for obstacles and predicts crossing arrivals.
- Checked 186 routes, 12 starts, road centres and edges, flyovers, tunnels and stunt runs. A straight eastbound physics run on S2 crossed four districts without contact. A separate scenery-only run reached 333 km/h using a raised speed cap in the test harness. A ten-minute traffic simulation covered 690 cars. Inspected day and night WebGL renders during development. Sustained device frame rates, memory usage and remaining visual issues still need on-device playtesting.

## Driving update · 1.23.0

Try a glancing rock hit in **Rockridge Heights** or a jump from **Civic Jump**. The open terrain driving model covers Solara Bay, Red Canyon, Emerald Hills, Black Ice, Paradise Island and events that use those maps. Legacy highway and circuit physics are separate.

- Three contact discs approximate the chassis. Impacts use relative speed, angle and car mass. Traffic and rivals briefly move and rotate off their lines, then settle back onto their routes.
- Four ground samples drive suspension travel. Low rocks can launch the car. Offset impacts can start a barrel roll, severe drops can bounce, and trail vehicles have more suspension travel and softer landings. Overturned cars recover after 2.3 seconds. Missions recover at the last gate.
- Crash fragments and dust share the existing particle pool. The camera stays level during rolls and returns to the selected view after landing. No new physics library or persistent damage.
- Run `node tests/impact.cjs` for controlled impacts, falls, clearance and recovery. Device frame rates and the feel of camera feedback still need playtesting.

### Hill contact fix · 1.23.1

Grounded cars follow the wheel contact plane immediately. The chase camera smooths independently, and only tumbling or overturned cars use the crash pivot. Mission rivals and nearby moving traffic use their own wheelbases to follow hills. The impact test now checks both axles of the Kora S1, Ion X and Titan TT entering an 18% climb.

## Vehicle handling · 1.24.0

All 38 released cars and 17 archived cars have individual settings in `src/handling.js`. Archived models stay hidden. Vehicle IDs, ownership, upgrades, difficulty and rewards are unchanged. The roster currently has no motorcycles or dedicated luxury SUVs.

- Steering response uses mass, wheelbase and suspension. Axle load, drive layout, torque and grip affect wheelspin, turn-in and braking. High-speed downforce builds with speed. The garage shows tuned lateral grip.
- Compare the Kora S1, Brix R, Rook V8 and Kite 86 on the same paved turn. Accelerate through the bend, then try tapping the handbrake. The Kora tends to run wide under power, the Brix recovers quickly, the Rook spins its rear tyres, and the Kite holds a slide. Countersteer to straighten.
- Compare the Pika R2, Safar and Titan TT on a rough trail. Suspension travel and stiffness affect rough-road handling, compression and landings. Taller vehicles lean more and roll more readily on offset rock impacts.
- Street, circuit, highway and terrain modes share tyre response. Terrain mission pace estimates include the new launch and aero characteristics. Run `node tests/handling.cjs` and `node tests/impact.cjs` for focused regression checks. Touch feel and sustained frame rates still need device testing.

## Phase 9 · Solara collection · 1.25.0

Garage → Solara lists all 15 cars. Test drive starts a stock loan in Solara Bay. Returning to the garage keeps the selected preview and leaves ownership, equipped car, upgrades and credits alone. Preview cars are excluded from normal purchase, free claims and campaign grids. Price is null for every entry, including the six previously archived IDs. Keep it unset until the owner requests pricing.

- Six rebuilds retain their original dimensions and IDs. Aster V16, Nova XR, Helix P1, Dardo 12, Fiero LM and Orsa V have new bodywork, wheels and interiors.
- IDs 55–63 are Voltis R, Sovereign One, Falk GTR, Venara Spider, Regent Phantom, Kern M8, Imperial GT, Toro RS and Titan G63. The last two use off-road handling. The Aster, Nova, Voltis and Orsa raise their rear wings under braking or at speed.
- The garage and player models have detailed cabins, driven wheels, lamps, body-colour shading and individual finishes. Lightweight opponents use the same silhouettes. Rebuild with `python -B tools/solara.py` (numpy and Pillow), then `node build.mjs`. Source profiles live in `src/solara-cars.json`, `tools/solara.py` and `src/handling.js`. The shared exporter is in `tools/trucks.py`. Asset paths are in `src/solara-models.json`.
- Run `node tests/roster.cjs`, `node tests/handling.cjs` and `node tests/career.cjs`. The garage and player share the full-detail model, loaded on demand. The offline download includes both versions.

## Campaign merge · 1.26.0

The main campaign now has 12 chapters and 180 missions. Last Horizon on Paradise Island is Chapter 12, so missions in Solara Bay would start at Chapter 13.

- Orsa V, Dardo 12, Fiero LM, Aster V16, Nova XR and Helix P1 are for sale at owner-approved prices with their Solara bodies. They carry bay:true. IDs 55-63 remain unpriced test drives with preview:true.
- Late off-road cars hold IDs 64-66. Give the next new car ID 67 or higher.

## District register

| Travel ID | District | District features | Phase |
|---|---|---|---|
| 1 | Downtown | Twin towers, civic rotundas, Civic Jump and Arbor Tunnel | 3 · built |
| 2 | Palm Beach | Resorts, Palm Promenade, clubs and beaches | 4 · built |
| 3 | Millionaire's Islands | Yacht Basin, Pearl Causeway and private estates | 4 · built |
| 4 | Neon District | Mirage arch, observation wheel, retail, Prism Jump and Pulse Tunnel | 3 · built |
| 5 | Arts Quarter | Via Aurelia, museum courts, boutiques and showrooms | 5 · built |
| 6 | Port Solara | Container Weave, Bonded Tunnel, cargo ships and cranes | 6 · built |
| 7 | International Airport | Runways, terminal, private jets, open hangars and Skypark Jump | 6 · built |
| 8 | Laurel Park | Gated estates, country club, golf and tennis | 5 · built |
| 9 | Cypress Wetlands | Observation towers, marsh trails and low bridges | 7 · built |
| 10 | Country Estates | Wine lodges, vineyards, farm roads and orchards | 7 · built |
| 11 | Coastal Keys | Reef tunnels, ocean bridges and Beacon Point | 4 · built |
| 12 | Rockridge Heights | Cliff villas, lookouts, lakes, falls and switchbacks | 7 · built |

## Implementation notes

- Coordinates in src/solara.js are metres east and south of the civic plaza. The origin is the centre of the map. World bounds are ±6,000 m. Road IDs are zero-based. Keep IDs 0–185 stable by appending paths. S1 Orbital, S2 Meridian and S3 Sunbridge are 0–2, ramps 3–10, Crown Tunnel 11 and Rockridge Pass 12.
- Use world.ground for land, world.sample(x,z,referenceHeight) for vehicle decks and world.locate(x,z,referenceHeight,margin) for road clearance. Leave shoulders and junctions clear. District numbers in the UI start at 1, district() and stops start at 0.
- src/solara-scene.js streams high-detail terrain and infrastructure in 600 m sectors over resident lower-resolution geometry. Reuse shared materials, instance repeated assets, provide distant silhouettes and dispose sector geometry on eviction. src/solara-map.js draws the atlas and minimap from the same world. Traffic uses the generated vehicle fleet in src/graphics.js.
- Build with node build.mjs and run node tests/solara.cjs for connectivity, spawn, tunnel and deck checks. Ship the content-hashed script, index.html and sw.js together. Keep checks focused between phases. The owner tests on an M4 iPad. Sustained 60 FPS is a target and has not been measured here.

## Solara Bay career · 1.27.0

Beat Kane in Last Horizon to enter Chapter 13. The 70 events use save IDs 180–249. The first 180 results, upgrades and selected difficulties stay intact. A save that earned the original 180-win Helix P1 claim keeps that claim. New players can buy it or claim it after all 250 wins.

- Swipe the stage strip to browse 14 sets of five. Every four wins open another set. At 55 wins the 26.3 km night duel against Vega opens. All 70 wins award an Aster V16 or half its price if already owned. The nine unpriced cars are stock mission loans and garage test drives only.
- The chapter has 18 formats, 27 night events and about 560 km including laps. Per-event difficulty and 75% replay credit still apply. Normal base payouts run from 225,000 to 325,000 CR with 1,500,000 CR for the finale.
- The three garage jumps and both hidden ramps have their own events. In Skypark Launch, ease off on the upper floor and land between the green lines. In triathlons, build speed, straighten after a scoring drift and stop at the amber arch. Slipstream duels require time behind the leader before the win counts.
- The route list, objectives and thresholds are in `src/solara-missions.js`. Road legs reference control marks from `solaraWorld(true)`. Only the route layout is needed to show a course in the menu. Play uses the free-drive geometry, a route line on both maps and two checkpoint arches. Stunt events retain city traffic away from the ramps.
- Run `node build.mjs`, `node tests/career.cjs` and `node tests/roster.cjs`. The automated checks cover route construction, starts, progress, scoring conditions, simulated garage jumps and vehicle availability. Touch controls, timing and sustained performance still need playtesting on the M4 iPad.

## Open-world races · 1.28.0

Free roam has 48 races outside the career. They open with Chapter 13 and live in `src/race-list.js`. Players use their own car, so speed targets are lower than in the missions. Fern Gully passes below a mountain lake. `flooded()` now tests the basin itself, so the trail no longer returns the car as if it had fallen in the water. That also blocked Between Two Falls.

## Remaining work

Tune the economy and event balance after playtesting. Keep the luxury character throughout. No pedestrians, story or free-roam police. Dynamic weather, dynamic time and destructible objects are deferred. Update this document and publish to GitHub after each completed phase.
