// Solara's civic and entertainment districts. Local +Z faces the street.
function cityHotel({box,panel,beam,label},i,l){
  const {glass,black,brass,ivory,stone}=bayFinish;
  const wall=stone([0xf2e2ca,0x79b5b2,0xe4b6ae,0x49465e,0xe6e1c9][i]);
  const lamp=skin('lamp',[0xffc666,0x52ffe6,0xff8582,0xff4892,0x82dfff][i]);
  const glassWall=glass([0x558690,0x367d80,0x637894,0x494477,0x47728a][i]);
  const floors=[9,5,7,13,11][i],h=7+4.4*floors;
  box(0,-3,0,36,3.29,29,wall);
  box(0,.29,-1,35,6.71,25,glassWall);
  box(0,7,0,36,1.2,29,wall);
  box(0,8.2,-1,33,h-8.2,23,glassWall);
  for(const side of [-1,1]){
    box(side*15.6,.29,12.4,4.2,6.8,3.9,wall);
    box(side*13.3,7,11,1.2,h-3,5,wall);
    box(side*13.3,7,13.54,.24,h-3,.11,lamp);
  }
  box(0,h,0,35,1.2,26,wall);
  box(0,h+1,0,20,2.3,14,black);
  box(0,6,11.2,9.6,h+1,4.8,wall);
  for(let k=-1;k<2;k++){
    const top=h+10-Math.abs(k)*1.8;
    box(k*1.84,7,13.85,1.74,top-7,.82,ivory);
    box(k*1.84,7,14.28,.13,top-7,.13,lamp);
  }
  if(!l)return;
  for(let k=1;k<floors;k++){
    const y=7+k*4.4;
    for(const side of [-1,1]){
      box(side*10.64,y,11.96,12.2,.44,3.42,wall);
      box(side*10.64,y+.44,13.53,12.1,.98,.1,skin('rail',0x83b0ae));
      if(l===2)box(side*10.64,y+1.42,13.53,12.1,.06,.13,brass);
    }
    if(k%2===0)box(0,y,0,34,.34,22.9,ivory);
  }
  for(const side of [-1,1]){
    panel(side*9.3,.48,11.55,7.64,5.2,skin('shop',0xfff0de));
    panel(side*2.61,.34,11.56,4.99,5.41,skin('glass',0x4e7276));
    beam([side*5.1,.3,16.32],[side*5.1,5.89,16.32],.29,brass,10);
    box(side*15.6,1.36,14.41,.36,4.5,.18,lamp);
  }
  box(0,5.82,14.03,25,.58,6.9,black);
  box(0,6.4,14.03,25.1,.15,7,lamp);
  box(0,6.55,14.08,14,3.82,1,brass);
  label([13,9,5,6,12][i],0,6.68,14.63,13.68,3.5);
  if(l===2)for(let k=-12;k<=12;k++)box(k,5.73,14.17,.34,.11,5.93,k%3?brass:lamp);
}

function cityBlade({box,label},i,l){
  const {black,brass}=bayFinish;
  box(0,-.2,0,.46,4.35,.72,black);
  box(0,.4,0,.61,3,.95,brass);
  box(0,.48,0,.64,2.84,.98,black);
  box(0,3.5,0,.61,.25,.94,skin('lamp',i?0xff55cb:0xffda85));
  if(l)label(i?11:10,0,1.49,.51,.59,.59);
}

// The twin towers span a real street. Reflections turn across the angled
// buttresses. The arch opening stays clear of the tallest chase camera.
function cityPortal({box,beam,face,label},i,l){
  const {glass,brass,black,ivory,metal}=bayFinish;
  const neon=i===1,h=neon?66:289;
  const facade=glass(neon?0x524d80:0x477589),trim=neon?metal(0x593774):brass;
  const light=skin('lamp',neon?0xff42ae:0xffd492),blue=skin('lamp',neon?0x25faff:0xffedc2);
  for(const side of [-1,1]){
    const x=side*34;
    box(x,-4,0,35,12,46,neon?black:ivory);
    box(x,.4,1.4,30,6.87,44,facade);
    for(let tier=0;tier<3;tier++){
      const height=(h-8)/3,w=34-tier*4,d=44-tier*5,y=8+tier*height;
      box(x,y,0,w,height,d,facade);
      box(x,y+height-.89,0,w+.81,.84,d+.87,trim);
      box(x,y+height-.05,0,w+1,.4,d+1,blue);
      for(const a of [-1,1]){
        box(x+a*(w/2-.5),y,0,1.31,height,d+1.3,trim);
        box(x+a*(w/2-.5),y,d/2+.75,.27,height,.22,light);
        if(l)for(let k=1;k<5;k++)box(x+a*w*k/10,y,d/2+.29,.17,height,.64,trim);
      }
      if(l&&neon)for(let k=1;k<5;k++)box(x,y+k*height/5,0,w+.5,.21,d+.69,k%2?light:blue);
    }
    box(x,h,0,18,6,25,black);
    for(let k=-2;k<=2;k++){
      const rise=(neon?12:42)-Math.abs(k)*(neon?3:9);
      box(x+k*3,h,0,2.72,rise,16,trim);
      box(x+k*3,h,8.27,.53,rise,.66,blue);
    }
    if(l){
      for(let k=-3;k<=3;k++)box(x+k*4.56,.36,23.54,.46,7,.56,brass);
      box(x,6.61,24,30,.59,4.38,black);
      box(x,7.2,24,30,.17,4.42,light);
      label(neon?6:8,x,7.77,22.27,16,4.34);
    }
  }
  // A recessed glazed skywalk and a ribbed arch with an inset soffit.
  for(const y of neon?[26]:[34,181,261]){
    box(0,y,0,59,8.8,13,facade);
    for(const k of [0,8.35]){
      box(0,y+k,0,60,.51,14,trim);
      box(0,y+k,7,.1+60,.22,.26,blue);
    }
    if(l)for(let k=-4;k<4;k++)beam([k*6,y,6.8],[k*6+6,y+8.5,6.8],.24,trim,4);
  }
  const steps=l?28:12;
  for(let k=0;k<steps;k++){
    const pt=(j,r,z)=>[Math.cos(tt*j/steps)*r,7.75+Math.sin(tt*j/steps)*r,z];
    face(pt(k,16.4,-12),pt(k+1,16.4,-12),pt(k+1,16.4,12),pt(k,16.4,12),black);
    for(const side of [-1,1]){
      const z=12*side;
      face(pt(k,16.4,z),pt(k,19.5,z),pt(k+1,19.5,z),pt(k+1,16.4,z),trim);
      for(const r of [16.6,19.3])beam(pt(k,r,z),pt(k+1,r,z),.19,r>18?blue:light,4);
    }
    if(l)beam(pt(k,16.36,-12),pt(k,16.36,12),.116,k%3?trim:light,4);
  }
  box(0,21.83,12.16,21.3,5.96,1.11,black);
  for(const side of [-1,1])box(0,side>0?27.79:21.65,12.18,21.54,.21,1.23,light);
  label(neon?11:10,0,22.03,12.76,20.9,5.58,neon?0x80fffa:0xffdc91);
  if(neon){
    // A striped sunset marquee with a genuine circular silhouette.
    for(let j=0;j<30;j++){
      const r=(j+.5)/15-1;
      box(0,29+j*.78,8.6,23.4*Math.sqrt(1-r*r),.45+j*.011,1.4,
        skin('lamp',[0xff269a,0xff4573,0xff7145,0xffaa38,0xffdd52][Math.floor(j/6)]));
    }
  }else{
    for(const side of [-1,1]){
      beam([0,28,0],[side*24,58,0],1.05,brass,6);
      beam([side*24,182,0],[0,260,0],1.05,brass,6);
    }
  }
}

// The observation wheel reads from the expressway and has individual
// glass gondolas, paired rims, spokes and a sheltered boarding platform.
function cityWheel({box,beam,label},i,l){
  const {ivory,black,brass,glass}=bayFinish;
  const pink=skin('lamp',0xff459d),teal=skin('lamp',0x2af6fd);
  const at=(k,r,z)=>[r*Math.cos(k*zn/36),68+r*Math.sin(k*zn/36),z];
  for(const d of [-1,1]){
    for(const s of [-1,1])beam([s*32,0,d*12],[0,68,d*6],1.81,ivory,7,.61);
    for(let k=0;k<36;k++){
      beam(at(k,57,d*3),at(k+1,57,d*3),.56,d<0?pink:teal,5);
      if(l){
        beam(at(k,53,d*3),at(k+1,53,d*3),.36,ivory,5);
        beam(at(k,53,d*3),at(k+1,57,d*3),.22,brass,4);
      }
      beam([0,68,d*6],at(k,57,d*3),.13,ivory,4);
    }
  }
  for(let k=0;k<36;k++){
    const [x,y]=at(k,58,0);
    box(x,y-1.7,0,4,3.6,6,glass(0x426985));
    box(x,y-1.9,0,4.2,.48,6.2,k%2?teal:pink);
    if(l)box(x,y+1.9,0,4.2,.34,6.2,ivory);
  }
  beam([0,68,-9],[0,68,9],4.7,brass,16);
  box(0,-3,0,78,10,27,glass(0x414473));
  box(0,7,0,80,.78,28,pink);
  label(11,0,1,13.57,19,5.8);
}

// The concert hall has three offset elliptical shells and a continuous
// illuminated fascia. The same generator makes a bronze civic rotunda.
function cityHall({box,beam,face,label},i,l){
  const {glass,black,brass,ivory}=bayFinish;
  const edge=skin('lamp',i?0xff56af:0xffb858),body=glass(i?0x664576:0x397984);
  const n=l?48:20;
  for(let k=0;k<n;k++){
    function point(j,r,y){const a=j*zn/n;return [Math.sin(a)*r,y,Math.cos(a)*r*.78]}
    function band(low,high,a,b,col){
      face(point(k,a,low),point(k+1,a,low),point(k+1,b,high),point(k,b,high),col);
    }
    band(-4,10,50,50,body);
    for(let j=0;j<3;j++){
      const y=10+7*j,r=51-j*5;
      band(y,y+4,r,r+4,i?black:ivory);
      band(y+4,y+4.6,r+4,r+4,edge);
      band(y+4.6,y+7,r+4,r-5,body);
    }
    if(l)beam(point(k,50,.3),point(k,55,14),.37,brass,6);
    face(point(k,36,31),point(k+1,36,31),[0,34,0],[0,34,0],black);
  }
  box(0,6,39,33,.65,12,brass);
  box(0,6.65,43,24,6.6,1.4,black);
  label(i?6:12,0,6.93,43.77,23.5,6);
}

// The driving model and the visible ramp use the same unrounded profile.
// Local origin is the centre of the entry intersection, +X points east.
function cityGarage(kit,g,w,drive){
  const {box,beam,face}=kit;
  const {black,brass,ivory,glass,light}=bayFinish;
  const cyan=skin('lamp',0x5cfbff),gold=skin('lamp',0xffb130);
  const strip=g.airport?cyan:g.neon?skin('lamp',0xff359f):gold;
  const ground=g.profile[0][1],deck=u=>w.deck(g,g.x+u);
  const panel=(id,x,y,z,width,h)=>{
    // West-facing lettering, positive local Z follows the text.
    const a=z-width/2,b=z+width/2;
    face([x,y,a],[x,y,b],[x,y+h,b],[x,y+h,a],(20+id)*0x1000000+0xffe6a3);
  };
  for(let k=1;k<g.profile.length;k++){
    const [u,a]=g.profile[k-1],[v,b]=g.profile[k];
    const across=(l,r,h,col)=>face([u,a+h,l],[u,a+h,r],[v,b+h,r],[v,b+h,l],col);
    across(-9,9,0,skin('limestone',0x686e76));
    for(const s of [-1,1]){
      const edge=9*s;
      across(7.88*s,8.1*s,.019,gold);
      across(5.72*s,5.86*s,.022,ivory);
      face([u,ground-3,edge],[v,ground-3,edge],[v,b+.71,edge],[u,a+.71,edge],black);
      beam([u,a+.77,edge],[v,b+.77,edge],.13,strip,5);
      for(let i=u;i<v;i+=6)beam([i,deck(i),edge],[i,deck(i)+.87,edge],.09,brass);
    }
  }
  // Recessed loading bays on each level. Parked cars sit beyond the rails.
  for(const s of [-1,1]){
    for(let k=0;k<3;k++){
      const y=ground+6.4*k,start=[23,62,142][k],end=199;
      box((start+end)/2,y-.52,s*17.5,end-start,.52,17,ivory);
      box((start+end)/2,y+.08,s*25.68,end-start,.92,.65,black);
      box((start+end)/2,y+1,s*25.68,end-start,.1,.69,strip);
      if(k<2){
        for(let i=start+3;i<end;i+=9){
          box(i,y,s*24.73,.84,6.4,.82,ivory);
          box(i,y+5.56,s*16.7,.29,.19,11,light);
        }
      }
      for(let i=start+5;i<end-3;i+=4){
        box(i,y+.012,s*15,.089,.021,8,0xf1e9cf);
        if((i+k)%3===0)drive.parked.push({x:g.x+i+1.84,z:g.z+s*15,y,h:s>0?0:tt,paint:(i+k)%12});
      }
    }
    box(111,ground-3,s*25.52,176,3,.87,black);
    drive.blockBox(g.x+111,g.z+s*25.52,0,176,.94);
    for(const i of [23,199])drive.blockBox(g.x+i,g.z+s*17.5,0,1,17);
    drive.blockBox(g.x+121,g.z+s*9,0,198,.46);
    for(let k=0;k<6;k++){
      const u=28+k*31;
      box(u,ground,s*23.5,1.6,14.85,1.73,black);
      box(u,ground+14.85,s*23.5,1.63,.32,1.76,cyan);
    }
    // Open-sided upper decks pass over the lower entry and middle landing.
    for(const [start,end,k] of [[23,60,1],[65,140,2]]){
      const y=ground+6.4*k;
      box((start+end)/2,y-.58,s*17.5,end-start,.56,17,ivory);
      for(let u=start+1;u<end;u+=8)box(u,y-6.4,s*10.6,.74,6.2,.74,ivory);
    }
  }
  // Cut away each slab before the rising lane reaches it.
  for(const [start,end,k] of [[23,29,1],[40,107,2]]){
    const y=ground+k*6.4;
    box((start+end)/2,y-.51,0,end-start,.5,18,black);
    for(let u=start;u<end;u+=6)box(u,y-.62,0,.23,.11,16,light);
  }
  box(23,ground+6.4,0,1.44,4.33,20.5,black);
  panel(15,22.24,ground+6.57,0,18.6,3.87);
  box(23,ground+10.73,0,1.49,.27,20.61,gold);
  for(let u=30;u<214;u+=12){
    for(const side of [-1,1]){
      const a=[u,deck(u)+.047,side*3.7],b=[u+2,deck(u+2)+.047,0];
      face(a,b,[b[0]+.79,deck(u+2.79)+.047,0],[u+.79,deck(u+.79)+.047,side*3.7],gold);
    }
  }
  const top=deck(220);
  box(219.85,ground-3,0,.29,top-ground+2.98,18,black);
  drive.blockBox(g.x+219.9,g.z,0,.6,18,top-.67);
  // Enclosed shortcut through a separate terraced garden podium.
  const length=g.exit-g.x-60,mid=30+length/2;
  const grade=u=>w.locate(g.x+u,g.tunnelZ)?.y??ground;
  const roof=ground+10,axis=g.tunnelZ-g.z;
  box(mid,roof,axis,length,1.5,34,ivory);
  for(const side of [-1,1]){
    const edge=axis+side*9;
    box(mid,ground-4,edge+side*4,length,14,8,black);
    drive.blockBox(g.x+mid,g.z+edge+side*4,0,length,8);
    for(const k of [1,6.6])box(mid,ground+k,edge-.14*side,length,.17,.28,k===1?cyan:strip);
    box(mid,roof+1.5,axis+side*14,length,1.46,4,skin('leaf',0x388253));
    // The side facing the boulevard doubles as a retail arcade.
    const front=axis+side*17,shops=Math.floor(length/23),pitch=length/shops;
    box(mid,ground+6.2,front+side*.89,length,.58,2.24,ivory);
    box(mid,ground+6.1,front+side*1.83,length,.14,.18,strip);
    for(let k=0;k<shops;k++){
      const u=30+pitch*(k+.5);
      for(const d of [-1,1]){
        kit.panel(u+d*pitch*.22,ground+.45,front+.07*side,pitch*.4,5.48,skin('shop',0x554455));
        box(u+d*pitch*.451,ground-2,front,pitch*.06,12,.93,ivory);
        box(u+d*pitch*.448,ground+1.45,front+.51*side,.14,3.4,.16,light);
      }
      box(u,ground-.1,front,pitch*.049,6.4,.58,brass);
      kit.label(g.airport?[35,32,33,34][k%4]:(k+(g.neon?3:0))%8,u,ground+6.87,front+.17*side,12.1,2.95);
    }
    for(let u=34;u<length+30;u+=12){
      box(u,grade(u)-1,edge-side*.25,.52,10.91,.38,ivory);
      beam([u,roof-3,edge-side*.41],[u,roof-.4,edge-side*3.01],.16,cyan);
      box(u,roof-.46,axis+side*3,.39,.23,5.9,light);
    }
  }
  box(30,ground+7.25,axis,.74,3.74,21.6,black);
  panel(g.airport?52:14,29.57,ground+7.38,axis,15.47,3.51);
  for(let u=65;u<length+6;u+=54){
    const h=12+u%17;
    box(u,roof+1.5,axis,36,h,19,glass(0x537a88));
    box(u,roof+1.5+h,axis,37,.73,20,ivory);
    for(let j=4;j<h;j+=4.4)box(u,roof+j,axis,37,.24,20,brass);
  }
}

function cityDistricts(scene,drive,lib,plant,reserve){
  const w=drive.world,structures=[],rand=oi(80713);
  for(const g of w.garages){
    reserve(g.x+121,g.z,205,57);
    reserve((g.x+g.exit)/2,g.tunnelZ,g.exit-g.x-54,39);
    for(let x=g.x+41;x<g.exit-37;x+=19){
      if(Math.abs(x-(g.neon?992:-495))<30)continue;
      const z=g.tunnelZ-20;
      lib.place('garden',g.neon?1:0,x,w.ground(x,z),z,tt);
      drive.blockBox(x,z,0,5.4,1.63);
      plant(x+5,z,.84,1);
    }
    const geo=bayTemplate(kit=>cityGarage(kit,g,w,drive),0,2);
    const mesh=Xt(scene,geo,lib.mat);
    mesh.position.set(g.x,0,g.z);mesh.castShadow=mesh.receiveShadow=true;
    structures.push(mesh);
  }
  // Keep a view of both arches from the district travel points.
  for(const [i,x,z] of [[0,-495,-500],[1,992,1530]]){
    reserve(x,z,54,108);
    lib.place('portal',i,x,w.sample(x,z),z,-tt/2);
    for(const s of [-1,1])drive.blockBox(x,z+34*s,0,46,35);
  }
  reserve(1150,1395,46,137);
  lib.place('wheel',0,1150,w.ground(1150,1395),1395,-tt/2);
  drive.blockBox(1150,1395,0,28,78);
  for(const [x,z,id] of [[-480,375,0],[480,-625,0],[-635,1395,1],[635,1910,1]]){
    reserve(x,z,122,102);
    lib.place('hall',id,x,w.ground(x,z),z,0);
    for(let i=0;i<16;i++){
      const a=i*zn/16;
      drive.block(x+43*Math.cos(a),z+32*Math.sin(a),7.1);
    }
  }
  // Service courts, landscaped squares and private hotels break up the
  // interiors of wide blocks. Keep every edge clear of the perimeter lots.
  function courtyards(){
    const axes=[[-1280,-960,-640,-320,0,320,640,960,1280],[-1280,-850,-420,0,420,850,1280]];
    const rows=[[-1000,-875,-750,-500,-250,0,250,500,750,1000],[1260,1530,1810,2010,2220]];
    for(let d=0;d<2;d++)for(let i=1;i<axes[d].length;i++)for(let j=1;j<rows[d].length;j++){
      const x0=axes[d][i-1],x1=axes[d][i],z0=rows[d][j-1],z1=rows[d][j];
      if(z1-z0<175)continue;
      const mid=(z0+z1)/2;
      for(let x=x0+92;x<x1-57;x+=69){
        const z=mid+rand()*28-14;
        if(w.locate(x,z,null,12)||w.shore(x,z)<54||!reserve(x,z,54,52,true))continue;
        const park=rand()<.38;
        if(!park){
          const tower=rand()<(d?.21:.71),id=Math.floor(rand()*(tower?6:5));
          lib.place(tower?'tower':'club',id,x,w.ground(x,z),z,rand()<.5?tt:0);
          drive.blockBox(x,z,0,tower?46:36,tower?36:29);
        }
        for(const k of [-1,1])for(let m=-1;m<=1;m++){
          plant(x+20*m,z+23*k,.89+rand()*.51,park?2+Math.floor(rand()*2):m===0?1:0);
          if(park){
            const a=x+15*m,b=z+11*k;
            lib.place('garden',d,a,w.ground(a,b),b,0);
            drive.blockBox(a,b,0,5.4,1.63);
          }
        }
      }
    }
  }
  return {courtyards,update(x,z){
    for(const mesh of structures)mesh.visible=(mesh.position.x+158-x)**2+(mesh.position.z-z)**2<2400**2;
  }};
}
