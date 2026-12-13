const assert=require('node:assert/strict');
const {je,Go,canyonDrive,canyonWorld,tyreForces,tyreSpeed,tyreDownforce,vh,_h}=require('./engine.cjs').engine();
const dt=1/120,world=canyonWorld();
world.sample=()=>80;
world.surface=()=>0;
// Same start speed, input duration, surface, and brake application for every car.
function measure(id,levels){
  const car=Go(id,levels),drive=canyonDrive(car,0,false),s=drive.state;
  drive.traffic.cars.length=0;
  const run=(n,gas,turn=0,brake=0,hand=false)=>{
    for(let i=0;i<n;i++)drive.step(dt,{gas,turn,brake,hand});
  };
  let spin=0;
  for(let i=0;i<1200&&s.v<22;i++){
    run(1,1);
    spin=Math.max(spin,s.wheelspin);
  }
  assert(s.v>=22,car.name);
  const h=s.h;
  run(24,1,1);
  const yaw=s.h-h;
  run(25,1,1,0,true);
  run(90,1,.4);
  const drift=s.drift;
  run(60,0,-.25);
  assert(s.drift<.2,car.name+' countersteer');
  const distance=s.distance,start=s.v;
  for(let i=0;i<600&&s.v>.2;i++)run(1,0,0,1);
  const decel=start**2/(2*(s.distance-distance));
  assert(s.v<=.2&&Number.isFinite(yaw+spin+drift+decel)&&yaw>0&&decel>8,car.name);
  return {yaw,spin,drift,decel};
}
const results=je.map((_,id)=>measure(id));
assert(results[6].yaw>results[52].yaw*1.25);
assert(results[3].spin>.15&&results[11].spin===0);
assert(results[14].drift>results[0].drift+.4);
assert(results[40].decel>results[18].decel);
assert(measure(0,[0,0,0,0,0,0,3]).decel>results[0].decel*1.2);
const front={position:{z:-1}},rear={position:{z:1}},state={wheelspin:.5};
assert(tyreSpeed(Go(3),state,rear,5)>5&&tyreSpeed(Go(3),state,front,5)===5);
assert(tyreSpeed(Go(0),state,front,5)>5&&tyreSpeed(Go(0),state,rear,5)===5);
assert(tyreDownforce(Go(33),80)>1.2&&tyreDownforce(Go(33),0)===1);
assert(Go(53).chassis.roll>Go(40).chassis.roll&&Go(54).chassis.travel>Go(40).chassis.travel);
const forces=(id,gas,grip=1)=>{
  const out={};
  tyreForces(out,Go(id),16,gas,0,1,grip);
  return out;
};
assert(forces(0,1).balance<forces(0,0).balance);
assert(forces(14,1).breakaway>forces(11,1).breakaway);
assert(forces(18,1,.4).wheelspin>forces(18,1).wheelspin);
for(const race of [vh(0,true,Go(3)),vh(0,false,Go(3)),_h(-1,Go(3),null)]){
  let peak=0;
  for(let i=0;i<520;i++){
    race.step(dt,{gas:1,turn:0,brake:0});
    peak=Math.max(peak,race.state.wheelspin||0);
  }
  assert(peak>.15&&race.state.v>0);
}
console.log('Passed 64 handling profiles, braking, upgrades, drift recovery, driven wheels and aero across all player engines');
