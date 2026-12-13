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
    return {grip:ice&&type===2?.58:[.9,1+.02*dirt,.8+.03*sand,.9+.012*climb,.93+.018*dirt][type],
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
  function block(x,z,r,floor=-Infinity){
    const post={x,z,r,floor};
    for(let i=Math.floor((x-r-2)/40);i<=Math.floor((x+r+2)/40);i++)
      for(let j=Math.floor((z-r-2)/40);j<=Math.floor((z+r+2)/40);j++){
        const key=i+j*512;
        if(!walls.has(key))walls.set(key,[]);
        walls.get(key).push(post);
      }
  }
  // One oriented box per city building instead of dozens of circular posts.
  function blockBox(x,z,yaw,width,depth,ceiling=Infinity){
    const c=Math.cos(yaw),s=Math.sin(yaw),a=width*.5,b=depth*.5;
    const u=Math.abs(c)*a+Math.abs(s)*b+2,v=Math.abs(s)*a+Math.abs(c)*b+2;
    const wall={x,z,c,s,a,b,ceiling};
    for(let i=Math.floor((x-u)/40);i<=Math.floor((x+u)/40);i++)
      for(let j=Math.floor((z-v)/40);j<=Math.floor((z+v)/40);j++){
        const key=i+j*512;
        if(!walls.has(key))walls.set(key,[]);
        walls.get(key).push(wall);
      }
  }
  let velocity=0,yawRate=0,slide=0,vert=0,reverseDelay=0,topSpeed=car.terrain?1:kit?.94:1;
  const s=state;
  function tilt(){
    const x=s.x,z=s.z,fx=Math.sin(s.h),fz=-Math.cos(s.h);
    if(world.solara){
      const ref=s.y,dist=car.z[2],wide=car.z[0];
      const axis=(a,b,r)=>{
        const ahead=sample(x+a*r,z+b*r,ref),behind=sample(x-a*r,z-b*r,ref);
        // At the lip follow the last few metres of ramp, not the landing below.
        return s.air?0:Math.abs(ahead-behind)>4?(ahead<behind?(s.floor-behind)/r:(ahead-s.floor)/r):(ahead-behind)/(2*r);
      };
      s.floor=sample(x,z,ref);s.terrain=surface(x,z,ref);
      s.grade=axis(fx,fz,dist);s.cross=axis(-fz,fx,wide);
      return;
    }
    const deck=region?world.deck(x,z):0;
    const above=deck>0&&(deck<.25||s.onDeck||s.y>sample(x,z)+deck-.45);
    s.onDeck=above;
    const floor=(u,v)=>sample(u,v)+(above?world.deck(pe(u,world.cx-108,world.cx+94),pe(v,world.cz+93,world.cz+107)):0);
    const slope=(a,b,d)=>(floor(x+a*d,z+b*d)-floor(x-a*d,z-b*d))/(2*d);
    s.grade=slope(fx,fz,car.z[2]);s.cross=slope(-fz,fx,car.z[0]);
    s.terrain=surface(x,z);s.floor=floor(x,z);
  }
  function warp(point){
    velocity=yawRate=slide=vert=reverseDelay=0;
    s.trial=null;s.onDeck=false;s.y=world.solara?point.y:-Infinity;
    for(const c of traffic.cars)if(Math.hypot(point.x-c.x,point.z-c.z)<6)c.s=Tt(c.s+12*c.dir,c.length);
    traffic.tick(0);
    s.wheelAngle=s.accel=s.edgeTime=0;s.braking=false;
    Object.assign(s,{x:point.x,z:point.z,h:point.h,body:point.h,v:0,smack:0,reverse:false,boost:0,turn:0,drift:0,air:false});
    tilt();s.y=s.floor;s.pitch=Math.atan(s.grade);s.roll=Math.atan(s.cross);
  }
  warp(world.stops[start]);
  // Push the player off another car. Rivals move with the race, so only a real
  // difference in speed counts as a hit against them.
  function strike(c,rival=false){
    const dx=s.x-c.x,dz=s.z-c.z;
    if(dx*dx+dz*dz>23||s.y-s.floor>2||world.solara&&Math.abs(c.y-s.y)>2.6)return false;
    const along=pe(dx*Math.sin(c.h)-dz*Math.cos(c.h),-1.3,1.3);
    const u=dx-along*Math.sin(c.h),v=dz+along*Math.cos(c.h),r=car.z[0]+1;
    const d=Math.hypot(u,v);
    if(d>=r||d<.001)return false;
    s.x+=u/d*(r-d+.03);s.z+=v/d*(r-d+.03);
    if(rival){
      const closing=velocity-c.v*Math.cos(s.h-c.h);
      const end=Math.abs(along)>1.29;
      if(end&&Math.abs(closing)>5){
        s.hitX=0;s.hitZ=-Math.sign(closing)*car.z[1];
        s.smack=pe(Math.abs(closing)/26);s.count++;
      }
      velocity=end?velocity-closing*.9:velocity*.996;
      return true;
    }
    c.hold=.8;
    if(Math.abs(velocity)>3){
      s.hitX=0;s.hitZ=-Math.sign(velocity)*car.z[1];
      s.smack=pe(Math.abs(velocity)/26);s.count++;velocity*=-.16;
    }
    return true;
  }
  function step(dt,input){
    s.clock+=dt;s.smack*=Math.exp(-dt*5);
    const type=s.terrain,rough=type!==0,hand=input.hand;
    const {grip,drive,resist:resistance,top:pace,climb}=surfaceFeel(car,type,kit,world.ice);
    if(input.brake&&velocity<.1&&!input.gas)reverseDelay+=dt;else reverseDelay=0;
    const reverse=reverseDelay>.27||velocity<-.1;
    const braking=reverse?input.gas:input.brake;
    const gas=reverse?input.brake:input.gas;
    s.braking=!!(braking||hand);
    const boost=input.nitro&&s.nitro>0&&gas&&!reverse&&!s.air;
    s.nitro=pe(s.nitro+(boost?-1:car.refill)*dt,0,car.tank);
    s.boost=nt(s.boost,boost?1:0,dt*10);
    topSpeed+=(pace-topSpeed)*Math.min(1,dt*1.5);
    const top=reverse?10:car.speed/3.6*topSpeed;
    const load=pe(s.v/top,0,1.4);
    const power=gas*(car.acc*drive*car.traction*(1-.85*load**2.4)+(boost?car.thrust:0));
    const force=s.air?0:(reverse?-1:1)*power-9.81*(s.grade>0?climb:1)*s.grade/Math.hypot(1,s.grade);
    const drag=s.air?0:resistance+.48*load**2+(braking*14*car.brakes+(hand?5.8:0))*grip;
    const prev=velocity;
    velocity+=force*dt;
    velocity=Math.sign(velocity)*Math.max(0,Math.abs(velocity)-drag*dt);
    if(!gas&&Math.abs(velocity)<.12&&Math.abs(force)<3)velocity=0;
    velocity=pe(velocity,-11,top*1.3);
    s.accel=(velocity-prev)/dt;
    const steer=input.turn*(.75+.25*Math.abs(input.turn));
    const curve=1/Math.hypot(4.15,s.v*s.v/(car.grip*grip*(1.24+.038*Math.min(32,s.v))));
    s.wheelAngle=nt(s.wheelAngle,steer*pe(curve*car.z[2]*2,.09,.58),dt*14);
    const yaw=steer*velocity*curve*(hand?1.32:1);
    yawRate=nt(yawRate,s.air?0:yaw,dt*(hand?6:10)*car.response);
    s.h+=yawRate*dt;
    s.turn=pe(yawRate*velocity/(car.grip*1.8),-1,1);
    s.drift=nt(s.drift,pe(Math.abs(s.turn)*(hand?1.2:rough?.32*(car.loose||1):.09)),dt*6);
    slide=nt(slide,Math.sign(s.turn)*s.drift*.48,dt*6);
    s.body=s.h+slide;
    const distance=velocity*dt/Math.hypot(1,s.grade);
    s.x+=Math.sin(s.h)*distance;s.z-=Math.cos(s.h)*distance;
    traffic.tick(dt,s);
    for(const c of traffic.cars)strike(c);
    const obstacles=walls.get(hash(s.x,s.z));
    if(obstacles)for(const o of obstacles){
      if(s.y>o.ceiling||s.y+2<o.floor)continue;
      let dx=s.x-o.x,dz=s.z-o.z;
      if(o.a!=null){
        const a=pe(dx*o.c-dz*o.s,-o.a,o.a),b=pe(dx*o.s+dz*o.c,-o.b,o.b);
        dx-=a*o.c+b*o.s;dz-=b*o.c-a*o.s;
      }
      const r=(o.r||0)+car.z[0],d2=dx*dx+dz*dz;
      if(d2>=r*r)continue;
      const len=Math.sqrt(d2)||.001;
      s.x+=dx/len*(r+.02-len);s.z+=dz/len*(r+.02-len);
      if(Math.abs(velocity)>2){
        s.smack=pe(Math.abs(velocity)/30);s.count++;
        s.hitX=-car.z[0]*(dx*Math.cos(s.h)+dz*Math.sin(s.h))/len;
        s.hitZ=-Math.sign(velocity)*car.z[1];
      }
      velocity*=-.13;
    }
    if(world.solara&&world.constrain(s,car.z[0])){
      if(!s.rail&&Math.abs(velocity)>4){s.count++;s.smack=.35;velocity*=.78}
      s.rail=true;
    }else s.rail=false;
    if(Math.abs(s.x)>boundary||Math.abs(s.z)>boundary||region&&sample(s.x,s.z,s.y)<(world.solara?world.lakeLevel(s.x,s.z):0)-.35){
      warp(world.nearest(s.x,s.z));s.edgeTime=s.clock+2;return;
    }
    s.v=Math.abs(velocity);s.reverse=velocity<-.08;
    s.s+=distance;s.distance+=Math.abs(distance);
    if(!s.mission&&!world.solara){if(region)frontierActivities(world,s);else dustActivities(s)}
    tilt();
    const groundRate=velocity*s.grade/Math.hypot(1,s.grade);
    vert-=9.81*dt;
    s.y+=vert*dt;
    if(s.y<=s.floor+.001){
      s.y=s.floor;vert=groundRate;s.air=false;
    }else s.air=s.y-s.floor>.08;
    s.pitch=nt(s.pitch,Math.atan(s.air?vert/Math.max(6,s.v):s.grade),dt*14);
    s.roll=nt(s.roll,Math.atan(s.cross),dt*13);
  }
  return {canyon:true,car,world,traffic,state,step,block,blockBox,vacant,get kit(){return kit},
    switchKit(){if(!car.terrain)kit=!kit},warp,strike,zone:()=>0,opponents:[],
    reset:()=>warp(world.nearest(s.x,s.z)),target:null};
}
