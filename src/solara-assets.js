// Local coordinates in metres. The entrance faces +Z. Levels 0, 1, 2 are
// skyline, street and close detail. Keep massing identical across all three.
const bayFinish={
  stone:hex=>skin('limestone',hex),metal:hex=>skin('alloy',hex),glass:hex=>skin('curtain',hex),
  wood:skin('planks',0x995c36),light:skin('lamp',0xffdba0),black:skin('alloy',0x253338),
  brass:skin('alloy',0xd1a460),ivory:skin('limestone',0xf3eddf),pool:skin('waterline',0x35c7cd)
};
function bayLettering(){
  // One mipmapped mask for fascia, hotel crowns, direction panels and flags.
  const canvas=document.createElement('canvas');canvas.width=3072;canvas.height=1536;
  const pen=canvas.getContext('2d');
  pen.fillStyle='black';pen.fillRect(0,0,canvas.width,canvas.height);
  pen.scale(.75,.75);
  pen.fillStyle='white';pen.textAlign='center';pen.textBaseline='middle';
  const names=['A U R A','VELORA','MAISON LUNE','O R O','SABLE','PALMA','NOVA CLUB','ACQUA',
    'MERIDIAN','THE COVE','SOLARA','MIRAGE','ARCADIA','V E S P E R','BAY LINE','ROOF   ↑   JUMP',
    'LAUREL CLUB','CYPRESS','A U R E L I A','MUSEO','TORINO GT','CAVALLO','L E N O X','GALLERIA',
    'FIORI','ATELIER  Nº 7','LUCIA','P I A Z Z A','MARÉ','ROSSA','VIA ROMA','BEL CANTO',
    'SOLARA INTL','DEPARTURES','ARRIVALS','SKYPARK','JET CENTRE','S O L   A I R','AERO','PACIFICA',
    'HANGAR  01','HANGAR  02','HANGAR  03','FREIGHT','PORT SOLARA','BAY CARGO','TRANSIT','BONDED',
    '18L','18R','36L','36R','SKYPORT','A1','A2','A3','A4','A5','A6','A7','A8','WEST','EAST','P  ↑'];
  names.forEach((name,i)=>{
    const x=256+i%8*512,y=128+Math.floor(i/8)*256;
    pen.font=(i%3?'bold 86px sans-serif':'90px serif');
    pen.fillText(name,x,y+5,452);
    pen.fillRect(x-145,y+68,290,3);
    pen.fillRect(x-34,y-67,68,4);
  });
  const map=new _s(canvas);map.anisotropy=4;
  return map;
}
function bayShader(shader,drive,lettering){
  structureShader(shader,drive);
  shader.uniforms.logos={value:lettering};shader.uniforms.poolTime=drive.time;
  shader.fragmentShader='uniform sampler2D logos;uniform float poolTime;\n'+shader.fragmentShader.replace('}else if(kind==3){',`
    }else if(kind==15){
      // Vein-cut stone with recessed joints and subtle slab variation.
      vec2 tile=vec2(2.35,1.08),st=q/tile,id=floor(st),f=fract(st);
      vec2 seam=min(f,1.-f)*tile;
      float joint=smoothstep(.009,.014+max(px.x,px.y),min(seam.x,seam.y));
      float closeUp=1.-smoothstep(25.,125.,away);
      vec3 grain=texture2D(stoneMap,q*vec2(.061,.26)+hash(id)).rgb;
      float band=noise2(vec2(q.x*.55,q.y*14.)+grain.r*1.8);
      diffuseColor.rgb=base*(.86+.1*hash(id)+.06*band)*mix(vec3(1.),(.72+.88*grain)*(.58+.42*joint),closeUp);
      roughnessFactor=.55;skinHeight=(joint*.01+.005*band)*closeUp;
    }else if(kind==16){
      diffuseColor.rgb=base;metalnessFactor=.68;roughnessFactor=.29;
    }else if(kind==17){
      // Vertical fins and spandrels are filtered in metres. Use derivatives
      // before wrapping the grid so floor boundaries don't flicker at speed.
      vec2 pitch=vec2(paneV.z/max(1.,floor(paneV.z/2.25)),4.4);
      vec2 coord=paneV.xy/pitch,cell=floor(coord),f=fract(coord);
      vec2 edge=min(f,1.-f)*pitch,aa=max(fwidth(paneV.xy),vec2(.003));
      float subpixel=smoothstep(.72,2.1,max(aa.x/pitch.x,aa.y/pitch.y));
      float room=hash(cell+floor(seed*256.)*.07421875);
      vec2 frame=1.-smoothstep(vec2(.043,.075),vec2(.045,.08)+aa,edge);
      float grille=max(frame.x,frame.y)*(1.-smoothstep(.32,1.9,max(aa.x,aa.y)));
      float band=(1.-smoothstep(.28,.31+aa.y,edge.y))*(1.-smoothstep(.4,2.8,aa.y));
      vec3 eye=normalize(worldP-cameraPosition),N=normalize(worldN);
      vec3 ray=reflect(eye,N);
      float sky=smoothstep(-.28,.55,ray.y);
      // Broad reflected bands, broken up by very small pane angle differences.
      float level=ray.y+.013*(room-.5);
      float cloud=noise2(ray.xz*6.+level*3.);
      float shade=.78+.22*room;
      sky=clamp(sky+.29*cloud*smoothstep(-.1,.4,level),0.,1.);
      vec3 tint=mix(base*.21,base*1.25,sky);
      float sunset=pow(max(0.,dot(ray,normalize(vec3(-64.,72.,-112.)))),10.);
      tint+=vec3(.85,.49,.23)*sunset*(.44+cloud*.41);
      tint+=vec3(.14,.125,.105)*(1.-smoothstep(.02,.27,abs(level)));
      float reflectedFloor=abs(fract(level*17.+.5)-.5);
      tint*=1.-.31*(1.-smoothstep(.03,.15,reflectedFloor))*(1.-smoothstep(.12,.46,level));
      float blind=smoothstep(.56,.58,room)*smoothstep(.5+room*.4,.53+room*.4,f.y);
      vec3 roomLight=mix(vec3(1.,.61,.24),vec3(.69,.87,1.),step(.75,room));
      skinGlow=(tint*.32+vec3(.09)*blind)*shade*(1.-dark);
      skinGlow+=dark*roomLight*step(.62,fract(room*23.))*(.22+.64*room)*(.6+.4*f.y);
      skinGlow=mix(skinGlow,mix(tint*.29,vec3(.184,.149,.105),dark),subpixel);
      room=mix(room,.5,subpixel);
      skinGlow*=1.-max(band,grille);
      diffuseColor.rgb=mix(base*(.72+.28*room),base*.29,band);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.074,.09,.099),grille);
      metalnessFactor=.83;roughnessFactor=.13+.18*max(grille,band);
    }else if(kind==18){
      float ripples=noise2(q*vec2(3.,7.)+poolTime*.52)+.5*noise2(q*vec2(11.,5.)-poolTime*.73);
      diffuseColor.rgb=base*(.6+.48*ripples);skinHeight=ripples*.036;
      skinGlow=base*(.19+.16*ripples);metalnessFactor=.49;roughnessFactor=.13;
    }else if(kind==19){
      vec2 st=vec2(worldP.x,worldP.y+poolTime*11.);
      float ribbon=noise2(st*vec2(1.7,.17));
      float foam=noise2(st*vec2(3.7,.7)+ribbon*2.);
      diffuseColor.rgb=mix(base*.67,vec3(.91,1.,1.),smoothstep(.36,.92,.68*ribbon+.55*foam));
      skinHeight=foam*.054;roughnessFactor=.24;
      skinGlow=diffuseColor.rgb*.17*(1.-dark);
    }else if(kind>=20){
      float label=float(kind-20);
      vec2 offset=vec2(mod(label,8.),7.-floor(label*.125));
      vec2 lettering=clamp(paneV.xy/paneV.zw,.01,.99);
      if(!gl_FrontFacing)lettering.x=1.-lettering.x;
      float ink=texture2D(logos,(offset+lettering)*vec2(.125)).r;
      diffuseColor.rgb=mix(vec3(.013,.024,.029),base,ink);
      roughnessFactor=.34;metalnessFactor=.31;
      skinGlow=base*ink*mix(.86,4.1,dark);
    }else if(kind==3){`);
}
function bayTemplate(make,index,level){
  const batch=structureBatch(),colors=new Map();
  function face(a,b,c,d,col,shade=1){
    if(!colors.has(col))colors.set(col,new we(col%0x1000000));
    pushFace(batch,[a,b,c,d],colors.get(col),Math.floor(col/0x1000000),shade);
  }
  function panel(x,y,z,w,h,col){
    const a=x-w/2,b=x+w/2;
    face([a,y,z],[b,y,z],[b,y+h,z],[a,y+h,z],col);
  }
  const label=(id,x,y,z,w,h,ink=0xffdeb1)=>panel(x,y,z,w,h,(20+id)*0x1000000+ink);
  make({...structureTools(face),panel,label},index,level);
  return structureGeometry(batch);
}

// Stack rounded rectangular drums. Radial normals turn the reflected sky
// around the corners. A single face spans each straight run of windows.
function bayTower(kit,i,l){
  const {box,face,beam,panel,label}=kit;
  const {glass,metal,stone,ivory,black,brass,light,wood}=bayFinish;
  const [floors,w,d,r,tone,cap]=[
    [36,37,28,6,0x4894ad,0xe8ebdf],[54,33,31,1.6,0x54718b,0xcf995c],
    [24,40,26,8,0x419896,0xffeed5],[43,34,30,3,0x59748a,0xc7d6da],
    [30,38,27,1,0x987663,0xf9deae],[19,40,28,5,0x387f98,0xeaf1ee]
  ][i];
  const trim=metal(cap),pane=glass(tone),podium=i%2?stone(0xb6aba1):ivory;
  function drum(y,h,width,depth,radius,col,steps=l?4:2){
    const points=[];
    for(let corner=0;corner<4;corner++){
      const x=(corner===0||corner===3?1:-1)*(width/2-radius);
      const z=(corner<2?1:-1)*(depth/2-radius);
      for(let k=0;k<=steps;k++){
        const a=(corner+k/steps)*tt/2;
        points.push([x+Math.cos(a)*radius,z+Math.sin(a)*radius]);
      }
    }
    for(let j=0;j<points.length;j++){
      const [x,z]=points[j],[u,v]=points[(j+1)%points.length];
      face([x,y,z],[x,y+h,z],[u,y+h,v],[u,y,v],col);
    }
    // Cap the crown and both sides of overhanging balcony lips.
    if(l&&h<2)for(let j=0;j<points.length;j+=2){
      const [x,z]=points[j],[u,v]=points[j+1],[a,b]=points[(j+2)%points.length];
      face([0,y+h,0],[a,y+h,b],[u,y+h,v],[x,y+h,z],col,.88);
      face([0,y,0],[x,y,z],[u,y,v],[a,y,b],col,.54);
    }
  }
  if(!l){
    box(0,-3,0,46,10,36,glass(0x365765));
    box(0,7,0,46,4.78,36,podium);
  }else{
  // Recessed arrival court, stone perimeter piers and double-height lobby.
  box(0,-3,0,46,3.35,36,podium);
  box(0,.35,-.85,44,6.65,32.5,glass(0x365765));
  box(0,7,0,46.5,4.3,36,podium);
  box(0,11.3,0,47,.48,36.5,trim);
  for(const s of [-1,1]){
    box(s*16.4,.34,16,11.5,6.7,3.1,podium);
    box(s*9.3,.32,16.1,1.08,6.8,2.6,trim);
    if(l){
      panel(s*16.4,.78,17.59,9.86,5.65,skin('shop',tone));
      box(s*16.4,6.24,17.83,10.1,.29,1.04,black);
      box(s*16.4,6.19,18.2,9.8,.06,.09,light);
    }
  }
  box(0,5.43,18,18.6,.46,7.4,black);
  box(0,5.86,18,18.75,.12,7.5,brass);
  if(l){
    label(8+i,0,7.26,18.045,13.8,3.82);
    for(const s of [-1,1]){
      beam([s*8,.35,20],[s*8,5.45,20],.26,brass,9);
      box(s*7,.31,17,1.3,.58,2.6,black);
      panel(s*2.5,.38,15.44,4.91,4.82,skin('glass',tone));
    }
    for(let n=-2;n<=2;n++)box(n*2.53,.35,15.54,.135,5.12,.21,brass);
    for(let k=0;k<3;k++)box(0,k*.095,19.98-k*.57,14,.12,1.5,podium);
    if(l===2){
      for(let k=-21;k<=21;k++){
        if(Math.abs(k)>8)box(k,7.13,18.09,.12,4,.36,trim);
        else box(k,5.35,18,.68,.09,6.6,Math.abs(k)%3?wood:light);
      }
      for(const x of [-.25,.25])beam([x,1.3,15.68],[x,2.5,15.68],.042,brass);
    }
  }
  }
  let y=11.78;
  const tiers=[1,3,1,2,3,1][i];
  for(let j=0;j<tiers;j++){
    const count=Math.floor((j+1)*floors/tiers)-Math.floor(j*floors/tiers);
    const width=w-5*j,depth=d-4*j,h=count*4.4;
    drum(y,h,width,depth,r,pane);
    if(i%2===0){
      // Wraparound balcony edges, with deeper projecting garden terraces.
      for(let k=1;k<count;k++){
        const garden=k%6===0;
        if(!l)continue;
        const over=garden?3.4:1.32;
        drum(y+k*4.4-.18,garden?.63:.28,width+over,depth+over,r+over/2,trim,2);
        if(garden&&l)drum(y+k*4.4+.45,.85,width+over-.24,depth+over-.24,r+over/2,skin('rail',0x81c2bd),2);
      }
    }else{
      if(l)for(const s of [-1,1]){
        for(let k=-1;k<=1;k++){
          box(k*(width/2-r),y,s*(depth/2+.28),.71,h+1.8,.75,trim);
          box(s*(width/2+.27),y,k*(depth/2-r),.74,h+1.8,.7,trim);
        }
        if(l)for(let k=-3;k<=3;k++)if(k%4){
          box(k*(width/2-r)/4,y,s*(depth/2+.1),.14,h,.29,metal(0x99b1b8));
        }
      }
    }
    y+=h;
    drum(y-.25,1.15,width+1.3,depth+1.3,r+.65,trim);
    if(l)drum(y+.88,.31,width+1.38,depth+1.38,r+.69,light);
    y+=1.19;
  }
  const roof=w-5*tiers;
  box(0,y,0,roof,4.2,d-4*tiers,black);
  box(0,y+4.2,0,roof+.5,.49,d-4*tiers+.5,trim);
  if(i%3===1){
    for(const side of [-1,1])box(side*roof*.39,y,0,1.4,10,10,trim);
    beam([0,y,0],[0,y+26,0],.52,brass,6,.28);
    box(0,y+25,0,.54,.93,.54,skin('lamp',0xff4735));
  }
}

// Courtyard villas. The offset upper storey shades the glazing below it.
// Gates, balcony, timber sun screens, water court and planting face the road.
function bayVilla(kit,i,l){
  const {box,face,panel,beam}=kit;
  const {stone,glass,black,wood,light,brass,ivory,pool}=bayFinish;
  const wall=stone([0xffefd9,0xe0d5c4,0xf4f3ed,0xd5b592][i]);
  const trim=i%2?black:ivory,window=glass(0x486d78),step=i%2?4:-4;
  box(0,-3,0,36,3.28,23,wall);
  box(0,.28,-2,33,4.23,16,window);
  box(-11,.28,5.2,11.3,4.34,10,wall);
  box(12,.27,4,9.1,4.3,10.6,i%2?wood:wall);
  box(0,4.51,0,35.2,.45,21,trim);
  box(step,4.96,-.7,23,3.95,15.4,window);
  box(step+6,4.95,7.65,7,4.12,3.3,wall);
  box(step,8.91,-.5,24.5,.5,19.6,trim);
  if(i>1){
    box(-step,9.4,-2,11,2.96,9,window);
    box(-step,12.36,-2,12,.43,10,wall);
  }
  // Stone returns and garage door, with a frameless reflecting pool.
  panel(-11,.39,10.24,8.8,3.24,wood);
  panel(12,.52,9.34,7.2,3.4,skin('glass',0x607480));
  box(2,.28,9.3,9.4,.29,3.83,black);
  box(2,.57,9.3,9.1,.04,3.57,pool);
  for(const s of [-1,1]){
    box(s*17.46,.26,0,.62,1.69,22,wall);
    box(s*15.6,.28,10.37,3.1,1.18,1.16,skin('leaf',0x407338));
    box(s*16.2,.26,10.52,.85,2.3,1.4,wall);
  }
  if(!l)return;
  for(const x of [-5,-2,.9,4.1,7.1])box(x,.28,6.17,.12,4.26,.32,brass);
  panel(-3.55,.28,6.24,2.68,3.95,wood);
  panel(3.04,.4,6.05,7.53,3.86,skin('glass',0x445866));
  panel(step-3.9,5.09,7.04,14.56,3.73,skin('glass',0x718693));
  box(step,4.95,10.01,23,1.06,.085,skin('rail',0x86b6b2));
  box(step,6.01,10.01,23,.065,.095,brass);
  for(let k=0;k<5;k++){
    box(-3.69,.13+k*.031,11.8-k*1.08,2.8,.079,.97,ivory);
    box(step-10.7+k*3.35,4.97,7.22,.15,3.94,.31,black);
  }
  for(let k=0;k<10;k++)box(step+3.1+k*.66,4.97,9.47,.23,4.06,.47,wood);
  for(const s of [-1,1]){
    box(-11+s*4.73,1.27,10.24,.11,1.46,.085,light);
    box(s*16.2,2.55,10.52,.88,.14,1.44,light);
  }
  box(-11,3.76,10.44,10,.21,.93,black);
  box(-11,3.71,10.8,9.57,.06,.11,light);
  if(l<2)return;
  for(let k=0;k<6;k++)box(-11,.66+k*.51,10.28,8.78,.043,.073,black);
  for(let k=0;k<14;k++)box(-5.28+k*.96,4.35,8.2,.21,.16,4.2,wood);
  beam([-2.67,1.1,6.37],[-2.67,2.7,6.37],.035,brass);
  for(let k=0;k<4;k++){
    box(-1.5+k*2.24,.64,9.33,1.6,.08,.67,wall);
    box(-1.5+k*2.24,.31,9.33,.8,.33,.33,black);
  }
  for(const x of [8.5,14.6])foliageBall(face,x,1.06,10.63,.76,.87,.7,0x719137);
}

function bayShop(kit,i,l){
  const {box,panel,face,label}=kit;
  const {stone,glass,metal,wood,ivory,black,brass}=bayFinish;
  const ink=[0xfbaeac,0xffdf9f,0xbaffef,0xffc951,0xe9fdff,0xe2fcad,0xee8bd6,0x5feaff][i];
  const rim=skin('lamp',ink),trim=i%3===0?black:brass;
  const paint=stone([0xf9ddd1,0x585861,0xc2e7dc,0xd2b390,0xfff6f2,0xe3ddd4,0x493e5b,0xcee0e6][i]);
  const floors=[2,1,3,2,1,2,4,3][i],top=6+floors*4.4;
  if(!l){
    box(0,-2,0,29,top+2,20,glass(0x447085));
    box(0,top,0,29.3,1.9,20.33,paint);
    box(0,5.9,0,29.5,.66,20.8,rim);
    return;
  }
  box(0,-2.5,0,29,2.86,20,paint);
  box(0,.36,-.8,28,5.64,18.2,glass(0x415462));
  box(0,5.96,0,29,1.72,20,paint);
  box(0,7.68,-1,27,top-7,17,glass(0x447085));
  for(let k=0;k<floors;k++){
    const y=6.42+4.4*k;
    box(0,y,0,29.4,.54,20.57,paint);
    box(0,y-.11,0,29.41,.11,20.58,rim);
    if(l&&k){
      box(0,y+.54,9.85,28.5,.9,.09,skin('rail',0x91c0c0));
      box(0,y+1.44,9.85,28.5,.065,.11,trim);
    }
  }
  box(0,top+.58,0,29.3,1.2,20.33,paint);
  box(0,top+1.78,0,29.6,.16,20.52,trim);
  const inset=i%2?8:12;
  for(const s of [-1,1]){
    box(s*13.78,.36,9.03,1.24,top+.23,2.41,paint);
    box(s*inset,6.6,9.95,.61,top-4,.85,trim);
    box(s*inset,6.6,10.4,.108,top-4,.086,rim);
    box(s*2.18,.36,9.07,.48,4.33,2.08,trim);
  }
  box(0,4.48,9.61,29.36,.38,4.7,trim);
  if(!l)return;
  box(0,4.39,11.91,29.38,.092,.14,rim);
  box(0,4.86,10.04,12.96,3.92,.69,black);
  label(i,0,4.99,10.41,12.57,3.66,ink);
  for(const s of [-1,1]){
    panel(s*7.7,.55,8.37,10.23,3.66,skin('shop',ink));
    panel(s*1.02,.38,8.38,1.86,3.96,skin('glass',0x537588));
    box(s*7.75,.32,8.62,10.71,.23,.82,trim);
    for(let k=0;k<4;k++)box(s*(2.52+3.44*k),.49,8.49,.13,3.99,.18,trim);
    box(s*13.82,1.36,10.29,.15,2.81,.12,rim);
  }
  if(l<2)return;
  for(let k=-6;k<=6;k++)box(k*2.02,4.4,10.42,1.85,.095,2.9,k%3?wood:rim);
  for(let k=0;k<3;k++)box(0,k*.114,11.54-k*.57,4.1,.13,1.13,ivory);
  for(const s of [-1,1]){
    box(s*.21,1.21,8.46,.078,.87,.136,brass);
    for(let k=0;k<6;k++)box(s*(8.77+k*.74),7.11,8.02,.16,top-6.55,1.25,metal(0xc3ad87));
    if(i%2===0)for(let k=0;k<12;k++){
      const x=s*7.7-5.1+k*.85,col=skin('fabric',k%2?ink:0xfff1db);
      face([x,4.22,8.41],[x+.85,4.22,8.41],[x+.85,3.56,11.1],[x,3.56,11.1],col);
      panel(x+.425,3.23,11.1,.85,.33,col);
    }
  }
}

// Ground planting stays inside the stone lip. Each spear has a raised midrib
// and two arched leaves, with a separate colour on the underside.
function bayPlanter({face,box},i,l){
  const {stone,black,brass}=bayFinish;
  box(0,-.26,0,5.4,.83,1.63,stone(0xd3c2a7));
  box(0,.57,0,5.44,.065,1.66,brass);
  box(0,.63,0,5.12,.05,1.39,black);
  if(!l){box(0,.64,0,5.1,.72,1.31,skin('leaf',0x508842));return}
  const rand=oi(586+i*427);
  for(let j=-2;j<=2;j++){
    const x=j*.97,z=rand()*.38-.19;
    for(let k=0;k<(l>1?16:8);k++){
      const a=k*2.4+rand(),c=Math.cos(a),s=Math.sin(a),reach=.4+rand()*.57,h=.55+rand()*.91;
      const tone=skin('leaf',[0x386e3b,0x74a14a,0x408365,0xb1be49][k%4]);
      const tip=[x+reach*c,.6+h*.74,z+reach*s],root=[x,.64,z];
      const mid=[x+reach*c*.55,.63+h,z+reach*s*.55];
      for(const side of [-1,1]){
        const e=[mid[0]+s*.15*side,mid[1]-.18,mid[2]-c*.15*side];
        face(root,mid,tip,e,tone,side===1?1:.73);
      }
      if(l===2&&k%5===0)foliageBall(face,mid[0],mid[1]+.03,mid[2],.105,.16,.12,i?0xf46b36:0xe54b88,5,3);
    }
  }
}
function bayStreetKit(kit,i,l){
  const {face,beam,box,label}=kit;
  const {black,brass,light,ivory,wood}=bayFinish;
  const furniture=streetFurniture(kit,{isle:true});
  if(i===0){
    // Bronze streetlights with a cantilever and a lit pedestrian blade.
    beam([0,-.33,0],[0,8.38,0],.153,black,l===2?10:5,.61);
    beam([0,7.19,0],[0,8.17,1.9],.062,brass);
    beam([0,8.15,0],[0,8.19,3.31],.088,black);
    box(0,8.12,3.68,.49,.19,1.47,black);
    box(0,8.06,3.68,.43,.072,1.29,light);
    if(l){
      beam([0,-.22,0],[0,1.17,0],.25,black,8,.7);
      beam([0,1.15,0],[0,1.32,0],.181,brass,8);
      box(0,4.14,-.5,.31,.17,1.19,black);
      box(0,4.09,-.86,.28,.059,.45,light);
      for(const y of [4.86,6.86])box(0,y,-.8,.09,.074,1.66,brass);
      for(const s of [-1,1])face([.023*s,4.89,-1.56],[.023*s,4.89,-.21],[.023*s,6.84,-.21],[.023*s,6.84,-1.56],skin('fabric',0x00716d));
      for(let k=0;k<3;k++)box(0,5.23+.22*k,-.87,.064,.086,1.34,brass);
    }
  }else if(i===1){
    // Covered Bay Line stop, route panel and suspended bench.
    box(0,2.99,0,7.92,.23,2.62,black);
    box(0,2.91,1.23,7.8,.081,.106,light);
    box(0,.29,-1,7,.2,.15,brass);
    box(0,.49,-1,7,2.41,.098,skin('rail',0x76afb3));
    for(const x of [-3.53,-.72,3.53])box(x,-.13,-.91,.18,3.17,.18,black);
    box(-2.2,.33,-.76,2.21,2.46,.21,black);
    if(l){
      label(14,-2.2,1.94,-.64,2.15,.71);
      for(let k=0;k<5;k++)box(-2.19,.69+k*.21,-.639,1.85,.073,.042,k%2?light:brass);
      for(let k=0;k<5;k++)box(1.29,.56,-.61+.14*k,3.5,.092,.118,wood);
      for(const x of [-.29,2.87])box(x,-.12,-.31,.13,.68,.6,black);
      for(let k=0;k<18;k++)box(-3.57+k*.42,2.9,0,.22,.093,2.13,wood);
    }
  }else if(i===5){
    // Junction mast with signal hoods, bronze bands and a street blade.
    beam([0,-.22,0],[0,6.87,0],.18,black,8,.69);
    beam([0,6.64,0],[0,6.64,6.39],.124,black,7);
    beam([0,5.57,0],[0,6.56,2.57],.066,brass,5);
    box(0,5.05,4.57,.39,1.62,.67,black);
    box(0,6.65,2.17,.23,.68,2.89,skin('alloy',0x086550));
    box(0,6.65,2.17,.26,.12,2.41,ivory);
    if(l)for(let j=0;j<3;j++){
      const y=5.36+.5*j;
      beam([-.34,y,4.57],[.34,y,4.57],.213,black,8);
      for(const s of [-1,1]){
        const x=.29*s,pts=[];
        for(let k=0;k<8;k++)pts.push([x,y+.181*Math.cos(k*tt/4),4.57+.181*Math.sin(k*tt/4)]);
        for(let k=0;k<8;k+=2)face([x,y,4.57],pts[k],pts[k+1],pts[(k+2)%8],j?0x3b2b23:skin('lamp',0x36ffae));
      }
    }
  }else if(i===2)furniture.bench();
  else if(i===3)furniture.bin();
  else furniture.bollard();
}

// Each template and detail tier is shared by all instances. Rebuild the
// visible instance lists when the viewer moves, never the template meshes.
function bayLibrary(scene,drive){
  const labels=drive.maps.lettering=bayLettering(),groups=new Map();
  const mat=lt(0xffffff,.02,.74,{side:Ut,vertexColors:true});
  mat.customProgramCacheKey=()=>'bay-architecture';
  mat.onBeforeCompile=s=>bayShader(s,drive,labels);
  mat.envMapIntensity=1.24;
  const models={
    falls:[(kit,i,l)=>wildFalls(kit,i,l,drive.world.wild.lakes[i].drop),4650,830,225],hide:[wildHide,2660,450,148],
    launch:[(kit,i,l)=>wildRamp(kit,drive.world.wild.jumps[i],l),1480,367,139],
    rush:[wildReeds,495,187,69],winery:[wildVintner,3400,512,180],
    vines:[wildVines,1640,223,78],lookout:[wildLookout,3250,446,165],
    aircraft:[solPlane,3500,640,198],terminal:[solTerminal,4100,525,172],
    control:[solControl,5500,780,233],hangar:[solHangar,3200,480,178],
    runway:[solThreshold,2400,420,135],edgeLamp:[solEdge,950,245,90],
    boxStack:[solStack,2300,408,124],ship:[solShip,4900,760,258],
    crane:[solCrane,4600,680,213],dock:[solDock,2450,520,153],
    gantry:[solGantry,2400,530,159],shed:[solShed,2350,448,165],
    cortile:[parkArcade,2350,394,156],museum:[parkMuseum,4600,660,225],
    loggia:[parkLoggia,2400,500,165],fountain:[parkFountain,1850,390,148],
    salon:[parkSalon,1950,340,147],cypress:[parkCypress,1250,335,106],
    manor:[parkManor,1930,368,152],lodge:[parkLodge,2650,476,196],
    court:[parkCourt,1200,372,154],pin:[parkPin,720,300,123],
    rockery:[coastRockery,1150,332,121],gate:[coastGate,1600,340,126],
    resort:[coastResort,5150,590,194],estate:[coastEstate,2850,380,147],
    lido:[coastClub,1650,330,131],shade:[coastParasols,740,182,81],
    pier:[coastPier,3650,510,184],quay:[coastQuay,1600,400,118],
    yacht:[coastYacht,3100,484,193],span:[coastSpan,3800,640,250],
    club:[cityHotel,3900,510,186],portal:[cityPortal,4600,700,270],
    wheel:[cityWheel,4900,950,380],hall:[cityHall,4400,620,215],
    signal:[cityBlade,980,350,136],
    tower:[bayTower,6200,470,165],shop:[bayShop,2350,310,121],
    villa:[bayVilla,2550,340,148],garden:[bayPlanter,390,200,72],
    street:[bayStreetKit,580,250,90]
  };
  function place(kind,id,x,y,z,yaw,slope=0){
    drive.bayLight.building(kind,id,x,z,yaw);
    const key=kind+id;
    if(!groups.has(key))groups.set(key,{kind,id,items:[],meshes:[]});
    const matrix=new Ze().makeRotationY(yaw);matrix.elements[1]=slope;matrix.setPosition(x,y,z);
    groups.get(key).items.push({x,z,matrix,level:-1});
  }
  let u=Infinity,v=Infinity,look=Infinity;
  function update(x,z){
    const angle=bayViewAngle();
    if((x-u)**2+(z-v)**2<36&&Math.abs(look-angle)<.11)return;
    look=drive.live?angle:Infinity;
    const visible=expeditionView(drive,245,160);
    u=x;v=z;
    for(const {kind,id,items,meshes} of groups.values()){
      const [make,limit,mid,near]=models[kind];
      const reach=kind==='street'&&id>1&&id<5?245:kind==='tower'?9100:limit;
      // Preserve balcony lines on towers and detail on small streetside
      // fittings. Compare against the facade, not just the lot centre.
      const quality=.58+drive.profile.building/1600;
      const offset=kind==='tower'||kind==='resort'?40:kind==='ship'||kind==='terminal'?64:12;
      const full=near*quality+offset,medium=mid*quality+offset*2;
      for(const mesh of meshes)if(mesh)mesh.count=0;
      for(const p of items){
        const d=(p.x-x)**2+(p.z-z)**2;
        if(d>reach*reach||!visible(p.x,p.z,d)){p.level=-1;continue}
        const level=d<(full+(p.level===2?30:0))**2?2:d<(medium+(p.level>=1?51:0))**2?1:0;
        p.level=level;
        if(!meshes[level]){
          const mesh=new on(bayTemplate(make,id,level),mat,items.length);
          mesh.count=0;mesh.castShadow=mesh.receiveShadow=level>0;
          mesh.slots=[];meshes[level]=mesh;scene.add(mesh);
        }
        const mesh=meshes[level];
        const slot=mesh.count++;
        if(mesh.slots[slot]!==p){
          mesh.setMatrixAt(slot,p.matrix);
          mesh.slots[slot]=p;
          mesh.dirty=true;
        }
      }
      for(const mesh of meshes)if(mesh){
        mesh.visible=mesh.count!==0;
        if(mesh.visible&&(mesh.dirty||mesh.previousCount!==mesh.count)){
          if(mesh.dirty)bayUpload(mesh.instanceMatrix,mesh.count);
          mesh.computeBoundingSphere();
          mesh.previousCount=mesh.count;mesh.dirty=false;
        }
      }
    }
  }
  return {place,update,mat};
}

function solaraStreets(scene,drive,plant){
  const {world:w}=drive,lib=bayLibrary(scene,drive),contact=contactShade(scene,drive);
  const {ceil,floor,sin,cos}=Math;
  const footprint=drive.blockBox;
  // Only the local block and its neighbours participate in a placement
  // query. Reserve landmarks and stunt corridors before selling street lots.
  const occupied=new Map();
  function reserve(x,z,w,d,check=false){
    const a=x-w/2,b=x+w/2,c=z-d/2,e=z+d/2,keys=[];
    for(let i=floor(a/96);i<=floor(b/96);i++)for(let j=floor(c/96);j<=floor(e/96);j++){
      const key=i+512*j;
      if(!occupied.has(key))occupied.set(key,[]);
      const list=occupied.get(key);
      if(check&&list.some(o=>a<o.b&&b>o.a&&c<o.e&&e>o.c))return false;
      keys.push(list);
    }
    const rect={a,b,c,e};
    for(const list of keys)list.push(rect);
    return true;
  }
  const city=cityDistricts(scene,drive,lib,plant,reserve);
  coastalDistricts(drive,lib,plant,reserve,contact);
  suburbDistricts(drive,lib,plant,reserve,contact);
  freightDistricts(drive,lib,plant,contact);
  wildDistricts(drive,lib,plant,contact);
  function frontage(path,first,end,width){
    const start=path[first],length=path[end].s-start.s;
    if(length<19)return;
    const style=start.street,pearl=style==='pearl',civic=style==='civic';
    // Measure along the arc instead of stepping through spline indices.
    function station(dist,side){
      const s=start.s+dist;
      let i=first;
      while(i+1<end&&path[i+1].s<s)i++;
      const a=path[i],b=path[i+1],t=(s-a.s)/a.len;
      const h=a.h,y=nt(a.y,b.y,t)+.115,yaw=-h-side*tt/2;
      const at=r=>[nt(a.x,b.x,t)+side*cos(h)*(width+r),nt(a.z,b.z,t)+side*sin(h)*(width+r)];
      return {at,y,yaw,h};
    }
    for(const side of [-1,1]){
      const seed=floor(start.s/11)+(side<0?3:0)+(pearl?0:start.road*13),rand=oi(seed*415+132);
      const pitch=pearl?44:civic?55:40;
      const lots=floor((length-4)/pitch);
      const offset=(length-lots*pitch)/2;
      for(let j=0;j<lots;j++){
        const n=seed+j,dist=offset+pitch*(j+.5);
        const {at,y,yaw}=station(dist,side);
        const core=Math.abs(start.x)<800&&Math.abs(start.z)<790;
        const dice=rand(),high=civic&&dice<(core?.68:.31),hotel=!pearl&&!high&&dice>(civic?.83:.62);
        const depth=pearl?23:high?36:hotel?29:20;
        const size=pearl?36:high?46:hotel?36:29;
        const [x,z]=at(7.74+depth/2);
        const c=cos(yaw),s=sin(yaw);
        // Reject a plot if it straddles a road, steep grade or water edge.
        let clear=true;
        for(const u of [-.5,0,.5])for(const v of [-.5,0,.5]){
          const a=x+size*u*c+depth*v*s,b=z-size*u*s+depth*v*c;
          if(w.locate(a,b,y,2)||w.shore(a,b)<12||Math.abs(w.ground(a,b)-y)>2.2)clear=false;
        }
        if(!clear)continue;
        const ax=Math.abs(c),az=Math.abs(s);
        if(!pearl&&!reserve(x,z,size*ax+depth*az+2,size*az+depth*ax+2,true))continue;
        const id=pearl?n%4:floor(rand()*(high?6:hotel?5:8));
        lib.place(pearl?'villa':high?'tower':hotel?'club':'shop',id,x,y-.07,z,yaw);
        footprint(x,z,yaw,size,depth);
        contact.add(x,z,yaw,size/2,depth/2,2,.42,y);
        // A forecourt bay, parallel to the kerb. Reuse the generated traffic fleet.
        if((j+seed)%3===1){
          const car=station(dist+pitch*.24,side),[a,b]=car.at(4.72);
          drive.parked.push({x:a,z:b,y:car.y,h:car.h+(side<0?tt:0),paint:n%12});
          footprint(a,b,-car.h,1.94,4.43);
        }
      }
      const count=Math.max(1,Math.round(length/(pearl?22:26))),gap=length/count;
      if(!pearl&&length>72){
        const {at,y,yaw}=station(side>0?2.2:length-2.2,side);
        const [x,z]=at(1.21);
        if(!w.locate(x,z,null,.6)){
          lib.place('street',5,x,y,z,yaw);
          drive.block(x,z,.21);
        }
      }
      for(let k=0;k<count;k++){
        const n=k+seed,d=(k+(side>0?.57:.43))*gap+(rand()-.5)*1.67;
        if(d<8.5||d>length-8.5)continue;
        function prop(dist,r,kind,id,a,b){
          const {at,y,yaw}=station(dist,side),[x,z]=at(r);
          if(w.locate(x,z,null,Math.max(a,b)*.5+.24,start.road))return;
          lib.place(kind,id,x,y,z,yaw);
          footprint(x,z,yaw,a,b);
          contact.add(x,z,yaw,a/2,b/2,.54,.54,y);
        }
        const {at,y}=station(d-4.5,side),[x,z]=at(1.22);
        plant(x,z,(pearl?.74:.88)+.31*rand(),n%2,y);
        if(n%2===0)prop(d+5,.74,'street',0,.47,.47);
        else if(!pearl&&n%5===1)prop(d+5,.98,'signal',civic?0:1,.6,1.4);
        if(!pearl&&n%6===2)prop(d+.86,1.67,'street',1,7.2,1.94);
        else if(!pearl&&n%3===1){
          prop(d,1.09,'street',2,1.96,.55);
          prop(d+2.04,1.06,'street',3,.58,.58);
        }else prop(d,1.1,'garden',n%2,5.4,1.63);
        if(!pearl)for(const dir of [-1,1])prop(d+dir*8.2,.73,'street',4,.22,.22);
      }
    }
  }
  for(const {path,width} of w.roads){
    for(let i=0;i<path.length-1;i++){
      if(!path[i].walk||path[i].street==='shore'||path[i].street==='west')continue;
      const first=i;
      while(path[i]?.walk)i++;
      frontage(path,first,i,width);
    }
  }
  city.courtyards();
  bayInfill(drive,lib,plant,reserve,contact);
  return (x,z)=>{lib.update(x,z);contact.update(x,z);city.update(x,z)};
}

// Complete the open approaches between the original district boundaries.
// Roadside groups turn toward the lane. Leave the river, stunt landings,
// airfield, golf greens and port working areas open.
function bayInfill(drive,lib,plant,reserve,contact){
  const {world:w}=drive,rand=oi(314918),{abs,cos,sin,floor}=Math;
  function protectedLand(x,z){
    return x< -3900&&z>1100&&z<2330||x>3040&&z<2090||
      z< -2230||z>3060||x< -5520||
      w.garages.some(g=>x>g.x-85&&x<g.exit+95&&abs(z-g.z)<90);
  }
  const corridors=new Set(['Marina Way','Breakwater','Canal Walk','Gallery Walk',
    'River Avenue','Beach Access','Banyan Lane','S2 · Meridian','S1 · Orbital','Villa Verde']);
  for(const road of w.roads){
    if(!corridors.has(road.name))continue;
    for(const side of [-1,1]){
      let next=50+rand()*80;
      for(const p of road.path){
        if(p.s<next||p.bridge||p.tube||p.high||p.junction<.95)continue;
        next=p.s+62+rand()*38;
        const r=(road.width+(p.street?38:48)+rand()*12)*side;
        const x=p.x+r*cos(p.h),z=p.z+r*sin(p.h),yaw=-p.h-side*tt/2;
        if(protectedLand(x,z)||w.shore(x,z)<64||!drive.vacant(x,z,34))continue;
        const city=x> -3100&&x<1790,waterfront=x>1650||z>2100;
        const kind=city&&abs(x)<1490&&z<900&&rand()<.28?'tower':
          waterfront&&rand()<.41?'club':city&&rand()<.58?'shop':'villa';
        const [a,b,count]={tower:[46,36,6],shop:[29,20,8],club:[36,29,5],villa:[36,23,4]}[kind];
        const c=cos(yaw),s=sin(yaw),h=w.ground(x,z);
        if(h<3||abs(p.y-h)>2)continue;
        let clear=true,top=h;
        for(let i=-3;i<=3;i++)for(let j=-2;j<=2;j++){
          const u=x+8*i*c+11*j*s,v=z-8*i*s+11*j*c,y=w.ground(u,v);
          if(abs(y-h)>.68||w.locate(u,v,null,9))clear=false;
          top=Math.max(y,top);
        }
        const span=58*(abs(c)+abs(s));
        if(!clear||!reserve(x,z,span,span,true))continue;
        lib.place(kind,floor(rand()*count),x,top-.16,z,yaw);
        drive.blockBox(x,z,yaw,a,b);
        contact.add(x,z,yaw,a/2,b/2,2,.39);
        for(const sign of [-1,1]){
          const u=x+sign*25*c,v=z-sign*25*s;
          plant(u,v,.86+.45*rand(),waterfront?1:2);
          plant(u+s*17,v+c*17,.81+.22*rand(),0);
        }
      }
    }
  }
  // Broken stands of tall shade trees with a lower palm layer rather
  // than a uniform grid. Each trunk has its own road and collision check.
  for(let i=0;i<1850;i++){
    const x=rand()*8850-5690,z=rand()*5300-2230;
    if(protectedLand(x,z)||w.paving(x,z)||w.shore(x,z)<24||!drive.vacant(x,z,26))continue;
    const type=z>2040?floor(rand()*2):[2,3,5][i%3],n=4+floor(rand()*8);
    for(let j=0;j<n;j++){
      const r=13*Math.sqrt(j),a=j*2.4+x;
      const u=x+r*cos(a),v=z+r*sin(a)*.78;
      if(protectedLand(u,v)||w.paving(u,v)||w.ground(u,v)<2.3||w.locate(u,v,null,14)||
         !drive.vacant(u,v,8)||!reserve(u,v,11,11,true))continue;
      plant(u,v,.68+rand()*.72,j%4===1?i%2:type);
    }
  }
}
