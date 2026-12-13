// Draw sprays of leaves and needles once. The alpha cutouts follow individual
// boughs on the 3D tree, never the full silhouette of a near tree.
function foliageSprites(snow){
  const atlas=document.createElement('canvas');
  atlas.width=atlas.height=1024;
  const pen=atlas.getContext('2d'),random=oi(83877),{sin,cos}=Math;
  for(let id=0;id<4;id++){
    pen.save();pen.translate(id%2*512+255,Math.floor(id/2)*512+501);
    pen.scale(.94,.95);
    function line(x,y,a,b,width,color){
      pen.strokeStyle=color;pen.lineWidth=width;pen.beginPath();pen.moveTo(x,y);pen.lineTo(a,b);pen.stroke();
    }
    function twig(x,y,angle,length,order){
      const x1=x+sin(angle)*length,y1=y-cos(angle)*length;
      line(x,y,x1,y1,order*1.6+.6,'#533f26');
      if(order)for(let i=0;i<6;i++){
        const t=.17+i*.137+random()*.099,d=i%2?1:-1;
        twig(nt(x,x1,t),nt(y,y1,t),angle+d*(.28+.68*random()),length*(.36+.19*random()),order-1);
      }
      if(!order)for(let i=0;i<21;i++){
        const t=random(),u=nt(x,x1,t),v=nt(y,y1,t),a=angle+(random()-.5)*3.7;
        const h=10+random()*14,L=32+random()*37;
        pen.fillStyle='hsl('+(69+random()*37)+',42%,'+L+'%)';
        pen.beginPath();pen.ellipse(u+sin(a)*h*.6,v-cos(a)*h*.6,h*.49,h,a,0,zn);pen.fill();
        line(u,v,u+sin(a)*h,v-cos(a)*h,1,'#b0b556');
      }
    }
    if(id===0){
      line(0,0,0,-493,5,'#473627');
      for(let k=0;k<44;k++){
        const t=(k+1)/46,side=k%2?1:-1,ax=side*(.55+random()*.75);
        const len=(145+76*random())*(1-t**2),z=-t*478;
        line(0,z,len*sin(ax),z-len*cos(ax),2.8,'#58432d');
        for(let i=0;i<20;i++){
          const a=ax+(random()-.5)*2.45,u=len*sin(ax)*i/20,v=z-len*cos(ax)*i/20;
          const hue=79+random()*42;
          for(let j=0;j<32;j++){
            const stem=1.9*j,ang=a+(random()-.5)*2.57;
            const x=u+sin(a)*stem,y=v-cos(a)*stem;
            const light=Math.round(17+random()*22+stem*.21);
            line(x,y,x+21*sin(ang),y-21*cos(ang),2+random()*2,
              snow&&random()<.54?'#dfedff':'hsl('+hue+',29%,'+light+'%)');
          }
        }
      }
    }else if(id===3){
      for(let i=0;i<84;i++){
        const t=i/84,y=-t*487,r=(98+34*random())*Math.sin((t+.08)*2.9)**.66;
        for(const d of [-1,1]){
          const h=32+t*67;
          pen.fillStyle='hsl('+(83+random()*33)+',54%,'+(24+random()*31)+'%)';
          pen.beginPath();pen.moveTo(0,y);pen.quadraticCurveTo(d*r*.7,y-h*.2,d*r,y-h);
          pen.lineTo(d*r*.57,y-h*.31);pen.lineTo(0,y+11);pen.fill();
        }
      }
      line(0,0,0,-493,4,'#93a456');
    }else{
      for(let i=-1;i<=1;i++)twig(0,-4,i*.32,235+random()*22,3);
    }
    pen.restore();
  }
  const map=new _s(atlas);map.colorSpace=en;map.anisotropy=2;return map;
}
function forestTree(type,w){
  const random=oi(795+type*1021),{sin,cos}=Math;
  // 3 is a plain broadleaf, 4 a slender birch and 5 a wide, low oak.
  const palm=w.isle&&type<2,pine=!w.isle&&(type<3||w.ice),birch=type===4,oak=type===5;
  const H=palm?11+type*2:pine?12+type*2:oak?12.4:14;
  const wood={p:[],uv:[],c:[],ix:[]},leaf={p:[],uv:[],c:[],ix:[]};
  function quad(batch,a,b,c,d,uv,tint){
    const n=batch.p.length/3;
    batch.p.push(...a,...b,...c,...d);
    batch.uv.push(...uv);
    for(let k=0;k<4;k++)batch.c.push(...tint);
    batch.ix.push(n,n+1,n+2,n,n+2,n+3);
  }
  function branch(a,b,r,end,n=5){
    const dir=Wt(...b).sub(Wt(...a)),len=dir.length();dir.normalize();
    const u=Wt(1,0,0).cross(dir).normalize(),v=dir.clone().cross(u);
    function point(origin,width,i){
      const x=width*cos(zn*i/n),y=width*sin(zn*i/n);
      return origin.map((t,k)=>t+u.getComponent(k)*x+v.getComponent(k)*y);
    }
    for(let i=0;i<n;i++){
      const s=i/n,t=(i+1)/n,k=len/2.7;
      quad(wood,point(a,r,i),point(a,r,i+1),point(b,end,i+1),point(b,end,i),[s,0,t,0,t,k,s,k],birch?[2.5,2.45,2.3]:[.84,.76,.66]);
    }
  }
  function spray(from,to,side,shade,style){
    const add=(o,d)=>o.map((x,i)=>x+side[i]*d);
    const u=style%2*.5+.004,v=style<2?.504:.004;
    const l=.492;
    quad(leaf,add(from,-1),add(from,1),add(to,1),add(to,-1),
      [u,v,u+l,v,u+l,v+l,u,v+l],w.ice?[shade*.89,shade,shade*1.12]:
      pine?[shade*.54,shade*.63,shade*.65]:palm?[shade*.74,shade*.60,shade*.52]:birch?[shade*.86,shade*.86,shade*.50]:oak?[shade*.50,shade*.66,shade*.47]:
      type===3?[shade*.76,shade*.69,shade*.56]:[shade*.63,shade*.86,shade*.67]);
  }
  const trunk=h=>[palm?1.32*(h/H)**2:.11*sin(h*.56),h,.13*sin(h*.72)];
  const radius=t=>(palm?.27:birch?.24:oak?.56:.4)*(1-t*(palm?.45:.95));
  for(let i=0;i<8;i++)branch(trunk(i?i*H/8:-1.24),trunk((i+1)*H/8),radius(i/8),radius((i+1)/8),9);
  if(palm&&w.solara){
    // Coconut and royal palm crowns. Bend one continuous cutout along each
    // rib, folding it in half lengthwise to give the leaflets real depth.
    const count=type?30:25;
    for(let i=0;i<count;i++){
      const t=i/(count-1),a=i*2.4+random()*.31,c=cos(a),s=sin(a);
      const radius=(type?4.7:5.6)*(.68+.34*random())*(.59+.52*sin(t*2.9));
      const rise=type?6.3:5.1,drop=rise-2.97+6.15*t,span=1.32+.56*random();
      const curl=random()*.7-.35,shade=(1.48-.81*t)*(.84+random()*.31);
      function point(u,side){
        const d=span*side,turn=a+curl*u;
        return [1.32+s*radius*u+cos(turn)*d,H+.06+rise*u-drop*u*u-Math.abs(d)*(.32+.26*u),
          .13*sin(H*.72)+c*radius*u-sin(turn)*d];
      }
      let last=point(0,0);
      for(let j=0;j<5;j++){
        const u=j/5,v=(j+1)/5,next=point(v,0);
        if(j<3)branch(last,next,.068-.013*j,.055-.013*j,3);
        for(const side of [-1,1]){
          const f=.75+side*.246,b=.004+.492*u,e=.004+.492*v;
          const light=shade*(1+.12*side);
          quad(leaf,last,point(u,side),point(v,side),next,[.75,b,f,b,f,e,.75,e],
            [light*(type?.73:.88),light*.92,light*.64]);
        }
        last=next;
      }
    }
  }else if(palm){
    for(let i=0;i<21;i++){
      const a=i*2.4,r=3.6+random()*2.2,drop=4.75*i/20;
      const p=t=>[1.32+sin(a)*r*t,H+.12+5.5*t-(3.37+drop)*t*t,cos(a)*r*t];
      for(let j=0;j<4;j++){
        const root=p(j/4),tip=p((j+1)/4);
        branch(root,tip,.071-j*.013,.059-j*.013,3);
        spray(root,p((j+1.36)/4),[cos(a)*1.24,.27,sin(a)*-1.24],1.28-drop*.15,3);
      }
    }
  }else if(pine){
    for(let i=0;i<57;i++){
      const a=i*2.399+random()*.5,t=i/57,origin=trunk(2.74+t*(H-2.85));
      const r=(2.9+random()*1.76)*(1-.86*t),drop=(.45+random()*.56)*r*.47;
      const p=(u,l,h)=>[origin[0]+sin(a)*r*u+cos(a)*l,origin[1]-drop*u+h,origin[2]+cos(a)*r*u-sin(a)*l];
      branch(origin,p(.85,0,0),.078*(1-t)+.019,.009,3);
      const k=.39+t*.81+random()*.44;
      for(const b of [-1,1]){
        const reach=r*.35;
        spray(origin,p(1.03,b*.21,.12),[reach*cos(a),b*reach*.58,-reach*sin(a)],k,0);
      }
      spray(p(.29,0,.03),p(.9,.16,r*.34),[cos(a)*r*.27,0,-sin(a)*r*.27],k*1.12,0);
    }
  }else{
    for(let i=0;i<20;i++){
      const a=i*2.39,t=i/20,origin=trunk(oak?2.5+t*6.4:2.7+t*8.83),r=(2.6+random()*1.82)*(1-.58*t)*(birch?.66:oak?1.34:1);
      const fork=[r*.65*sin(a),origin[1]+2,r*.65*cos(a)];
      branch(origin,fork,.18-.09*t,.071);
      for(let j=0;j<4;j++){
        const angle=a+(random()-.5)*2.63;
        const tip=[fork[0]+r*.55*sin(angle),fork[1]+random()*2.15,fork[2]+r*.55*cos(angle)];
        branch(fork,tip,.073,.023,3);
        for(let k=0;k<4;k++){
          const q=angle+1.57*k,l=1.22+random()*.82;
          const end=[tip[0]+sin(q)*l,tip[1]+.7+random()*1.3,tip[2]+cos(q)*l];
          spray(tip,end,[cos(q)*l*.94,(random()-.5)*1.3,-sin(q)*l*.94],.46+t*.57+random()*.36,1+k%2);
        }
      }
    }
  }
  function mesh(data){
    const g=new bt();
    for(const [key,array,n] of [['position',data.p,3],['uv',data.uv,2],['color',data.c,3]])g.setAttribute(key,new Ke(array,n));
    g.setIndex(data.ix);g.computeVertexNormals();return g;
  }
  return [mesh(wood),mesh(leaf)];
}

// Each distant silhouette comes from a render of the exact tree it replaces.
// Capture the four templates once per region, before the environment probe.
function forestCache(drive,species,foliage){
  const result=new vn(2048,1024,{generateMipmaps:true,minFilter:si});
  const preview=new vs(),camera=new ws(-10,10,18,-2,.1,60);
  camera.position.set(0,0,30);
  const old=li.getRenderTarget(),clear=li.getClearColor(new we()),alpha=li.getClearAlpha();
  const bark=new Kt({map:drive.maps.bark,side:Ut,toneMapped:false});
  const spray=new Kt({map:foliage,side:Ut,vertexColors:true,alphaTest:.37,toneMapped:false});
  li.setClearColor(0,0);
  for(const [i,tree] of species.entries()){
    preview.clear();Xt(preview,tree.assets[0],bark);Xt(preview,tree.assets[1],spray);
    result.viewport.set(i%4*512,Math.floor(i/4)*512,512,512);
    result.scissor.copy(result.viewport);result.scissorTest=true;
    li.setRenderTarget(result);li.render(preview,camera);
  }
  li.setRenderTarget(old);li.setClearColor(clear,alpha);bark.dispose();spray.dispose();
  drive.canopy=result;
  return result.texture;
}

function expeditionForest(scene,drive,species,look=drive.world){
  const {profile}=drive,w=look;
  if(!drive.maps)return ()=>{};
  const leaves=foliageSprites(w.ice);
  for(const [i,sp] of species.entries())sp.assets=forestTree(i,w);
  const atlas=forestCache(drive,species,leaves);
  const clock={value:0},center={value:[0,0]};
  const near=profile.tree*(w.solara?1.23:1);
  const uniforms={treeClock:clock,treeEye:center,night:drive.light,reach:{value:profile.reach},nearLimit:{value:near}};
  function shade(mat,far,bark){
    mat.customProgramCacheKey=()=>(far?'canopy':bark?'bark':'fronds')+(w.ice?'-ice':'');
    mat.onBeforeCompile=s=>{
      Object.assign(s.uniforms,uniforms);
      const header='varying float lodD,treeLight;uniform float treeClock,night,reach,nearLimit;uniform vec2 treeEye;\n';
      s.vertexShader=header+s.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        vec3 base=instanceMatrix[3].xyz;
        lodD=length(base.xz-treeEye);
        treeLight=.66+.55*fract(dot(base.xz,vec2(.137,.343)));
        ${bark?'treeLight*=mix(.42,1.,smoothstep(-.2,2.2,position.y));':''}
        ${far?`
          vec3 side=normalize(vec3(cameraPosition.z-base.z,0.,base.x-cameraPosition.x));
          transformed.xz=vec2(dot(instanceMatrix[0].xyz,side),dot(instanceMatrix[2].xyz,side))*position.x/length(instanceMatrix[0].xyz);
        `:bark?'':`
          transformed.xz+=.046*sin(treeClock*1.45+base.x*.27+position.y*.72+position.z)*smoothstep(2.,10.,position.y);
        `}`);
      s.fragmentShader=header+s.fragmentShader.replace('#include <alphatest_fragment>',`
        float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        float change=smoothstep(nearLimit*.68,nearLimit,lodD);
        if(${far?'grain>=change || grain>1.-smoothstep(reach*.78,reach,lodD)':'grain<change'})discard;
        ${bark?'':far?`
          if(diffuseColor.a<mix(.29,.065,smoothstep(160.,1100.,lodD)))discard;
          diffuseColor.rgb/=max(diffuseColor.a,.32);
        `:'if(diffuseColor.a<.32)discard;'}
        ${bark||w.ice?'':'float hue=fract(treeLight*47.3);diffuseColor.rgb*=mix(vec3(1.17,1.02,.74),vec3(.84,.99,1.06),hue);'}
        diffuseColor.rgb*=treeLight*mix(vec3(1.),vec3(.105,.16,.28),night);
      `);
    };
    return mat;
  }
  const bark=shade(new Kt({map:drive.maps.bark,vertexColors:true,side:Ut}),false,true);
  const spray=shade(new Kt({map:leaves,vertexColors:true,side:Ut,alphaTest:.32}),false,false);
  const farMat=shade(new Kt({map:atlas,side:Ut,alphaTest:.25}),true,false);
  for(const [i,sp] of species.entries()){
    // Cull distant stands as a unit. Close trees stay available behind
    // the driver for their shadows, including while turning in place.
    const bins=new Map();
    for(const p of sp.items){
      const u=Math.floor(p.x/320),v=Math.floor(p.z/320),key=u+v*64;
      if(!bins.has(key))bins.set(key,{x:u*320+160,z:v*320+160,items:[]});
      bins.get(key).items.push(p);
    }
    sp.cells=[...bins.values()];
    // Maximum number visible from any player cell, including every cell
    // touched by the transition ring. A full-world buffer is only needed
    // for billboards. Trunks and leaves share a single transform stream.
    let capacity=sp.items.length;
    if(w.solara){
      const sums=new Map(),r=Math.ceil((near+9)/320);
      capacity=0;
      for(const [key,bin] of bins)for(let dz=-r;dz<=r;dz++)for(let dx=-r;dx<=r;dx++){
        const k=key+dz*64+dx,n=(sums.get(k)||0)+bin.items.length;
        sums.set(k,n);capacity=Math.max(capacity,n);
      }
    }
    const card=new mn(20,20);card.translate(0,8,0);
    const uv=card.attributes.uv;
    for(let k=0;k<4;k++)uv.setXY(k,(i%4+uv.getX(k))*.25,(Math.floor(i/4)+uv.getY(k))*.5);
    sp.meshes=[...sp.assets,card].map((geo,j)=>{
      const model=new on(geo,[bark,spray,farMat][j],j===2?sp.items.length:capacity);
      model.frustumCulled=false;model.castShadow=j!==2;scene.add(model);return model;
    });
    sp.meshes[1].instanceMatrix=sp.meshes[0].instanceMatrix;
  }
  let lastX=Infinity,lastZ=Infinity,lastAngle=Infinity;
  return (x,z)=>{
    center.value[0]=x;center.value[1]=z;clock.value=drive.state.clock;
    const angle=bayViewAngle();
    if((lastX-x)**2+(lastZ-z)**2<8**2&&Math.abs(angle-lastAngle)<.083)return;
    lastX=x;lastZ=z;lastAngle=drive.live?angle:Infinity;
    const visible=expeditionView(drive,520,w.solara?520:260);
    for(const {cells,meshes} of species){
      const [wood,leaf,card]=meshes;
      for(const m of meshes)m.count=0;
      for(const cell of cells){
        if(!visible(cell.x,cell.z,(cell.x-x)**2+(cell.z-z)**2))continue;
        for(const p of cell.items){
          const d=(p.x-x)**2+(p.z-z)**2;
          if(d<(near+9)**2){
            wood.setMatrixAt(wood.count++,p.m);leaf.count++;
          }
          if(d>(near*.68-9)**2&&d<(profile.reach+9)**2)card.setMatrixAt(card.count++,p.m);
        }
      }
      for(const m of meshes){
        m.visible=m.count>0;
        if(m.visible&&m!==leaf)bayUpload(m.instanceMatrix,m.count);
      }
    }
  };
}

// Scatter a moving ring of deterministic meadow patches. Recycle only cells
// entering view, keeping the roots fixed to the same triangles as the tyres.
function expeditionGrass(scene,drive,open){
  const {profile,world:w}=drive;
  if(!profile||w.ice||!drive.maps)return ()=>{};
  const canvas=document.createElement('canvas');
  canvas.width=256;canvas.height=128;
  const ctx=canvas.getContext('2d'),random=oi(6419);
  for(let i=0;i<150;i++){
    const x=10+random()*236,tip=x+random()*38-19;
    const y=127-(30+random()*92)*(1-.42*Math.abs(x-128)/128);
    const blade=ctx.createLinearGradient(x,128,tip,y),L=52+random()*26;
    blade.addColorStop(0,'hsl(70,9%,'+L*.68+'%)');
    blade.addColorStop(1,random()>.12?'hsl(64,9%,'+L+'%)':'hsl(44,24%,'+L+'%)');
    ctx.fillStyle=blade;ctx.beginPath();ctx.moveTo(x-2.6,128);
    ctx.quadraticCurveTo(x-.6,y+16,tip,y);ctx.quadraticCurveTo(x+1.6,y+20,x+2.6,128);ctx.fill();
  }
  const map=new _s(canvas);map.colorSpace=en;
  const mat=lt(0xffffff,0,.95,{map,alphaTest:.34,side:Ut});
  const eye={value:[0,0]};
  mat.onBeforeCompile=s=>{
    Object.assign(s.uniforms,{eye,extent:{value:profile.grass},time:drive.time});
    s.vertexShader='uniform vec2 eye;uniform float time,extent;varying vec3 turf;\n'+er+'\n'+s.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec2 root=instanceMatrix[3].xz;
      float fade=1.-smoothstep(extent*.56,extent,length(root-eye));
      // Take the colour of the ground below, with the same noise.
      float broad=noise2(root*.007),rows=0.;
      turf=${w.isle?'mix(vec3(.05,.15,.055),vec3(.33,.46,.10),broad)':'mix(vec3(.075,.185,.07),vec3(.30,.44,.135),broad)'};
      ${w.isle?'':`rows=.83*smoothstep(.44,.54,noise2(floor(root*.005)))*smoothstep(780.,1200.,root.y);
      turf=mix(turf,vec3(.67,.485,.096)*(.81+.21*sin(root.x*.85+root.y*.33)),rows);`}
      turf*=(.82+.36*hash(root))*(.79+.32*noise2(root*.041));
      transformed.y*=fade*(1.+.7*rows);
      float sway=max(0.,position.y);
      transformed.x+=sway*.26*sin(root.x+root.y*.37+time*2.);
      transformed.z+=sway*.12*sin(root.x*.7-root.y*.21+time*1.6);
    `);
    // Light every blade like the turf it stands on.
    s.fragmentShader='varying vec3 turf;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb*=turf*3.5;').replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);
    `);
  };
  // Each patch is a loose tuft of crossed cards about two metres wide.
  const card=new bt(),points=[],coords=[],normals=[],order=[],blades=profile.shadow?6:4;
  for(let i=0;i<blades;i++){
    const a=i*2.4+.3,d=.18+.62*Math.sqrt(i/blades),x=d*Math.cos(a*1.7),z=d*Math.sin(a*1.7),u=.56*Math.cos(a),v=.56*Math.sin(a),h=.34+.12*Math.sin(i*2.1),lean=.09*Math.sin(i*3.7);
    const k=points.length/3;
    points.push(x-u,-.05,z-v,x+u,-.05,z+v,x+u-v*lean,h,z+v+u*lean,x-u-v*lean,h,z-v+u*lean);
    coords.push(0,0,1,0,1,1,0,1);order.push(k,k+1,k+2,k,k+2,k+3);
    for(let q=0;q<4;q++)normals.push(0,1,0);
  }
  for(const [name,data,size] of [['position',points,3],['uv',coords,2],['normal',normals,3]])card.setAttribute(name,new Ke(data,size));
  card.setIndex(order);
  const span=16,r=Math.ceil(profile.grass/span),n=2*r+1,density=profile.shadow?118:60;
  const tilt=new Ze();
  const grass=new on(card,mat,n*n*density);grass.frustumCulled=false;grass.receiveShadow=true;scene.add(grass);
  const m=new Ze(),scale=Wt(0,0,0),cells=[];
  for(let k=0;k<n*n;k++)cells.push({data:new Float32Array(density*16),count:0});
  let px,pz,look=Infinity;
  function plant(cell,i,j){
    cell.id=i*8192+j;cell.x=(i+.5)*span;cell.z=(j+.5)*span;cell.count=0;
    const rand=oi(984623^Math.imul(cell.id,17369));
    for(let k=0;k<density;k++){
      const a=(i+rand())*span,b=(j+rand())*span;
      const h=w.sample(a,b);
      // Leave out bare ground instead of drawing tufts of no size.
      if(h<3||h>270||w.town(a,b)>.05||w.dune(a,b)>.27||!open(a,b,.53))continue;
      // Shear the tuft so its cards follow the slope.
      const dx=w.sample(a+.8,b)-w.sample(a-.8,b),dz=w.sample(a,b+.8)-w.sample(a,b-.8),wide=.85+rand()*.6;
      const height=(.5+rand()*.75)*(.8+.28*Math.sin(a*.35+b*.11));
      tilt.set(1,0,0,0,dx/1.6,1,dz/1.6,0,0,0,1,0,0,0,0,1);
      m.makeRotationY(rand()*zn).scale(scale.set(wide,height,wide)).premultiply(tilt).setPosition(a,h,b);
      m.toArray(cell.data,cell.count++*16);
    }
  }
  return (x,z)=>{
    eye.value[0]=x;eye.value[1]=z;
    const u=Math.floor(x/span),v=Math.floor(z/span),angle=bayViewAngle(),moved=px!==u||pz!==v;
    if(!moved&&Math.abs(angle-look)<.083)return;
    px=u;pz=v;look=drive.live?angle:Infinity;
    if(moved)for(let i=u-r;i<=u+r;i++)for(let j=v-r;j<=v+r;j++){
      const cell=cells[((i%n+n)%n)*n+(j%n+n)%n];
      if(cell.id!==i*8192+j)plant(cell,i,j);
    }
    // Send only the patches in view, and the ones around the car.
    const visible=expeditionView(drive,48,30),reach=(profile.grass+28)**2,out=grass.instanceMatrix.array;
    let count=0;
    for(const cell of cells){
      const d=(cell.x-x)**2+(cell.z-z)**2;
      if(!cell.count||d>reach||!visible(cell.x,cell.z,d))continue;
      out.set(cell.count===density?cell.data:cell.data.subarray(0,cell.count*16),count*16);
      count+=cell.count;
    }
    grass.count=count;grass.visible=count>0;
    if(count)bayUpload(grass.instanceMatrix,count);
  };
}
