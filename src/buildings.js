// Town buildings. level 2 is the close model, 1 drops the small trim, and
// 0 keeps the walls, roof and windows. All three use the same surfaces, so
// the change between them is hard to see.
function townBuilding(kit,theme,i,level){
  const {box,face,beam}=kit,{ice,isle}=theme;
  const cottage=i>=6,floors=cottage?2:isle?4+i*2:3+i%3,H=floors*3.4+1;
  const stone=0xb3aa97,slate=0x2b333b,wood=0x5b4030,ivory=ice?0xe9e4d8:0xded5c0;
  const wall=ice?[skin('boards',0x8e3329),skin('boards',0xc08c3a),skin('boards',0x41677a),skin('plaster',0xd9d2c1),skin('boards',0x5b3a2e),skin('boards',0x47684f)][i%6]:
    isle?skin('plaster',[0xead2ab,0x8fbfc0,0xdf9478,0xe9e4d3,0x7fb5a6,0xdcb3b0][i%6]):
    [skin('brick',0xa5573d),skin('plaster',0xdcc592),skin('brick',0x8f4636),skin('plaster',0xe2d8c3),skin('plaster',0xa9b39f),skin('brick',0xb98a62)][i%6];
  const roof=ice?skin('snow',0xe7f0f7):skin('tiles',i%2?0x4a525b:0x96492f);
  const trim=ice?0x3a2a22:[0x1f4a3d,0x30475c,0x5f2a26][i%3],glass=skin('glass',0x8fa3ad);
  // Open-backed box for trim that sits against a wall.
  const slab=(x,y,z,w,h,d,col,dir=1)=>{
    const a=x-w/2,b=x+w/2,f=z+dir*d,t=y+h;
    face([a,y,f],[b,y,f],[b,t,f],[a,t,f],col);
    face([a,t,z],[b,t,z],[b,t,f],[a,t,f],col);
    face([a,y,z],[a,y,f],[a,t,f],[a,t,z],col);
    face([b,y,z],[b,y,f],[b,t,f],[b,t,z],col);
    if(level>1)face([a,y,z],[b,y,z],[b,y,f],[a,y,f],col,.7);
  };
  const side=(s,y,z,w,h,d,col)=>{
    const x=s*8,f=s*(8+d),a=z-w/2,b=z+w/2,t=y+h;
    face([f,y,a],[f,y,b],[f,t,b],[f,t,a],col);
    face([x,t,a],[x,t,b],[f,t,b],[f,t,a],col);
    if(level<2)return;
    for(const e of [a,b])face([x,y,e],[f,y,e],[f,t,e],[x,t,e],col);
  };
  const paneZ=(x,y,w,h,z,col=glass)=>face([x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z],col);
  const paneX=(s,y,z,w,h,d=.03)=>face([s*(8+d),y,z-w/2],[s*(8+d),y,z+w/2],[s*(8+d),y+h,z+w/2],[s*(8+d),y+h,z-w/2],glass);

  box(0,cottage?-7:-2,0,16,H+(cottage?7:2),13,wall);
  if(isle){
    box(0,H,0,16.5,.75,13.5,skin('plaster',0xe9e4d6));
    box(0,H+.1,0,15.4,.67,12.4,0x77736a);
    if(level)for(const x of [-3.2,2.6])box(x,H+.7,x*.5,3.4,1.5,2.6,0x8c8f8f);
  }else{
    // Pitched roof with a real overhang, bargeboards and a ridge.
    const rise=ice?6.1:4.3,run=8.75,z=7.1,drop=.28;
    for(const d of [-1,1]){
      face([0,H+rise,-z],[0,H+rise,z],[d*run,H-drop,z],[d*run,H-drop,-z],roof);
      face([d*8,H,d*0+6.5],[0,H,6.5],[0,H+rise-.36,6.5],[d*8,H,6.5],wall);
      face([d*8,H,-6.5],[0,H,-6.5],[0,H+rise-.36,-6.5],[d*8,H,-6.5],wall);
      if(level){
        face([0,H+rise-.3,-z],[0,H+rise-.3,z],[d*run,H-drop-.3,z],[d*run,H-drop-.3,-z],wood,.6);
        for(const e of [-z,z])face([0,H+rise,e],[0,H+rise-.42,e],[d*run,H-drop-.42,e],[d*run,H-drop,e],ice?ivory:wood);
        face([d*run,H-drop,-z],[d*run,H-drop,z],[d*run,H-drop-.3,z],[d*run,H-drop-.3,-z],slate);
      }
    }
    if(level)beam([0,H+rise+.02,-z],[0,H+rise+.02,z],.17,ice?0xeef4f8:0x6b3a2a,6);
    paneZ(0,H+.75,1.5,1.75,6.54);
    if(level){slab(0,H+.55,6.5,1.95,.16,.3,stone);slab(0,H+2.54,6.5,1.9,.18,.16,stone)}
    for(const d of [-1,1])for(const k of [-3.7,0,3.7]){
      // Dormers on both slopes, each with its own little roof.
      const x0=d*5.9,f=d*6.7,y=H+rise*.2,top=y+1.75;
      face([f,y,k-.85],[f,y,k+.85],[f,top,k+.85],[f,top,k-.85],ivory);
      face([f+d*.03,y+.2,k-.6],[f+d*.03,y+.2,k+.6],[f+d*.03,top-.12,k+.6],[f+d*.03,top-.12,k-.6],glass);
      for(const e of [-1,1]){
        face([f,y,k+e*.85],[f,top,k+e*.85],[d*(run*(1-(top-H)/rise)),top,k+e*.85],[x0,y,k+e*.85],wall);
        face([f+d*.2,top+.62,k],[d*2.6,top+.62,k],[d*2.6,top-.1,k+e*1.1],[f+d*.2,top-.1,k+e*1.1],roof);
        face([f,top,k+e*.85],[f,top,k],[f,top+.56,k],[f,top,k+e*.85],ivory);
      }
    }
    const cx=3.9;
    box(cx,H+rise*.3,-2.6,1.25,rise*.95+.9,1.7,skin('brick',ice?0x7b4436:0x8a4b39));
    if(level){
      box(cx,H+rise*1.25+.85,-2.6,1.5,.22,1.95,stone);
      for(const k of [-.45,.45])beam([cx,H+rise*1.25+1.05,-2.6+k],[cx,H+rise*1.25+1.65,-2.6+k],.17,0x9a5638,7,.85);
    }
  }

  const bays=isle?[-5.6,-2.8,0,2.8,5.6]:cottage?[-5,0,5]:[-5.7,-1.9,1.9,5.7];
  for(let f=1;f<floors;f++){
    const y=1.3+f*3.4;
    if(isle){
      for(const d of [-1,1])for(const x of bays)paneZ(x,y-.28,2.55,2.6,d*6.53);
      // Deep balconies with glass fronts and thin handrails.
      slab(0,y-.62,6.5,15.6,.26,1.85,skin('plaster',0xe9e4d6));
      if(level){
        face([-7.7,y-.36,8.25],[7.7,y-.36,8.25],[7.7,y+.55,8.25],[-7.7,y+.55,8.25],skin('rail',0x9fc7c6));
        slab(0,y+.55,8.2,15.5,.07,.12,0xd9dcda);
        for(const e of [-1,1])face([e*7.72,y-.36,6.5],[e*7.72,y-.36,8.25],[e*7.72,y+.55,8.25],[e*7.72,y+.55,6.5],skin('rail',0x9fc7c6));
        if(level>1)for(const x of [-3.9,3.9])slab(x,y-.36,6.5,.16,2.9,1.7,skin('plaster',0xe2dccb));
      }
      for(const d of [-1,1])for(const z of [-4,0,4])paneX(d,y-.05,z,2.2,2.1);
      continue;
    }
    for(const x of bays){
      paneZ(x,y,1.5,2.05,6.54);
      paneZ(x,y,1.4,1.95,-6.54);
      if(!level)continue;
      if(ice){
        // White carved surrounds on the timber houses.
        for(const e of [-1,1])slab(x+e*.86,y-.06,6.5,.22,2.2,.16,ivory);
        slab(x,y+2.06,6.5,2.2,.3,.24,ivory);slab(x,y-.22,6.5,2.1,.17,.34,ivory);
      }else{
        slab(x,y+2.06,6.5,1.95,.27,.12,stone);slab(x,y-.18,6.5,1.95,.17,.3,stone);
        if(i%3!==2)for(const e of [-1,1])slab(x+e*1.08,y-.02,6.5,.56,2.1,.09,skin('boards',trim));
      }
      if(level>1&&(f*3+Math.round(x)+i)%4===0){
        slab(x,y-.02,6.62,1.45,.26,.34,wood);
        for(const q of [-.45,0,.45])foliageBall(face,x+q,y+.3,6.82,.3,.22,.2,[0x54743a,0x8f3a46,0x5d7f3e][(f+Math.round(q*3)+3)%3],6,3);
      }
    }
    for(const s of [-1,1])for(const z of [-4.2,0,4.2]){
      paneX(s,y,z,1.4,2);
      if(level){side(s,y-.17,z,1.85,.16,.26,ice?ivory:stone);side(s,y+2.01,z,1.85,.25,.1,ice?ivory:stone)}
    }
    if(level&&f<floors-1&&!ice&&i%2)slab(0,y+2.78,6.5,16.1,.16,.14,stone);
  }
  if(!isle&&level){
    // Cornice, downpipes and quoins.
    if(!ice)slab(0,H-.42,6.5,16.2,.3,.3,stone);
    for(const x of [-7.75,7.75]){
      if(ice)slab(x,0,6.5,.34,H,.1,ivory);
      else if(level>1&&i%3!==1)for(let y=0,n=0;y<H-.8;y+=.62,n++)slab(x-Math.sign(x)*(n%2?.1:0),y,6.5,n%2?.72:.5,.56,.06,stone);
    }
    if(level>1)beam([7.2,0,6.62],[7.2,H-.4,6.62],.07,slate,5);
  }

  // Ground floor. Two wide shop windows either side of the door.
  box(0,-1,0,16.2,1.35,13.2,0x7f796d);
  const shopfront=ice?[0x24414e,0x3f2a22,0x4c1f1c][i%3]:isle?[0xe4ded0,0x2b6468,0xd9cdb6][i%3]:[0x17362e,0x1d2b3c,0x47201d][i%3];
  const open=skin('shop',0x8fa3ad),doorway=1.55;
  for(const s of [-1,1]){
    const w=cottage?2.5:5.1,x=s*(cottage?4.6:4.25);
    if(level){
      slab(x,.3,6.5,w+.4,.62,.24,shopfront);
      slab(x,.92,6.5,w+.5,.08,.34,ice?ivory:stone);
    }
    paneZ(x,level?1:.5,w,level?2.3:2.8,6.6,cottage?glass:open);
  }
  paneZ(0,.36,doorway,2.5,6.58,cottage?skin('planks',trim):open);
  if(!cottage){
    if(level){
      for(const x of [-7.5,-1.15,1.15,7.5]){
        slab(x,.3,6.5,.42,3.05,.36,shopfront);
        if(level>1){slab(x,.3,6.5,.54,.4,.44,shopfront);slab(x,3.12,6.5,.56,.22,.46,shopfront)}
      }
      slab(0,3.34,6.5,15.7,1.08,.42,shopfront);
      slab(0,4.42,6.5,16,.16,.66,ice?ivory:isle?0xe9e4d6:stone);
    }else paneZ(0,3.34,15.7,1.1,6.7,shopfront);
    if(level>1){
      slab(0,1.28,6.6,.06,.5,.12,0xb08b46);
      // Striped canvas awnings on some shops only, with a scalloped front.
      if(i%3!==1)for(const s of [-1,1])for(let k=0;k<8;k++){
        const a=s*4.25-2.75+k*.6875,b=a+.6875,col=skin('fabric',k%2?0xd8d0bd:[0x2f5a49,0x7b2f2a,0x2d4560][i%3]);
        face([a,3.5,6.86],[b,3.5,6.86],[b,2.94,8.25],[a,2.94,8.25],col);
        face([a,2.94,8.25],[b,2.94,8.25],[b,2.7,8.27],[a,2.7,8.27],col,.92);
        face([a,2.7,8.27],[b,2.7,8.27],[(a+b)/2,2.6,8.27],[(a+b)/2,2.6,8.27],col,.92);
      }else{
        // A hanging sign on an iron bracket instead.
        beam([6.7,4.2,6.9],[6.7,4.2,8.1],.035,slate,5);
        box(6.7,3.2,7.6,.08,.85,.8,shopfront);box(6.7,3.28,7.6,.1,.69,.64,0xc9b98e);
      }
      for(const s of [-1,1])box(s*4.25,3.02,7.05,1.2,.1,.12,skin('lamp',0xffe2ae));
    }
  }
  if(level)slab(0,0,6.5,2.5,.22,1.15,stone);
  if(level>1)for(const x of [-7.35,7.35]){
    // Clipped bushes in square planters.
    box(x,0,7.5,.82,.62,.82,ice?0x4d3a2e:0x5f5a52);
    box(x,.6,7.5,.92,.07,.92,ice?0x3a2c23:0x4b463f);
    foliageBall(face,x,1.14,7.5,.5,.55,.5,ice?0x3f5b41:0x49682f,9,6);
  }
}

// Street furniture. Placed with its own random stream, so the town layout,
// its collisions and every saved position stay the same.
function streetFurniture(kit,theme){
  const {box,face,beam}=kit,{ice,isle}=theme;
  const iron=isle?0x9aa3a6:0x1d2529,wood=0x76512f,stone=0x9a9387;
  return {
    lamp(detail){
      if(isle){
        beam([0,-.3,0],[0,7.6,0],.1,iron,detail?8:4,.62);
        beam([0,7.55,0],[0,7.95,1.9],.06,iron,detail?6:3);
        box(0,7.86,2.1,.34,.1,1.25,iron);box(0,7.8,2.1,.28,.07,1.15,skin('lamp',0xfff0d0));
        if(detail){beam([0,-.1,0],[0,.75,0],.2,iron,8,.75);box(0,-.1,0,.55,.14,.55,stone)}
        return;
      }
      // Cast-iron column with a swan neck and a glazed lantern.
      beam([0,-.3,0],[0,5.6,0],.11,iron,detail?9:4,.6);
      if(detail){
        beam([0,-.1,0],[0,.5,0],.27,iron,9,.8);beam([0,.5,0],[0,1.15,0],.2,iron,9,.62);
        for(const y of [1.15,3.4,5.35])beam([0,y,0],[0,y+.1,0],.17,iron,9);
        for(const s of [-1,1])beam([0,4.7,0],[s*.48,4.7,0],.028,iron,5);
      }
      const arc=detail?7:3;let last=[0,5.6,0];
      for(let k=1;k<=arc;k++){
        const a=Math.PI*k/arc,p=[0,5.6+Math.sin(a)*.95+.35*k/arc,.85-Math.cos(a)*.85];
        beam(last,p,.05,iron,detail?6:3);last=p;
      }
      const y=last[1]-.98,z=last[2];
      beam([0,y+.2,z],[0,y+.82,z],.2,skin('lamp',0xffdf9f),detail?6:4,1.5);
      beam([0,y+.82,z],[0,y+1.06,z],.36,iron,detail?6:4,.25);
      if(detail){
        beam([0,y+.1,z],[0,y+.2,z],.12,iron,6,1.6);
        for(let k=0;k<6;k++){
          const a=k*zn/6,c=Math.cos(a),s=Math.sin(a);
          beam([.21*c,y+.2,z+.21*s],[.31*c,y+.82,z+.31*s],.016,iron,3);
        }
        if(!ice)for(const s of [-1,1]){
          beam([s*.46,4.28,0],[s*.46,4.7,0],.012,iron,3);
          foliageBall(face,s*.46,4.14,0,.33,.25,.33,s>0?0x5c7d3c:0x7d4252,7,4);
        }
      }
    },
    bench(){
      for(const x of [-.8,.8]){
        box(x,-.1,.08,.07,.55,.5,iron);box(x,.4,-.2,.07,.5,.07,iron);
      }
      for(let k=0;k<4;k++)box(0,.44,-.1+k*.13,1.95,.045,.105,wood);
      for(let k=0;k<3;k++)box(0,.58+k*.14,-.24-k*.025,1.95,.1,.04,wood);
    },
    bin(){
      beam([0,-.1,0],[0,.92,0],.27,isle?0x4a7a78:0x24463b,10,1.08);
      beam([0,.92,0],[0,1.02,0],.32,iron,10);beam([0,1.02,0],[0,1.16,0],.3,iron,10,.35);
    },
    planter(){
      box(0,-.1,0,2.3,.66,.78,0x8f877a);box(0,.52,0,2.4,.08,.88,stone);
      for(let k=-2;k<=2;k++)foliageBall(face,k*.43,.8+.07*Math.sin(k*5),.04*Math.sin(k*3),.34,.32,.34,ice?[0x3b5641,0x57705a][k&1]:[0x4d7232,0x6d8a3d,0x8a4152][(k+2)%3],7,4);
    },
    box(){
      if(isle||ice){
        // Utility cabinet.
        box(0,-.1,0,.95,1.35,.45,0x5d6a66);box(0,1.25,0,1.02,.06,.52,iron);
        for(let k=0;k<5;k++)box(0,.75+k*.08,.23,.6,.03,.03,iron);
        return;
      }
      beam([0,-.1,0],[0,.22,0],.3,iron,12);beam([0,.22,0],[0,1.36,0],.26,0x9c2019,12);
      beam([0,1.36,0],[0,1.46,0],.3,0x9c2019,12);beam([0,1.46,0],[0,1.6,0],.28,0x9c2019,12,.25);
      box(0,1.12,.25,.26,.05,.05,iron);
    },
    bollard(){
      beam([0,-.1,0],[0,.86,0],.09,iron,8,.8);beam([0,.82,0],[0,.95,0],.1,iron,8,.5);
      beam([0,.62,0],[0,.7,0],.095,0xd8d4c8,8);
    }
  };
}
function foliageSnow(face,x,y,z,r){
  for(let n=0;n<8;n++){
    const a=n*zn/8,b=(n+1)*zn/8,p=(q,k,h)=>[x+Math.cos(q)*r*k,y+h,z+Math.sin(q)*r*k];
    face([x,y+.2,z],p(a,.6,.15),p(b,.6,.15),[x,y+.2,z],skin('snow',0xeaf3fa));
    face(p(a,.6,.15),p(a,1,-.08),p(b,1,-.08),p(b,.6,.15),skin('snow',0xe3edf5));
  }
}
// Ploughed snow along the kerb.
function snowMound(face,x,y,z,rx,h,rz,seed){
  let last;
  for(let j=0;j<=4;j++){
    const t=j/4,ring=[];
    for(let i=0;i<=12;i++){
      const a=i%12*zn/12,r=Math.cos(t*Math.PI/2)*(1+.12*Math.sin(a*3+seed)+.07*Math.sin(a*5-seed*2));
      ring.push([x+rx*r*Math.cos(a),y+h*Math.sin(t*Math.PI/2)*(1+.13*Math.sin(a*2+seed)*(1-t)),z+rz*r*Math.sin(a)]);
    }
    if(last)for(let i=0;i<12;i++)face(last[i],ring[i],ring[i+1],last[i+1],skin('snow',0xdfeaf3));
    last=ring;
  }
}
