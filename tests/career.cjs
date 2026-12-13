const assert=require('node:assert/strict');
const fs=require('node:fs');
const {engine,filename}=require('./engine.cjs');
const game=engine();
const {os,Ds,je,bh,Wm,Fr,qo,Gm,Qf,migrateCareer,configureMission,chooseDifficulty,isTimed}=game;
const sw=fs.readFileSync('sw.js','utf8');
assert(sw.includes(filename)&&sw.includes('version="'+filename.slice(5,-3)+'"'));
assert.deepEqual(Ds.map(ch=>ch.length),[...Array(12).fill(15),70]);
assert.equal(new Set(os.map(e=>e.name)).size,250);
assert.deepEqual(Ds.map(ch=>ch.reduce((sum,e)=>sum+e.reward,0)),[26000,48500,86500,140000,210000,315000,475000,710000,1065000,1595000,2390000,3590000,20475000]);
const saved={money:1200,levels:{0:[1,0,0,0]},id:0,career:{0:{win:true},5:{win:true},11:{win:true},35:{win:true}}};
migrateCareer(saved);
assert(saved.career[0].win&&saved.career[14].win&&!saved.career[35]);
assert(game.Mh(saved.career,2)&&!game.Mh(saved.career,3));
assert(saved.legacyCareer[35].win&&saved.money===1200&&saved.levels[0][0]===1);
const migrated=JSON.stringify(saved);
migrateCareer(saved);
assert.equal(JSON.stringify(saved),migrated);
const profile={id:0,levels:{0:[]},victories:{street:[],circuit:[]}};
game.setSave(profile);
const bands={D:[2000,15000],C:[18000,55000],B:[60000,300000],A:[180000,980000],S:[550000,2400000],X:[2400000,8000000],elite:[9000000,15000000]};
je.forEach((car,id)=>{
  assert.equal(game.purchaseCost(id),car.price);
  assert(game.js(car)<=2);
  if(car.preview){assert.equal(car.price,null);return}
  if(id===0)return;
  const [min,max]=bands[car.elite?'elite':car.grade];
  assert(car.price>=min&&car.price<=max,car.name);
});
// Only a full career earns the Helix P1. Ghost 73 is always bought.
profile.career=Object.fromEntries(os.slice(1).map(e=>[e.id,{win:true}]));
assert.equal(game.purchaseCost(35),12000000);
profile.career[os[0].id]={win:true};
assert.equal(game.purchaseCost(35),0);
assert.equal(game.purchaseCost(34),je[34].price);
profile.career={};
const scores={},levels={0:[]},clean={clock:60,count:0,reset:0};
for(const [index,ch] of Ds.slice(0,12).entries()){
  for(let i=0;i<11;i++){
    assert.equal(qo(scores,ch[5]),i>=3);
    assert.equal(qo(scores,ch[10]),i>=7);
    assert(!qo(scores,ch[14]));
    assert.equal(Fr(scores),ch[i]);
    Gm(ch[i],scores,clean,true,levels);
  }
  assert.equal(Fr(scores),ch[14]);
  assert(qo(scores,ch[14]));
  Gm(ch[14],scores,clean,true,levels);
  if(index<Ds.length-1)assert.equal(Fr(scores),Ds[index+1][0]);
}
const bay=Ds[12];
assert.equal(Fr(scores),bay[0]);
for(let i=0;i<55;i++){
  assert.equal(Fr(scores),bay[i]);
  assert(!qo(scores,bay.at(-1)));
  if(i>0&&i%4===0)assert(qo(scores,bay[i/4*5]));
  Gm(bay[i],scores,clean,true,levels);
}
assert.equal(Fr(scores),bay.at(-1));
Gm(bay.at(-1),scores,clean,true,levels);
for(const event of bay.slice(55,-1)){
  const result=Gm(event,scores,clean,true,levels);
  assert.equal(!!result.gift,event.slot===68);
  assert.equal(Gm(event,scores,clean,true,levels).total,Math.round(.75*event.reward));
}
for(const chapter of Ds.slice(0,12)){
  for(const event of chapter.slice(11,14)){
    const result=Gm(event,scores,clean,true,levels);
    assert.equal(!!result.gift,event.slot===13);
    assert.equal(Gm(event,scores,clean,true,levels).total,Math.round(.75*event.reward));
  }
}
assert.equal(Fr(scores),os.at(-1));
const record={};
assert.equal(Gm(os[0],record,clean,false,levels).total,0);
assert.equal(Gm(os[0],record,clean,true,levels).total,1200);
assert.equal(Qf(os[0],record),750);
chooseDifficulty(saved,os[0],2);
assert.equal(os[1].level,1);
assert.equal(Gm(os[0],record,{...clean,count:1},true,levels).total,938);
assert.equal(Gm(os[0],record,clean,true,levels).total,1063);
assert.equal(Gm(os[0],record,clean,true,levels).total,938);
const prevSave={difficulty:3,westCoastVersion:1,career:{}};
migrateCareer(prevSave);
assert(os.every(e=>e.level===3));
chooseDifficulty(prevSave,os[0],0);
chooseDifficulty(prevSave,os[1],1);
migrateCareer(JSON.parse(JSON.stringify(prevSave)));
// Easy is gone. A save that still holds it moves to Normal.
assert.deepEqual(os.slice(0,3).map(e=>e.level),[3,1,3]);
migrateCareer({westCoastVersion:1,career:{},missionDifficulty:[0,2]});
assert.deepEqual(os.slice(0,3).map(e=>e.level),[1,2,1]);
const sweepScores={};
for(const [level,pay] of [1000,1250,1500].entries()){
  chooseDifficulty(prevSave,os[0],level+1);
  assert.equal(Qf(os[0],{}),pay);
  const win=Gm(os[0],sweepScores,{...clean,count:1},true,levels);
  assert.equal(win.total,level===0?pay:Math.round(pay*.75));
  assert.equal(win.first,level===0);
}
assert.equal(sweepScores[0].level,3);
const idle={turn:0,gas:0,brake:0,hand:false,nitro:false};
const previousTimes=new Map();
// Open-world races run on the same missions and never touch the career.
assert.deepEqual(game.raceMaps.map(map=>[map.name,game.mapRaces(map).length,map.chapter]),
  [['Red Canyon',12,4],['Emerald Hills',13,6],['Black Ice',13,8],['Paradise Island',14,10],['Solara Bay',48,12]]);
for(const map of game.raceMaps){
  const races=game.mapRaces(map),first=Ds[map.chapter][0].baseReward,starts=[];
  assert.equal(new Set(races.map(event=>event.name)).size,races.length);
  // Each map opens with its chapter, after the boss duel before it.
  game.setSave({career:{}});assert(!game.racesOpen(map));
  game.setSave({career:{[map.chapter*15-1]:{win:true}}});assert(game.racesOpen(map));
  for(const event of races){
    const [start]=event.course.gates;
    assert(starts.every(p=>Math.hypot(p.x-start.x,p.z-start.z)>44),event.name+' shares a start line');starts.push(start);
    assert(!os.includes(event)&&event.reward>0&&event.reward<first*1.4,event.name);
    for(let level=1;level<4;level++){configureMission(event,level);assert(!/undefined|NaN/.test(game.el(event)),event.name)}
    configureMission(event,1);
    const race=game.canyonMission(event,game.Go(event.road?29:66)),s=race.state,scored=['radar','redline','draft','close','chain'].includes(event.format);
    assert.equal(race.opponents.length,event.rivals);
    s.clock=.01;if(event.goalPoints)s.points=event.goalPoints;
    for(const gate of event.course.gates.slice(1)){race.warp(gate);race.step(.001,idle)}
    assert(s.done,event.name);assert.equal(race.result().won,!scored,event.name);
  }
}
// Trails below Solara's mountain lakes are dry.
{
  const bay=game.canyonWorld(game.solaraRegion);
  for(const road of bay.roads)for(const p of road.path)assert(!bay.flooded(p.x,p.z,p.y),road.name);
}
game.setSave(profile);
assert.deepEqual(os.filter(e=>e.canyon&&e.format==='terrain').map(e=>e.rivals),Array(12).fill(3));
assert.deepEqual(os.filter(e=>e.canyon&&!e.bay&&e.format==='drift').map(e=>e.goal),[600,1000,1200,1400,1200,1600,2000,1500,2000,1500,1800,2000]);
const streets=os.filter(e=>!e.canyon),frontier=os.filter(e=>e.canyon&&!e.bay);
for(let level=1;level<4;level++){
  os.forEach(e=>configureMission(e,level));
  for(const event of frontier){
    assert.equal(event.reward,Math.round(event.baseReward*[0,1,1.25,1.5][level]));
    const race=Wm(event,bh(event,profile)),s=race.state;
    const [pick,why]=game.advice(event);
    // Mixed routes suit a rally car, sealed ones any road car.
    assert((event.road||game.offRoad(pick))&&why,event.name);
    assert.equal(race.opponents.length,event.rivals);
    assert.equal(race.traffic.cars.length>0,event.rivals<=1,event.name);
    for(let tick=0;tick<900;tick++)race.step(1/120,{...idle,gas:1});
    assert(Number.isFinite(s.v)&&s.clock>0&&s.place>=1&&s.place<=event.rivals+1,event.name);
    assert(race.opponents.every(r=>Number.isFinite(r.y)&&Math.abs(r.pitch)<1.2),event.name+' rival off the ground');
    assert(s.skills.total<=event.baseReward*.15+1);
    if(isTimed(event)){
      const limit=race.status(s).left+s.clock;
      assert(limit>race.pace.time*.89&&(level===1||previousTimes.get(event)>limit),event.name);
      previousTimes.set(event,limit);
      s.clock=1e5;race.step(.001,idle);
      assert.equal(race.result().reason,'Out of time');
    }
    if(level!==1)continue;
    // Touch every gate in order. Goals and places decide the result.
    const run=Wm(event,bh(event,profile)),t=run.state;
    t.clock=.01;
    for(const gate of event.course.gates.slice(1)){run.warp(gate);run.step(.001,idle)}
    const {done,won,reason}=run.result();
    assert(done&&(won||event.goalPoints&&/missed/.test(reason)),event.name+' '+reason);
  }
  for(const event of streets){
    assert.equal(event.reward,Math.round(event.baseReward*[0,1,1.25,1.5][level]));
    const car=bh(event,profile);
    const race=Wm(event,car);
    assert(event.length>0&&Number.isFinite(event.length));
    assert.equal(!!event.traffic,event.rivals<=1);
    const traffic=race.opponents.filter(car=>event.meters||car.traffic);
    assert.equal(traffic.length>0,event.rivals<=1,event.name);
    assert.equal(race.opponents.length-traffic.length,event.rivals);
    const start=traffic.map(car=>car.s);
    if(!event.meters)assert(traffic.every(car=>car.s>=120));
    if(event.street){
      const gates=event.street.gates;
      const chain=[gates[0].id];
      gates.slice(1).forEach((gate,index)=>{
        for(const {e,forward} of game.Is(gates[index],gate).steps)chain.push(forward?e.b.id:e.a.id);
      });
      assert(!chain.some((a,k)=>a===chain[k+2]),event.name+' U-turn');
      assert(race.opponents.every(r=>Number.isFinite(r.h)));
    }
    for(let tick=0;tick<390;tick++)race.step(1/120,{...idle,gas:1});
    assert(!race.result().done&&Number.isFinite(race.state.v)&&race.state.v>0,event.name);
    assert(traffic.every((car,i)=>Number.isFinite(car.s)&&car.s!==start[i]),event.name);
    if(!event.meters)assert(race.state.place>=1&&race.state.place<=event.rivals+1,event.name);
    if(isTimed(event)||event.meters){
      const limit=race.status(race.state).left;
      assert(limit>0&&Number.isFinite(limit),event.name);
      assert(level===1||previousTimes.get(event)>limit,event.name);
      previousTimes.set(event,limit);
    }
    if(isTimed(event)){
      assert.equal(race.splits.length,event.street.gates.length-1);
      assert(race.splits.every((time,i)=>Number.isFinite(time)&&time>(race.splits[i-1]||0)));
      race.state.clock=1e5;
      race.step(.001,idle);
      assert.equal(race.result().reason,'Out of time');
    }
  }
}
os.forEach(e=>configureMission(e,1));
function finish(event,score=0,hits=0){
  const race=Wm(event,bh(event,profile));
  Object.assign(race.state,{clock:1,count:hits,done:true});
  race.state.skills.total=score;
  race.step(.001,idle);
  return race.result();
}
assert.equal(finish(os[4]).reason,'Drift target missed');
assert(finish(os[4],45).won);
assert.equal(finish(os[6],0,1).reason,'Delivery damaged');
assert(finish(os[6]).won);
const past={westCoastVersion:1,levels:{},career:Object.fromEntries(os.slice(0,180).map(e=>[e.id,{win:true}]))};
migrateCareer(past);game.setSave(past);
assert.equal(game.purchaseCost(35),0);
assert.equal(Fr(past.career),bay[0]);
assert.equal(new Set(bay.map(e=>e.format)).size,18);
assert.equal(new Set(bay.map(e=>JSON.stringify(e.course.gates))).size,70);
for(const e of bay){
  assert.equal(e.id,180+e.slot);
  assert(e.length>500&&e.course.path.every(p=>Number.isFinite(p.s+p.h+p.bend)),e.name);
  for(let level=1;level<4;level++){
    configureMission(e,level);
    assert.equal(e.reward,Math.round(e.baseReward*[0,1,1.25,1.5][level]));
    assert(!/undefined|NaN/.test(game.el(e))&&game.el(e),e.name);
  }
  configureMission(e,1);
  const run=Wm(e,game.Go(e.loan??e.rec[0])),s=run.state;
  assert(run.world.solara&&run.pace.time>0&&Number.isFinite(run.pace.time),e.name);
  assert.equal(run.traffic.cars.length>0,e.rivals<=1,e.name);
  assert.equal(run.opponents.length,e.rivals);
  assert.equal(run.night,e.night);
  for(let i=0;i<210;i++)run.step(1/60,{...idle,gas:1});
  assert(Number.isFinite(s.v+s.y)&&s.v>0&&run.opponents.every(r=>Number.isFinite(r.y)),e.name);
  if(e.roof&&e.roof<184){
    for(let i=0;i<1500&&!s.done;i++){
      const x=s.x-e.course.path[0].x;
      run.step(1/60,{...idle,gas:e.precision&&x>=120&&x<222?0:1});
    }
    assert(run.result().won&&s.points>=e.goalPoints,e.name);
  }else if(e.format==='relay'){
    for(const gate of e.course.gates.slice(1)){run.warp(gate);run.step(.001,idle)}
    assert(!s.done&&s.gate<e.course.gates.length-1,e.name);
  }else{
    for(const gate of e.course.gates.slice(1)){run.warp(gate);run.step(.001,idle)}
    assert(s.done,e.name);
    const needScore=['radar','redline','draft','close','chain','drift','stunt'].includes(e.format);
    assert.equal(run.result().won,!needScore,e.name);
    if(e.knock)assert.equal(run.opponents.filter(r=>r.out).length,2);
  }
}
console.log('Passed 250 events, difficulty, awards, loans, migration, objectives and rooftop jumps');
