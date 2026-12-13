const assert=require('node:assert/strict');
const {canyonDrive,Go}=require('./engine.cjs').engine();
const gas={gas:1,turn:0,brake:0},idle={...gas,gas:0},dt=1/120;
function runUp(mass=1351){
  const d=canyonDrive({...Go(0),mass},0,false);
  d.traffic.cars.length=0;
  for(let i=0;i<600;i++)d.step(dt,gas);
  return d;
}
for(const scrape of [true,false]){
  const d=runUp(),s=d.state,v=s.v;
  if(scrape)d.blockBox(s.x+8,s.z+1.96,.12,25,1);
  else d.blockBox(s.x+6,s.z,0,1,15);
  for(let i=0;i<120&&!s.count;i++)d.step(dt,idle);
  assert.equal(s.count,1);
  assert(scrape?s.v>.9*v:s.reverse&&s.v<.2*v);
  if(!scrape){
    for(let i=0;i<600&&!s.edgeTime;i++)d.step(dt,gas);
    assert(s.edgeTime>s.clock&&s.v===0);
  }
}
function hitTraffic(mass){
  const d=runUp(mass),s=d.state;
  const c={x:s.x+3.85,z:s.z+.65,h:s.h,y:s.y,paint:1,v:0,hold:1,path:true};
  assert(!d.strike({...c,y:s.y+6})); // separate deck
  assert(d.strike(c));
  d.step(dt,idle);
  assert(c.shunt.vx>0&&c.shunt.vz>0&&c.shunt.vyaw!==0);
  return [s.v,c.shunt.vx];
}
const light=hitTraffic(1351),heavy=hitTraffic(2300);
assert(heavy[0]>light[0]&&heavy[1]>light[1]);
// Drop over a known slope and check the secondary bounce.
{
  const d=runUp(),s=d.state;
  s.y+=46;s.air=true;
  let peak=0;
  for(let i=0;i<520;i++){
    d.step(dt,idle);
    if(s.count)peak=Math.max(peak,s.y-s.floor);
  }
  assert(peak>1&&peak<6);
}
// The same low rock produces a forward flip or a barrel roll by contact point.
for(const offset of [0,1.1]){
  const d=canyonDrive(Go(5),0,false),s=d.state;
  d.traffic.cars.length=0;
  const x=s.x+120,z=s.z+offset,y=d.world.sample(x,z);
  d.block(x,z,1,y-.5,y+1);
  let roll=0,pitch=0,upsideDown=false;
  for(let i=0;i<1800&&!s.edgeTime;i++){
    d.step(dt,s.count?idle:gas);
    if(s.air){
      roll=Math.max(roll,Math.abs(s.roll));pitch=Math.max(pitch,Math.abs(s.pitch));
    }
    if(s.overturned)upsideDown=true;
  }
  assert(pitch>Math.PI*2);
  if(offset){
    assert(roll>Math.PI*2&&upsideDown);
    assert(s.edgeTime>s.clock&&!s.overturned&&!s.air&&s.v===0);
  }else assert(roll<.1);
}
console.log('Passed scrapes, head-on impacts, mass, deck clearance, falls, flips and recovery');
