const assert = require('node:assert/strict');
const fs = require('node:fs');
const {gunzipSync} = require('node:zlib');
const {engine} = require('./engine.cjs');
const current=engine(), legacy=engine('game-1c78724f6bc013.js');
const {cy,Ps,je,os,Go,vh,selectStarter}=current;
const manifest=JSON.parse(fs.readFileSync('sw.js','utf8').match(/models=(\[.*?\])/)[1]);
assert.equal(manifest.length,134);
assert.equal(je.length,67);
assert.equal(cy.length,134);
assert.equal(new Set(cy).size,134);
assert.equal(new Set(Ps).size,58);
assert.deepEqual(Ps.filter(current.offRoad).sort((a,b)=>a-b),[45,46,47,48,49,50,51,52,53,54,64,65,66]);
assert.deepEqual([...Ps],[...Ps].sort((a,b)=>je[a].price-je[b].price));
assert.equal(new Set([50,51,52,53,54].map(id=>Go(id).loose)).size,5);
// Studded tires hold ice better than any other car.
assert(Go(64).terrain.ice>Go(65).terrain.ice&&Go(65).terrain.ice>.58);
assert.equal(Ps.filter(id=>je[id].grade==='D').length,9);
assert.equal(Ps.filter(id=>je[id].grade==='C').length,9);
for(const [id,car] of je.entries()){
  assert.equal(Ps.includes(id),!car.preview);
  if(id<36)assert.equal(car.name,legacy.je[id].name);
  for(const index of [id,id+je.length]){
    assert.equal(manifest.includes(cy[index]),Ps.includes(id)||!!car.preview);
    const buf=gunzipSync(fs.readFileSync(cy[index]));
    assert.equal(buf.readUInt32LE(8),buf.length);
    const model=JSON.parse(buf.subarray(20,20+buf.readUInt32LE(12)).toString());
    assert.equal(model.nodes.filter(n=>n.name?.startsWith('Wheel_')).length,4);
    assert(model.materials.some(m=>m.name==='Stop'));
    assert(model.materials.some(m=>m.name==='Paint'));
    if(id>=36)assert.equal(model.nodes[0].name,car.name.replaceAll(' ','_'));
    const face={2:'vanta',14:'kite',15:'sora',23:'lenz',30:'veloce'}[id];
    if(car.bay){
      assert(cy[index].startsWith("cars/solara-"+id+"-"));
      assert.equal(model.nodes.some(n=>n.name==="Airbrake"),index===id&&car.wing==="active");
      assert(model.materials.some(m=>m.name==="LED"));
    }else if(face)assert(cy[index].startsWith('cars/'+face+(index===id?'-face-':'-grid-')));
    else if(id<36&&(index!==0))assert(cy[index].startsWith('cars/'+(id+(index===id?0:36))+'-'));
  }
}
for(const id of Ps){
  const race=vh(0,false,Go(id));
  assert(race.opponents.every(op=>Ps.includes(op.id)&&!current.offRoad(op.id)));
  for(let i=0;i<450;i++)race.step(1/120,{gas:1,brake:0,turn:0,hand:false,nitro:false});
  assert(Number.isFinite(race.state.v)&&race.state.v>0);
}
for(const event of os){
  if(event.bay&&je[event.loan]?.preview){
    assert.equal(event.rec[0],event.loan);
    assert.equal(je[event.loan].price,null);
    assert(Ps.includes(event.driver)&&Ps.includes(event.sweep));
    continue;
  }
  assert(Ps.includes(event.driver)&&Ps.includes(event.sweep)&&(!event.rec||Ps.includes(event.rec[0])));
  assert(event.loan==null||Ps.includes(event.loan));
}
const save={id:35,levels:{0:[],35:[2,3]},money:7289};
selectStarter(save);
assert.deepEqual(save,{id:35,levels:{0:[],35:[2,3]},money:7289});
console.log('Verified 45 road cars, 13 off-road cars, 9 previews, 134 models, price order, career grid, rewards and saved ownership');
