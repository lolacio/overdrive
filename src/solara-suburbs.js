// A single map in ground coordinates keeps the mowing boundaries and sand
// traps flush with the rolling hills at every terrain LOD. Red = fairway,
// green = putting surface, blue = sand. Reuse the curves on the atlas.
function parkLinks(c,world,atlas){
  c.save();
  const oval=(x,z,a,b,r,col)=>{
    c.beginPath();c.ellipse(x,z,a,b,r,0,zn);c.fillStyle=col;c.fill();
  };
  c.lineCap='round';
  world.links.forEach(([x,z,u,v,a,b],i)=>{
    const yaw=Math.atan2(b-v,a-u);
    c.beginPath();c.moveTo(x,z);c.quadraticCurveTo(u,v,a,b);
    c.strokeStyle=atlas?'#548e62':'#f00';c.lineWidth=i>=6&&i<9?34:43;c.stroke();
    oval(a,b,25,19,yaw,atlas?'#9fbc67':'#0f0');
    oval(x,z,9,6,yaw,atlas?'#83ac6a':'#0f0');
    for(const s of [-1,1]){
      const p=a-s*21*Math.sin(yaw)-s*14*Math.cos(yaw),q=b+s*21*Math.cos(yaw)-s*14*Math.sin(yaw);
      const sand=atlas?'#d3c294':'#00f';
      oval(p,q,11,6,yaw+s*.62,sand);
      oval(p+7*Math.cos(yaw),q+7*Math.sin(yaw),6,4,yaw,sand);
    }
  });
  c.restore();
}
function parkTurf(world){
  const canvas=document.createElement('canvas');canvas.width=1536;canvas.height=1024;
  const c=canvas.getContext('2d');
  c.fillStyle='black';c.fillRect(0,0,1536,1024);
  c.translate(5550,-1200);parkLinks(c,world,false);
  const map=new _s(canvas);map.anisotropy=4;return map;
}

// Mediterranean construction kit. The spring line is the upper end of
// each column. The spandrel fills the gap from the arch to the cornice.
function parkMasonry({box,beam,face},l){
  const {ivory,brass,light}=bayFinish;
  function arch(x,y,z,r,t,col,depth=.7){
    const n=l===2?16:l?10:6;
    for(let k=0;k<n;k++){
      const a=k*tt/n,b=(k+1)*tt/n;
      const p=(angle,d,f=0)=>[x+d*Math.cos(angle),y+d*Math.sin(angle),z+f];
      face(p(a,r),p(a,r+t),p(b,r+t),p(b,r),col,k%2?.95:1);
      face(p(a,r),p(b,r),p(b,r,-depth),p(a,r,-depth),col,.72);
      const cap=h=>[x+(r+t)*Math.cos(h),y+r+t,z-.04];
      face(p(a,r+t,-.04),cap(a),cap(b),p(b,r+t,-.04),col,.92);
      if(l===2)beam(p(a,r+.08,.04),p(b,r+.08,.04),.04,light,4);
    }
    if(l)box(x,y+r-.12,z,.52,t+.25,.26,brass);
  }
  function column(x,z,h,w=.78){
    box(x,-.68,z,w+.38,1.24,w+.38,ivory);
    box(x,.52,z,w,h-.52,w,ivory);
    box(x,h-.32,z,w+.39,.35,w+.36,ivory);
    if(l){
      for(const y of [.56,h-.47])box(x,y,z,w+.13,.1,w+.13,brass);
      if(l===2)box(x,1.7,z+.5*w,.14,1.12,.13,light);
    }
  }
  function roof(x,y,z,w,d,h,col){
    const u=w*.5,v=d*.5,r=Math.max(.15,u-v*.8),a=[x-u,y,z-v],b=[x+u,y,z-v],
      c=[x+u,y,z+v],e=[x-u,y,z+v],f=[x-r,y+h,z],g=[x+r,y+h,z];
    face(e,c,g,f,col);face(b,a,f,g,col);face(c,b,g,g,col);face(a,e,f,f,col);
    box(x,y-.36,z,w,.37,d,ivory);
    if(l){
      for(const [u,v] of [[a,f],[b,g],[c,g],[e,f],[f,g]])beam(u,v,.16,col,6);
      box(x,y-.48,z,w-.42,.12,d-.42,brass);
    }
  }
  return {arch,column,roof};
}
function parkArcade(kit,i,l){
  const {box,label,face,panel}=kit,{arch,column,roof}=parkMasonry(kit,l);
  const {black,brass,stone,ivory,wood,light}=bayFinish;
  const wall=skin('plaster',[0xffdaa1,0xf4ece0,0xe59f79,0xf7dfbb,0xf7be9b,0xfff6e3][i]);
  const tile=skin('tiles',i%2?0xae5035:0xcf7446),accent=[0x145149,0x89343a,0x214d69,0x374642,0x894231,0x293437][i];
  const top=11.7+4.25*(i%3),floor=skin('glass',0x496070);
  box(0,-3,0,39.9,3.24,25,ivory);
  box(0,.24,-2.2,39.8,top-.24,20,wall);
  box(0,6.75,9.7,39.85,top-6.75,5.1,wall);
  box(0,6.66,10.14,40,.47,5.1,ivory);
  roof(0,top+.46,0,41,26,3,tile);
  for(let j=-2;j<=2;j++){
    const x=j*7.8;
    panel(x,.28,7.85,7.25,5.8,skin('shop',0x507983));
    if(l)label(24+(i+(j===0?0:3))%8,x,4.2,8,6.8,1.83);
    if(!l){
      // Retain the recessed glazing, bright piers and window pattern
      // without tessellating hundreds of distant arch intrados.
      panel(x,7.66,12.31,3.56,top-8,skin('glass',0x536174));
      continue;
    }
    arch(x,3.3,12.15,3.04,.86,ivory);
    for(let y=7.7;y<top-2;y+=4.25){
      panel(x,y,12.3,3.55,3.24,floor);
      box(x,y-.17,12.76,4.55,.23,1.39,ivory);
      box(x,y+.93,13.39,4.35,.08,.08,brass);
      for(const s of [-1,1])box(x+s*2.19,y,12.36,.74,3.12,.24,skin('boards',accent));
      if(l===2){
        for(let k=-5;k<=5;k++)box(x+k*.43,y,13.36,.042,.96,.042,black);
        box(x,y,12.38,.09,3.22,.1,ivory);
        box(x,y+.61,13.45,1.9,.39,.36,wood);
        for(let k=-1;k<=1;k++)foliageBall(face,x+.62*k,y+1,13.52,.44,.33,.43,k?0x447239:0xe84b73,5,3);
      }
    }
    const stripes=l===2?11:1;
    for(let k=0;k<stripes;k++){
      const a=x-3+6*k/stripes,b=a+6/stripes,c=skin('fabric',k%2?0xffefda:accent);
      face([a,3.85,10.6],[b,3.85,10.6],[b,4.23,7.9],[a,4.23,7.9],c);
      face([a,3.54,10.6],[b,3.54,10.6],[b,3.85,10.6],[a,3.85,10.6],c);
    }
    box(x,6.62,10,5.6,.08,.17,light);
  }
  for(let j=0;j<=5;j++){
    const x=-19.5+7.8*j;
    if(l)column(x,11.7,3.33);
    else box(x,0,11.7,1,6.8,.8,ivory);
  }
  if(l)for(const s of [-1,1])for(let z=-8;z<=6;z+=6){
    box(s*19.91,1,z,.13,top-2,3.6,floor);
    for(let y=5;y<top-1;y+=4.25)box(s*20,y,z,.4,.29,4.3,ivory);
  }
}
// A ribbed copper dome and two campaniles make the museum readable
// across the low roofs. The same arched wings form the clubhouse.
function parkMuseum(kit,i,l){
  const {box,beam,face,label}=kit,{column,arch,roof}=parkMasonry(kit,l);
  const {ivory,light,brass,glass,black,stone}=bayFinish;
  const tile=skin('tiles',0xb35432),patina=bayFinish.metal(0x559991);
  const h=i?11:19;
  box(0,-4,0,80,4.52,40,stone(0xccb899));
  box(0,.51,-3,78,h,30,ivory);
  for(const s of [-1,1]){
    const x=s*30;
    roof(x,h+1,0,25,37,4,tile);
    box(x,.6,13,17,h-1,4,glass(0x387483));
    if(!i){
      box(x,h,0,12,15,12,ivory);
      for(const y of [h+1,h+12,h+15])box(x,y,0,13.6,.63,13.6,brass);
      for(const d of [-1,1]){
        box(x,h+5,d*6,5.5,6,.12,black);
        box(x+d*6,h+5,0,.12,6,5.5,black);
      }
      roof(x,h+16,0,14,14,9,patina);
      beam([x,h+24,0],[x,h+30,0],.29,brass,6,.12);
      if(l)arch(x,h+8.3,6.25,2.74,.7,ivory);
    }
  }
  box(0,1,12,37,h-1,1,glass(0x507985));
  box(0,h-.8,10,41,1.5,20,ivory);
  label(i?16:19,0,h-3.5,20.1,19,3.86);
  for(let j=-2;j<=2;j++)column(j*9,17,h-.8,1.35);
  for(let j=-1.5;j<=1.5;j++)arch(j*9,h-5.3,17.8,3.64,.86,ivory);
  if(l)for(let j=0;j<5;j++)box(0,j*.11,20-j*.67,29,.14,1.25,ivory);
  if(i){roof(0,h+1,0,41,41,6,tile);return}
  box(0,h-3,0,39,4,36,ivory);
  const n=l?28:14,rings=l?9:5;
  const point=(j,k)=>[17*Math.cos(j*zn/n)*Math.cos(k*tt/2/rings),h+1+19*Math.sin(k*tt/2/rings),17*Math.sin(j*zn/n)*Math.cos(k*tt/2/rings)];
  for(let j=0;j<n;j++)for(let k=0;k<rings;k++){
    face(point(j,k),point(j,k+1),point(j+1,k+1),point(j+1,k),patina);
    if(l&&j%2===0)beam(point(j,k),point(j,k+1),.19,brass,4);
  }
  beam([0,h+19,0],[0,h+25,0],2.6,brass,12,.18);
  if(l)box(0,h+.64,0,36,.35,36,light);
}
// The span crosses the roadway on the local X axis. Both vehicle lanes
// and the chase camera fit beneath the lowest point of the vault.
function parkLoggia(kit,i,l){
  const {box,beam,label}=kit,{column,arch,roof}=parkMasonry(kit,l);
  const {brass,ivory,black,light,glass,wood}=bayFinish;
  const r=i?8.9:11.2,span=r+1.35,h=6.5+r*.29;
  for(const s of [-1,1]){
    const x=s*span;
    box(x,-2,0,2.7,h+2,10,ivory);
    for(const dir of [-1,1]){
      column(x,dir*5.1,h,1.34);
      box(x,2.57,dir*5.85,.51,2.32,.44,black);
      box(x,2.71,dir*6.06,.36,1.99,.15,light);
    }
    if(i){
      box(x+s*6,-2,0,10,7.9,8,glass(0x597a79));
      roof(x+s*6,6.1,0,11,9,2.75,skin('tiles',0xb45231));
      box(x+s*15,-2,0,11,4.56,.95,ivory);
      if(l)for(let j=0;j<22;j++)box(x+s*(1.8+j*.42),.2,4.18,.18,5.45,.29,wood);
      if(l)for(let j=0;j<16;j++)box(x+s*(11+j*.55),2.54,0,.08,.92,.12,black);
    }
  }
  for(const side of [-1,1]){
    const z=side*5.65;
    // Shallow segmental arch cut into a limestone lintel.
    const n=l?18:8;
    for(let j=0;j<n;j++){
      const a=2*j/n-1,b=2*(j+1)/n-1;
      const p=(t,d)=>[t*r,6.5+(h-6.5)*Math.sqrt(1-t*t),d];
      kit.face(p(a,z),p(b,z),[b*r,h,z],[a*r,h,z],ivory);
      kit.face(p(a,z),p(a,0),p(b,0),p(b,z),ivory,.65);
      if(l)beam(p(a,z+.05*side),p(b,z+.05*side),.105,light,5);
    }
  }
  box(0,h-.01,0,span*2+3,3.36,11.5,ivory);
  box(0,h+.16,0,span*2+3.2,.17,11.75,brass);
  label(i?17:18,0,h+.39,5.82,14,2.61);
  if(i)roof(0,h+3.65,0,span*2+4,13,3.8,skin('tiles',0xb45231));
  else{
    box(0,h+3.25,0,28,6.3,10,glass(0x638893));
    for(let k=-3;k<=3;k++){
      const z=5.47;
      arch(k*4,h+6.6,z,1.53,.47,ivory);
      box(k*4-1.95,h+3.22,z,.79,3.6,.66,ivory);
    }
    roof(0,h+9.58,0,30,12,3.71,skin('tiles',0xca613f));
  }
}
function parkFountain({face,beam},i,l){
  const {ivory,pool,brass,light,metal}=bayFinish;
  const n=l===2?48:l?32:16;
  function disk(r,y,h,c){
    const p=(j,v)=>[r*Math.cos(j*zn/n),v,r*Math.sin(j*zn/n)];
    for(let j=0;j<n;j++){
      face(p(j,y),p(j,y+h),p(j+1,y+h),p(j+1,y),c);
      face([0,y+h,0],p(j+1,y+h),p(j,y+h),[0,y+h,0],c);
    }
  }
  disk(20,-2,2.46,ivory);disk(19.47,.46,.16,skin('leaf',0x578630));
  disk(14,.58,.83,ivory);disk(13.55,1.4,.04,pool);disk(3.5,1.43,1.31,ivory);
  // Two interlocked, tapered bronze ribbons, inset underwater lights.
  for(const s of [-1,1]){
    const point=(j,r)=>{
      const a=j*zn/n;return [Math.cos(a)*r*s+Math.sin(a)*2,10+Math.sin(a)*8,Math.cos(a)*r*.64];
    };
    for(let j=0;j<n;j++){
      const radius=k=>6.19+1.18*Math.sin(k*zn/n);
      face(point(j,5),point(j,radius(j)),point(j+1,radius(j+1)),point(j+1,5),s===1?brass:metal(0x438b86));
      if(l)beam(point(j,5),point(j+1,5),.073,light,4);
    }
  }
  if(l)for(let k=0;k<16;k++){
    const p=t=>[(11-8*t)*Math.cos(k*zn/16),1.44+12*t*(1-t)+t,(11-8*t)*Math.sin(k*zn/16)];
    for(let j=0;j<8;j++)beam(p(j/8),p((j+1)/8),.074,pool,4);
    beam(p(0),[p(0)[0],1.57,p(0)[2]],.32,light,6);
  }
}
function parkSalon({box,label,beam},i,l){
  const {metal,black,light,brass,glass,ivory}=bayFinish;
  const trim=i?metal(0xbcbebe):brass,base=i?ivory:black;
  box(0,-3,0,44,3.32,26,base);
  box(0,.32,-4,43,6.6,17,glass(0x506879));
  box(0,6.87,0,44,1.18,26,base);
  box(0,6.8,0,44.1,.09,26.04,light);
  box(i?-6:6,8,-1,31,4.5,19,glass(0x374952));
  box(i?-6:6,12.5,-1,32,.44,20,trim);
  label(20+i,0,7,13.09,18,3.3);
  for(const x of [-20,-10,0,10,20]){
    beam([x,.31,12],[x+(x<0?-1:1),6.9,12],.29,trim,8);
    if(l&&x!==20){
      const u=x+5;
      box(u,.32,8.5,7,.23,6.38,black);
      box(u,.39,11.7,6.85,.06,.05,light);
      box(u,.55,8.5,6.93,.06,6.3,metal(0xa7a8a3));
      for(const s of [-1,1])box(u+s*2.7,6.72,8.5,.15,.09,6.7,light);
      box(u+3.12,.6,10.5,.68,1.1,.28,trim);
      box(u+3.12,1.33,10.66,.53,.31,.05,light);
    }
  }
  if(l===2)for(let k=0;k<13;k++)box((i?1:-1)*(11+k*.8),.32,4.68,.24,6.52,.61,trim);
}
function parkCypress({face,beam},i,l){
  const h=i?7.3:10.2;
  beam([0,-.54,0],[0,3,0],.21,bayFinish.wood,5);
  const col=i?0x477037:0x245b3b;
  if(!l){
    beam([0,.79,0],[0,h*.56,0],.89,col,6,1.3);
    beam([0,h*.56,0],[0,h,0],1.16,col,6,.03);
  }else{
    foliageBall(face,0,h*.49,0,1.28,h*.42,1.28,col,l===2?10:7,6);
    foliageBall(face,.06,h*.74,0,.82,h*.26,.82,col,7,5);
  }
}
function parkManor(kit,i,l){
  const {box,face,panel,beam}=kit;
  const {glass,stone,ivory,black,wood,brass,light,pool}=bayFinish;
  const side=i%2?1:-1,finish=stone([0xe3c9a2,0xf1efe4,0xb9aea1,0xffe4c7][i]);
  const pane=glass(i%2?0x51888c:0x526480),trim=i<2?black:brass;
  const z=i===2?3:0;
  box(0,-3.7,0,48,4.02,30,finish);
  box(0,.32,-3,43,4.57,19,pane);
  box(side*14,.32,5,14,4.82,12,finish);
  box(0,4.89,-.1,45,.56,26,ivory);
  box(-side*6,5.45,-.2,32,4.12,16.4,pane);
  box(side*10,4.99,-2+z,9,5,20,wood);
  box(-side*4,9.56,z,38,.57,21,finish);
  box(-side*4,10.12,z,38,.16,21,trim);
  box(-side*6,5.44,11.45,31,1.02,.14,skin('rail',0x517474));
  box(side*14,.38,11.08,11.8,3.65,.19,skin('boards',0x735444));
  box(-side*12,.32,11,15,.36,6,black);
  box(-side*12,.67,11,14.6,.05,5.63,pool);
  if(i>=2){
    box(side*7,10.28,-2,12,3.74,10,pane);
    box(side*7,14.02,-2,13,.45,11,ivory);
  }
  for(const s of [-1,1]){
    box(s*23.35,.3,0,1.3,2.03,29,skin('leaf',0x2f6133));
    box(s*22,.3,14,3.4,2.08,.93,ivory);
  }
  if(!l)return;
  box(.8*side,.34,6.63,4.8,4.57,.23,wood);
  box(.1*side,1.09,6.83,.11,2.68,.18,brass);
  for(let k=0;k<7;k++)box(.8*side,.32,7.59+k*1.08,4.14,.054,.95,ivory);
  box(-side*6,6.46,11.46,31,.078,.16,trim);
  box(-side*7,5.45,8.03,14,4.1,.15,skin('glass',0x426674));
  for(let j=0;j<11;j++)box(side*(-21+j*.56),5.48,9.3,.23,4.21,.75,wood);
  for(const s of [-1,1]){
    box(side*14+s*6.43,.65,11.16,.16,3.09,.2,light);
    box(s*21.76,1.82,14.49,1.98,.1,.13,light);
    box(s*21.7,.39,9.5,1.73,1.41,7.1,skin('leaf',0x477b38));
  }
  if(l<2)return;
  for(let j=0;j<12;j++)box(-side*(1+1.65*j),4.76,9.75,.26,.16,6.1,wood);
  for(let j=0;j<7;j++)box(side*14,.54+j*.51,11.19,11.72,.045,.04,trim);
  for(let j=-2;j<=2;j++){
    const x=-side*12+j*2.7;
    beam([x,.71,9.4],[x,1.24,9.4],.14,brass);
    beam([x,1.23,9.4],[x,1.23,10],.12,brass);
    beam([x,1.23,10],[x,.71,10],.074,pool);
    foliageBall(face,x,1.09,14.32,1.26,.59,.48,j%2?0x426b34:0x789839,6,4);
  }
}
function parkLodge(kit,i,l){
  parkMuseum(kit,1,l);
  const {box,beam}=kit,{brass,light,black}=bayFinish;
  for(const x of [-23,23]){
    beam([x,0,19],[x,15,19],.13,brass);
    box(x+1.53,12.4,19,3,2,.07,skin('fabric',0x195e44));
    box(x+1.53,13.29,19,2.95,.19,.09,light);
    if(l)for(const s of [-1,1])box(x+s*4,0,17,.53,4.05,.48,black);
  }
}
function parkCourt({box,beam},i,l){
  const {ivory,black,light}=bayFinish;
  box(0,-2.1,0,19,2.24,37,0x317c66);
  box(0,.14,0,11,.021,23.78,i?0xc4633b:0x2c6eab);
  box(0,.16,0,12,.91,.043,0x293537);
  box(0,1.07,0,12,.068,.08,ivory);
  for(const s of [-1,1]){
    for(const z of [6.4,11.89])box(0,.162,s*z,z<10?8.23:11,.009,.084,ivory);
    for(const x of [4.115,5.485])box(s*x,.162,0,.081,.009,23.78,ivory);
    for(let j=-4;j<=4;j++)box(s*9.22,.14,j*4.55,.091,3.4,.091,black);
    for(let j=-2;j<=2;j++)box(j*4.61,.14,s*18.2,.09,3.4,.09,black);
    for(const y of [.35,3.5]){
      box(0,y,s*18.2,18.44,.07,.07,black);
      box(s*9.22,y,0,.07,.07,36.4,black);
    }
    if(l)for(const t of [-1,1]){
      beam([s*9,.12,t*12],[s*9,8,t*12],.108,black);
      box(s*9,7.86,t*12,.61,.32,1.75,light);
    }
  }
  box(0,.163,0,.078,.008,12.8,ivory);
}
function parkPin({box,beam,face},i,l){
  const {ivory,black}=bayFinish;
  beam([0,-.13,0],[0,3.4,0],.056,ivory);
  for(let k=0;k<3;k++)box(0,.5+k*.66,0,.09,.35,.09,black);
  const wave=(k,y)=>[k*.33,y+.08*Math.sin(k*2),.17*Math.sin(k*1.4)];
  for(let k=0;k<4;k++)face(wave(k,2.64),wave(k+1,2.64),wave(k+1,3.38),wave(k,3.38),skin('fabric',i?0xffd358:0xf33438));
}

function suburbDistricts(drive,lib,plant,reserve,contact){
  const {world:w}=drive,{sin,cos,abs,floor,hypot}=Math,rand=oi(23019),put=lib.place;
  function solid(kind,i,x,z,a,width,depth,y=w.ground(x,z)){
    put(kind,i,x,y,z,a);
    drive.blockBox(x,z,a,width,depth);
    contact.add(x,z,a,width/2,depth/2,1.25,.41,y);
  }
  function tree(x,z,k,style,y=w.ground(x,z)){
    if(style<2)plant(x,z,k,style,y);
    else{
      put('cypress',style-2,x,y,z,rand()*zn);
      drive.block(x,z,.49);
    }
  }
  function landmark(kind,x,z,a,width,depth){
    reserve(x,z,abs(cos(a))*width+abs(sin(a))*depth+2,abs(sin(a))*width+abs(cos(a))*depth+2);
    solid(kind,0,x,z,a,width,depth);
  }
  for(const x of w.circles){
    const z=w.piazza,y=w.sample(x,z);
    reserve(x,z,112,112);
    put('fountain',0,x,y,z,0);drive.block(x,z,20);
    for(let j=0;j<12;j++){
      const a=j*zn/12;
      tree(x+17*cos(a),z+17*sin(a),.91,j%3?3:0,y+.6);
      put('garden',j%2,x+17*cos(a+.26),y+.54,z+17*sin(a+.26),-a-.26+tt/2);
    }
  }
  // Keep the front doors of the galleries and the courtyard garden
  // opposite them across Via Aurelia on the same north-south axis.
  landmark('museum',-2430,382,0,81,41);
  landmark('museum',-2427,-801,tt,81,41);
  // Leave an uninterrupted sight line from the shopping street to the
  // museum steps. The forecourt doubles as a cut through the block.
  for(const [x,z,dir] of [[-2430,382,1],[-2427,-801,-1]]){
    reserve(x,z+dir*55,103,75);
    for(const s of [-1,1])for(let j=0;j<5;j++){
      const u=x+s*25,v=z+dir*(30+j*12),y=w.ground(u,v);
      tree(u,v,1.04,j%2?2:0);
      put('garden',j%2,u,y-.07,v+dir*4,tt/2);
      put('street',2,u-s*3,y,v,tt/2);
      for(const side of [-1,1])tree(u+s*16,v+side*2,1,3);
    }
  }
  for(const {x,z,approach} of w.enclaves){
    const path=w.paths[approach],p=path[floor(path.length*.52)];
    reserve(p.x,p.z,69,24);
    put('loggia',1,p.x,p.y,p.z,tt);
    for(const s of [-1,1]){
      drive.blockBox(p.x+s*19.3,p.z,0,20.7,8.5);
      for(let j=0;j<5;j++)tree(p.x+s*(17+j*3.3),p.z-6,1,j%2?2:3);
    }
    // A shared green at the centre of each private drive.
    for(let j=0;j<31;j++){
      const a=j*2.4;
      tree(x+cos(a)*(42+rand()*65),z+sin(a)*(16+rand()*30),.81+rand()*.49,j%4);
    }
  }
  for(const x of [-2525,-2335]){
    put('loggia',0,x,w.sample(x,w.piazza),w.piazza,-tt/2);
    reserve(x,w.piazza,16,33);
    for(const s of [-1,1])drive.blockBox(x,w.piazza+s*12.55,0,11,2.7);
  }
  // West-facing country club. Courts sit on separate level terraces.
  landmark('lodge',-4609,1560,-tt/2,81,41);
  for(const [x,z,i] of [[-4589,1485,0],[-4565,1485,0],[-4589,1640,1],[-4565,1640,1]]){
    reserve(x,z,21,39);solid('court',i,x,z,0,18.6,36.5);
    for(const s of [-1,1])tree(x+s*9.2,z-21,1,2);
  }
  // Keep the course visible from the road rather than filling the last
  // strip of grass in front of the greens with a row of houses.
  reserve(-4648,1581,232,282);reserve(-4707,1984,109,296);
  // The clubhouse has an open arrival court. Frame the drive with pairs
  // of palms and low flowering planters between each view onto the greens.
  const clubRoad=w.roads.find(r=>r.name==='Country Club Drive');
  for(const z of [1469,1519,1612,1696,1858,1932,2016,2110]){
    const p=w.nearest(-4650,z,clubRoad.id);
    for(const side of [-1,1]){
      if(side<0&&z>1700)continue;
      const yaw=-p.h-side*tt/2,x=p.x+side*10.2*cos(p.h),v=p.z+side*10.2*sin(p.h);
      tree(x,v,1.06,side<0?1:0,p.y+.115);
      for(const j of [-1,1]){
        const u=x+j*4*sin(p.h),b=v-j*4*cos(p.h);
        put('garden',j>0?1:0,u,w.sample(u,b),b,yaw);
      }
      put('street',0,x+8*sin(p.h),p.y+.115,v-8*cos(p.h),yaw);
    }
  }
  for(const [i,[x,z,u,v,a,b]] of w.links.entries()){
    put('pin',i%2,a,w.ground(a,b),b,rand()*zn);
    for(const s of [-1,1])put('street',4,x,w.ground(x,z+3*s),z+3*s,0);
    for(let k=0;k<=12;k++){
      const t=k/12,m=1-t;
      reserve(x*m*m+2*u*t*m+a*t*t,z*m*m+2*v*t*m+b*t*t,81,68);
    }
  }
  // Both gallery and car showroom interiors face the pavement. The
  // display plinths use the game's generated coupe and sports meshes.
  function showroom(x,z,a,i){
    const y=w.ground(x,z);
    reserve(x,z,46,28);
    solid('salon',i,x,z,a,44,26,y);
    for(let j=0;j<4;j++){
      const u=10*j-15,v=8.5;
      drive.parked.push({x:x+u*cos(a)+v*sin(a),z:z-u*sin(a)+v*cos(a),y:y+.61,
        h:tt-a+.62,paint:[4,1,10,6][j],display:(i+j)%2});
    }
  }
  showroom(-2577,461,0,0);showroom(-2286,519,tt,1);
  showroom(-2137,-361,0,1);showroom(-2740,782,tt,0);
  // Fill principal streets first. Project each parcel onto world axes
  // for broad-phase occupancy, then check the grade across the footprint.
  const roads=w.roads.filter(r=>r.path.some(p=>p.street==='west'));
  roads.sort((a,b)=>priority(a)-priority(b));
  function priority(r){return r.id===w.arcade?0:r.name==='Laurel Mews'?1:r.name==='Gallery Walk'?2:3}
  const lots={cortile:[41,27,6],manor:[48,30,4],villa:[36,23,4],shop:[29,20,8]};
  function lot(p,width,s,kind,seed){
    const [sx,sz,n]=lots[kind],a=-p.h-s*tt/2,c=cos(a),t=sin(a);
    const r=width+8.32+sz/2,x=p.x-r*t,z=p.z-r*c;
    const w0=abs(c)*sx+abs(t)*sz,d0=abs(c)*sz+abs(t)*sx;
    let high=p.y;
    for(const u of [-.5,0,.5])for(const v of [-.5,0,.5]){
      const X=x+c*u*sx+t*v*sz,Z=z-t*u*sx+c*v*sz,Y=w.ground(X,Z);
      if(w.locate(X,Z,null,6)||Y<p.y-2.65||Y>p.y+1.95||Y<1.1)return;
      high=Math.max(high,Y);
    }
    if(!reserve(x,z,w0+.65,d0+.65,true))return;
    solid(kind,seed%n,x,z,a,sx,sz,Math.max(p.y-.07,high-.29));
    return true;
  }
  const urban=r=>['Arts Quarter','Gallery Walk','Via Aurelia','Via Roma','Museum Steps','Cortile','Atelier Row','Opera Lane'].includes(r.name);
  for(const road of roads){
    const {width,path,id,name}=road,arts=urban(road);
    if(name==='Piazza delle Palme'||name==='Cypress Gate')continue;
    for(const side of [-1,1]){
      let next=22,seed=id*11+(side>0?5:0);
      for(const p of path){
        if(p.s<next||p.street!=='west'||!p.walk)continue;
        const kind=arts?id!==w.arcade&&seed%5===3?'shop':'cortile':seed%3===1?'villa':'manor';
        const ok=lot(p,width,side,kind,seed);
        next=p.s+(ok?lots[kind][0]+(arts?1:8+rand()*8):8);
        if(ok)seed++;
      }
    }
  }
  // Retain long views across the course. Avenues alternate royal palms
  // with tall Italian cypress, flower beds and lit bronze standards.
  for(const road of roads){
    const {width,path,name}=road,arts=urban(road);
    if(name==='Piazza delle Palme'||name==='Cypress Gate')continue;
    for(const side of [-1,1]){
      let next=7,j=side===1?1:0;
      for(const p of path){
        if(p.s<next||!p.walk||p.street!=='west')continue;
        if(road.id===w.arcade&&abs(p.x+2430)<18)continue;
        const yaw=-p.h-side*tt/2;
        function point(r,along=0){
          const x=p.x+side*(width+r)*cos(p.h)+along*sin(p.h);
          const z=p.z+side*(width+r)*sin(p.h)-along*cos(p.h);
          if(w.locate(x,z,null,7,road.id)||!reserve(x,z,2.9,2.9,true))return;
          return [x,z];
        }
        const y=p.y+.115,pt=point(1.57);
        if(!pt)continue;
        const [x,z]=pt;
        tree(x,z,.76+.37*rand(),arts?j%4:j%3?2+j%2:j%2,y);
        const prop=point(1.68,6);
        if(prop){
          const [u,v]=prop,b=w.locate(u,v,p.y,6)?.y??p.y;
          if(j%3===0){
            put('street',0,u,b+.115,v,yaw);drive.block(u,v,.27);
          }else if(arts||j%4===1)put('garden',j%2,u,b+.115,v,yaw);
        }
        if(j%6===3){
          const spot=point(5.62);
          if(spot){
            const [a,b]=spot;
            drive.parked.push({x:a,z:b,y,h:p.h+(side<0?tt:0),paint:floor(rand()*12)});
            drive.blockBox(a,b,-p.h,1.94,4.45);
          }
        }
        j++;next=p.s+(arts?15:17);
      }
    }
  }
  // Groves and courtyard planting beyond the first row of façades.
  for(let k=0;k<3500;k++){
    const x=-5540+rand()*3900,z=-1020+rand()*3430;
    if(x< -3200&&z<35||x> -3200&&z>1050||w.locate(x,z,null,12)||w.ground(x,z)<2)continue;
    if(!reserve(x,z,11,11,true))continue;
    tree(x,z,.83+rand()*.68,k%4);
  }
}
