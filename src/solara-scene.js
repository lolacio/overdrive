// The same road coordinates drive the minimap, tyres and continuous ribbon.
// Lane coordinates stay in metres across sector boundaries and LOD changes.
function solaraMaterials(drive){
  const maps=drive.maps;
  const ground=lt(0xffffff,0,.93),road=lt(0xffffff,0,.79,{side:Ut,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
  maps.links=parkTurf(drive.world);
  ground.onBeforeCompile=s=>{
    s.uniforms.links={value:maps.links};
    s.uniforms.lawn={value:maps.grass};s.uniforms.dunes={value:maps.sand};s.uniforms.rock={value:maps.rock};
    s.vertexShader='varying vec3 land;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n land=position;');
    s.fragmentShader='uniform sampler2D lawn,dunes,rock,links;varying vec3 land;\n'+er+'\n'+s.fragmentShader.replace('#include <color_fragment>',`
      vec2 p=land.xz;
      float n=.67*noise2(p*.007)+.33*noise2(p*.037);
      vec3 turf=texture2D(lawn,p*.136).rgb;
      vec3 sand=texture2D(dunes,p*.14).rgb;
      vec3 crag=texture2D(rock,vec2(p.x+p.y*.34,land.y+p.y*.43)*.052).rgb;
      float beach=1.-smoothstep(1.65,4.2,land.y+n*.74);
      vec3 meadow=mix(vec3(.043,.132,.057),vec3(.325,.45,.119),n)*(.51+3.65*turf);
      float slope=1.-abs(normalize(cross(dFdx(land),dFdy(land))).y);
      meadow=mix(meadow,vec3(.16,.15,.142)*(.48+3.9*crag),smoothstep(.027,.22,slope+.028*n));
      float marsh=smoothstep(290.,620.,p.x)*(1.-smoothstep(2100.,2410.,p.x))*(1.-smoothstep(-3010.,-2240.,p.y));
      if(marsh>0.){
        meadow=mix(meadow,vec3(.073,.146,.061)*(.67+2.91*turf),marsh*(1.-smoothstep(1.8,6.9,land.y)));
        beach*=1.-marsh*.83;
      }
      bool block=(abs(p.x)<1336.&&p.y> -1050.&&p.y<2140.)||(abs(p.x)<1370.&&abs(p.y+1940.)<66.);
      if(p.x< -1759.&&p.x> -3070.&&abs(p.y)<1020.)block=true;
      if(p.x< -3200.&&p.y>0.&&p.y<2440.)beach=1.-smoothstep(1.,2.8,land.y);
      vec2 golfUV=(p-vec2(-5550.,1200.))/vec2(1536.,1024.);
      if(all(greaterThan(golfUV,vec2(0.)))&&all(lessThan(golfUV,vec2(1.)))){
        vec3 mask=texture2D(links,vec2(golfUV.x,1.-golfUV.y)).rgb;
        float stripe=smoothstep(-.13,.13,sin(p.x*.32+p.y*.14));
        vec3 cut=vec3(.13,.37,.065)*(.68+1.9*turf)*(.9+.16*stripe);
        meadow=mix(meadow,cut,mask.r);
        meadow=mix(meadow,vec3(.34,.57,.128)*(.79+.99*turf),mask.g);
        meadow=mix(meadow,vec3(.98,.81,.54)*(.5+1.3*sand),mask.b);
      }
      if(block){
        beach=1.-smoothstep(.45,1.68,land.y);
        vec2 joints=abs(fract(p*.35)-.5);
        float line=smoothstep(.003,.017+length(fwidth(p))*.2,min(joints.x,joints.y));
        meadow=(vec3(.20,.194,.184)+.17*crag)*(.85+.15*line);
      }
      if((p.x>2910.&&p.x<3970.&&p.y> -4110.&&p.y< -2660.)||
         (p.x>3290.&&p.x<4670.&&p.y> -874.&&p.y<1810.)){
        vec2 slab=abs(fract(p/7.5)-.5);
        float gap=smoothstep(.001,.004+length(fwidth(p))*.07,min(slab.x,slab.y));
        meadow=(p.y< -2000.?vec3(.29,.285,.263):vec3(.146,.155,.162))*
          (.75+crag*.66+.13*n)*(.77+.23*gap);
      }
      vec3 shell=vec3(.98,.825,.567)*(.49+1.46*sand);
      if(land.z>3100.){
        float wet=1.-smoothstep(.05,.61,land.y+n*.16);
        beach=1.-smoothstep(3.55,4.95,land.y+n*.88);
        vec3 fine=texture2D(dunes,p*.49+n*.29).rgb;
        shell=vec3(1.,.953,.852)*(.53+.77*sand+.49*fine)*mix(1.,.53,wet);
      }
      diffuseColor.rgb=mix(meadow,shell,beach);
    `);
    baySurfaceLight(s,drive,false);
  };
  road.onBeforeCompile=s=>{
    s.uniforms.twilight=drive.light;s.uniforms.driver=drive.driver;
    s.uniforms.roadRough={value:maps.rough};
    s.uniforms.pavement={value:maps.tar};s.uniforms.unpaved={value:maps.trail};s.uniforms.grainMap={value:maps.normal};
    s.vertexShader='attribute vec4 lane;varying vec4 line;varying vec3 land;\n'+s.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\n line=lane;land=position;');
    s.fragmentShader='uniform float twilight;uniform vec4 driver;uniform sampler2D pavement,unpaved,grainMap,roadRough;varying vec4 line;varying vec3 land;\n'+s.fragmentShader
      .replace('#include <color_fragment>',`
        vec2 uvRoad=land.xz*.173;
        bool junction=line.z>32.;
        float across=abs(line.x),width=abs(line.z)-(junction?40.:0.),edge=width-across;
        float aa=clamp(fwidth(line.x)*.54,.015,.45);
        float alongAA=clamp(fwidth(line.y)*.5,.01,2.4);
        float tyre=abs(mod(across-.38,4.6)-2.3);
        vec3 tar=texture2D(pavement,uvRoad).rgb;
        vec3 gravel=texture2D(unpaved,uvRoad).rgb;
        vec3 paint=vec3(.033,.038,.047)+tar*.49;
        // Both ribbons at a crossing must shade the same piece of asphalt
        // identically, even when their depth values round to the same pixel.
        float trackFade=junction?smoothstep(.1,4.,line.w):clamp(line.w,0.,1.);
        paint*=1.-.145*trackFade*(1.-smoothstep(.1,.43,abs(tyre-.87)));
        float yellow=1.-smoothstep(.084-aa,.084+aa,abs(across-.168));
        float white=1.-smoothstep(.108-aa,.108+aa,abs(edge-.68));
        float dash=step(9.5,width)*(1.-smoothstep(2.5-alongAA,2.5+alongAA,abs(mod(line.y,12.)-9.5)))*(1.-smoothstep(.087-aa,.087+aa,abs(across-5.4)));
        float mask=(junction?smoothstep(5.,6.,line.w):line.w)*(1.-smoothstep(90.,320.,length(vViewPosition)));
        paint=mix(paint,vec3(.975,.554,.043),yellow*mask);
        paint=mix(paint,vec3(.91,.904,.84),max(white,dash)*mask);
        paint=mix(paint,vec3(.35,.335,.318),mask*(1.-smoothstep(.12,.17,edge)));
        if(junction){
          float zebra=(1.-smoothstep(.31-aa*.8,.31+aa*.8,abs(fract((line.x+.33)*.85)-.69)))*step(1.1,line.w)*step(line.w,4.45);
          float stopLine=(1.-smoothstep(.19-alongAA,.19+alongAA,abs(line.w-5.7)))*step(0.,line.x);
          float fade=(1.-smoothstep(45.,155.,length(vViewPosition)))*step(.79,edge);
          paint=mix(paint,vec3(.885,.87,.784),max(zebra,stopLine)*fade);
        }
        if(abs(line.z-31.)<.1||abs(line.z-12.5)<.1){
          bool strip=line.z>30.;
          float endDist=min(line.y,1650.-line.y);
          float sides=1.-smoothstep(.18,.23+aa,abs(across-(strip?29.5:10.7)));
          float guide=1.-smoothstep(.14,.2+aa,across);
          vec3 tarmac=vec3(.054,.062,.074)+tar*.58;
          if(strip){
            float piano=step(10.,endDist)*step(endDist,44.)*step(3.,across)*step(across,27.)*step(.38,fract(across*.25));
            float aim=step(170.,endDist)*step(endDist,215.)*step(8.,across)*step(across,14.);
            float dash=step(102.,endDist)*step(16.,mod(line.y,46.))*guide;
            paint=mix(tarmac*(.79+.21*smoothstep(2.,9.,across)),vec3(.96),max(max(piano,aim),max(dash,sides)));
          }else paint=mix(tarmac*1.35,vec3(.98,.64,.045),max(guide,sides*line.w));
        }
        if(line.z<0.)paint=(vec3(.153,.088,.044)+gravel*.87)*(.76+.24*smoothstep(.23,.83,abs(across-1.31)));
        if(line.z==0.){
          // Cut limestone, charcoal service strip and two rows of edging stones.
          float r=across;
          vec2 uv=vec2(r,line.y);
          vec2 pitch=vec2(.82,1.31);
          if(r<.38||r>7.61)pitch=vec2(.38,.81);
          vec2 f=abs(fract(uv/pitch+.5)-.5)*pitch;
          vec2 seam=smoothstep(vec2(.009),vec2(.01)+fwidth(uv),f);
          float scale=fract(sin(dot(floor(uv/pitch+.5),vec2(33.71,92.5)))*8742.13);
          paint=mix(vec3(.51,.455,.38),vec3(.72,.66,.55),scale)*(.77+tar*1.6);
          if(r<.38||r>7.61)paint=vec3(.68,.64,.55);
          if(abs(r-2.02)<.21||abs(r-6.47)<.10)paint=vec3(.11,.137,.145);
          paint*=mix(1.,.62+.38*min(seam.x,seam.y),1.-smoothstep(30.,120.,length(vViewPosition)));
          if(line.w<.114)paint=vec3(.39,.362,.32)*(.83+tar*1.24);
          paint*=.7+.3*smoothstep(0.,.06,line.w);
        }
        diffuseColor.rgb=paint;
      `).replace('#include <emissivemap_fragment>',`
        #include <emissivemap_fragment>
        if(twilight>.0){
          vec2 delta=land.xz-driver.xy;
          float front=dot(delta,driver.zw),lateral=abs(dot(delta,vec2(driver.w,-driver.z)));
          float beam=smoothstep(0.,4.,front)*(1.-smoothstep(8.,43.,front))*(1.-smoothstep(1.,3.6+max(front,0.)*.29,lateral));
          float tail=1.-smoothstep(.34,2.65,length(vec2(lateral-.76,(front+2.55)*.91)));
          totalEmissiveRadiance+=twilight*vec3(.078,.002,.001)*tail*tail;
          float phase=fract(line.y*.023);
          float halo=trackFade*exp(-32.*(phase-.5)*(phase-.5))*smoothstep(0.,7.,abs(line.x));
          vec3 tint=land.z>880.&&land.z<2160.&&abs(land.x)<1350.?mix(vec3(.04,.35,.68),vec3(.84,.032,.34),step(0.,line.x)):vec3(.68,.46,.26);
          totalEmissiveRadiance+=twilight*paint*(vec3(.92,.93,1.)*beam*1.34+tint*halo*(land.z>880.&&land.z<2160.&&abs(land.x)<1350.?.84:.18));
        }
      `).replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        if(line.z>0.){
          float tracks=trackFade*(1.-smoothstep(.08,.56,abs(tyre-.87)));
          roughnessFactor=.52+.3*texture2D(roadRough,uvRoad).r-.105*tracks-.13*twilight;
        }
      `).replace('#include <normal_fragment_maps>',`
        #include <normal_fragment_maps>
        vec2 bump=texture2D(grainMap,uvRoad).rg*2.-1.;
        normal=normalize(normal+mat3(viewMatrix)*vec3(bump.x,0.,bump.y)*.56*(1.-smoothstep(38.,92.,length(vViewPosition))));
      `);
    baySurfaceLight(s,drive,true);
  };
  return {ground,road,concrete:lt(0xffffff,.07,.74,{vertexColors:true,side:Ut})};
}

function solaraScene(scene,drive){
  const w=drive.world,{sin,cos,abs,floor,min,max}=Math,materials=solaraMaterials(drive);
  const light=drive.bayLight=bayLightField(drive);
  const sectors=[],trees=Array.from({length:6},()=>({items:[]}));
  const span=600,across=w.span/span,rand=oi(8731);
  for(let j=0;j<across;j++)for(let i=0;i<across;i++){
    const x=i*span-w.edge,z=j*span-w.edge;
    sectors.push({x,z,parts:[],near:null,far:null});
  }
  const sector=(x,z)=>sectors[floor((x+w.edge)/span)+floor((z+w.edge)/span)*across];
  function plant(x,z,k,type,base){
    const y=base??w.ground(x,z);
    // Check all decks at a flyover, even from a lower lane. Plants above
    // the Crown Tunnel are safe when their roots clear its roof.
    if(base==null&&y<1.4)return;
    const road=w.locate(x,z,null,base==null?4:.55);
    if(road&&(!road.a.tube||y<road.y+10))return;
    const m=new Ze().makeRotationY(rand()*zn);
    m.scale(Wt(k,k*(.83+.31*rand()),k));m.setPosition(x,y,z);
    light.tree(x,z,k);
    trees[type].items.push({x,z,m});
    drive.block(x,z,.31*k,y-.6);
  }
  for(const road of w.roads){
    const {path,width,kind}=road;
    for(let i=0;i<path.length-1;i++){
      const a=path[i],part=sector(a.x,a.z).parts,last=part.at(-1);
      if(last?.road===road&&last.end===i)last.end++;
      else part.push({road,start:i,end:i+1});
      if(i%9===0&&!a.street&&!a.bridge&&!a.tube&&!a.reef&&!a.gallery&&!road.jump&&!road.passage&&
          kind!=='trail'&&a.junction>.9&&!(a.z< -2310&&a.x<2320&&kind==='street'))
        for(const side of [-1,1])light.lamp(a.x+side*width*.72*cos(a.h),a.z+side*width*.72*sin(a.h));
      if(a.z< -2180&&a.x<2320||a.street||road.jump||road.passage||i%5||kind==='ramp'||a.bridge||a.tube||a.gallery||a.reef||a.junction<1)continue;
      for(const side of [-1,1]){
        if(a.z< -1100&&rand()<.54)continue;
        const r=(width+5.9+rand()*(a.z< -1100?21:2))*side;
        plant(a.x+cos(a.h)*r,a.z+sin(a.h)*r,.68+.44*rand(),(a.y>32?2:0)+floor(rand()*2));
      }
    }
  }
  solaraSigns(scene,w);
  drive.parked=[];
  const streets=solaraStreets(scene,drive,plant);
  const forest=expeditionForest(scene,drive,trees);
  if(drive.mission?.precision){
    const {minimum,maximum}=drive.mission,g=w.skypark;
    const paint=un(0x72ff71,1.65),stripe=new Ct(.68,.055,18),dot=new Ct(3,.055,.48);
    for(const u of [minimum,maximum]){
      const x=g.x+220+u;
      Xt(scene,stripe,paint,x,w.sample(x,g.z)+.08,g.z);
    }
    for(let u=minimum+2;u<maximum;u+=5)for(const side of [-9,9]){
      const x=g.x+220+u;
      Xt(scene,dot,paint,x,w.sample(x,g.z)+.08,g.z+side);
    }
  }
  const traffic=drive.mission?dustMoving(scene,drive):expeditionFleet(scene,drive);
  const concrete=0xe2dccc,rail=0x526574,trim=0xe6a045,white=0xfff6dd;
  const colors=new Map();
  function color(hex){
    if(!colors.has(hex))colors.set(hex,new we(hex));
    return colors.get(hex);
  }
  // A resident low resolution coast and road network keeps every skyline
  // continuous. Only nearby sectors allocate rail, lamp and pier geometry.
  function build(tile,near){
    const group=jt(scene),stride=w.stride;
    const portal=tile.z===-4200&&tile.x>=-4200&&tile.x<=-2400;
    const grid=near||portal?1:3;
    const v=[],norm=[],tri=[],h=w.height;
    const row=span/w.step/grid+1;
    const sx=(tile.x+w.edge)/w.step,sz=(tile.z+w.edge)/w.step;
    function point(i,j){
      const k=sx+i+(sz+j)*stride;
      v.push(tile.x+i*w.step,h[k],tile.z+j*w.step);
      const dx=(h[k-1]??h[k])-(h[k+1]??h[k]),dz=(h[k-stride]??h[k])-(h[k+stride]??h[k]);
      const f=1/Math.hypot(dx,20,dz);
      norm.push(dx*f,20*f,dz*f);
      return v.length/3-1;
    }
    for(let j=0;j<row;j++)for(let i=0;i<row;i++)point(i*grid,j*grid);
    for(let j=1;j<row;j++)for(let i=1;i<row;i++){
      if(portal&&w.tunnelCut(tile.x+(i-.5)*w.step,tile.z+(j-.5)*w.step))continue;
      const a=j*row+i-row-1;
      if(grid===1||i>1&&j>1&&i<row-1&&j<row-1){
        tri.push(a,a+row,a+1,a+1,a+row,a+row+1);
        continue;
      }
      // Far tiles share every perimeter sample and normal with near tiles.
      // A fan also handles corners where two edges change resolution.
      const x=(i-1)*grid,z=(j-1)*grid,center=point(x+1,z+1);
      const edge=[a];
      if(i===1)edge.push(point(x,z+1),point(x,z+2));
      edge.push(a+row);
      if(j===row-1)edge.push(point(x+1,z+3),point(x+2,z+3));
      edge.push(a+row+1);
      if(i===row-1)edge.push(point(x+3,z+2),point(x+3,z+1));
      edge.push(a+1);
      if(j===1)edge.push(point(x+2,z),point(x+1,z));
      for(let k=0;k<edge.length;k++)tri.push(center,edge[k],edge[(k+1)%edge.length]);
    }
    const land=new bt();land.setAttribute('position',new Ke(v,3));land.setAttribute('normal',new Ke(norm,3));land.setIndex(tri);
    Xt(group,land,materials.ground).receiveShadow=near;
    const surface=[],lanes=[],ids=[],pos=[],tint=[],indices=[];
    function quad(a,b,c,d,hex){
      const n=pos.length/3,col=color(hex);
      pos.push(...a,...b,...c,...d);
      for(let i=0;i<4;i++)tint.push(col.r,col.g,col.b);
      indices.push(n,n+1,n+2,n,n+2,n+3);
    }
    function beam(a,b,r,hex,end=r){
      const axis=Wt(...b).sub(Wt(...a)).normalize();
      const u=Wt(0,abs(axis.y)>.9?0:1,abs(axis.y)>.9?1:0).cross(axis).normalize();
      const v=axis.clone().cross(u);
      const base=[],tip=[];
      for(const [du,dv] of [[1,1],[1,-1],[-1,-1],[-1,1]]){
        const t=[du*u.x+dv*v.x,du*u.y+dv*v.y,du*u.z+dv*v.z];
        base.push(a.map((x,i)=>x+r*t[i]));tip.push(b.map((x,i)=>x+end*t[i]));
      }
      for(let i=0;i<4;i++)quad(base[i],base[(i+1)%4],tip[(i+1)%4],tip[i],hex);
      quad(...tip,hex);
    }
    const at=(p,r,y)=>[p.x+r*cos(p.h),p.y+y,p.z+r*sin(p.h)];
    for(const {road,start,end} of tile.parts){
      const {path,width:r,kind}=road;
      for(let i=start;i<end;){
        const next=min(end,i+(near?1:3)),a=path[i],b=path[next];
        const n=surface.length/3,crossing=near&&(a.crossing!=null||b.crossing!=null);
        for(const p of [a,b])for(const d of [-r,r]){
          surface.push(...at(p,d,kind==='runway'?.054:kind==='taxi'?.036:kind==='motorway'?.027:kind==='avenue'?.016:.006));
          lanes.push(d,p.s,kind==='taxi'?12.5:crossing?r+40:kind==='trail'?-r:r,crossing?p.crossing??15:p.junction);
        }
        ids.push(n,n+1,n+2,n+1,n+3,n+2);
        if(near&&a.walk)for(const sign of [-1,1]){
          const first=surface.length/3;
          for(const p of [a,b])for(const [offset,h] of [[0,-.53],[0,.115],[8,.115],[8,-1.5]]){
            surface.push(...at(p,sign*(r+offset),h));
            lanes.push(offset,p.s,0,h);
          }
          for(let k=first;k<first+3;k++)ids.push(k,k+1,k+4,k+1,k+5,k+4);
          for(const [k,open] of [[first,!path[i-1]?.walk],[first+4,!b.walk]])
            if(open)ids.push(k,k+1,k+2,k,k+2,k+3);
        }
        const deck=a.bridge||b.bridge,covered=a.tube||a.gallery;
        if(a.reef){
          // Glazed ribs follow the actual highway grade. The seaward
          // arcade is open between the pillars, framing the ocean.
          const arch=(p,j,raise=0)=>at(p,(r+.2)*cos(j*tt/10),5.9+raise+5.1*sin(j*tt/10));
          for(let k=0;k<10;k++){
            quad(arch(a,k),arch(a,k+1),arch(b,k+1),arch(b,k),k<3?0x5d939e:0xdacbb5);
            if(near&&i%2===0)beam(arch(a,k),arch(a,k+1),.26,white);
          }
          for(const d of [-1,1]){
            const t=(r+.2)*d;
            if(d<0||i%2===0)quad(at(a,t,0),at(b,t,0),at(b,t,6),at(a,t,6),d<0?0xbbaea0:0xbed7dd);
            beam(at(a,t,-1),at(a,t,6.1),.47,concrete);
            for(const h of [.52,5.68])beam(at(a,t,h),at(b,t,h),.29,white);
            if(near)beam(at(a,t*.961,1.01),at(b,t*.961,1.01),.12,0x16d6cb);
          }
          if(!path[i-1]?.reef||!b.reef){
            const p=b.reef?a:b;
            for(let k=0;k<10;k++){
              beam(arch(p,k),arch(p,k+1),.87,white);
              beam(arch(p,k,.85),arch(p,k+1,.85),.36,trim);
            }
          }
        }
        if(near||deck||covered){
          if(covered){
            const startCap=!path[i-1]?.tube&&!path[i-1]?.gallery;
            const endCap=!b.tube&&!b.gallery;
            if(startCap||endCap){
              const p=startCap?a:b;
              beam(at(p,-r-2,9.3),at(p,r+2,9.3),1.18,concrete);
              for(const sign of [-1,1]){
                beam(at(p,sign*(r+1),-1),at(p,sign*(r+1),8.5),1.23,concrete);
                for(let j=0;j<5;j++)beam(at(p,sign*(r+1),j*1.6),at(p,sign*(r+1),j*1.6+.42),1.26,trim);
              }
            }
          }
          for(const side of [-1,1]){
            const t=side*r;
            if(!near||!a.walk)quad(at(a,t,0),at(b,t,0),at(b,t,deck?-1.42:-4),at(a,t,deck?-1.42:-4),concrete);
            if(covered){
              quad(at(a,t,0),at(a,t,8.5),at(b,t,8.5),at(b,t,0),0x737c83);
              if(near){
                for(const y of [1.1,1.5,6.6])quad(at(a,t*.994,y),at(a,t*.994,y+.17),at(b,t*.994,y+.17),at(b,t*.994,y),y<2?trim:white);
                if(i%3===0){
                  beam(at(a,t,0),at(a,t,8.5),.21,concrete);
                  beam(at(a,t*.63,8.17),at(b,t*.63,8.17),.142,white);
                }
              }
            }else if(near&&a.junction>.9){
              if(deck){
                quad(at(a,t,0),at(b,t,0),at(b,t,.68),at(a,t,.68),concrete);
                beam(at(a,t,.99),at(b,t,.99),.072,rail);
                beam(at(a,t,0),at(a,t,1.04),.075,rail);
              }else if(!a.reef&&kind!=='trail'&&!a.street&&!road.jump&&!road.passage&&!(a.z< -2310&&a.x<2320&&kind==='street')&&i%9===0){
                const d=t+side*.8;
                beam(at(a,d,-.8),at(a,d,8.8),.118,rail,.068);
                beam(at(a,d,8.8),at(a,d*.75,9.45),.08,rail);
                beam(at(a,d*.75,9.45),at(a,d*.59,9.45),.135,white);
                beam(at(a,d,0),at(a,d,.64),.23,concrete);
              }
            }
          }
          if(covered)quad(at(a,-r,8.5),at(a,r,8.5),at(b,r,8.5),at(b,-r,8.5),0x414953);
          if(deck){
            quad(at(a,-r,-1.42),at(a,r,-1.42),at(b,r,-1.42),at(b,-r,-1.42),rail);
            if((near||i%16===0)&&i%8===0&&!(a.high&&(road.id===w.coast||min(abs(a.x+3600),abs(a.x-3240))<28||abs(a.x-3370)<13))){
              const depth=min(-2,w.ground(a.x,a.z)-a.y-2);
              for(const d of [-.55,.55])beam(at(a,d*r,depth),at(a,d*r,-1.34),.78,concrete,1.16);
              beam(at(a,-r*.87,-1.89),at(a,r*.87,-1.89),.6,concrete);
            }
          }
        }
        i=next;
      }
    }
    // Sunbridge has twin wishbone pylons and two fans of copper stays.
    if(tile===sector(0,4000)){
      const level=z=>w.sample(0,z);
      for(const z of [3840,4160]){
        const h=level(z);
        for(const d of [-1,1]){
          beam([d*14,-8,z],[d*14,h+12,z],2.4,concrete,1.84);
          beam([d*14,h+12,z],[d*3,h+96,z],1.84,white,1.3);
          for(let j=1;j<=10;j++)for(const dir of [-1,1]){
            const b=z+dir*(j*13+14),rise=25+j*6.7;
            beam([d*(14-(rise-12)*11/84),h+rise,z],[d*12,.42+level(b),b],.133,trim);
          }
        }
        beam([-13,h+20,z],[13,h+20,z],1.31,concrete);
        beam([-4,h+96,z],[4,h+96,z],1.56,trim);
      }
    }
    if(ids.length){
      const g=new bt();g.setAttribute('position',new Ke(surface,3));g.setAttribute('lane',new Ke(lanes,4));
      g.setIndex(ids);g.computeVertexNormals();Xt(group,g,materials.road).receiveShadow=near;
    }
    if(indices.length){
      const g=new bt();g.setAttribute('position',new Ke(pos,3));g.setAttribute('color',new Ke(tint,3));
      g.setIndex(indices);g.computeVertexNormals();
      const mesh=Xt(group,g,materials.concrete);mesh.castShadow=mesh.receiveShadow=near;
    }
    return group;
  }
  for(const tile of sectors)tile.far=build(tile,false);
  const radius=drive.profile.ground*.85+390;
  // Hysteresis keeps a boundary from churning. Teleports build the inner
  // neighbourhood immediately, then load the nearest pending tiles first.
  let lastX=Infinity,lastZ=Infinity,farRange=0,pending=[];
  return (x,z)=>{
    streets(x,z);forest(x,z);traffic(x,z);
    const horizon=drive.state.y>165?9400:drive.state.y<140?6400:farRange||6400;
    if((lastX-x)**2+(lastZ-z)**2>55**2||farRange!==horizon){
      farRange=horizon;
      lastX=x;lastZ=z;pending=[];
      for(const tile of sectors){
        const d=Math.hypot(x-tile.x-300,z-tile.z-300);
        tile.d=d;
        if(d>radius+340&&tile.near){
          tile.near.traverse(o=>o.geometry?.dispose());scene.remove(tile.near);
          tile.near=null;
        }
        if(d<radius&&!tile.near)pending.push(tile);
        tile.far.visible=!tile.near&&d<horizon;
      }
      pending.sort((a,b)=>b.d-a.d);
    }
    for(let i=0;pending.length&&(i<2||pending.at(-1).d<820);i++){
      const tile=pending.pop();tile.near=build(tile,true);tile.far.visible=false;
    }
  };
}

// Road signs share one small atlas. Directions refer to increasing spline
// distance, so reverse-facing drivers see the opposite destination.
function solaraSigns(scene,w){
  const canvas=document.createElement('canvas');
  canvas.width=2048;canvas.height=1024;
  let post=0;
  const pen=canvas.getContext('2d'),vertices=[],uv=[],indices=[];
  const signs=[
    [w.cross,-4320,0,1,'S2','Downtown','Orbital'],
    [w.cross,-2870,0,-1,'S2','Laurel Park','Orbital'],
    [w.cross,2510,0,1,'S2','Port Solara','Orbital'],
    [w.cross,3990,0,-1,'S2','Downtown','Orbital'],
    [w.coast,0,3400,1,'S3','Coastal Keys','Sunbridge'],
    [w.coast,0,4590,-1,'S3','Palm Beach','Sunbridge'],
    [w.coast,0,-2730,1,'S3','Downtown','Cypress'],
    [w.coast,0,1930,-1,'S3','Downtown','Mirage'],
    [w.tunnel,-4250,-3900,1,'12','Country Estates','Crown Tunnel'],
    [w.tunnel,-1930,-3900,-1,'12','Rockridge','Crown Tunnel'],
    [w.ring,1200,-2220,1,'S1','Airport','East Loop'],
    [w.ring,-1150,-2220,-1,'S1','Rockridge','West Loop'],
    [w.ring,-1680,2220,1,'S1','Laurel Park','West Loop'],
    [w.ring,1300,2220,-1,'S1','Port Solara','East Loop'],
    [w.beach,-670,3160,1,'08','Palm Beach','Ocean Drive'],
    [w.beach,880,3100,-1,'08','Palm Beach','Ocean Drive']
  ];
  const pole=new on(new Ct(1,1,1),lt(0x798993,.32,.44),signs.length*4);
  const matrix=new Ze();
  for(const [i,[id,x,z,d,route,name,via]] of signs.entries()){
    const p=w.nearest(x,z,id),angle=-p.h+(d<0?tt:0),r=w.roads[id].width+1;
    const point=(a,b,c)=>[p.x+a*Math.cos(angle)+c*Math.sin(angle),p.y+b,p.z-a*Math.sin(angle)+c*Math.cos(angle)];
    function box(a,b,c,width,h,depth){
      matrix.makeRotationY(angle).scale(Wt(width,h,depth));matrix.setPosition(...point(a,b,c));
      pole.setMatrixAt(post++,matrix);
    }
    box(-r,3.6,0,.35,9.6,.35);box(r,3.6,0,.35,9.6,.35);
    box(0,8,0,2*r+.45,.42,.49);box(0,8,.27,13,3.25,.28);
    const u=i%4,v=Math.floor(i/4);
    pen.save();pen.translate(u*512,v*256);
    pen.fillStyle='#064548';pen.fillRect(0,0,512,128);
    pen.lineWidth=4;pen.strokeStyle='#efffff';pen.strokeRect(6,6,500,116);
    pen.fillStyle='#ffd266';pen.fillRect(21,22,76,54);
    pen.fillStyle='#092536';pen.textAlign='center';pen.font='bold 34px sans-serif';pen.fillText(route,59,62);
    pen.fillStyle='#fff';pen.textAlign='left';pen.font='bold 41px sans-serif';pen.fillText(name,112,61,379);
    pen.font='bold 25px sans-serif';pen.fillText('↑    '+via.toUpperCase(),112,102);
    pen.restore();
    const a=vertices.length/3,left=(u*512+1)/2048,right=(u*512+511)/2048,top=1-(v*256+1)/1024;
    vertices.push(...point(-6.5,6.375,.43),...point(6.5,6.375,.43),...point(6.5,9.625,.43),...point(-6.5,9.625,.43));
    uv.push(left,top-.123,right,top-.123,right,top,left,top);
    indices.push(a,a+1,a+2,a,a+2,a+3);
  }
  scene.add(pole);
  const g=new bt();g.setAttribute('position',new Ke(vertices,3));g.setAttribute('uv',new Ke(uv,2));g.setIndex(indices);
  const map=new _s(canvas);map.colorSpace=en;map.anisotropy=4;
  Xt(scene,g,new Kt({map}));
}
