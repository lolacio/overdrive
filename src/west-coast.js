// Career. Chapters 1 to 4 are the West Coast, then the Frontier. The engine supplies df (street routes), Ls (tracks) and Go (car stats).
// Saves store the index. Level 0 was Easy, removed in 1.29.0, so it stays empty
// and everyone who had chosen it moves to Normal.
const difficulties = [null, 'Normal', 'Hard', 'Extreme'];
const chapterSize = 15;
const Nr = [
  // Chapter, rival, sweep car, regular prize range, final prize, theme
  ['Breakwater',    'Mara',  10, 1000, 2000,  5000, '#45e4ce'],
  ['Iron District', 'Knox',  42, 2000, 3500, 10000, '#ff955a'],
  ['High Country',  'Yuna',  40, 3500, 6000, 20000, '#bbdf70'],
  ['After Hours',   'Silas', 44, 6000, 9000, 35000, '#c695ff'],
  ['Red Canyon',    'Dez',   46, 8000, 14145, 55000, '#ffb04f'],
  // The boss drives the Titan TT. The sweep car differs, so it comes last.
  ['Badlands',      'Cole',  54, 12000, 21214, 82500, '#ff8a66', 51],
  ['Emerald Hills', 'Isla',  21, 21500, 28500, 125000, '#58d68d', 14],
  ['Crown Ridge',   'Rhys',  17, 30000, 45000, 185000, '#7fb4ff', 3],
  ['Black Ice',     'Astrid', 23, 46000, 66000, 281000, '#8fe3ff', 22],
  ['Whiteout',      'Viktor', 25, 70000, 98000, 419000, '#c3ccff', 4],
  ['Paradise Island','Marisol',28, 105000, 146500, 629500, '#ffc24d', 26],
  ['Last Horizon',  'Kane',  33, 158000, 220000, 944000, '#ff6f91', 5],
  ['Solara Bay',    'Vega',  35, 225000, 325000, 1500000, '#4fffe0', 32]
];
const yh = {
  sprint:'Street sprint', rush:'Checkpoint rush', chase:'Pursuit',
  circuit:'Circuit', knockout:'Eliminator', traffic:'Close passes',
  distance:'Survival', duel:'Boss duel', drift:'Drift trial',
  delivery:'Clean delivery', trial:'Time trial', loop:'Street circuit',
  terrain:'Cross-country race', stunt:'Big air', radar:'Speed traps', redline:'Flat out', valet:'Precision stops',
  chain:'Drift chain', draft:'Slipstream duel', relay:'Triathlon', close:'Near misses', penalty:'Penalty run'
};
function street(name,format,path,loan,goal) {
  const stops=path.split(' ');
  return {name,format,street:df({name,stops}),loan,goal};
}
function track(name,zone,laps,reverse=false,loan,format='circuit') {
  return {name,format,zone,laps,reverse,loan};
}
function highway(name,zone,meters,passes,impacts,loan) {
  return {name,zone,meters,passes,impacts,loan,format:passes?'traffic':'distance'};
}
// Frontier missions run on open-world terrain. rec is [car, reason].
function canyon(name,format,route,rec,options={}) {
  const course=canyonCourse(route,options.laps,options.spacing,options.region);
  // A fully sealed course is a road race. Cars keep their road tires for it.
  return {name,format,canyon:true,course,road:course.sealed>.98,length:course.length,rec,...options};
}
const regional=index=>(name,format,route,rec,options={})=>canyon(name,format,route,rec,{region:frontierRegions[index],...options});
const emerald=regional(0),polar=regional(1),island=regional(2);
function loopRace(name,path,loan) {
  const start=path.split(' ')[0];
  return street(name,'loop',path+' '+path+' '+start,loan);
}
const Ds = [
  [
    track('Harbor Lights',0,1),
    street('Shore Leave','sprint','cliff sea pier isle hwy south 24'),
    highway('Thread the Needle',0,2150,4,2),
    street('Salt Air','trial','sea cove parks school green villa cliff'),
    street('First Slide','drift','oaks villa cliff sea cove parks school sub',null,45),
    street('Rush Delivery','rush','villa green school parks arc south hwy wharf port',1),
    street('Marina Express','delivery','port wharf hwy isle pier sea school',9),
    loopRace('Promenade','sea cove parks school'),
    street('Catch the Tide','chase','oaks sub west parks cove hwy isle pier'),
    track('Breakers',0,2,true,11),
    highway('Coast Guard',0,3350,0,1),
    street('Low Tide','drift','24 south arc parks cove hwy isle pier sea cliff villa',8,95),
    street('Bay to Bay','sprint','villa green school sea pier isle hwy wharf port silos'),
    track('Coastal Cup',0,3,false,undefined,'knockout'),
    street('Mara’s Mile','duel','pier sea school parks arc 04 44 tower market works')
  ],[
    street('Container Run','sprint','silos port pierRd shed yards runway factory supply east'),
    street('Dock Receipt','delivery','supply factory works pierRd port wharf plant',38),
    street('Freight Line','trial','port silos freight depot works factory runway'),
    loopRace('Shipyard','port pierRd shed plant wharf'),
    street('Forklift Alley','drift','44 tower plant shed yards runway works pierRd port',null,100),
    street('Shift Change','rush','town plaza supply east depot freight pierRd works runway market 42'),
    highway('Heat Shield',1,3200,0,1),
    street('Runway Intercept','chase','freight depot works factory runway yards tower market arena'),
    street('Heavy Cargo','delivery','silos freight pierRd works supply east depot',42),
    street('Loading Zone','sprint','market runway works pierRd freight silos port wharf hwy'),
    highway('Split Lanes',1,3650,7,2,41),
    street('Burn Rubber','drift','east supply factory works depot freight pierRd shed plant tower',37,165),
    loopRace('Overtime','works depot freight pierRd',13),
    street('Last Shipment','rush','hwy wharf port silos freight depot east supply factory runway yards tower plant'),
    street('Knox Unleashed','duel','silos port wharf plant tower yards runway market arena factory works depot freight silos')
  ],[
    street('Gravel Line','sprint','chapel lodge orchard vale forest mill falls summit'),
    highway('Pine Gap',2,3150,7,2,11),
    track('Thin Air',2,2),
    street('Alpine Post','delivery','town museum steps terrace orchard vale forest mill',39),
    street('Hairpin School','drift','look ridge summit falls mill forest vale hill',null,160),
    street('Switchback','chase','town hill peak forest old chapel court library'),
    street('Cold Front','rush','quarry look ridge hill vale orchard terrace steps museum opera 20'),
    track('Downhill Club',2,1,true,40),
    street('Ridgeline','trial','wgate mill falls summit ridge look quarry east'),
    street('Timber Run','sprint','mill forest vale hill look supply plaza town museum'),
    highway('Tree Line',2,4100,0,1),
    street('Snow Line','drift','wgate mill falls summit ridge look hill vale orchard lodge chapel',36,260),
    loopRace('Valley Circuit','hill vale forest peak'),
    track('High Stakes',2,3,true,undefined,'knockout'),
    street('Summit Rival','duel','wgate mill falls summit ridge look supply east depot')
  ],[
    street('Night Market','rush','04 01 31 33 13 10 40 bank opera museum town'),
    street('Midnight Courier','delivery','old chapel court library square 00 03 43 40 arena',43),
    street('Blackout','sprint','44 41 11 14 04 arc parks lane garage sub estate old'),
    highway('Rain Check',3,3650,9,1),
    street('Head Start','chase','port wharf hwy south 24 20 opera bank town plaza arena 40 42'),
    track('Underpass',3,2),
    street('Grid Slide','drift','04 00 40 44 14 11 31 33 03 02 west parks',null,130),
    street('City Limit','trial','sub west 02 00 square opera bank 40 44 slip plant tower market'),
    loopRace('Financial District','town bank opera museum',44),
    street('Closing Time','chase','old estate sub west 02 42 market arena plaza town library'),
    track('Last Train',3,3,true,11,'knockout'),
    street('Afterglow','drift','plaza arena 40 41 01 04 44 42 12 10 30 33 03',40,190),
    street('Green Wave','rush','00 04 arc south slip 44 40 arena plaza town museum library square 00'),
    track('Night Shift',3,3,true),
    track('Silas at Midnight',3,2,false,undefined,'duel')
  ],[
    canyon('First Gravel','sprint','0:1-3 1:0-5',[45,'Forgiving on your first loose corners'],{loan:45}),
    canyon('Water Run','delivery','2:0-2 6:1-3 1:4-3 4:0-3',[46,'Steady over long, rough gravel'],{loan:46}),
    canyon('Wash Circuit','circuit','1:6-8 7:0-4',[45,'Quick to turn in on a tight lap'],{laps:2}),
    canyon('Loose Surface','drift','4:4-0 1:3-6',[47,'Holds long slides and is easy to catch'],{loan:47,goal:600}),
    canyon('The Narrows','trial','0:5-9 3:0-4',[48,'Fast on asphalt and on gravel']),
    canyon('Dune Crossing','terrain',[[576,489],[735,540],[860,470],[985,560],[900,690],[985,820],[1100,800],[1195,916]],[48,'Keeps its power in soft sand']),
    canyon('Copper Night','sprint','0:15-19 4:7-3',[48,'Strong brakes for the mine descent'],{night:true}),
    canyon('Outlaw Road','chase','0:28-24 5:5-0 1:6-4',[48,'Quick enough to close the gap'],{loan:48}),
    canyon('Eagle Climb','trial','1:3-5 6:3-5 4:4-3 3:4-0 0:9-14',[49,'The most power for a long climb']),
    canyon('Mine Loop','circuit','4:3-7 0:19-18 3:6-4',[48,'All-wheel drive out of the switchbacks'],{laps:2}),
    canyon('Rock Garden','terrain',[[-754,-1125],[-815,-1010],[-790,-870],[-775,-750],[-745,-640],[-640,-585],[-500,-578],[-380,-548],[-260,-515]],[48,'Climbs rock without losing speed'],{}),
    canyon('Long Slide','drift','5:5-0 7:4-0 0:27-25',[47,'Made for big, smooth slides'],{goal:1000,night:true}),
    canyon('Dune Flight','stunt',[[1195,916],[1060,860],[945,730],[800,690],[690,590],[576,489]],[49,'Speed off the crests means longer jumps'],{goal:70}),
    canyon('Canyon Rally','sprint','2:0-4 7:2-4 5:0-5 0:24-19',[46,'Stable for five kilometres of mixed roads']),
    canyon('Dez’s Last Word','duel','0:1-3 1:0-3 4:0-7 0:19-22',[49,'Dez is quick. Bring the fastest car you have'])
  ],[
    canyon('Blacktop','sprint','0:30>5',[2,'Easy to hold at speed on asphalt'],{loan:2}),
    canyon('Sand School','terrain',[[590,505],[650,610],[760,680],[855,590],[960,630],[1020,760],[930,860],[820,900],[750,1010],[830,1110],[950,1130],[1070,1080],[1150,970]],[51,'Light enough to float over soft sand'],{loan:51}),
    canyon('Rock Ladder','trial',[[-660,70],[-735,-20],[-770,-130],[-837,-224],[-890,-330],[-870,-450],[-960,-500],[-1010,-660],[-950,-750],[-935,-850],[-920,-940],[-960,-1015]],[50,'Climbs almost anything'],{loan:50}),
    canyon('Main Street','circuit',{street:[[-90,1038],[-198,1038],[-220,1016],[-220,974],[-198,952],[-66,952],[-44,930],[-44,888],[-22,866],[110,866],[132,888],[132,1016],[110,1038],[0,1038]]},[12,'Quick out of tight street corners'],{laps:3}),
    canyon('Heavy Load','delivery',[[300,-960],[230,-850],[120,-760],[25,-650],[-5,-540],[-5,-430],[-40,-310],[40,-210],[30,-90],[120,10],[110,130]],[52,'Tough, steady and hard to upset'],{loan:52}),
    canyon('Rear View','chase','0:6-19',[18,'Enough top speed to run Cole down'],{loan:18}),
    canyon('Crest Hopper','stunt',[[1180,1010],[1090,1060],[980,1000],[900,920],[800,960],[700,880],[655,775],[575,685],[540,600]],[51,'Jumps early and lands softly'],{goal:240,loan:51}),
    canyon('Broken Ridge','terrain',[[-1010,-1010],[-900,-930],[-960,-830],[-890,-700],[-800,-640],[-830,-500],[-900,-420],[-820,-310],[-740,-210],[-800,-110],[-720,0],[-640,60]],[50,'Keeps its grip on broken rock']),
    canyon('Full Throttle','trial','0:29-15',[18,'The highest top speed of the new cars']),
    canyon('Sand Painter','drift',[[860,560],[960,680],[900,790],[1010,860],[1080,960],[960,1030],[850,960],[740,1010],[660,900],[720,790],[640,690]],[51,'Swings wide on sand and is easy to catch'],{goal:1200}),
    canyon('Headlights','sprint','0:24-13',[12,'Calm and quick through dark bends'],{night:true}),
    canyon('Dune Kings','terrain',[[620,700],[730,640],[850,700],[985,775],[1095,870],[1015,1000],[870,1020],[760,930],[640,860]],[54,'Flat out over every dune'],{laps:2}),
    canyon('Coast to Crown','terrain',[[1100,640],[960,570],[850,520],[700,400],[590,375],[470,250],[330,160],[180,60],[85,-60],[55,-210],[-30,-310],[-190,-420],[-330,-560],[-380,-640]],[53,'Steady on every surface'],{loan:53}),
    canyon('Long Haul','sprint','0:9>19',[18,'Seven kilometres of open highway']),
    canyon('Cole’s Crown','duel',[[645,650],[730,590],[825,665],[925,832],[1050,900],[1120,1010],[1010,1060],[880,1090],[760,1150],[620,1080],[520,990],[510,885],[595,790]],[54,'Match his truck. Any quick 4×4 will do'],{laps:2})
  ],[
    emerald('Lake Road','sprint','1:0-4',[14,'Turns in fast on narrow roads'],{loan:14}),
    emerald('Logging Track','sprint','6:0-5',[45,'Easy to place between the trees'],{loan:45}),
    emerald('Kingsbridge Streets','circuit',{blocks:[[-900,1240],[-1020,1240],[-1020,1140],[-1140,1140],[-1140,1540],[-540,1540],[-540,1340],[-420,1340],[-420,1240],[-660,1240]]},[15,'Strong brakes for tight street corners'],{laps:2}),
    emerald('Pinewood Slide','drift','11:0-5',[47,'Holds long slides down the trail'],{loan:47,goal:1400}),
    emerald('Hairpin Club','trial','0:22-16',[14,'The sharpest car in a hairpin']),
    emerald('Village Post','delivery','8:4-0',[46,'Calm and steady over farm tracks'],{loan:46}),
    emerald('Windmill Drop','sprint','0:12-13 9:0-3',[48,'All-wheel grip for a steep trail']),
    emerald('Woodland Dash','terrain',[[-1990,-600],[-1958,-565],[-1945,-515],[-1912,-492],[-1825,-505],[-1725,-555],[-1655,-630],[-1628,-690],[-1570,-735],[-1465,-760],[-1370,-700],[-1310,-680],[-1205,-640],[-1105,-590],[-1060,-525],[-1025,-430],[-1050,-320],[-1050,-210],[-1075,-135],[-1050,-60]],[48,'Quick and narrow enough for the forest']),
    emerald('Reservoir Run','chase','2:5-0',[16,'Grips early and pulls hard out of bends'],{loan:16}),
    emerald('Clocktower Night','sprint','3:5-0',[15,'Lights up a fast, dark road'],{night:true}),
    emerald('Valley Slide','drift','5:0-4',[14,'A drift coupe on smooth asphalt'],{loan:14,goal:1200}),
    emerald('Highland Drop','stunt',[[-250,-1600],[-220,-1490],[-125,-1430],[-35,-1415],[-75,-1310],[-5,-1220],[35,-1140],[40,-1045],[20,-975],[-60,-895],[-90,-795],[-195,-760],[-245,-660],[-325,-620]],[54,'Made to land big jumps'],{loan:54,goal:180}),
    emerald('Forest Loop','circuit','6:0-1 7:4-3 2:3-4 11:2-0 0:22-23',[49,'Explosive out of slow trail corners'],{laps:2}),
    emerald('Long Valley','sprint','12:4-0 1:3-5 9:3-0',[48,'Fast on every surface in this valley']),
    emerald('Isla’s Pass','duel','0:23-13',[21,'Her own car is the one to beat'])
  ],[
    emerald('Ridge Run','sprint','0:12-20',[3,'Big V8 pull up the ridge'],{loan:3}),
    emerald('Pit Straight','circuit','4:0-11',[21,'Balanced through fast bends'],{laps:2}),
    emerald('Turbine Climb','trial','5:4-0 0:12-13',[19,'Pulls hardest uphill'],{loan:19}),
    emerald('Vineyard Circuit','circuit','3:0-1 8:2-4 0:7-6',[48,'Equal pace on farm track and asphalt'],{laps:2}),
    emerald('Head Wind','chase','0:10-4',[17,'Top speed for the long coast road'],{loan:17}),
    emerald('Lantern Road','sprint','1:7-0',[16,'Safe grip on a dark road'],{night:true}),
    emerald('Highland Slide','drift','0:20-13',[3,'Rear tires that let go on demand'],{loan:3,goal:1600}),
    emerald('Glass Cargo','delivery','1:4-7 0:10-9',[21,'Smooth brakes and no surprises'],{loan:21}),
    emerald('Ridge Leap','stunt',[[900,-1550],[1020,-1505],[1120,-1460],[1210,-1390],[1290,-1330],[1250,-1235],[1260,-1175],[1285,-1135],[1240,-1035],[1155,-995],[1050,-950],[965,-1010],[880,-1045],[770,-1035],[705,-1005],[635,-985],[580,-885],[530,-785]],[54,'Flat out from crest to crest'],{goal:300}),
    emerald('Kingsbridge Grand Prix','circuit',{blocks:[[-780,1140],[-1140,1140],[-1140,1340],[-900,1340],[-900,1540],[-420,1540],[-420,1240],[-540,1240],[-540,1140],[-660,1140]]},[21,'Precise between the buildings'],{laps:3}),
    emerald('Timberline','terrain',[[-1900,-2100],[-1865,-2035],[-1845,-2015],[-1830,-1980],[-1845,-1960],[-1825,-1885],[-1825,-1835],[-1780,-1750],[-1750,-1720],[-1705,-1695],[-1665,-1650],[-1595,-1600],[-1585,-1490],[-1525,-1400],[-1460,-1310],[-1440,-1200],[-1405,-1145],[-1330,-1110],[-1330,-995],[-1300,-1005],[-1200,-1000]],[53,'Steady on rock, roots and grass'],{loan:53}),
    emerald('Crown to Coast','trial','0:12-6',[17,'The fastest car in the hills']),
    emerald('Silver Lake Lap','sprint','2:3-1 1:2-5 9:3-1 5:1-4',[49,'Quick wherever the road turns to dirt']),
    emerald('Coast to Castle','sprint','0:26>10',[17,'Five and a half kilometres, mostly flat out'],{night:true}),
    emerald('Rhys Takes the Crown','duel','0:20-11 4:7-11',[17,'Only the Kumo keeps up on the straights'])
  ],[
    polar('Harbor Frost','sprint','0:1-7',[22,'All-wheel grip on a cold coast road'],{loan:22}),
    polar('Frozen Lake Ring','circuit','6:0-8',[64,'Studded tires bite where others slide'],{laps:3,loan:64,ice:true}),
    polar('White Forest','sprint','7:0-4',[48,'Sure-footed on packed snow']),
    polar('Black Ice Slide','drift','6:0-8',[47,'One long slide after another'],{laps:2,loan:47,ice:true,goal:2000}),
    polar('Northport Nights','sprint','4:0-4',[22,'Bright lamps and all-wheel drive'],{night:true}),
    polar('Medical Run','delivery','10:0-3',[53,'Heavy, calm and hard to upset'],{loan:53}),
    polar('Resort Climb','trial','1:4-8',[20,'Supercharged pull up the mountain'],{loan:20}),
    polar('Glass Lake','terrain',[[-1150,110],[-1265,110],[-1380,110],[-1490,110],[-1590,155],[-1640,255],[-1670,350],[-1700,465],[-1645,565],[-1545,610],[-1460,685],[-1360,740],[-1245,740],[-1130,740],[-1020,730],[-920,680],[-825,620],[-730,568],[-680,495],[-690,385],[-700,300]],[64,'Nothing else turns this well on bare ice'],{ice:true}),
    polar('Snowplow Chase','chase','5:0-5',[23,'Long legs for a long coast road'],{loan:23}),
    polar('Aurora Run','sprint','0:22-27',[23,'Smooth and fast under the northern lights'],{night:true}),
    polar('Fjord Slide','drift','3:0-5',[20,'Rear-wheel drive and too much power'],{loan:20,goal:1500}),
    polar('Snowdrift Leap','stunt',[[740,-1510],[630,-1500],[520,-1490],[430,-1510],[365,-1495],[350,-1483],[325,-1475],[315,-1467],[205,-1425],[155,-1475],[186,-1500],[265,-1405],[275,-1310],[300,-1270],[302,-1190],[270,-1055],[185,-980],[160,-870],[185,-790],[205,-758],[255,-725],[232,-685],[122,-682],[70,-680]],[54,'Made to land big jumps'],{loan:54,goal:120}),
    polar('Frosthaven Streets','circuit',{blocks:[[460,1400],[280,1400],[280,1500],[160,1500],[160,1800],[760,1800],[760,1600],[880,1600],[880,1500],[640,1500],[640,1400]]},[22,'Grips early out of tight corners'],{laps:2}),
    polar('Long White','sprint','8:0-5',[64,'Quick from the summit to the lake']),
    polar('Astrid on the Summit','duel','0:7-14',[23,'Her own car, with the roof up'])
  ],[
    polar('Summit Drop','trial','0:15-21',[4,'Huge brakes for a huge drop'],{loan:4}),
    polar('Resort to Harbor','sprint','1:8-0',[24,'Stable when the road falls away'],{loan:24}),
    polar('Glacier Descent','trial','0:14-7',[4,'Brakes late and turns flat']),
    polar('Avalanche','sprint','11:3-0',[65,'Rolls straight over deep snow'],{loan:65}),
    polar('Runaway','chase','0:20-26',[34,'Built for long night runs'],{loan:34}),
    polar('Cableway Circuit','circuit','9:0-4 4:0-2 1:4-6',[64,'Quick on snow and asphalt'],{laps:2}),
    polar('Night Patrol','chase','2:0-4',[25,'All-wheel drive out of every bend'],{loan:25,night:true}),
    polar('Icefall Slide','drift','0:18-12',[34,'Steps out early and holds the angle'],{loan:34,goal:2000}),
    polar('Ice Wall','terrain',[[-1760,-740],[-1655,-820],[-1541,-810],[-1405,-925],[-1325,-912],[-1310,-843],[-1387,-747],[-1385,-660],[-1430,-530],[-1420,-420],[-1455,-335],[-1420,-215],[-1385,-126],[-1445,-20],[-1500,80],[-1445,180],[-1330,180],[-1225,145],[-1150,110]],[65,'Climbs and descends anything']),
    polar('Frosthaven Grand Prix','circuit',{blocks:[[520,1400],[160,1400],[160,1600],[280,1600],[280,1800],[880,1800],[880,1400]]},[25,'Grip for tight corners, power for the rest'],{laps:3}),
    polar('Cold Cargo','delivery','3:5-0',[24,'Planted and predictable downhill'],{loan:24}),
    polar('Blizzard Pass','trial','0:9-18',[25,'The surest car over the pass']),
    polar('Polar Leap','stunt',[[-430,-1550],[-510,-1470],[-625,-1400],[-718,-1373],[-747,-1329],[-635,-1230],[-620,-1138],[-655,-1005],[-695,-900],[-665,-790],[-605,-688],[-592,-635],[-575,-608],[-518,-537],[-540,-440],[-557,-395],[-550,-362],[-517,-335],[-420,-305],[-300,-250]],[65,'Lands softly on huge tires'],{loan:65,goal:280}),
    polar('Last Light','sprint','0:14>3',[25,'Ten kilometres at full speed'],{night:true}),
    polar('Viktor Downhill','duel','0:15-27',[25,'Match his grip and brake later'])
  ],[
    island('Ocean Drive','sprint','0:4-9',[26,'Light and sharp along the cliffs'],{loan:26}),
    island('Ocean City Streets','circuit',{blocks:[[710,1140],[530,1140],[530,1240],[410,1240],[410,1540],[1010,1540],[1010,1340],[1130,1340],[1130,1240],[890,1240],[890,1140]]},[27,'Leaps out of slow corners'],{laps:2,loan:27}),
    island('Marina Sprint','sprint','5:7-0',[27,'Low, light and open to the sea air']),
    island('Coral Crossing','trial','5:0-4',[28,'Flat out across the water'],{loan:28}),
    island('Sunset Slide','drift','0:20-24',[34,'Long slides past the beach clubs'],{loan:34,goal:1500}),
    island('Villa Run','chase','1:0-7',[26,'Quick through fast jungle bends'],{loan:26}),
    island('Rooftop Riot','stunt',{blocks:[[535,1440],[1130,1440],[1130,1140],[410,1140],[410,1440]]},[28,'All-wheel drive up the ramps'],{laps:3,loan:28,goal:360,spacing:400,roof:true}),
    island('Promenade Night','sprint','0:24>6',[28,'Finds grip on warm night asphalt'],{night:true}),
    island('Yacht Keys','delivery','3:0-4',[26,'Easy to place, easy to stop'],{loan:26}),
    island('Jungle Cut','sprint','8:0-5',[64,'Fast between the trees']),
    island('Beach Dash','terrain',[[-530,1790],[-460,1705],[-390,1615],[-320,1525],[-300,1455],[-310,1345],[-315,1235],[-315,1120],[-240,1035],[-135,1005],[-65,915],[-43,850],[-20,755],[40,685],[125,625],[209,578],[300,605],[340,550]],[54,'Floats over sand and roots'],{loan:54}),
    island('Lagoon Circuit','circuit','12:0-4 7:3-1',[64,'At home on dirt and asphalt'],{laps:2}),
    island('Airport Speedway','circuit','4:0-7',[28,'Top speed for the runway'],{laps:2}),
    island('Palm Slide','drift','7:5-0',[27,'Short and eager to rotate'],{loan:27,goal:1800}),
    island('Marisol on the Coast','duel','0:1-11',[28,'Only the Dardo keeps her in sight'])
  ],[
    island('Runway One','sprint','0:18-20 4:0-3',[32,'Over 400 km/h on the runway'],{loan:32}),
    island('Volcano Climb','trial','0:16-11',[5,'Electric-quick out of every hairpin'],{loan:5}),
    island('Lava Slide','drift','0:15-9',[30,'A V12 with no interest in going straight'],{loan:30,goal:2000}),
    island('Island Enduro','sprint','0:20-18 15:0-4 9:2-5 16:0-2 11:3-5 3:1-0',[66,'Asphalt, dirt, rock. All the same to it'],{loan:66}),
    island('Temple Run','sprint','15:0-4 8:1-5',[66,'The fastest car without a road']),
    island('Caldera Leap','stunt',[[-150,-1760],[-135,-1870],[-105,-1980],[-5,-2093],[75,-2135],[175,-2072],[237,-2090],[285,-2142],[362,-2130],[440,-2085],[480,-2055],[510,-2025],[602,-1970],[700,-1910],[715,-1860],[720,-1810],[725,-1710],[790,-1620],[818,-1540]],[66,'Long travel for long jumps'],{loan:66,goal:360}),
    island('Final Delivery','delivery','6:0-5',[31,'Silent, smooth and very quick'],{loan:31}),
    island('Ocean City Grand Prix','circuit',{blocks:[[770,1140],[410,1140],[410,1540],[1130,1540],[1130,1140]]},[29,'Race-bred brakes and grip'],{laps:4,loan:29}),
    island('Black Sand','terrain',[[-980,-1290],[-943,-1253],[-905,-1100],[-873,-995],[-825,-880],[-735,-820],[-680,-785],[-657,-725],[-645,-650],[-600,-590],[-505,-570],[-350,-540],[-281,-540],[-225,-515],[-85,-470],[10,-410],[115,-380],[225,-410],[292,-405],[395,-375],[449,-370],[505,-385],[578,-334],[595,-202],[625,-135],[660,-30],[692,75],[720,180],[730,230]],[66,'Eats rock and volcanic sand']),
    island('Millionaire Night','sprint','1:7-0',[31,'Instant power on a dark road'],{night:true}),
    island('Crown Chase','chase','0:13-20',[35,'A prototype built to hunt'],{loan:35}),
    island('Jungle Circuit','circuit','9:0-5 18:2-4',[66,'Hard on the gas out of mud'],{laps:2}),
    island('Terminal Velocity','trial','0:22-17',[33,'The fastest car ever sold here'],{loan:33}),
    island('All Islands','sprint','0:4>3',[35,'Fifteen kilometres of everything']),
    island('The Last Lap','duel','0:0>1',[33,'Bring the fastest car you own'])
  ],bayCalendar()
];
// Credits for near misses and slides in Frontier missions rise every chapter.
const creditRate=chapter=>1.5+.35*Math.max(0,chapter-4);
// A suggestion for each mission, never a requirement.
function advice(event){
  if(event.rec)return event.rec;
  const byFormat={drift:[36,'Slides easily'],sprint:[37,'Launches hard'],delivery:[38,'Calm and predictable'],circuit:[41,'Balanced in fast bends'],
    loop:[41,'Balanced in fast bends'],trial:[40,'Sharp in hairpins'],chase:[42,'Built to run others down'],knockout:[40,'Holds its line in traffic'],
    distance:[43,'Tough enough to survive'],traffic:[44,'High top speed'],rush:[37,'Launches hard out of slow gates'],duel:[44,'Speed for the boss']};
  return event.chapter===2&&event.format!=='drift'?[39,'All-wheel grip in the mountains']:byFormat[event.format];
}
const os=Ds.flat();
function isTimed(event) {
  if(event.bay)return !['sprint','knockout','chase','draft','circuit','duel'].includes(event.format);
  return ['rush','drift','delivery','trial','stunt'].includes(event.format);
}
// Density is a property of the route. Highway events already have their own
// rolling traffic and spacing tuned to the required number of close passes.
function trafficLevel(event,rivals) {
  if(rivals>1)return 0;
  if(event.bay)return event.flow;
  if(event.canyon)return ['drift','delivery','stunt'].includes(event.format)?1:2;
  if(event.meters)return event.passes?3:2;
  if(['delivery','drift'].includes(event.format))return 1;
  if(event.format==='rush'||event.format==='trial')return event.chapter===0?2:3;
  return event.chapter===3&&!event.finale?3:2;
}
function addStreetTraffic(event,cars,at) {
  if(!event?.traffic)return;
  const spacing=[0,255,165,108][event.traffic];
  // Leave room for the grid and chase head start. Flow on the outer lanes
  // keeps the racing line and both sides of a checkpoint passable.
  for(let i=0,start=130;start<event.length-65;i++,start+=spacing){
    const direction=i%3===1?-1:1;
    const lane=direction<0?-5.65:event.rivals?5.5:3.6;
    const cruise=11+event.id%4;
    const car={traffic:true,id:Oo[(event.id+i)%Oo.length],color:i%8,
      s:start,v:cruise,lane,...at(start,lane)};
    if(direction<0)car.h=Pn(car.h+tt);
    car.update=(vehicle,dt)=>{
      vehicle.v+=pe(cruise-vehicle.v,-5*dt,2*dt);
      vehicle.s+=direction*vehicle.v*dt;
      if(vehicle.s < -35 || vehicle.s > event.length+40){
        vehicle.out=true;
        return;
      }
      const point=at(Math.max(0,vehicle.s),lane);
      Object.assign(vehicle,vehicle.s<0?be(point,0,vehicle.s):point);
      if(direction<0)vehicle.h=Pn(vehicle.h+tt);
    };
    cars.push(car);
  }
}
function addCircuitTraffic(event,cars,length) {
  if(!event?.traffic)return;
  const count=Math.floor(length/185);
  for(let i=0;i<count;i++){
    const lane=i%2?4.7:-4.7;
    cars.push({traffic:true,id:Oo[i%Oo.length],color:i%8,s:(i+.75)*length/count,
      x:lane,lane,lat:0,v:18,yaw:0,spin:0});
  }
}
function moveCircuitTraffic(car,dt){
  car.v+=pe(18-car.v,-5*dt,2*dt);
  car.lat+=dt*(4*(car.lane-car.x)-4*car.lat);
  car.x=pe(car.x+dt*car.lat,-6.1,6.1);
}
const rewardPercent = [0,100,125,150];
// A fast, clean drive with nitro should only just win on Extreme. These come from
// a robot driver. Rivals on West Coast circuits were already close to the limit.
const levelTime=[0,1,.87,.81],levelBay=[0,1,.85,.76],levelSlide=[0,1,.92,.86],levelHighway=[0,1,.92,.88];
const streetPush=[0,0,.05,.085],circuitPush=[0,0,.015,.025];
// Courses where jumps, tight turns or rough ground cost a fast driver more than the
// rivals' pace allows for. Hard and Extreme ease off by this share there.
const levelEase={'Thin Air':.01,'Ridgeline':.05,'Last Shipment':.03,'First Gravel':.015,'Canyon Rally':.015,'Long Haul':.01,'Logging Track':.015,'Sand Painter':.2,'Ridge Run':.045,'Head Wind':.1,
  'Crown to Coast':.07,'Turbine Climb':.03,'Coast to Castle':.03,'Silver Lake Lap':.01,'Fjord Slide':.1,'Avalanche':.02,'Villa Run':.075,'Promenade Night':.015,
  'Country Club Express':.12,'Gold Coast Cup':.045,'Midnight Heron':.07,'Salt to Soil':.03,'Mud to Marble':.04,'Between Two Falls':.14,'Last Car Standing':.045,
  'Dry River Loop':.05,'Rim Highway':.075,'Full Rim':.025,'Headlight Highway':.13,'Valley Highway':.04,'Town to Pines':.015,'Meadow Loop':.045,
  'Ridge After Dark':.035,'Emerald Grand Tour':.05,'Harbour Lap':.02,'Rockridge Climb':.015,'Waterfall Trail':.08};
function configureMission(event,level) {
  const {chapter,finale,baseReward}=event;
  const slide=['drift','chain','stunt'].includes(event.format);
  const ease=level>1&&levelEase[event.name]||0;
  if(event.bay)bayDifficulty(event,level);
  Object.assign(event,{
    level,ease,reward:Math.round(baseReward*rewardPercent[level]/100),
    difficulty:chapter*.2+(finale?.085:0)+[0,0,.32,.55][level],
    timeScale:(event.meters?levelHighway:slide?levelSlide:event.bay&&['rush','penalty','delivery','valet','redline'].includes(event.format)?levelBay:levelTime)[level]*(slide?1:1+ease),
    push:event.street?streetPush[level]*(event.format==='chase'?.75:1):circuitPush[level]-(event.canyon?0:ease),
    goalPoints:Math.round((event.goal||0)*(event.format==='stunt'?[0,1,1.25,1.5]:[0,1,1.4,1.8])[level]*(1-ease)),
    headStart:event.format==='chase'?Math.round((40+Math.min(chapter,6)*8)*[0,1,1.15,1.3][level]):0
  });
}
Ds.forEach((events,chapter)=>{
  const [title,boss,driver,low,high,prize,tint,sweep=driver]=Nr[chapter];
  events.forEach((event,slot)=>{
    const finale=event.format==='duel', knock=event.format==='knockout';
    const rivals=event.meters||isTimed(event)?0:finale||event.format==='chase'||event.format==='draft'?1:event.street||event.canyon||knock?3:5;
    const length=event.bay?0:event.meters||event.course?.length||event.street?.length||Ls(event.zone,false,event.reverse).len*event.laps;
    Object.assign(event,{
      id:chapter*chapterSize+slot,chapter,slot,title,boss:event.rival||boss,driver:event.against??driver,sweep,tint,finale,knock,rivals,length,traffic:trafficLevel(event,rivals),
      baseReward:finale?prize:Math.round((low+(high-low)*slot/(events.length-2))/50)*50
    });
    if(event.bay)Object.defineProperty(event,'length',{get:()=>event.course.length});
    configureMission(event,1);
  });
});
function chooseDifficulty(save,event,level) {
  if(!Number.isInteger(level)||!difficulties[level])return;
  save.missionDifficulty[event.id]=level;
  configureMission(event,level);
}
function migrateCareer(save) {
  if (save.westCoastVersion!==1) {
    const old=save.career||{};
    save.legacyCareer=old;
    save.career={};
    // Only transfer equivalent events. Keep completed chapters accessible even
    // when the old duel has been replaced. Old IDs 24–35 belong to other regions.
    const matches=[0,1,2,5,8,14,15,null,20,21,null,null,30,31,32,35,36,44,45,55,47,48,49,59];
    matches.forEach((id,index)=>{
      if(id!=null && old[index]?.win)save.career[id]={...old[index]};
    });
    save.career.openThrough=0;
    for(let chapter=0;chapter<3;chapter++)
      if(old[chapter*6+5]?.win)save.career.openThrough=chapter+1;
    save.westCoastVersion=1;
  }
  // Keep earlier players' preference, independently of their highest winning tier.
  const previous=save.missionDifficulty;
  const fallback=Number.isInteger(save.difficulty)&&difficulties[save.difficulty]?save.difficulty:1;
  save.missionDifficulty=os.map(event=>{
    const selected=previous?.[event.id];
    const level=Number.isInteger(selected)&&difficulties[selected]?selected:fallback;
    configureMission(event,level);
    return level;
  });
  // Protect the original 180-win free claim after expanding the career.
  if(save.solaraCareer!==1){
    if(os.slice(0,180).every(e=>save.career[e.id]?.win))save.legacyHelix=true;
    save.solaraCareer=1;
  }
  delete save.difficulty;
}
const Xo=(scores,c)=>Ds[c].slice(0,-1).filter(event=>scores[event.id]?.win).length;
const Mh=(scores,c)=>c<=(scores.openThrough||0)||!!scores[c*chapterSize-1]?.win;
const requirement=event=>event.bay?(event.finale?55:4*Math.floor(event.slot/5)):event.finale?11:event.slot>=10?7:event.slot>=5?3:0;
function qo(scores,event) {
  return !!scores[event.id]?.win || (Mh(scores,event.chapter)&&Xo(scores,event.chapter)>=requirement(event));
}
function Fr(scores) {
  for (const [chapter,events] of Ds.entries()) {
    if (!Mh(scores,chapter)||scores[events.at(-1).id]?.win)continue;
    if(qo(scores,events.at(-1)))return events.at(-1);
    return events.find(event=>qo(scores,event)&&!scores[event.id]?.win);
  }
  return os.find(event=>!scores[event.id]?.win&&qo(scores,event))||os.at(-1);
}
function bh(event,save) {
  const id=event.loan??save.id;
  return Go(id,event.loan==null?save.levels[id]:undefined);
}
const jf=(scores,c)=>Ds[c].every(event=>scores[event.id]?.win);
const Jf=id=>Math.round(je[id].price*.5);
const Qf=(event,scores)=>scores[event.id]?.win?Math.round(event.reward*.75):event.reward;
function Gm(event,scores,state,won,levels) {
  const record=scores[event.id]??={};
  const first=won&&!record.win, clean=won&&!state.count&&!state.reset;
  const prize=won?Qf(event,scores):0;
  const bonus=clean&&!record.clean?Math.round(event.reward*.2):0;
  const perfect=clean&&event.level>=2&&!record.perfect?Math.round(event.reward*.1):0;
  if(won){
    record.win=true;
    if(clean)record.clean=true;
    if(perfect)record.perfect=true;
    record.best=Math.min(record.best||Infinity,state.clock);
    record.level=Math.max(record.level??0,event.level);
  }
  let gift='',credit=0;
  if(first&&jf(scores,event.chapter)){
    if(levels[event.sweep])credit=Jf(event.sweep);
    else {levels[event.sweep]=[0,0,0,0];gift=je[event.sweep].name;}
  }
  return {first,prize,bonus,perfect,gift,credit,total:prize+bonus+perfect+credit};
}

function Kf(event,car) {
  const top=car.speed/3.6;
  let speed=0,seconds=0;
  for(let distance=0;distance<event.meters;seconds+=.05){
    speed=Math.min(top,speed+.05*(car.acc*(1-.87*(speed/top)**2.4)-.31-.22*(speed/top)**2));
    distance+=speed*.05;
  }
  return Math.ceil((Math.max(seconds*(1.19-.087*event.difficulty),
    event.meters/(53+6*event.difficulty)+5)+event.passes*.38)*event.timeScale);
}
function Wm(event,car) {
  if(event.canyon)return canyonMission(event,car);
  const race=event.street?_h(-1,car,null,event):vh(event.zone,!!event.meters,car,event.zone,event);
  const step=race.step, rush=event.format==='rush';
  let done=false,reason='',notice='',until=0,gate=1,remaining=event.rivals;
  let limit=event.meters?Kf(event,car):0;
  if(isTimed(event)){
    const slack=event.format==='drift'?1.55:event.format==='delivery'?1.22:1;
    race.splits=race.splits.map(seconds=>seconds*event.timeScale*slack*(1+.04*event.traffic));
    limit=rush?race.splits[0]:race.splits.at(-1);
  }
  race.step=(dt,input)=>{
    if(done)return;
    step(dt,input);
    const state=race.state;
    if(state.clock<0)return;
    if(isTimed(event)){
      if(state.clock>limit)reason='Out of time';
      else if(event.format==='delivery'&&(state.count||state.reset))reason='Delivery damaged';
      else if(event.format==='drift'&&state.done&&state.skills.total<event.goalPoints)reason='Drift target missed';
      else if(rush&&state.gate!==gate&&!state.done){
        gate=state.gate;
        const next=race.splits[gate-1];
        notice='Gate  +'+(next-limit).toFixed(1)+' s';
        until=state.clock+1.55;
        limit=next;
      }
    }else if(event.meters){
      if(state.count>event.impacts||state.done)reason='Impact limit exceeded';
      else if(state.clock>limit)reason='Out of time';
      else if(state.distance>=event.meters){
        done=true;
        if(state.bonus/120<event.passes)reason='Too few close passes';
      }
    }else if(race.eliminated)reason='Eliminated';
    else if(state.done&&state.place!==1)reason=event.finale?event.boss+' won':'Finished P'+state.place;
    if(event.knock&&state.lap>1&&remaining!==event.rivals-state.lap+1){
      remaining=event.rivals-state.lap+1;
      notice='Lap '+state.lap+' · '+(remaining===1?'Final duel':'Knockout');
      until=state.clock+1.55;
    }
    done=done||state.done||!!reason;
  };
  race.result=()=>({done,reason,won:done&&!reason});
  race.status=state=>({left:limit-Math.max(0,state.clock),notice:state.clock<until?notice:'',
    field:event.knock?1+race.opponents.filter(car=>!car.out).length:event.rivals+1});
  return race;
}
function el(event,car){
  if(event.bay)return bayBrief(event);
  if(event.canyon)switch(event.format){
    case 'drift':return 'Bank '+event.goalPoints+' drift points before time runs out. Hold DRIFT into a bend, then straighten to score.';
    case 'trial':return event.road?'Beat the clock through every gate. Watch for traffic.':event.course.free?'Climb from gate to gate before time runs out. Pick your own line.':'Beat the clock through every gate. Cutting across open ground is allowed.';
    case 'terrain':return 'No road here. Beat '+event.rivals+' rivals'+(event.laps>1?' over '+event.laps+' laps':'')+' and find your own line from gate to gate.';
    case 'stunt':return 'Fly '+event.goalPoints+' m in total '+(event.roof?'off the garage roof':'over the '+(event.region?'crests':'dunes'))+' and reach the finish in time.';
    case 'delivery':return 'Bring the load in on time. Any impact or reset ends the run.';
    case 'circuit':return 'Win '+event.laps+(event.ice?' laps of the frozen lake against ':event.road?' laps on asphalt against ':event.region&&event.course.sealed>.02?' laps of mixed roads against ':event.region?' laps of jungle trail against ':' laps of gravel and dirt against ')+' '+event.rivals+' rivals.';
    case 'sprint':return 'Finish first against '+event.rivals+' rivals. Pass every gate, shortcuts are fair game.';
  }
  switch(event.format){
    case 'traffic':case 'distance':return (event.passes?'Make '+event.passes+' close passes. ':'')+
      'Finish in '+Kf(event,car)+'s with at most '+event.impacts+' impact'+(event.impacts===1?'':'s')+'.';
    case 'drift':return 'Bank '+event.goalPoints+' drift points and beat the clock. Straighten out after a clean slide to score.';
    case 'trial':return 'Beat the clock through every gate. One timer covers the entire route.';
    case 'delivery':return 'Deliver the loan car on time. Any impact or reset ends the run.';
    case 'loop':return 'Win two laps on city streets. Follow the blue gates in order.';
    case 'knockout':return 'Last place drops out each lap. Be the last driver standing.';
    case 'rush':return 'Race the clock. Every blue gate adds time. Bank seconds for the tight turns.';
    case 'chase':return 'Catch a rival with a '+event.headStart+' m lead and finish first.';
    case 'duel':return 'Beat '+event.boss+' in the '+je[event.driver].name+' to '+(event.chapter===3?'win the West Coast and open ':Nr[event.chapter+1]?'unlock ':'win ')+(Nr[event.chapter+1]||Nr[event.chapter])[0]+'.';
    default:return 'Finish first against '+event.rivals+' rivals. '+(event.street?'Hit every blue gate in order.':'Brake early and cut inside on the bends.');
  }
}
