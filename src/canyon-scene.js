// Terrain materials use signed lane coordinates, so the markings and gravel
// sit directly on the ground, without any separate floating road meshes.
function canyonGround(scene,w,shade,drive){
  const {size,stride,step,height,edge,lanes}=w;
  const ground=lt(0xffffff,0,.92);
  ground.customProgramCacheKey=()=>w.region?.name||'red';
  ground.onBeforeCompile=shader=>{
    shader.uniforms.driver=drive.driver;
    shader.uniforms.night=drive.light;
    shader.fragmentShader='uniform vec4 driver;uniform float night;\n'+shader.fragmentShader;
    shader.vertexShader='attribute vec4 routes;attribute vec4 climate;varying vec4 lane;varying vec4 biome;varying vec3 land;\n'+
      shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlane=routes;biome=climate;land=position;');
    shader.fragmentShader='varying vec4 lane;varying vec4 biome;varying vec3 land;\n'+er+'\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      vec2 p=land.xz;
      float grain=hash(floor(p*36.))-.5;
      float grit=noise2(p*3.8)-.5;
      float patchiness=noise2(p*.041)+.36*noise2(p*.4);
      float dunes=smoothstep(.24,.58,biome.x+.15*grit);
      float rock=smoothstep(.23,.58,biome.y+.12*grit);
      vec3 dirt=mix(vec3(.31,.101,.044),vec3(.64,.332,.139),patchiness*.91);
      dirt=mix(dirt,vec3(.72,.445,.202)*(1.+.055*sin(p.y*10.+6.*noise2(p*.33))),dunes);
      dirt=mix(dirt,mix(vec3(.29,.077,.042),vec3(.57,.198,.099),.5+.5*sin(land.y*1.45+patchiness*2.)),rock*.81);
      // The signed distance keeps the centre lines sharp. It tears where two
      // bends meet, so the road edge follows the plain distance instead.
      float road=max(mix(abs(lane.x),lane.y,smoothstep(3.6,5.2,lane.y)),lane.y-3.);
      float trail=max(mix(abs(lane.z),lane.w,smoothstep(2.6,4.,lane.w)),lane.w-3.);
      float gravel=1.-smoothstep(4.,5.7,trail+.78*grit);
      float wear=1.-smoothstep(.25,.85,abs(abs(trail-2.15)-.85));
      vec3 track=mix(vec3(.58,.324,.158),vec3(.34,.139,.058),wear*.63);
      dirt=mix(dirt,track,gravel);
      dirt*=.91+.21*grit+.14*grain;
      dirt=mix(dirt,vec3(.28,.18,.114)*(.94+.23*grit+.11*grain),1.-smoothstep(7.,9.5,road+grit));
      float aa=clamp(fwidth(road)*.56,.012,.65);
      vec3 tar=vec3(.076,.079,.086)*(.89+.14*patchiness+.11*grit+.19*grain);
      tar*=1.-.116*(1.-smoothstep(.08,.62,abs(abs(road-3.27)-.87)));
      float yellow=1.-smoothstep(.076-aa,.076+aa,abs(road-.165));
      float white=1.-smoothstep(.085-aa,.085+aa,abs(road-6.21));
      float fade=(.88+.17*grit)*(1.-smoothstep(70.,210.,distance(cameraPosition,land)));
      tar=mix(tar,vec3(.94,.54,.066),yellow*fade);
      tar=mix(tar,vec3(.85,.80,.665),white*fade*smoothstep(4.1,5.1,trail));
      diffuseColor.rgb=mix(tar,dirt,smoothstep(6.68,6.91,road+.13*grit));
      ${w.region?frontierPaint(w):dustPaint()}${driverLamps}
      // SURFACE_SCANS
      diffuseColor.rgb*=mix(vec3(1.),vec3(.42,.48,.60),biome.z);
    `);
    terrainShader(shader,drive);
  };
  const tile=w.region?100:40,indices=[];
  for(let j=0;j<tile;j++)for(let i=0;i<tile;i++){
    const a=j*(tile+1)+i,b=a+tile+1;
    indices.push(a,b,a+1,a+1,b,b+1);
  }
  // Preserve every perimeter vertex at distance, so adjacent tiles can
  // switch independently without opening cracks at the seam.
  const coarse=[],tiles=[];
  for(let j=0;j<tile;j+=4)for(let i=0;i<tile;i+=4){
    const a=j*(tile+1)+i,b=a+4*(tile+1),mid=a+2*(tile+1)+2;
    const ring=[a];
    if(!i)for(let k=1;k<4;k++)ring.push(a+k*(tile+1));
    ring.push(b);
    if(j+4===tile)for(let k=1;k<4;k++)ring.push(b+k);
    ring.push(b+4);
    if(i+4===tile)for(let k=1;k<4;k++)ring.push(b+4-k*(tile+1));
    ring.push(a+4);
    if(!j)for(let k=1;k<4;k++)ring.push(a+4-k);
    for(let k=0;k<ring.length;k++)coarse.push(mid,ring[k],ring[(k+1)%ring.length]);
  }
  const high=new bt().setIndex(indices).index,low=new bt().setIndex(coarse).index;
  for(let z=0;z<size;z+=tile)for(let x=0;x<size;x+=tile){
    const g=new bt(),v=[],n=[],l=[],t=[];
    for(let j=z;j<=z+tile;j++)for(let i=x;i<=x+tile;i++){
      const k=j*stride+i,a=i*step-edge,b=j*step-edge;
      v.push(a,height[k],b);
      const dx=(height[k-1]??height[k])-(height[k+1]??height[k]);
      const dz=(height[k-stride]??height[k])-(height[k+stride]??height[k]);
      const norm=1/Math.hypot(dx,2*step,dz);
      n.push(dx*norm,2*step*norm,dz*norm);
      l.push(lanes[4*k],lanes[4*k+1],lanes[4*k+2],lanes[4*k+3]);
      t.push(w.dune(a,b),w.region?ff((height[k]-(w.isle?200:w.ice?490:285))/105):w.stone(a,b),shade[k],w.junction?.[k]||0);
    }
    g.setIndex(high);
    for(const [name,data,width] of [['position',v,3],['normal',n,3],['routes',l,4],['climate',t,4]])
      g.setAttribute(name,new Ke(data,width));
    const mesh=Xt(scene,g,ground);
    mesh.receiveShadow=true;
    mesh.renderOrder=-1;
    if(w.region)tiles.push({g,x:(x+tile/2)*step-edge,z:(z+tile/2)*step-edge});
  }
  return (x,z)=>{
    for(const tile of tiles){
      const index=(tile.x-x)**2+(tile.z-z)**2<(drive.profile?.ground||1200)**2?high:low;
      if(tile.g.index!==index)tile.g.setIndex(index);
    }
  };
}

// Small static details are merged into regional buffers instead of individual
// draw calls. Local coordinates make the same batches usable for a distant mesa
// or a roadside marker.
function canyonScenery(scene,drive){
  drive.parked=[];
  const w=drive.world,rand=oi(975831),{sample,offset}=w;
  const colors=new Map(),chunks=new Map();
  const color=hex=>{
    if(!colors.has(hex))colors.set(hex,new we(hex));
    return colors.get(hex);
  };
  const mat=lt(0xffffff,0,.86,{vertexColors:true,side:Ut});
  mat.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 desertPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ndesertPos=position;');
    shader.fragmentShader='varying vec3 desertPos;\n'+er+'\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec3 p=desertPos;
      float dust=noise2(p.xz*.18+p.y*.16);
      float layers=p.y*1.82+.42*sin(p.x*.14)+.62*cos(p.z*.11)+dust*.6;
      float sandstone=smoothstep(.07,.25,diffuseColor.r-diffuseColor.g);
      diffuseColor.rgb*=.91+.15*dust+.08*(hash(floor((p.xy+p.z*.45)*7.))-.5)
          +sandstone*(.075*sin(layers)+.044*sin(layers*4.)+.15*smoothstep(.75,.92,sin(layers*.23)));
    `);
  };
  let batch;
  function at(x,z,far=false){
    const key=far?'geology':Math.floor(x/375)+Math.floor(z/375)*32;
    if(!chunks.has(key))chunks.set(key,{...structureBatch(),x:(Math.floor(x/375)+.5)*375,z:(Math.floor(z/375)+.5)*375,far});
    batch=chunks.get(key);
  }
  function face(a,b,c,d,col,shade=1){
    pushFace(batch,[a,b,c,d],color(col%0x1000000),Math.floor(col/0x1000000),shade);
  }
  const {beam,box}=structureTools(face);
  // Bake soft distant cliff shadows into the terrain vertices. This also
  // works in Performance mode where the dynamic shadow map is disabled.
  const shade=new Float32Array(w.height.length);
  function shadow(x,z,r,opacity){
    const cx=(x+w.edge)/w.step,cz=(z+w.edge)/w.step,radius=r/w.step;
    for(let j=Math.max(0,Math.floor(cz-radius));j<=Math.min(w.size,cz+radius);j++){
      for(let i=Math.max(0,Math.floor(cx-radius));i<=Math.min(w.size,cx+radius);i++){
        const k=j*w.stride+i,d=((cx-i)**2+(cz-j)**2)/(radius*radius);
        shade[k]=Math.max(shade[k],opacity*pe((1-d)*3));
      }
    }
  }
  let frontierCull,palmCull;
  const contact=contactShade(scene,drive);
  if(w.region){
    mat.customProgramCacheKey=()=> 'frontierStructures';
    mat.onBeforeCompile=shader=>{
      shader.uniforms.night=drive.light;
      shader.fragmentShader='uniform float night;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
        #include <emissivemap_fragment>
        float pane=1.-step(.012,distance(diffuseColor.rgb,vec3(.0356,.1195,.1912)));
        totalEmissiveRadiance+=night*(pane*vec3(1.,.61,.235)+smoothstep(.79,.97,diffuseColor.r)*vec3(.05,.04,.022));
      `);
    };
    function template(fn){
      const saved=batch;
      batch=structureBatch();fn();
      const g=structureGeometry(batch,true);batch=saved;
      return g;
    }
    frontierCull=frontierScenery(scene,drive,{at,box,face,beam,shadow,template,mat,contact});
  }else{
  const geology=oi(8271);
  function mesa(x,z,r,h,background=false){
    at(x,z,true);
    const y=background?54:sample(x,z),sides=11;
    const shape=geology(),width=.41+shape*1.16;
    if(!background){
      const slices=Math.ceil(h/r*9);
      for(let n=0;n<=slices;n++){
        const u=n/slices;
        shadow(x+h*u*.88,z+h*u*1.55,r*(1.18-(1.13-width*.49)*Math.sqrt(u)),.86);
      }
    }
    const radii=Array.from({length:sides},()=>.78+.37*rand());
    const phase=rand()*3,tilt=rand()*.22-.11;
    const rows=[],tints=[],shades=[];
    for(const [dy,scale,shade] of [[-1,1.22,0x743824],[.04,1.07,0xa64124],[.19,.82,0xb3502c],[.25,.77,0x90351f],[.28,.74,0xc76036],[.52,.67,0xa84b2d],[.55,.61,0xe07843],[.57,.56,0x9e432a],[.84,.52,0xbc5631],[.88,.48,0x833a29],[.91,.54,0xe1844d],[1,.46,0xba5e3d],[1.025,.02,0xf09960]]){
      const ring=radii.map((value,i)=>{
        const a=phase+i*zn/sides;
        const ledge=dy<=0?1:1+(width-1)*Math.sqrt(dy);
        const k=r*value*scale*ledge*(.91+.18*geology());
        return [x+k*Math.cos(a)+tilt*dy*r,y+h*dy+.067*k*Math.sin(a*2)+rand()*.016*h,z+k*Math.sin(a)];
      });
      if(rows.length){tints.push(shade);shades.push(ring.map(()=>.82+rand()*.2))}
      rows.push(ring);
    }
    // Water-cut gullies and buttresses between the hard ledges.
    carveRock(face,rows,tints,shades,background?2:3,v=>background?1:v===4||v===7?3:v===1?2:1,(a,v)=>{
      const deep=Math.max(0,Math.sin(a*8+phase*4+.5*Math.sin(v*1.9)))**7;
      return (v>10.5?.3:1)*(.045*Math.sin(a*13+v*2.1+phase)+.032*Math.sin(a*21-v*3.3)-.115*deep);
    });
    if(!background)drive.block(x,z,r*1.01);
  }
  for(let i=0;i<60;i++){
    // Enclose the square play area, including its diagonal corners.
    const a=i*zn/60,jitter=rand()*178,width=115+rand()*165;
    const r=(1450+jitter+width*1.57)/Math.max(Math.abs(Math.sin(a)),Math.abs(Math.cos(a)));
    mesa(Math.sin(a)*r,Math.cos(a)*r,width,112+rand()*245,true);
  }
  const safe=(x,z,r)=>dustDistance(x,z)>r+28&&!dustTown(x,z)&&w.paths.every(path=>path.every(p=>(p.x-x)**2+(p.z-z)**2>(r+13)**2));
  for(const [x,z,r,h] of [[-730,680,37,77],[-575,545,78,135],[-967,560,74,161],[-1070,364,65,111],[-1192,-493,52,87],[708,-936,80,162],[957,419,75,99],[455,666,49,106],[-70,-125,91,124],[566,-641,55,133],[-511,-791,101,144],[-383,715,56,133]]){
    if(safe(x,z,r*1.3))mesa(x,z,r,h);
  }
  for(let i=0;i<118;i++){
    const x=rand()*2760-1380,z=rand()*2760-1380,r=17+rand()*83;
    if(w.dune(x,z)>.55||!safe(x,z,r*1.23)||Math.hypot(x+409,z-1060)<140)continue;
    mesa(x,z,r,r*(.84+rand()*1.7));
    if(i%2===0&&safe(x+r,z,r*.52))mesa(x+r,z,r*.38,r*1.26);
  }
  // A drive-through sandstone arch spans the rim road.
  const ahead=(stop,dist)=>w.paths[stop.road].find(p=>p.s>=stop.s+dist);
  const arch=ahead(w.stops[1],92);
  const archY=sample(arch.x,arch.z);
  at(arch.x,arch.z,true);
  const rockPoint=(l,up,depth)=>[arch.x+l*Math.cos(arch.h)+depth*Math.sin(arch.h),archY+up,arch.z+l*Math.sin(arch.h)-depth*Math.cos(arch.h)];
  const ribs=[],bands=[],light=[];
  for(let i=0;i<=26;i++){
    const a=Math.PI*i/26,ring=[];
    for(let j=0;j<9;j++){
      const b=j*zn/9,width=6+rand()*2+9*Math.abs(Math.cos(a))**6;
      ring.push(rockPoint((29+width*Math.cos(b))*Math.cos(a),
        (43+8*Math.cos(b))*Math.sin(a)-5,Math.sin(b)*(9+rand()*2)));
    }
    if(ribs.length){bands.push(0xbd6039);light.push(ring.map(()=>.9+rand()*.1))}
    ribs.push(ring);
  }
  carveRock(face,ribs,bands,light,3,()=>2,(a,v)=>.07*Math.sin(a*3+v*1.3)+.045*Math.sin(a*7-v*2.1)-.09*Math.max(0,Math.sin(a*4+v*.5))**6);
  for(const sign of [-1,1]){
    const [x,,z]=rockPoint(sign*28,0,0);
    drive.block(x,z,13);
  }
  // The Narrows: staggered sandstone fins hug both sides of the highway.
  for(let d=75;d<690;d+=34){
    const p=ahead(w.stops[1],d);
    for(const side of [-1,1]){
      const r=14+geology()*18,dist=side*(r*1.42+17+geology()*9);
      const x=p.x+Math.cos(p.h)*dist,z=p.z+Math.sin(p.h)*dist;
      if(safe(x,z,r*1.35))mesa(x,z,r,r*(1.6+geology()*1.65));
    }
  }
  // Desert scrub, agave, cacti and angular talus. No plants in driving lanes.
  function scatter(x,z,near){
    const road=offset(x,z,0),trail=offset(x,z,2);
    if(dustTown(x,z)||dustDistance(x,z)<12||road<10||trail<6||Math.hypot(x+420,z-1060)<65)return;
    at(x,z);
    const y=sample(x,z),choice=rand(),k=.5+rand()*1.13;
    if(choice<.10&&w.dune(x,z)<.6){
      // Ribbed saguaro with rounded tips.
      const h=2.5*k,col=rand()<.5?0x46592f:0x566a36,n=near?9:6;
      const dome=(a,b,c,r)=>{beam([a,b,c],[a,b+r*.6,c],r,col,n,.74);beam([a,b+r*.6,c],[a,b+r*.95,c],r*.74,col,n,.2)};
      beam([x,y-.33,z],[x,y+h,z],.21*k,col,n,.8);dome(x,y+h,z,.168*k);
      for(const sign of [-1,1]){
        const yy=y+h*(.27+rand()*.23),u=x+sign*.53*k,top=yy+k*(.64+rand()*.41);
        beam([x,yy,z],[u,yy+.21*k,z],.12*k,col,n);
        beam([u,yy+.1*k,z],[u,top,z],.14*k,col,n,.82);dome(u,top,z,.115*k);
      }
    }else if(choice<.46){
      const r=(near?.23:.61)*k*(.4+rand()*1.4),col=skin('rock',choice<.25?0x93503a:0xb57a52);
      const shades=[0,1,2,3,4].map(()=>.8+rand()*.24),sides=r>.6?9:6;
      let prev;
      for(const [u,wide] of [[-.4,1.02],[.16,1.06],[.5,.8],[.74,.44],[.8,0]]){
        const ring=[];
        for(let i=0;i<=sides;i++){
          const a=(i%sides)*zn/sides,b=r*wide*(1+.21*Math.sin(a*2+x)+.13*Math.sin(a*5+z+u*4));
          ring.push([x+b*Math.cos(a),y+r*(u+.07*Math.sin(a*3+z)*(u>0?1:0)),z+b*.87*Math.sin(a)]);
        }
        if(prev)for(let i=0;i<sides;i++)face(prev[i],ring[i],ring[i+1],prev[i+1],col,shades[i%5]);
        prev=ring;
      }
      contact.add(x,z,0,r*.8,r*.7,.25+r*.6,.5);
      if(r>.58)drive.block(x,z,r*.77,y-.45,y+r*.8);
    }else{
      const sage=choice<.75,tints=sage?[0x6f7544,0x7f8250,0x5f6a3e]:[0xb99a5c,0xc8ab6b,0xa98a4e];
      for(let j=0;j<6;j++){
        const a=j*2.4,r=k*(rand()*.6+.21),light=.65+rand()*.51;
        // Each stem fans into three tapering blades.
        for(let b=0;b<(near?3:1);b++){
          const q=a+b*.8,s=r*(1-b*.17),u=x+Math.cos(q)*s,v=z+Math.sin(q)*s,wide=near?.05:.11,cx=-Math.sin(q)*wide,cz=Math.cos(q)*wide;
          const mx=nt(x,u,.45),mz=nt(z,v,.45),my=y+r*(.62+b*.13);
          face([x-cx,y-.08,z-cz],[x+cx,y-.08,z+cz],[mx+cx,my,mz+cz],[mx-cx,my,mz-cz],tints[(j+b)%3],light*.78);
          face([mx-cx,my,mz-cz],[mx+cx,my,mz+cz],[u,y+r*(1.05-b*.12),v],[u,y+r*(1.05-b*.12),v],tints[(j+b)%3],light);
        }
      }
    }
  }
  for(let i=0;i<7000;i++)scatter(rand()*2850-1425,rand()*2850-1425,false);
  function chevron(x,y,z,h,turn){
    // The board faces approaching traffic and points into the bend.
    const point=(u,v,d=0)=>[x+u*Math.cos(h)-d*Math.sin(h),y+v,z+u*Math.sin(h)+d*Math.cos(h)];
    box(x,y-.44,z,.13,2.42,.13,0x67635c);
    face(point(-.72,1.15),point(.72,1.15),point(.72,2.75),point(-.72,2.75),0xffb510);
    const ink=(u,v)=>point(u*turn,v,.023);
    for(const dir of [-1,1]){
      face(ink(-.58,1.95+dir*.68),ink(-.04,1.95+dir*.68),ink(.58,1.95),ink(.04,1.95),0x251e1b);
    }
  }
  for(const [id,path] of w.paths.entries()){
    let wire;
    for(let j=0;j<path.length-1;j++){
      const p=path[j],sx=Math.cos(p.h),sz=Math.sin(p.h);
      if(!id&&j>4&&j+5<path.length&&j%4===0){
        const bend=Math.sin(path[j+4].h-path[j-4].h),turn=Math.sign(bend);
        const x=p.x-turn*9.2*sx,z=p.z-turn*9.2*sz;
        if(Math.abs(bend)>.235&&offset(x,z,2)>7)chevron(x,sample(x,z),z,p.h-bend*.7,turn);
      }
      for(const sign of [-1,1]){
        const r=sign*((id?6:10)+rand()*21);
        scatter(p.x+sx*r,p.z+sz*r,true);
        if(j%(id?12:6))continue;
        const x=p.x+sign*sx*(id?5.8:8),z=p.z+sign*sz*(id?5.8:8),y=sample(x,z);
        if(dustTown(x,z)||dustDistance(x,z)<9||offset(x,z,0)<7.5||offset(x,z,2)<5.3)continue;
        at(x,z);
        box(x,y-.2,z,.135,1.13,.135,id?0x613b25:0xf5e3ba);
        box(x,y+.69,z,.154,.15,.154,id?0xffae27:0x291f1e);
      }
      if(id||j%10)continue;
      const x=p.x-13*sx,z=p.z-13*sz,y=sample(x,z);
      if(dustDistance(x,z)<10||offset(x,z,2)<6.2)continue;
      at(x,z);
      box(x,y-.36,z,.21,8.1,.21,0x55362a);
      box(x,y+7.2,z,3.3,.17,.19,0x513830);
      for(const dx of [-1.39,1.39]){
        box(x+dx,y+7.3,z,.15,.27,.16,0x2a3435);
        if(wire){
          const a=[x+dx,y+7.5,z],b=[wire.x+dx,wire.y+7.5,wire.z];
          const mid=a.map((v,i)=>(v+b[i])/2-(i===1?.8:0));
          beam(a,mid,.038,0x36251f,3);beam(mid,b,.038,0x36251f,3);
        }
      }
      wire={x,y,z};
    }
  }
  function sign(text,x,z,angle,height,width,fill='#16514c'){
    const canvas=document.createElement('canvas');
    canvas.width=512;canvas.height=136;
    const ctx=canvas.getContext('2d');
    ctx.fillStyle=fill;ctx.fillRect(0,0,512,136);
    ctx.strokeStyle=ctx.fillStyle='#fff1c8';ctx.lineWidth=6;
    ctx.strokeRect(9,9,494,118);
    ctx.textAlign='center';ctx.font='bold 63px sans-serif';ctx.fillText(text.toUpperCase(),256,89,460);
    const map=new _s(canvas);map.colorSpace=en;map.anisotropy=4;
    const y=sample(x,z);
    const mesh=Xt(scene,new mn(width,width*136/512),new Kt({map,side:Ut}),x,y+height,z);
    mesh.rotation.y=-angle;
    at(x,z);
    for(const k of [-.32,.32])box(x+k*width*Math.cos(angle),y-1,z+k*width*Math.sin(angle),.14,height+1,.14,0x665045);
    box(x,y+height-.16,z-.13,.3,.3,.3,0x352c24);
  }
  for(const stop of w.stops.slice(1)){
    const a=ahead(stop,45);
    const r=stop.road?9:11.5;
    sign(stop.name,a.x+r*Math.cos(a.h),a.z+r*Math.sin(a.h),a.h,3.2,6.4);
  }
  // Painted fuel canopy and a row of pumps on the right of the starting grid.
  const camp=w.paths[0][0];
  const right=(p,r,d)=>[p.x+Math.cos(p.h)*r+Math.sin(p.h)*d,p.z+Math.sin(p.h)*r-Math.cos(p.h)*d];
  const {x:fx,z:fz}=w.station,fy=sample(fx,fz);
  at(fx,fz);
  box(fx,fy-2,fz,18,6.2,11,0xdbba84);
  box(fx,fy+4.2,fz,19,.55,12,0xbc3824);
  box(fx,fy+4.75,fz,19,.18,12,0xe9d19b);
  for(const z of [-5.56,5.56])for(const x of [-6,-2,2,6])box(fx+x,fy+1.2,fz+z,3.5,2.1,.12,0x294448);
  for(const x of [-6,0,6])drive.block(fx+x,fz,5.5);
  const px=fx-13,pz=fz+8,py=sample(px,pz);
  shadow(px,pz,10,.58);shadow(fx,fz,13,.49);
  box(px,py+4.35,pz,10,.86,18,0xe34524);
  box(px,py+4.65,pz,10.1,.24,18.1,0xfbe4b0);
  for(const dz of [-6,0,6]){
    box(px,py-1.5,pz+dz,.51,6,.51,0xf3d39b);
    box(px-1,py-1,pz+dz,1.1,2.8,.83,0xc74127);
    box(px-1,py+1.12,pz+dz,1.13,.39,.86,0x263944);
    drive.block(px-.5,pz+dz,1.2);
  }
  sign('FUEL   87',px,pz+6,camp.h,6.9,10,'#ae311b');
  // Lattice mine headframe and a steel water tower.
  for(const id of [3,7]){
    const [x,z]=right(w.stops[id],-35,56),y=sample(x,z),mine=id===3,H=mine?26:16;
    at(x,z,true);
    shadow(x,z,10,.44);
    for(let k=0;k<4;k++){
      const a=k*tt/2+tt/4;
      const leg=(a,h)=>[x+Math.sin(a)*(6-h*.11),y+h,z+Math.cos(a)*(6-h*.11)];
      beam(leg(a,-3),leg(a,H),.33,0x49332a);
      for(let h=0;h<H-3;h+=4)beam(leg(a,h),leg(a+tt/2,h+4),.18,0x684733);
      const p=leg(a,0);drive.block(p[0],p[2],.45);
    }
    if(mine){
      box(x,y+H,z,9,4,6,0x934526);
      box(x,y+H+4,z,10,.51,7,0x423433);
      for(let i=0;i<3;i++)box(x+3*i-3,y+H+1,z+3,1.7,1.32,.2,0x263638);
    }else{
      beam([x,y+H,z],[x,y+H+7,z],6,0xc9b086,18);
      beam([x,y+H+7,z],[x,y+H+10,z],6.45,0x914020,18,.02);
      for(let i=0;i<3;i++)beam([x,y+H+3*i,z],[x,y+H+3*i+.4,z],6.13,0x834331,18);
      beam([x+14,y-3,z],[x+14,y+24,z],.55,0xc9b086,6,.48);
      for(let i=0;i<12;i++){
        const a=i*tt/6;
        const blade=(r,b)=>[x+14+r*Math.sin(b),y+23+r*Math.cos(b),z+.65];
        face(blade(1,a),blade(6,a+.05),blade(6,a+.37),blade(1,a+.12),0xdcccb6);
      }
    }
  }
  const palms=[{items:[]},{items:[]}];
  dustDistrict(scene,drive,{at,box,face,beam,shadow,palms,contact});
  palmCull=expeditionForest(scene,drive,palms,{isle:true});
  }
  const decorate=mat.onBeforeCompile;
  mat.onBeforeCompile=shader=>{decorate(shader);structureShader(shader,drive)};
  const near=[];
  for(const b of chunks.values()){
    const g=structureGeometry(b);g.computeBoundingSphere();
    const mesh=Xt(scene,g,mat);
    mesh.castShadow=mesh.receiveShadow=true;
    if(!b.far)near.push({mesh,x:b.x,z:b.z});
  }
  const moving=dustMoving(scene,drive);
  const groundCull=canyonGround(scene,w,shade,drive);
  return (x,z)=>{
    groundCull(x,z);frontierCull?.(x,z);palmCull?.(x,z);contact.update(x,z);moving(x,z);
    for(const part of near)part.mesh.visible=(x-part.x)**2+(z-part.z)**2<((drive.profile?.reach||2400)+266)**2;
  };
}

function canyonScene(drive,model){
  const w=drive.world,region=w.region;
  drive.time={value:0};drive.light={value:0};drive.driver={value:[0,0,0,0]};
  if(!drive.mission)drive.state.cards=frontierBook(w).dustCards||0;
  const scene=new vs(),sky=_y(scene,{sky:region?.sky||0x3885bf,haze:region?.haze||0xffd5a0,sun:0xffe1a8,dir:[-.48,.44,-.76]},!region);
  const dusk=region||drive.night;
  if(dusk)frontierSky(sky,drive);
  if(w.solara){
    baySky(sky);
    drive.light.value=drive.night?1:0;
    // Increase depth precision on the 11.5 km frustum without clipping the hood.
    Wn.near=he.cam===2?.19:.58;
  }
  scene.background=new we(0xffd1a1);
  scene.fog=new _a(region?.haze||0xffd1a1,region?.00044:.00096);
  const sun=new Qi(0xffebc3,2.46);
  sun.castShadow=he.quality>0;
  const shadowSize=drive.profile?.shadow||2048;
  sun.shadow.mapSize.set(shadowSize,shadowSize);
  // Cover the road ahead. Shadows used to start 56 m in front of the car.
  const spread=105,lead=62,sunDir=Wt(-64,72,-112).normalize();
  const sunRight=Wt(sunDir.z,0,-sunDir.x).normalize(),sunUp=sunDir.clone().cross(sunRight),focus=Wt(0,0,0);
  Object.assign(sun.shadow.camera,{left:-spread,right:spread,top:spread,bottom:-spread,near:.1,far:540});
  sun.shadow.normalBias=.06;sun.shadow.bias=-.00009;
  const fill=new br(0xc8e1ff,region?0xa59684:0xeeb394,1.34);
  function bayLighting(dark){
    scene.fog.color.set(dark?0x252945:0xc6dce7);
    scene.environmentIntensity=dark?.29:.63;
    sun.color.set(dark?0x9cbaff:0xffe1bb);
    sun.intensity=dark?.76:3.34;
    fill.color.set(dark?0x8aa9ff:0xbad9ff);
    fill.groundColor.set(dark?0xb18083:0xd1ad89);
    fill.intensity=dark?.62:1.13;
  }
  if(w.solara){
    bayLighting(!!drive.night);
    sun.target.position.set(drive.state.x,drive.state.y,drive.state.z);
    sun.position.copy(sun.target.position).addScaledVector(sunDir,360);
    sun.shadow.camera.far=690;
    sun.shadow.normalBias=.045;
    sun.shadow.bias=-.000055;
  }
  scene.add(sun,sun.target,fill);
  if(w.solara)solaraSea(scene,w,drive);else if(region)frontierHorizon(scene,w,drive);

  if(!drive.mission&&!region)desertArches(scene,w);
  const cull=w.solara?solaraScene(scene,drive):canyonScenery(scene,drive),s=drive.state;
  sky.position.set(s.x,s.y,s.z);
  cull(s.x,s.z);
  // Filter the probe here. The renderer never frees the copy it makes itself.
  const probe=Wf(li,scene,Wt(s.x,s.y+2,s.z),he.quality===2?256:128),filter=new Po(li);
  const env=filter.fromCubemap(probe.texture);
  scene.environment=env.texture;
  filter.dispose();probe.dispose();
  scene.environmentIntensity=.59;
  if(sun.castShadow)softShadowEdge(scene);
  scene.add(model.root);
  const axle=model.wheels.map(w=>w.position.y);
  let fitted;
  const trail=Ym(scene,model,drive.car,canyonLaunch?.preview??Je?.loan??he.id);
  const wing=model.body.getObjectByName('Airbrake');
  const fitKit=!drive.car.terrain;
  const pack=drive.opponents.map((r,i)=>{
    scene.add(Vr[i].root);
    for(const wheel of Vr[i].wheels)wheel.rotation.order='YXZ';
    return Vr[i];
  });
  let heading=s.h,cameraGrade=s.grade,night=null;
  return {scene,render(dt){
    drive.time.value=s.clock;
    if(w.solara)scene.fog.density=nt(.00034,.000147,pe((s.y-95)/190));
    const {world,car}=drive;
    if(dusk){
      const dark=!!(s.trial||drive.night);
      if(night!==dark){
        night=dark;drive.light.value=dark?1:0;
        scene.fog.color.set(dark?0x192340:region.haze);
        scene.environmentIntensity=dark?.12:.56;
        sun.color.set(dark?0x90acff:w.ice?0xfff7ef:0xffedcb);
        sun.intensity=dark?.64:w.ice?1.93:2.46;
        fill.intensity=dark?.45:1.37;
        if(w.solara)bayLighting(dark);
      }
      const a=drive.driver.value;
      a[0]=s.x;a[1]=s.z;a[2]=Math.sin(s.h);a[3]=-Math.cos(s.h);
    }
    const speed=s.v*3.6/car.speed;
    if(wing){
      const target=.134*pe((s.v-24)/17+(s.braking?pe(s.v/28):0));
      wing.position.y=nt(wing.position.y,target,1-Math.exp(-dt*6));
    }
    const crash=s.tumbling||s.overturned,grounded=!s.air&&!crash;
    const rideY=grounded?s.floor+s.ride:s.y;
    Ja(model.root,{x:s.x,y:rideY,z:s.z,g:s.pitch,h:s.body},w.solara?.018:.004);
    model.root.rotation.z=s.roll;
    // Only a rolling car needs the cabin pivot. Upright cars rotate at tyre level.
    if(crash){
      const pivot=car.z[4]*.5;
      model.root.position.y+=pivot+s.lift;
      model.root.translateY(-pivot);
    }
    if(fitKit&&fitted!==drive.kit){
      fitted=drive.kit;
      model.wheels.forEach(wheel=>{
        const scale=fitted?1.09:1;
        wheel.scale.set(fitted?1.105:1,scale,scale);
      });
    }
    if(fitKit&&drive.kit)model.body.position.y+=.079;
    model.body.position.y-=s.compression;
    model.tail.emissive.setRGB(s.braking?9:2.5,s.braking?.106:.012,.01);
    for(let i=0;i<model.wheels.length;i++){
      const wheel=model.wheels[i],index=(wheel.position.z<0?0:2)+(wheel.position.x<0?0:1);
      const offset=s.air?-.065:s.travel[index];
      wheel.position.y=nt(wheel.position.y,axle[i]*wheel.scale.y+offset,grounded||!dt?1:1-Math.exp(-dt*32));
      wheel.rotation.order='YXZ';
      wheel.rotation.x-=(s.reverse?-1:1)*tyreSpeed(car,s,wheel,s.v)*dt/(car.z[9]*wheel.scale.y);
      if(wheel.position.z<0)wheel.rotation.y=-s.wheelAngle;
    }
    // Smooth the chase camera independently of the tyre contacts.
    cameraGrade=crash?0:nt(cameraGrade,pe(Math.tan(s.pitch),-.31,.31),dt?1-Math.exp(-dt*15):1);
    heading+=Math.atan2(Math.sin(s.cameraH-heading),Math.cos(s.cameraH-heading))*(dt?1-Math.exp(-dt*8):1);
    // Tall and long cars need the camera higher and further back.
    const hood=he.cam===2&&!crash,tall=Math.max(0,car.z[4]-1.45),dist=hood?-1.04:(he.cam===1?9.3:6.9)+as.lag+tall*1.5+Math.max(0,car.z[1]-2.3);
    const h=hood?s.body:heading,fx=Math.sin(h),fz=-Math.cos(h);
    const x=s.x-fx*dist,z=s.z-fz*dist,up=hood?car.z[3]+.33:(he.cam===1?3.55:2.57)+tall*1.25;
    const y=Math.max((world.solara?world.sample(x,z,s.y):world.sample(x,z))+(hood?1:1.18),s.y+up-dist*cameraGrade*.83);
    const kick=s.shake*(hood?.045:.105);
    Wn.position.set(x,y+kick*Math.sin(s.clock*107),z);
    const look=hood?21:11;
    Wn.lookAt(s.x+fx*look,s.y+(hood?.87:.75)+cameraGrade*look*.77,s.z+fz*look);
    Wn.rotateZ(kick*.15*Math.sin(s.clock*79));
    if(w.solara)Wn.near=hood?.19:.58;
    Wn.fov=60+as.fov;Wn.updateProjectionMatrix();
    sky.position.copy(Wn.position);
    focus.set(s.x+Math.sin(heading)*lead,0,s.z-Math.cos(heading)*lead);
    focus.y=(s.y+world.sample(focus.x,focus.z,w.solara?s.y:undefined))/2;
    // Move the shadow map in whole texels so edges don't crawl at speed.
    const texel=2*spread/shadowSize;
    for(const axis of [sunRight,sunUp]){
      const at=axis.dot(focus);
      focus.addScaledVector(axis,Math.round(at/texel)*texel-at);
    }
    sun.target.position.copy(focus);sun.position.copy(focus).addScaledVector(sunDir,w.solara?360:270);
    drive.opponents.forEach((r,i)=>{
      const car=pack[i];
      car.root.visible=!r.out&&(r.x-s.x)**2+(r.z-s.z)**2<520**2;
      if(!car.root.visible)return;
      Ja(car.root,{x:r.x,y:r.air?r.y:r.rideY,z:r.z,g:r.pitch,h:r.h},w.solara?.018:.004);
      car.root.rotation.z=r.roll;
      for(const wheel of car.wheels)wheel.rotation.x-=r.v*dt/je[r.id].z[9];
    });
    Wn.updateMatrixWorld();drive.live=true;
    cull(s.x,s.z);
    trail(s,dt,model.root,false,0,0,as.kick);
    sg(scene,Wn,0,s.v,he.quality,0,nr);
    canyonHUD(drive,speed);
  },destroy(){
    if(w.solara){Wn.near=.06;Wn.updateProjectionMatrix()}
    env.dispose();
    const textures=new Set(Object.values(drive.maps||{}));
    drive.canopy?.dispose();
    const mats=new Set(),geos=new Set();
    scene.traverse(obj=>{if(obj.isInstancedMesh)obj.dispose();if(obj.geometry)geos.add(obj.geometry);if(obj.material)mats.add(obj.material)});
    for(const m of mats){if(m.map&&m.map!==drive.canopy?.texture)textures.add(m.map);m.dispose()}
    for(const map of textures)map.dispose();
    for(const g of geos)g.dispose();
    sun.shadow.dispose();
  }};
}
