// A metre-space light field for the static city. One filtered lookup on the
// road and ground carries contact shade, long shadows, lamps and canopy cover.
// The moving shadow map still resolves individual branches and balcony edges.
function bayLightField(drive){
  const size=2048,scale=size/drive.world.span,half=size/2;
  const pixels=new Uint8Array(size*size*4);
  const map=drive.maps.lightField=new Ma(pixels,size,size);
  map.magFilter=map.minFilter=On;
  map.needsUpdate=true;
  function stamp(x,z,rx,rz,channel,strength){
    x=x*scale+half-.5;z=z*scale+half-.5;
    rx=rx*scale+.56;rz=rz*scale+.56;
    const a=Math.max(0,Math.ceil(x-rx)),b=Math.min(size-1,Math.floor(x+rx));
    const c=Math.max(0,Math.ceil(z-rz)),d=Math.min(size-1,Math.floor(z+rz));
    for(let v=c;v<=d;v++)for(let u=a;u<=b;u++){
      const k=(v*size+u)*4+channel;
      const falloff=1-((x-u)/rx)**2-((z-v)/rz)**2;
      if(falloff>0)pixels[k]=Math.max(pixels[k],strength*falloff);
    }
  }
  const footprints={
    tower:[23,18,0],club:[18,14,0],shop:[14,10,9],villa:[18,11,9],resort:[41,23,66],
    manor:[21,13,11],estate:[19,13,11],cortile:[21,14,14],museum:[42,33,25],
    salon:[23,14,10],hangar:[45,26,22],control:[9,9,64],terminal:[43,20,23],
    shed:[34,16,14],boxStack:[12,7,7],lodge:[34,20,16],winery:[21,14,13]
  };
  function building(kind,id,x,z,yaw){
    if(kind==='street'&&id===0||kind==='signal')stamp(x,z,16,16,2,255);
    const spec=footprints[kind];
    if(!spec)return;
    const [w,d,h]=spec,c=Math.abs(Math.cos(yaw)),s=Math.abs(Math.sin(yaw));
    const a=w*c+d*s,b=w*s+d*c;
    const height=h||(kind==='tower'?14+[36,54,24,43,30,19][id]*4.4:8+[9,5,7,13,11][id]*4.4);
    stamp(x,z,a+11,b+11,0,255);
    const count=Math.ceil(height/7);
    for(let j=0;j<=count;j++){
      const y=height*j/count;
      stamp(x+y*64/72,z+y*112/72,a+6,b+6,1,246);
    }
  }
  function tree(x,z,k){
    stamp(x,z,8*k,8*k,3,190);
    stamp(x+6*k,z+11*k,6*k,7*k,1,140);
  }
  return {tree,building,lamp:(x,z)=>stamp(x,z,15,15,2,229)};
}

function baySurfaceLight(shader,drive,road){
  shader.uniforms.bayField={value:drive.maps.lightField};
  shader.uniforms.bayNight=drive.light;
  shader.fragmentShader='uniform sampler2D bayField;uniform float bayNight;\n'+shader.fragmentShader
    .replace('#include <emissivemap_fragment>',`
      #include <emissivemap_fragment>
      vec4 field=texture2D(bayField,land.xz/12000.+.5);
      float shade=max(field.r*.52,field.a*.39);
      float sunshade=field.g*mix(${drive.profile.shadow?'.13':'.68'},.68,smoothstep(52.,158.,length(vViewPosition)));
      shade=max(shade,sunshade*(1.-bayNight));
      diffuseColor.rgb*=1.-shade*vec3(1.,.88,.71);
      totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.23,.79,.43)*field.b*field.b*bayNight;
      ${road?'':'diffuseColor.rgb*=mix(vec3(1.),vec3(.77,.91,.76),field.a);'}
    `);
}

// Align the sky, water highlights and directional shadows. Use the same sky
// for the reflection probe and the driver, including on a night launch.
function baySky(sky){
  const mat=sky.material;
  mat.uniforms.dir.value.set(-64,72,-112).normalize();
  mat.uniforms.sun.value.set(0xffe5bd);
  mat.fragmentShader=mat.fragmentShader
    .replace('normalize(vec3(.76,.39,-.39))','dir')
    .replace('c=mix(c,twilight,night);',`
      float scatter=pow(max(dot(v,dir),0.),6.);
      vec3 rim=vec3(1.,.687,.414)*(.17+.52*scatter);
      c+=rim*exp(-y*6.8)+vec3(1.,.68,.39)*scatter*.119;
      twilight+=vec3(.14,.056,.043)*exp(-y*10.);
      c=mix(c,twilight,night);`);
}
