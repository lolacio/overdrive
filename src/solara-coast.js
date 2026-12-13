// The same ten-metre samples drive beach contact, the atlas and underwater
// colour. A single depth texture avoids rendering the entire city twice.
function solaraSea(scene,w,drive){
  const canvas=document.createElement('canvas'),n=w.stride;
  canvas.width=canvas.height=n;
  const ctx=canvas.getContext('2d'),pixels=ctx.createImageData(n,n);
  for(let k=0;k<w.height.length;k++){
    const level=w.lakeLevel(k%n*w.step-w.edge,Math.floor(k/n)*w.step-w.edge);
    pixels.data[4*k]=pe((level+2-w.height[k])/24)*255;
    pixels.data[4*k+3]=255;
  }
  ctx.putImageData(pixels,0,0);
  const depth=drive.maps.seabed=new _s(canvas);depth.flipY=false;
  const mat=lt(0xffffff,.16,.144);
  mat.envMapIntensity=1.55;
  mat.onBeforeCompile=s=>{
    Object.assign(s.uniforms,{seabed:{value:depth},tide:drive.time,dusk:drive.light});
    s.vertexShader='varying float vWaterY;varying vec2 waterXZ;\n'+s.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\n vWaterY=modelMatrix[3].y; waterXZ=(modelMatrix*vec4(position,1.)).xz;');
    s.fragmentShader='varying float vWaterY;varying vec2 waterXZ; uniform sampler2D seabed;uniform float tide,dusk;\n'+er+'\n'+s.fragmentShader
      .replace('#include <color_fragment>',`
        vec2 st=waterXZ,uv=st/12010.+.5;
        float depth=texture2D(seabed,uv).r*24.-2.;
        float distanceOut=length(vViewPosition);
        float nearSea=1.-smoothstep(90.,700.,distanceOut);
        float t=tide*.61;
        float m=noise2(st*vec2(.092,.49)+t*.45);
        float n=noise2(st*vec2(.66,.21)-t*.53+m*.51);
        float detail=noise2(st*vec2(2.,3.4)+vec2(-t,t)+n);
        float wave=sin(depth*9.-t*2.7+m*4.+n);
        float foam=(1.-smoothstep(.08,.73,depth+.15*wave))*(.42+.58*detail);
        float shoal=noise2(st*.019+m*.12);
        vec3 lagoon=mix(vec3(.098,.81,.72),vec3(.007,.38,.405),smoothstep(0.,8.,depth+shoal*2.));
        lagoon=mix(lagoon,vec3(.008,.097,.21),smoothstep(6.,23.,depth+shoal*3.));
        diffuseColor.rgb=mix(lagoon*(.8+.24*shoal+.19*n),vec3(.95,.99,1.),foam*nearSea);
      `).replace('#include <normal_fragment_maps>',`
        #include <normal_fragment_maps>
        vec2 ripple=vec2(n-.5,m-.5)+vec2(detail-.5)*.47;
        vec3 seaN=normalize(vec3(ripple.x*(.05+.27*nearSea),1.,ripple.y*(.07+.43*nearSea)));
        normal=normalize(mat3(viewMatrix)*seaN);
      `).replace('#include <emissivemap_fragment>',`
        #include <emissivemap_fragment>
        vec3 ray=reflect(normalize(vec3(st.x,vWaterY,st.y)-cameraPosition),seaN);
        float glint=pow(max(0.,dot(ray,normalize(vec3(-64.,72.,-112.)))),360.);
        float horizon=pow(1.-clamp(ray.y,0.,1.),4.);
        totalEmissiveRadiance+=(1.-dusk)*(vec3(1.,.88,.66)*glint*2.4+vec3(.038,.25,.265)*horizon);
        totalEmissiveRadiance+=diffuseColor.rgb*(.1+dusk*.047);
      `);
  };
  const ocean=Xt(scene,new mn(36000,36000),mat);
  ocean.rotation.x=-tt/2;ocean.receiveShadow=true;
  for(const l of w.wild.lakes){
    const lake=Xt(scene,new mn(l.rx*2.4,l.rz*2.4),mat);
    lake.rotation.x=-tt/2;lake.position.set(l.x,l.y,l.z);lake.receiveShadow=true;
  }
}

// Fluted, curved oceanfront towers. The hotel wings can step back
// independently so the roofline changes as you round the promenade.
function coastResort(kit,i,l){
  const {box,face,beam,label,panel}=kit;
  const {ivory,brass,wood,metal,glass,stone,black,light}=bayFinish;
  const finish=stone([0xffecd1,0xe8f2f1,0xf7cbbb,0xf1e7d8,0xd6e1dc][i]);
  const pane=glass([0x498d97,0x427a9a,0x619fa5,0x6e7f85,0x379fa3][i]);
  const glow=skin('lamp',[0xffd68a,0x73f7ed,0xffab86,0xffe5b3,0x96ecff][i]);
  const logo=[5,7,2,8,9][i],levels=[18,28,11,23,15][i];
  const trim=i%2?metal(0xb8cdd3):brass;
  // Rounded perimeter of a single wing. Shared vertex positions keep the
  // rail, fascia and glass aligned around both curved ends.
  function wing(x,z,w,d,floors,base){
    const steps=l===2?6:3,r=Math.min(w,d)*.39;
    const perimeter=[];
    for(let j=0;j<4;j++)for(let k=0;k<=steps;k++){
      const a=(j+k/steps)*tt/2;
      const u=x+(j===0||j===3?1:-1)*(w/2-r),v=z+(j<2?1:-1)*(d/2-r);
      perimeter.push((y,b)=>[u+Math.cos(a)*(r+b),y,v+Math.sin(a)*(r+b)]);
    }
    const ring=(y,h,b,col,cap=false)=>{
      let a=perimeter.at(-1);
      for(const q of perimeter){
        face(a(y,b),a(y+h,b),q(y+h,b),q(y,b),col);
        if(cap)face(a(y+h,b),q(y+h,b),q(y+h,-.12),a(y+h,-.12),col);
        a=q;
      }
    };
    const roof=base+floors*4.4;
    ring(base,roof-base,0,pane);
    for(let j=1;j<floors;j+=l?1:4){
      const y=base+j*4.4;
      const balcony=1.28+.42*Math.sin(j*.81+i);
      ring(y-.33,.44,balcony,finish,l===2);
      if(l===2){
        ring(y+.11,.84,balcony-.08,skin('rail',0x6bb8bd));
        ring(y+.95,.077,balcony,trim);
      }
    }
    ring(roof-.43,1.26,1.8,finish,true);
    ring(roof-.54,.18,1.81,glow);
    box(x,roof-.53,z,w-4.3,.83,d-4.3,finish);
    box(x,roof,z,w*.61,3.2,d*.59,pane);
    box(x,roof+3.2,z,w*.67,.56,d*.64,finish);
    for(const s of [-1,1]){
      const u=x+s*(w*.5-r);
      box(u,base,z+d/2+.56,1.32,roof-base+2,2.18,finish);
      box(u,base,z+d/2+1.69,.21,roof-base+1,.12,glow);
    }
  }
  box(0,-6,0,80,6.32,48,finish);
  box(0,.32,-4,75,8.3,32,pane);
  box(0,8.62,-3,80,1.28,36,finish);
  if(i===0||i===3){
    for(const s of [-1,1])wing(20*s,-4,33,25,levels+(s>0?3:-4),9.9);
    for(const f of [4,levels-7]){
      box(0,9.9+4.4*f,-3,13,6.5,11,pane);
      box(0,9.9+4.4*f,-3,13,.45,11.5,trim);
    }
  }else{
    wing(0,-4,71,26,Math.ceil(levels*.43),9.9);
    wing(i===1?-9:i===2?11:0,-4,i===4?49:39,22,Math.floor(levels*.57),9.9+Math.ceil(levels*.43)*4.4);
  }
  // Porte-cochère, lit recesses, fluted bronze screens and valets' desks.
  box(0,6.82,17,29,1.05,13,finish);
  box(0,6.68,17,29.1,.15,13.1,glow);
  box(0,6.9,23.6,18,3.1,.39,black);
  label(logo,0,7,23.82,16.9,2.9);
  for(const s of [-1,1]){
    box(28*s,.32,13,17,7.2,4,finish);
    box(28*s,.34,15.05,14,6.65,.28,wood);
    for(const z of [14,21.7])beam([12*s,.31,z],[12*s,6.72,z],.61,trim,l?12:5,.75);
    if(l){
      for(let k=-5;k<=5;k++)box(28*s+k*1.17,.34,15.36,.32,6.61,.53,trim);
      box(28*s,.35,17,16,.76,2,finish);
      box(28*s,1.11,17,15.5,1.18,1.65,skin('leaf',0x40794b));
      for(const x of [9,15,18])box(s*x,.34,12.36,.29,8.29,.94,trim);
      box(9.8*s,.32,19.7,2.4,1.13,1.13,wood);
      box(9.8*s,1.45,19.7,2.55,.13,1.35,finish);
    }
  }
  if(l===2){
    for(let j=-17;j<=17;j++)box(j*.74,6.56,17.1,.28,.14,10.97,wood);
    for(let j=-2;j<=2;j++)box(2.37*j,.34,12.3,.12,5.78,.14,trim);
    for(const z of [22,23,24])box(0,.18-(z-22)*.11,z,19,.14,1,ivory);
    for(const x of [-6,-3,0,3,6])beam([x,6.52,20],[x,6.42,20],.28,light,10);
  }
}

function coastParasols({face,box,beam},i,l){
  const {wood,ivory,brass}=bayFinish;
  const linen=skin('fabric',0xfff5df),stripe=skin('fabric',[0x038782,0xf26651,0x285785][i]);
  const at=(k,r,y)=>[Math.sin(k*tt/6)*r,y,Math.cos(k*tt/6)*r];
  beam([0,-.94,0],[0,3.6,0],.084,wood);
  for(let k=0;k<12;k++){
    const a=at(k,2.36,2.51),b=at(k+1,2.36,2.51),fabric=k%2?stripe:linen;
    face(at(k,.045,3.37),a,b,at(k+1,.045,3.37),fabric);
    face(a,at(k,2.36,2.27),at(k+1,2.36,2.27),b,fabric);
    if(l===2)beam([0,2.81,0],a,.024,brass);
  }
  for(const s of [-1,1]){
    const x=s*1.28;
    box(x,.23,.5,1.06,.13,2.57,wood);
    box(x,.36,.8,1,.16,1.92,linen);
    if(l){
      for(const u of [-.41,.41]){
        box(x+u,-.58,.48,.08,.85,2.28,wood);
        beam([x+u,.37,-.09],[x+u,.95,-.8],.069,wood);
      }
      face([x-.49,.52,-.13],[x+.49,.52,-.13],[x+.49,1,-.76],[x-.49,1,-.76],linen);
      box(x,.53,1.19,1.01,.04,.51,stripe);
    }
  }
  if(l===2)box(0,.43,.68,.65,.105,.65,ivory);
}

// Low terraces preserve the view across the pools to the channel.
function coastClub(kit,i,l){
  const {box,beam,face,label}=kit;
  const {wood,ivory,brass,black,glass,light,pool}=bayFinish;
  const accent=skin('fabric',[0x038782,0xef845e,0x284e72][i]);
  box(0,-4.7,0,45,4.94,27,ivory);
  box(-10,.24,-1,23,.12,23,wood);
  box(-15,.36,-1,11,4.8,18,glass(0x287377));
  box(-11,5.16,-1,23,.42,22,wood);
  box(-11,5.58,-1,23.3,.26,22.3,ivory);
  for(const z of [-11,9]){
    box(-11,4.43,z,22.6,.78,.16,accent);
    for(const x of [-20,-10,-1])box(x,.36,z,.29,4.81,.29,brass);
  }
  label([7,5,9][i],-11,4.53,10.24,13,1.95);
  box(11,.24,-2,19,.52,21,pool);
  box(11,.24,-12.54,19,.56,.1,skin('rail',0x33deec));
  for(const x of [1.4,20.6])box(x,.24,-2,.35,.61,21,ivory);
  box(11,.24,8.53,19,.6,.42,ivory);
  if(!l)return;
  for(let k=0;k<9;k++)box(-21.5+k*2.65,5.84,-1,.24,.21,22,brass);
  for(const z of [-7,-2,3,7])for(const x of [-7.4,-2.9]){
    beam([x,.36,z],[x,1.05,z],.13,brass);
    box(x,1.05,z,1.72,.11,1.21,ivory);
    for(const s of [-1,1]){
      box(x,.36,z+s,.84,.47,.62,wood);
      box(x,.83,z+1.24*s,.84,.51,.14,accent);
    }
    if(l===2){
      beam([x,4.37,z],[x,5.21,z],.029,black);
      beam([x,4.06,z],[x,4.43,z],.37,light,8,.42);
      for(const s of [-1,1])box(x,1.16,z+s*.31,.4,.023,.24,accent);
    }
  }
  for(const x of [5,11,17]){
    box(x,.24,11,4.68,.37,1.64,wood);
    box(x,.61,11,4.61,.2,1.61,ivory);
    box(x-1.87,.81,11,.7,.23,1.41,accent);
  }
  for(const s of [-1,1])box(s*22,.24,0,.17,.99,26,brass);
  box(0,.24,-13.21,44,.074,.19,light);
}

function coastEstate(kit,i,l){
  const {box,beam,panel,label}=kit;
  const {wood,stone,brass,glass,light,black,pool,ivory}=bayFinish;
  const facade=stone([0xfff5dc,0xcac4b6,0xf0d2bf,0xdde6e0][i]);
  const pane=glass([0x397c88,0x42697b,0x608487,0x347b77][i]);
  box(0,-5,0,74,5.31,54,facade);
  box(0,.31,-1,63,5.24,26,pane);
  box(0,5.55,-1,67,.68,29,facade);
  const side=i%2?-1:1;
  for(const s of [-1,1]){
    const x=s*20;
    box(x,.31,11,20,5.22,13,facade);
    box(x,5.53,11,22,.74,15,facade);
    box(x,6.27,0,20,4.5,23,pane);
    box(x,10.77,0,23,.61,26,facade);
    box(x,10.66,12.7,22.8,.12,.29,light);
    box(x,.36,17.54,17,3.97,.19,wood);
    if(l){
      for(let j=-7;j<=7;j++)box(x+j*1.1,.38,17.68,.078,3.94,.18,black);
      box(x,4.58,17.7,17,.091,.14,light);
      box(x,6.27,18.1,21,1.07,.12,skin('rail',0x5b9caa));
      box(x,7.34,18.1,21,.096,.17,brass);
      for(const d of [-1,1])box(x+d*9,6.26,14,.39,4.53,6,wood);
    }
  }
  box(0,6.23,1,21,4.57,20,pane);
  box(0,10.8,1,22,.58,23,facade);
  box(10*side,11.38,-2,31,4.52,17,pane);
  box(10*side,15.9,-2,35,.69,21,facade);
  box(-6*side,.31,13,4.5,12,6,facade);
  box(0,5.35,16,21,.41,10,wood);
  box(0,.35,12.11,6,4.96,.38,wood);
  for(const x of [-8,8])beam([x,.31,19],[x,5.35,19],.28,brass,8);
  if(l){
    for(let j=-6;j<=6;j++)box(j*.96+10*side,11.39,7,.19,4.54,2.6,wood);
    for(const x of [-.4,.4])box(x,1.61,12.37,.12,2.22,.12,brass);
    for(const z of [-20,22])for(const s of [-1,1]){
      box(30*s,.31,z,12,1.21,5,skin('leaf',0x34704a));
      box(30*s,.31,z+2.55,12,.72,.39,facade);
    }
    for(const x of [-21,-14,14,21]){
      box(x,.31,24,.64,1.31,.64,black);
      box(x,1.62,24,.64,.19,.64,light);
    }
  }
  box(0,.31,-21,40,.48,10,pool);
  box(0,.31,-26,40,.5,.09,skin('rail',0x38d6df));
  for(const s of [-1,1])box(20*s,.31,-21,.37,.53,10,ivory);
}

// Hull stations run from the swim platform towards a raked bow (+Z).
// Different beams and deck plans distinguish a sport cruiser and two yachts.
function coastYacht({face,beam,box},i,l){
  const {ivory,wood,metal,black,light,brass}=bayFinish;
  const hull=metal([0xfdfaf1,0x24445e,0xb1cdd0][i]),porcelain=metal(0xf7f4ea);
  const glass=skin('rail',0x35647a),scale=[1,.81,.57][i];
  const p=(x,y,z)=>[x*scale,y*scale,z*scale];
  const part=(x,y,z,w,h,d,c)=>box(...p(x,y,z),w*scale,h*scale,d*scale,c);
  const tube=(a,b,r,c)=>beam(p(...a),p(...b),r*scale,c,6);
  const keel=[[-24,4.4,0],[-21,5.66,0],[-12,6,0],[3,6,0],[12,5.2,.28],[19,3.26,.87],[24,.06,1.45]];
  function belt(y,w,shift,Y,W,S,c){
    for(const s of [-1,1])for(let k=1;k<keel.length;k++){
      const point=([z,b,r],t,a,u)=>p(s*b*a,t+r,z+u);
      const a=keel[k-1],b=keel[k];
      face(point(a,y,w,shift),point(b,y,w,shift),point(b,Y,W,S),point(a,Y,W,S),c);
    }
  }
  belt(-1.6,.68,-2,.28,.89,-1.36,black);
  belt(.28,.89,-1.36,2.14,.98,-.4,hull);
  belt(2.14,.98,-.4,2.72,1,0,glass);
  belt(2.72,1,0,3.35,1,.18,porcelain);
  belt(3.35,1,.18,3.35,0,.18,wood);
  part(0,.72,-24,8.8,.46,4,wood);
  // Wrap-around smoked windshields with swept sides and cantilevered roofs.
  const decks=i===2?1:2;
  for(let j=0;j<decks;j++){
    const y=3.35+j*3.1,w=4.96-j*.92,z=11-j*6;
    part(0,y,-4-j*3,w*2,.69,29-j*6,porcelain);
    part(0,y+.69,-6-j*3,w*1.86,2.03,25-j*6,glass);
    for(const s of [-1,1]){
      const x=w*s;
      face(p(x,y+.69,-17),p(x,y+.69,z),p(x*.83,y+2.72,z-4),p(x*.83,y+2.72,-16),glass);
      tube([x,y+.69,z],[x*.83,y+2.72,z-4],.14,porcelain);
      if(l)for(const a of [-16,-9,-2])tube([x,y+.65,a],[x*.83,y+2.77,a+2],.13,porcelain);
    }
    face(p(-w,y+.69,z),p(w,y+.69,z),p(w*.83,y+2.72,z-4),p(-w*.83,y+2.72,z-4),glass);
    part(0,y+2.72,-6-j*3,2*w+.58,.38,27-j*6,porcelain);
    if(l)part(0,y+2.63,-6-j*3,2*w+.43,.09,27-j*6,light);
  }
  const y=3.35+3.1*decks;
  for(const s of [-1,1])tube([3*s,y,-8],[1.72*s,y+3.7,-11],.49,porcelain);
  part(0,y+3.54,-11,5.8,.26,2.7,porcelain);
  tube([0,y+3.8,-11],[0,y+8,-11],.093,black);
  if(!l)return;
  for(const s of [-1,1]){
    tube([s*1.4,y+3.8,-11],[s*1.4,y+4.8,-11],.71,porcelain);
    part(s*1.4,y+4.74,-11,1.08,.23,1.08,porcelain);
    let last;
    for(const [z,b,r] of keel){
      const a=[s*b,4.34+r,z];
      tube([s*b,3.33+r,z],a,.054,porcelain);
      if(last)tube(last,a,.054,porcelain);
      last=a;
    }
    for(let k=-5;k<=2;k++)part(s*5.77,1.31,k*2,.1,.42,1.26,glass);
    for(let j=0;j<6;j++)part(s*3.56,1.09+j*.37,-24.2+j*.48,1.55,.15,.65,porcelain);
    part(2.4*s,3.37,14.5,3,.68,4.62,ivory);
    part(2.4*s,4,12.63,3,.37,.87,brass);
  }
}

function coastPier({box,beam},i,l){
  const {ivory,black,wood,brass,light}=bayFinish;
  if(i===0){
    // Marina fingers are centred at sea level, with a sloping gangway.
    box(0,.73,-26,4,.54,52,wood);
    for(const s of [-1,1])for(let k=0;k<=5;k++){
      const z=-1-10*k;
      beam([s*1.89,-2,z],[s*1.89,1.87,z],.23,black,7);
      if(l)box(s*1.89,1.87,z,.41,.13,.41,light);
    }
    return;
  }
  // Painted daymark on Beacon Point, with a double gallery and lantern.
  beam([0,-5,0],[0,32,0],8.2,ivory,16,.56);
  for(const y of [8,21])beam([0,y,0],[0,y+5,0],8.2-(y+5)*.097+.09,skin('plaster',0xdb5543),16,.92);
  for(const y of [31,35]){
    box(0,y,0,11.4,.72,11.4,black);
    if(l)for(const s of [-1,1])for(const k of [-5,5]){
      beam([k,y+.72,s*5],[k,y+2,s*5],.09,black);
      beam([k,y+2,s*5],[-k,y+2,s*5],.1,brass);
      beam([k,y+2,s*5],[k,y+2,-s*5],.1,brass);
    }
  }
  beam([0,31,0],[0,35,0],4,ivory,16);
  beam([0,35.7,0],[0,41,0],3.36,light,16);
  beam([0,41,0],[0,45,0],5.12,black,16,.08);
  beam([0,45,0],[0,49,0],.18,brass);
  if(l)for(let k=0;k<12;k++){
    const x=Math.cos(k*tt/6)*3.33,z=Math.sin(k*tt/6)*3.33;
    beam([x,35.7,z],[x,41,z],.14,black);
  }
}

// Suspended pearl-white bowstrings. Four anchors sit outside the crash
// barriers. All distances are relative to the tangent at mid-channel.
function coastSpan({beam},i,l){
  const {ivory,brass,light}=bayFinish;
  for(const s of [-1,1]){
    const pt=t=>[s*(17-2*Math.sin(t*tt)),1+37*Math.sin(tt*t),t*164-82];
    for(let k=0;k<20;k++){
      const a=pt(k/20),b=pt((k+1)/20);
      beam(a,b,1.14,ivory,l?8:4);
      if(k)beam(a,[s*15,-1,a[2]],.14,brass);
      else for(const z of [-82,82])beam([17*s,-12,z],[17*s,2,z],1.84,ivory,8);
      if(l)beam(a.map((x,j)=>j?x:x-s*1.12),b.map((x,j)=>j?x:x-s*1.12),.11,light);
    }
    beam([s*15,-1,-82],[s*15,-1,82],1.07,ivory);
  }
  for(const k of [3,6,9,12,15,17]){
    const y=1+37*Math.sin(tt*k/20),z=k*8.2-82;
    beam([-16,y,z],[16,y,z],.35,brass);
  }
}

function coastQuay({box,beam},i,l){
  const {stone,wood,brass,ivory,light,black}=bayFinish;
  box(0,-8,0,40,8,8,stone(0xe5d4bc));
  box(0,-.38,-3.66,40,.52,.68,ivory);
  for(const x of [-18,-12,12,18]){
    box(x,-.06,-3.33,.23,1.22,.23,black);
    if(l)box(x,1.16,-3.33,.24,.14,.24,light);
  }
  for(const s of [-1,1]){
    for(const y of [.42,1.08])beam([20*s,y,-3.33],[2*s,y,-3.33],.058,brass);
    box(2*s,0,-3.33,.21,1.18,.21,black);
    beam([2*s,1.1,-3.33],[2*s,-3.81,-17.1],.078,brass);
    if(l)for(let k=1;k<7;k++)box(s*2,-k*.81,-3.33-2.28*k,.11,1.1,.11,brass);
  }
  for(let j=0;j<14;j++)box(0,-.35*(j+1),-4.5-j,4,.38,1.03,wood);
}

function coastalDistricts(drive,lib,plant,reserve,contact){
  const w=drive.world,{sin,cos,abs,floor}=Math,rand=oi(43811);
  const put=lib.place;
  function solid(kind,i,x,y,z,yaw,width,depth){
    put(kind,i,x,y,z,yaw);
    drive.blockBox(x,z,yaw,width,depth);
    contact.add(x,z,yaw,width/2,depth/2,1.4,.42,y);
  }
  function garden(x,z,r,count){
    for(let j=0;j<count;j++){
      const yaw=j*2.4+rand(),d=(.35+rand()*.65)*r,u=x+cos(yaw)*d,v=z+sin(yaw)*d;
      const y=w.ground(u,v);
      if(y<1.55||w.locate(u,v,y,10)||!reserve(u,v,4,4,true))continue;
      plant(u,v,.61+rand()*.71,j%2,y);
      if(j%3===1&&z<3740)put('garden',j%2,u,y-.14,v,yaw);
    }
  }
  // Deep-water slips and a continuous limestone seawall.
  for(let k=0;k<9;k++){
    const x=1570+40*k;
    solid('quay',0,x,5.91,3899,0,40,8);
    put('pier',0,x,0,3882,0);
    for(const s of [-1,1])put('yacht',(k+(s===1?2:0))%3,x+s*9.6,0,3853+rand()*4,s===1?tt:0);
  }
  for(const [index,[x,z,r]] of w.islets.entries()){
    const approach=w.paths[118+index];
    const gate=approach.find(p=>p.bridge&&Math.hypot(p.x-x,p.z-z)<r+50);
    if(gate)put('gate',0,gate.x,gate.y,gate.z,-gate.h);
    solid('estate',x>2000?1:x<0?2:0,x,Math.max(6.97,w.ground(x,z)+.33),z,-tt/2,74,54);
    reserve(x,z,57,76);
    for(let j=0;j<12;j++)garden(x+cos(j*tt/6)*55,z+sin(j*tt/6)*55,13,7);
  }
  for(const x of [1585,2500,3648]){
    const a=w.nearest(x,5250,w.coast);
    put('span',0,a.x,a.y,a.z,-a.h);
  }
  solid('pier',1,4610,w.ground(4610,5530),5530,0,15,15);
  reserve(4610,5530,27,27);
  // Offshore anchorage. Sample the bow, stern and beam to avoid beaching
  // a hull on the irregular shoals or placing one inside a bridge.
  for(let k=0;k<300;k++){
    const x=rand()*9300-4400,z=3660+rand()*2300;
    if(w.ground(x,z)>-5||!reserve(x,z,138,130,true))continue;
    let clear=true;
    for(const a of [-34,-17,0,17,34])for(const b of [-34,-17,0,17,34])
      if(w.ground(x+a,z+b)>-.9||w.locate(x+a,z+b,null,9))clear=false;
    if(clear)put('yacht',k%3,x,0,z,rand()*zn);
  }
  function offset(p,r){return [p.x+cos(p.h)*r,p.z+sin(p.h)*r]}
  const parcels={resort:[80,48,5],estate:[74,54,4],lido:[45,27,3],club:[36,29,5],villa:[36,23,4],shop:[29,20,8]};
  function lot(p,side,r,kind,seed){
    const [width,depth,n]=parcels[kind],yaw=-p.h-side*tt/2;
    const [x,z]=offset(p,side*(r+8+depth/2));
    const c=cos(yaw),s=sin(yaw);
    for(const u of [-.5,-.25,0,.25,.5])for(const v of [-.5,0,.5]){
      const a=x+c*u*width+s*v*depth,b=z-s*u*width+c*v*depth;
      const y=w.ground(a,b);
      if(w.locate(a,b,p.y,6)||y<.24||y-p.y>(kind==='resort'?5.5:2.73)||p.y-y>(kind==='lido'?4.4:3.3))return;
    }
    const a=abs(c)*width+abs(s)*depth,b=abs(c)*depth+abs(s)*width;
    if(!reserve(x,z,a+.6,b+.6,true))return;
    const y=p.y+(kind==='lido'?-.09:kind==='estate'||kind==='resort'?-.15:.02);
    solid(kind,seed%n,x,y,z,yaw,width,depth);
    if(kind==='estate'||kind==='resort'){
      for(const sign of [-1,1]){
        const u=x+sign*c*(width/2+5),v=z-sign*s*(width/2+5);
        garden(u,v,5,3);
      }
    }
    return true;
  }
  // Palms and flowering limestone beds border the tunnel mouths.
  for(const p of w.paths[w.coast])if(p.reef&&floor(p.s/6)%3===0){
    const [x,z]=offset(p,-24);
    garden(x,z,8,4);
  }
  const streets=w.roads.filter(r=>r.path.some(p=>p.street==='shore'));
  // First allocate the front row. Keep the sea side low and intermittent,
  // with two-tone parasols and deck chairs between the pool terraces.
  for(const road of [w.roads[w.seafront],w.roads[w.quay],...streets.filter(r=>r.id!==w.seafront&&r.id!==w.quay)]){
    const {id,name,path,width}=road;
    const palm=id===w.seafront,basin=id===w.quay;
    const residential=['Private Drive','Pearl Crescent','Pearl Causeway','Cape Loop','Beacon Point'].includes(name);
    const access=name==='Beach Access';
    for(const side of [-1,1]){
      const sea=palm&&side===1;
      const pitch=sea?167:palm?106:basin?73:residential?100:access?55:79;
      let next=pitch*.45,seed=id*3+(side===1?7:0);
      for(const p of path){
        if(p.s<next||!p.walk||p.street!=='shore')continue;
        next=p.s+pitch*(.9+rand()*.18);seed++;
        if(basin&&side<0||id>=118&&id<=120||abs(p.x)<62&&palm)continue;
        const kind=sea||basin?'lido':palm?'resort':residential?'estate':access?'shop':
          seed%5===0?'resort':seed%3?'club':'shop';
        if(!lot(p,side,width,kind,seed)&&!sea&&!basin)lot(p,side,width,residential?'villa':'shop',seed);
      }
      let kerb=3,group=0;
      for(let j=0;j<path.length;j++){
        const p=path[j];
        if(!p.walk||p.street!=='shore'||p.s<kerb||p.junction<1)continue;
        kerb=p.s+(palm?17:residential?21:23);group++;
        const yaw=-p.h-side*tt/2;
        const [x,z]=offset(p,side*(width+1.21)),y=p.y+.114;
        if(palm&&abs(x)<21||w.locate(x,z,y,4,id))continue;
        if(group%3===0)solid('street',0,x,y,z,yaw,.42,.42);
        else if(!(basin&&side<0&&group%2))plant(x,z,(palm?1.02:.78)+rand()*.28,group%2,y);
        const q=path[j+1];
        if(q?.walk&&!w.locate(q.x,q.z,q.y,12,id)){
          const [a,b]=offset(q,side*(width+1.14));
          if(!w.locate(a,b,null,2.8,id)&&!w.locate(a,b,null,.65)){
            if(group%2===0)solid('garden',seed%2,a,q.y+.115,b,yaw,5.4,1.61);
            else if(group%5===1)solid('street',2,a,q.y+.115,b,yaw+tt,1.94,.52);
          }
          if(group%7===3&&name!=='Private Drive'){
            const [u,v]=offset(q,side*(width+5.21));
            drive.parked.push({x:u,y:q.y+.115,z:v,h:q.h+(side<0?tt:0),paint:(group+id)%12});
            drive.blockBox(u,v,-q.h,1.94,4.43);
          }
        }
        if(sea&&abs(p.x)>44){
          for(const r of [33,52]){
            const [u,v]=offset(p,width+r+rand()*4);
            const h=w.ground(u,v);
            if(h<.52||h>3.4||w.locate(u,v,h,10)||!reserve(u,v,6,6,true))continue;
            put('shade',floor(group/5)%3,u,h,v,yaw+tt+rand()*.37);
            drive.block(u,v,.65);
          }
        }
      }
    }
  }
  // Back lots, island groves and ribbon gardens along the expressway.
  for(const {path,name,width} of w.roads){
    if(!['Ocean Drive','Resort Row','S3 · Sunbridge','West Keys','Pearl Crescent','Pearl Causeway','Cape Loop','Private Drive','Pelican Link','Palm Promenade','Beacon Point'].includes(name))continue;
    for(let i=0;i<path.length;i+=5){
      const p=path[i];
      if(p.z<2590||p.bridge)continue;
      for(const side of [-1,1]){
        if(name==='Palm Promenade'&&side===1)continue;
        if(p.z>3740&&(!p.reef||side<0)){
          const [u,v]=offset(p,side*(width+10+rand()*16));
          const h=w.ground(u,v);
          if(h>.95&&!w.locate(u,v,h,10)&&reserve(u,v,9,9,true)){
            const rock=floor(rand()*3);
            put('rockery',rock,u,h-.27,v,rand()*zn);
            drive.block(u,v,2.57,h-.65,h+1.3+.825*rock);
          }
        }
        if(p.reef&&side>0)continue;
        const [x,z]=offset(p,side*(width+17+rand()*66));
        garden(x,z,12+rand()*12,p.reef?12:5);
      }
    }
  }
}

// Wind-shaped limestone with sea grape, bromeliad and bougainvillea.
function coastRockery({face},i,l){
  const rand=oi(8331+i),tint=[0xbdb6a2,0x968675,0xe2c492][i];
  for(const [x,z,r] of [[0,0,2.5],[2,1,1.34],[-2.3,-.4,1.8]]){
    let last;
    const n=l?9:5;
    for(const [k,h] of [[.9,-.61],[1,.24],[.67,.83],[.02,1]]){
      const row=[];
      for(let j=0;j<n;j++){
        const a=j*zn/n,b=r*k*(.83+.29*rand());
        row.push([x+Math.cos(a)*b,h*r*(.58+.33*i)+.24*rand(),z+Math.sin(a)*b*.81]);
      }
      if(last)for(let j=0;j<n;j++){
        const t=(j+1)%n;
        face(last[j],row[j],row[t],last[t],skin('rock',tint),.74+.24*rand());
      }
      last=row;
    }
  }
  if(!l)return;
  for(const d of [-1,1]){
    foliageBall(face,1.48*d,.34,1.75,1.85,1.32,1.16,0x38733d,7,4);
    for(let j=0;j<(l===2?17:8);j++){
      const a=2.4*j,r=1.41+rand()*1.28,x=1.32*d,z=-1.43;
      const c=Math.cos(a),s=Math.sin(a),h=.89+rand()*2.38;
      const root=[x,-.28,z],mid=[x+c*r*.51,h,z+s*r*.51],tip=[x+c*r,h*.78,z+s*r];
      for(const side of [-1,1])face(root,mid,tip,[mid[0]+side*s*.35,h-.19,mid[2]-side*c*.35],
        skin('leaf',j%2?0x41834a:0x89ad40),side>0?1:.68);
      if(l===2&&j%3===0)foliageBall(face,1.48*d+rand()*2-1,1.52+rand()*.25,1.98+rand()*.58,.31,.24,.33,i?0xe15378:0xff9044,5,3);
    }
  }
}

function coastGate({box,beam,label},i,l){
  const {stone,brass,wood,light,black,ivory}=bayFinish;
  const shell=stone(0xf0dfc3);
  for(const s of [-1,1]){
    box(s*10,-6,0,4.5,13,5,shell);
    box(s*10,1,2.59,3.21,5.2,.38,wood);
    for(const j of [-1,1])box(s*10+j*1.55,1,2.81,.12,5.23,.12,light);
    if(l)for(let j=-3;j<=3;j++)box(s*10+j*.39,1,2.86,.12,5.23,.14,brass);
    beam([s*8,6,0],[s*3,8.5,0],.31,brass,8);
  }
  box(0,6.98,0,26,1.66,5,ivory);
  box(0,8.64,0,27,.17,5.4,brass);
  box(0,6.83,0,26.1,.16,5.1,light);
  box(0,6.74,2.55,11,2.51,.29,black);
  label(2,0,6.78,2.71,10.6,2.36);
}
