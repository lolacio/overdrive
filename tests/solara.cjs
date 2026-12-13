const assert=require('node:assert/strict');
const {solaraRegion,canyonDrive,Go}=require('./engine.cjs').engine();
const drive=canyonDrive(Go(0),0,false,solaraRegion),w=drive.world;
assert.equal(w.span,12000);
assert.equal(w.stops.length,12);
let meters=0;
const links=w.roads.map(()=>new Set());
for(const {id,path,length} of w.roads){
  meters+=length;
  for(const p of path){
    assert(Number.isFinite(p.y)&&p.y>0);
    const branch=w.locate(p.x,p.z,p.y,0,id);
    if(branch&&Math.abs(p.y-branch.y)<.5){
      links[id].add(branch.road.id);links[branch.road.id].add(id);
    }
  }
}
const connected=new Set([w.ring]);
for(const id of connected)for(const other of links[id])connected.add(other);
assert.deepEqual(w.roads.filter(r=>!connected.has(r.id)).map(r=>r.name),[]);
assert(meters>300000);
for(const [i,p] of w.stops.entries()){
  drive.warp(p);
  assert.equal(w.district(p.x,p.z),i);
  assert.equal(drive.state.terrain,w.paved(p.road)?0:1);
  drive.step(1/60,{gas:1,turn:0,brake:0});
  assert(Number.isFinite(drive.state.y)&&!drive.state.edgeTime);
}
for(const x of [-3600,3240]){
  const top=w.nearest(x,0,w.cross),bottom=w.nearest(x,0,w.ring);
  assert(w.sample(x,0,top.y)-w.sample(x,0,bottom.y)>10);
}
// Check deck samples independently of the graphics quality setting.
assert.equal(w.garages.length,2);
for(const g of w.garages){
  for(const [u,h] of g.profile)assert(Math.abs(w.sample(g.x+u,g.z,h)-h)<.01);
  assert(w.sample(g.x+222,g.z)<w.deck(g,g.x+220)-13);
  assert.equal(w.surface(g.x+98,g.tunnelZ),0);
  assert(w.locate(g.x+98,g.tunnelZ)?.a.arcade);
}
assert(drive.traffic.cars.every(c=>Number.isFinite(c.pitch+c.y)));
const mid=w.nearest(-3100,-3900,w.tunnel);
assert(mid.tube&&w.ground(mid.x,mid.z)>mid.y+10);
console.log(w.roads.length,'connected routes,',Math.round(meters/100)/10,'km, 12 district starts, both flyovers and mountain tunnel');
