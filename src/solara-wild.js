// North of S1. Keep the rural roads last so existing routes retain their IDs.
// Terraces are cut before the road beds. The same elevation drives the house,
// its entrance and the approach, even high on the escarpment.
function wildRoutes(road,roads){
  const first=roads.length;
  const lakes=[
    {x:-3920,z:-3420,rx:224,rz:126,y:147,drop:48},
    {x:-4900,z:-4380,rx:162,rz:103,y:155,drop:33}
  ];
  const terraces=[],jumps=[];
  function row(z,xs,type){
    for(const x of xs)terraces.push({x,z:z-38,type});
  }
  road('Cloudline Drive','street',[[-3570,-4660],[-3420,-4530],[-3150,-4480],[-3050,-4360],
    [-3190,-4310],[-3450,-4340],[-3650,-4260],[-3540,-4180],[-3390,-4180],
    [-3210,-4180],[-3040,-4180],[-2860,-4260],[-2670,-4140]]);
  road('Eyrie Spur','street',[[-3390,-4180],[-3390,-4110]]);
  terraces.push({x:-3390,z:-4110,type:'view'});
  row(-4180,[-3240,-3120],'cliff');
  road('Falcon Bend','street',[[-2710,-3610],[-2560,-3750],[-2430,-3700],[-2550,-3560],
    [-2470,-3510],[-2420,-3510],[-2240,-3510],[-2080,-3510],[-2020,-3510],[-1990,-3390],[-2140,-3240]]);
  row(-3510,[-2380,-2230,-2110],'cliff');
  road('Valley Vista','street',[[-2240,-3510],[-2240,-3390]]);
  terraces.push({x:-2240,z:-3390,type:'view'});
  const join=roads[17].path.reduce((a,p)=>Math.abs(p.z+3100)<Math.abs(a.z+3100)?p:a);
  road('Falls Road','street',[[-4510,-3900],[-4310,-3780],[-4480,-3630],[-4340,-3510],
    [-4300,-3320],[-4170,-3225],[-3930,-3240],[-3660,-3220],[-3480,-3100],[join.x,join.z]]);
  road('Fern Gully','trail',[[-4260,-3040],[-4170,-3225],[-4270,-3420],[-4220,-3590],
    [-4020,-3680],[-3780,-3700],[-3600,-3570],[-3570,-3390],[-3660,-3220]]);
  road('Twin Springs','trail',[[-5140,-4960],[-4850,-4740],[-4610,-4620],[-4590,-4390],
    [-4690,-4230],[-4890,-4190],[-5160,-4270],[-5180,-4560],[-5020,-4650],[-4850,-4740]]);
  road('Laurel Divide','street',[[-5080,-2330],[-5200,-2530],[-5180,-2800],[-4990,-2950],
    [-4710,-2820],[-4420,-2870],[-4250,-2760],[-4040,-2580]]);
  road('Osprey Ridge','trail',[[-2500,-5240],[-2540,-4890],[-2360,-4780],[-2210,-4570],
    [-2370,-4310],[-2130,-4110],[-2350,-3900]]);
  road('Vintner Lane','street',[[-1200,-5490],[-1250,-5240],[-1420,-4990],[-1270,-4880],
    [-1030,-4730],[-810,-4670],[-620,-4670],[-360,-4670],[-170,-4670],[0,-4600]]);
  row(-4670,[-705,-515,-285],'wine');
  road('Citrus Road','trail',[[-820,-5090],[-620,-5210],[-360,-5160],[-360,-4670],[-420,-4350],[-750,-3900]]);
  road('Saddle Creek','street',[[-1440,-2910],[-1200,-3130],[-932,-3090],[-720,-3150],
    [-570,-3240],[-515,-3240],[-380,-3240],[-220,-3240],[0,-3160]]);
  row(-3240,[-460,-290],'wine');
  road('Orchard Row','trail',[[-1750,-2810],[-1540,-2730],[-1330,-2790],[-1160,-2830],[-1200,-3130],[-1070,-3510]]);
  road('Willow Creek','trail',[[-530,-2990],[-280,-2760],[-380,-2490],[0,-2220]]);
  road('Spoonbill Cut','trail',[[320,-5000],[430,-5200],[650,-5160],[790,-5010],[870,-4910]]);
  road('Reed Channel','trail',[[470,-4270],[690,-4430],[892,-4440],[1080,-4310],
    [1120,-4010],[1290,-3830],[1160,-3570]]);
  road('Salt Hammock','street',[[780,-3070],[1050,-3020],[1330,-2860],[1530,-2940],
    [1700,-3180],[1930,-3510],[2190,-3350]]);
  road('Egret Bend','trail',[[1800,-2220],[1940,-2520],[1780,-2770],[1530,-2940],
    [1300,-3110],[1160,-3570]]);
  // Long, straight gravel approaches with a full run-out beyond the timber lip.
  for(const [name,x,z,start,end] of [
    ['Quarry Flight',-4170,-2340,[-4750,-2560],[-2890,-2550]],
    ['Hayloft Run',-1020,-2650,[-1330,-2790],[-380,-2490]]
  ]){
    const run=road(name,'trail',[start,[x-(start[0]<x-400?315:260),z],[x-190,z],[x,z],[x+220,z],[x+362,z],end]);
    const g={x,z,run,wild:true};
    roads[run].jump=g;roads[run].hidden=true;jumps.push(g);
  }
  return {lakes,terraces,jumps,first};
}

// The lip and tyre surface are interpolated from the same four stations.
function wildRamp({face,beam},g,l){
  const {wood,black,brass,light}=bayFinish;
  const y=g.profile[0][1];
  const pt=(i,z,h=0)=>[g.profile[i][0],g.profile[i][1]-y+h,z];
  for(let i=0;i<3;i++){
    face(pt(i,-4.8),pt(i,4.8),pt(i+1,4.8),pt(i+1,-4.8),wood);
    for(const s of [-1,1]){
      const at=(t,z,h=0)=>pt(i,s*z,h).map((v,j)=>nt(v,pt(i+1,s*z,h)[j],t));
      beam(at(0,4.74,.4),at(1,4.74,.4),.16,black);
      beam(at(0,4.74,.6),at(1,4.74,.6),.064,light);
      beam(at(0,4.55,-.26),at(1,4.55,-.26),.29,wood);
      for(let j=1;j<=4;j++){
        const p=at(j/4,4.55,.37);
        beam([p[0],-7,p[2]],p,.17,black);
        if(l&&i>0)beam(at((j-1)/4,4.55,-1.4-i),at(j/4,4.55,-.26),.12,brass);
      }
      for(const t of [.17,.66]){
        face(at(t,4,.024),at(t+.13,0,.024),at(t+.2,0,.024),at(t+.07,4,.024),brass);
      }
    }
  }
}

// Split cataracts. Build the rock shelves and water together so each lip
// keeps its contact with the cliff even when the distant mesh is used.
function wildFalls({face,beam},i,l,H){
  const {sin,cos}=Math,rand=oi(933+i);
  function column(x,z,r,h,c){
    const n=l?8:5,skew=rand()*4-2,angle=rand()*2;
    let last;
    for(const [y,k] of [[-15,1.4],[h*.79,1],[h,.88],[h+1.4,.59]]){
      const row=[];
      for(let j=0;j<n;j++){
        const a=zn*j/n+angle,d=k*r*(.9+rand()*.16);
        row.push([x+d*cos(a)+skew*y/h,y+rand()*.89,z+d*sin(a)]);
      }
      if(last)for(let j=0;j<n;j++){
        const t=(j+1)%n;
        face(last[j],row[j],row[t],last[t],skin('rock',c),.76+rand()*.24);
      }
      last=row;
    }
    for(let j=1;j<n-1;j++)face(last[0],last[j+1],last[j],last[j],skin('rock',0x777869));
  }
  for(let j=-7;j<=7;j++){
    const x=j*10;
    column(x,-12,13,H-2-Math.max(0,Math.abs(j)-2)*5,0x776f60);
    if(Math.abs(j)>2)column(x,6,9,H*(.45+rand()*.49),0x575e52);
  }
  column(6,2,4,H*.78,0x514e49);
  if(l)for(let j=0;j<25;j++){
    const s=j%2?1:-1;
    column(s*(17+rand()*44),10+rand()*12,3+rand()*4,1.8+rand()*8,0x555955);
  }
  const flow=19*0x1000000;
  for(const [x,r] of [[-8,11],[15,5]]){
    const steps=l?10:4;
    for(let j=0;j<steps;j++){
      const edge=k=>x-r+2*r*k/steps;
      const offset=rand()*.94;
      let a,b;
      for(const [t,d] of [[1,-19],[1,2],[.98,6],[.91,8],[.6,11],[.27,13],[.02,15],[-.05,21]]){
        const u=[edge(j),t*H+2*t,d+offset],v=[edge(j+1)+.24,t*H+2*t,d+offset];
        if(a)face(a,u,v,b,flow+0x82c6cb,.81+rand()*.19);
        a=u;b=v;
      }
    }
    for(let j=0;j<(l?19:6);j++){
      const u=x+(rand()*2-1)*r,v=15+rand()*8;
      beam([u,-1,v],[u+rand()*2,1+rand()*2.4,v+rand()*3],2.9,flow+0xd4f9f7,6,.24);
    }
  }
}

// A raised timber observatory, with an open slatted lower level and a
// barrel-shaped standing seam canopy over the wraparound viewing gallery.
function wildHide({box,face,beam},i,l){
  const {wood,metal,brass,light,black,glass}=bayFinish,H=i?9:17;
  for(const s of [-1,1])for(const t of [-1,1]){
    const x=s*4,z=t*3.3;
    beam([x,-18,z],[x,H+4,z],.29,wood,7);
    if(l){
      beam([x,-1,z],[-x,H,z],.135,wood);
      beam([x,-1,z],[x,H,-z],.135,wood);
      box(x,H+1,z,.67,.24,.67,light);
    }
  }
  box(0,H-.48,0,14,.56,11,wood);
  box(0,H,-.9,7.4,3.6,4.6,glass(0x406969));
  box(0,H+3.5,0,10,.3,7,wood);
  const arc=(x,z)=>[x,H+5-.027*x*x,z];
  for(let j=-8;j<8;j++){
    face(arc(j,-6),arc(j,6),arc(j+1,6),arc(j+1,-6),metal(i?0xa47649:0x387772));
    if(l)for(const s of [-1,1])beam(arc(j,6*s),arc(j+1,6*s),.14,brass);
    if(l===2)beam(arc(j,-6),arc(j,6),.056,black);
  }
  for(const s of [-1,1]){
    for(const y of [H+.55,H+1.14]){
      box(0,y,s*5.3,13.8,.088,.09,wood);box(s*6.81,y,0,.09,.088,10.6,wood);
    }
    if(l){
      for(let j=-6;j<=6;j++)box(j*1.13,H,s*5.3,.11,1.2,.11,wood);
      for(let j=-4;j<=4;j++)box(s*6.81,H,j*1.22,.11,1.2,.11,wood);
      for(let j=-8;j<=8;j++)box(j*.41,H+.23,s*2-.9,.16,2.66,.6,wood);
    }
  }
  if(!l)return;
  for(let j=0;j<H*3;j++){
    const a=j*.24;
    beam([0,j/3,0],[3*Math.cos(a),j/3,3*Math.sin(a)],.22,wood,4);
  }
  beam([0,-18,0],[0,H,0],.42,black);
}

// Tussocks of sawgrass, copper seed heads and variegated lily pads.
function wildReeds({face,beam},i,l){
  const rand=oi(488+i),{sin,cos}=Math;
  for(let j=0;j<(l===2?72:l?31:10);j++){
    const a=j*2.4,x=sin(a)*(1+rand()*3),z=cos(a)*(1+rand()*2),u=cos(a),v=sin(a);
    if(i===1){
      const p=k=>[x+.71*cos(k),.056+rand()*.058,z+.54*sin(k)];
      for(let k=0;k<6;k++)face([x,.07,z],p(a+k),p(a+k+1),[x,.07,z],j%2?0x598543:0x738735);
      if(l===2&&j%6===0)for(let k=0;k<6;k++)beam([x,.1,z],[x+.16*sin(k),.34,z+.16*cos(k)],.11,0xffdcd4,4,.14);
    }else{
      const h=.8+rand()*1.67,r=l?.15:.36,c=j%3?0x687728:0xb4a449;
      const tip=[x+u*.63,h,z+v*.63];
      face([x-r*v,-2,z+r*u],[x+r*v,-2,z-r*u],tip,tip,c);
      if(l&&j%5===1)beam(tip,[tip[0]+.07,h+.44,tip[2]],.061,0x71371e,5,.56);
    }
  }
}

// A stone wine lodge with barrel cellar, loggia and copper belvedere.
function wildVintner(kit,i,l){
  const {box,beam,face}=kit,{arch,roof,column}=parkMasonry(kit,l);
  const {stone,ivory,brass,wood,metal,glass,light}=bayFinish;
  const roofTile=skin('tiles',[0xb15e42,0x624f47,0xa34431][i]);
  const wall=stone([0xffe8c0,0xfff4dd,0xf2d3ac][i]),s=i===1?-1:1;
  box(0,-2,0,62,2.24,35,stone(0xafa18a));
  box(0,.24,-3,55,9,18,wall);
  roof(0,9.35,-3,58,21,4,roofTile);
  box(19*s,.2,5,13,14.8,15,wall);
  box(19*s,15,5,14,.68,16,ivory);
  box(19*s,15.68,5,11,3.9,12,glass(0x35606b));
  roof(19*s,19.55,5,15,16,4.6,metal(0x438178));
  box(-21*s,.2,6,12,6.5,15,wood);
  roof(-21*s,6.7,6,15,18,3,roofTile);
  box(-2*s,5.42,10,30,.51,8,ivory);
  for(let k=-2;k<=2;k++){
    const x=k*5.6-2*s;
    box(x,.25,6.13,4.71,4.72,.2,glass(0x26444e));
    box(x,6.33,6.1,2.1,2.31,.16,wood);
    if(l)arch(x,2.69,13.62,2.42,.38,wall);
  }
  for(let k=-3;k<=2;k++)column((k+.5)*5.6-2*s,13.3,3,.59);
  if(!l)return;
  for(const side of [-1,1]){
    box(19*s+side*5.8,14.7,12.49,.56,4.97,.55,ivory);
    box(19*s+side*4.4,1.68,12.52,.24,4.33,.22,light);
    for(let k=0;k<4;k++)box(19*s+side*(1.41+k*.79),6,12.54,.47,6.9,.6,wood);
    for(let k=0;k<4;k++)box(-21*s+side*3,.32+k*.14,14+k*.53,4.3,.15,.58,wall);
  }
  box(19*s,.26,12.62,5.6,4.55,.26,wood);
  arch(19*s,3.1,12.95,2.4,.64,wall);
  for(let j=0;j<7;j++){
    const x=-13+j*4;
    box(x,.25,16,3.6,.62,1.29,ivory);
    foliageBall(face,x,1,16,1.87,.55,.83,0x526627,6,3);
  }
  if(l<2)return;
  for(let j=0;j<4;j++){
    const x=-27+j*2;
    for(const [a,b,r] of [[.3,.92,.62],[.92,1.55,.71]])beam([x,a,15],[x,b,15],r,wood,12,a<.5?1.14:.88);
    for(const y of [.5,1.33])beam([x,y,15],[x,y+.097,15],.71,brass,12);
  }
}

function wildVines({box,face,beam},i,l){
  const {wood,black}=bayFinish,c=i?0x576b23:0x71912f;
  if(!l){
    face([-6,.26,0],[6,.26,0],[6,1.84,0],[-6,1.84,0],c);
    face([-6,1.84,-.64],[-6,1.84,.64],[6,1.84,.64],[6,1.84,-.64],c);
    return;
  }
  for(const x of [-6,-2,2,6])box(x,-.61,0,.135,2.86,.135,wood);
  for(const y of [.7,1.25,1.93])box(0,y,0,12,.043,.043,black);
  for(let j=0;j<5;j++){
    const x=j*2.4-4.8;
    if(l===2){
      beam([x,-.3,0],[x+.38,1.41,0],.073,wood,4);
      for(const s of [-1,1])beam([x+.22,1.32,s*.47],[x+.31,.91,s*.49],.18,i?0x583351:0x96a642,6,.36);
    }
    foliageBall(face,x,1.51+.13*Math.sin(x),0,1.49,.71,.69,c,l===2?7:4,3);
  }
}

// Drive right out onto the stone belvedere. The open middle faces southeast.
function wildLookout({box,beam,face},i,l){
  const {stone,wood,black,ivory,brass,light}=bayFinish;
  const p=(a,r,h)=>[r*Math.cos(a),h,r*Math.sin(a)];
  for(let j=0;j<28;j++){
    const a=zn*j/28,b=zn*(j+1)/28;
    face(p(a,0,.012),p(a,31,.012),p(b,31,.012),p(b,0,.012),stone(j%2?0xdad4bf:0xd2cbb9));
    face(p(a,31,-3),p(a,31,.012),p(b,31,.012),p(b,31,-3),ivory);
    if(j>=19&&j<23)continue;
    beam(p(a,30,.08),p(b,30,.08),.17,ivory);
    beam(p(a,30,1.04),p(b,30,1.04),.08,brass);
    for(const k of [a,(a+b)*.5])beam(p(k,30,0),p(k,30,1.05),.073,black);
    if(l)beam(p(a,30,.72),p(b,30,.72),.031,black);
  }
  for(const x of [-24,-16])for(const z of [-9,9]){
    box(x,0,z,.45,4.38,.45,wood);
    box(x,3,z,.56,.58,.56,light);
  }
  for(const x of [-24,-16])box(x,4.21,0,.58,.33,21,wood);
  for(let k=-10;k<=10;k++)box(-20,4.54,k,11,.35,.44,wood);
  if(!l)return;
  for(const z of [-6,0,6]){
    box(-20,.58,z,1,.13,4,wood);box(-20.44,.6,z,.12,.67,4,wood);
    for(const d of [-1,1])box(-20,0,z+d,1,.59,.19,black);
  }
  for(const a of [.5,1.2]){
    const f=p(a,28,0);
    beam(f,p(a,28,1.56),.11,black);
    beam(p(a,27.61,1.5),p(a,28.51,1.64),.18,brass,9,1.31);
  }
}

function wildDistricts(drive,lib,plant,contact){
  const {world:w}=drive,{sin,cos,abs,hypot,floor,max,min}=Math,put=lib.place,rand=oi(70291);
  const {lakes,jumps,terraces}=w.wild;
  const clear=(x,z,r=5)=>!w.locate(x,z,w.ground(x,z),r);
  const reserved=(x,z)=>terraces.some(t=>abs(t.x-x)<52&&abs(t.z-z)<55);
  jumps.forEach((g,i)=>put('launch',i,g.x,g.profile[0][1],g.z,0));
  lakes.forEach(({x,y,z,rz,rx},i)=>{
    put('falls',i,x,y,z-rz*.84,0);
    drive.blockBox(x,z-rz*.84-7,0,161,33);
    for(let k=0;k<91;k++){
      const a=zn*k/91,r=.97+rand()*.21;
      const u=x+rx*r*cos(a),v=z+rz*r*sin(a),h=w.ground(u,v);
      if(h<y-.64||h>y+11||!clear(u,v))continue;
      put('rockery',k%3,u,h-.34,v,a);drive.block(u,v,2.2,h-.65,h+1.23+.825*(k%3));
    }
  });
  let id=0;
  for(const {x,z,y,type} of terraces){
    if(type==='view'){
      put('lookout',0,x,y-.16,z,0);
      for(let j=0;j<28;j++){
        if(j>=19&&j<23)continue;
        const a=zn*(j+.5)/28;
        drive.blockBox(x+29.8*cos(a),z+29.8*sin(a),-a,.55,6.84);
      }
      for(const i of [-24,-16])for(const k of [-9,9])drive.block(x+i,z+k,.32);
      drive.blockBox(x-20,z,0,1,16);
      for(const a of [.5,1.2])drive.block(x+28*cos(a),z+28*sin(a),.23);
      continue;
    }
    const farm=type==='wine',a=farm?62:48,b=farm?35:30;
    put(farm?'winery':'manor',id++%(farm?3:4),x,y-.16,z,0);
    drive.blockBox(x,z,0,a,b);contact.add(x,z,0,a/2,b/2,1.5,.32,y-.16);
    for(const s of [-1,1]){
      for(let j=-2;j<=2;j++){
        const u=x+s*36,v=z+j*11;
        put('cypress',farm?0:1,u,w.ground(u,v),v,0);drive.block(u,v,.33);
      }
      for(let k=0;k<4;k++){
        const u=x+s*(9+6*k),v=z+25;
        if(!clear(u,v,4))continue;
        put('garden',k%2,u,w.ground(u,v),v,0);drive.blockBox(u,v,0,5.4,1.62);
      }
    }
  }
  // Vine rows conform to gradients via a shear in the shared instance
  // matrix. Leave the headlands open to turn around or cut across the field.
  const fields=[
    [-662,-4970,108,106],[-220,-5050,84,144],[-584,-4450,84,118],
    [-233,-4440,96,121],[-605,-3490,96,86],[-222,-3510,108,115],
    [-1190,-5080,107,78],[-905,-2840,126,68],[-813,-2420,132,65],
    [-1280,-2480,122,69],[-676,-3860,96,80],[-285,-4150,130,73]
  ];
  fields.forEach(([x,z,a,b],i)=>{
    for(let v=z-b;v<z+b;v+=i>=6?13:7){
      for(let u=x-a;u<x+a;u+=12){
        if(!clear(u,v,12)||reserved(u,v))continue;
        const y=w.ground(u,v);
        if(i>=6){
          plant(u,v,.51+rand()*.13,5,y);
        }else{
          const left=w.ground(u-6,v),right=w.ground(u+6,v);
          put('vines',i%2,u,(left+right)/2,v,0,(right-left)/12);
        }
      }
    }
  });
  const towers=[];
  for(const [x,z] of [[910,-4900],[662,-4480],[1102,-4210],[1295,-3920],[1940,-4640],
    [1590,-3510],[1820,-3240],[1300,-3020],[2110,-4170],[420,-3970],[680,-3570]]){
    // Seek a clear plot on the actual marsh edge.
    for(let i=0;i<68;i++){
      const a=i*2.4,d=12*Math.sqrt(i),u=x+sin(a)*d,v=z+cos(a)*d,h=w.ground(u,v);
      if(h< -6||h>8||!clear(u,v,12))continue;
      const base=max(.3,h);
      put('hide',towers.length%2,u,base,v,a);
      drive.blockBox(u,v,a,8.7,7.4);towers.push([u,v]);break;
    }
  }
  const nearTower=(x,z)=>towers.some(([a,b])=>abs(a-x)<12&&abs(b-z)<12);
  for(let j=0;j<5600;j++){
    const x=387+rand()*1800,z=-5080+rand()*2030,y=w.ground(x,z);
    if(y>2||y< -9||!clear(x,z,6)||nearTower(x,z))continue;
    const lilies=y<-.34;
    if(lilies&&rand()<.55)continue;
    put('rush',lilies?1:0,x,lilies?0:y,z,rand()*zn);
    if(!lilies&&rand()<.48)plant(x,z,.6+rand()*.85,5,max(y,.12));
  }
  // Patch boundaries follow two scales of noise. Thin the tree line on
  // south-facing ledges to frame the skyline, hold the dense crowns inland.
  for(let j=0;j<92000;j++){
    const x=rand()*7970-5650,z=-5690+rand()*3950;
    const hill=x< -1650,marsh=x>310;
    if(z> -2180&&(!hill||x> -3320))continue;
    const thick=.53+.26*cos(x*.013+sin(z*.024))+.24*sin(z*.018+x*.007)+.17*cos(x*.061-z*.04);
    const blend=pe((-z-(hill?1740:2180))/390);
    if(rand()>blend*thick*(hill?1.17:marsh?.88:.42))continue;
    const y=w.ground(x,z);
    if(y<1.5||w.lakeLevel(x,z)>y-3||reserved(x,z)||!clear(x,z,6))continue;
    if(hill){
      if(lakes.some(l=>abs(l.x-x)<91&&abs(z-l.z+l.rz*.84)<36))continue;
      if(terraces.some(t=>t.type==='view'&&z>t.z&&z<t.z+315&&x>t.x-47&&x<t.x+52+1.55*(z-t.z)))continue;
    }else if(marsh){
      if(nearTower(x,z))continue;
    }else if(fields.some(([u,v,a,b])=>abs(u-x)<a+12&&abs(v-z)<b+11))continue;
    const k=(hill?1.06:marsh?.83:.88)+rand()*.81;
    const species=marsh&&rand()<.41?floor(rand()*2):[2,3,5,5,4][floor(rand()*5)];
    plant(x,z,k,species,y-.16);
  }
  // Transition from city lighting to palms, roadside coppices and exposed rock.
  for(const {path,width,kind} of w.roads){
    for(let j=0;j<path.length;j+=3){
      const p=path[j];
      if(p.z> -2180||p.x>2320||p.tube||p.bridge||p.gallery||p.junction<1)continue;
      const side=rand()>.5?1:-1,r=side*(width+7+rand()*11);
      const x=p.x+r*cos(p.h),z=p.z+r*sin(p.h),y=w.ground(x,z);
      if(!clear(x,z,5)||reserved(x,z)||y<1.5||w.lakeLevel(x,z)>y-1||nearTower(x,z))continue;
      if(y>70&&rand()<.39){
        const rock=floor(rand()*3);
        put('rockery',rock,x,y-.28,z,rand()*zn);drive.block(x,z,2.13,y-.65,y+1.29+.825*rock);
      }else if(x< -1800||x>330||kind==='trail')plant(x,z,.78+rand()*.7,x>330?floor(rand()*3):rand()<.5?2:5,y);
      else{
        put('cypress',j%2,x,y,z,0);drive.block(x,z,.37);
      }
    }
  }
}
