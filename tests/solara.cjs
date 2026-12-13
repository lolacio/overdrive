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
    // Test edges as well as the centre. A road can look clear from
    // the middle while grass breaks through the outside lane on a turn.
    if(!p.high&&!p.tube)for(const u of [-.98,-.48,0,.48,.98]){
      const r=w.roads[id].width*u;
      assert(w.ground(p.x+r*Math.cos(p.h),p.z+r*Math.sin(p.h))<p.y,w.roads[id].name);
    }
    const branch=w.locate(p.x,p.z,p.y,0,id);
    if(id>=w.wild.first&&branch)assert(Math.abs(p.y-branch.y)<.5,w.roads[id].name);
    if(branch&&Math.abs(p.y-branch.y)<.5){
      links[id].add(branch.road.id);links[branch.road.id].add(id);
    }
  }
}
const connected=new Set([w.ring]);
for(const id of connected)for(const other of links[id])connected.add(other);
assert.deepEqual(w.roads.filter(r=>!connected.has(r.id)).map(r=>r.name),[]);
assert(meters>407000);
for(const {path,kind,name} of w.roads.slice(w.wild.first)){
  for(let i=1;i<path.length;i++){
    const p=path[i-1],q=path[i];
    assert(Math.abs(q.y-p.y)<p.len*(kind==='trail'?.321:.206),name);
    assert(w.ground(p.x,p.z)<p.y+.01,name);
  }
}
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
assert.equal(w.garages.length,3);
for(const g of w.garages){
  for(const [u,h] of g.profile)assert(Math.abs(w.sample(g.x+u,g.z,h)-h)<.01);
  assert(w.sample(g.x+222,g.z)<w.deck(g,g.x+220)-13);
  assert.equal(w.surface(g.x+98,g.tunnelZ),0);
  assert(w.locate(g.x+98,g.tunnelZ)?.a.arcade);
}
// The resort promenade passes directly below Sunbridge. A tyre on either
// road must stay on its own deck at identical horizontal coordinates.
const promenade=w.nearest(0,3636,w.seafront);
assert(w.sample(0,promenade.z,16)-w.sample(0,promenade.z,promenade.y)>10);
assert.equal(w.stops[1].road,w.seafront);
assert.equal(w.stops[2].road,w.quay);
for(const x of [1580,1740,1900])assert(w.ground(x,3850)<-2);
for(const [x,z,r] of w.islets){
  assert(w.ground(x,z)>3);
  assert(w.ground(x,z+r+28)<0);
}
// Garden circles have four connected approaches and an unpaved road
// centre reserved for the fountain. Gates meet the private loops.
assert.equal(w.stops[4].road,w.arcade);
for(const x of w.circles){
  assert(!w.locate(x,w.piazza));
  const ring=w.locate(x+38,w.piazza)?.road;
  assert(ring.loop&&links[ring.id].size===4);
}
for(const {loop,approach} of w.enclaves){
  assert(links[approach].has(loop)&&links[approach].size===2);
}
for(const [x,z,,,u,v] of w.links){
  assert(w.ground(x,z)>0&&w.ground(u,v)>0);
}
// Airport surfaces and the two freight routes remain at grade. Keep
// the four ship berths below water, including the bow and stern.
assert.equal(w.stops[5].road,w.slalom);
assert.equal(w.stops[6].z,-3300);
assert.equal(w.strips.length,2);
for(const id of w.strips){
  assert(w.roads[id].length>=1650);
  for(const p of w.paths[id])assert(Math.abs(p.y-8)<.01&&w.surface(p.x,p.z,8)===0);
}
assert(w.locate(3600,-300)?.a.arcade);
for(const z of [240,720,1200,1680]){
  assert(w.ground(4660,z)>5);
  for(const x of [4707,4839,4977])assert(w.ground(x,z)<-5);
}
// Mountain water is independent of the sea. Each lookout has a paved
// entrance, and both unsigned cuts must have a real takeoff and landing.
assert.equal(w.wild.lakes.length,2);
for(const {x,z,y,rx,rz} of w.wild.lakes){
  assert(w.lakeLevel(x,z)===y&&w.ground(x,z)<y-10);
  for(let i=0;i<80;i++){
    const u=1.2*rx*Math.cos(i*Math.PI/40),v=1.2*rz*Math.sin(i*Math.PI/40);
    assert(w.ground(x+u,z+v)>y);
  }
}
for(const {x,z,y,type} of w.wild.terraces){
  assert(Math.abs(w.ground(x,z)-y)<.3);
  if(type==='view')assert.equal(w.surface(x,z+14),0);
}
for(const g of w.wild.jumps){
  assert(w.roads[g.run].hidden&&links[g.run].size>=2);
  for(const [u,y] of g.profile)assert(Math.abs(w.sample(g.x+u,g.z,y)-y)<.01);
  const p=w.nearest(g.x-180,g.z,g.run);
  drive.warp(p);
  let height=0;
  for(let i=0;i<1200&&drive.state.x<g.x+222;i++){
    drive.step(1/60,{gas:1,turn:0,brake:0});
    height=Math.max(height,drive.state.y-drive.state.floor);
  }
  assert(height>6&&drive.state.x>=g.x+222&&!drive.state.air);
}
const reef=w.paths[w.coast].filter((p,i,path)=>p.reef&&!path[i-1]?.reef);
assert.equal(reef.length,2);
assert(drive.traffic.cars.every(c=>Number.isFinite(c.pitch+c.y)));
const mid=w.nearest(-3100,-3900,w.tunnel);
assert(mid.tube&&w.ground(mid.x,mid.z)>mid.y+10);
console.log(w.roads.length,'connected routes,',Math.round(meters/100)/10,'km, 12 district starts, both flyovers and mountain tunnel');
