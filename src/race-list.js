// Races outside the career, on every open-world map. A map's races open when the
// player reaches its first chapter. Bests are saved by name, so never rename a
// race. Courses are built when a map or its menu first needs them, not at startup.
const frontierRace=index=>(name,format,route,options={})=>canyon(name,format,route,null,{region:frontierRegions[index],...options});
const solaraRace=(name,format,route,options={})=>bayRace(name,format,route,null,'',options);
// pay: base credits and credits per kilometre. A race can name its own sum.
const raceMaps=[
  {name:'Red Canyon',region:null,chapter:4,pay:[3000,500],build(){
    const race=(name,format,route,options)=>canyon(name,format,route,null,options);
    return [
      race('Dune Dash','terrain',[[640,1250],[790,1190],[900,1060],[820,930],[700,860],[790,740],[960,810],[1090,720],[1040,565],[900,590],[780,440],[880,370]],{pay:4000,kind:'Dune race'}),
      race('Dune Sea Laps','terrain',[[1000,650],[1120,740],[1120,880],[1040,990],[890,990],[780,890],[810,760]],{pay:4500,kind:'Dune race',laps:2}),
      race('Boulder Run','terrain',[[-700,-1060],[-840,-960],[-960,-860],[-900,-730],[-760,-660],[-800,-540],[-700,-440],[-820,-300],[-700,-190],[-860,-110],[-820,20],[-660,60]],{pay:5000,kind:'Rock race'}),
      race('Washboard','sprint','1:9-1',{pay:4000,kind:'Gravel race'}),
      race('Dry River Loop','circuit','2:2-4 7:2-4 1:6-4 6:3-1',{pay:5000,kind:'Gravel race',laps:2}),
      race('Rim Highway','sprint','0:20-35',{pay:6000,kind:'Highway race'}),
      race('Midnight Descent','sprint','3:6-0 0:9-4',{pay:5500,kind:'Night race',night:true}),
      race('Switchback Slide','drift','4:7-0',{pay:5000,kind:'Drift event',goal:900}),
      race('Full Rim','sprint','0:0-36',{pay:8000,kind:'Highway race'}),
      race('Five Trail Rally','sprint','6:0-5 4:4-0 1:3-0 0:3-9 3:0-6',{pay:7000,kind:'Mixed road race'}),
      race('Dust Devil','drift','5:5-0 7:4-0',{pay:5500,kind:'Drift event',goal:1000}),
      race('Headlight Highway','sprint','0:9>20',{pay:7000,kind:'Night race',night:true})
    ];
  }},
  {name:'Emerald Hills',region:frontierRegions[0],chapter:6,pay:[7000,900],build(){
    const race=frontierRace(0);
    return [
      race('Market Dash','circuit',{blocks:[[-840,1140],[-1020,1140],[-1020,1340],[-1140,1340],[-1140,1540],[-660,1540],[-660,1140]]},{laps:2,kind:'Street race'}),
      race('Lakeside Ring','sprint','0:6-10 1:7-4 3:2-0',{kind:'Road race'}),
      race('Valley Highway','sprint','0:13-7',{kind:'Highway race'}),
      race('Town to Pines','sprint','2:0-5',{kind:'Road race'}),
      race('Meadow Loop','circuit','1:0-2 12:2-4',{laps:2,kind:'Mixed road race'}),
      race('Ridge After Dark','sprint','5:4-0 0:12-9',{night:true,kind:'Night race'}),
      race('Lumberjack','trial','11:5-0',{kind:'Trail time trial'}),
      race('Barn Storm','delivery','13:2-0 10:3-0',{kind:'Clean delivery'}),
      race('Mud Slide','drift','6:5-0',{goal:1200,kind:'Drift event'}),
      race('Crown Slide','drift','4:0-11',{goal:1500,kind:'Drift event'}),
      race('Meadow Run','terrain',[[900,1250],[940,1155],[1070,1053],[1175,1098],[1230,1079],[1270,1025],[1370,980],[1440,945],[1520,865],[1595,780],[1635,675],[1580,580],[1500,500],[1420,420],[1410,340],[1402,230],[1310,175],[1220,91],[1210,-45],[1156,-80],[1113,-70],[1035,40],[955,55],[930,70],[910,97],[850,128],[830,182],[810,205],[780,231],[775,272],[807,338],[785,450],[800,520]],{kind:'Cross-country'}),
      race('Highland Scramble','terrain',[[1450,-1150],[1430,-1210],[1480,-1305],[1545,-1440],[1475,-1530],[1380,-1590],[1290,-1650],[1170,-1725],[1075,-1680],[1025,-1580],[920,-1555],[820,-1565],[715,-1580],[670,-1615],[570,-1640],[460,-1660],[380,-1675],[240,-1645],[155,-1645],[-22,-1657],[-65,-1565],[-30,-1480],[-50,-1370],[-50,-1250]],{kind:'Cross-country'}),
      race('Emerald Grand Tour','sprint','0:0-28',{kind:'Marathon'})
    ];
  }},
  {name:'Black Ice',region:frontierRegions[1],chapter:8,pay:[15000,2000],build(){
    const race=frontierRace(1);
    return [
      race('Harbor Blocks','circuit',{blocks:[[520,1800],[280,1800],[280,1400],[640,1400],[640,1600],[880,1600],[880,1800]]},{laps:2,kind:'Street race'}),
      race('Polar Highway','sprint','0:28-20',{night:true,kind:'Night race'}),
      race('Thin Ice','circuit','6:8-0',{laps:2,ice:true,kind:'Ice race'}),
      race('Cable Climb','trial','1:0-8',{kind:'Time trial'}),
      race('Quarry Loop','circuit','12:0-4 5:5-4 1:1-2',{laps:2,kind:'Mixed road race'}),
      race('Fjord Cutoff','sprint','5:5-2 10:0-3',{kind:'Mixed road race'}),
      race('Summit Climb','trial','8:5-0',{kind:'Snow time trial'}),
      race('Timber Haul','delivery','7:4-0',{kind:'Clean delivery'}),
      race('Frozen Ridge Slide','drift','2:4-0',{goal:1500,kind:'Drift event'}),
      race('Powder Slide','drift','9:0-4',{goal:1200,kind:'Drift event'}),
      race('Whiteout Dash','terrain',[[1050,1150],[1170,1100],[1242,1090],[1280,1047],[1290,937],[1295,820],[1365,760],[1367,725],[1315,650],[1262,560],[1160,485],[1080,400],[1080,325],[1023,245],[990,135],[960,40],[865,-20],[755,-17],[696,-35],[620,-107],[510,-25],[427,68],[325,85],[263,115],[230,217],[205,330],[130,370],[8,435],[-32,515],[-90,615],[-70,725],[-95,810],[-95,925],[-115,1035],[-50,1110],[50,1150]],{kind:'Cross-country'}),
      race('Frostline','terrain',[[1350,-950],[1450,-905],[1560,-895],[1607,-910],[1650,-900],[1715,-835],[1750,-755],[1710,-650],[1690,-555],[1665,-470],[1680,-395],[1645,-315],[1650,-205],[1620,-80],[1585,30],[1590,140],[1545,240],[1485,335],[1475,445],[1495,535],[1575,610],[1645,700],[1695,800],[1700,850]],{kind:'Cross-country'}),
      race('Polar Grand Tour','sprint','0:10-28 0:0-10',{kind:'Marathon'})
    ];
  }},
  {name:'Paradise Island',region:frontierRegions[2],chapter:10,pay:[33000,4500],build(){
    const race=frontierRace(2);
    return [
      race('Hotel District','circuit',{blocks:[[770,1540],[530,1540],[530,1140],[890,1140],[890,1340],[1130,1340],[1130,1540]]},{laps:2,kind:'Street race'}),
      race('Runway Drag','sprint','4:0-4',{kind:'Drag race'}),
      race('Island Divide','sprint','2:0-6',{kind:'Road race'}),
      race('Beach Circuit','circuit','6:0-5 0:23-21',{laps:2,kind:'Road race'}),
      race('Caldera Night','sprint','0:8-17',{night:true,kind:'Night race'}),
      race('Temple Dash','sprint','9:0-2 15:4-2 10:0-5',{kind:'Jungle race'}),
      race('Lighthouse Road','trial','5:4-7 3:0-4',{kind:'Time trial'}),
      race('Lava Trail','trial','11:5-0',{kind:'Trail time trial'}),
      race('Fresh Catch','delivery','17:0-4 14:1-0',{kind:'Clean delivery'}),
      race('Jungle Slide','drift','9:5-0',{goal:1400,kind:'Drift event'}),
      race('Cliffside Slide','drift','3:4-0',{goal:1500,kind:'Drift event'}),
      race('Palm Scramble','terrain',[[1500,1150],[1485,1105],[1410,1025],[1330,945],[1270,850],[1260,805],[1190,715],[1155,630],[1080,600],[975,555],[940,458],[880,430],[775,460],[685,400],[595,330],[485,310],[360,305],[265,290],[185,305],[102,375],[35,455],[-30,545],[-110,625],[-215,665],[-280,695],[-345,785],[-497,875],[-512,943],[-518,999],[-552,1025],[-590,1017],[-600,1000]],{kind:'Cross-country'}),
      race('Lava Field','terrain',[[1300,-1250],[1225,-1240],[1125,-1190],[1045,-1155],[990,-1060],[885,-1020],[790,-935],[780,-825],[810,-720],[740,-590],[630,-580],[570,-595],[455,-595],[413,-575],[360,-540],[250,-555],[185,-585],[80,-600],[15,-640],[-35,-740],[-75,-800],[-140,-895],[-230,-903],[-335,-930],[-375,-945],[-428,-1000],[-530,-995],[-630,-980],[-735,-940],[-795,-890],[-810,-752],[-765,-665],[-773,-620],[-800,-600]],{kind:'Cross-country'}),
      race('Island Grand Tour','sprint','0:0-26',{kind:'Marathon'})
    ];
  }},
  // Solara Bay also has the career's special formats. group starts a heading.
  {name:'Solara Bay',region:solaraRegion,chapter:12,pay:[70000,8000],build(){
    const race=solaraRace;
    return [
      race('Plaza Sprint','sprint',[[-960,-1000],[-960,-250],[-320,-250],[-320,500],[640,500],[640,1000]],{group:'Downtown and Neon'}),
      race('Courthouse Laps','circuit',[[-640,-750],[-320,-750],[-320,250],[-960,250],[-960,-750]],{laps:2}),
      race('Grid Lock','rush',[[1280,1000],[1280,250],[640,250],[640,-500],[-320,-500],[-320,250],[-960,250],[-960,1000]],{spacing:245}),
      race('Taxi Rank','valet',[[-1280,500],[-320,500],[-320,-250],[640,-250],[640,-750],[1280,-750]],{stops:3,flow:1}),
      race('Boulevard Slide','drift',[[-1280,-500],[-640,-500],[-640,250],[320,250],[320,-750],[960,-750]],{goal:1200,flow:1}),
      race('Crosstown Flat Out','redline','1:6-2',{target:215,quota:15,spacing:340}),
      race('Strip Eliminator','knockout',[[0,1260],[420,1260],[420,1810],[-420,1810],[-420,1260]],{laps:3,night:true}),
      race('Last Call','penalty',[[1280,1120],[-420,1120],[-420,1530],[850,1530],[850,2010],[-1280,2010]],{night:true,flow:3}),
      race('Neon Weave','close',[[-1280,1810],[1280,1810],[1280,1260],[-1280,1260]],{quota:4,flow:3,night:true}),
      race('Museum Mile','circuit',[[-2430,-970],[-2230,-970],[-2230,330],[-2630,330],[-2630,-970]],{laps:2,group:'Arts Quarter and Laurel Park'}),
      race('Sculpture Slide','drift',[[-3020,-330],[-2230,-330],[-2230,-970],[-2630,-970],[-2630,330],[-1810,330]],{goal:1300,flow:1}),
      race('Opera Rush','delivery',[[-1810,650],[-3020,650],[-3020,-164],[-2230,-164],[-2230,-650],[-3020,-650]],{flow:1}),
      race('Garden Party','sprint','79:0-5 83:5-0'),
      race('Sunday Drive','chase','104:0-4 84:1-4',{against:29,rival:'Rin'}),
      race('Full Promenade','sprint','116:0-26',{night:true,group:'Beach and islands'}),
      race('Sea Breeze','radar','84:8-1',{target:205,quota:14,spacing:330}),
      race('Check-In','valet','85:0-7',{stops:3,flow:1,spacing:270}),
      race('Beach Grand Loop','sprint','84:4-7 116:26-0 84:1-4'),
      race('Pearl Run','sprint','92:11-0'),
      race('Island Hopper','chase','97:2-0 92:9-2 99:0-6',{night:true,against:30,rival:'Sol'}),
      race('Cape Slide','drift','98:0-6',{laps:2,goal:1500,flow:1,spacing:130}),
      race('Reef Flyer','redline','2:15-7',{target:225,quota:15,flow:1,spacing:340}),
      race('Keys Trial','trial','99:6-0'),
      race('Runway Quarter Mile','sprint','140:1-0',{group:'Airport and port'}),
      race('Airport Perimeter','trial','19:5-0 19:11-5',{spacing:260}),
      race('Taxiway Cup','circuit',[[3440,-4190],[4120,-4190],[4120,-3550],[2760,-3550],[2760,-4190]],{laps:2}),
      race('Apron Slide','chain',[[2890,-4040],[3990,-4040],[3990,-3550],[2760,-3550],[2760,-2680],[4120,-2680]],{quota:8,flow:1,spacing:130}),
      race('Crane Alley','sprint',[[4600,1450],[4600,330],[4100,330],[4100,-300],[3370,-300],[3370,1060],[4100,1060]],{night:true}),
      race('Dock Rush','rush',[[3370,1450],[3370,550],[4100,550],[4100,-560],[4600,-560],[4600,1060],[3370,1060]],{flow:1}),
      race('Harbour Lap','sprint','24:10-0'),
      race('Gator Run','sprint','15:0-9',{group:'Wetlands and estates'}),
      race('Cypress Slide','drift','16:7-0',{goal:1800,flow:1}),
      race('Hammock Loop','circuit','182:0-3 183:3-5 16:4-5',{laps:3}),
      race('Mangrove Trial','trial','105:6-0',{flow:1}),
      race('Lagoon Courier','delivery','19:0-1 101:4-0',{flow:1}),
      race('Orchard Dash','sprint','176:0-5 18:3-6'),
      race('Vineyard Tour','sprint','14:0-8 19:7-11'),
      race('Saddle Slide','drift','177:0-8',{goal:550,flow:1,spacing:120}),
      race('Estate Run','trial','100:0-4 13:4-0'),
      race('Rockridge Climb','sprint','12:0-17',{group:'Rockridge and expressways'}),
      race('Cliff Chase','chase','168:10-0 12:14-9',{night:true,against:32,rival:'Lux',flow:1}),
      race('Waterfall Trail','trial','171:8-0 12:7-9',{flow:1,spacing:120}),
      race('Tunnel Boom','redline','11:7-0',{target:220,quota:10,night:true,spacing:320}),
      race('Meridian Weave','close','1:0-8',{quota:6,flow:3,spacing:315}),
      race('Bridge Tow','draft','2:0-8',{quota:6,against:28,rival:'Lux',spacing:360}),
      race('Villa Coast','sprint','13:13-0'),
      race('Orbital Night','sprint','0:15-0 0:20-15',{night:true,spacing:390}),
      race('Solara Grand Tour','sprint','0:0-5 2:2-13 97:2-0 92:9-0 84:1-0 79:5-10',{spacing:390})
    ];
  }}
];
const raceMap=w=>raceMaps.find(map=>map.region===(w?.region||null));
function mapRaces(map){
  if(map.list)return map.list;
  const [base,rate]=map.pay,tint=Nr[map.chapter][6];
  map.list=map.build();
  map.list.forEach((event,index)=>{
    const {format,night,course}=event,rivals=isTimed(event)?0:['chase','draft'].includes(format)?1:3;
    const kind=format==='sprint'?night?'Night race':course.length>15000?'Marathon':event.road?'Road race':'Off-road race':
      night?'Night '+yh[format].toLowerCase():yh[format];
    Object.assign(event,{id:300+index,index,chapter:map.chapter,slot:Math.min(14,index),title:map.name,boss:event.rival||'',driver:event.against??46,
      tint,finale:false,knock:format==='knockout',rivals,sideRace:true,kind:event.kind||kind,length:course.length,
      baseReward:event.pay||Math.round((base+rate*course.length/1000)/500)*500});
    event.traffic=trafficLevel(event,rivals);
    configureMission(event,1);
  });
  return map.list;
}
// Winning the previous chapter's boss duel opens a chapter, and its map's races.
const racesOpen=map=>Mh(he.career||{},map.chapter);
const racesNeed=map=>'Reach Chapter '+(map.chapter+1)+', '+Nr[map.chapter][0];
