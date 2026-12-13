// GitHub ships a compiled 1.3 web build only. Reuse its exact engine, assets
// and physics. Fail loudly if an integration point in that baseline changes.
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const read=file=>readFileSync(file,'utf8');
let code=read('game-1c78724f6bc013.js');
function replace(from,to){
  if(code.split(from).length!==2)throw Error('Expected one match for '+from);
  code=code.replace(from,()=>to);
}
function section(start,end,to){
  const a=code.indexOf(start),b=code.indexOf(end,a);
  if(a<0||b<=a)throw Error(start+' .. '+end);
  replace(code.slice(a,b),to+'\n');
}
section('var Nr=[["Breakwater"','var Xm=',read('src/frontier.js')+'\n'+read('src/canyon-routes.js')+'\n'+read('src/solara.js')+'\n'+read('src/solara-missions.js')+'\n'+read('src/west-coast.js'));
section('function qm(','function Ry(',read('src/career-ui.js'));
section('function al(i=Ns)','function Dy(','');
section('function Uy(){let i=me.state','var qi=','');
replace('he.career??(he.career={});','migrateCareer(he);');
replace('At("Version","1.3")','At("Version","1.5.1")');
replace('Graphics changes take effect fully on the next event.', 'Choose Normal, Hard or Extreme in each mission to adjust rewards, opponents, timers and targets. Clean means no impacts or resets. Perfect requires a clean win on Hard or Extreme. Each bonus pays once. Graphics changes apply on the next event.');
replace('function dn(i){var e;',`function dn(i){var e;
 if(ir.hidden&&!me&&$t==="career"&&/^difficulty[1-3]$/.test(i)){
   const scroll=ll.querySelector('.dialog').scrollTop;
   chooseDifficulty(he,Ns,+i.at(-1));
   Hi();
   al();
   ll.querySelector('.dialog').scrollTop=scroll;
   return;
 }
 if(ir.hidden&&/^stage[0-9]+$/.test(i)&&$t==="career"){
   const group=Ds[Ns.chapter].slice(+i.slice(5)*5,+i.slice(5)*5+5);
   if(group.length)al(group.find(item=>qo(Fs,item)&&!Fs[item.id]?.win)||group[0]);
   return;
 }`);
section('let e={ArrowLeft:-6,','al(os[t]);return}',`let e={ArrowLeft:-chapterSize,ArrowRight:chapterSize,ArrowDown:1,ArrowUp:-1}[i],
 row=Ds[pe(Ns.chapter+(Math.abs(e)===chapterSize?Math.sign(e):0),0,Ds.length-1)],t=row[Math.abs(e)===chapterSize?Math.min(Ns.slot,row.length-1):Tt(Ns.slot+e,row.length)].id;`);

// Remove old per-ID pace overrides. Route difficulty is now tied to event type and setting.
section('u={5:-.014','d=n?Math.min(1,(s.gates', 'f=(n?.headStart?.885:.918)+.062*l,');
replace('n?.format==="rush"','n&&isTimed(n)');
replace('.92+.062*l+(n.id===16?.032:0)', '.92+.062*l');
replace('(n.id===18?.67:.19)*x.length','.25*x.length');
replace('let i=Je.format==="rush";','let i=isTimed(Je);');
replace('s=Je.format==="rush",r=','s=isTimed(Je),r=');
replace('s?"Checkpoint rush":Je.passes','s?Je.format==="drift"?"Drift "+i.skills.total+" / "+Je.goalPoints:yh[Je.format]:Je.passes');
replace('s?"Gates add time":o','s?Je.format==="rush"?"Gates add time":Je.format==="drift"?"Bank "+Je.goalPoints+" drift points":Je.format==="delivery"?"No impacts or resets":"Beat the clock":o');

// Append civilian vehicles after the rivals so the duel HUD still follows
// the actual rival. Share rendering and collision response, never standings.
replace('y.place=p.length+1;function X()', 'y.place=p.length+1;addStreetTraffic(n,p,h);function X()');
replace('if(!r)Y.update(Y,z,y.clock,p);', 'if(Y.out)continue;if(!r||Y.traffic)Y.update(Y,z,y.clock,p);');
replace('if(r&&Y.s>y.s&&q++','if(Y.out)continue;if(r&&!Y.traffic&&Y.s>y.s&&q++');
replace('p.filter(Ce=>Ce.finish)', 'p.filter(Ce=>!Ce.traffic&&Ce.finish)');
replace('F.root.visible=qt(x,P)<','F.root.visible=!P.out&&qt(x,P)<');
replace('for(let p of e.opponents)x(p,t?7:4,t?', 'for(let p of e.opponents)if(!p.out)x(p,t&&!p.traffic?7:4,t&&!p.traffic?');
replace('function ge(Re,Ge=8){','if(!e)addCircuitTraffic(s,l,a);function ge(Re,Ge=8){');
replace('if(xh(te,Re),e){','xh(te,Re);if(te.traffic)moveCircuitTraffic(te,Re);else if(e){');
replace('!e&&te.s>=h*a','!e&&!te.traffic&&te.s>=h*a');
replace('l.filter(at=>!at.out&&(at.s>x||at.finish))','l.filter(at=>!at.traffic&&!at.out&&(at.s>x||at.finish))');
replace('f=(n?.headStart?.885:.918)+.062*l','f=(n?.headStart?.885:.918)+.062*l-(n?.traffic?.025:0)+(n?.push||0)');
replace('ce=s.difficulty,Me=1-', 'ce=s.difficulty-(s.traffic?.35:0),Me=1+s.push-');

// Prices, standalone race multipliers, and challenge cars with a buy-now alternative.
replace('Am(je);var Fo=', 'Am(je);\n'+read('src/economy.js')+'\n'+read('src/handling.js')+'\nvar Fo=');
replace('D:1,C:1.25,B:1.75,A:3,S:6,X:14','D:1,C:1.1,B:1.25,A:1.5,S:1.75,X:2');
section('function Ch(i){','function Ly(','');
replace('Ch(t)||(n.price?qi(n.price)+" CR":"Claim")','purchaseCost(t)?qi(purchaseCost(t))+" CR":"Claim"');
replace('ft===34?"Win 4 different street races":"Win all 4 circuits and 9 street races"','legendInfo(ft)');
replace('Ch(ft)||(e.family===7?"Claim legend":"Buy &nbsp; '+String.raw`\xB7`+' &nbsp; "+qi(e.price)+" CR")','purchaseCost(ft)?"Buy · "+qi(purchaseCost(ft))+" CR":"Claim legend"');
replace('he.id===ft||Ch(ft)?','he.id===ft?');
replace('if(!ph(ft)||Ch(ft))return;let t=he.levels[ft]?0:je[ft].price','if(!ph(ft))return;let t=purchaseCost(ft)');
replace('i==="street"&&t.length===4&&Kn','!he.levels[34]&&i==="street"&&t.length===4&&Kn');
replace('he.victories.circuit.length===sn.length','!he.levels[35]&&he.victories.circuit.length===sn.length');
replace('t=e.grade;if(!ph(ft))','t=e.elite?"X+":e.grade;if(!ph(ft))');
replace("'+n.grade+'</span><div class=\"info\">","'+(n.elite?'X+':n.grade)+'</span><div class=\"info\">");

// All player engines receive the same chassis and tyre response. Retain each
// route's steering geometry, progress, collision system and scoring rules.
replace('function Go(i,e=[]){','function Go(i,e=[]){return tuneChassis(stockCar(i,e))}function stockCar(i,e=[]){');
replace('let p=pe(Math.abs(x)*1.33','tyreForces(n,i,Math.abs(g),d.gas,d.brake,x);let p=pe(Math.abs(x)*1.33');
replace('r=.55+.09*t','r=.55*i.chassis.loose+.09*t');
replace('let b=r?pe((.44+.56*p)', 'if(!r&&n.breakaway>.01)n.side=M;let b=r?pe((.44+.56*p)');
replace('pe((g-4)/6):0;n.drift=', 'pe((g-4)/6):n.breakaway;n.drift=');
replace('b?10:y?9:5.3','b?10:y?10:5.3*i.chassis.recovery');
replace('n.fade=pe((s-.38)/1.12)','n.fade=pe((s-.38)/(1.12*i.chassis.loose))');
// Circuit and endless.
replace('q*=1+(t.aero||0)*pe(m/51)**2','q*=tyreDownforce(t,m)');
replace('H*(1-R)*t.acc*nt','H*(1-R)*t.acc*Z.pull*nt');
replace('let Ae=De*(1-.17*R','let Ae=De*Z.balance*Z.stability*(1-.17*R');
replace('skills:Z.skills,nitro:Z.nitro','skills:Z.skills,wheelspin:Z.wheelspin,nitro:Z.nitro');
replace('m.rotation.x-=e.v*i/me.car.z[9]','m.rotation.x-=tyreSpeed(me.car,e,m,e.v)*i/me.car.z[9]');
// Street events and city free drive.
replace('y.boost=S.boost,y.nitro','y.wheelspin=S.wheelspin,y.boost=S.boost,y.nitro');
replace('let N=e.acc*nt','let N=e.acc*S.pull*nt');
replace('(1+(e.aero||0)*pe(Z/51)**2)','tyreDownforce(e,Z)*S.balance*S.stability');
replace('j.rotation.x-=F*f/X','j.rotation.x-=(P===l?tyreSpeed(e.car,x,j,F):F)*f/X');
// Body lean is visual. Wheels stay on the contact plane.
replace('let s=me.car.response||1;for(let r=e;', 'let s=me.car.chassis.stiffness;for(let r=e;');
replace('i.turn*.061/s','i.turn*.061*me.car.chassis.roll/s');
replace('i.accel*.005,-.061,.047)/s','i.accel*.005,-.061,.047)*me.car.chassis.roll/s');

// Cache immutable geometry and projected road paths. No resolution, density,
// lighting, physics, draw-distance or frame-rate reductions.
replace('function Ls(i,e,t=!1){',`const trackGeometry=new Map();
function Ls(i,e,t=false){
  const key=i*4+2*Number(!!e)+Number(!!t);
  if(!trackGeometry.has(key))trackGeometry.set(key,createTrack(i,e,t));
  return trackGeometry.get(key);
}
function createTrack(i,e,t){`);
section('function rg(i,e,t=null)','function Oy(',read('src/maps.js'));
replace('function Tm(i){return i.flatMap(({e,forward:t})=>t?e.pts.slice(1):e.pts.slice(0,-1).reverse())}',`const routeGeometry=new WeakMap();
function Tm(steps){
  if(!routeGeometry.has(steps))routeGeometry.set(steps,steps.flatMap(({e,forward})=>forward?e.pts.slice(1):e.pts.slice(0,-1).reverse()));
  return routeGeometry.get(steps);
}`);
replace('function Ey(i){','function Ey(i){return i.outline??=courseOutline(i)}function courseOutline(i){');
replace('t||(Gn.querySelector("[data-do=street]").textContent=c<0?"Races":"Start race");','if(!t){const button=Gn.querySelector("[data-do=street]"),text=c<0?"Races":"Start race";if(button.textContent!==text)button.textContent=text;}');
replace('await Ka(e),await Promise.all(Array.from(s,r=>Ka(r,!0)))','await Promise.all([Ka(e),...Array.from(s,r=>Ka(r,!0))])');
replace('let n=me.state.skills;', 'let s=me.state,n=s.skills;');
replace('fg(e);let s=me.state;tr(s,','fg(e);tr(s,');
// Adjacent 17-point AI steering windows share 16 samples. Keep the exact
// summation order, but sample each position on the spline only once.
replace('let r=[];for(let a=0;a<i.length+55;a+=2){let c=0,l=0;for(let h=-8;h<=8;h++){let u=s(a+h*2);',
  'let r=[],samples=Array.from({length:17},(_,idx)=>s((idx-8)*2));for(let a=0;a<i.length+55;a+=2){if(a)samples[(a/2+16)%17]=s(a+16);let c=0,l=0;for(let h=-8;h<=8;h++){let u=samples[(a/2+h+8)%17];');
// Keep all six parked cars in the city; they use the low-detail fleet assets.
replace('let j=T[P].city,se=', 'const scenery=e.open?T[0].g.children.filter(obj=>obj.userData.scenery):[];let j=T[P].city,se=');
replace('for(let fe of T[0].g.children)if(fe.userData.scenery){let ge=fe.boundingSphere;fe.visible=ge.center.distanceTo(z.position)<ge.radius+(n?850:1320)}',
  'for(let fe of scenery){let ge=fe.boundingSphere;fe.visible=ge.center.distanceToSquared(z.position)<(ge.radius+(n?850:1320))**2}');
// Fast lookup in a traffic loop's sorted road segments. These four queries per
// car per physics tick used to allocate callbacks and scan from the first edge.
replace('return Array.from({length:e},(r,o)=>{let a=9.8+t*.34;',`function edgeAt(distance){
  let lo=0,hi=n.length-1;
  while(lo<hi){
    const mid=(lo+hi)>>1,part=n[mid];
    if(part.start+part.e.len>distance)hi=mid;
    else lo=mid+1;
  }
  return n[lo];
}
return Array.from({length:e},(r,o)=>{let a=9.8+t*.34;`);
replace('n.find(w=>w.start+w.e.len>h.s)','edgeAt(h.s)');
replace('n.find(v=>v.start+v.e.len>T)','edgeAt(T)');
replace('function fg(i){if(!Mn)return;if(Wy(me.state,i),Vy(me.state),kt)return Gy(i);let e=me.state,t=',
  'function fg(i,e=me.state){if(!Mn)return;if(Wy(e,i),Vy(e),kt)return Gy(i);let t=');
replace('fg(e);tr(s,','fg(e,s);tr(s,');
replace('s.querySelector("strong").textContent=i.nitro.toFixed(1)+"s"', 'updateNitroLabel(s,i.nitro)');
replace('function Vy(i){',`function updateNitroLabel(container,seconds){
  const label=container.querySelector("strong"),text=seconds.toFixed(1)+"s";
  if(label.textContent!==text)label.textContent=text;
}
function Vy(i){`);
// Retain the original Kora as a rebuild input and the original lightweight
// fleet model at slot 36. Only the full-detail asset in slot 0 is replaced.
const kora=JSON.parse(read('src/kora.json')).model;
const originalKora='cars/0-cbf54c7ed0d4ca.bin';
const digest=createHash('sha256').update(readFileSync(kora)).digest('hex').slice(0,14);
if(kora!=='cars/kora-'+digest+'.bin')throw Error('Kora asset version mismatch');
replace(originalKora,kora);
replace('function Ur(i,e,t=!1,n=!1){',read('src/kora.js')+'\nfunction Ur(i,e,t=!1,n=!1){');
replace('x.name="Paint"','x.name="Paint",i===0&&finishKora(x)');
replace('g==="Stop"&&(x.emissiveIntensity=1,','g==="Stop"&&(x.emissiveIntensity=!t&&i===0?.42:1,');
replace('S.position.set(_*r*(T?.088:.745)', 'S.position.set(_*(n===0?.597:r*(T?.088:.745))');
// Keep the original model IDs for saves. Both banks have the same order.
// Off-road cars follow the starters, so every earlier ID keeps its place.
const extra=[...JSON.parse(read('src/starters.json')),...JSON.parse(read('src/offroad.json'))];
const [players,grid]=JSON.parse(read('src/models.json'));
const originalModels=JSON.parse(code.match(/var cy=(\[.*?\]);var ko=/)[1]);
const faces=JSON.parse(read('src/sports.json'));
const stored=originalModels.map((name,index)=>faces[index]||name);
const collection=JSON.parse(read('src/solara-cars.json'));
const bayModels=JSON.parse(read('src/solara-models.json'));
// Solara's nine new cars hold IDs 55 to 63. Late off-road cars follow them.
// Every original car is for sale since Chapter 12.
const bayCount=collection.filter(car=>car.id>=36).length;
const extraIds=extra.map((car,index)=>36+index+(car.late?bayCount:0));
const rosterIds=[...originalModels.slice(0,36).keys(),...extraIds];
const playerBank=stored.slice(0,36),gridBank=stored.slice(36);
extraIds.forEach((id,index)=>{playerBank[id]=players[index];gridBank[id]=grid[index]});
for(const {id} of collection)[playerBank[id],gridBank[id]]=bayModels[id];
const activeModels=playerBank.flatMap((name,id)=>[name,gridBank[id]]);
const banks=[...playerBank,...gridBank];
if(banks.length!==2*(36+extra.length+bayCount)||banks.includes(undefined))throw Error('Model IDs do not line up');
for(const name of [...players,...grid,...Object.values(faces),...Object.values(bayModels).flat()]){
  const hash=createHash('sha256').update(readFileSync(name)).digest('hex').slice(0,14);
  if(!name.endsWith(hash+'.bin'))throw Error('Stale model '+name);
}
replace('var cy='+JSON.stringify(originalModels),'var cy='+JSON.stringify(banks));
replace('const priceList = [','const solaraCollection='+JSON.stringify(collection)+';\nconst starterIds='+JSON.stringify(rosterIds)+';\nconst newStarters='+JSON.stringify(extra)+';\nconst priceList = [');
replace('Ps=je.map((i,e)=>e).sort((i,e)=>je[i].family-je[e].family||je[i].price-je[e].price),Oo=','Ps=starterIds.slice().sort((i,e)=>je[i].price-je[e].price),Oo=');
replace('Oo=[0,6,7,1,9,10,3,8,21,12,16,22]','Oo=[0,6,7,1,9,10,38,8,41,39,11,13]');
replace('for(let r of[0,1,2,3])s.add(r)','for(let r of[0,1,6,7])s.add(r)');
replace('[1,0,3,2,0,1].map','[1,0,7,6,0,1].map');
replace('"All "+je.length+" cars"','"All "+Ps.length+" cars"');
replace('"Hypercars","Legends"]','"Hypercars","Legends","Rally","4×4 & Desert"]');
replace('<div class="caption">${pf[e.family]} &nbsp; ${Ps.indexOf(ft)+1} / ${je.length}</div>','${garageSections(ft)}<div class="caption">${pf[e.family]}</div>');
replace('(Ps.indexOf(ft)+1)+" / "+Ps.length','garagePlace(ft)');
replace('wt("query").oninput=wt("family").onchange=i,i()','wt("query").oninput=wt("family").onchange=i,i(),wt("inventory").querySelector(".selected")?.scrollIntoView({block:"center"})');
replace('ft=Ps[Tt(Ps.indexOf(ft)+(i==="prev"?-1:1),je.length)]','ft=garageSet(ft).at((garageSet(ft).indexOf(ft)+(i==="prev"?-1:1))%garageSet(ft).length)');
replace('${c("Lateral grip"','${e.terrain?terrainBars(e):c("Lateral grip"');
replace('${c("Durability",e.armor,e.armor+" HP",280)}','${e.terrain?"":c("Durability",e.armor,e.armor+" HP",280)}');
replace('":"Available")+" ','":e.job||"Available")+" ');
replace('return Ps.filter(e=>je[e].name!==i.name&&je[e].family!==7)','return roadCars().filter(e=>je[e].name!==i.name)');
replace('test(i)&&(kr(),ft=+i.slice(4)','test(i)&&(Ps.includes(+i.slice(4))||previewIds.includes(+i.slice(4)))&&(kr(),ft=+i.slice(4)');
replace('if(!ph(ft))return;let t=purchaseCost(ft)','if(!Ps.includes(ft)||!ph(ft))return;let t=purchaseCost(ft)');
replace('he.paint=je.map','selectStarter(he);he.paint=je.map');
section('function Ly(i,e){','function Hi(){','function Ly(i,e){const wins=he.victories[i];if(!wins.includes(e))wins.push(e)}');
replace('t.geometry.dispose(),t.material.dispose()', 't.geometry.dispose(),t.material.map?.dispose(),t.material.dispose()');

// Reuse the existing fixed-size exhaust particle pool for tire dust. Kind 5 is snow.
replace('j.kind===1?.97:j.kind===2?', 'j.kind===3||j.kind===5?.24:j.kind===1?.97:j.kind===2?');
replace('if(A=T.count,T.drift>.22&&T.v>7)', 'A=T.count;if(T.terrain>0&&!T.air&&!T.overturned&&T.v>4){for(let B of[-1,1])F(me?.world?.ice?5:3,B*(r-.12),.12,a)}else if(!T.air&&!T.overturned&&T.drift>.22&&T.v>7)');
replace('s(v,r-.12,a,T.drift>.27&&T.v>7,P)', 's(v,r-.12,a,!T.air&&!T.overturned&&!T.terrain&&T.drift>.27&&T.v>7,P)');

// Extend the existing bounded spark/smoke pool for dust and fragments. The
// road modes sharing this shader keep their previous particles and sounds.
replace('vec3 col=data.z>1.5?',`if(data.z>3.5&&data.z<4.5)shape=1.-smoothstep(.57,.73,abs(uv.x)+abs(uv.y*.68));
 vec3 col=data.z>4.5?vec3(.80,.86,.93):data.z>3.5?vec3(.095,.081,.072):data.z>2.5?vec3(.54,.38,.235):data.z>1.5?`);
replace('re=B===1?12:2.7','re=B===4?9:B===3||B===5?5:B===1?12:2.7');
replace('j.kind===1&&(j.vel.y-=C*12.6)','(j.kind===1||j.kind===4)&&(j.vel.y-=C*12.6)');
replace('j.kind===1?54:152+677*se','j.kind===4?79:j.kind===1?54:152+677*se');
replace('if(A!==T.count&&T.smack>.1)',`
 if(T.travel){
   if(A!==T.count&&T.smack>.16){
     for(let k=0;k<11*T.smack;k++)F(4,T.hitX,.43,T.hitZ);
     if(T.terrain)for(let k=0;k<16*T.smack;k++)F(3,T.hitX,.29,T.hitZ);
   }
 }
 if(A!==T.count&&T.smack>.1)`);
replace('ed=i.count}function Cy(',`else if(i.landing>0&&i.landing!==i.heardLanding){
   i.heardLanding=i.landing;Us(54,.095);
 }ed=i.count}function Cy(`);

// Three more street races for the West Coast. Bests are saved by position, so append.
replace('"baths","west","02"]}]','"baths","west","02"]},{name:"Tide Runner",reward:6100,stops:["cliff","sea","pier","isle","hwy","wharf","port","silos"]},{name:"Ridge Runner",reward:7600,stops:["quarry","look","ridge","summit","falls","mill","forest","vale"]},{name:"Crosstown Marathon",reward:8400,stops:["runway","market","42","40","bank","opera","museum","court","chapel","old"]}]');

// Red Canyon is isolated from career, highway and city simulation.
const terrainFiles=JSON.parse(read('src/materials.json'));
const tiles=Object.values(terrainFiles).map(n=>'materials/'+n+'.jpg');
const scans=tiles.map(name=>readFileSync(name));
replace('var wt=i=>document.getElementById','const terrainFiles='+JSON.stringify(terrainFiles)+';\n'+read('src/graphics.js')+'\n'+read('src/surfaces.js')+'\n'+read('src/contact.js')+'\n'+read('src/buildings.js')+'\n'+read('src/forest.js')+'\n'+read('src/junction.js')+'\n'+read('src/solara-coast.js')+'\n'+read('src/solara-suburbs.js')+'\n'+read('src/solara-freight.js')+'\n'+read('src/solara-wild.js')+'\n'+read('src/solara-city.js')+'\n'+read('src/solara-assets.js')+'\n'+read('src/solara-light.js')+'\n'+read('src/solara-scene.js')+'\n'+read('src/solara-map.js')+'\n'+read('src/junction-scene.js')+'\n'+read('src/impact.js')+'\n'+read('src/canyon.js')+'\n'+read('src/frontier-missions.js')+'\n'+read('src/race-list.js')+'\n'+read('src/races.js')+'\n'+read('src/frontier-scene.js')+'\n'+read('src/canyon-scene.js')+'\n'+read('src/canyon-ui.js')+'\nvar wt=i=>document.getElementById');
replace('At("Version","1.5.1")','At("Version","1.29.0")');
section('c("city","', '+(kt?ke("events"',`ke("worlds",'<div class="symbol">◇</div><div><div class="title">Open Worlds</div><div class="sub">6 regions · Free drive</div></div>',"mode worldButton")`);
replace('function dn(i){var e;', `function dn(i){var e;if(ir.hidden&&canyonAction(i))return;
 if(ir.hidden&&!me&&Ti==="garage"&&/^section[012]$/.test(i)){
   const section=+i.at(-1);
   if(garageSection(ft)!==section){ft=section===2?previewIds[0]:Ps.find(id=>garageSection(id)===section);Hn()}
   return;
 }
 if(ir.hidden&&!me&&Ti==="garage"&&i==="testBay"&&je[ft].preview&&ph(ft)){
   canyonLaunch={kt,ht,jn,preview:ft};
   frontierChoice=solaraRegion;canyonKit=false;canyonStart=0;canyonRelief=null;
   kt=true;ht=false;jn=-1;fd();return;
 }`);
replace('kt=!!Je.street,jn=-1','kt=!!(Je.street||Je.canyon),jn=-1');
replace('let e=i.street?.path||','let e=i.course?.path||i.street?.path||');
replace('(i.street?.gates||[]).map(h=>l','((i.course||i.street)?.gates||[]).map(h=>l');
replace('function Eh(){if(kr()', 'function Eh(){if(canyonLaunch){({kt,ht,jn}=canyonLaunch);canyonLaunch=null}if(kr()');
replace('Je?.name||sn[i].name','canyonLaunch?(canyonLaunch.race?.name||frontierChoice?.name||"Red Canyon"):Je?.name||sn[i].name');
replace('n=Je?Wm(Je,t):kt?', 'n=canyonLaunch?expedition(t):Je?Wm(Je,t):kt?');
replace('return Uy();let e=me.state','return Uy();if(me.mission)return raceResult();let e=me.state');
replace('if(kt)for(let r of[0,1,6,7])','if(kt&&!canyonLaunch)for(let r of[0,1,6,7])');
replace('try{await Promise.all([Ka(e),...Array.from(s,r=>Ka(r,!0))])}', 'if(n.canyon)for(const id of expeditionBodies(n.world))s.add(id);try{await Promise.all([Ka(e),...Array.from(s,r=>Ka(r,!0)),n.canyon?prepareExpedition(n,he.quality):null])}');
replace('function ky(){ag(),Os=me.zone(),','function ky(){ag();Os=me.zone();if(me.canyon){Wn.far=me.world.region?11500:3200;Wn.updateProjectionMatrix();li.toneMappingExposure=.97;Mn=canyonScene(me,bn);return;}');
replace('if(Wy(e,i),Vy(e),kt)return Gy(i);','Wy(e,i);Vy(e);if(me.canyon)return Mn.render(i);if(kt)return Gy(i);');
replace('TouchCtl.rebuilt()}function St(',`TouchCtl.rebuilt();if(me.mission){
  Gn.querySelector("[data-do=street]").remove();
  if(me.mission.sideRace){
    const timed=isTimed(me.mission);
    Gn.querySelector(".topleft .label").textContent=timed?"Gates":"Position";
    Gn.querySelector(".topright .label").textContent=timed?"Time left":"Race time";
  }
}else if(me.canyon){
  Gn.querySelector(".topleft .label").textContent="Terrain";
  Gn.querySelector(".topright .label").textContent="Elevation";
  const shop=Gn.querySelector("[data-do=street]");shop.id="pitService";shop.textContent="Tires";shop.hidden=true;
  shop.insertAdjacentHTML("beforebegin",ke("races","Races","streetBtn"));
}}function St(`);
replace('if(kt)return ci("Paused",','if(me.mission)return racePause();if(me.canyon)return ci(me.world.region?.name||"Red Canyon",At("Distance",Dn(me.state.distance))+ke("resume","Resume","action")+ke("map","Map & travel","secondary")+ke("reset","Reset car","secondary")+ke("options","Settings","secondary")+ke("exit","Back to menu","secondary"),"pause");if(kt)return ci("Paused",');

// Loan only for Solara free drive. No ownership, credit, or upgrade writes.
replace('let e=Je?.loan??he.id,t=Je?bh(Je,he):Go(e,he.levels[e])',
        'let e=canyonLaunch?.preview??Je?.loan??he.id,t=Je?bh(Je,he):Go(e,je[e].preview?[]:he.levels[e])');
replace('let i=he.levels[ft],e=Go(ft,i)','let i=je[ft].preview?undefined:he.levels[ft],e=Go(ft,i)');
replace('e.family===7&&!i?legendInfo(ft)','e.preview?e.job:e.family===7&&!i?legendInfo(ft)');
replace('${ke("buy",i?', '${e.preview?ke("testBay","Test drive · Solara Bay","action"):ke("buy",i?');
replace('wt("inventory").innerHTML=Ps.map','wt("inventory").innerHTML=[...Ps,...previewIds].map');
replace('s=!!he.levels[t];return Yo===-1&&!s||Yo>=0&&Yo!==n.family',
        's=!n.preview&&!!he.levels[t];return Yo===-1&&!s||Yo===10&&!n.preview||Yo>=0&&Yo!==10&&(n.preview||Yo!==n.family)');
replace('Go(t,he.levels[t]).speed','Go(t,n.preview?[]:he.levels[t]).speed');
replace('s?t===he.id?"Equipped":"Owned":purchaseCost(t)?','n.preview?"Test drive":s?t===he.id?"Equipped":"Owned":purchaseCost(t)?');
replace('"All "+Ps.length+" cars"','"All "+(Ps.length+previewIds.length)+" cars"');
replace('...pf].map','...pf,"Solara"].map');
replace('Yo=-2,Fy()','Yo=je[ft].preview?10:-2,Fy()');
replace('Js=i=>i.engine==="Quad electric"','Js=i=>i.engine.includes("electric")');
// Reuse the four existing oscillators. Separate the two EV motors and
// change harmonic spacing and intake resonance by engine configuration.
replace('td.forEach((h,u)=>{h[0].type=tl?', `if(n.bay){
  if(tl)l=Or.startsWith('Twin')?[.75,.757,1.125,1.51]:[1,1.014,1.997,2.51];
  else if(Or.includes('V16')){l=[1,.5,1.002,1.998];Zm*=1.13;Km=.86}
  else if(Or.includes('W12')){l=[1,.667,1.333,2.001];Km=.82}
  else if(Or.includes('V10')){l=[1,1.251,2,2.499];Zm*=1.07}
  else if(Or.includes('V6')){l=[1,.665,1.5,2.003];Km=1.22}
  else if(Or.includes('boxer')){l=[1,.48,1.508,2.006];Km=1.14}
}
td.forEach((h,u)=>{h[0].type=tl?`);
replace('let T=[15,27,29,33,35].includes(n)','let T=!t.bay&&[15,27,29,33,35].includes(n)');
replace('S.visible=!1,e.body.add(S)','t.bay&&S.position.set(_*.643,t.terrain?.399:t.family===4?.277:.231,o+.012);S.visible=!1,e.body.add(S)');
replace('if(!t.engine.includes("electric"))','if(!t.engine.includes("electric")&&n!==63)');
replace('i===0&&finishKora(x)','(i===0||je[i].bay)&&finishKora(x)');
replace('x.emissiveIntensity=!t&&i===0?.42:1','x.emissiveIntensity=!t&&(i===0||je[i].bay)?.42:1');
replace('function Eh(){if(canyonLaunch)', 'function Eh(){const preview=canyonLaunch?.preview;if(canyonLaunch)');
replace('Gn.hidden=cs.hidden=!0,Ti="drive",Hn()}function Lh()', 'Gn.hidden=cs.hidden=!0,Ti=preview!=null?"garage":"drive",Hn()}function Lh()');

code=code.replace(/[ \t]+$/gm,"");
new Function(code);
const releaseHash=createHash('sha256');
for(const scan of scans)releaseHash.update(scan);
const hash=releaseHash.update(code).update(read('index.html').replace(/game-[a-f0-9]+\.js/,'game.js')).digest('hex').slice(0,14);
const file='game-'+hash+'.js';
writeFileSync(file,code);
for(const name of ['index.html','sw.js']){
  let content=read(name);
  if(name==='sw.js'){
    const shell=JSON.parse(content.match(/^const shell=(.+?),version=/)[1]).filter(f=>!f.startsWith('materials/'));
    content=content.replace(/^const shell=.+?,version=/,'const shell='+JSON.stringify([...shell,...tiles])+',version=')
      .replace(/models=\[.*?\]/,'models='+JSON.stringify(activeModels));
  }
  writeFileSync(name,content.replace(/game-[a-f0-9]+\.js/g,file).replace(/version="[a-f0-9]{14}"/,'version="'+hash+'"'));
}
console.log(file);
