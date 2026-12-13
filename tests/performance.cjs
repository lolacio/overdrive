// Compare the old and new math against the same roads. Times concern CPU work
// in these functions only. A GPU/device frame-rate measurement is separate.
const assert=require('node:assert/strict');
const {engine}=require('./engine.cjs');
const before=engine('game-1c78724f6bc013.js'), after=engine();
for(let zone=0;zone<4;zone++)for(const rev of [true,false]){
  const a=before.Ls(zone,false,rev),b=after.Ls(zone,false,rev);
  assert.deepEqual(a.table,b.table);
  assert.equal(b,after.Ls(zone,false,rev));
}
const routes=after.os.filter(e=>e.street).map(e=>e.street);
for(const route of routes){
  const old=before.Ay(route,12),now=after.Ay(route,12);
  for(let d=0;d<route.length;d+=13)assert.deepEqual(old(d,-2.46),now(d,-2.46));
}
const drive={gas:.8,brake:0,turn:.05,nitro:false,hand:false};
function roam(engine,steps){
  const race=engine._h(-1,engine.Go(0),null);
  for(let step=0;step<steps;step++)race.step(1/120,drive);
  return race;
}
// Compare the original linear traffic lookup with binary search under
// identical player physics. The 1.3 Kora no longer drives the same line.
const linear=engine(undefined,source=>{
  const lookup=source.replace('edgeAt(h.s)','n.find(w=>w.start+w.e.len>h.s)')
    .replace('edgeAt(T)','n.find(v=>v.start+v.e.len>T)');
  assert(!lookup.includes('edgeAt(h.s)')&&!lookup.includes('edgeAt(T)')&&lookup!==source);
  return lookup;
});
const baseline=roam(linear,1200),current=roam(after,1200);
assert.deepEqual(current.state,baseline.state);
const withoutModel=({id,...state})=>state;
assert.deepEqual(JSON.stringify(current.opponents.map(withoutModel)),JSON.stringify(baseline.opponents.map(withoutModel)));
function measure(fn){
  fn();
  const times=[];
  for(let rep=0;rep<5;rep++){
    const start=performance.now();
    fn();
    times.push(performance.now()-start);
  }
  return times.sort((a,b)=>a-b)[2].toFixed(2);
}
for(const [label,run] of [
  ['Prepare all street racing lines',g=>routes.forEach(route=>g.Ay(route,12))],
  ['Load four circuit paths again',g=>{for(let zone=0;zone<4;zone++)g.Ls(zone,false)}],
  ['Simulate 3s in free roam',g=>roam(g===before?linear:g,360)]
]){
  console.log(label,measure(()=>run(before)),'→',measure(()=>run(after)),'ms');
}
