// Headlamps on the ground in front of the player at night.
const driverLamps=`
  vec2 delta=p-driver.xy;
  float front=dot(delta,driver.zw),across=abs(dot(delta,vec2(-driver.w,driver.z)));
  float lamp=smoothstep(0.,3.,front)*(1.-smoothstep(12.,68.,front))*(1.-smoothstep(1.7+.14*front,3.+.29*front,across));
  diffuseColor.rgb*=1.+night*lamp*4.;
`;
// The daytime ground and the night sprint use the same surface coordinates
// as the tyre model. The city grid is painted separately at intersections.
function frontierPaint(w){
  const {isle,ice,cx,cz}=w;
  return `
  float broad=noise2(p*.007)+grit*.09;
  vec3 meadow=${ice?'mix(vec3(.57,.71,.87),vec3(.94,.98,1.),broad)':isle?'mix(vec3(.031,.129,.046),vec3(.32,.46,.085),broad)':'mix(vec3(.059,.175,.067),vec3(.29,.451,.134),broad)'};
  float ridge=smoothstep(.17,.65,1.-abs(normalize(cross(dFdx(land),dFdy(land))).y)+.24*biome.y+.16*grit);
  meadow=mix(meadow,${isle?'vec3(.102,.087,.09)':'vec3(.245,.26,.267)'}*(.64+.52*patchiness),max(ridge,biome.y*${ice?'.21':'.72'}));
  ${ice?`
    float crack=abs(sin(p.y*.47+5.*noise2(p*.14)+p.x*.19));
    vec3 frozen=mix(vec3(.18,.38,.58),vec3(.61,.86,.94),broad)+.18*(1.-smoothstep(.0,.031,crack));
    meadow=mix(meadow,frozen,dunes);
  `:isle?`meadow=mix(meadow,vec3(.91,.725,.438),max(dunes,1.-smoothstep(1.,5.,land.y))); `:
  `float rows=smoothstep(.44,.54,noise2(floor(p*.005)))*smoothstep(780.,1200.,p.y);
    meadow=mix(meadow,vec3(.67,.485,.096)*(.81+.21*sin(p.x*.85+p.y*.33)),rows*.83);
    meadow=mix(meadow,vec3(.148,.083,.043)*(.58+.9*patchiness),dunes*.85);`}
  meadow*=.79+.32*patchiness+.21*grit+.105*grain;
  vec3 trailMat=${ice?'mix(vec3(.54,.68,.81),frozen,dunes)':'mix(vec3(.23,.125,.064),vec3(.41,.30,.185),patchiness)'};
  meadow=mix(meadow,trailMat*(1.-.29*wear+.19*grit+.1*grain),gravel);
  meadow=mix(meadow,vec3(.23,.218,.19)*(.8+.2*grit),1.-smoothstep(6.9,8.3,road+.65*grit));
  tar=mix(tar,vec3(.073,.087,.101)*(.87+.17*grit+.14*grain),smoothstep(.03,.55,biome.w));
  vec2 city=p-vec2(${cx}.,${cz}.);
  if(abs(city.x)<377. && abs(city.y)<217.){
    float ew=abs(mod(city.y+50.,100.)-50.);
    float ns=abs(mod(city.x+60.,120.)-60.);
    if(abs(city.x)<60.)ns=60.;
    float curb=min(ew,ns),corner=max(ew,ns);
    float tile=step(.055,min(mod(p.x,1.75),mod(p.y,1.75)));
    meadow=mix(${ice?'vec3(.63,.74,.84)':'vec3(.168,.186,.175)'},vec3(.44,.429,.39)*(.8+.2*tile),1.-smoothstep(10.5,10.7,curb))*(.92+.15*grit);
    if(abs(city.x)<360. && abs(city.y)<201.){
      road=min(road,curb);
      float bar=step(.46,fract((ew<ns?p.y:p.x)*1.04))*step(road,5.96)*step(7.6,corner)*step(corner,10.);
      tar=mix(vec3(.073,.087,.101)*(.87+.17*grit+.14*grain),vec3(.995,.75,.16),yellow*fade*step(10.5,corner));
      tar=mix(tar,vec3(.9),max(bar,white*step(10.5,corner))*fade);
      // Grime and shade in the gutter below the kerb.
      tar*=1.-.42*smoothstep(6.45,6.95,curb)*step(7.4,corner);
      meadow*=1.-.3*(1.-smoothstep(7.36,7.75,curb))*step(7.4,corner);
    }
  }
  ${isle?`if(p.x> -2070.&&p.x< -920.&&abs(p.y-800.)<17.){
    float dist=abs(p.y-800.);
    road=0.;
    tar=mix(vec3(.092,.102,.117),vec3(.95),max(step(dist,.38)*step(.43,fract(p.x/24.)),step(15.,dist)*step(dist,15.32)));
  }`:''}
  diffuseColor.rgb=mix(tar,meadow,smoothstep(6.66,6.91,road+.15*grit));
  `;
}
function frontierSky(sky,drive){
  const w=drive.world,mat=sky.material;
  mat.uniforms.night=drive.light;
  mat.fragmentShader='uniform float night;\n'+mat.fragmentShader.replace('gl_FragColor=vec4(c,1.);',`
    vec3 twilight=mix(vec3(.083,.082,.213),vec3(.002,.006,.036),smoothstep(0.,.54,y));
    vec2 stars=v.xz/(y+.36)*375.;
    float star=hash(floor(stars));
    twilight+=step(.997,star)*(1.-smoothstep(.02,.39,length(fract(stars)-.5)))*smoothstep(.01,.28,y);
    float moon=length(v-normalize(vec3(.76,.39,-.39)));
    twilight+=vec3(.7,.84,1.)*(1.-smoothstep(.027,.029,moon)+.003/(.015+moon*moon));
    ${w.ice?`float north=.36+.11*sin(v.x*6.+v.z*2.)+.15*noise2(v.xz*4.);
    twilight+=vec3(.05,.8,.65)*exp(-abs(y-north)*9.)*(.16+.35*noise2(v.xz*79.));`:''}
    c=mix(c,twilight,night);
    gl_FragColor=vec4(c,1.);`);
}
// Outer foothills, jagged rock faces and snow caps are true parallax geometry.
// A second chain sits beyond the first with a cooler atmospheric tint.
function frontierHorizon(scene,w,drive){
  const rand=oi(w.isle?187:w.ice?135:39),{sin,cos,max,abs}=Math;
  const positions=[];
  for(let layer=0;layer<2;layer++){
    let prev,first;
    const n=768;
    for(let j=0;j<=n;j++){
      const a=zn*j/n,dx=sin(a),dz=cos(a),edge=w.edge/max(abs(dx),abs(dz));
      const shape=.47+.16*sin(a*13+layer*4)+.13*cos(a*23)+.1*sin(a*7-layer)+.05*cos(a*49)+.043*cos(a*91);
      const ocean=w.isle?ff(.5+.63*cos(a*6.7)+.41*sin(a*9)):w.ice?ff((.9-dz)*4):1;
      const peak=(w.ice?1920:w.isle?885:1490)*(shape+layer*.29)*ocean;
      const row=[];
      for(let i=0;i<16;i++){
        const t=i/15,r=edge+layer*1670+(w.isle?550:0)+t*(w.ice?2040:1450)+rand()*128;
        const h=peak*(t**1.25+.07*rand())-(1-t)**3*220;
        const q=j===n?first[i]:[dx*r+rand()*19,h,dz*r+rand()*19];
        if(i&&prev){
          positions.push(...prev[i-1],...prev[i],...q,...prev[i-1],...q,...row[i-1]);
        }
        row.push(q);
      }
      if(!j)first=row;prev=row;
    }
  }
  const g=new bt();g.setAttribute('position',new Ke(positions,3));
  // Distant rock uses world-space projections. A broken snow line follows
  // the ridges, independent of the triangles used to draw the silhouette.
  const mat=new Kt({side:Ut,fog:false});
  mat.customProgramCacheKey=()=>w.region.name;
  mat.onBeforeCompile=s=>{
    s.uniforms.night=drive.light;
    s.uniforms.cliff={value:drive.maps.rock};
    s.vertexShader='varying vec3 peak;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npeak=position;');
    s.fragmentShader='varying vec3 peak;uniform float night;uniform sampler2D cliff;\n'+er+'\n'+s.fragmentShader.replace('#include <color_fragment>',`
      vec3 slope=normalize(cross(dFdx(peak),dFdy(peak)));
      vec3 axis=abs(slope);
      float rough=noise2(peak.xz*.004)+.46*noise2(peak.xz*.023)+.18*noise2(peak.xz*.104);
      vec2 plane=vec2(length(peak.xz)*atan(peak.z,peak.x),peak.y);
      vec3 stone=mix(texture2D(cliff,peak.zy*.004).rgb,texture2D(cliff,peak.xy*.004).rgb,axis.z/(axis.z+axis.x+.001));
      float strata=dot(stone,vec3(.84,1.51,.64))+texture2D(cliff,plane*.021).g;
      float sun=.54+.32*dot(slope,normalize(vec3(-.48,.56,-.76)))+.19*rough;
      float line=peak.y+(rough-.76)*506.+235.*axis.y+230.*strata;
      vec3 rockTint=${w.isle?'vec3(.105,.174,.155)':'vec3(.22,.25,.29)'};
      vec3 cliffFace=rockTint*(.4+strata*1.27);
      float snow=${w.isle?'0.':w.ice?'smoothstep(713.,845.,line)':'smoothstep(967.,1070.,line)'};
      vec3 shade=mix(${w.ice?'vec3(.17,.24,.31)':'vec3(.044,.124,.086)'}*(.36+.77*rough),cliffFace,smoothstep(207.,691.,line));
      shade=mix(shade,vec3(.9,.94,1.)*(.68+strata*.47),snow);
      float haze=smoothstep(610.,7650.,distance(cameraPosition,peak));
      diffuseColor.rgb=mix(shade*sun,vec3(.59,.735,.84),.077+haze*.76);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.06,.07,.159),night);`);
  };
  Xt(scene,g,mat);
  frontierWater(scene,w,drive);
}
function frontierWater(scene,w,drive){
  const water=lt(w.isle?0x079eae:w.ice?0x234865:0x177184,.12,.2);
  water.envMapIntensity=1.24;
  water.onBeforeCompile=shader=>{
    shader.uniforms.tide=drive.time;
    shader.vertexShader='varying vec3 sea;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsea=position;');
    shader.fragmentShader='varying vec3 sea;uniform float tide;\n'+er+'\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      float m=noise2(sea.xy*vec2(.054,.87)+noise2(sea.xy*.19)+tide*.46);
      float n=noise2(sea.xy*vec2(.81,.19)-tide*.39);
      diffuseColor.rgb*=.76+.35*m+.16*n;
    `).replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      float ripple=.24*(1.-smoothstep(78.,730.,length(vViewPosition)));
      normal=normalize(normal+mat3(viewMatrix)*vec3(m-.5,0.,n-.5)*ripple);
    `);
  };
  const ocean=Xt(scene,new mn(w.solara?36000:17800,w.solara?36000:17800),water);
  ocean.rotation.x=-tt/2;
}

// High-detail local models share buffers and switch to simplified silhouettes
// in the distance. Group by species and building style, independent of paint.
function frontierScenery(scene,drive,kit){
  const {at,box,face,beam,shadow,template,mat,contact}=kit,w=drive.world;
  const {ice,isle,cx,cz,sample,offset}=w;
  const {sin,cos,abs,max,min,hypot,floor}=Math;
  const rand=oi(ice?7700:isle?8800:6100);
  const glass=0x356179,slate=0x273849,ivory=0xf3e8cc,copper=0x9e5436,
    accent=ice?0xd93b29:isle?0x08c9c6:0x136454,stone=0x82827d,wood=0x604536;
  const styles=[];
  function style(draw,range=300){
    const model={high:template(()=>draw(2)),mid:template(()=>draw(1)),low:template(()=>draw(0)),items:[],range};
    styles.push(model);return model;
  }
  function place(kind,x,y,z,angle=0,scale=1,rise=scale){
    const m=new Ze().makeRotationY(angle);
    m.scale(Wt(scale,rise,scale));m.setPosition(x,y,z);kind.items.push({x,z,m});
    if(kind.foot){const [a,b,soft,k]=kind.foot;contact.add(x,z,angle,a*scale,b*scale,soft*max(.6,min(scale,2)),k)}
  }
  function finish(){
    const drawForest=expeditionForest(scene,drive,trees);
    const drawGrass=expeditionGrass(scene,drive,open);
    const profile=drive.profile||graphicsTiers[1];
    const sets=styles.filter(k=>k.items.length).map(k=>{
      const make=(geo,shadow)=>{
        const mesh=new on(geo,mat,k.items.length);
        mesh.castShadow=shadow;mesh.receiveShadow=shadow;mesh.frustumCulled=false;
        scene.add(mesh);return mesh;
      };
      return {...k,close:make(k.high,true),mid:make(k.mid,false),far:make(k.low,false)};
    });
    let lastX=Infinity,lastZ=Infinity,lastYaw=Infinity,live;
    const gaze=Wt(0,0,0);
    return (x,z)=>{
      drawForest(x,z);drawGrass(x,z);
      if(drive.live)Wn.getWorldDirection(gaze);
      const yaw=Math.atan2(gaze.x,gaze.z),turn=Math.abs(Math.atan2(sin(yaw-lastYaw),cos(yaw-lastYaw)));
      if((x-lastX)**2+(z-lastZ)**2<11**2&&turn<.09&&live===drive.live)return;
      lastX=x;lastZ=z;lastYaw=yaw;live=drive.live;
      const seen=expeditionView(drive,210,45);
      for(const {items,range,close,mid,far} of sets){
        close.count=mid.count=far.count=0;
        const detail=min(profile.building,range*profile.building/255);
        for(const p of items){
          const d=(x-p.x)**2+(z-p.z)**2;
          if(d>profile.reach**2||!seen(p.x,p.z,d))continue;
          const mesh=d>detail**2?far:d>210**2?mid:close;
          mesh.setMatrixAt(mesh.count++,p.m);
        }
        for(const mesh of [close,mid,far]){
          mesh.visible=!!mesh.count;mesh.instanceMatrix.needsUpdate=true;
        }
      }
    };
  }
  function open(x,z,r=1){
    return abs(x)<w.edge-20&&abs(z)<w.edge-20&&sample(x,z)>1&&
      offset(x,z,0)>7.5+r&&offset(x,z,2)>5.4+r&&
      !(isle&&x>-2150&&x< -870&&abs(z-800)<r+26)&&
      w.garages.every(g=>hypot(g.x-x,g.z-z)>r+13);
  }
  // Canvas signs use one atlas, including shop names, direction boards
  // and race banners. Planes are oriented to the approaching driver.
  const signs=document.createElement('canvas');signs.width=2048;signs.height=2048;
  const ctx=signs.getContext('2d'),labels=new Map(),v=[],uv=[],idx=[];
  function panel(label,x,y,z,h,width,height,bg='#13463f',fg='#fff9cc'){
    const key=label+bg;
    if(!labels.has(key)){
      const slot=labels.size,px=slot%4*512,py=floor(slot/4)*128;
      labels.set(key,slot);
      ctx.fillStyle=bg;ctx.fillRect(px,py,512,128);
      ctx.strokeStyle=ctx.fillStyle=fg;ctx.lineWidth=4;ctx.strokeRect(px+8,py+8,496,112);
      ctx.font='italic 900 76px sans-serif';ctx.textAlign='center';ctx.fillText(label,px+256,py+91,457);
    }
    const i=labels.get(key),k=v.length/3;
    for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
      v.push(x+cos(h)*a*width/2,y+b*height/2,z+sin(h)*a*width/2);
      uv.push(i%4/4+(a<0?.001:.249),1-floor(i/4)/16-(b<0?.061:.001));
    }
    idx.push(k,k+1,k+2,k,k+2,k+3);
  }
  function atlas(){
    const map=new _s(signs);map.colorSpace=en;map.anisotropy=4;
    const g=new bt();g.setAttribute('position',new Ke(v,3));g.setAttribute('uv',new Ke(uv,2));g.setIndex(idx);
    Xt(scene,g,new Kt({map,side:Ut}));
  }

  const townhouses=Array.from({length:9},(_,i)=>style(level=>townBuilding(kit,w,i,level),255));
  for(const t of townhouses)t.foot=[8.1,6.6,1.9,.62];
  const trees=Array.from({length:isle||ice?4:6},()=>({items:[],foot:[.2,.2,1.5,.5]}));
  // Weathered boulders: cracked, flat-topped and half buried.
  const boulder=style(detail=>{
    const rock=skin('rock',ice?0x8792a0:isle?0x5d4f49:0x85847a),sides=detail>1?11:detail?8:6,rings=detail>1?6:detail?4:3;
    for(let k=0;k<(detail?3:1);k++){
      const a=k*2.1,r=k?.62-k*.12:1.5,ox=k?sin(a)*1.45:.1,oz=k?cos(a)*1.35:0,top=k?.75:1.75;
      let prev;
      for(let j=0;j<=rings;j++){
        const u=j/rings,row=[];
        for(let n=0;n<=sides;n++){
          const b=zn*n/sides,m=n%sides;
          const bulge=sin(Math.PI*(.28+.72*u))**.6*(1+.2*sin(m*2.3+k*5+u*2)+.12*sin(m*4.7-j*1.9+k));
          row.push([ox+r*bulge*cos(b),-.6+(top+.6)*u**.85+.12*sin(m*3.1+j)*u,oz+r*bulge*sin(b)*.9]);
        }
        if(prev)for(let n=0;n<sides;n++)face(prev[n],prev[n+1],row[n+1],row[n],rock);
        prev=row;
      }
      if(ice&&detail&&!k)foliageSnow(face,ox,top-.06,oz,r*.78);
    }
  },170);
  const street=streetFurniture(kit,w);
  const lamp=style(street.lamp);
  const furniture=Object.fromEntries(['bench','bin','planter','box','bollard'].map(name=>[name,style(street[name],180)]));
  boulder.foot=[1.25,1.15,.95,.6];lamp.foot=[.16,.16,.5,.6];
  for(const [name,foot] of Object.entries({bench:[.95,.28,.4,.5],bin:[.24,.24,.35,.6],planter:[1.15,.4,.4,.6],box:[.36,.28,.4,.6],bollard:[.07,.07,.25,.55]}))furniture[name].foot=foot;
  function park(x,z,y){
    drive.parked.push({x,z,y,h:0,paint:Math.floor(rand()*12)});
  }
  function tree(x,z,type,k){
    const y=sample(x,z),mix=abs(sin(x*12.99+z*78.23)*43758.5)%1;
    // Broadleaf woods mix birch and oak in groves.
    if(type===3&&!isle&&!ice)type=sin(x/83)+sin(z/67)+mix*2.2>1.3?mix>.42?4:3:mix>.5?5:3;
    place(trees[type],x,y,z,rand()*6.28,k,k*(.82+rand()*.44));
    shadow(x+2*k,z+3*k,5.8*k,.75);
    drive.block(x,z,.36*k);
  }
  const stores=ice?['NORD COFFEE','SKI CLUB','POLAR POST','FJORD INN','GLACIER GEAR','HAVN BAKERY','ARCTIC SPA','SNOWLINE']:
    isle?['OCEAN HOTEL','BLUE FIN','PALM SOCIAL','KAI SURF','PEARL CLUB','MANGO BAR','REEF HOUSE','SUNSET 88']:
    ['KINGS BAKERY','HIGHLAND INN','THE THISTLE','GREEN GROCER','OLD MILL','RIVERSIDE','CYCLE WORKS','LAKE CAFE'];
  const paint=['#154539','#982b24','#172e41','#993f21','#1f5e72','#463363'];
  function house(x,z,angle,id,label=false,scale=1){
    const y=sample(x,z),dx=sin(angle),dz=cos(angle);
    place(townhouses[id],x,y,z,angle,scale);
    for(const s of [-7.35,7.35])contact.add(x+(dz*s+dx*7.5)*scale,z+(7.5*dz-dx*s)*scale,angle,.41,.41,.45,.5);
    if(label)panel(stores[floor(rand()*stores.length)],x+dx*6.96*scale,y+3.92*scale,z+dz*6.96*scale,-angle,9.4*scale,.99*scale,paint[id%6]);
    shadow(x+3,z+4,14*scale,.81);
    for(const side of [-1,1])drive.block(x+dz*side*3.65*scale,z-dx*side*3.65*scale,6.19*scale);
  }
  function reserved(x,z){
    return abs(x-cx)<119&&abs(z-cz-100)<32||abs(x-cx+178)<23&&abs(z-cz-81)<17;
  }
  for(const dz of [-200,-100,0,100,200])for(const d of [-1,1]){
    const z=cz+dz;
    for(let b=-360;b<360;b+=120){
      for(let i=0;i<5;i++){
        const x=cx+b+23+i*18.4;
        if(reserved(x,z+20*d)||!open(x,z+20*d,10.2)||rand()<.118)continue;
        house(x,z+20*d,d===1?tt:0,floor(rand()*6),true,.96+rand()*.14);
      }
      for(const dx of [15,48,82]){
        const x=cx+b+dx,a=z+9.5*d;
        if(reserved(x,a)||!open(x,a,.34))continue;
        if(dx===48)tree(x,a,isle?0:ice?1:3,.72);
        else place(lamp,x,sample(x,a),a,d===1?tt:0);
      }
      const x=cx+b+60,r=z+35*d;
      if(!reserved(x,r)&&open(x,r,3)){
        for(let k=-2;k<3;k++){
          const px=x+3.3*k;if(!open(px,r,2))continue;
          park(px,r);
          shadow(px,r,3,.62);drive.block(px,r,1.69);
        }
      }
    }
  }
  for(let b=-360;b<=360;b+=120)if(b)for(let dz=-150;dz<=150;dz+=100)for(const d of [-1,1]){
    const x=cx+b+21*d,z=cz+dz;
    if(open(x,z,10)&&!reserved(x,z))house(x,z,-d*tt/2,floor(rand()*6),true);
  }
  // Raised stone kerbs and pavement furniture. Own random stream.
  const decor=oi(40961),kerb=ice?0x9aa3a9:0x9d968a;
  const clear=(x,z,r)=>offset(x,z,0)>=r+6.95&&offset(x,z,2)>=r+5.2&&sample(x,z)>1&&!reserved(x,z);
  function edging(x0,z0,x1,z1,nx,nz){
    const n=Math.ceil(hypot(x1-x0,z1-z0)/5.5);
    for(let k=0;k<n;k++){
      const a=[x0+(x1-x0)*k/n,z0+(z1-z0)*k/n],b=[x0+(x1-x0)*(k+1)/n,z0+(z1-z0)*(k+1)/n];
      if(!clear(a[0],a[1],-.16)||!clear(b[0],b[1],-.16))continue;
      at(a[0],a[1]);
      const p=(q,d,h)=>[q[0]+nx*d,sample(q[0]+nx*d,q[1]+nz*d)+h,q[1]+nz*d];
      face(p(a,0,-.1),p(b,0,-.1),p(b,.04,.15),p(a,.04,.15),kerb);
      face(p(a,.04,.15),p(b,.04,.15),p(b,.36,.15),p(a,.36,.15),kerb);
      face(p(a,.36,.15),p(b,.36,.15),p(b,.36,-.1),p(a,.36,-.1),kerb);
    }
  }
  for(const dz of [-200,-100,0,100,200])for(const d of [-1,1])for(let b=-360;b<360;b+=120){
    const z=cz+dz+7.02*d,inner=b===0?0:7.4,outer=b===-120?120:112.6;
    edging(cx+b+inner,z,cx+b+outer,z,0,d);
    for(const [dx,name,r] of [[8.4,'bollard',.12],[10,'bollard',.12],[28,'bench',.85],[31,'bin',.32],[58,'planter',.95],[66,'bench',.85],[92,'box',.36],[110,'bollard',.12],[111.6,'bollard',.12]]){
      const x=cx+b+dx,pz=cz+dz+(name==='bollard'?7.8:9.35)*d;
      if(decor()<(name==='bollard'?0:.22)||!clear(x,pz,r)||!open(x,pz,.2))continue;
      place(furniture[name],x,sample(x,pz),pz,d===1?tt:0);
      drive.block(x,pz,r);
    }
  }
  for(let b=-360;b<=360;b+=120)if(b)for(const dz of [-200,-100,0,100])for(const d of [-1,1]){
    const x=cx+b+7.02*d;
    edging(x,cz+dz+7.4,x,cz+dz+92.6,d,0);
  }
  // Eastbound parking structure. The central spine is clear to the roof.
  const y0=sample(cx,cz),gz=cz+100;
  // Each downtown has its own arrival point and skyline.
  at(cx-152,cz);
  if(ice){
    for(let x=-204;x<290;x+=64){
      for(let j=-10;j<10;j++){
        const y=y0+7.5+.017*j*j;
        beam([cx+x,y,cz+j],[cx+x,y0+7.5+.017*(j+1)**2,cz+j+1],.044,slate,3);
        box(cx+x,y-.22,cz+j,.23,.28,.21,[0xffce59,0xff5948,ivory][(j+12)%3]);
      }
      for(const d of [-1,1])box(cx+x,y0,cz+10*d,.16,9.31,.16,slate);
    }
    for(let j=-344;j<352;j+=6){
      if(abs(j%120)<13||abs(j%120)>107)continue;
      for(const d of [-1,1])snowMound(face,cx+j,y0-.12,cz+d*8.05,1.55+.5*sin(j*2.3+d),.42+.16*sin(j*1.7),.92,j+d);
    }
  }else if(isle){
    for(const d of [-1,1]){
      box(cx-158,y0,cz+9.45*d,1.26,12.3,1.41,ivory);
      box(cx-158.7,y0,cz+9.45*d,.2,12.3,.8,accent);
    }
    for(let j=-2;j<=2;j++)box(cx-158,y0+10+j*.66,cz,1.31,.53,25-abs(j)*4,j%2?0xff8e71:ivory);
    panel('OCEAN  CITY',cx-158.81,y0+10.26,cz,tt/2,14.25,3.47,'#005963');
    for(const x of [-316,-274,-206,-138,-88,-22,31,76,162])for(const d of [-1,1]){
      if(open(cx+x,cz+d*8.47,.35))tree(cx+x,cz+d*8.47,0,1.29);
    }
  }else{
    for(let i=-197;i<180;i+=126){
      for(let j=-9;j<9;j++){
        const y=y0+7.32+.016*j*j;
        const point=(d,h)=>[cx+i,y+h,cz+j+d];
        face(point(0,0),point(.93,0),point(.5,-1.18),point(.5,-1.18),[0xbf4339,accent,ivory][(j+9)%3]);
      }
      for(const d of [-1,1])box(cx+i,y0,cz+9*d,.17,8.72,.17,slate);
    }
  }
  at(cx,gz);shadow(cx,gz,65,.66);
  for(let i=-108;i<94;i++){
    const strip=(x,d,h)=>[cx+x,y0+w.deck(cx+x,gz)+h,gz+d];
    for(const [a,b,col] of [[-7.52,7.52,0x707578],[-6.8,-6.58,0xffb61a],[6.58,6.8,0xffb61a],[-.09,.09,ivory]]){
      const dy=a===-7.52?.035:.065;
      face(strip(i,a,dy),strip(i,b,dy),strip(i+1,b,dy),strip(i+1,a,dy),col);
    }
    for(const d of [-1,1]){
      const col=i%8<4?accent:ivory;
      face(strip(i,d*7.48,.01),strip(i,d*7.48,.77),strip(i+1,d*7.48,.77),strip(i+1,d*7.48,.01),col);
      if(i%3===0)drive.block(cx+i,gz+d*7.58,.31);
    }
  }
  for(const d of [-1,1]){
    for(let level=0;level<3;level++){
      const y=y0+level*5.4;
      box(cx-6,y-.42,gz+14*d,198,.45,13,stone);
      box(cx-6,y,gz+20*d,198,1.21,.4,ivory);
      box(cx-6,y+.57,gz+20.24*d,198,.36,.1,accent);
      for(let i=-98;i<90;i+=12){
        for(const dz of [8.1,19.64]){
          box(cx+i,y,gz+dz*d,.79,5.38,.79,stone);
          box(cx+i,y+1.06,gz+dz*d,.83,.72,.83,accent);
        }
        if(i%4===-2||rand()<.6)park(cx+i+4,gz+d*14,y+.05);
      }
    }
    for(let x=-104;x<93;x+=3)drive.block(cx+x,gz+d*20,.6);
  }
  for(const [dx,level] of [[-106,0],[-39,1],[43,2]]){
    const y=y0+level*5.4;
    box(cx+dx,y+5.03,gz,16,.54,1.26,slate);
    box(cx+dx,y+4.96,gz,13,.12,.73,0xffefb9);
    panel(['P   /   01    ↑','02    /    ROOF   ↑','03   /   LAUNCH'][level],cx+dx-.67,y+5.42,gz,tt/2,11,1.71,'#173144');
  }
  for(const g of w.garages){
    const {x,z}=g,y=sample(x,z);
    at(x,z);shadow(x,z,11,.7);
    box(x,y+4.65,z,15,.67,13,accent);
    box(x,y+5.32,z,15.12,.18,13.12,ivory);
    for(const d of [-1,1]){
      panel('G  /  TIRES',x,y+5.27,z+d*6.65,d===1?0:tt,8,1.66,'#12618a');
      panel('G  /  TIRES',x+d*7.61,y+5.27,z,-d*tt/2,8,1.66,'#12618a');
      for(const b of [-1,1]){
        box(x+d*6,y-4,z+b*5,.48,8.75,.48,slate);
        box(x+d*6,y+.36,z+b*5,.65,1.36,.65,0xffb412);
        contact.add(x+d*6,z+b*5,0,.33,.33,.6,.55);
        drive.block(x+d*6,z+b*5,.39);
      }
    }
  }
  // Big silhouettes above the town roofline.
  for(let i=0;i<(isle?32:ice?14:6);i++){
    const x=cx-348+i*97%702,z=cz-(i%2?298:386);
    if(!open(x,z,18))continue;
    const y=sample(x,z),H=35+rand()*(isle?126:45);
    at(x,z,true);
    box(x,y-17,z,29,H+17,24,skin('tower',0x6f8794));
    for(let k=1;k<H;k+=4.4)box(x,y+k,z,29.6,.83,24.6,ice?stone:ivory);
    for(const d of [-1,1])for(const a of [-1,1])box(x+14*d,y,z+11.8*a,1.36,H+2,1.47,ivory);
    box(x,y+H,z,20,6,17,slate);
    beam([x,y+H+6,z],[x,y+H+19,z],.27,ivory);
    drive.block(x,z,14);
  }
  if(!isle){
    const x=cx+58,z=cz-50;
    at(x,z,true);
    box(x,y0,z,14,34,14,skin('brick',ice?0x8d4236:0xb08a62));
    for(let j=0;j<4;j++){
      const a=j*tt/2;
      const p=(u,h,d)=>[x+sin(a)*d+cos(a)*u,y0+h,z+cos(a)*d-sin(a)*u];
      beam(p(0,28,7.1),p(0,28,7.34),4.43,slate,24);
      for(let i=0;i<12;i++)beam(p(sin(i*tt/6)*3.2,28+cos(i*tt/6)*3.2,7.42),p(sin(i*tt/6)*3.91,28+cos(i*tt/6)*3.91,7.42),.14,ivory);
      beam(p(0,28,7.45),p(2.66,29.4,7.45),.18,slate);
      beam(p(0,28,7.45),p(-1.2,29.6,7.45),.23,slate);
    }
    box(x,y0+34,z,16,1.2,16,ivory);
    beam([x,y0+35,z],[x,y0+55,z],11.4,ice?skin('snow',0xe4efff):0x2a5d5e,8,.05);
    drive.block(x,z,8);
  }
  // Dense clusters alternate with open vistas. Secondary scatter follows
  // the shoulders so trail verges retain detail even above the treeline.
  function plant(x,z,roadside){
    if(w.town(x,z)>.05||!open(x,z,1.2))return;
    if(w.stops.some((p,i)=>i!==3&&!ice&&hypot(p.x-x,p.z-z)<164||ice&&i!==5&&hypot(p.x-x,p.z-z)<190))return;
    const y=sample(x,z);
    if(ice&&w.dune(x,z)>.2)return;
    const patch=.44+.23*sin(x/141+cos(z/260))+.18*sin(z/96+x/185)+.16*cos(z/42-x/95);
    const rocky=y>(isle?289:ice?525:301);
    if(rocky||rand()<.091){
      const r=roadside?.45+rand()*.64:.91+rand()*4.1;
      if(!open(x,z,2*r))return;
      place(boulder,x,y,z,rand()*6,r);shadow(x,z,2.6*r,.63);
      drive.block(x,z,r,y-.6*r,y+1.75*r);return;
    }
    if(!roadside&&patch<.35)return;
    const type=isle?(w.dune(x,z)>.1||roadside?floor(rand()*2):2+floor(rand()*2)):ice?floor(rand()*3):patch>.61?floor(rand()*2):2+floor(rand()*2);
    tree(x,z,type,(roadside?.59:.65)+rand()*.85);
  }
  for(let i=0;i<21400;i++){
    const x=(rand()-.5)*w.span,z=(rand()-.5)*w.span;
    plant(x,z,false);
    if(rand()<.47)for(let k=1;k<4;k++)plant(x+rand()*46,z+rand()*46,false);
  }
  const post=style(detail=>{
    box(0,-.44,0,.19,1.56,.18,ice?0xf78929:ivory);
    if(detail){
      box(0,.69,0,.21,.26,.21,slate);
      box(0,.74,0,.23,.11,.23,0xffad34);
    }
  },107);
  for(const [i,path] of w.paths.slice(0,w.region.routes.length).entries()){
    const asphalt=w.paved(i);
    for(let j=1;j<path.length-1;j++){
      const p=path[j];
      if(w.town(p.x,p.z)>.31)continue;
      const bridge=asphalt&&w.coast(p.x,p.z)<12&&sample(p.x,p.z)<9;
      for(const d of [-1,1]){
        const r=d*(asphalt?8.33:6.24),x=p.x+r*cos(p.h),z=p.z+r*sin(p.h);
        const y=sample(x,z);
        if(!bridge&&rand()<.52)plant(x+cos(p.h)*d*(4+rand()*18),z+sin(p.h)*d*(4+rand()*18),true);
        if(!open(x,z,.1))continue;
        if(j%(asphalt?5:9)===0)place(post,x,y,z);
        if(bridge||asphalt&&abs(sin(path[j+1].h-path[j-1].h))>.102){
          const q=path[j+1],a=q.x+r*cos(q.h),b=q.z+r*sin(q.h);
          if(!open(a,b,.1))continue;
          at(x,z);
          const h=sample(a,b);
          box(x,y-.6,z,.19,1.72,.18,slate);
          beam([x,y+.86,z],[a,h+.86,b],.18,bridge?ivory:stone,4);
          if(bridge){
            beam([x,y+.39,z],[a,h+.39,b],.1,slate,4);
            if(j%9===0)place(lamp,x,y,z,-p.h-d*tt/2);
          }
        }
      }
    }
  }
  for(const [id,p] of w.stops.entries()){
    if(id===7&&!isle)continue;
    const path=w.paths[p.road],a=path.find(q=>q.s>p.s+50)||p;
    const x=a.x+11.2*cos(a.h),z=a.z+11.2*sin(a.h),y=sample(x,z);
    if(open(x,z,.5)){
      at(x,z);
      panel(p.name.toUpperCase(),x,y+3.8,z,a.h,7.9,1.92,ice?'#1a4060':'#0d5945');
      for(const d of [-1,1])box(x+d*2.5*cos(a.h),y-2,z+d*2.5*sin(a.h),.14,5,.14,stone);
    }
  }
  frontierSights(w,drive,{...kit,open,house,panel,tree,rand});
  atlas();return finish();
}

function frontierSights(w,drive,kit){
  const {face,at,beam,box,panel,shadow,house,open,tree,rand}=kit;
  const {sample,ice,isle,stops}=w,{sin,cos,abs,hypot}=Math;
  const ivory=0xfff4d6,slate=0x283744,red=0xcb382d,gold=0xffaa23,wood=0x80452b;
  const point=(p,r,d=0)=>[p.x+cos(p.h)*r+sin(p.h)*d,p.z+sin(p.h)*r-cos(p.h)*d];
  function ahead(id,d){
    const stop=stops[id];
    return w.paths[stop.road].find(p=>p.s>=stop.s+d)||stop;
  }
  // Covered galleries follow the bank and longitudinal grade of the road.
  function gallery(id,start,count,label){
    let last;
    for(let i=0;i<=count;i++){
      const p=ahead(id,start+12*i),y=sample(p.x,p.z),row=[];
      at(p.x,p.z);shadow(p.x,p.z,13,.94);
      for(const d of [-1,1]){
        const [x,z]=point(p,d*9.6),h=y+9.8;
        const a=[x,h,z],b=[x,sample(x,z)-3,z];
        row.push(a);
        beam(b,a,1.19,slate,6);
        if(open(x,z,1.24))drive.block(x,z,1.19);
        for(let k=0;k<4;k++)beam([x,y+k,z],[x,y+k+.52,z],1.24,gold,6);
        if(last)beam(last[d<0?0:1],a,.76,slate,5);
      }
      if(last)face(last[0],last[1],row[1],row[0],ice?0xb8d0dc:slate);
      beam(row[0],row[1],.62,slate,4);
      beam([row[0][0],y+8.94,row[0][2]],[row[1][0],y+8.94,row[1][2]],.11,ivory,4);
      if(i===0){
        const [x,z]=point(p,0,-.91);
        panel(label,x,y+9.8,z,p.h,15.9,3.4,ice?'#1a4265':'#195845');
      }
      last=row;
    }
  }
  function village(id,n){
    for(let i=0;i<n;i++){
      const p=ahead(id,21+24*i);
      for(const d of [-1,1]){
        const [x,z]=point(p,d*(27+rand()*11));
        if(!open(x,z,11)||abs(sample(x,z)-sample(p.x,p.z))>5.5)continue;
        house(x,z,-p.h-d*tt/2,6+i%3,false,1.09);
      }
    }
  }
  function circuit(id,label){
    gallery(id,66,1,label);
    for(let i=0;i<32;i++){
      const p=ahead(id,12+i*6);
      for(const d of [-1,1]){
        const [x,z]=point(p,d*7.7),y=sample(x,z);
        at(x,z);
        const u=(r,h,l)=>[x+cos(p.h)*d*r+sin(p.h)*l,y+h,z+sin(p.h)*d*r-cos(p.h)*l];
        if(open(x,z,.1))face(u(0,-.5,-4),u(0,1,-4),u(0,1,4),u(0,-.5,4),i%2?ivory:red);
        if(d===1&&i>3&&i<23){
          for(let j=0;j<9;j++){
            const r=6+j*1.6;
            face(u(r,j+1,-4),u(r,j+1,4),u(r+1.7,j+1,4),u(r+1.7,j+1,-4),j%3?red:ivory);
            face(u(r,j+1,-4),u(r,j+1,4),u(r,j-2,4),u(r,j-2,-4),slate);
          }
          beam(u(21,-4,0),u(21,15,0),.33,slate);
          face(u(21,15,-4),u(21,15,4),u(4,18,4),u(4,18,-4),ivory);
        }
        if(d<0&&i%5===0&&open(x,z,.1)){
          beam(u(2,-1,0),u(2,8,0),.12,slate);
          face(u(2,8,0),u(2,6,0),u(2,6.4,4),u(2,8.1,4),i%2?red:gold);
        }
      }
    }
  }
  function tower(x,z,H){
    const y=sample(x,z);at(x,z,true);
    for(let j=0;j<6;j++)beam([x,y+H*j/6,z],[x,y+H*(j+1)/6,z],5-j*.38,j%2?red:ivory,16,.92);
    beam([x,y+H,z],[x,y+H+1,z],5.4,slate,16);
    beam([x,y+H+1,z],[x,y+H+6,z],3,0xffd459,16);
    beam([x,y+H+6,z],[x,y+H+9,z],4.25,slate,16,.04);
    drive.block(x,z,5);
  }
  function boats(x,z,count){
    for(let j=0;j<count;j++){
      const a=x+j*23,b=z+sin(j)*11;
      if(sample(a,b)>-1)continue;
      at(a,b,true);
      box(a,.12,b,5,1.71,14,ivory);
      box(a,1.83,b,4,.96,8,slate);
      box(a,2.79,b,4.3,.27,8.44,ivory);
      beam([a,2,b],[a,22,b],.16,slate);
      face([a,4,b],[a,21,b],[a+7,5,b+4],[a+5,4,b+3],j%3?ivory:red);
      box(a+.1,.47,b-3,5.25,.32,6.8,red);
    }
  }
  if(!isle&&!ice){
    gallery(2,74,11,'HIGHLAND PASS');
    circuit(5,'CROWN  /  MOTOR CLUB');
    village(4,9);boats(-80,174,8);
    // Timber yard and drystone vineyard lanes.
    for(let j=0;j<6;j++){
      const p=ahead(3,30+j*25),[x,z]=point(p,14);
      if(!open(x,z,4))continue;
      at(x,z);
      for(let level=0;level<4;level++)for(let k=0;k<5-level;k++){
        const [a,b]=point(p,14+k+level*.5),y=sample(a,b)+level*.92+.46;
        beam([a-5*sin(p.h),y,b+5*cos(p.h)],[a+5*sin(p.h),y,b-5*cos(p.h)],.54,wood,9);
      }
    }
    for(let i=0;i<8;i++){
      const p=ahead(1,22+i*39),[x,z]=point(p,i%2?-44:41);
      if(!open(x,z,13))continue;
      const y=sample(x,z);at(x,z);
      if(i%3===0){
        // Plank barn: gambrel roof, braced doors, hayloft and side windows.
        const red=skin('planks',0x8b3527),tin=skin('tiles',0x5d656a),white=0xd9d3c2;
        box(x,y-4,z,17,11,23,red);
        for(const d of [-1,1]){
          face([x+d*9.4,y+6.7,z-12.3],[x+d*9.4,y+6.7,z+12.3],[x+d*6,y+11.1,z+12.3],[x+d*6,y+11.1,z-12.3],tin);
          face([x+d*6,y+11.1,z-12.3],[x+d*6,y+11.1,z+12.3],[x,y+13.6,z+12.3],[x,y+13.6,z-12.3],tin);
          const e=z+d*11.5,f=e+d*.06;
          face([x-8.5,y+7,e],[x+8.5,y+7,e],[x+5.9,y+10.9,e],[x-5.9,y+10.9,e],red);
          face([x-5.9,y+10.9,e],[x+5.9,y+10.9,e],[x,y+13.3,e],[x,y+13.3,e],red);
          for(const s of [-1,1]){
            beam([x+s*9.4,y+6.7,z+d*12.3],[x+s*6,y+11.1,z+d*12.3],.16,white,4);
            beam([x+s*6,y+11.1,z+d*12.3],[x,y+13.6,z+d*12.3],.16,white,4);
            box(x+s*8.35,y-1,z+d*11.4,.42,8,.4,white);
            face([x+s*.08,y,f],[x+s*3.1,y,f],[x+s*3.1,y+5,f],[x+s*.08,y+5,f],skin('planks',0x6d2a20));
            for(const h of [.15,2.5,4.8])box(x+s*1.6,y+h,f,3,.2,.14,white);
            for(const u of [.14,3.04])box(x+s*u,y,f,.2,5,.14,white);
            beam([x+s*.2,y+.3,f+d*.05],[x+s*3,y+2.5,f+d*.05],.07,white,4);
            beam([x+s*3,y+2.7,f+d*.05],[x+s*.2,y+4.8,f+d*.05],.07,white,4);
          }
          face([x-1.1,y+7.7,f],[x+1.1,y+7.7,f],[x+1.1,y+9.8,f],[x-1.1,y+9.8,f],skin('planks',0x6d2a20));
          for(const h of [7.6,9.75])box(x,y+h,f,2.5,.16,.14,white);
          beam([x,y+11.9,e],[x,y+11.9,e+d*1.9],.1,wood,5);
          for(const k of [-7,-2.4,2.4,7]){
            face([x+d*8.54,y+2.3,z+k-.8],[x+d*8.54,y+2.3,z+k+.8],[x+d*8.54,y+3.9,z+k+.8],[x+d*8.54,y+3.9,z+k-.8],skin('glass',0x8fa3ad));
            box(x+d*8.56,y+2.12,z+k,.2,.16,2,white);box(x+d*8.56,y+3.9,z+k,.2,.18,2,white);
          }
        }
        box(x,y-4,z,17.4,4.5,23.4,skin('rock',0x8b867b));
        box(x,y+12.6,z,1.9,2.2,1.9,white);beam([x,y+14.8,z],[x,y+16.2,z],1.6,0x4d565a,4,.06);
        kit.contact.add(x,z,0,8.7,11.7,2,.6);
        drive.block(x,z,9);
      }else for(let r=-4;r<=4;r++){
        const a=x+r*3.3;
        for(let k=-12;k<=12;k+=4){
          const h=sample(a,z+k);
          // Staked vines, uneven along the wire.
          beam([a,h-.3,z+k],[a,h+1.85,z+k],.06,wood,5);
          for(const q of [-1.2,1])foliageBall(face,a+.1*sin(k*3+q),h+1.02+.12*sin(k*5+r+q),z+k+q,.52+.09*sin(k+r),.66,1.2,[0x5f7d31,0x6d8a38,0x567230][abs(r*3+k/4)%3],6,4);
        }
      }
    }
    for(let i=0;i<12;i++){
      const p=ahead(6,36+i*118),[x,z]=point(p,(i%2?-1:1)*(77+rand()*87));
      if(!open(x,z,6))continue;
      const y=sample(x,z),h=y+67;at(x,z,true);
      beam([x,y-3,z],[x,h,z],3,ivory,12,.43);drive.block(x,z,2.91);
      box(x,h-1.7,z,4.3,3.4,7.4,ivory);
      for(let j=0;j<3;j++){
        const a=j*zn/3+i*.34;
        const blade=(r,c)=>[x+cos(a)*r-sin(a)*c,h+sin(a)*r+cos(a)*c,z+4.1];
        face(blade(0,-.8),blade(11,-2),blade(36,.8),blade(10,1.1),ivory);
        face(blade(32,.16),blade(35,.63),blade(35,.83),blade(32,.94),red);
      }
    }
  }else if(ice){
    gallery(1,90,14,'GLACIER PEAK   '+Math.round(stops[1].y)+' M');
    circuit(2,'FROZEN LAKE   /   ICE CUP');
    village(3,10);village(5,5);
    // Cable cars above the resort. Suspended lines run between paired towers.
    let last;
    for(let i=0;i<11;i++){
      const x=915+51*i,z=-897-62*i,y=sample(x,z)+40;
      at(x,z,true);
      if(open(x,z,2)){
        beam([x,y-44,z],[x,y,z],1.49,slate,6,.56);
        box(x,y-1,z,13,1,1.27,slate);
        drive.block(x,z,1.4);
      }
      if(last)for(const d of [-1,1]){
        const a=[x+d*5,y,z],b=[last[0]+d*5,last[1],last[2]];
        const mid=a.map((v,i)=>(v+b[i])*.5-(i===1?5:0));
        beam(a,mid,.13,slate);beam(b,mid,.13,slate);
        const [u,h,v]=mid;
        box(u,h-5,v,.34,5,.34,slate);
        box(u,h-7,v,4.3,2,4.1,red);
        box(u,h-5,v,4.1,1.9,4,0x356179);
        box(u,h-3.1,v,4.5,.4,4.45,ivory);
      }
      last=[x,y,z];
    }
    for(let j=0;j<5;j++){
      const p=ahead(4,42+j*71),[x,z]=point(p,45),y=sample(x,z);
      at(x,z,true);
      if(!open(x,z,11))continue;
      for(const d of [-1,1]){
        box(x+8*d,y-3,z,2,38,2,gold);
        for(let i=0;i<3;i++)box(x+8*d,y+10*i,z+5,6,6,18,[red,0x275c78,0x348575][(j+i)%3]);
        drive.block(x+8*d,z,3);
      }
      box(x,y+34,z+16,21,3,55,gold);
      box(x,y+37,z,7,4,11,slate);
      beam([x,y+34,z+31],[x,y+17,z+31],.13,slate);
    }
    tower(-1960,1510,32);
    for(let d=0;d<3;d++){
      const p=ahead(6,48+d*82),[x,z]=point(p,0),y=sample(x,z);
      at(x,z,true);
      for(const sign of [-1,1]){
        const [a,b]=point(p,sign*10);
        box(a,y-11,b,2,41,2,slate);
        for(let i=1;i<=3;i++){
          const q=ahead(6,48+d*82+i*12),[u,v]=point(q,sign*8);
          beam([a,y+29,b],[u,sample(u,v)+1,v],.16,ivory);
        }
      }
      const [a,b]=point(p,-10),[c,e]=point(p,10);
      beam([a,y+27,b],[c,y+27,e],1.37,red,5);
    }
  }else{
    village(1,9);village(2,10);
    boats(1820,1060,13);boats(1910,1160,10);boats(1890,940,14);
    village(5,9);
    for(let i=0;i<21;i++){
      const p=ahead(5,20+i*14),[u,v]=point(p,13);
      if(open(u,v,1.2))tree(u,v,0,1.13);
    }
    for(let i=0;i<3;i++){
      const a=1860+i*64,b=982;
      at(a,b,true);
      for(let j=0;j<12;j++){
        if(sample(a,b+j*9)>1)continue;
        box(a,.93,b+j*9,4.3,.48,9.1,wood);
        for(const d of [-1,1])box(a+2*d,-3,b+j*9,.39,5.2,.39,ivory);
      }
    }
    const [x,z]=point(ahead(7,98),-43);if(open(x,z,6))tower(x,z,47);
    for(let i=0;i<22;i++){
      const p=ahead(7,i*14),[u,v]=point(p,(i%2?1:-1)*(14+i%5*5));
      if(open(u,v,1))tree(u,v,i%2,1+i%3*.24);
    }
    for(let i=0;i<26;i++){
      const p=ahead(1,i*14),[x,z]=point(p,14);
      if(open(x,z,1))tree(x,z,i%2,.8+rand()*.4);
    }
    for(let i=0;i<5;i++){
      const [x,z]=point(ahead(3,42+i*53),i%2?25:-31),y=sample(x,z);
      if(!open(x,z,11))continue;
      at(x,z);
      for(let k=0;k<7;k++)box(x,y-3+k*2,z,22-k*2,4,22-k*2,k%2?0x656148:0x888464);
      for(const d of [-1,1])box(x+d*3,y+13,z,2,6,2,0x999274);
      box(x,y+19,z,11,1.83,6,0x767254);drive.block(x,z,10);
    }
    gallery(4,80,9,'CALDERA   /   RIDGE');
    for(let i=0;i<9;i++){
      const p=ahead(6,64+i*121),x=p.x,z=p.z-51,y=sample(x,z);
      if(!open(x,z,17)||!open(x-18,z,16)||!open(x+18,z,16))continue;
      at(x,z,true);
      box(x,y-9,z,58,21,38,0x9bb0b7);
      box(x,y+12,z,60,1,40,ivory);
      box(x,y-2,z+19.16,48,12,.56,slate);
      for(let k=-3;k<=3;k++)box(x+k*7,y+6,z+19.5,6.7,2,.28,0x356179);
      panel('AIR   /   0'+(i+1),x,y+11,z+19.84,0,14,2.8,'#164879');
      for(const d of [-1,0,1])drive.block(x+18*d,z,16);
      if(i===1){
        box(x,y+12,z,8,39,8,ivory);
        box(x,y+51,z,17,7,17,0x356179);
        box(x,y+58,z,18,.87,18,red);
        beam([x,y+58,z],[x,y+78,z],.38,slate);
      }
    }
    for(let i=0;i<50;i++)for(const d of [-1,1]){
      const x=-2040+i*22,z=800+15.94*d,y=sample(x,z);
      at(x,z);box(x,y-.2,z,.24,.56,.3,0x58bcfc);
    }
    // Paired pylons and radiating stays frame the long sea crossing.
    for(let i=0;i<3;i++){
      const path=w.paths[5],p=path.find(p=>p.s>450+i*227);
      const y=sample(p.x,p.z);
      at(p.x,p.z,true);
      for(const d of [-1,1]){
        const [a,b]=point(p,11*d);
        box(a,y-12,b,4,91,4,ivory);
        for(let k=-4;k<=4;k++)if(k){
          const q=path.find(q=>q.s>p.s+k*23),[u,v]=point(q,d*8.53);
          beam([a,y+54+5*abs(k),b],[u,sample(u,v)+1,v],.28,ivory,5);
        }
        if(open(a,b,2))drive.block(a,b,2);
      }
      const [a,b]=point(p,11),[u,v]=point(p,-11);
      beam([a,y+68,b],[u,y+68,v],2.34,ivory,4);
    }
  }
}
