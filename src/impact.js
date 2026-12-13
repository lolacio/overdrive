// Extra motion only for cars knocked off their traffic or race line. The
// underlying route distance remains authoritative for progress and junctions.
function impactOffset(c,dt){
  const p=c.shunt;
  if(!p)return;
  const decay=Math.exp(-3.8*dt);
  for(const axis of ['x','z','yaw']){
    const k='v'+axis;
    p[k]=(p[k]-p[axis]*5*dt)*decay;
    p[axis]+=p[k]*dt;
  }
  c.x+=p.x;c.z+=p.z;c.h+=p.yaw;
  if((p.age+=dt)>3)c.shunt=null;
}

// Use three overlapping tyre-width discs along the chassis. Keep the deepest
// contact so the same barrier cannot apply three impulses in one tick.
function chassisHit(s,car,o,other){
  const width=car.z[0],nose=car.z[1]-width,fx=Math.sin(s.h),fy=Math.cos(s.h);
  const x=s.x-o.x,z=s.z-o.z;
  const a=other?Math.sin(o.h):o.s,b=other?Math.cos(o.h):o.c;
  const radius=width+(other?other.z[0]:o.r||0);
  let best=0,nx,nz,arm;
  for(let i=-1;i<=1;i++){
    const end=i*nose;
    let dx=x+end*fx,dz=z-end*fy;
    if(other){
      const reach=other.z[1]-other.z[0],along=pe(dx*a-dz*b,-reach,reach);
      dx-=along*a;dz+=along*b;
    }else if(o.a!=null){
      const u=pe(dx*b-dz*a,-o.a,o.a),v=pe(dx*a+dz*b,-o.b,o.b);
      dx-=u*b+v*a;dz-=v*b-u*a;
    }
    const d2=dx*dx+dz*dz;
    if(d2>=radius*radius)continue;
    const d=Math.sqrt(d2),depth=radius-d;
    if(depth<=best)continue;
    // A probe just inside a thin wall still needs an outward normal.
    if(d<.0001){
      if(o.a!=null){
        const u=x*b-z*a,v=x*a+z*b;
        const side=Math.abs(u)-o.a>Math.abs(v)-o.b;
        const sign=Math.sign(side?u:v)||1;
        nx=sign*(side?b:a);nz=sign*(side?-a:b);
      }else{nx=-fx*(i||1);nz=fy*(i||1)}
    }else{nx=dx/d;nz=dz/d}
    best=depth;arm=end;
  }
  if(!best)return;
  return {nx,nz,arm,depth:best,forward:nx*fx-nz*fy,side:nx*fy+nz*fx};
}

function shuntCar(c,hit,power,s){
  const p=c.shunt??={x:0,z:0,yaw:0,vx:0,vz:0,vyaw:0,age:0};
  const {nx,nz,arm}=hit;
  const x=s.x+arm*Math.sin(s.h)-c.x,z=s.z-arm*Math.cos(s.h)-c.z;
  p.age=0;
  p.vx=pe(p.vx-nx*power,-16,16);p.vz=pe(p.vz-nz*power,-16,16);
  p.vyaw=pe(p.vyaw+(z*nx-x*nz)*power*.41,-10,10);
  if(c.path)c.hold=Math.max(c.hold,Math.min(.8,power*.045));
}
