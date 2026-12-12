// Road markings are evaluated on the same triangles as the canyon floor.
// The paint is restricted to the bounds of the grid.
function dustPaint(){
  const segments=horizontal=>dustGrid.filter(([x,z,b])=>(x!==b)===horizontal)
    .map(([x,z,b,d])=>'length(p-clamp(p,vec2('+x+'.,'+z+'.),vec2('+b+'.,'+d+'.)))')
    .reduce((a,b)=>'min('+a+','+b+')');
  return `
    if(p.x > -550. && p.x < 210. && p.y > 780. && p.y < 1170.){
      float ew=${segments(true)},ns=${segments(false)};
      float curb=min(ew,ns),crossing=max(ew,ns);
      float stripe=(ew<ns?p.x:p.y);
      float walk=(ew<ns?p.y:p.x);
      vec3 concrete=vec3(.39,.32,.26)*(.85+.19*grit+.24*patchiness);
      float square=step(.047,min(mod(p.x,2.2),mod(p.y,2.2)));
      concrete*=.8+.2*square;
      float urban=max(max(-331.-p.x,p.x-158.),max(835.-p.y,p.y-1070.));
      vec3 yard=mix(vec3(.14,.12,.105),vec3(.28,.21,.15),patchiness)*(.94+.19*grit);
      float bay=max(abs(p.x+177.5)-10.,abs(p.y-937.)-6.5);
      yard=mix(yard,vec3(.96,.61,.054),1.-smoothstep(.065,.14,abs(bay)));
      float yardMask=(1.-smoothstep(0.,5.,urban))*smoothstep(6.7,8.,road)*smoothstep(4.,5.,trail);
      diffuseColor.rgb=mix(diffuseColor.rgb,yard,yardMask);
      float pavedWalk=(1.-smoothstep(9.4,9.55,curb))*smoothstep(7.,8.,road)*smoothstep(4.,5.,trail);
      diffuseColor.rgb=mix(diffuseColor.rgb,concrete,pavedWalk);
      vec3 street=vec3(.086,.084,.09)*(.89+.19*patchiness+.15*grit+.13*grain);
      float edgeAA=clamp(fwidth(curb)*.54,.015,.42);
      float stripeMask=1.-smoothstep(.073-edgeAA,.073+edgeAA,abs(curb-.155));
      float border=1.-smoothstep(.09-edgeAA,.09+edgeAA,abs(curb-6.36));
      float stripes=step(.44,fract((walk+.3)*1.24))*step(curb,5.95)*step(7.45,crossing)*step(crossing,9.64);
      float visible=1.-smoothstep(45.,145.,distance(cameraPosition,land));
      street=mix(street,vec3(.95,.49,.07),visible*stripeMask*step(10.7,crossing));
      street=mix(street,vec3(.76,.73,.63),visible*max(stripes,border*step(8.,crossing)));
      diffuseColor.rgb=mix(diffuseColor.rgb,street,(1.-smoothstep(6.74,6.86,curb))*smoothstep(4.9,6.45,road));
    }`;
}
function dustDistrict(scene,drive,kit){
  const {at,face,box,beam,shadow}=kit;
  const w=drive.world,{sample}=w,rand=oi(95671);
  const teal=0x137e80,cream=0xffedbe,ink=0x202935,red=0xcf4937,gold=0xe89b28;
  const paints=[0xd5593d,0xf1bc65,0xdce5df,0x48858b,0x264158,0xc9d5d9,0x4d4e54,0x899593];
  const signs=document.createElement('canvas');
  signs.width=2048;signs.height=4096;
  const ctx=signs.getContext('2d'),quads=[],uv=[],idx=[],labels=new Map();
  function panel(text,x,y,z,width,height,side,bg='#183e43',fg='#fff3c9',axis=0){
    // Inset UVs prevent bleeding at distance.
    const key=text+bg+fg;
    if(!labels.has(key)){
      const id=labels.size;
      labels.set(key,id);
      const a=id%4*512,b=Math.floor(id/4)*128;
      ctx.fillStyle=bg;ctx.fillRect(a,b,512,128);
      ctx.strokeStyle=fg;ctx.lineWidth=4;ctx.strokeRect(a+9,b+9,494,110);
      ctx.font='italic 900 84px sans-serif';ctx.fillStyle=fg;ctx.textAlign='center';
      ctx.fillText(text,a+256,b+94,465);
    }
    const slot=labels.get(key),u=slot%4/4,v=1-Math.floor(slot/4)/32,j=quads.length/3;
    for(const [i,k] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
      quads.push(x+(axis?0:side*i*width/2),y+k*height/2,z-(axis?side*i*width/2:0));
      uv.push(u+(i<0?.002:.248),v-(k<0?.0305:.0005));
    }
    idx.push(j,j+1,j+2,j,j+2,j+3);
  }
  function pole(x,z,h,col=ink){
    const y=sample(x,z);
    beam([x,y-.4,z],[x,y+h,z],.135,col,6,.69);
  }
  function palm(x,z,h){
    const y=sample(x,z),a=x+(rand()-.5)*1.4;
    at(x,z);
    beam([x,y-.42,z],[a,y+h,z],.29,0x805134,7,.63);
    for(let i=0;i<12;i++){
      const angle=i*2.4,r=2.1+rand()*2.5,dx=Math.sin(angle),dz=Math.cos(angle);
      const leaf=(u,v,b)=>[a+r*dx*u+dz*b,y+h+v,z+r*dz*u-dx*b];
      const col=[0x457440,0x74833e,0x8aa140,0x506c34][i%4],drop=rand()*2.7;
      const tip=leaf(1,1.2-drop,0),root=leaf(0,0,0),mid=leaf(.47,1.6-drop*.39,0);
      for(const s of [-1,1])face(root,leaf(.52,1.16-drop*.38,s*.58),tip,mid,col,s>0?1:.75);
    }
    shadow(x+2,z+3,4,.38);
  }
  function lamp(x,z,side){
    const y=sample(x,z);
    at(x,z);pole(x,z,7.5);
    beam([x,y+7.4,z],[x,y+8,z+side*2.3],.09,ink);
    box(x,y+7.91,z+side*2.8,.47,.21,1.54,ink);
    box(x,y+7.84,z+side*2.8,.43,.08,1.37,cream);
    box(x,y+.02,z,.37,.57,.37,0x60564b);
  }
  function parked(x,z){
    dustVehicle({face,beam,box},x,sample(x,z),z,paints[Math.floor(rand()*paints.length)],serial%3);
    shadow(x,z,3,.66);drive.block(x,z,1.66);
  }
  // Storefronts are individual parcels. Keep dirt access routes and
  // highway junctions open, including the diagonal trail to Dune Sea.
  const clear=(x,z,r)=>w.offset(x,z,0)>6.9+r&&w.offset(x,z,2)>4.9+r&&dustDistance(x,z)>6.8+r;
  const stores=['SUNRISE CAFE','MESA SUPPLY','PALM MARKET','RADIO 93.7','ORBIT CINEMA','DRIFT TIRE',
    'ARROYO BANK','CANYON PRINT','AZUL PHARMACY','COPPER CLUB','SODA FOUNTAIN','RIM RECORDS',
    'ROUTE 87','NORTH STAR','TACO ROJO','CITY HOTEL','OASIS BAKERY','RIO HARDWARE','LAUNDRY','COFFEE'];
  const colors=[0xe0ac79,0xeac899,0xbf694d,0xe2cfab,0x6baba3,0xefaa72,0xc08260,0xd6c3a7];
  const trims=[teal,red,ink,0x934452,0x137383,0x52687a];
  const signBG=['#126664','#b43827','#203245','#752f47','#076474','#383e53'];
  let serial=0;
  function storefront(x,z,width,depth,side,kind='shop',floors=1){
    at(x,z);
    const id=serial++,motel=kind==='motel',garage=kind==='garage';
    const ground=sample(x,z),accent=motel?0:garage?1:id%6;
    const facade=motel?0xf1cb98:garage?0xb5b8b2:colors[(id*5)%8],trim=trims[accent];
    const front=z+side*depth*.5,H=5.15+(floors-1)*3.35;
    const part=(a,b,c,u,v,k,col)=>box(x+a,ground+b,front+side*c,u,v,k,col);
    const label=(name,a,b,c,u,v)=>panel(name,x+a,ground+b,front+side*c,u,v,side,signBG[accent]);
    box(x,ground-1.75,z,width,H+1.75,depth,facade);
    box(x,ground+H,z,width+.52,.38,depth+.62,trim);
    box(x,ground+H+.38,z,width-.3,.25,depth-.3,cream);
    box(x-2,ground+H+.64,z+2,3.7,1.25,2.4,0x776960);
    for(let j=0;j<4;j++)box(x-2,ground+H+.73+j*.24,z+3.24,3.52,.095,.13,ink);
    shadow(x+width*.26,z+depth*.29,Math.max(width,depth)*.9,.72);
    const radius=depth/2;
    for(let t=radius;t<=width-radius+.1;t+=radius)drive.block(x-width/2+t,z,radius);
    drive.block(x+width/2-radius,z,radius);
    const n=Math.round(width/(garage?6.6:4.25));
    for(let j=0;j<n;j++){
      const w=width/n,t=(j+.5)*w-width/2;
      part(t,.04,.08,w-.32,3.52,.15,ink);
      if(garage){
        for(let k=0;k<11;k++)part(t,.21+k*.288,.19,w-.52,.255,.12,k===8?0x355264:0x888f90);
        part(t-w*.47,-.2,.4,.22,4.5,.65,red);
      }else{
        part(t,.46,.18,w-.52,2.79,.09,j%3?0x305468:0x476e76);
        part(t,.47,.24,.092,2.79,.055,0xe1cab0);
        part(t,2.6,.24,w-.42,.09,.05,cream);
        part(t,1.17,.25,w-.56,.12,.06,0xffb24f);
      }
    }
    // Windows wrap the corners. Stone plinths and service doors face the alleys.
    for(const s of [-1,1]){
      const ax=x+s*width/2;
      box(ax,ground-.84,z,.22,1.2,depth,trim);
      box(ax,ground+3.6,z,.26,.24,depth,trim);
      for(let j=-1;j<=1;j++){
        box(ax,ground+.56,z+j*4,.16,2.65,3.6,0x274253);
        box(ax,ground+2.73,z+j*4,.22,.12,3.6,cream);
        box(ax,ground+.34,z+j*4,.38,.2,3.8,cream);
      }
    }
    if(!garage){
      if(id%4===2){
        for(const k of [-1,1])part(k*width*.41,-.4,.2,.77,H+.79,.62,cream);
        part(0,H+.4,.29,width*.44,1.57,.64,trim);
        part(0,H+1.97,.29,width*.28,.4,.64,cream);
      }
      part(-2,.01,.31,1.97,2.8,.12,0x132332);
      part(-2,1.2,.39,.13,1.1,.05,cream);
      part(0,3.37,.78,width+.4,.27,1.84,trim);
      part(0,3.26,1.69,width+.4,.13,.07,cream);
      if(id%3===0&&!motel){
        for(let j=0;j<18;j++)part((j-8.5)*width/18,2.94,1.74,width/18,.44,.095,j%2?cream:trim);
      }
      for(const u of [-1,1])part(u*(width*.5-.4),-.6,1.53,.16,4.1,.16,trim);
    }
    label(motel?'CACTUS COURT':garage?'JUNCTION AUTO':stores[id%stores.length],0,4.36,.16,Math.min(width-.8,12.4),1.42);
    for(let f=1;f<floors;f++){
      const y=5.5+(f-1)*3.35;
      for(let j=0;j<n;j++){
        const t=(j+.5)*width/n-width/2;
        part(t,y,.08,width/n-.66,2.25,.16,(j+f)%4?0x29455a:0xc6915d);
        part(t,y-.18,.16,width/n-.44,.19,.4,cream);
        if(motel)part(t+1.31,y-.28,.13,.97,2.64,.18,teal);
      }
      for(const s of [-1,1]){
        box(x+s*width*.5,ground+y,z,.12,2,depth-3,0x2c4a5b);
        box(x+s*width*.5,ground+y-.35,z,.33,.29,depth-1,trim);
        for(let t=-depth*.5+4;t<depth*.5-1;t+=3)box(x+s*width*.5,ground+y,z+t,.25,2,.45,facade);
      }
      if(motel||f%3===0){
        part(0,y-.39,.9,width+.42,.28,2.02,cream);
        for(let k=0;k<3;k++)part(0,y-.1+k*.41,1.84,width,.069,.067,trim);
        for(let k=0;k<=n;k++)part(width*k/n-width/2,y-.21,1.84,.09,1.05,.09,trim);
      }
    }
  }
  for(const [street,side,centres] of [
    [952,-1,[-176,-88,0,88]],[952,1,[-264,-176,-88,0,88]],
    [866,1,[-88,0,88]],[866,-1,[-88,0,88]],
    [1038,-1,[-264,-176,-88,0,88]],[1038,1,[-264,-176,-88,0,88]],
    [1114,-1,[-176,-88]]
  ]){
    for(const cx of centres){
      const special=street===952&&cx===-176;
      const count=special?1:3,width=special?52:20.2,depth=special?17:15;
      const z=street+side*(special?31:21);
      for(let j=0;j<count;j++){
        const x=cx+22*(j-(count-1)/2);
        if(!special&&(!clear(x,z,10)||!clear(x-8,z,6)||!clear(x+8,z,6)))continue;
        const high=street===952&&cx>=-88||street===866&&side===1;
        const floors=special?(side>0?2:1):high?2+Math.floor(rand()*6):1+Math.floor(rand()*3);
        storefront(x,z,width,depth,-side,special?(side>0?'motel':'garage'):'shop',floors);
      }
      for(const u of [-31,31]){
        const x=cx+u,z=street+side*10.5;
        if(!clear(x,z,.5))continue;
        palm(x,z,7+rand()*5);
        lamp(x+3,street+side*8.4,-side);
        at(x,z);box(x,sample(x,z)-.14,z,2.28,.45,1.91,0xb77b5d);
      }
      if(clear(cx,street+side*10.5,1)){
        const height=9+rand()*6;
        if(!special)palm(cx,street+side*10.5,height);
        else rand(); // Keep the rest of the seeded district unchanged.
      }
      const rear=street+side*35;
      for(const a of [-25,-18,-5,7,24]){
        const x=cx+a;
        if(special||rand()<.39||!clear(x,rear,3.1))continue;
        at(x,rear);parked(x,rear,false);
      }
    }
  }
  // Motel forecourt and the open apron in front of the rolling doors.
  for(const z of [969,935])for(const x of [-198,-191,-164,-157]){
    at(x,z);parked(x,z,false);
    for(const t of [-2,2])box(x+t,sample(x+t,z)+.045,z,.1,.04,5.65,cream);
  }
  for(const [x,z,side,name,sub] of [[-200,965,1,'MOTEL','VACANCY'],[-159,939,-1,'AUTO','SERVICE']]){
    at(x,z);
    const y=sample(x,z);
    for(const dz of [-1.2,1.2])pole(x,z+dz,12,teal);
    box(x,y+7.5,z,.55,4.62,6.6,cream);
    for(const s of [-1,1]){
      panel(name,x+s*.29,y+10.47,z,6.56,2.79,s,'#a0252c','#fff6ad',1);
      panel(sub,x+s*.29,y+8.25,z,6.55,1.51,s,'#09575d','#9cfff1',1);
    }
    for(let k=0;k<6;k++)box(x,y+12.14+k*.25,z,.3,.21,5.9-k*.94,gold);
  }
  for(const x of [-220,-132,-44,44,132]){
    for(const z of [952,1038,866]){
      if(dustDistance(x,z)>1)continue;
      for(const s of [-1,1]){
        const a=x+s*8,b=z-s*8;
        if(!clear(a,b,.1))continue;
        at(a,b);pole(a,b,4.95);
        panel(z===952?'MAIN ST':z===866?'NORTH ST':'MOTOR ROW',a,sample(a,b)+4.35,b,3.2,.68,s,'#116555');
        panel('AVE '+(1+(x+220)/88),a,sample(a,b)+3.65,b,3.15,.67,s,'#116555','#ffffff',1);
      }
    }
  }
  // The main boulevard gets a gateway, stall canopies, outdoor seating,
  // litter bins, planters and a pair of shaded bus shelters.
  function parasol(x,z,col){
    at(x,z);
    const y=sample(x,z);
    pole(x,z,3.38,0xb59b6c);
    for(let j=0;j<10;j++){
      const tip=(a,r,h)=>[x+Math.cos(a)*r,y+h,z+Math.sin(a)*r];
      const a=j*zn/10,b=(j+1)*zn/10;
      face(tip(a,.07,3.53),tip(b,.07,3.53),tip(b,1.77,2.81),tip(a,1.77,2.81),j%2?cream:col);
      face(tip(a,1.77,2.81),tip(b,1.77,2.81),tip(b,1.77,2.62),tip(a,1.77,2.62),j%2?cream:col);
    }
    beam([x,y+.76,z],[x,y+.87,z],.76,cream,9);
    for(const s of [-1,1]){
      box(x+s*1.12,y-.08,z,.45,.68,.58,col);
      box(x+s*1.35,y+.38,z,.07,.77,.58,col);
    }
    shadow(x,z,3,.55);
  }
  for(const x of [-99,-93,13,19,77,83]){
    parasol(x,x<0?941.4:962.6,x<0?gold:0xde5942);
  }
  for(const x of [-195,-104,-70,-23,21,63,106]){
    for(const side of [-1,1]){
      const z=952+side*8.4,y=sample(x,z);
      at(x,z);
      beam([x,y-.03,z],[x,y+1,z],.37,ink,8);
      beam([x,y+.88,z],[x,y+.97,z],.39,teal,8);
      box(x+2,y-.15,z,2.2,.65,.88,0xaf7860);
      for(let n=0;n<5;n++)beam([x+1.17+n*.42,y+.44,z],[x+1.17+n*.42,y+.9+rand()*.44,z],.4,0x507139,6,.6);
    }
  }
  for(const [x,z,s] of [[-71,877,-1],[70,1027,1]]){
    at(x,z);
    const y=sample(x,z);
    box(x,y+3.23,z,8,.31,2.8,teal);
    for(const t of [-1,1])box(x+t*3.52,y-.38,z,.19,3.67,.19,ink);
    box(x,y+.38,z,5.7,.21,.84,0xc27d4b);
    for(const t of [-2,2])box(x+t,y-.23,z,.26,.67,.68,ink);
    panel('CITY BUS',x,y+3.41,z+s*1.43,4.1,.81,s);
  }
  for(const x of [-211,120]){
    const y=sample(x,952);
    at(x,952);
    for(const z of [944.3,959.7]){
      pole(x,z,9.22,0x275356);
      box(x,y-.38,z,.55,1.18,.55,0xd7b083);
    }
    for(const dy of [7.1,9.18])box(x,y+dy,952,.42,.24,15.8,teal);
    box(x,y+7.26,952,.3,1.87,13,ink);
    for(const side of [-1,1])panel('DUST  JUNCTION',x+.26*side,y+8.23,952,12.9,1.98,side,'#195556','#ffefbc',1);
    for(let i=-6;i<=6;i++)box(x,y+9.43,952+i,.26,.21,.23,gold);
  }
  // A stepped Art Deco hotel and the red-white radio mast identify downtown
  // from the highway and the cross streets.
  for(const [x,z] of [[-66,931],[66,973],[110,887]]){
    at(x,z);
    const y=sample(x,z);
    for(let n=0;n<3;n++){
      const width=13-n*2.5,height=12-n*3,y0=y+17+12*n;
      box(x,n?y0-4:y,z,width,height+(n?4:17),width,0x50727a);
      for(let j=0;j<height;j+=3)box(x,y0+j,z,width+.38,.45,width+.38,cream);
      for(const d of [-1,1]){
        box(x+width*d*.48,y0-4,z,.64,height+4,width+.57,0xe5bb87);
        box(x,y0-4,z+width*d*.51,1.54,height+4,.69,0xecc996);
      }
    }
    for(let i=0;i<7;i++)beam([x,y+47+i*2.4,z],[x,y+49.4+i*2.4,z],.19,i%2?cream:red);
  }
  const map=new _s(signs);map.colorSpace=en;map.anisotropy=4;
  const g=new bt();
  g.setAttribute('position',new Ke(quads,3));g.setAttribute('uv',new Ke(uv,2));g.setIndex(idx);
  Xt(scene,g,new Kt({map,side:Ut}));
}

// One small, single-material mesh per traffic style. Parked cars use the
// same body sections in the static scenery batches.
function dustVehicle({face,beam,box},x,y,z,paint,style){
  const glass=0x233440,rubber=0x16161b,chrome=0xcac9c6;
  const rear=style===0?1.77:style===1?1.25:.95,H=style===0?1.58:style===1?1.42:1.32;
  const pt=(a,b,c)=>[x+a,y+b,z+c];
  function shell(a,b,c,d,col){
    face(pt(...a),pt(...b),pt(...c),pt(...d),col);
  }
  box(x,y+.19,z,1.78,.39,4.13,paint);
  box(x,y+.15,z,1.85,.11,4.2,rubber);
  const sections=[[-2.14,.79,.51],[-1.94,.91,.71],[-.99,.95,.79],[1.38,.94,.85],[2.13,.84,.78]];
  for(let i=1;i<sections.length;i++){
    const [a,b,c]=sections[i-1],[d,e,f]=sections[i];
    shell([-b,c,a],[b,c,a],[e,f,d],[-e,f,d],paint);
    for(const s of [-1,1])shell([s*b,c,a],[s*e,f,d],[s*e,.28,d],[s*b,.28,a],paint);
  }
  shell([-.85,.76,-1.12],[.85,.76,-1.12],[.69,H,-.42],[-.69,H,-.42],glass);
  shell([-.88,.82,1.83],[.88,.82,1.83],[.69,H,rear],[-.69,H,rear],glass);
  shell([-.71,H,-.43],[.71,H,-.43],[.71,H,rear],[-.71,H,rear],paint);
  for(const s of [-1,1]){
    shell([s*.85,.76,-1.12],[s*.69,H,-.42],[s*.69,H,rear],[s*.88,.82,1.83],glass);
    for(const [a,b] of [[-1.11,-.42],[.5,.5],[1.8,rear]])beam(pt(.86*s,.76,a),pt(.69*s,H,b),.057,paint,4);
    box(x+s*.97,y+.85,z-.82,.18,.13,.25,paint);
    box(x+s*.61,y+.48,z-2.12,.46,.164,.062,0xffefcc);
    box(x+s*.6,y+.585,z+2.148,.53,.174,.055,0xe72716);
    box(x+s*.93,y+.695,z+.32,.04,.047,.19,chrome);
    for(const n of [-1,1]){
      const point=r=>pt(s*r,.34,n*1.38);
      beam(point(.73),point(.99),.35,rubber,12);
      beam(point(.99),point(1),.226,chrome,10);
      beam(point(1),point(1.01),.124,0x434447,8);
    }
  }
  box(x,y+.18,z+2.1,1.68,.57,.08,paint);
  box(x,y+.34,z+2.154,.43,.14,.04,0xffdda1);
  box(x,y+.28,z-2.142,.79,.23,.05,rubber);
  box(x,y+.27,z+2.14,1.67,.06,.04,chrome);
}
function dustMoving(scene,drive,templates,mat){
  const cars=drive.traffic.cars;
  const models=templates.map(b=>{
    const g=new bt();
    g.setAttribute('position',new Ke(b.p,3));g.setAttribute('color',new Ke(b.c,3));
    g.setIndex(b.indices);g.computeVertexNormals();return g;
  });
  const fleet=cars.map(c=>{
    const car=Xt(scene,models[c.paint%models.length],mat);
    car.castShadow=true;lh(car,2.65,5.08,.84);return car;
  });
  const {sample}=drive.world;
  const cards=(drive.world.cards||dustCards).map(([x,z])=>{
    const token=Xt(scene,new Ct(1.72,1.22,.14),un(0xffbd28,1.5),x,sample(x,z)+1.78,z);
    Xt(token,new Ct(1.42,.91,.16),new Kt({color:0x146c74}));
    for(let i=-1;i<=1;i++)Xt(token,new Ct(.77,.43,.18),new Kt({color:0xffeeb5}),0,i*.21,0).scale.x=i===0?1.12:.66;
    return token;
  });
  const gate=new vs();
  scene.add(gate);
  for(const s of [-1,1]){
    Xt(gate,new Ct(.32,5.1,.32),un(0xc6ff27,2),s*6.5,2.55,0);
    for(let i=0;i<4;i++)Xt(gate,new Ct(.38,.33,.38),new Kt({color:0x151628}),s*6.5,.55+i*.75,0);
  }
  Xt(gate,new Ct(13.32,.41,.39),un(0xc6ff27,2),0,5.16,0);
  return (x,z)=>{
    cars.forEach((c,i)=>{
      const mesh=fleet[i];
      mesh.visible=(c.x-x)**2+(c.z-z)**2<250**2;
      if(!mesh.visible)return;
      const r=Math.cos(c.h),t=Math.sin(c.h),y=sample(c.x,c.z);
      const slope=(dx,dz)=>Math.atan((sample(c.x+dx,c.z+dz)-sample(c.x-dx,c.z-dz))/2);
      mesh.position.set(c.x,y+.014,c.z);
      mesh.rotation.set(slope(t,-r),-c.h,slope(r,t),'YXZ');
    });
    const s=drive.state;
    cards.forEach((m,i)=>{
      m.visible=!(Math.floor(s.cards/2**i)%2)&&(m.position.x-x)**2+(m.position.z-z)**2<115**2;
      if(m.visible)m.rotation.y=s.clock*1.65;
    });
    gate.visible=!!s.trial;
    if(s.trial){
      const w=drive.world,trial=w.trial||dustTrial;
      const i=s.trial.gate,[a,b]=trial[i],[u,v]=w.bends?.[i]||(i?trial[i-1]:w.start?[w.start.x,w.start.z]:[-250,952]);
      gate.position.set(a,sample(a,b)+(w.deck?.(a,b)||0)-.2,b);
      gate.rotation.y=-Math.atan2(a-u,v-b);
    }
  };
}
