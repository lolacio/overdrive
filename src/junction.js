// Dust Junction. Street centrelines are also used for the road paint,
// the atlas, recovery and testing clearance along the new streets.
const dustTrial=[[-176,952],[2,952],[108,952],[132,895],[78,866],[-105,866],
  [-132,910],[-132,1010],[-65,1038],[44,1038],[112,1038],[132,983],[76,952],[-176,952]];
const dustBends={3:[132,952],4:[132,866],6:[-132,866],8:[-132,1038],11:[132,1038],12:[132,952]};
const dustCards=[
  [-174,971,'Cactus Court'],[96,858,'Radio Hill'],[-254,1047,'Motor Row'],
  [-871,245,'The Narrows'],[312,-1102,'Copper Works'],[902,711,'The Dunes'],
  [-93,144,'Cinder Wash'],[-239,-560,'Windmill Flats']
];
function dustDistance(x,z){
  if(x< -555||x>210||z<775||z>1175)return Infinity;
  let best=Infinity;
  for(const [a,b,c,d] of dustGrid){
    const u=x-pe(x,a,c),v=z-pe(z,b,d);
    best=Math.min(best,u*u+v*v);
  }
  return Math.sqrt(best);
}
function dustTown(x,z){
  return x>=-331&&x<=158&&z>=835&&z<=1070||x>=-227&&x<=47&&z>1070&&z<=1120;
}
function dustStreets(){
  return dustGrid.map(([x,z,b,d])=>{
    const n=Math.ceil(Math.hypot(b-x,d-z)/4),h=Math.atan2(b-x,z-d);
    return Array.from({length:n+1},(_,i)=>({x:x+(b-x)*i/n,z:z+(d-z)*i/n,h}));
  });
}
// Rounded corners keep traffic inside its lane at each junction.
function dustLoop(left,north,right,south){
  const points=[],r=12;
  for(const [x,z,angle] of [[left+r,north+r,Math.PI],[right-r,north+r,1.5*Math.PI],
    [right-r,south-r,0],[left+r,south-r,Math.PI/2]]){
    for(let j=0;j<=10;j++){
      const a=angle+j*Math.PI/20;
      points.push({x:x+r*Math.cos(a),z:z+r*Math.sin(a)});
    }
  }
  points.push({...points[0]});
  let len=0;
  points.forEach((p,i)=>{
    const q=points[i+1];
    p.s=len;
    if(q){p.h=Math.atan2(q.x-p.x,p.z-q.z);len+=Math.hypot(q.x-p.x,q.z-p.z)}
  });
  points.at(-1).h=points[0].h;
  return points;
}
function dustTraffic(w,trails=[]){
  const cars=[];
  function add(path,dir,count,v,phase,lane=3.05){
    const length=path.at(-1).s,start=cars.length;
    for(let i=0;i<count;i++){
      const s=length*(i+phase)/count;
      cars.push({next:start+(i+dir+count)%count,path,dir,s,length,v,index:0,lane,paint:(cars.length*7+3)%12,hold:0});
    }
  }
  // Clockwise around adjacent blocks so the shared avenue has one flow
  // per direction. Faster through traffic stays on the rim highway.
  if(w.solara&&trails.bay&&!trails.roof){
    // Use the actual event line, with one stream each way. This also puts
    // traffic on trails with no free-drive loop, without simulating the city.
    if(trails.traffic){
      const path=trails.course.path,spacing=[0,560,365,223][trails.traffic];
      if(path[0].y==null)for(const [j,p] of path.entries()){
        p.y=w.sample(p.x,p.z);p.len=path[j+1]?.s-p.s;
      }
      const count=Math.max(1,Math.floor(trails.length/spacing));
      for(const dir of [-1,1])add(path,dir,count,trails.road?15:9,dir>0?.38:.82,trails.road?3.05:2.25);
      // Make near misses intentional. The centre is clear, with catches at
      // different offsets on each side of the wider, multi-lane roads.
      if(trails.format==='close')for(const [i,c] of cars.entries())c.lane=4.25+(i%3)*.92;
      if(trails.format==='valet'||trails.format==='relay')for(const c of cars)c.lane=3.9;
    }
  }else if(w.solara){
    for(const {id,n,v} of w.trafficLoops)for(const dir of [-1,1])
      add(w.paths[id],dir,n,v,dir>0?.29:.69,id===w.ring?6.8:3.05);
    // Trace actual centre lines, rounding turns by skipping the last
    // few metres of each approach. Retain both decks at Sunbridge.
    function shoreline(legs,n,speed){
      const path=[];
      for(const [road,x,z,u,v] of legs){
        const id=typeof road==='number'?road:w.roads.find(r=>r.name===road).id,route=w.paths[id];
        const first=route.indexOf(w.nearest(x,z,id)),last=route.indexOf(w.nearest(u,v,id));
        const dir=Math.sign(last-first);
        for(let k=2;k<Math.abs(last-first)-1;k++)path.push({...route[first+k*dir]});
      }
      let s=0;
      for(let j=0;j<path.length;j++){
        const a=path[j],b=path[(j+1)%path.length];
        a.s=s;a.h=Math.atan2(b.x-a.x,a.z-b.z);
        a.len=Math.hypot(a.x-b.x,a.z-b.z);s+=a.len;
      }
      path.push({...path[0],s});
      for(const dir of [-1,1])add(path,dir,n,speed,dir>0?.21:.78,3.04);
    }
    const access=w.roads.filter(r=>r.name==='Beach Access');
    shoreline([[w.seafront,-3200,3410,2660,3400],[access.at(-1).id,2660,3700,2660,3060],
      [w.beach,2660,3060,-3200,3300],[access[0].id,-3200,3300,-3200,3700]],30,15);
    shoreline([[w.coast,0,4500,3120,5140],['Pelican Link',3120,5140,2780,4150],
      ['Pearl Causeway',2780,4150,0,4500]],15,19);
    // Rounded circuits follow the existing straight grid. Fill intermediate
    // samples so vehicle pitch and heading track the grade through a turn.
    for(const [x,z,a,b,count] of [
      [-1280,-1000,1280,750,40],[-960,-750,960,500,32],[-640,-500,640,250,22],
      [-320,-250,320,0,9],[-1280,1000,1280,2010,33],[-850,1260,850,1810,24],
      [-420,1120,420,1530,11],[-3020,-970,-1810,970,21],[-2630,-330,-2230,650,9]
    ]){
      const loop=dustLoop(x,z,a,b),path=[];
      for(let i=1;i<loop.length;i++){
        const p=loop[i-1],q=loop[i],n=Math.ceil((q.s-p.s)/9);
        for(let j=0;j<n;j++)path.push({x:nt(p.x,q.x,j/n),z:nt(p.z,q.z,j/n),s:nt(p.s,q.s,j/n),h:p.h});
      }
      path.push(loop.at(-1));
      for(let i=0;i<path.length;i++){
        const p=path[i];p.y=w.sample(p.x,p.z);p.len=path[i+1]?.s-p.s;
      }
      for(const dir of [-1,1])add(path,dir,count,dir===1?13:11,dir>0?.24:.71,2.87);
    }
  }else if(w.region){
    const {cx,cz}=w;
    add(dustLoop(cx-360,cz-100,cx+360,cz),1,19,11,.29);
    add(dustLoop(cx-240,cz-200,cx+240,cz-100),1,15,9,.63);
    for(const dir of [-1,1])add(w.paths[0],dir,31,18,dir>0?.42:.82);
  }else{
  add(dustLoop(-220,952,132,1038),1,12,10.8,.31);
  add(dustLoop(-132,866,132,952),1,9,9.3,.64);
  for(const dir of [-1,1])add(w.paths[0],dir,18,19,dir>0?.28:.71);
  }
  // Trail traffic drives out on one side and comes back on the other.
  if(!w.solara)for(const id of trails){
    const out=w.paths[id].slice(1,-1).map(({x,z,h})=>({x,z,h}));
    const path=[...out,...out.map(p=>({...p,h:p.h+Math.PI})).reverse()];
    path.push({...path[0],h:path[0].h+2*Math.PI});
    let s=0;
    path.forEach((p,i)=>{if(i)s+=Math.max(.5,Math.hypot(p.x-path[i-1].x,p.z-path[i-1].z));p.s=s});
    const sealed=w.region&&w.paved(id);
    add(path,1,Math.max(2,Math.round(s/330)),sealed?15:9+id%3,.37,sealed?3.05:2.15);
  }
  // Predict crossing arrivals near the player at 8 Hz. The route order
  // breaks ties. Ignore traffic on a different deck at the same junction.
  let checkIn=0;
  const nearby=[];
  function yieldAtCrossings(player){
    nearby.length=0;
    for(const c of cars){
      c.yieldDist=Infinity;
      if((player.x-c.x)**2+(player.z-c.z)**2<225**2)nearby.push(c);
    }
    for(let i=0;i<nearby.length;i++){
      const a=nearby[i],fx=Math.sin(a.h),fz=-Math.cos(a.h);
      for(let j=i+1;j<nearby.length;j++){
        const b=nearby[j],x=b.x-a.x,z=b.z-a.z;
        if(a.path===b.path||Math.abs(a.y-b.y)>2.6||x*x+z*z>64**2)continue;
        const gx=Math.sin(b.h),gz=-Math.cos(b.h),det=fx*gz-fz*gx;
        if(Math.abs(det)<.55)continue;
        const u=(x*gz-z*gx)/det,v=(x*fz-z*fx)/det;
        if(u< -3||v< -3||u>48||v>48)continue;
        const delta=u/a.v-v/b.v;
        if(Math.abs(delta)>.95)continue;
        if(delta>.12)a.yieldDist=Math.min(a.yieldDist,u);
        else b.yieldDist=Math.min(b.yieldDist,v);
      }
    }
  }
  function tick(dt,player){
    if(w.solara&&player&&(checkIn-=dt)<=0){
      yieldAtCrossings(player);checkIn=.125;
    }
    for(const c of cars){
      const path=c.path;
      const gap=Tt((cars[c.next].s-c.s)*c.dir,c.length);
      let room=Math.min(gap,c.yieldDist??Infinity);
      if(player){
        const dx=player.x-c.x,dz=player.z-c.z;
        c.hold=Math.max(0,c.hold-dt);
        if(dx*dx+dz*dz<65**2&&(!w.solara||Math.abs(player.y-c.y)<2.6)){
          const ahead=dx*Math.sin(c.h)-dz*Math.cos(c.h);
          if(ahead>0&&Math.abs(dx*Math.cos(c.h)+dz*Math.sin(c.h))<2.08){
            room=Math.min(room,ahead);
            if(ahead<6)c.hold=.25;
          }
        }
      }
      if(gap<6)c.hold=.18;
      if(w.solara){
        const speed=c.speed??c.v;
        const target=Math.min(c.v,Math.sqrt(15*Math.max(0,room-6)));
        c.speed=c.hold?0:pe(target,Math.max(0,speed-9*dt),speed+3.6*dt);
        c.braking=c.speed<speed-.01||c.speed<.5;
      }
      if(c.hold===0)c.s=Tt(c.s+c.dir*(c.speed??c.v)*dt,c.length);
      if(path[c.index].s>c.s){
        if(c.index===0)c.index=path.length-2;
        while(c.index>0&&path[c.index].s>c.s)c.index--;
      }
      while(path[c.index+1].s<=c.s)c.index++;
      const p=path[c.index],q=path[c.index+1],t=(c.s-p.s)/(q.s-p.s);
      const angle=p.h+Math.atan2(Math.sin(q.h-p.h),Math.cos(q.h-p.h))*t;
      if(w.solara){
        c.y=nt(p.y,q.y,t);
        c.pitch=Math.atan((q.y-p.y)/p.len)*c.dir;
      }
      c.h=angle+(c.dir===1?0:Math.PI);
      c.x=p.x+(q.x-p.x)*t+Math.cos(c.h)*c.lane;
      c.z=p.z+(q.z-p.z)*t+Math.sin(c.h)*c.lane;
      if(c.shunt)impactOffset(c,dt);
    }
  }
  tick(0);
  return {cars,tick};
}
function dustActivities(s){
  if(s.trial){
    const [x,z]=dustTrial[s.trial.gate];
    if(Math.hypot(s.x-x,s.z-z)<8){
      if(++s.trial.gate===dustTrial.length){
        s.finish=s.clock-s.trial.start;s.trial=null;
      }
    }
  }
  for(let i=0;i<dustCards.length;i++){
    const [x,z]=dustCards[i],bit=1<<i;
    if(!(s.cards&bit)&&(s.x-x)**2+(s.z-z)**2<42){
      s.cards|=bit;s.pickup=i;
    }
  }
}

function dustService(s){
  return s.x>=-188&&s.x<=-167&&s.z>=930&&s.z<=944&&s.v<1.8;
}
