const assert = require('node:assert/strict');
const fs = require('node:fs');
const {gunzipSync} = require('node:zlib');
const {engine} = require('./engine.cjs');
const current=engine(), legacy=engine('game-1c78724f6bc013.js');
const {cy,Ps,je,os,Go,vh,selectStarter}=current;
const manifest=JSON.parse(fs.readFileSync('sw.js','utf8').match(/models=(\[.*?\])/)[1]);
assert.equal(manifest.length,46);
assert.equal(je.length,50);
assert.equal(cy.length,100);
assert.equal(new Set(cy).size,100);
assert.equal(new Set(Ps).size,23);
assert.deepEqual(Ps.filter(current.offRoad).sort((a,b)=>a-b),[45,46,47,48,49]);
assert.equal(Ps.filter(id=>je[id].grade==='D').length,9);
assert.equal(Ps.filter(id=>je[id].grade==='C').length,9);
for(const [id,car] of je.entries()){
  assert.equal(Ps.includes(id),['D','C'].includes(car.grade)||!!car.terrain);
  if(id<36)assert.equal(car.name,legacy.je[id].name);
  for(const index of [id,id+je.length]){
    assert.equal(manifest.includes(cy[index]),Ps.includes(id));
    const buf=gunzipSync(fs.readFileSync(cy[index]));
    assert.equal(buf.readUInt32LE(8),buf.length);
    const model=JSON.parse(buf.subarray(20,20+buf.readUInt32LE(12)).toString());
    assert.equal(model.nodes.filter(n=>n.name?.startsWith('Wheel_')).length,4);
    assert(model.materials.some(m=>m.name==='Stop'));
    assert(model.materials.some(m=>m.name==='Paint'));
    if(id>=36)assert.equal(model.nodes[0].name,car.name.replaceAll(' ','_'));
    if(id<36&&(index!==0))assert(cy[index].startsWith('cars/'+(id+(index===id?0:36))+'-'));
  }
}
for(const id of Ps){
  const race=vh(0,false,Go(id));
  assert(race.opponents.every(op=>Ps.includes(op.id)&&!current.offRoad(op.id)));
  for(let i=0;i<450;i++)race.step(1/120,{gas:1,brake:0,turn:0,hand:false,nitro:false});
  assert(Number.isFinite(race.state.v)&&race.state.v>0);
}
for(const event of os){
  assert(Ps.includes(event.driver));
  assert(event.loan==null||Ps.includes(event.loan));
}
const save={id:35,levels:{0:[],35:[2,3]},money:7289};
selectStarter(save);
assert.deepEqual(save,{id:0,parkedCar:35,levels:{0:[],35:[2,3]},money:7289});
console.log('Verified 18 starters, 5 rally cars, 27 archived cars, 100 models, career grid, rewards and saved ownership');
