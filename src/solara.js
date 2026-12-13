// Metres east and south of the civic plaza. Keep the district and road IDs
// stable. Future parcels, traffic and event gates all use this coordinate space.
const solaraRegion={name:'Solara Bay',size:12000,sky:0x218eda,haze:0xb5dcea,
  tires:'Trail',ground:['Asphalt','Gravel','Sand','Rock','Grass']};
function solaraWorld(layoutOnly=false){
  const {sin,cos,abs,min,max,hypot,exp,atan2,floor}=Math;
  const edge=6000,span=2*edge,step=10,size=span/step,stride=size+1;
  const smooth=t=>{t=pe(t);return t*t*(3-2*t)};
  const height=layoutOnly?null:new Float32Array(stride*stride);
  const paths=[],roads=[],bins=new Map(),trafficLoops=[];
  const cell=(i,j)=>i+512*j;
  function road(name,kind,nodes,loop=false){
    const id=roads.length,{points:path,marks}=canyonSpline(nodes,loop);
    const width={motorway:12,avenue:9,street:6.5,ramp:5.7,trail:4.8,runway:31,taxi:12}[kind];
    let length=0;
    for(let i=0;i<path.length;i++){
      const p=path[i],q=path[i+1];
      p.s=length;p.road=id;
      if(q){
        p.h=atan2(q.x-p.x,p.z-q.z);p.len=hypot(q.x-p.x,q.z-p.z);
        length+=p.len;
      }else p.h=path[loop?0:i-1].h;
    }
    paths.push(path);roads.push({id,name,kind,width,path,marks,length,loop});
    return id;
  }
  const ring=road('S1 · Orbital','motorway',[
    [-3600,0],[-3600,-900],[-3470,-1690],[-2820,-2160],[-1800,-2220],[0,-2220],
    [1800,-2220],[2610,-2160],[3160,-1570],[3240,-860],[3240,0],[3240,1060],
    [3080,1790],[2470,2160],[1500,2220],[0,2220],[-2150,2220],[-3030,2120],
    [-3550,1620],[-3600,900]],true);
  const cross=road('S2 · Meridian','motorway',[[-5400,0],[-4220,0],[-3600,0],[-2990,0],[0,0],[2640,0],[3240,0],[3860,0],[4530,0]]);
  const coast=road('S3 · Sunbridge','motorway',[[0,-5500],[0,-4050],[0,-2220],[0,0],[0,2220],[0,3120],[0,3540],[0,4380],[0,4630],[0,4870],[380,5150],[1150,5240],[2030,5280],[3120,5140],[4030,5190],[4970,5420]]);
  // Two diamond junctions. The slips depart before the viaduct and
  // meet the lower orbital on both sides of the elevated carriageway.
  for(const x of [-3600,3240])for(const a of [-1,1])for(const b of [-1,1]){
    road('Meridian slip','ramp',[[x+a*530,0],[x+a*396,b*18],[x+a*272,b*76],[x+a*134,b*159],[x,b*175]]);
  }
  const tunnel=road('Crown Tunnel','avenue',[[-5370,-3900],[-4510,-3900],[-3870,-3900],[-3120,-3900],[-2350,-3900],[-1540,-3900],[-750,-3900],[0,-3900]]);
  const summit=road('Rockridge Pass','street',[[-3470,-1690],[-3950,-1920],[-4650,-2030],[-5080,-2330],[-4750,-2560],[-4040,-2580],[-3480,-2870],[-4260,-3040],[-4710,-3320],[-4510,-3900],[-4160,-4320],[-3570,-4660],[-2980,-4580],[-2670,-4140],[-2710,-3610],[-2140,-3240],[-1750,-2810],[-1800,-2220]]);
  road('Villa Verde','avenue',[[-3600,900],[-4470,700],[-4870,260],[-5400,0],[-5490,-920],[-5130,-1670],[-5080,-2330],[-5370,-3900],[-5140,-4960],[-4030,-5430],[-2500,-5240],[-1540,-3900],[-1440,-2910],[-1800,-2220]]);
  road('Vineyard Way','street',[[-2500,-5240],[-1200,-5490],[0,-5500],[1090,-5420],[2180,-5540],[3250,-5210],[4080,-5360],[4890,-4620],[4520,-3560],[4020,-2500],[3160,-1570]]);
  road('Heron Trail','trail',[[0,-4050],[470,-4270],[870,-4910],[1090,-5420],[1490,-5010],[1350,-4440],[1680,-4040],[2230,-3970],[2580,-4600],[3250,-5210]]);
  road('Cypress Run','trail',[[2180,-5540],[1970,-4830],[2230,-3970],[1930,-3510],[1160,-3570],[780,-3070],[440,-2780],[0,-2220]]);
  road('Eagle Drop','trail',[[-5140,-4960],[-4500,-4810],[-4160,-4320],[-3540,-4050],[-3030,-3550],[-3480,-2870],[-2890,-2550],[-2820,-2160]]);
  road('Oak Hollow','trail',[[-1200,-5490],[-820,-5090],[-1160,-4630],[-750,-3900],[-1070,-3510],[-530,-2990],[0,-2220]]);
  const airport=road('Aviation Parkway','avenue',[[2610,-2160],[2480,-2970],[2490,-3800],[2560,-4330],[2920,-4580],[3780,-4620],[4430,-4220],[4520,-3560],[4420,-2950],[4310,-2500],[3160,-1570]],true);
  for(const z of [-3800,-3300,-2800])road('Terminal Drive','street',[[2490,z],[3140,z],[3800,z],[z===-2800?4400:4500,z]]);
  road('Jetway','avenue',[[3780,-4620],[3800,-3800],[3800,-2800],[4310,-2500]]);
  const port=road('Harbour Circuit','avenue',[[3240,-860],[4050,-1030],[4580,-710],[4530,0],[4210,670],[4270,1440],[3890,2030],[3080,1790],[3240,1060],[3240,0]],true);
  for(const z of [-560,550,1060,1450])road('Pier Road','street',[[3240,z],[3800,z],[z<0?4570:4290,z]]);
  // A connected boulevard grid whose block spacing changes by district.
  function blocks(name,xs,zs){
    xs.forEach((x,i)=>road(name,i%3?'street':'avenue',[[x,zs[0]],[x,zs.at(-1)]]));
    zs.forEach((z,i)=>road(name,i%3?'street':'avenue',[[xs[0],z],[xs.at(-1),z]]));
  }
  blocks('Civic Quarter',[-1280,-960,-640,-320,320,640,960,1280],[-1000,-750,-500,-250,250,500,750,1000]);
  blocks('Mirage',[-1280,-850,-420,420,850,1280],[1260,1530,1810,2220]);
  for(const x of [-1280,-640,640,1280])road('River Avenue','avenue',[[x,-2220],[x,-1000]]);
  for(const x of [-1280,-420,420,1280])road('Promenade','street',[[x,1000],[x,1260]]);
  blocks('Arts Quarter',[-3020,-2630,-2230,-1810],[-970,-650,-330,330,650,970]);
  for(const z of [-750,750])road('Gallery Walk','avenue',[[-3600,z],[-1280,z]]);
  for(const z of [-790,720,1530])road('Marina Way','avenue',[[1280,z],[1930,z],[2550,z],[3240,z]]);
  road('Canal Walk','street',[[2610,-2160],[2550,-790],[2550,720],[2550,1530],[2470,2160]]);
  const suburb=road('Laurel Crescent','avenue',[[-3600,900],[-4210,1130],[-4980,830],[-5430,1160],[-5350,2120],[-4920,2770],[-4100,2580],[-3030,2120],[-2630,1520],[-2850,1110]],true);
  for(const z of [1280,1680,2060])road('Garden Terrace','street',[[-5400,z],[-4670,z+130],[-4010,z-130],[-3550,z]]);
  road('Country Club Drive','street',[[-4870,260],[-4980,830],[-4670,1410],[-4670,1810],[-4670,2190],[-4920,2770]]);
  const beach=road('Ocean Drive','avenue',[[-4920,2770],[-4270,3200],[-3200,3300],[-1680,3220],[0,3120],[1500,3110],[2660,3060],[3500,2850],[3890,2030]]);
  road('Resort Row','street',[[-4920,2770],[-3930,2820],[-2900,2750],[-1400,2680],[0,2650],[1560,2670],[2800,2610],[3500,2850]]);
  const strand=x=>3600+110*cos(x/930)-385*smooth((x-2350)/1730);
  const walkZ=x=>strand(x)-74+9*sin(x/290);
  const access=[-3200,-2150,-1080,810,1500,2660];
  for(const x of access)road('Beach Access','street',[[x,2100],[x,walkZ(x)]]);
  road('Pearl Causeway','avenue',[[-4270,3200],[-3890,3830],[-3370,4270],[-2490,4210],[-1520,4330],[-700,4490],[0,4500],[910,4410],[1780,4240],[2780,4150],[3500,3870],[3500,2850]]);
  for(const [x,z] of [[-3370,4270],[-1520,4330],[1780,4240],[2780,4150]]){
    road('Pearl Crescent','street',[[x-230,z],[x-138,z-165],[x+137,z-172],[x+248,z],[x+153,z+154],[x-131,z+180]],true);
  }
  road('Pelican Link','avenue',[[2780,4150],[3020,4610],[3120,5140]]);
  road('Cape Loop','street',[[4030,5190],[4450,4940],[4920,5060],[4970,5420],[4570,5630],[4110,5500]],true);
  road('West Keys','street',[[-3370,4270],[-3690,4860],[-2990,5310],[-1990,5400],[-1090,5260],[-150,5310],[380,5150]]);
  road('Estate Parkway','avenue',[[-5140,-4960],[-5430,-3510],[-5290,-2690],[-5410,-1980],[-5490,-920]]);
  road('Lagoon Crossing','street',[[0,-4050],[840,-3890],[1560,-3770],[2190,-3350],[2480,-2970]]);
  road('Overlook Road','street',[[-3570,-4660],[-3260,-5020],[-2500,-5240]]);
  road('Breakwater','avenue',[[0,-2220],[910,-1820],[1500,-1380],[1930,-790],[2270,0],[2550,720]]);
  road('Banyan Lane','street',[[-4210,1130],[-4120,1680],[-4010,1930],[-4100,2580],[-4270,3200]]);
  road('Mangrove Trail','trail',[[0,-5500],[320,-5000],[470,-4270],[310,-3760],[780,-3070],[1160,-2740],[1800,-2220]]);
  for(const [id,n,v] of [[ring,45,28],[suburb,10,14],[port,10,16],[airport,10,18]])trafficLoops.push({id,n,v});
  // Reserve two eastbound runs through the grid. The jump decks sit above
  // a continuous recovery road. A separate garden tunnel stays at grade.
  const garages=[];
  for(const [x,z,end,neon] of [[-640,-375,0,false],[850,1665,1650,true]]){
    const run=road(neon?'Prism Jump':'Civic Jump','avenue',[[x,z],[end,z]]);
    const tunnelZ=z-53;
    const bypass=road(neon?'Pulse Tunnel':'Arbor Tunnel','avenue',[[x,tunnelZ],[neon?1280:-320,tunnelZ]]);
    const g={x,z,run,bypass,tunnelZ,neon,exit:neon?1280:-320};
    garages.push(g);roads[run].jump=g;roads[bypass].passage=g;
    paths[bypass].forEach(p=>p.arcade=p.x>x+30&&p.x<g.exit-30);
  }
  road('Garden Walk','street',[[-1280,-875],[1280,-875]]);
  road('Lido Boulevard','avenue',[[-1280,2010],[1280,2010]]);
  road('Crown Avenue','avenue',[[-1280,1120],[1280,1120]]);
  for(const x of [-850,850])road('Club Row','street',[[x,1000],[x,1260]]);
  // Keep residential spurs clear of the protected river banks.
  road('North Quay','street',[[-1280,-1940],[1280,-1940]]);
  // The promenade threads under Sunbridge. The six beach roads meet the
  // new lower grade, with a gradual descent starting beyond Ocean Drive.
  const seafront=road('Palm Promenade','avenue',[
    [-4270,3200],[-4070,3380],...[-3830,-3520,-3200,-2810,-2450,-2150,-1810,-1480,
    -1080,-780,-440,-215,0,210,520,810,1150,1500,1900,2290,2660,2970,3190].map(x=>[x,walkZ(x)]),
    [3370,3170],[3500,2850]]);
  const quay=road('Yacht Basin','street',[[1530,4210],[1430,4100],[1490,3930],[1540,3920],
    [1670,3920],[1870,3920],[1930,3920],[2030,4000],[2040,4140],[2028,4240]]);
  const islets=[[-2170,4710,194],[1050,4860,183],[4170,3880,225]];
  for(const [i,[x,z]] of islets.entries()){
    road('Private Drive','street',[
      ...[[[-2490,4210],[-2420,4450]],[[910,4410],[880,4660]],[[3500,3870],[3790,3910]]][i],
      [x-100,z],[x-78,z-69],[x,z-101],[x+83,z-66],[x+103,z],[x+84,z+68],[x,z+100],[x-78,z+72],[x-100,z]]);
  }
  road('Beacon Point','street',[[4450,4940],[4540,5100],[4570,5320],[4570,5630]]);
  for(const r of roads)if(['Cape Loop','Pearl Crescent'].includes(r.name))trafficLoops.push({id:r.id,n:r.name==='Cape Loop'?6:3,v:13});
  // Split all approaches at the tangent of each garden circle. No straight
  // ribbon or vehicle path continues across the fountain island.
  const westStart=roads.length,circles=[-2825,-2020],piazza=490;
  for(const x of circles){
    road('Piazza delle Palme','avenue',Array.from({length:16},(_,k)=>
      [x+38*cos(k*zn/16),piazza+38*sin(k*zn/16)]),true);
    for(const side of [-1,1])road('Museum Steps','street',[[x,piazza+side*38],[x,piazza+side*160]]);
  }
  const arcade=road('Via Aurelia','avenue',[[-2787,piazza],[-2058,piazza]]);
  road('Via Aurelia','avenue',[[-3020,piazza],[-2863,piazza]]);
  road('Via Aurelia','avenue',[[-1982,piazza],[-1810,piazza]]);
  road('Cortile','street',[[-3020,-485],[-1810,-485]]);
  road('Opera Lane','street',[[-3020,155],[-1810,155]]);
  road('Atelier Row','street',[[-3020,-164],[-1810,-164]]);
  road('Via Roma','avenue',[[-2230,970],[-2230,1280],[-2490,1460],[-2630,1520]]);
  const enclaves=[];
  for(const [x,z,entry] of [[-5270,525,122],[-4410,2360,2104]]){
    const loop=road('Laurel Mews','street',Array.from({length:12},(_,k)=>
      [x+201*sin(k*zn/12),z-122*cos(k*zn/12)]),true);
    const approach=road('Cypress Gate','street',[[x,entry],[x,z-122]]);
    enclaves.push({x,z,loop,approach});
    trafficLoops.push({id:loop,n:3,v:10});
  }
  // Coordinates shared by the cut grass texture, pins and atlas. Each
  // quadratic runs from the tee, through a bend, to the putting green.
  const links=[
    [-4706,1491,-5020,1510,-5348,1386],[-5345,1460,-5070,1570,-4698,1569],
    [-4710,1651,-5075,1674,-5355,1570],[-5330,1776,-5030,1905,-4717,1879],
    [-4706,1966,-4970,1984,-5314,1870],[-5292,1967,-5010,2076,-4708,2064],
    [-4470,1452,-4355,1389,-4259,1357],[-4247,1440,-4357,1488,-4476,1530],
    [-4458,1635,-4355,1586,-4248,1524],[-4568,1865,-4336,1783,-4197,1685],
    [-4161,1778,-4359,1898,-4560,1960],[-4554,2072,-4280,2017,-4103,1890]
  ];
  const westEnd=roads.length;
  const freightStart=roads.length;
  const strips=[2760,4120].map((x,i)=>road(i?'18L / 36R':'18R / 36L','runway',[[x,-4260],[x,-2610]]));
  for(const x of [2890,3990])road('Taxiway','taxi',[[x,-4190],[x,-2680]]);
  for(const z of [-4190,-4040,-3550,-3040,-2680])road('Apron link','taxi',[[2760,z],[4120,z]]);
  for(const x of [3090,3690])road('Terminal Access','avenue',[[x,-3550],[x,-2800]]);
  const through=road('Hangar Row','street',[[2890,-3910],[3990,-3910]]);
  road('Departures','street',[[3090,-3324],[3690,-3324]]);
  const parking=road('Skypark Jump','avenue',[[3090,-3140],[3690,-3140]]);
  const service=road('Baggage Tunnel','avenue',[[3090,-3193],[3690,-3193]]);
  const skypark={x:3090,z:-3140,run:parking,bypass:service,tunnelZ:-3193,exit:3690,airport:true};
  garages.push(skypark);roads[parking].jump=skypark;roads[service].passage=skypark;
  paths[service].forEach(p=>p.arcade=p.x>3120&&p.x<3660);
  road('Dockside','avenue',[[4600,-560],[4600,1790]]);
  for(const z of [-560,550,1060,1450])road('Dock Access','street',[[z<0?4570:4290,z],[4600,z]]);
  for(const x of [3370,4100])road('Freight Road','street',[[x,-560],[x,1450]]);
  const slalom=road('Container Weave','street',[[3370,820],[3460,820],[3540,746],[3650,746],
    [3750,886],[3850,886],[3950,775],[4020,775],[4100,820]]);
  const under=road('Bonded Tunnel','avenue',[[3370,-300],[4100,-300]]);
  paths[under].forEach(p=>p.arcade=p.x>3430&&p.x<4040);
  road('South Yard','street',[[3370,1270],[3520,1270],[3690,1150],[3910,1320],[4100,1270]]);
  road('Crane Way','street',[[4100,330],[4600,330]]);
  road('Cargo Lane','street',[[4100,172],[4600,172]]);
  const freightEnd=roads.length;
  const wild=wildRoutes(road,roads);
  if(layoutOnly)return {splines:roads.map(r=>({points:r.path,marks:r.marks})),paved:id=>roads[id].kind!=='trail'};
  const districts=[
    ['Downtown',-640,-500,'Civic Jump 125 m south · Arbor Tunnel'],
    ['Palm Beach',-1680,walkZ(-1680),'Resort promenade · Sunbridge underpass'],
    ["Millionaire's Islands",1670,3920,'Yacht Basin · Pearl Causeway'],
    ['Neon District',850,1530,'Prism Jump 135 m south · Pulse Tunnel'],
    ['Arts Quarter',-2605,piazza,'Via Aurelia · sculpture gardens'],
    ['Port Solara',3410,820,'Container Weave · Dockside cranes'],
    ['International Airport',3025,-3300,'Departures · Skypark Jump · Hangar Row'],
    ['Laurel Park',-4656,1455,'Country Club Drive · Cypress gates'],
    ['Cypress Wetlands',870,-4910,'Heron Trail · Reed Channel'],
    ['Country Estates',-1210,-5400,'Vintner Lane · citrus groves'],
    ['Coastal Keys',380,5150,'Reef tunnels · Beacon Point'],
    ['Rockridge Heights',-3570,-4660,'Cloudline Drive · Falls Road']
  ];
  // Geographic bands define district boundaries for parcels and the HUD.
  function district(x,z){
    if(z>4840)return 10;
    if(z>3700)return 2;
    if(z>2440)return 1;
    if(z< -2220)return x< -2100?11:x<350?9:x<2350?8:6;
    if(x< -3220)return 7;
    if(x< -1510)return 4;
    if(x>1810)return 5;
    return z>880?3:0;
  }
  // Signed distances in metres. Inlets, tributaries and the two strings of
  // islands are cut into the terrain itself, independent of road elevations.
  const river=x=>-1510+185*sin(x/680)+92*cos(x/327);
  const keys=[[-3690,4860,240],[-2990,5310,356],[-1990,5400,310],[-1090,5260,245],
    [150,5150,410],[1150,5240,313],[2030,5280,245],[3120,5140,370],[4540,5290,641]];
  const pearls=[[-3370,4270,440],[-2490,4210,290],[-1520,4330,460],[-690,4490,248],
    [0,4500,270],[910,4410,280],[1780,4240,438],[2780,4150,437],[3500,3870,268]];
  function shore(x,z){
    let d=min(strand(x)-z,
      5360+212*sin(z/418)+131*cos(z/263)-x,x+5770+93*sin(z/384),z+5820+64*cos(x/263));
    if(x< -4800&&x> -5300&&z>1500&&z<2040){
      // Two long, shallow water hazards between adjacent fairways.
      for(const [u,v] of [[-5080,1584],[-5020,1927]]){
        const r=hypot((x-u)*.25,z-v-.17*(x-u));
        d=min(d,(r-13)*3);
      }
    }
    if(z>3100){
      const sx=x+44*sin(z/115+x/146),sz=z+52*cos(x/185+z/245);
      for(const [a,b,r] of pearls)d=max(d,r*1.09-hypot(sx-a,(sz-b)*1.16));
      for(const [a,b,r] of keys)d=max(d,r*1.21-hypot(sx-a,(sz-b)*1.14));
      d+=(23*sin(z/39+x/57)+15*cos(x/34-z/83))*smooth((z-3660)/230);
    }
    if(z>3650&&z<5200){
      // Leave a channel around the three private estate gardens.
      for(const [a,b,r] of islets){
        if(abs(z-b)>r+86||abs(x-a)>r+86)continue;
        const bank=r-hypot(x-a,z-b);
        d=max(bank,min(d,-bank-58));
      }
      if(x>1420&&x<2010&&z<4000){
        // Dredge a rectangular inlet. The quay wall meets the road shoulder.
        d=min(d,max(z-3896,1510-x,x-1930,3720-z)*3);
      }
    }
    if(z<3100&&x>1150){
      d=min(d,max(abs(x-1930-112*sin(z/510))-137,-1630-z),
        max(abs(z-535)-104,1930-x,x-3280),max(abs(z-1950)-114,1850-x,x-2770));
      if(x>3910&&z>0&&z<1890)d=min(d,max(4670-x,abs(z%480-240)-108));
    }
    if(x> -3250&&z<0)d=min(d,max(abs(z-river(x))-93,-2880-x));
    if(x>0&&x<2700&&z< -2540){
      const r=hypot((x-1330)/990,(z+4070)/1180);
      d=min(d,580*(r-.64)+84*sin(x/101)+70*cos(z/119)+58*sin((x+z)/232));
    }
    return d;
  }
  function upland(x,z){
    const u=(x+3280)/1460,v=(z+4190)/1090;
    return 326*exp(-u*u-v*v)+134*exp(-((u+1.2)**2+(v+.54)**2)*1.8)
      +85*exp(-((u-1.21)**2+(v-.4)**2)*2.1);
  }
  // Flat apron and quay datums fade into the existing approach roads.
  function platform(x,z){
    if(x>2450&&x<4490&&z< -2350&&z> -4520)return smooth(min(x-2450,4490-x,z+4520,-2350-z)/140);
    if(x>3100&&x<4920&&z> -1110&&z<2010)return smooth(min(x-3100,4920-x,z+1110,2010-z)/130);
    return 0;
  }
  function natural(x,z){
    const hill=x<250&&z< -700?upland(x,z)*smooth((-z-700)/1250)*smooth((250-x)/650):0;
    const roll=sin(x/520)*cos(z/411)+.46*cos(x/249+z/190);
    const y=max(3.5,6.7+(1.55+smooth((-x-1730)/1840)*smooth((2800-z)/920)*3.25)*roll+hill);
    return nt(y,z< -2200?8:5.6,platform(x,z));
  }
  for(const t of wild.terraces)t.y=natural(t.x,t.z+(t.type==='view'?0:38));
  function base(x,z){
    let y=natural(x,z);
    if(z< -3100&&x<0)for(const t of wild.terraces){
      const d=max(abs(x-t.x)-43,abs(z-t.z)-46);
      if(d<64)y=nt(t.y,y,smooth(d/64));
    }
    return y;
  }
  function lakeLevel(x,z){
    if(x< -3580&&z< -3180)for(const l of wild.lakes){
      if(abs(x-l.x)<l.rx*1.21&&abs(z-l.z)<l.rz*1.21)return l.y;
    }
    return 0;
  }
  // Trails pass below the mountain lakes, so only the basin itself is water.
  function flooded(x,z,y){
    const lake=x< -3580&&z< -3180&&wild.lakes.find(l=>hypot((x-l.x)/l.rx,(z-l.z)/l.rz)<1.15);
    return y<(lake?lake.y:0)-.35;
  }
  for(let j=0,k=0;j<=size;j++)for(let i=0;i<=size;i++,k++){
    const x=i*step-edge,z=j*step-edge,d=shore(x,z),h=base(x,z);
    const folds=sin(x/140+cos(z/67))*cos(z/83)+.32*sin(x/34+z/51)+.16*cos(z/19-x/21);
    const land=h+(1-platform(x,z))*folds*(.49+min(23,h*.09));
    const sand=z>3100?d*(z<3760?.044:.067)+max(0,d-83)*.074:d*.143+max(0,d-68)*.55;
    if(x>=4630&&z>=0&&z<1900&&abs(z%480-240)<=110){
      // Cut a steep quay face on the exact shoreline grid line.
      height[k]=x<=4670?5.6:-10;
      continue;
    }
    height[k]=d<0?max(-26,d*.16):min(land,sand);
    if(z< -3100&&x<0)for(const t of wild.terraces){
      const dist=max(abs(x-t.x)-43,abs(z-t.z)-46);
      if(dist<35)height[k]=nt(t.y-.16,height[k],smooth(dist/35));
    }
    if(x< -3500&&z< -3100)for(const l of wild.lakes){
      const a=(x-l.x)/l.rx,b=(z-l.z)/l.rz;
      if(abs(a)>1.65||abs(b)>1.65)continue;
      const r=hypot(a+.062*sin(b*6),b+.051*sin(a*7)+.03*cos(a*13));
      const basin=l.y+pe((r-.94)*74,-19,6);
      height[k]=nt(basin,height[k],smooth((r-1.19)/.38));
    }
  }
  // Encode independent grades before cutting road beds. Lowland crossings
  // use the same datum, so intersecting streets do not form steps.
  function grade(id,x,z){
    const y=base(x,z);
    if(id===quay&&x>1510&&x<1940&&z<3960)return 5.8;
    if(id===seafront||roads[id].name==='Beach Access'){
      const ramp=id===seafront?smooth((x+4270)/445)*smooth((3500-x)/308):smooth((z-walkZ(x)+128)/128);
      return nt(y,3.25+.25*sin(x/290),ramp);
    }
    if(id===cross)return y+13*(1-smooth((min(abs(x+3600),abs(x-3240))-58)/308));
    if(id===coast)return y+24*(1-smooth((abs(z-4000)-94)/440));
    if(id===tunnel&&x< -1900){
      const t=pe((x+3870)/1520);
      return nt(y,nt(base(-3870,-3900),base(-2350,-3900),t),
        smooth((x+4060)/270)*smooth((-x-2160)/270));
    }
    return y;
  }
  const bed=new Float32Array(height.length);bed.fill(Infinity);
  const closest=new Float32Array(height.length);closest.fill(Infinity);
  for(const road of roads){
    const {path,width,id}=road;
    for(const p of path){
      p.y=grade(id,p.x,p.z);
      p.tube=id===tunnel&&p.x> -3840&&p.x< -2400;
      // A pair of open-sided vaulted tunnels on the island motorway.
      p.reef=id===coast&&p.z>4900&&(p.x>850&&p.x<1120||p.x>2810&&p.x<3060);
      p.gallery=road.name==='Estate Parkway'&&p.z> -3340&&p.z< -2710;
      p.high=id===coast&&abs(p.z-walkZ(0))<49||id===cross&&min(abs(p.x+3600),abs(p.x-3240))<348;
      p.bridge=!p.tube&&!p.reef&&(p.high||shore(p.x,p.z)<44||id===coast&&abs(p.z-4000)<518);
    }
    // Limit passes propagate through the tight mountain bends in both directions.
    for(const dir of [1,-1])for(let i=dir>0?1:path.length-2;i>=0&&i<path.length;i+=dir){
      const p=path[i],q=path[i-dir],lim=(dir>0?q:p).len*(road.kind==='trail'?.32:.205);
      p.y=pe(p.y,q.y-lim,q.y+lim);
    }
    for(let i=0;i<path.length-1;i++){
      const a=path[i],b=path[i+1],dx=b.x-a.x,dz=b.z-a.z,inv=1/(a.len*a.len);
      const seg={a,b,dx,dz,inv,road};
      const reach=width+14;
      for(let u=floor((a.x-reach)/64);u<=floor((a.x+reach)/64);u++)
        for(let v=floor((a.z-reach)/64);v<=floor((a.z+reach)/64);v++){
          const key=cell(u,v);
          if(!bins.has(key))bins.set(key,[]);
          bins.get(key).push(seg);
        }
    }
  }
  // Turnouts on a steep slope need a common level across the full width
  // of the junction, even where the two spline sample intervals differ.
  const pads=new Map();
  for(const road of roads.slice(wild.first))for(const p of road.path){
    const hit=locate(p.x,p.z,p.y,0,road.id);
    if(!hit||abs(p.y-hit.y)>4)continue;
    const other=hit.road,key=min(road.id,other.id)+roads.length*max(road.id,other.id);
    let sites=pads.get(key);
    if(!sites)pads.set(key,sites=[]);
    const found=sites.find(q=>hypot(q.x-p.x,q.z-p.z)<52);
    if(found&&hit.d>=found.d)continue;
    const site=found||{};
    Object.assign(site,{x:p.x,z:p.z,d:hit.d,y:(p.y+hit.y)/2,road,other});
    if(!found)sites.push(site);
  }
  // Extend the common landing only as far as necessary. Propagate upper
  // and lower bounds along each approach to respect its grade limit.
  const approaches=new Map();
  for(const sites of pads.values())for(const {x,z,y,road,other} of sites){
    const radius=2*Math.max(road.width,other.width)+3.5;
    for(const r of [road,other]){
      if(!approaches.has(r))approaches.set(r,new Map());
      const limits=approaches.get(r);
      for(const [i,p] of r.path.entries()){
        if(abs(p.x-x)>radius||abs(p.z-z)>radius||hypot(p.x-x,p.z-z)>radius)continue;
        limits.set(i,y);
      }
    }
  }
  for(const [r,limits] of approaches){
    const {path}=r,gradeMax=r.kind==='trail'?.32:.205;
    for(const dir of [1,-1]){
      let lo=-Infinity,hi=Infinity;
      for(let i=dir>0?0:path.length-1;i>=0&&i<path.length;i+=dir){
        const p=path[i];
        if(limits.has(i))lo=hi=limits.get(i);
        p.y=pe(p.y,lo,hi);
        const gap=(dir>0?p.len:path[i-1]?.len)*gradeMax;
        lo-=gap;hi+=gap;
      }
    }
  }
  for(const road of roads){
    const {path,width,id}=road;
    for(let i=0;i<path.length-1;i++){
      const a=path[i],b=path[i+1],dx=b.x-a.x,dz=b.z-a.z,inv=1/(a.len*a.len);
      if(a.high||a.tube&&a.x> -3750&&a.x< -2490)continue;
      const ix=Math.round((a.x+edge)/step),iz=Math.round((a.z+edge)/step);
      // Grade landward terraces before rasterising the pavement. Only
      // cut high ground, so the sand, docks and water stay at sea level.
      const bench=id===seafront?75:id===quay?58:0;
      const range=bench?10:4;
      for(let j=iz-range;j<=iz+range;j++)for(let k=ix-range;k<=ix+range;k++){
        const x=k*step-edge-a.x,z=j*step-edge-a.z,t=pe((dx*x+dz*z)*inv);
        const r=(x-t*dx)**2+(z-t*dz)**2;
        if(bench&&r<(width+bench)**2){
          const key=j*stride+k;
          const fade=smooth((Math.sqrt(r)-width-bench+13)/13);
          height[key]=min(height[key],nt(a.y-.35,height[key],fade));
        }
        if(r>(width+24)**2)continue;
        const dist=Math.sqrt(r)-width,index=j*stride+k;
        if(dist>=closest[index])continue;
        closest[index]=dist;
        const y=nt(a.y,b.y,t)-.16;
        const target=nt(y,bench?min(height[index],y):height[index],smooth((dist-8)/16));
        bed[index]=a.bridge?min(height[index],target):target;
      }
    }
  }
  for(let i=0;i<height.length;i++)if(Number.isFinite(bed[i]))height[i]=bed[i];
  // At a steep switchback two beds can meet inside a single terrain
  // triangle. Clip the supporting corners to the road's local tangent plane.
  for(const {path,width} of roads.slice(wild.first))for(const [i,p] of path.entries()){
    if(p.bridge)continue;
    const u=Math.round((p.x+edge)/step),v=Math.round((p.z+edge)/step);
    const dx=sin(p.h),dz=-cos(p.h);
    const next=path[i+1]||path[i-1];
    const slope=(next.y-p.y)/(p.len||-next.len);
    for(let j=v-2;j<=v+2;j++)for(let k=u-2;k<=u+2;k++){
      const x=k*step-edge-p.x,z=j*step-edge-p.z;
      const along=x*dx+z*dz,side=abs(x*dz-z*dx);
      if(abs(along)>11||side>width+11)continue;
      const key=j*stride+k;
      height[key]=min(height[key],p.y+slope*along-.17);
    }
  }
  function ground(x,z){
    const u=pe((x+edge)/step,0,size-.00001),v=pe((z+edge)/step,0,size-.00001);
    const i=floor(u),j=floor(v),a=u-i,b=v-j,k=i+j*stride;
    return a+b<=1?height[k]*(1-a-b)+height[k+1]*a+height[k+stride]*b:
      height[k+stride+1]*(a+b-1)+height[k+1]*(1-b)+height[k+stride]*(1-a);
  }
  // Limit only the terrain triangles that actually pierce the road ribbon.
  // Split the correction by barycentric weight so the verges retain their
  // shape. Leave the upper portal surface and grade-separated roads intact.
  function clearBed(x,z,y){
    const u=(x+edge)/step,v=(z+edge)/step,i=floor(u),j=floor(v);
    let b=u-i,c=v-j,k=i+j*stride,d=1;
    if(b+c>1){k+=stride+1;b=1-b;c=1-c;d=-1}
    const a=1-b-c,m=k+d,n=k+d*stride;
    const excess=height[k]*a+height[m]*b+height[n]*c-y+.07;
    if(excess<=0)return;
    const cut=excess/(a*a+b*b+c*c);
    height[k]-=cut*a;height[m]-=cut*b;height[n]-=cut*c;
  }
  for(const {path,width} of roads)for(let i=0;i<path.length;i++){
    const p=path[i],q=path[i+1]||p;
    if(p.tube||p.high)continue;
    const a=cos(p.h),b=sin(p.h),c=cos(q.h),d=sin(q.h);
    const n=Math.ceil(width/2);
    for(let j=-n;j<=n;j++){
      const r=j*width/n,x=p.x+r*a,z=p.z+r*b;
      clearBed(x,z,p.y);
      if(!q.tube&&!q.high)clearBed((x+q.x+r*c)/2,(z+q.z+r*d)/2,(p.y+q.y)/2);
    }
  }
  // Match a tyre to a continuous deck, taking height into account at flyovers.
  function locate(x,z,ref,margin=0,exclude=-1){
    const list=bins.get(cell(floor(x/64),floor(z/64)));
    let best=Infinity,hit;
    if(list)for(const seg of list){
      const {a,b,dx,dz,inv,road}=seg;
      if(road.id===exclude)continue;
      const u=x-a.x,v=z-a.z,t=pe((dx*u+dz*v)*inv),r=(u-t*dx)**2+(v-t*dz)**2;
      if(r>(road.width+margin)**2)continue;
      const y=nt(a.y,b.y,t),gap=Number.isFinite(ref)?abs(ref-y):0;
      if(gap>4&&(a.high||a.tube||a.bridge&&ground(x,z)>y+4))continue;
      const score=r+gap*gap*5;
      if(score>=best)continue;
      best=score;hit={a,road,t,y,d:Math.sqrt(r),side:(u*dz-v*dx)/a.len};
    }
    return hit;
  }
  for(const {path,id} of roads)for(const p of path){
    const other=locate(p.x,p.z,p.y,5,id);
    p.junction=other&&abs(other.y-p.y)<2?pe((other.d-other.road.width-1)/4):1;
  }
  // Frontages follow spline distance. Keep the walk out of intersections,
  // bridge abutments and ramps. Both the tyre query and ribbon use this flag.
  for(const g of garages){
    const base=locate(g.x+22,g.z).y+.045;
    g.profile=[[22,0],[64,6.4],[102,6.4],[144,12.8],[200,12.8],[207,13.2],[220,16.25]].map(([u,h])=>[u,base+h]);
  }
  for(const g of wild.jumps){
    g.profile=[[0,0],[13,.6],[28,2.95],[46,7.7]].map(([u,h])=>[u,locate(g.x+u,g.z).y+.045+h]);
  }
  function deck(g,x){
    const u=x-g.x;
    if(u<g.profile[0][0]||u>g.profile.at(-1)[0])return;
    for(let i=1;i<g.profile.length;i++){
      const [b,h]=g.profile[i],[a,y]=g.profile[i-1];
      if(u<=b)return nt(y,h,(u-a)/(b-a));
    }
  }

  for(const road of roads){
    const {id,path,name}=road;
    if(road.jump||road.passage)continue;
    if(id>=freightStart&&id<freightEnd||id===airport||id===port||['Terminal Drive','Jetway','Pier Road'].includes(name)){
      for(const p of path)p.street='freight';
      continue;
    }
    const grid=['Civic Quarter','Mirage','Promenade','River Avenue','Garden Walk','Lido Boulevard','Crown Avenue','Club Row','North Quay'].includes(name);
    const express=id===cross||id===coast;
    const strip=['Palm Promenade','Yacht Basin','Pearl Causeway','Pearl Crescent','Private Drive','Resort Row','Ocean Drive','Beach Access','Cape Loop','Beacon Point'].includes(name);
    const west=['Arts Quarter','Gallery Walk','Laurel Crescent','Garden Terrace','Villa Verde','Country Club Drive','Banyan Lane'].includes(name)||id>=westStart&&id<westEnd;
    if(!grid&&!express&&!strip&&!west)continue;
    for(let i=0;i<path.length-1;i++){
      const a=path[i],b=path[i+1];
      if(a.bridge||b.bridge||a.high)continue;
      if(west){
        if(name==='Villa Verde'&&a.z<0||a.z>2440||a.x> -1420)continue;
        a.street='west';
      }else if(strip){
        if(a.z<2450)continue;
        a.street='shore';
      }else{
        if(express&&(abs(a.x)>1500||a.z< -1940||a.z>2200))continue;
        a.street=a.z>=880?'mirage':'civic';
      }
      const gap=strip||west?6:1.5;
      if(!locate(a.x,a.z,a.y,gap,id)&&!locate(b.x,b.z,b.y,gap,id))a.walk=true;
      if(grid||west&&id<westStart){
        const branch=locate(a.x,a.z,a.y,14,id);
        if(branch)a.crossing=branch.d-branch.road.width;
      }
    }
  }
  function paving(x,z){
    if(z< -3150&&x< -2000&&wild.terraces.some(t=>t.type==='view'&&hypot(x-t.x,z-t.z)<31))return true;
    if(x>2910&&x<3970&&z> -4110&&z< -2660||x>3290&&x<4670&&z> -874&&z<1810)return true;
    return x> -3070&&x< -1760&&abs(z)<1020||abs(x)<1336&&z> -1050&&z<2140||abs(x)<1370&&abs(z+1940)<66;
  }
  function sidewalk(x,z,ref){
    const hit=locate(x,z,ref,8);
    if(hit?.a.walk&&hit.d>hit.road.width)return hit.y+.115;
  }
  function sample(x,z,ref){
    const hit=locate(x,z,ref);
    if(hit?.road.jump){
      const h=deck(hit.road.jump,x);
      if(h!=null&&(ref==null||ref>h-2.1))return h;
    }
    return hit?hit.y:sidewalk(x,z,ref)??ground(x,z);
  }
  function surface(x,z,ref){
    const hit=locate(x,z,ref);
    if(hit)return hit.road.kind==='trail'?1:0;
    if(paving(x,z)||sidewalk(x,z,ref)!=null)return 0;
    const y=ground(x,z);
    return y<(z>3100?4:3)?2:y>146?3:4;
  }
  function nearest(x,z,id=-1){
    let best=Infinity,spot;
    for(const road of roads){
      if(id>=0&&road.id!==id)continue;
      for(const p of road.path){
        const d=(x-p.x)**2+(z-p.z)**2;
        if(d<best){best=d;spot=p}
      }
    }
    return spot;
  }
  function constrain(s,radius){
    const hit=locate(s.x,s.z,s.y,4);
    if(!hit)return false;
    const ramp=hit.road.jump&&deck(hit.road.jump,s.x)!=null;
    if(!ramp&&!hit.a.arcade&&(hit.a.junction<.9||!(hit.a.bridge||hit.a.tube||hit.a.gallery||hit.a.reef)))return false;
    const over=abs(hit.side)+radius+.28-hit.road.width;
    if(over<=0)return false;
    const push=Math.sign(hit.side)*(over+.02);
    s.x+=cos(hit.a.h)*push;s.z+=sin(hit.a.h)*push;
    return true;
  }
  // The cut beneath each portal stays clear until the terrain is above
  // the tunnel roof. Keep the hiking trail over the centre of the ridge.
  function tunnelCut(x,z){
    if(abs(z+3900)>10||x< -3840||x> -2400)return false;
    // A cell can straddle the cut even when its centre is above the roof.
    const low=min(ground(x-5,z-5),ground(x+5,z-5),ground(x-5,z+5),ground(x+5,z+5));
    return low<grade(tunnel,x,-3900)+13;
  }
  const stops=districts.map(([name,x,z,desc],i)=>{
    const approach=i===11?'Cloudline Drive':i===9?'Vintner Lane':null;
    return {...nearest(x,z,approach?roads.find(r=>r.name===approach).id:-1),name,desc};
  });
  return {region:solaraRegion,solara:true,isle:true,edge,span,step,size,stride,height,roads,paths,stops,
    wild,lakeLevel,flooded,strips,through,slalom,under,skypark,circles,piazza,arcade,enclaves,links,ground,sample,locate,surface,nearest,constrain,garages,deck,paving,tunnelCut,district,trafficLoops,shore,ring,cross,coast,tunnel,summit,beach,seafront,quay,islets,
    cards:[],service:()=>false,paved:i=>roads[i].kind!=='trail'};
}
