// Soft contact shading where things meet the ground. Each footprint is one
// instanced quad with a falloff in metres, so there is no screen-space pass.
function contactShade(scene,drive){
  const items=[],{sample}=drive.world,limit=1100,range=120;
  const add=(x,z,angle,hw,hd,soft,power,y)=>{items.push({x,z,y,angle,hw,hd,soft:soft*1.7,power:Math.min(.9,power*1.45)})};
  if(!drive.maps)return {add,update(){}};
  const quad=new mn(2,2);quad.rotateX(-tt/2);
  const foot=new Bi(new Float32Array(limit*4),4);quad.setAttribute('foot',foot);
  const mat=new Kt({color:0,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  mat.customProgramCacheKey=()=>'contact';
  mat.onBeforeCompile=s=>{
    s.vertexShader='attribute vec4 foot;varying vec4 footV;varying vec3 spot;\n'+s.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      footV=foot;spot=vec3(position.xz*(foot.xy+foot.z),
        1.-smoothstep(${range*.65}.,${range}.,distance(cameraPosition.xz,instanceMatrix[3].xz)));
    `);
    s.fragmentShader='varying vec4 footV;varying vec3 spot;\n'+s.fragmentShader.replace('#include <color_fragment>',`
      float gap=1.-min(1.,length(max(abs(spot.xy)-footV.xy,0.))/footV.z);
      diffuseColor.a=footV.w*gap*sqrt(gap)*spot.z;
    `);
  };
  const mesh=new on(quad,mat,limit);mesh.count=0;mesh.frustumCulled=false;scene.add(mesh);
  const m=new Ze();let px=Infinity,pz=Infinity;
  function settle(p){
    const y=p.y??sample(p.x,p.z),{x,z}=p,u=p.hw+p.soft,v=p.hd+p.soft,c=Math.cos(p.angle),s=Math.sin(p.angle);
    const e=Math.max(.5,Math.min(u,v));
    const gx=p.y!=null?0:(sample(x+e,z)-sample(x-e,z))/(2*e),gz=p.y!=null?0:(sample(x,z+e)-sample(x,z-e))/(2*e);
    // Leave out a wide footprint when the ground below it isn't flat.
    const bent=p.y==null&&u>3&&[[1,1],[1,-1],[-1,1],[-1,-1]].some(([a,b])=>{
      const dx=c*u*a+s*v*b,dz=-s*u*a+c*v*b;return Math.abs(sample(x+dx,z+dz)-y-gx*dx-gz*dz)>.14;
    });
    p.m=bent?null:[c*u,0,s*v,x,(gx*c-gz*s)*u,1,(gx*s+gz*c)*v,y+.03,-s*u,0,c*v,z,0,0,0,1];
  }
  return {add,update(x,z){
    if((px-x)**2+(pz-z)**2<64)return;
    px=x;pz=z;let n=0;
    for(const p of items){
      if(n===limit||(p.x-x)**2+(p.z-z)**2>(range+12)**2)continue;
      if(p.m===undefined)settle(p);
      if(!p.m)continue;
      foot.setXYZW(n,p.hw,p.hd,p.soft,p.power);mesh.setMatrixAt(n++,m.set(...p.m));
    }
    mesh.count=n;mesh.visible=n>0;foot.needsUpdate=mesh.instanceMatrix.needsUpdate=true;
  }};
}
