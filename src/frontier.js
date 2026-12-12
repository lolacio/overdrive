// All coordinates in metres. The first route is a closed traffic loop.
// Additional routes share control points at junctions. Asphalt comes first.
const frontierRegions=[
  {
    name:'Emerald Hills',size:5000,city:[-780,1340],paved:6,sky:0x348cd5,haze:0xc9e3ec,
    tires:'Trail',ground:['Asphalt','Gravel','Mud','Rock','Grass'],
    trial:'Clocktower Run',places:[
      ['Kingsbridge',-1080,1340,0,'Market street · clock tower'],
      ['Greenfield Valley',1120,1450,0,'Vineyards and hillside barns'],
      ['Highland Pass',-1220,-1740,0,'Cliff galleries and switchbacks'],
      ['Pinewood Forest',-1490,-520,6,'Logging tracks · rally stage'],
      ['Silver Lake',390,250,1,'Lake road · fishing village'],
      ['Crown Circuit',1650,-460,4,'Pit straight · grandstands'],
      ['Windmill Ridge',1080,-1370,0,'Turbines and valley views'],
      ['Station Garage',-1080,1440,-1,'Drive east up two ramps to jump']
    ],
    routes:[
      [[-1080,1340],[-780,1340],[-480,1340],[180,1520],[560,1790],[1120,1450],[1750,1600],[2160,1180],[2010,370],[1810,0],[1780,-910],[1080,-1370],[640,-1860],[20,-2110],[-460,-1990],[-810,-1420],[-1270,-1280],[-1380,-1460],[-940,-1610],[-1220,-1740],[-1780,-1810],[-2120,-1270],[-1940,-830],[-2120,-260],[-1960,520],[-1580,950]],
      [[-1960,520],[-1360,310],[-670,600],[-80,400],[390,250],[650,-200],[1050,-400],[1810,0]],
      [[-780,1340],[-670,600],[-900,30],[-790,-520],[-1060,-910],[-1270,-1280]],
      [[1120,1450],[780,980],[390,250],[950,110],[1320,350],[2010,370]],
      [[1810,0],[1550,-110],[1650,-460],[1400,-620],[1270,-300],[1120,-630],[1440,-910],[1780,-910],[2110,-790],[2220,-390],[1950,-340],[1810,0]],
      [[1080,-1370],[580,-1260],[210,-950],[-390,-1050],[-790,-520]],
      [[-1940,-830],[-1490,-520],[-1670,-90],[-1360,310],[-1320,790],[-1580,950]],
      [[-810,-1420],[-390,-1050],[-380,-580],[-790,-520],[-1490,-520]],
      [[-480,1340],[120,940],[780,980],[1270,740],[1750,1600]],
      [[640,-1860],[580,-1260],[820,-720],[650,-200]],
      [[-1080,1340],[-1450,1730],[-1060,2050],[-390,1940],[180,1520]],
      [[-2120,-1270],[-1590,-1020],[-1060,-910],[-780,-90],[-900,30],[-1360,310]],
      [[-80,400],[-540,830],[-670,600],[-1330,850],[-1960,520]],
      [[-390,1940],[-276,1830],[120,940]]
    ]
  },
  {
    name:'Black Ice',size:5000,city:[520,1600],paved:6,sky:0x4779ae,haze:0xc1daee,
    tires:'Winter',ground:['Asphalt','Packed snow','Ice','Rock','Deep snow'],
    trial:'Polar Express',places:[
      ['Frosthaven',220,1600,0,'Nordic waterfront · market district'],
      ['Glacier Peak',-320,-2050,0,'Summit hairpins · high exposure'],
      ['Frozen Lake',-1250,425,6,'Low grip · ice circuit'],
      ['Summit Resort',1020,-980,1,'Cableway · alpine lodges'],
      ['Northport',1750,1150,0,'Container harbor · sea cranes'],
      ['White Forest',-1760,-740,7,'Timber road · deep snow'],
      ['Aurora Highway',-1890,1600,0,'Fjord crossing · coastal viaduct'],
      ['Polar Garage',220,1700,-1,'Third-floor jump · approach from west']
    ],
    routes:[
      [[220,1600],[520,1600],[820,1600],[1270,1400],[1750,1150],[2050,720],[1870,40],[2160,-710],[1830,-1320],[1120,-1730],[710,-2020],[350,-1800],[740,-1510],[180,-1580],[-320,-2050],[-780,-1870],[-430,-1550],[-940,-1320],[-1220,-1660],[-1910,-1720],[-2180,-1220],[-2050,-450],[-2210,430],[-1890,1600],[-1380,1880],[-520,1790]],
      [[520,1600],[480,970],[180,480],[540,80],[940,-280],[680,-600],[1020,-980],[1510,-770],[1830,-1320]],
      [[-2050,-450],[-1410,-240],[-690,-310],[70,-680],[680,-600]],
      [[-520,1790],[-390,1150],[-630,530],[-480,90],[-690,-310],[-940,-1320]],
      [[1870,40],[1420,-130],[940,-280],[1240,450],[1750,1150]],
      [[-2210,430],[-1850,1010],[-1140,1250],[-390,1150],[480,970],[1270,1400]],
      [[-630,530],[-930,690],[-1250,425],[-1390,740],[-1730,530],[-1640,180],[-1150,110],[-940,270],[-630,530]],
      [[-2180,-1220],[-1760,-740],[-1320,-920],[-1410,-240],[-1640,180]],
      [[-940,-1320],[-140,-1260],[70,-680],[540,80],[-480,90],[-940,270]],
      [[1020,-980],[1410,-430],[2160,-710],[1760,-260],[1870,40]],
      [[-1140,1250],[-1390,740],[-1850,1010],[-1890,1600]],
      [[-430,-1550],[-140,-1260],[740,-1510],[1020,-980]],
      [[180,480],[760,600],[1240,450],[1550,840],[1270,1400]]
    ]
  },
  {
    name:'Paradise Island',size:6000,city:[770,1340],paved:8,sky:0x0b94e5,haze:0xffeed0,
    tires:'Trail',ground:['Asphalt','Dirt','Sand','Lava rock','Jungle'],
    trial:'Neon Launch',places:[
      ['Ocean City',470,1340,0,'Hotel district · rooftop stunt'],
      ['Sunset Blvd',-530,1790,0,'Beach clubs · palm promenade'],
      ['Millionaire Hills',1790,-520,0,'Cliff villas · ocean outlook'],
      ['Emerald Jungle',-1490,-920,8,'Rainforest tracks · temple ruins'],
      ['Volcano Ridge',-150,-1760,0,'Caldera switchbacks'],
      ['Royal Marina',1690,990,0,'Yacht harbor · boardwalk'],
      ['Island Airport',-2100,800,4,'Runway · drag strip'],
      ['Coral Islands',2380,2230,5,'Ocean crossing · lighthouse']
    ],
    routes:[
      [[470,1340],[770,1340],[1070,1340],[1690,990],[2010,370],[1790,-520],[1930,-1090],[1480,-1510],[770,-1830],[400,-1560],[610,-1230],[90,-1340],[-150,-1760],[-640,-1470],[-390,-1090],[-980,-1290],[-1610,-1720],[-2070,-1160],[-2220,-400],[-2100,800],[-1750,1260],[-1150,1360],[-530,1790],[10,1660]],
      [[-2220,-400],[-1690,-90],[-980,-190],[-540,160],[130,60],[730,230],[1160,-110],[1790,-520]],
      [[770,1340],[730,800],[340,550],[130,60],[470,-380],[190,-730],[-390,-1090]],
      [[1690,990],[1280,600],[1160,-110],[1040,-660],[610,-1230]],
      [[-2100,800],[-1680,800],[-1240,800],[-900,800],[-710,590],[-1210,430],[-1900,440],[-2100,800]],
      [[1070,1340],[1520,1560],[1950,1950],[2380,2230],[2690,1860],[2530,1270],[2240,1030],[1690,990]],
      [[-1750,1260],[-2030,1740],[-2440,2090],[-2100,2450],[-1480,2400],[-530,1790]],
      [[-530,1790],[-390,1100],[-710,590],[-540,160],[-320,-570],[-980,-1290]],
      [[-2070,-1160],[-1490,-920],[-1780,-550],[-1690,-90],[-1250,60],[-1210,430]],
      [[-980,-190],[-1230,-710],[-1490,-920],[-980,-1290],[-700,-820],[-320,-570],[190,-730]],
      [[-1610,-1720],[-1330,-2050],[-720,-2030],[-150,-1760],[230,-2080],[770,-1830]],
      [[1480,-1510],[1310,-1030],[1040,-660],[470,-380],[730,230],[1280,600]],
      [[-390,1100],[-40,820],[340,550],[-150,390],[-540,160]],
      [[2010,370],[1590,280],[1790,-520],[1550,-810],[1930,-1090]],
      [[-1150,1360],[-1050,1090],[-1240,800],[-1460,280],[-980,-190]],
      [[-2070,-1160],[-1770,-1250],[-1610,-1720],[-1420,-1330],[-1490,-920]],
      [[-320,-570],[50,-340],[470,-380],[730,-810],[610,-1230],[850,-1450],[1480,-1510]],
      [[-2100,2450],[-1800,2140],[-2030,1740],[-1390,1580],[-1050,1090]],
      [[-390,-1090],[-20,-1070],[-320,-570],[-540,-380],[-980,-190]]
    ]
  }
];
function frontierLayout(region){
  const [cx,cz]=region.city,grid=[];
  for(let z=-200;z<=200;z+=100)if(z)grid.push([[-360,z],[360,z]]);
  for(const x of [-360,-240,-120,120,240,360])grid.push([[x,-200],[x,200]]);
  const routes=region.routes.concat(grid.map(pair=>pair.map(([x,z])=>[x+cx,z+cz])));
  routes[0]=[...routes[0].slice(0,3),[cx+394,cz],...routes[0].slice(3),[cx-394,cz]];
  const paved=i=>i<region.paved||i>=region.routes.length;
  return {routes,paved};
}
function frontierLand(region){
  const [cx,cz]=region.city,ice=region===frontierRegions[1],isle=region===frontierRegions[2];
  const {sin,cos,hypot,min,max}=Math;
  const hill=(x,z)=>Math.exp(-x*x-z*z);
  const town=(x,z)=>ff(1-max(Math.abs(x-cx)-400,Math.abs(z-cz)-235)/270);
  const lake=(x,z)=>ice?hypot((x+1230)/564,(z-429)/380):hypot((x+50)/615,(z+150)/436);
  const coast=(x,z)=>isle?max(
    (1-hypot(x/2130,(z+90)/1970))*1850+65*cos(x/171+z/231)+49*sin(z/103-x/244),
    390-hypot(x-2390,z-2100),325-hypot(x+2120,z-2270),280-hypot(x-2500,z-1200),
    min(355-Math.abs(z-750),800-Math.abs(x+1430))):
    ice?1770-z+149*sin(x/319)-340*hill((x-1790)/410,(z-1460)/420):420*(lake(x,z)-1);
  function profile(x,z){
    const surf=coast(x,z),wave=sin(x/247+z/303)*12+8*cos(z/151-x/420)+4*sin(x/78+z/98);
    let y;
    if(isle){
      y=min(35,5+surf*.097)+567*hill((x+30)/1040,(z+1540)/1040)+115*hill((x-1600)/586,(z+650)/800);
      const inland=max(surf,1480-hypot(x,z+1540));
      y=(y+wave)*ff(inland/330)+min(8,.12*inland)*(1-ff(inland/330));
    }else if(ice){
      y=12+757*ff((1050-z)/2950)*(.62+.38*hill(x/1450,(z+1880)/2010))+wave;
      y=13+(y-13)*ff((lake(x,z)-1)/1.38);
      y=min(y,surf*.28);
    }else{
      y=55+454*hill((x+1310)/1260,(z+1660)/1300)+160*hill((x-1060)/1000,(z+1640)/930)+wave;
      y=min(y,surf*.24);
    }
    if(isle){
      const runway=ff(1-max(Math.abs(x+1490)-625,Math.abs(z-800)-87)/204);
      y=nt(y,14,runway);
    }
    return nt(max(-26,y),isle?8:ice?17:52,town(x,z));
  }
  const dune=(x,z)=>ice?ff((1.02-lake(x,z))*12):isle?ff(1-coast(x,z)/94):ff((z+1340)/470)*ff((-x-780)/660)*ff((240-z)/520);
  const stone=(x,z)=>ff((profile(x,z)-(isle?200:ice?490:285))/105);
  function build(height,lanes,projection,size,step,edge){
    const stride=size+1;
    for(let j=0;j<=size;j++)for(let i=0;i<=size;i++){
      const x=i*step-edge,z=j*step-edge,k=j*stride+i;
      const paved=lanes[k*4+1],trail=lanes[k*4+3],d=min(paved-6.8,trail-4.6);
      const fold=sin(x/53+cos(z/75))*cos(z/52)+.42*sin(x/25+z/37)+.18*cos(z/12+x/20);
      const wild=ff((d-1)/34)*(1-town(x,z))*(ice?1-dune(x,z):1);
      const natural=profile(x,z);
      let base=natural;
      if(paved<25){
        const a=projection[k*2],b=projection[k*2+1];
        base=nt(natural,profile(a,b),.89*ff((25-paved)/15));
      }
      // Coastal roads are raised causeways. Leave a shallow beach on either side.
      height[k]=max(base+wild*fold*(2+ff(natural/240)*11)*ff(natural/25),
        5-31*ff((d-7)/18));
    }
    // Shape a sun terrace for the ski lodges ahead of the pass.
    if(ice)for(let j=0;j<=size;j++)for(let i=0;i<=size;i++){
      const x=i*step-edge,z=j*step-edge,k=j*stride+i;
      const pad=ff((370-hypot(x-1110,z+932))/260);
      height[k]=nt(height[k],417+.023*(x-1110),pad);
    }
    // Ease the steepest approaches before rendering or sampling the mesh.
    for(let pass=0;pass<12;pass++)for(const dir of [1,-1]){
      const start=dir===1?0:size,limit=dir===1?size+1:-1;
      for(let j=start;j!==limit;j+=dir)for(let i=start;i!==limit;i+=dir){
        const k=j*stride+i;
        if(i===start||j===start||i===size-start||pass>1&&lanes[4*k+1]>15&&lanes[4*k+3]>11)continue;
        const rise=step*(lanes[4*k+1]<15?.23:lanes[4*k+3]<11?.298:.63);
        const cap=min(height[k-dir]+rise,height[k-dir*stride]+rise,
          height[k-dir*stride-1]+rise*1.414,height[k-dir*stride+1]+rise*1.414);
        height[k]=min(height[k],max(5,cap));
      }
    }
  }
  return {ice,isle,cx,cz,dune,stone,coast,town,build};
}
function frontierDetails(w,region){
  const {cx,cz,isle,ice}=w;
  const stops=region.places.map(([name,x,z,road,desc])=>{
    const point=w.nearest(x,z,road);
    return {...point,name,desc,road,y:w.sample(point.x,point.z)};
  });
  const cards=[],trial=[],bends={};
  for(const [i,path] of w.paths.slice(0,region.routes.length).entries()){
    const count=(isle?40:30),base=region.routes.length;
    for(let j=i;j<count;j+=base){
      const point=path[Math.floor(path.length*(.19+.29*Math.floor(j/base)))];
      cards.push([point.x,point.z,region.name+' #'+(cards.length+1)]);
    }
  }
  // Two separate climbs, level landings, then a short kicker over the exit.
  const deck=(x,z)=>{
    const t=x-cx+108;
    if(t<0||t>202||Math.abs(z-cz-100)>7.5)return 0;
    return 5.4*ff(t/60)+5.4*ff((t-82)/60)+.0075*Math.max(t-182,0)**2;
  };
  for(const [x,z,b,d] of [[-135,100],[-44,100],[65,100],[190,100],[360,31,360,100],
    [360,-146],[233,-200,360,-200],[-120,-200],[-360,-84,-360,-200],[-360,121],[-208,200,-360,200],[140,200],[320,200]]){
    if(b!=null)bends[trial.length]=[cx+b,cz+d];
    trial.push([cx+x,cz+z]);
  }
  // Every sprint starts with the launch. The finish then follows a
  // different stretch of the region's highway, including its climbing turns.
  if(!isle){
    trial.pop();trial.pop();
    trial.push([cx,cz+200],[cx+240,cz+200],[cx+240,cz+24]);
    bends[trial.length-1]=[cx+240,cz+200];
    if(!ice){
      trial.push([cx+120,cz],[cx-120,cz]);
    }
  }else{
    bends[trial.length]=[cx+360,cz+200];
    trial.push([cx+360,cz+51]);
  }
  const finish=ice?2050:isle?1320:2310;
  const highway=w.paths[0],length=highway.at(-1).s;
  const group=ice||isle?highway:highway.slice().reverse();
  let next=ice||isle?710:50;
  for(const p of group){
    const distance=ice||isle?p.s:length-p.s;
    if(distance>=next&&distance<finish){
      trial.push([p.x,p.z]);next+=81;
    }
  }
  const start={x:cx-310,z:cz+100,h:Math.PI/2};
  const garages=stops.slice(0,isle?5:4).map((p,i)=>{
    if(!i)return {x:cx-178,z:cz+81,h:Math.PI/2};
    // Pick a clear pull-off close to the district, on the less steep shoulder.
    let best=Infinity,bay;
    for(const q of w.paths[p.road])if(Math.abs(q.s-p.s)<108)for(const dir of [-1,1]){
      const x=q.x+dir*19*Math.cos(q.h),z=q.z+dir*19*Math.sin(q.h);
      const score=Math.abs(w.sample(x,z)-w.sample(q.x,q.z))+.01*Math.abs(q.s-p.s)
        +Math.max(0,17-Math.min(w.offset(x,z,0),w.offset(x,z,2)))*10+(w.sample(x,z)<2?100:0);
      if(score<best){best=score;bay={x,z,h:q.h}}
    }
    return bay;
  });
  const junction=new Uint8Array(w.height.length),covered=new Uint8Array(junction.length);
  for(const [i,path] of w.paths.entries())if(w.paved(i))for(const p of path){
    const a=Math.round((p.x+w.edge)/w.step),b=Math.round((p.z+w.edge)/w.step);
    for(let j=b-3;j<=b+3;j++)for(let k=a-3;k<=a+3;k++){
      const index=j*w.stride+k;
      if(covered[index]&&covered[index]!==i+1)junction[index]=1;
      covered[index]=i+1;
    }
  }
  // Level service platforms without changing the road's centre line.
  for(const bay of garages){
    const a=Math.round((bay.x+w.edge)/w.step),b=Math.round((bay.z+w.edge)/w.step);
    const y=w.sample(bay.x,bay.z);
    for(let j=b-5;j<=b+5;j++)for(let i=a-5;i<=a+5;i++){
      const k=j*w.stride+i,x=i*w.step-w.edge,z=j*w.step-w.edge;
      const r=Math.max(Math.abs(x-bay.x),Math.abs(z-bay.z));
      const weight=ff((22-r)/13)*ff((Math.min(w.lanes[k*4+1],w.lanes[k*4+3])-7)/7);
      w.height[k]=nt(w.height[k],y,weight);
    }
  }
  for(const p of stops)p.y=w.sample(p.x,p.z);
  return Object.assign(w,{region,junction,stops,trial,start,bends,deck,cards,garages,
    service:s=>s.v<1.8&&garages.some(g=>Math.hypot(s.x-g.x,s.z-g.z)<10)});
}
function frontierActivities(w,s){
  if(s.trial){
    const [x,z]=w.trial[s.trial.gate];
    const height=w.deck(x,z);
    if(Math.hypot(s.x-x,s.z-z)<11&&(!height||s.y>=w.sample(x,z)+height-1.5)&&++s.trial.gate===w.trial.length){
      s.finish=s.clock-s.trial.start;s.trial=null;
    }
  }
  for(let i=0;i<w.cards.length;i++){
    const [x,z]=w.cards[i],bit=2**i;
    if(Math.floor(s.cards/bit)%2===0&&(s.x-x)**2+(s.z-z)**2<49){s.cards+=bit;s.pickup=i}
  }
}
