const assert=require('node:assert/strict');
const {canyonDrive,canyonWorld,Go}=require('./engine.cjs').engine();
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
// With the Ion X suspension the wider strike now lands back on its wheels.
for(const offset of [0,.8,1.1]){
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
  if(offset)assert(roll>Math.PI*2);
  else assert(roll<.1);
  if(offset===.8)assert(upsideDown&&s.edgeTime>s.clock&&!s.overturned&&!s.air&&s.v===0);
  else assert(!s.overturned&&!s.air);
}
// Enter an 18% climb at speed. Long-wheelbase trucks previously lifted
// more than 20 cm as the crash pivot tried to clear the uphill surface.
{
  const world=canyonWorld(),sample=world.sample;
  try{
    world.sample=x=>80+Math.max(0,x)*.18;
    for(const id of [0,5,54]){
      const car=Go(id),d=canyonDrive(car,0,false),s=d.state;
      d.traffic.cars.length=0;
      d.warp({x:-100,z:955,h:Math.PI/2});
      for(let i=0;i<1300&&s.x<30;i++){
        d.step(dt,gas);
        assert(!s.air&&s.lift===0);
        for(const front of [true,false]){
          const arm=(front?1:-1)*car.z[2],offset=s.travel[front?0:2];
          const x=s.x+arm*Math.cos(s.pitch)-offset*Math.sin(s.pitch);
          const y=s.floor+s.ride+arm*Math.sin(s.pitch)+offset*Math.cos(s.pitch);
          assert(Math.abs(y-world.sample(x))<.01,car.name+' lost tyre contact');
        }
      }
      assert(s.x>=30);
    }
  }finally{world.sample=sample}
}
console.log('Passed uphill contact, scrapes, head-on impacts, mass, deck clearance, falls, flips and recovery');
