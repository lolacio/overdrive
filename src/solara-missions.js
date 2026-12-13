// One card per five events. Strings use the same road marks as Solara's
// scenery. Orthogonal streets use rounded corners between exact intersections.
const bayRounds=['Civic Grid','After Dark','Art & Motion','Laurel Park','Palm Beach',
  'Island Hopping','Coastal Keys','Airside','Freight Shift','Cypress Run',
  'High Country','Rockridge','Express Lines','The Crown'];
let bayLayout;
function bayRace(name,format,route,id,hint,options={}){
  const {laps=1,loan=false,night=false,flow=2,spacing=170,...rules}=options;
  let course;
  return {name,format,canyon:true,bay:true,region:solaraRegion,night,laps,flow,
    rec:id==null?null:[id,hint],loan:loan||id>=55&&id<=63?id:null,...rules,
    get course(){
      if(!course){
        // Only build the cheap road layout on the first visit. The terrain,
        // lighting and collision meshes still wait until the player starts.
        bayLayout??=solaraWorld(true);
        const spec=Array.isArray(route)?laps>1?{blocks:route}:{line:route}:route;
        course=canyonCourse(spec,laps,spacing,solaraRegion,bayLayout);
        if(rules.roof){
          // Leave the flight and landing zone clear. Resets at the run-up
          // must give enough distance to make another attempt.
          const run=course.path.find(p=>p.road===rules.roof);
          const deck=rules.roof>=184?bayLayout.splines[rules.roof].points[bayLayout.splines[rules.roof].marks[3]]:run;
          const lip=deck.x+(rules.roof>=184?46:220);
          course.gates=course.gates.filter((g,i,a)=>!i||i===a.length-1||g.x<lip-360||g.x>lip+305);
        }
      }
      return course;
    },
    get road(){return this.course.sealed>.98}
  };
}
function bayCalendar(){
  const list=[],race=(...event)=>list.push(bayRace(...event));
  // 01–05 · downtown
  race('Green Light','rush',[[-1280,-750],[320,-750],[320,-250],[960,-250],[960,750],[-640,750],[-640,250],[0,250]],55,'Instant torque after the four right-angle turns',{spacing:245});
  race('City Hall Grand Prix','circuit',[[-640,-1000],[960,-1000],[960,-500],[320,-500],[320,500],[-960,500],[-960,-1000]],29,'Aerodynamic grip for the fast return leg',{laps:2});
  race('Third Floor Exit','stunt','106:0-1',56,'Launch straight from the top of Civic Garage',{roof:106,goal:85,flow:1,spacing:95});
  race('The Getaway Line','chase',[[-1280,-875],[-320,-875],[-320,750],[640,750],[640,-750],[1280,-750],[1280,500]],28,'Use all-wheel drive to catch the leader on corner exits',{against:26,rival:'Rin'});
  race('Cross Town Flash','radar','1:3-5',32,'Let the V16 pull through the cameras',{loan:true,target:265,quota:6,flow:3,spacing:370});
  // 06–10 · neon
  race('Velvet Rope','valet',[[-1280,1120],[850,1120],[850,1530],[-420,1530],[-420,2010],[1280,2010]],59,'Progressive brakes for the club entrances',{night:true,stops:3,flow:1});
  race('Light Painting','chain',[[-850,1260],[420,1260],[420,1810],[1280,1810],[1280,2010],[-1280,2010],[-1280,1530],[0,1530]],60,'The long wheelbase keeps a slide predictable',{night:true,quota:4,flow:1});
  race('Pulse Underground','trial',[[850,2010],[850,1612],[1280,1612],[1280,1120],[-850,1120],[-850,1810]],57,'Brake before the turn into Pulse Tunnel',{night:true,spacing:105});
  race('Prism Flight','stunt','108:0-1',55,'Build speed on the ramps and aim straight over the lights',{roof:108,night:true,goal:140,flow:1,spacing:100});
  race('Club Circuit','knockout',[[0,1260],[1280,1260],[1280,1810],[420,1810],[420,2010],[-850,2010],[-850,1260]],26,'Pass under braking at the kink on Club Row',{night:true,laps:3});
  // 11–15 · the galleries
  race('Gallery Opening','sprint',[[-3020,-970],[-1810,-970],[-1810,-330],[-2630,-330],[-2630,650],[-2230,650],[-2230,970],[-1810,970]],27,'A short wheelbase for the gallery blocks');
  race('Fragile Collection','delivery',[[-1810,-485],[-3020,-485],[-3020,155],[-2230,155],[-2230,-164],[-1810,-164]],59,'Brake early and keep clear of the arcade walls',{flow:1});
  race('Double Fountain','drift','129:0-1 122:8-16 128:0-1 125:8-0 130:0-1',60,'Link the two half circles with a slide on Via Aurelia',{goal:220,flow:1,spacing:67});
  race('Curtain Call','relay',[[-3020,970],[-1810,970],[-1810,155],[-2630,155],[-2630,-650],[-2230,-650],[-2230,-164],[-1810,-164]],60,'Use the opening straight before sliding into Opera Lane',{night:true,target:165,flow:1});
  race('Gala Night','circuit',[[-2630,-970],[-1810,-970],[-1810,330],[-2230,330],[-2230,650],[-3020,650],[-3020,-970]],57,'Short braking distances pay off on every lap',{night:true,laps:2});
  // 16–20 · suburbs
  race('Country Club Express','rush','83:0-5 84:0-2',61,'Stay composed as the club road opens onto the beach');
  race('On the Green','drift','79:0-6',60,'Hold a long arc around the edge of the golf course',{goal:680,flow:1});
  race('Borrowed Time','penalty','13:5-2 83:0-4',58,'A responsive front end helps dodge traffic',{night:true,flow:3});
  race('Banyan Breakaway','draft','104:4-0 79:1-5',28,'Stay tucked behind the coupe until the road opens up',{loan:true,against:26,rival:'Rin',quota:4,flow:1});
  race('Members Only','knockout','79:0-10',29,'Carry speed around the full Laurel Crescent loop',{laps:3});
  // 21–25 · oceanfront
  race('Ocean Breeze','redline','84:1-7',58,'Open the throttle along the resort frontage',{target:215,quota:19,flow:2,spacing:300});
  race('Bell Service','valet','85:7-1',59,'Slow down for three resort drop-offs',{stops:3,flow:1,spacing:270});
  race('Between the Palms','close','116:2-24',26,'Thread the promenade traffic beneath Sunbridge',{loan:true,quota:5,flow:3});
  race('Beachfront Battle','sprint','85:1-7 84:7-8 24:6-4',30,'A long run up to the last two harbour bends',{night:true});
  race('Gold Coast Cup','circuit','84:0-7 85:7-0',61,'Smooth inputs keep speed on the return to Laurel Park',{laps:2});
  // 26–30 · private islands
  race('Pearl Diver','chase','92:11-2',58,'Brake straight for the turn off the first bridge',{against:28,rival:'Sol',night:true});
  race('Westbound Wake','rush','92:7-2 99:0-6',61,'Settle the car before the West Keys hairpin',{spacing:310});
  race('Champagne on Ice','delivery','97:2-0 92:9-6',59,'Smooth throttle for the Pelican Link bridges',{night:true,flow:1});
  race('In the Wake','draft','92:0-9 97:0-2',32,'Draft on the causeway and pass before Pelican Link',{loan:true,against:30,rival:'Sol',quota:6});
  race('Private Roads','sprint','99:6-0 92:2-0 84:1-0 79:5-2',28,'Put the power down out of the marina bends',{night:true});
  // 31–35 · keys
  race('Reef Radar','radar','2:9-15',33,'Build speed after the curve and through both reef tunnels',{loan:true,target:250,quota:5,spacing:310});
  race('Beacon After Dark','knockout','98:0-6',57,'Brake deep on the short island circuit',{laps:3,night:true,spacing:130});
  race('Blue Hour','penalty','99:1-6 2:10-14',61,'Leave room for oncoming cars on the long bridges',{flow:3,night:true});
  race('Needle in the Bay','close','2:14-5',56,'A light touch keeps the car steady slicing through traffic',{quota:6,flow:3});
  race('Beyond the Reef','chase','2:15-13 97:2-0 92:9-11 84:7-4',35,'Use high-speed grip to catch the Nova on the island turns',{against:33,rival:'Lux',night:true});
  // 36–40 · airport
  race('Rotate','redline','139:0-1',55,'Launch hard off the line on runway 18R',{target:235,quota:7,flow:1,spacing:190});
  race('Hangar Doors','rush',[[2890,-2680],[2890,-3910],[3990,-3910],[3990,-3040],[2760,-3040],[2760,-4190]],57,'Line up early for the drive through Hangar Row',{spacing:160,night:true});
  race('Skypark Launch','stunt','152:0-1',56,'Lift off the throttle on the upper deck. Aim for 165 km/h at takeoff',{precision:true,roof:152,flow:1,spacing:90});
  race('Lost Luggage','valet',[[3690,-2800],[3690,-3193],[3090,-3193],[3090,-3324],[3690,-3324],[3690,-3550],[2890,-3550]],59,'Control the braking through the baggage tunnel',{stops:2,flow:1,spacing:100});
  race('Parallel Departure','circuit',[[2760,-3550],[2760,-4190],[4120,-4190],[4120,-2680],[2760,-2680]],32,'Top speed matters on the parallel runways',{laps:3,night:true,loan:true});
  // 41–45 · port
  race('Steel Labyrinth','trial','161:0-8',57,'Look past the container corners to the next opening',{flow:1,spacing:65});
  race('Night Freight','delivery',[[3370,550],[3370,-300],[4100,-300],[4100,172],[4600,172],[4600,1060]],61,'Keep the nose centred in the Bonded Tunnel',{flow:1,night:true,spacing:120});
  race('Crane Swing','chain',[[4100,1450],[4100,330],[4600,330],[4600,172],[4100,172],[4100,-300],[3370,-300],[3370,550]],60,'Flick the rear around the crane bases',{quota:5,flow:1,spacing:122});
  race('Dockside Triathlon','relay',[[4600,-560],[4600,1450],[3370,1450],[3370,1060],[4100,1060],[4100,550],[4600,550]],60,'Hit top gear on Dockside and slide around Pier Road',{target:210,night:true});
  race('Port Authority','knockout',[[3370,172],[3370,-300],[4100,-300],[4100,330],[4600,330],[4600,1450],[3370,1450]],29,'Attack the tunnel entry on each lap',{laps:3,spacing:145});
  // 46–50 · wetlands
  race('Reed Runner','rush','15:0-1 181:0-6 16:4-7',62,'Keep momentum through the soft turns on Reed Channel',{flow:1});
  race('Marsh Gas','drift','16:0-4 183:5-0',47,'Use the loose surface to link bends on Egret Bend',{goal:980,loan:true,flow:1});
  race('Midnight Heron','chase','15:9-3',66,'Use the long travel to stay planted at night',{against:64,rival:'Ash',loan:true,night:true,flow:1});
  race('Salt to Soil','sprint','105:0-4 182:0-5 16:3-1',62,'Fast on the Salt Hammock tarmac and the gravel either side');
  race('Spoonbill Cup','circuit','180:0-4 15:2-1 105:2-1',66,'Use the suspension on the roughest cut in the marsh',{laps:2});
  // 51–55 · country estates
  race('Citrus Press','penalty','18:0-1 176:0-5 18:3-5 179:0-3',63,'Stay stable through the orchard dips',{flow:1});
  race('Cellar Door','valet','14:0-1 175:0-9',61,'Brake for the estate gates before the final descent',{stops:2,flow:1});
  race('Over the Hayloft','stunt','185:0-6',62,'Straighten before the hidden timber ramp',{roof:185,goal:37,spacing:120,flow:1});
  race('Summit Delivery','delivery','102:1-2 174:0-6',63,'Low gearing for the steep dirt cut onto Osprey Ridge',{flow:1});
  race('Farm to Freeway','sprint','17:0-2 12:10-11 102:0-2 14:0-1 18:0-6',66,'Quick across dirt and asphalt on the descent');
  // 56–60 · high ridges
  race('Cliffhanger','chain','166:0-12 12:13-14 168:0-10',60,'Short slides work best above the cliff villas',{quota:5,flow:1,spacing:110});
  race('Quarry Launch','stunt','184:0-6',66,'Build speed on the gravel before the quarry lip',{loan:true,goal:50,roof:184,flow:1,spacing:135});
  race('Between Two Falls','rush','170:0-5 171:1-8',63,'Steady over the broken surface around the lake',{spacing:112,flow:1});
  race('Tunnel Vision','radar','11:0-7',32,'Hold a steady line through Crown Tunnel',{loan:true,night:true,target:220,quota:6,spacing:320});
  race('King of the Pass','chase','12:0-11 166:0-12 12:13-17',57,'Outbrake the leader on Cloudline Drive',{against:29,rival:'Lux',night:true,flow:1});
  // 61–65 · expressways
  race('Closing Speed','close','1:8-0',55,'Instant acceleration to set up another pass',{quota:9,flow:3,night:true,spacing:315});
  race('Sunbridge Sonic','redline','2:0-12',33,'Spend the long central straight at maximum speed',{target:315,quota:38,loan:true,spacing:380});
  race('Orbital Tow','draft','0:4-13',35,'Use downforce to stay behind the V16 in the bends',{loan:true,quota:8,against:32,rival:'Lux',flow:2});
  race('Tunnel to Tide','rush','11:1-5 13:11-13 0:4-5 2:2-13 97:2-0',56,'Save time in the tunnel for the turn onto Sunbridge',{spacing:410,night:true});
  race('The Belt','sprint','0:0-20',33,'Sustain top speed around the complete orbital',{spacing:390});
  // 66–70 · championship
  race('Afterburner','relay',[[2760,-4190],[2760,-2680],[4120,-2680],[4120,-4040],[2890,-4040],[2890,-3550],[3990,-3550]],55,'Launch hard, slide at the runway ends and brake on the apron',{target:260,night:true});
  race('Mud to Marble','sprint','16:0-7 0:5-4 13:13-11 11:5-6 18:3-0',62,'Transition from wetland gravel to a high-speed tarmac climb');
  race('Last Car Standing','knockout','24:0-10',29,'Exit the bend early for the final port straight of each lap',{laps:3,night:true});
  race('V Max','radar','2:14-0',33,'Use Sunbridge and the downtown straight to hit the fastest traps',{loan:true,target:330,quota:10,flow:3,spacing:390});
  race('The Solara Crown','duel','12:11-17 0:4-5 2:2-13 97:2-0 92:9-11 84:7-8 24:6-3 1:8-4',35,'Match Vega through Rockridge, the Keys and Port Solara to the civic plaza',{night:true,flow:2,spacing:285});
  return list;
}

// A trap measures speed at the arch. Redline banks time across several bursts.
// The triathlon changes disciplines in order, with one designated braking box.
function bayDifficulty(e,level){
  if(e.precision){
    e.minimum=[0,95,115,125][level];
    e.maximum=[0,195,185,175][level];
  }
  e.threshold=Math.round((e.target||0)*[0,1,1.07,1.13][level]);
  e.required=Math.max(1,Math.round((e.quota||1)*(e.format==='close'?[0,1,1.18,1.35]:[0,1,1.3,1.6])[level]));
}
function bayBrief(e){
  const goal={
    rush:'Beat each countdown. Every gate adds time you can carry into the next sector.',
    penalty:'Beat the clock. Each impact or reset takes five seconds off your time.',
    relay:'Reach '+e.threshold+' km/h, then bank a 40-point drift. Stop at the amber gate and sprint to the finish.',
    radar:'Cross '+e.required+' gates at '+e.threshold+' km/h or faster before time runs out.',
    redline:'Bank '+e.required+' seconds above '+e.threshold+' km/h. Separate bursts count. Beat the clock.',
    valet:'Stop inside all '+e.stops+' amber gates, then finish in time. Slow below 5 km/h to check in.',
    close:'Make '+e.required+' clean near misses with different cars and beat the clock.',
    draft:'Follow within 45 m in '+e.boss+'’s lane for '+e.required+' seconds total, then pass and win.',
    chain:'Bank '+e.required+' separate slides of 35+ points before time runs out. Straighten between slides.',
    knockout:'Last place drops out every lap. Survive both cuts and win lap three.',
    stunt:e.precision?'Land inside the green box '+e.minimum+'–'+e.maximum+' m beyond the roof edge, then finish in time.':'Land a '+e.goalPoints+' m jump off the '+(e.roof>=184?'hidden trail ramp':'garage roof')+' and finish in time.',
    drift:'Bank '+e.goalPoints+' drift points before the finish. Straighten after a slide to score.',
    delivery:'Beat the clock without an impact or reset.',
    sprint:'Beat all three rivals through the gates. Cut corners where you can.',
    circuit:'Finish first after '+e.laps+' laps. Learn the braking points on lap one.',
    trial:'Beat the clock through every gate. Follow the line on your minimap.',
    chase:'Run down '+e.boss+'’s '+e.headStart+' m lead and finish first.',
    duel:'Beat Vega’s Helix P1 from the mountains to downtown via the Keys. Pass every gate.'
  };
  return goal[e.format];
}
function bayStop(e,index){
  if(!e.stops&&e.format!=='relay')return false;
  const end=e.course.gates.length-1;
  if(e.format==='relay')return index===Math.round(end*.82);
  for(let j=1;j<=e.stops;j++)if(index===Math.round(j*end/(e.stops+1)))return true;
  return false;
}
function bayRules(e,s,rivals,world){
  const {format,required,threshold,course}=e,passed=new Set();
  const ramp=e.roof&&world.roads[e.roof].jump;
  let phase=0,launched=false,cut=1;
  const seconds=()=>Math.min(required,s.points).toFixed(1)+' / '+required+' s';
  const tally=()=>s.points+' / '+required;
  function hud(){
    switch(format){
      case 'redline':return threshold+'+ · '+seconds();
      case 'draft':return s.points>=required?'Win the duel':'Draft '+seconds();
      case 'radar':return threshold+'+ · '+tally();
      case 'chain':return 'Slides '+tally();
      case 'close':return 'Near misses '+tally();
      case 'valet':return 'Stops '+s.points+' / '+e.stops;
      case 'relay':return ['Hit '+threshold+' km/h','Slide 40 pts','Stop at amber','Sprint home'][phase];
      case 'penalty':return 'Penalty +'+(s.count+s.reset)*5+' s';
      case 'knockout':return 'Lap '+Math.min(3,s.lap)+' · '+(s.lap<3?'Cut':'Final');
      case 'stunt':return e.precision?(s.points?'Landed '+s.points+' m':'Land '+e.minimum+'–'+e.maximum+' m'):'Jump '+s.points+' / '+e.goalPoints+' m';
    }
  }
  function tick(dt){
    if(format==='redline'&&s.v*3.6>=threshold&&!s.reverse)s.points=Math.min(required,s.points+dt);
    if(format==='relay'&&!phase&&s.v*3.6>=threshold)phase=1;
    if(format==='draft'){
      const r=rivals[0],x=r.x-s.x,z=r.z-s.z;
      const gap=x*Math.sin(r.h)-z*Math.cos(r.h);
      if(gap>2&&gap<=45&&Math.abs(x*Math.cos(r.h)+z*Math.sin(r.h))<3.6&&Math.cos(s.h-r.h)>.87&&s.v>9&&!s.reverse&&s.smack<.1){
        s.points=Math.min(required,s.points+dt);
      }
    }
    if(ramp&&s.air&&Math.abs(s.x-ramp.x-(ramp.wild?46:220))<16&&Math.abs(s.z-ramp.z)<10)launched=true;
    if(format==='knockout'&&cut<3){
      const line=course.length*cut/3,active=rivals.filter(r=>!r.out);
      if(active.every(r=>r.s>=line)&&s.gate<=cut*(course.gates.length-1)/3)return 'Eliminated on lap '+cut;
      if(s.gate>cut*(course.gates.length-1)/3){
        active.reduce((a,b)=>a.s<b.s?a:b).out=true;cut++;
      }
    }
  }
  return {hud,tick,
    slide(n){
      if(format==='chain'&&n>=35)s.points++;
      if(format==='relay'&&phase===1&&n>=40)phase=2;
    },
    near(c){if(format==='close'&&!passed.has(c)){passed.add(c);s.points++}},
    land(n){
      if(launched){
        if(e.precision)s.points=Math.abs(s.z-ramp.z)<=9?Math.round(s.x-ramp.x-220):0;
        else s.points=Math.max(s.points,n);
      }
      launched=false;
    },
    reset(){launched=false},
    gate(){
      if(bayStop(e,s.gate)){
        if(s.v*3.6>=5||s.air)return false;
        if(format==='relay'){
          if(phase!==2)return false;
          phase=3;
        }else s.points++;
      }
      if(format==='radar'&&s.v*3.6>=threshold&&!s.reverse)s.points++;
      return true;
    },
    failure(){
      if(['radar','redline','draft','close','chain'].includes(format)&&s.points<required)return yh[format]+' target missed';
      if(e.precision&&(s.points<e.minimum||s.points>e.maximum))return s.points>e.maximum?'Overshot the landing':'Missed the landing';
      if(format==='relay'&&phase<3)return 'Triathlon incomplete';
      return '';
    }
  };
}
