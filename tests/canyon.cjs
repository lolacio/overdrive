const assert=require('node:assert/strict');
const {engine}=require('./engine.cjs');
const {canyonWorld,canyonDrive,canyonScenery,vs,Go,dustCards,dustTrial,dustService,dustActivities}=engine();
const w=canyonWorld(),car=Go(0);
assert.equal(w,canyonWorld());
assert.equal(w.stops.length,8);
assert.equal(w.paths.length,8);
const rim=w.paths[0];
assert.equal(rim[0].x,rim.at(-1).x);
assert.equal(rim[0].z,rim.at(-1).z);
const km=w.paths.reduce((sum,path)=>sum+path.at(-1).s,0)/1000;
assert(km>20&&rim.at(-1).s>9000);

// Collect the same blockers that the scenery generator gives the driving model.
const walls=[];
global.document={createElement:()=>({getContext:()=>({fillRect(){},strokeRect(){},fillText(){}})})};
canyonScenery(new vs(),{world:w,traffic:{cars:[]},block:(x,z,r)=>walls.push({x,z,r})});
delete global.document;
assert(walls.length>100);
let min=Infinity,max=-Infinity,up=0,down=0;
for(const [id,path] of w.paths.entries()){
  for(const p of path){
    assert(w.surface(p.x,p.z)<=(id?1:0));
    const y=w.sample(p.x,p.z);
    min=Math.min(y,min);max=Math.max(y,max);
    for(const o of walls){
      assert((p.x-o.x)**2+(p.z-o.z)**2>(o.r+(id?4.6:6.8))**2);
    }
    if(id)continue;
    const dx=Math.cos(p.h),dz=Math.sin(p.h);
    const cross=(w.sample(p.x+dx,p.z+dz)-w.sample(p.x-dx,p.z-dz))/2;
    assert(Math.abs(cross)<.03);
    const grade=(w.sample(p.x+dz,p.z-dx)-w.sample(p.x-dz,p.z+dx))/2;
    down=Math.min(down,grade);up=Math.max(up,grade);
  }
}
assert(max-min>150&&up>.15&&down<-.15);
for(const [id,stop] of w.stops.entries()){
  const s=canyonDrive(car,id).state;
  assert.equal(s.y,stop.y);
  assert.equal(s.terrain,stop.road?1:0);
}
const gas={gas:1,turn:0,brake:0},brake={gas:0,turn:0,brake:1};
function run(d,frames,input=gas){
  for(let i=0;i<frames;i++){
    d.step(1/120,input);
    assert(Number.isFinite(d.state.v)&&d.state.y>=d.state.floor);
  }
  return d.state.v;
}
function speed(x,z,h,kit){
  const d=canyonDrive(car,0,kit);
  d.warp({x,z,h});
  return run(d,240);
}
assert.equal(w.surface(900,850),2);
assert.equal(w.surface(-1123,-840),3);
assert.equal(w.surface(40,40),4);
assert(speed(900,850,Math.PI,true)>speed(900,850,Math.PI,false)+2);
assert(speed(-398,1060,w.paths[0][0].h,false)>speed(-398,1060,w.paths[0][0].h,true));
assert(speed(-398,1060,w.paths[0][0].h+Math.PI,true)>speed(-398,1060,w.paths[0][0].h,true));
const d=canyonDrive(car),s=d.state;
run(d,240,brake);
assert(s.reverse&&s.v>1);
d.reset();
assert.equal(s.v,0);
assert(!s.reverse);
d.block(s.x+8*Math.sin(s.h),s.z-8*Math.cos(s.h),2);
run(d,240);
assert(s.count>0);
d.warp({x:1426,z:0,h:0});
run(d,1);
assert(s.edgeTime>s.clock&&s.v===0&&s.terrain<=1);
d.warp(w.stops[5]);
let jumped=false,landed=false;
for(let i=0;i<1600;i++){
  run(d,1);
  if(s.air)jumped=true;
  if(jumped&&s.y===s.floor)landed=true;
}
assert(landed);
assert.equal(w.streets.length,10);
let urban=0;
for(const path of w.streets){
  urban+=Math.hypot(path.at(-1).x-path[0].x,path.at(-1).z-path[0].z);
  for(const {x,z,h} of path){
    assert.equal(w.surface(x,z),0);
    assert(Math.abs(w.sample(x+Math.sin(h),z-Math.cos(h))-w.sample(x,z))<.23);
    for(const o of walls)assert((x-o.x)**2+(z-o.z)**2>(o.r+6.8)**2);
  }
}
const town=canyonDrive(car);
const t=town.state;
town.warp({x:-176,z:936,h:0});
assert(dustService(t));
town.switchKit();
assert.equal(town.kit,false);
for(const [x,z] of dustCards){
  for(const o of walls)assert(Math.hypot(o.x-x,o.z-z)>o.r+1);
  town.warp({x,z,h:0});run(town,1);
}
assert.equal(t.cards,255);
town.warp(w.stops[0]);
t.trial={gate:0,start:t.clock};
for(const [x,z] of dustTrial){
  assert.equal(w.surface(x,z),0);
  t.x=x;t.z=z;t.clock+=2;
  dustActivities(t);
}
assert.equal(t.finish,2*dustTrial.length);
assert.equal(t.trial,null);
t.trial={gate:3,start:t.clock};
town.reset();
assert.equal(t.trial,null);
const {cars,tick}=town.traffic;
assert.equal(cars.length,57);
for(let i=0;i<1800;i++){
  tick(.1,null);
  for(const c of cars){
    assert.equal(w.surface(c.x,c.z),0);
    assert(Number.isFinite(c.h));
    assert(Math.hypot(c.x-cars[c.next].x,c.z-cars[c.next].z)>5);
  }
}
console.log('Passed '+urban+' m of city streets, traffic, garage, postcards and time trial');
console.log('Passed canyon simulation and scenery checks, '+km.toFixed(1)+' km, elevation '+Math.round(min)+'–'+Math.round(max)+' m');
