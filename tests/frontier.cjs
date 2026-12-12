const assert=require('node:assert/strict');
const fs=require('node:fs');
const {frontierRegions,canyonWorld,canyonDrive,canyonScenery,Go,vs}=require('./engine.cjs').engine();
const sw=fs.readFileSync('sw.js','utf8');
for(let i=0;i<5;i++){
  assert(sw.includes('"world'+i+'.jpg"'));
  assert(fs.statSync('world'+i+'.jpg').size>10000);
}
assert.equal(frontierRegions.length,3);
global.document={createElement:()=>({getContext:()=>({fillRect(){},strokeRect(){},fillText(){}})})};
const gas={gas:1,turn:0,brake:0},idle={...gas,gas:0};
for(const [id,region] of frontierRegions.entries()){
  const w=canyonWorld(region),d=canyonDrive(Go(0),0,true,region);
  assert.equal(w,d.world);
  assert.equal(w.span,[5000,5000,6000][id]);
  assert.equal(w.cards.length,[30,30,40][id]);
  assert.equal(w.garages.length,id===2?5:4);
  assert.equal(w.stops.length,8);
  assert.equal(d.traffic.cars.length,96);
  let meters=0,high=-Infinity,low=Infinity,maxGrade=0;
  for(const [i,path] of w.paths.entries()){
    meters+=path.at(-1).s;
    for(const [n,p] of path.entries()){
      const y=w.sample(p.x,p.z);
      assert(y>3.5&&Number.isFinite(p.h));
      low=Math.min(y,low);high=Math.max(y,high);
      if(!w.paved(i))continue;
      assert.equal(w.surface(p.x,p.z),0);
      if(n){
        const q=path[n-1];
        maxGrade=Math.max(maxGrade,Math.abs(y-w.sample(q.x,q.z))/(p.s-q.s));
      }
    }
  }
  assert(meters>=[55000,50000,70000][id]);
  assert(high-low>[350,740,450][id]&&maxGrade<.3);
  for(const p of w.stops){
    d.warp(p);assert.equal(d.state.y,p.y);
  }
  if(w.ice){
    assert.equal(w.surface(w.stops[2].x,w.stops[2].z),2);
    const speed=kit=>{
      const car=canyonDrive(Go(0),2,kit,region);
      for(let n=0;n<160;n++)car.step(1/120,gas);
      return car.state.v;
    };
    assert(speed(true)>speed(false));
  }
  const block=d.block;
  let obstacles=0;
  d.block=(x,z,r)=>{
    assert(w.offset(x,z,0)>=r+6.79&&w.offset(x,z,2)>=r+4.59,'Blocked road '+[region.name,x,z,r]);
    block(x,z,r);obstacles++;
  };
  const scene=new vs();
  const cull=canyonScenery(scene,d);
  for(const p of w.stops)cull(p.x,p.z);
  assert(obstacles>10000);
  for(const g of w.garages){
    d.warp({...g,h:0});assert(w.service(d.state));
    d.switchKit();assert(!d.kit);d.switchKit();
  }
  d.warp(w.start);
  const s=d.state;
  s.trial={gate:0,start:s.clock};
  let air=0;
  for(let frame=0;frame<2500;frame++){
    d.step(1/120,gas);
    if(s.air)air=Math.max(air,s.y-w.sample(s.x,s.z));
  }
  assert(air>13&&!s.air&&!s.count&&s.x>w.cx+260);
  assert.equal(s.trial.gate,4);
  for(const [x,z] of w.trial.slice(4)){
    Object.assign(s,{x,z});d.step(.001,idle);
  }
  assert(s.finish>20&&!s.trial);
  for(const [x,z] of w.cards){
    d.warp({x,z,h:0});d.step(.001,idle);
  }
  assert.equal(s.cards,2**w.cards.length-1);
  assert(d.traffic.cars.every(c=>Number.isFinite(c.h)&&Number.isFinite(c.x)&&Number.isFinite(c.z)));
  d.warp({x:w.edge,z:0,h:0});d.step(1/120,idle);
  assert(s.edgeTime>s.clock&&w.sample(s.x,s.z)>0);
  console.log(region.name,(meters/1000).toFixed(1)+' km',Math.round(high-low)+' m relief',w.trial.length+' gates',w.cards.length+' postcards');
}
delete global.document;
assert.equal(canyonWorld().stops[0].name,'Dust Junction');
