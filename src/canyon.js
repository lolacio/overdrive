// Red Canyon coordinates are metres east/south. Terrain, tyres and the relief
// map all use this grid. Build it only when entering the Frontier.
const canyonStops=[
  ['Dust Junction',-250,955,0,'Main Street · shops, motel & time trial'],
  ['Split Arch',-855,340,0,'Stone arch · narrow pass'],
  ['Eagle Point',-1040,-984,0,'High rim · hairpin descent'],
  ['Copper Mine',286,-1070,0,'Headframe · gravel switchbacks'],
  ['Sunset Bend',1060,-550,0,'Paved downhill · valley view'],
  ['Dune Sea',945,730,2,'Soft sand · rolling dunes'],
  ['Dry River',-100,184,1,'Gravel wash · rock gardens'],
  ['Windmill Flats',-260,-515,3,'Trail junction · water tower']
];
const canyonSurfaces=['Asphalt','Gravel','Sand','Slickrock','Hardpack'];
let canyonCache;
function canyonWorld(region=null){
  if(canyonCache&&(canyonCache.region||null)===region)return canyonCache;
  canyonCache=null;
  if(region===solaraRegion)return canyonCache=solaraWorld();
  const land=region?frontierLand(region):null;
  const {routes,paved}=region?frontierLayout(region):{routes:canyonRoutes,paved:id=>id===0};
  const size=region?region.size/5:640,span=region?.size||3072,edge=span/2,step=span/size,stride=size+1;
  const height=new Float32Array(stride*stride);
  const lanes=new Float32Array(height.length*4);
  lanes.fill(25);
  const projection=new Float32Array(height.length*2);
  const paths=routes.map((control,id)=>{
    const asphalt=paved(id),{points}=canyonSpline(control,id===0);
    let distance=0;
    for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i],dx=b.x-a.x,dz=b.z-a.z,len=Math.hypot(dx,dz);
      a.h=Math.atan2(dx,-dz);a.s=distance;distance+=len;
      // Store nearest signed and unsigned distances, including the ends.
      // The shader uses signed values for sub-grid paint lines.
      const cx=Math.round((a.x+edge)/step),cz=Math.round((a.z+edge)/step);
      for(let j=cz-7;j<=cz+7;j++)for(let k=cx-7;k<=cx+7;k++){
        const x=k*step-edge-a.x,z=j*step-edge-a.z,t=pe((x*dx+z*dz)/(len*len));
        const r=x-dx*t,u=z-dz*t,key=(j*stride+k)*4+(asphalt?0:2);
        const dist=r*r+u*u;
        if(dist<lanes[key+1]**2){
          const d=Math.sqrt(dist);
          if(asphalt){
            projection[key/2]=a.x+t*dx;
            projection[key/2+1]=a.z+t*dz;
          }
          lanes[key+1]=d;
          lanes[key]=dx*z-dz*x<0?-d:d;
        }
      }
    }
    points.at(-1).s=distance;points.at(-1).h=points.at(-2).h;
    return points;
  });
  const fade=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
  const {sin,cos,exp}=Math;
  const gauss=(x,z)=>exp(-x*x-z*z);
  const dune=(x,z)=>fade((x-285)/485)*fade((z-145)/340);
  const stone=(x,z)=>fade((-x-305)/480)*fade((-z+465)/680);
  // Follow the longitudinal profile while grading the highway across its width.
  // Gravel tracks retain the natural cross slope.
  const naturalProfile=(x,z)=>96+114*gauss((x+975)/720,(z+941)/702)+71*gauss((x-404)/652,(z+1127)/663)
    +32*gauss((x+695)/430,(z-852)/419)-53*gauss((x-172)/625,(z-160)/590)
    +12*sin(x/198+z/293)+9*cos(z/125-x/320)+4.7*sin(z/67+x/92)+2.1*cos(x/45-z/76);
  // Blend the street grid into the rim before grading across each lane.
  // This avoids a sharp lip where the downtown streets join the highway.
  const townWeight=(x,z)=>fade(1-Math.max(-332-x,x-162,832-z,z-1120)/134);
  function profile(x,z){
    const y=naturalProfile(x,z);
    return y+(98-.032*x-y)*townWeight(x,z);
  }
  const streets=region?[]:dustStreets();
  const station={x:-412,z:1017};
  const pad=profile(station.x,station.z);
  if(land)land.build(height,lanes,projection,size,step,edge);
  else for(let j=0;j<=size;j++)for(let i=0;i<=size;i++){
    const x=i*step-edge,z=j*step-edge,k=j*stride+i;
    const dist=Math.min(lanes[4*k+1]-6.8,lanes[4*k+3]-4.6);
    const rough=fade((dist-1)/18);
    const bank=fade((Math.max(Math.abs(x),Math.abs(z))-1330)/206);
    const natural=profile(x,z),paved=lanes[4*k+1];
    const base=paved<25?natural+.92*fade((25-paved)/14)*
      (profile(projection[k*2],projection[k*2+1])-natural):natural;
    const sand=dune(x,z),rock=stone(x,z);
    const folds=sin(x/42+cos(z/53))*cos(z/43)+.55*sin(x/18+z/31)+.22*cos(z/9+x/14);
    const dunes=6.4*sin(z/23+1.4*sin(x/72)) + 3.6*cos(x/18-z/33) + .45*sin(z/5+x/11);
    height[k]=base+rough*((1-sand)*(2.8+rock*4.6)*folds+sand*dunes)
      +bank*(74+15*cos(x/36)*sin(z/49));
    const padRadius=Math.max(Math.abs(x-station.x+4),Math.abs(z-station.z-5));
    const town=townWeight(x,z);
    const street=fade((24-dustDistance(x,z))/14);
    height[k]+=(base-height[k])*Math.max(street,town);
    height[k]+=(pad-height[k])*fade((26-padRadius)/10)*fade((paved-11)/7);
  }
  // Match the exact triangle diagonal used by the rendered mesh.
  function sample(x,z,data=height,channel=0){
    const i=pe((x+edge)/step,0,size-.0001),j=pe((z+edge)/step,0,size-.0001);
    const a=i|0,b=j|0,u=i-a,v=j-b,m=data===height?1:4,k=(a+b*stride)*m+channel;
    if(u+v<=1)return data[k]*(1-u-v)+data[k+m]*u+data[k+m*stride]*v;
    return data[k+m*(stride+1)]*(u+v-1)+data[k+m]*(1-v)+data[k+m*stride]*(1-u);
  }
  const offset=(x,z,ch)=>Math.max(Math.abs(sample(x,z,lanes,ch)),sample(x,z,lanes,ch+1)-3);
  function surface(x,z){
    if(land?.isle&&x> -2070&&x< -920&&Math.abs(z-800)<17)return 0;
    if(offset(x,z,0)<6.8||!region&&dustDistance(x,z)<6.8)return 0;
    if(land?.ice&&land.dune(x,z)>.5)return 2;
    if(offset(x,z,2)<4.6)return 1;
    if(land)return land.dune(x,z)>.42?2:land.stone(x,z)>.42?3:4;
    return dune(x,z)>.42?2:stone(x,z)>.42?3:4;
  }
  function nearest(x,z,only=-1){
    let best=Infinity,spot;
    paths.forEach((path,id)=>{
      if(only>=0&&id!==only)return;
      for(const p of path){
        const d=(x-p.x)**2+(z-p.z)**2;
        if(d<best){best=d;spot=p;}
      }
    });
    if(only<0)for(const path of streets)for(const p of path){
      const d=(x-p.x)**2+(z-p.z)**2;
      if(d<best){best=d;spot=p}
    }
    return spot;
  }
  if(land)return canyonCache=frontierDetails({...land,streets,size,stride,step,span,edge,height,lanes,sample,offset,surface,paths,nearest,paved},region);
  const stops=canyonStops.map(([name,x,z,road,desc])=>({name,desc,road,...nearest(x,z,road),y:sample(x,z)}));
  Object.assign(stops[0],{x:-250,z:955,h:Math.PI/2});
  canyonCache={streets,size,stride,step,span,edge,height,lanes,sample,offset,surface,paths,nearest,stops,station,dune,stone};
  return canyonCache;
}
// How a car copes with each surface. Rally cars are built for loose ground and
// give up some pace on asphalt. Everything else depends on the fitted tires.
function surfaceFeel(car,type,kit,ice){
  const t=car.terrain;
  if(t){
    const {dirt,sand,climb}=t;
    // Studded tires bite on ice.
    return {grip:ice&&type===2?t.ice||.58:[.9,1+.02*dirt,.8+.03*sand,.9+.012*climb,.93+.018*dirt][type],
      drive:ice&&type===2?.86:[.9,.98+.014*dirt,.82+.024*sand,.96+.01*climb,.95+.013*dirt][type],
      resist:[.23,.4-.014*dirt,.82-.05*sand,.45,.55-.02*dirt][type],
      top:type===0?.92:type===2?.94:1,climb:1-.035*climb};
  }
  return {grip:ice&&type===2?(kit?.56:.23):(kit?[.92,1,.80,.88,.91]:[1,.70,.38,.62,.56])[type],
    drive:ice&&type===2?(kit?.84:.54):(kit?[.93,.98,.82,.96,.95]:[1,.78,.34,.65,.58])[type],
    resist:(kit?[.23,.4,.79,.45,.55]:[.2,.65,1.22,.93,.86])[type],top:kit?.94:1,climb:1};
}
function canyonDrive(car,start=0,kit=true,region=null,trails=[]){
  const world=canyonWorld(region), {sample,surface}=world;
  const boundary=region?world.edge-36:1425;
  const state={cards:0,clock:0,v:0,s:0,distance:0,accel:0,turn:0,wheelAngle:0,drift:0,reverse:false,
    braking:false,boost:0,nitro:car.tank,skills:{total:0,timer:0},count:0,smack:0,meters:0,condition:1};
  if(car.terrain)kit=true;
  const traffic=dustTraffic(world,trails);
  const walls=new Map();
  const hash=(x,z)=>Math.floor(x/40)+512*Math.floor(z/40);
  function vacant(x,z,r){
    for(let i=Math.floor((x-r)/40);i<=Math.floor((x+r)/40);i++)
      for(let j=Math.floor((z-r)/40);j<=Math.floor((z+r)/40);j++){
        const list=walls.get(i+j*512);
        if(list)for(const o of list){
          const dx=x-o.x,dz=z-o.z;
          if(o.a==null){
            if(dx*dx+dz*dz<(r+o.r)**2)return false;
          }else if(Math.abs(dx*o.c-dz*o.s)<o.a+r&&Math.abs(dx*o.s+dz*o.c)<o.b+r)return false;
        }
      }
    return true;
  }
  function block(x,z,r,floor=-Infinity,rockTop){
    const post={x,z,r,floor,rockTop,ceiling:rockTop};
    for(let i=Math.floor((x-r-3)/40);i<=Math.floor((x+r+3)/40);i++)
      for(let j=Math.floor((z-r-3)/40);j<=Math.floor((z+r+3)/40);j++){
        const key=i+j*512;
        if(!walls.has(key))walls.set(key,[]);
        walls.get(key).push(post);
      }
  }
  // One oriented box per city building instead of dozens of circular posts.
  function blockBox(x,z,yaw,width,depth,ceiling=Infinity){
    const c=Math.cos(yaw),s=Math.sin(yaw),a=width*.5,b=depth*.5;
    const u=Math.abs(c)*a+Math.abs(s)*b+3,v=Math.abs(s)*a+Math.abs(c)*b+3;
    const wall={x,z,c,s,a,b,ceiling};
    for(let i=Math.floor((x-u)/40);i<=Math.floor((x+u)/40);i++)
      for(let j=Math.floor((z-v)/40);j<=Math.floor((z+v)/40);j++){
        const key=i+j*512;
        if(!walls.has(key))walls.set(key,[]);
        walls.get(key).push(wall);
      }
  }
  let velocity=0,yawRate=0,slide=0,vert=0,reverseDelay=0,topSpeed=car.terrain?1:kit?.94:1;
  const s=state,[width,length,axle,,height]=car.z;
  const mass=car.mass||1500,tune=car.chassis,travel=tune.travel;
  const springK=235*tune.stiffness,damping=17*Math.sqrt(tune.stiffness);
  const wheels=s.travel=new Float32Array(4);
  let driftHold=0,driftSide=0,vault=null,lateral=0,spin=0,pitchRate=0,rollRate=0,spring=0,stuck=0,contactTime=-10,rockTime=-10;
  // Height offsets are relative to the axle plane. A wheel hanging over a
  // ledge cannot pull the car down before the other tyres leave the ramp.
  function tilt(){
    const x=s.x,z=s.z,fx=Math.sin(s.h),fz=-Math.cos(s.h);
    const deck=region&&!world.solara?world.deck(x,z):0;
    s.onDeck=deck>0&&(deck<.25||s.onDeck||s.y>sample(x,z)+deck-.45);
    const ref=world.solara?s.y:undefined;
    s.floor=sample(x,z,ref)+(s.onDeck?deck:0);s.terrain=surface(x,z,ref);
    if(s.air&&s.y>s.floor+2){s.grade=s.cross=0;return}
    const probe=(a,b)=>{
      const u=x+fx*a-fz*b,v=z+fz*a+fx*b;
      const y=sample(u,v,ref)+(s.onDeck?world.deck(pe(u,world.cx-108,world.cx+94),pe(v,world.cz-93,world.cz+107)):0);
      const diff=y-s.floor;
      return Math.abs(diff)>2.5?NaN:diff;
    };
    const track=width*.86;
    let fl=probe(axle,-track),fr=probe(axle,track),rl=probe(-axle,-track),rr=probe(-axle,track);
    if(!Number.isFinite(fl))fl=-rr||0;
    if(!Number.isFinite(fr))fr=-rl||0;
    if(!Number.isFinite(rl))rl=-fr;
    if(!Number.isFinite(rr))rr=-fl;
    s.grade=pe((fl+fr-rl-rr)/(4*axle),-.95,.95);
    s.cross=pe((fr+rr-fl-rl)/(4*track),-.95,.95);
    // At the foot of a hill the centre sample is below the axle plane.
    // Move the chassis by the common offset, leaving only articulation to the wheels.
    const a=s.grade*axle,b=s.cross*track;
    s.ride=pe((fl+fr+rl+rr)*.25,-travel,travel);
    wheels[0]=pe(fl-a+b-s.ride,-travel,travel);wheels[1]=pe(fr-a-b-s.ride,-travel,travel);
    wheels[2]=pe(rl+a+b-s.ride,-travel,travel);wheels[3]=pe(rr+a-b-s.ride,-travel,travel);
  }
  function warp(point){
    s.wheelspin=driftHold=driftSide=velocity=yawRate=slide=vert=reverseDelay=lateral=spin=pitchRate=rollRate=spring=stuck=0;
    vault=null;s.rail=false;s.cameraH=point.h;contactTime=rockTime=-10;
    s.trial=null;s.onDeck=false;s.landing=-10;s.y=world.solara?point.y:-Infinity;
    for(const c of traffic.cars)if(Math.hypot(point.x-c.x,point.z-c.z)<6){
      c.s=Tt(c.s+12*c.dir,c.length);c.shunt=null;
    }
    traffic.tick(0);
    s.wheelAngle=s.accel=s.edgeTime=s.compression=s.shake=s.lift=s.flight=0;s.braking=false;
    Object.assign(s,{x:point.x,z:point.z,h:point.h,body:point.h,v:0,smack:0,reverse:false,boost:0,turn:0,drift:0,air:false,tumbling:false,overturned:false});
    tilt();s.y=s.floor;s.pitch=Math.atan(s.grade);s.roll=Math.atan(s.cross*Math.cos(s.pitch));
  }
  warp(world.stops[start]);
  function impact(speed,x,z){
    if(speed<2||s.clock-contactTime<.24&&speed/29<s.smack+.35)return;
    s.hitX=x;s.hitZ=z;s.smack=pe(speed/29);s.shake=Math.max(s.shake,s.smack);
    s.count++;contactTime=s.clock;
  }
  function collide(o,other){
    const hit=chassisHit(s,car,o,other);
    if(!hit)return false;
    const {nx,nz,arm,depth,forward,side}=hit;
    const ratio=other?other.mass/(mass+other.mass):1;
    const push=depth+.002;
    s.x+=nx*push;s.z+=nz*push;
    let closing=-velocity*forward-lateral*side;
    if(other){
      const pace=o.hold?0:o.speed??o.v;
      closing+=pace*(Math.sin(o.h)*nx-Math.cos(o.h)*nz);
      if(o.shunt)closing+=o.shunt.vx*nx+o.shunt.vz*nz;
    }
    if(closing<=0)return true;
    const rock=o.rockTop!=null;
    const rise=rock?o.rockTop-s.y:0;
    const canLaunch=rise>0&&rise<3.2&&closing>10&&s.clock-rockTime>.35;
    // Carry some forward speed over low rocks when there is enough lift
    // to clear them. Ignore just that rock while climbing its sloped face.
    const clear=canLaunch&&rise<1.55&&closing>23;
    if(clear)vault=o;
    const normal=closing*ratio*(clear?.42:rock?1.05:1.14);
    velocity+=forward*normal;lateral+=side*normal;
    const friction=pe(closing*.004,0,.19);
    velocity*=1-friction;lateral*=1-friction;
    spin=pe(spin+side*arm*normal*.091*tune.yaw,-5.4,5.4);
    if(other&&closing>1)shuntCar(o,hit,closing*1.14*(1-ratio),s);
    impact(closing*(other?.55+.6*ratio:1),-side*width,-arm+forward*width);
    // A low shoulder acts as a ramp. Tall outcrops take a solid frontal
    // impact, while an offset strike imparts much more roll than pitch.
    if(canLaunch){
      const launch=pe((closing-7)*(.46-.07*rise)*Math.sqrt(1500/mass),0,15);
      vert=Math.max(vert,launch);
      rollRate=pe(-side*launch*.68*tune.roll,-7,7);
      pitchRate=pe(launch*arm/length*.43,-4.4,4.4);
      s.air=true;s.tumbling=launch>5;rockTime=s.clock;
    }
    return true;
  }
  function strike(c,rival=false){
    const dx=s.x-c.x,dz=s.z-c.z;
    if(dx*dx+dz*dz>36||Math.abs((c.y??sample(c.x,c.z))-s.y)>1.75)return false;
    // Cache the dimensions and stock mass only for traffic within reach.
    const model=rival?c.model:(c.collisionModel??=Go(expeditionModels[c.paint%expeditionModels.length]));
    return collide(c,model);
  }
  function suspension(dt){
    const slope=Math.atan(s.grade),bank=Math.atan(s.cross);
    const groundRate=(velocity*s.grade+lateral*s.cross)/Math.hypot(1,s.grade);
    vert-=9.81*dt;s.y+=vert*dt;
    if(s.y>s.floor+.001){
      s.air=s.y-s.floor>.08||s.air;
      if(s.air){
        s.flight+=dt;
        if(!s.tumbling){
          s.pitch=nt(s.pitch,Math.atan2(vert,Math.max(8,s.v)),dt*3);
          s.roll*=Math.exp(-dt*.6);
        }
        s.pitch+=pitchRate*dt;s.roll+=rollRate*dt;
        pitchRate*=Math.exp(-dt*.19);rollRate*=Math.exp(-dt*.19);
      }
    }else{
      const drop=groundRate-vert,hard=s.flight>.09&&drop>4;
      s.air=false;s.y=s.floor;vert=groundRate;
      if(hard){
        spring=Math.min(4,drop*.22);s.landing=s.clock;
        s.shake=Math.max(s.shake,pe((drop-4)/26));
        // The rooftop mission is built around one long drop.
        const severe=drop>(s.soft?34:car.terrain?23:19)/Math.sqrt(tune.stiffness);
        if(severe||s.tumbling){
          impact(drop,Math.sign(s.roll-bank)*width,-Math.sign(s.pitch-slope)*length);
          const bounce=pe(drop*(car.terrain?.18:.28)*Math.sqrt(tune.stiffness),0,8);
          if(bounce>1.6){
            vert+=bounce;s.air=true;
            pitchRate=pe(pitchRate*.52-Math.sin(s.pitch-slope)*drop*.16,-5,5);
            rollRate=pe(rollRate*.62-Math.sin(s.roll-bank)*drop*.21*tune.roll,-7,7);
            s.tumbling=true;
          }
          velocity*=.72;lateral*=.72;
        }
      }
      s.flight=0;
      if(!s.air){
        pitchRate=rollRate=0;s.tumbling=false;
        // Convert a nose-over landing to an equivalent roof-down attitude.
        if(Math.cos(s.pitch-slope)<0){s.h+=tt;velocity*=-1;lateral*=-1;s.roll+=tt;s.pitch=tt-s.pitch}
        s.overturned=Math.cos(s.roll-bank)<0;
        if(s.overturned){
          s.pitch=slope+ja(s.pitch-slope)*Math.exp(-dt*15);
          s.roll=bank+tt+ja(s.roll-bank-tt)*Math.exp(-dt*14);
        }
      }
    }
    spring-=(s.compression*springK+spring*damping)*dt;
    s.compression=pe(s.compression+spring*dt,-travel*.55,travel);
    // A delayed pitch used to trigger the crash clearance on ordinary hills.
    // Keep the ballistic height for crest detection, even inside the 8 cm contact band.
    s.lift=0;
    if(!s.tumbling&&!s.overturned){
      if(!s.air){
        const c=Math.cos(slide),d=Math.sin(slide);
        s.pitch=Math.atan(s.grade*c+s.cross*d);
        s.roll=Math.atan((s.cross*c-s.grade*d)*Math.cos(s.pitch));
      }
      return;
    }
    const roll=s.roll-(s.air?0:bank),pitch=s.pitch-(s.air?0:slope);
    const support=Math.abs(Math.sin(roll)*Math.cos(pitch))*width+Math.abs(Math.sin(pitch))*length+
      Math.abs(Math.cos(roll)*Math.cos(pitch))*height*.5;
    s.lift=Math.max(0,support-height*.5-.06-(s.y-s.floor));
  }
  function step(dt,input){
    s.clock+=dt;s.smack*=Math.exp(-dt*5);s.shake*=Math.exp(-dt*7);
    const free=s.air||s.overturned;
    const type=s.terrain,rough=type!==0,hand=input.hand;
    const {grip,drive,resist:resistance,top:pace,climb}=surfaceFeel(car,type,kit,world.ice);
    if(input.brake&&velocity<.1&&!input.gas)reverseDelay+=dt;else reverseDelay=0;
    const reverse=reverseDelay>.27||velocity<-.1;
    const braking=reverse?input.gas:input.brake;
    const gas=reverse?input.brake:input.gas;
    s.braking=!!(braking||hand);
    const boost=input.nitro&&s.nitro>0&&gas&&!reverse&&!free;
    s.nitro=pe(s.nitro+(boost?-1:car.refill)*dt,0,car.tank);
    s.boost=nt(s.boost,boost?1:0,dt*10);
    topSpeed+=(pace-topSpeed)*Math.min(1,dt*1.5);
    const top=reverse?10:car.speed/3.6*topSpeed;
    const load=pe(s.v/top,0,1.4);
    const steer=input.turn*(.75+.25*Math.abs(input.turn));
    tyreForces(s,car,s.v,free||reverse?0:gas,braking,steer,grip);
    const turbo=1+car.turbo*pe((s.v-16)/19);
    const power=gas*(car.acc*drive*car.traction*s.pull*turbo*(1-.85*load**2.4)+(boost?car.thrust:0));
    const force=free?0:(reverse?-1:1)*power-9.81*(s.grade>0?climb:1)*s.grade/Math.hypot(1,s.grade);
    const drag=free?0:resistance+.48*load**2+(braking*14*car.brakes+(hand?5.8:0))*grip;
    const prev=velocity;
    velocity+=force*dt;
    velocity=Math.sign(velocity)*Math.max(0,Math.abs(velocity)-drag*dt);
    if(!free&&!gas&&Math.abs(velocity)<.12&&Math.abs(force)<3)velocity=0;
    const lateralGrip=free?0:1-Math.exp(-dt*grip*tune.recovery*(hand?1.45:3.65));
    if(!free){
      velocity=pe(velocity,Math.min(-11,prev),top*1.3);
      lateral*=1-lateralGrip;
    }
    if(s.overturned){velocity*=Math.exp(-dt*2);lateral*=Math.exp(-dt*2)}
    s.accel=(velocity-prev)/dt;
    const bumps=rough?pe((tune.stiffness-.85)*s.v/135,0,.12):0;
    const corner=car.grip*grip*(1-bumps)*tyreDownforce(car,s.v)*s.balance*s.stability;
    const curve=1/Math.hypot(4.15/tune.lock,s.v*s.v/(corner*(1.24+.038*Math.min(32,s.v))));
    const lock=steer*pe(curve*axle*2,.09,.58);
    s.wheelAngle=nt(s.wheelAngle,lock,1-Math.exp(-dt*14*car.response));
    const yaw=steer*velocity*curve*(hand?1.32:1);
    yawRate=free?0:nt(yawRate,yaw,1-Math.exp(-dt*(hand?6:10)*car.response));
    // Rotate the chassis independently of its momentum during a spin.
    const turn=spin*dt;
    if(turn){
      const a=Math.sin(turn),b=Math.cos(turn),v=velocity;
      velocity=b*v+a*lateral;lateral=b*lateral-a*v;
      spin*=Math.exp(-dt*(s.air?.35:2.45));
      if(Math.abs(spin)<.01)spin=0;
    }
    s.h+=yawRate*dt+turn;
    s.turn=pe(yawRate*velocity/(car.grip*1.8),-1,1);
    // A tap breaks traction. Hold the throttle to sustain a slide, or
    // countersteer to recover. The handbrake remains usable even in FWD cars.
    const counter=driftHold>0&&steer*driftSide<-.13;
    if(free||reverse||s.v<6||counter||braking>.5)driftHold=0;
    else if(hand&&Math.abs(steer)>.12){
      driftHold=.45*tune.loose+.08*car.diff;
      driftSide=Math.sign(steer);
    }else driftHold=Math.max(0,driftHold-dt*(gas>.35?.68:1.5));
    const loose=rough?.32*(car.loose||1):.09;
    const scrub=pe(Math.abs(s.turn)*loose+s.breakaway);
    const drift=driftHold?pe((.42+.81*Math.abs(s.turn))*car.slip+.04*car.diff):scrub;
    const side=driftHold?driftSide:Math.sign(s.turn);
    s.drift=nt(s.drift,free?0:drift,1-Math.exp(-dt*(counter?12:drift>s.drift?7:6*tune.recovery)));
    slide=nt(slide,side*s.drift*.48,1-Math.exp(-dt*(counter?11:7)));
    // Rear slip carries momentum out of the corner. Blend it into the
    // existing lateral velocity so impacts still work mid-drift.
    if(!free&&velocity>0){
      const slip=slide*velocity*.36;
      lateral-=slip*lateralGrip;
    }
    const distance=velocity*dt/(s.air?1:Math.hypot(1,s.grade));
    s.x+=Math.sin(s.h)*distance+Math.cos(s.h)*lateral*dt;
    s.z-=Math.cos(s.h)*distance-Math.sin(s.h)*lateral*dt;
    traffic.tick(dt,s);
    for(const c of traffic.cars)strike(c);
    const obstacles=walls.get(hash(s.x,s.z));
    if(obstacles)for(const o of obstacles){
      if(s.y>o.ceiling||s.y+height<o.floor||o===vault&&s.clock-rockTime<.4)continue;
      if(o.r&&(s.x-o.x)**2+(s.z-o.z)**2>(o.r+length)**2)continue;
      collide(o,null);
    }
    const beforeX=s.x,beforeZ=s.z;
    if(world.solara&&world.constrain(s,width)){
      const dx=s.x-beforeX,dz=s.z-beforeZ,d=Math.hypot(dx,dz);
      if(d>.0001){
        const f=(dx*Math.sin(s.h)-dz*Math.cos(s.h))/d,r=(dx*Math.cos(s.h)+dz*Math.sin(s.h))/d;
        const speed=Math.max(0,-velocity*f-lateral*r);
        velocity+=1.06*speed*f;lateral+=1.06*speed*r;
        if(!s.rail)impact(speed,-r*width,f*length);
      }
      s.rail=true;
    }else s.rail=false;
    if(Math.abs(s.x)>boundary||Math.abs(s.z)>boundary||region&&(world.solara?world.flooded(s.x,s.z,s.y):s.y<-.35)){
      warp(world.nearest(s.x,s.z));s.edgeTime=s.clock+2;return;
    }
    s.v=Math.hypot(velocity,lateral);s.reverse=velocity<-.08;
    if(!s.tumbling&&!s.overturned)s.cameraH=s.h;
    s.s+=distance;s.distance+=Math.abs(distance);
    if(!s.mission&&!world.solara){if(region)frontierActivities(world,s);else dustActivities(s)}
    tilt();
    suspension(dt);
    s.body=s.h+slide;
    const trapped=!s.air&&(s.overturned||s.v<1&&input.gas&&!input.brake&&!hand&&s.clock-contactTime<4);
    stuck=trapped?stuck+dt:0;
    if(stuck>(s.overturned?2.3:3.4)){
      warp(world.nearest(s.x,s.z));s.edgeTime=s.clock+2;
    }
  }
  return {canyon:true,car,world,traffic,state,step,block,blockBox,vacant,get kit(){return kit},
    switchKit(){if(!car.terrain)kit=!kit},warp,strike,zone:()=>0,opponents:[],
    reset:()=>warp(world.nearest(s.x,s.z)),target:null};
}
