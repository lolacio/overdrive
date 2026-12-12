// The four lightweight models are already generated and cached by starters.py.
// Load them only when entering an expedition. The player model stays separate.
const expeditionModels=[36,37,38,42];
const graphicsTiers=[
  {tree:100,building:620,reach:9000,car:52,mid:150,traffic:1800,grass:80,ground:900,aniso:2,shadow:0},
  {tree:140,building:850,reach:9000,car:85,mid:230,traffic:1800,grass:115,ground:1200,aniso:4,shadow:2048},
  {tree:185,building:1100,reach:9000,car:132,mid:320,traffic:1800,grass:150,ground:1500,aniso:8,shadow:3072}
];
// Distances reach past the point where an object is a pixel or two wide, so
// nothing appears in view. Skipping what is behind the camera pays for it.
// Keep nearby objects in every direction, because their shadows can be seen.
function expeditionView(drive,keep,margin){
  // Draw everything until the first frame, including into the reflection probe.
  if(!drive.live)return ()=>true;
  const dir=Wt(0,0,0);
  Wn.getWorldDirection(dir);
  const len=Math.hypot(dir.x,dir.z)||1,fx=dir.x/len,fz=dir.z/len;
  const ox=Wn.position.x,oz=Wn.position.z,wide=Math.tan(Wn.fov*Math.PI/360)*Wn.aspect*1.25;
  return (x,z,d)=>{
    if(d<keep*keep)return true;
    const u=x-ox,v=z-oz,front=u*fx+v*fz;
    return front>-margin&&Math.abs(u*fz-v*fx)<Math.max(0,front)*wide+margin;
  };
}
// Ease dynamic shadows out before the edge of their map.
function softShadowEdge(scene){
  const seen=new Set();
  scene.traverse(obj=>{
    const mat=obj.material;
    if(!obj.receiveShadow||!mat?.isMeshStandardMaterial||seen.has(mat))return;
    seen.add(mat);
    const compile=mat.onBeforeCompile,key=mat.customProgramCacheKey();
    mat.customProgramCacheKey=()=>key+'-soft-edge';
    mat.onBeforeCompile=(shader,renderer)=>{
      compile.call(mat,shader,renderer);
      shader.fragmentShader=shader.fragmentShader.replace('#include <shadowmap_pars_fragment>',
        rt.shadowmap_pars_fragment.replace('shadowCoord.z += shadowBias;',`
          vec2 border=abs(shadowCoord.xy-.5);
          shadowIntensity*=1.-smoothstep(.36,.498,max(border.x,border.y));
          shadowCoord.z+=shadowBias;`));
    };
    mat.needsUpdate=true;
  });
}
async function prepareExpedition(drive,quality){
  const w=drive.world,files=['tar','normal','rough','trail','rock','wall'];
  if(w.region)files.push('bark',w.ice?'snow':'grass');
  if(!w.region||w.isle)files.push('sand');
  const textures={};
  await Promise.all(files.map(async name=>{
    const img=new Image();
    img.src='materials/'+terrainFiles[name]+'.jpg';
    await img.decode();
    const map=new _s(img);
    if(!['rough','normal'].includes(name))map.colorSpace=en;
    map.wrapS=map.wrapT=Ys;
    map.anisotropy=graphicsTiers[quality].aniso;
    textures[name]=map;
  }));
  drive.maps=textures;
  drive.profile=graphicsTiers[quality];
}
const trafficPaint=[0xdbb779,0xdbdfe8,0x2f4151,0x4489b8,0xb12a22,0xb3b5be,0x19191f,0x2d6153,0x912820,0x303963,0xc16523,0x767986];

// Pack the generator's material groups once per body style. Further passes
// weld vertices on a coarse grid for distant cars, preserving each finish.
// compact is the number of grid cells per metre, or 0 for full detail.
// Wheel vertices keep their hub coordinates so one draw can animate every car.
function fleetGeometry(model,compact){
  const pts=[],norm=[],color=[],metal=[],wheel=[],indices=[];
  model.updateMatrixWorld(true);
  model.traverse(mesh=>{
    if(!mesh.isMesh)return;
    const geo=mesh.geometry,attr=geo.attributes,material=mesh.material;
    const name=material.name,glass=name==='Smoke',paint=name==='Paint';
    const tail=name==='Stop',lamp=name==='LED',part=mesh.parent;
    const hub=part.name.startsWith('Wheel_')?part:part.parent?.name.startsWith('Wheel_')?part.parent:null;
    const base=glass?new we(0x243846):material.color;
    const vertex=Wt(0,0,0),dir=vertex.clone(),seen=new Map(),map=[];
    const smooth=glass||paint;
    for(let i=0;i<attr.position.count;i++){
      vertex.fromBufferAttribute(attr.position,i).applyMatrix4(mesh.matrixWorld);
      const cell=compact?Math.round(vertex.x*compact)+64*Math.round(vertex.y*compact)+4096*Math.round(vertex.z*compact):i;
      if(compact&&seen.has(cell)){map.push(seen.get(cell));continue}
      const index=pts.length/3;
      if(compact)seen.set(cell,index);
      map.push(index);
      dir.fromBufferAttribute(attr.normal,i).transformDirection(mesh.matrixWorld);
      pts.push(vertex.x,vertex.y,vertex.z);norm.push(dir.x,dir.y,dir.z);
      color.push(base.r,base.g,base.b);
      metal.push(paint?1:tail?2:lamp?3:0,smooth?.49:material.metalness,smooth?.185:material.roughness);
      wheel.push(hub&&!compact?1:0,hub?.position.y||0,hub?.position.z||0);
    }
    const source=geo.index?.array;
    for(let j=0;j<(source?.length??map.length);j+=3){
      const a=map[source?source[j]:j],b=map[source?source[j+1]:j+1],c=map[source?source[j+2]:j+2];
      if(a!==b&&b!==c&&a!==c)indices.push(a,b,c);
    }
  });
  const g=new bt();
  for(const [name,data] of [['position',pts],['normal',norm],['finish',metal],['alloy',color],['hub',wheel]])
    g.setAttribute(name,new Ke(data,3));
  g.setIndex(indices);
  return g;
}
function expeditionFleet(scene,drive){
  if(!drive.maps)return ()=>{};
  const cars=[...drive.traffic.cars,...drive.parked],profile=drive.profile,w=drive.world;
  const paint=trafficPaint.map(value=>new we(value));
  const fleet=expeditionModels.map((id,index)=>{
    const body=ko[id+je.length],material=lt(0xffffff,.24,.45,{side:Ut});
    material.envMapIntensity=1.36;
    material.onBeforeCompile=shader=>{
      shader.vertexShader='attribute vec3 finish,alloy,hub;attribute vec2 motion;varying vec3 finishV,coat;varying float stopV;\n'+shader.vertexShader
        .replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
          float spin=motion.x*hub.x;
          mat2 rotateHub=mat2(cos(spin),sin(spin),-sin(spin),cos(spin));
          objectNormal.yz=rotateHub*objectNormal.yz;`)
        .replace('#include <begin_vertex>',`#include <begin_vertex>
          transformed.yz=rotateHub*(position.yz-hub.yz)+hub.yz;
          finishV=finish;coat=finish.x==1.?instanceColor:alloy;stopV=motion.y;`);
      shader.uniforms.twilight=drive.light;
      shader.fragmentShader='uniform float twilight;varying vec3 finishV,coat;varying float stopV;\n'+shader.fragmentShader
        .replace('#include <color_fragment>','diffuseColor.rgb=coat;')
        .replace('#include <roughnessmap_fragment>','float roughnessFactor=finishV.z;')
        .replace('#include <metalnessmap_fragment>','float metalnessFactor=finishV.y;')
        .replace('#include <emissivemap_fragment>',`
          if(finishV.x==2.)totalEmissiveRadiance=vec3(1.9,.009,.008)*(1.+stopV*3.);
          if(finishV.x==3.)totalEmissiveRadiance=vec3(.93,1.,1.09)*(.87+twilight*4.);`);
    };
    return [0,10,2.6].map(compact=>{
      const geo=fleetGeometry(body,compact);
      geo.setAttribute('motion',new Bi(new Float32Array(cars.length*2),2));
      const mesh=new on(geo,material,cars.length);
      mesh.setColorAt(0,paint[0]);mesh.frustumCulled=false;
      mesh.castShadow=!compact;mesh.receiveShadow=!compact;
      scene.add(mesh);return mesh;
    });
  });
  const anchor=jt(scene);anchor.visible=false;
  const contact=lh(anchor,2.55,5.16,.88);
  contact.material.vertexShader=contact.material.vertexShader.replace('modelViewMatrix*vec4','modelViewMatrix*instanceMatrix*vec4');
  const shadows=new on(contact.geometry,contact.material,cars.length);
  shadows.frustumCulled=false;scene.add(shadows);
  contact.updateMatrix();
  const matrix=new Ze();
  let clock=0;
  return (x,z)=>{
    const now=drive.state.clock,dt=Math.min(.2,now-clock);clock=now;
    for(const set of fleet)for(const mesh of set)mesh.count=0;
    shadows.count=0;
    const seen=expeditionView(drive,60,12);
    for(const c of cars){
      const d=(c.x-x)**2+(c.z-z)**2;
      if(d>profile.traffic**2||!seen(c.x,c.z,d))continue;
      const level=d>profile.mid**2?2:d>profile.car**2?1:0;
      const id=c.paint%fleet.length,mesh=fleet[id][level],slot=mesh.count++;
      const r=Math.cos(c.h),t=Math.sin(c.h),y=c.y??w.sample(c.x,c.z);
      const slope=(a,b)=>c.y!=null?0:Math.atan((w.sample(c.x+a,c.z+b)-w.sample(c.x-a,c.z-b))*.5);
      anchor.position.set(c.x,y+.021,c.z);
      anchor.rotation.set(slope(t,-r),-c.h,slope(r,t),'YXZ');anchor.updateMatrix();
      mesh.setMatrixAt(slot,anchor.matrix);mesh.setColorAt(slot,paint[c.paint%paint.length]);
      c.spin=((c.spin||0)-(c.hold?0:c.v||0)*dt/je[expeditionModels[id]].z[9])%zn;
      mesh.geometry.attributes.motion.setXY(slot,c.spin,c.hold?1:0);
      if(d<450**2)shadows.setMatrixAt(shadows.count++,matrix.multiplyMatrices(anchor.matrix,contact.matrix));
    }
    shadows.instanceMatrix.needsUpdate=true;
    for(const group of fleet)for(const mesh of group){
      mesh.visible=mesh.count>0;
      if(!mesh.visible)continue;
      mesh.instanceMatrix.needsUpdate=mesh.instanceColor.needsUpdate=mesh.geometry.attributes.motion.needsUpdate=true;
    }
  };
}

// Blend physical surface scans in world metres. Use a rotated second octave
// on large ground areas so a repeating square isn't visible on the hills.
function terrainShader(shader,drive){
  const {world:w,maps}=drive;
  if(!maps)return;
  const names=['tar','normal','rough','trail','rock',w.ice?'snow':w.region?'grass':'sand'];
  if(w.isle)names.push('sand');
  for(const name of names){
    shader.uniforms['scan_'+name]={value:maps[name]};
    shader.fragmentShader='uniform sampler2D scan_'+name+';\n'+shader.fragmentShader;
  }
  shader.fragmentShader=shader.fragmentShader.replace('// SURFACE_SCANS',`
    float pathSurface=1.-smoothstep(6.6,6.97,road);
    float offsetD=distance(cameraPosition,land);
    vec2 turnUV=mat2(.782,.623,-.623,.782)*p;
    vec2 roadUV=p*.188;
    vec3 pavement=texture2D(scan_tar,roadUV).rgb;
    float asphaltR=texture2D(scan_rough,roadUV).r;
    vec2 asphaltN=texture2D(scan_normal,roadUV).rg*2.-1.;
    vec3 scree=texture2D(scan_trail,turnUV*.214).rgb;
    vec3 granite=texture2D(scan_rock,vec2(p.x*.49+p.y*.77,land.y+.24*p.y)*.087).rgb;
    vec3 cover=texture2D(scan_${names[5]},p*.183).rgb;
    cover=mix(cover,texture2D(scan_${names[5]},turnUV*.038).rgb,.16+.26*broadScale);
    ${w.isle?'cover=mix(cover,texture2D(scan_sand,turnUV*.13).rgb,dunes);':''}
    vec3 vegetation=mix(vec3(.32),clamp(cover*4.8,vec3(.08),vec3(2.6)),.82);
    ${w.region&&!w.ice?'vegetation=vec3(.31)+clamp(cover*4.6,vec3(.02),vec3(1.54));':''}
    ${w.ice?'vegetation=vec3(.48)+cover*.91;':''}
    ${!w.region?'vegetation=vec3(.42)+cover*1.7;':''}
    float cliffs=${w.region?'max(ridge,biome.y*.78)':'rock'};
    vec3 patina=mix(vegetation,clamp(.21+granite*4.,vec3(.21),vec3(1.75)),cliffs);
    float rut=max(gravel,1.-smoothstep(7.13,9.2,road));
    patina=mix(patina,vec3(.4)+scree*2.6,rut*${w.ice?'.37':'.88'});
    ${w.region?'if(abs(city.x)<377.&&abs(city.y)<217.)patina=.74+scree*.95;':
      'if(p.x> -550.&&p.x<210.&&p.y>780.&&p.y<1170.)patina=.71+scree*1.14;'}
    vec3 finish=clamp(.39+pavement*5.84,vec3(.29),vec3(1.72));
    float paintLine=smoothstep(.17,.62,max(diffuseColor.r,diffuseColor.g));
    finish=mix(finish,vec3(.92+.12*grit),paintLine);
    diffuseColor.rgb*=mix(vec3(.86),mix(patina,finish,pathSurface),1.-smoothstep(99.,635.,offsetD));
  `.replace('broadScale','noise2(p*.011)'))
    .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      roughnessFactor=mix(roughnessFactor,clamp(asphaltR*.7+.21,.48,.93),pathSurface);
      ${w.ice?'roughnessFactor=mix(roughnessFactor,.21,dunes*(1.-pathSurface));':''}`)
    .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      vec3 bump=mat3(viewMatrix)*vec3(asphaltN.x,0.,asphaltN.y);
      normal=normalize(normal+bump*pathSurface*.61*(1.-smoothstep(45.,105.,offsetD)));`);
}

// Project stone and plaster into the local coordinates of each building.
// The glass retains a separate specular response and the night emission.
function structureShader(shader,drive){
  if(!drive.maps)return;
  const maps=drive.maps;
  shader.uniforms.facade={value:maps.wall};
  shader.uniforms.stoneMap={value:maps.rock};
  shader.vertexShader='varying vec3 blockPos,faceN;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    blockPos=position;faceN=normal;
  `);
  shader.fragmentShader='uniform sampler2D facade,stoneMap;varying vec3 blockPos,faceN;\n'+shader.fragmentShader
    .replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      float windowMask=1.-step(.012,distance(diffuseColor.rgb,vec3(.0356,.1195,.1912)));
      roughnessFactor=mix(roughnessFactor,.17,windowMask);
      vec2 facadeUV=abs(faceN.y)>.72?blockPos.xz:vec2(abs(faceN.x)>.66?blockPos.z:blockPos.x,blockPos.y);
      vec3 clay=texture2D(facade,facadeUV*.27).rgb;
      vec3 rockSkin=texture2D(stoneMap,facadeUV*.157).rgb;
      vec3 detail=mix(clamp(.15+clay*1.62,.47,1.53),.43+rockSkin*2.73,${drive.world.region?'smoothstep(.07,.33,1.-max(max(abs(faceN.y),abs(faceN.z)),abs(faceN.x)))':'.67'});
      diffuseColor.rgb*=mix(detail,vec3(1.),windowMask);
    `);
}
