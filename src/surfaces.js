// Every face carries a surface kind in the high byte of its colour, a seed and
// its own size in metres. One shader can then lay bricks, boards and tiles, or
// look through a window into a room, without textures or extra draw calls.
const SKIN={glass:1,shop:2,brick:3,plaster:4,boards:5,tiles:6,rock:7,leaf:8,planks:9,lamp:10,tower:11,rail:12,snow:13,fabric:14,limestone:15,alloy:16,curtain:17,waterline:18};
const skin=(kind,hex)=>SKIN[kind]*0x1000000+hex;
function structureBatch(){return {p:[],c:[],pane:[],skin:[],indices:[]}}
function pushFace(batch,pts,rgb,kind,shade){
  const idx=batch.p.length/3,low=[0,1,2].map(i=>Math.min(...pts.map(p=>p[i])));
  const size=[0,1,2].map(i=>Math.max(...pts.map(p=>p[i]))-low[i]);
  const flat=size[1]<.001,u=flat||size[0]>size[2]?0:2,v=flat?2:1;
  const seed=Math.abs(Math.sin(low[0]*12.99+low[1]*78.23+low[2]*37.72+size[u])*43758.5)%1;
  for(const pt of pts){
    batch.p.push(...pt);batch.c.push(rgb.r*shade,rgb.g*shade,rgb.b*shade);
    batch.pane.push(pt[u]-low[u],pt[v]-low[v],size[u],size[v]);
    batch.skin.push(kind,seed);
  }
  batch.indices.push(idx,idx+1,idx+2,idx,idx+2,idx+3);
}
// Round off gentle edges and leave sharp ones. Batched scenery smooths only
// its rocks, leaves and snow, which keeps loading quick.
function softenNormals(g,batch,all){
  const p=batch.p,n=g.attributes.normal.array,count=p.length/3,next=new Int32Array(count),heads=new Map(),out=n.slice();
  const natural=i=>{const k=batch.skin[2*i];return all||k===7||k===8||k===13};
  const key=i=>((Math.round(p[3*i]*40)+262144)*524288+Math.round(p[3*i+2]*40)+262144)*16384+(Math.round(p[3*i+1]*25)+2048&16383);
  for(let i=0;i<count;i++)if(natural(i)){const k=key(i);next[i]=heads.get(k)??-1;heads.set(k,i)}
  for(const head of heads.values())for(let i=head;i>=0;i=next[i]){
    let x=0,y=0,z=0;
    for(let j=head;j>=0;j=next[j]){
      const dot=n[3*i]*n[3*j]+n[3*i+1]*n[3*j+1]+n[3*i+2]*n[3*j+2];
      if(dot>.6){x+=n[3*j];y+=n[3*j+1];z+=n[3*j+2]}
    }
    const l=1/(Math.hypot(x,y,z)||1);out[3*i]=x*l;out[3*i+1]=y*l;out[3*i+2]=z*l;
  }
  n.set(out);
}
// Refine a coarse ring-by-ring rock shape and cut gullies into it.
function carveRock(face,rows,tints,shades,around,along,crag){
  const U=rows[0].length;
  const curve=(row,u)=>{
    const i=Math.floor(u),f=u-i,q=k=>row[(i+k+U)%U],[a,b,c,d]=[q(-1),q(0),q(1),q(2)];
    return b.map((v,k)=>v+.35*f*(c[k]-a[k]+f*(2*a[k]-5*v+4*c[k]-d[k]+f*(3*(v-c[k])+d[k]-a[k])))+.3*f*(c[k]-v));
  };
  const middle=rows.map(r=>[0,1,2].map(k=>r.reduce((s,p)=>s+p[k],0)/U));
  let last;
  for(let v=0;v<rows.length-1;v++){
    const steps=along(v);
    for(let s=v?1:0;s<=steps;s++){
      const t=s/steps,c=middle[v].map((q,k)=>nt(q,middle[v+1][k],t)),ring=[];
      for(let i=0;i<U*around;i++){
        const a=curve(rows[v],i/around),b=curve(rows[v+1],i/around),k=1+crag(i/around/U*zn,v+t);
        ring.push(a.map((q,j)=>c[j]+(nt(q,b[j],t)-c[j])*k));
      }
      if(last&&s)for(let i=0;i<ring.length;i++){
        const j=(i+1)%ring.length;
        face(last[i],ring[i],ring[j],last[j],skin('rock',tints[v]),shades[v][Math.floor(i/around)]);
      }
      last=ring;
    }
  }
}
function structureGeometry(batch,all=false){
  const g=new bt();
  for(const [name,data,width] of [['position',batch.p,3],['color',batch.c,3],['pane',batch.pane,4],['skin',batch.skin,2]])
    g.setAttribute(name,new Ke(data,width));
  g.setIndex(batch.indices);g.computeVertexNormals();softenNormals(g,batch,all);
  return g;
}
// A leafy ball: an outer shell with gaps between the leaves over a dark core.
function foliageBall(face,x,y,z,rx,ry,rz,col,sides=9,rings=5){
  for(const [k,hex] of [[.83,0x16240f],[1,skin('leaf',col)]]){
    let prev;
    for(let j=0;j<=rings;j++){
      const a=Math.PI*j/rings,row=[];
      for(let i=0;i<=sides;i++){
        const b=zn*i/sides,bump=k*(1+.09*Math.sin(i%sides*2.4+j*1.7+x)+.06*Math.sin(i%sides*4.1-j));
        row.push([x+rx*bump*Math.sin(a)*Math.cos(b),y+ry*k*Math.cos(a),z+rz*bump*Math.sin(a)*Math.sin(b)]);
      }
      if(prev)for(let i=0;i<sides;i++)face(prev[i],prev[i+1],row[i+1],row[i],hex);
      prev=row;
    }
  }
}

function structureShader(shader,drive){
  if(!drive.maps)return;
  const maps=drive.maps,region=drive.world.region;
  Object.assign(shader.uniforms,{facade:{value:maps.wall},stoneMap:{value:maps.rock},dark:drive.light});
  shader.vertexShader=`attribute vec4 pane;attribute vec2 skin;
    varying vec3 blockPos,faceN,worldP,worldN,worldT;varying vec4 paneV;varying vec2 skinV;\n`+
    shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    blockPos=position;faceN=normal;paneV=pane;skinV=skin;
    mat4 placed=modelMatrix;
    #ifdef USE_INSTANCING
      placed=modelMatrix*instanceMatrix;
      skinV.y=fract(skin.y+dot(instanceMatrix[3].xz,vec2(.1371,.2713)));
    #endif
    worldP=(placed*vec4(position,1.)).xyz;
    worldN=mat3(placed)*normal;
    worldT=mat3(placed)*(abs(normal.x)>abs(normal.z)?vec3(0.,0.,1.):vec3(1.,0.,0.));
  `);
  shader.fragmentShader=`uniform sampler2D facade,stoneMap;uniform float dark;
    varying vec3 blockPos,faceN,worldP,worldN,worldT;varying vec4 paneV;varying vec2 skinV;
\n`+(shader.fragmentShader
    .replace('void main() {',`    vec3 skinGlow;float skinHeight;
    ${region?er:''}
    // Packaging colours: mostly cream, brown and grey with the odd accent.
    vec3 stock(float r,float seed){
      vec3 hue=.5+.5*cos(6.28*(r*5.3+seed+vec3(0.,.31,.63)));
      vec3 plain=mix(vec3(.44,.37,.27),vec3(.20,.17,.14),fract(r*9.));
      return mix(plain,hue*vec3(.46,.36,.32),.28+.42*step(.72,fract(r*17.)))*(.6+.55*fract(r*23.));
    }
    // March into a box room behind the glass. x runs along the pane, z goes in.
    vec3 interior(vec2 at,vec2 size,vec3 dir,float seed,float far,bool shop,float calm){
      float depth=shop?5.2:3.4;
      vec3 o=vec3(at,0.);
      // Keep the sign at eye level, where the ray runs parallel to the floor.
      if(abs(dir.x)<.002)dir.x=dir.x<0.?-.002:.002;
      if(abs(dir.y)<.002)dir.y=dir.y<0.?-.002:.002;
      float tx=((dir.x>0.?size.x:0.)-o.x)/dir.x;
      float ty=((dir.y>0.?size.y:0.)-o.y)/dir.y;
      float tz=depth/dir.z,t=min(tz,min(tx,ty));
      vec3 hit=o+dir*t;
      vec3 paint=mix(vec3(.50,.40,.29),vec3(.36,.42,.41),step(.5,fract(seed*7.3)));
      paint=mix(paint,vec3(.52,.30,.21),step(.78,fract(seed*3.7)));
      vec3 col=paint*(.72+.2*noise2(hit.xy*3.));
      if(t==ty){
        col=dir.y>0.?vec3(.62,.58,.50):vec3(.22,.13,.07)*(.8+.4*step(.5,fract(hit.x*2.6)));
        if(dir.y>0.&&shop)col+=vec3(1.3,1.12,.8)*step(.8,fract(hit.z*.55))*step(.25,fract(hit.x*.8));
      }else if(shop&&(t==tz||fract(seed*5.)>.4)){
        // Shelves of goods, as blocks of colour that even out with distance.
        float along=t==tz?hit.x:hit.z;
        vec2 cell=vec2(along*5.2,hit.y*2.1),id=floor(cell),f=fract(cell);
        float r=hash(id+seed*91.);
        vec3 goods=stock(r,seed);
        float item=step(f.x,.86)*step(.12,f.y)*step(f.y,.42+.5*hash(id.yx+3.))*step(hit.y,size.y*.84);
        vec3 shelf=mix(vec3(.17,.105,.062)*(f.y<.12?1.9:1.),goods,item);
        col=mix(mix(vec3(.22,.17,.12),col,.35),shelf,calm*.9);
      }
      float light=(shop?.8:.5)*(1.-.62*hit.z/depth)*(.72+.28*hit.y/size.y);
      col*=light;
      if(shop){
        // A counter with boxes and jars, then plants and a menu board by the glass.
        for(int layer=0;layer<2;layer++){
          vec3 d=o+dir*((layer==0?2.1:.55)/dir.z);
          if(d.x<0.||d.x>size.x||d.y<0.)continue;
          float rate=layer==0?3.1:1.15,slot=floor(d.x*rate+seed*7.),r=hash(vec2(slot,seed*57.+float(layer)));
          vec2 c=vec2((fract(d.x*rate+seed*7.)-.5)/rate,d.y-(layer==0?.78:.26));
          float base=step(d.y,layer==0?.78:.26);
          vec2 half2=vec2(.07+.07*r,.10+.17*fract(r*7.));
          float body=step(length(max(abs(c-vec2(0.,half2.y))-half2+.035,0.)),.035)*step(.3,fract(r*13.));
          vec3 ware=stock(r,seed+.3);
          if(layer==1&&r>.5){
            // Potted plant: a ragged crown over a clay pot.
            float crown=length((c-vec2(0.,.46))*vec2(1.,.85));
            body=max(step(abs(c.x),.1-.06*(.2-c.y))*step(c.y,.2),step(crown,.24+.08*noise2(d.xy*23.)));
            ware=c.y>.2?vec3(.10,.17,.06)*(.6+.9*noise2(d.xy*31.)):vec3(.33,.16,.09);
          }
          col=mix(col,ware*(layer==0?.75:.95),body*calm);
          col=mix(col,mix(vec3(.20,.125,.075),vec3(.13,.15,.145),step(.5,fract(seed*9.)))*(.8+.2*step(.06,fract(d.x*1.6))),base);
        }
      }
      return col;
    }
    vec3 bumped(vec3 n,float h){
      vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);
      vec3 r1=cross(py,n),r2=cross(n,px);
      float det=dot(px,r1);
      vec3 grad=sign(det)*(dFdx(h)*r1+dFdy(h)*r2);
      return normalize(abs(det)*n-grad);
    }
    void main() {
      skinGlow=vec3(0.);skinHeight=0.;`)
    .replace('#include <metalnessmap_fragment>',`
      #include <metalnessmap_fragment>
      int kind=int(skinV.x+.5);float seed=skinV.y,away=length(vViewPosition);
      vec2 q=abs(faceN.y)>.72?blockPos.xz:vec2(abs(faceN.x)>.66?blockPos.z:blockPos.x,blockPos.y);
      vec2 px=fwidth(q)+.0001;
      vec3 base=diffuseColor.rgb;
      if(kind==1||kind==2||kind==11){
        bool shop=kind==2,tower=kind==11;
        vec2 at=paneV.xy,size=paneV.zw;
        float room=seed;
        if(tower){
          // Curtain wall: split one tall face into floors and bays.
          vec2 bay=vec2(size.x/max(1.,floor(size.x/2.4)),4.4),id=floor(at/bay);
          at=mod(at,bay);size=bay;room=hash(id+seed*37.);
        }
        vec3 eye=normalize(worldP-cameraPosition),n=normalize(worldN);
        if(dot(n,eye)>0.)n=-n;
        vec3 dir=vec3(dot(eye,normalize(worldT)),eye.y,max(.07,-dot(n,eye)));
        float calm=1.-smoothstep(38.,130.,away);
        vec3 view=interior(clamp(at,vec2(0.),size),size,dir,room,away,shop,calm);
        float lit=step(shop?.06:tower?.5:.42,fract(room*13.7));
        float power=shop?mix(.5,1.3,dark):mix(.16+.2*step(.86,fract(room*5.1)),lit*1.35+.02,dark);
        vec3 tone=mix(vec3(1.),mix(vec3(1.,.72,.42),vec3(.86,.91,1.),step(.82,fract(room*23.))),dark);
        view*=power*tone;
        if(!shop&&!tower){
          // Curtains and roller blinds, different in every window.
          float gap=.30+.62*fract(room*31.),side=abs(at.x/size.x-.5)*2.;
          vec3 cloth=mix(vec3(.70,.66,.58),vec3(.52,.33,.27),step(.72,fract(room*17.)));
          float folds=.72+.28*sin(at.x*44.+sin(at.y*2.)*.6)*calm;
          float drawn=smoothstep(gap,gap+.03,side)*step(.18,fract(room*11.));
          drawn=max(drawn,step(size.y*(.35+.6*fract(room*41.)),at.y)*step(.66,fract(room*19.)));
          view=mix(view,cloth*folds*mix(.30,.06+lit*.85,dark)*tone,drawn);
        }
        // Painted frame and glazing bars, kept a pixel wide at range.
        vec2 rim=min(at,size-at),wide=fwidth(at)+.0001;
        float bar=1.-smoothstep(.07,.07+wide.x*1.2,rim.x);
        bar=max(bar,1.-smoothstep(.07,.07+wide.y*1.2,rim.y));
        if(shop){
          bar=max(bar,1.-smoothstep(.03,.03+wide.y,abs(at.y-size.y*.8)));
          if(size.x>3.)bar=max(bar,1.-smoothstep(.028,.028+wide.x,abs(abs(at.x-size.x*.5)-size.x*.17)));
        }else if(!tower){
          bar=max(bar,1.-smoothstep(.026,.026+wide.x,abs(at.x-size.x*.5)));
          bar=max(bar,1.-smoothstep(.026,.026+wide.y,abs(at.y-size.y*.64)));
        }
        if(min(size.x,size.y)<.3)bar=1.;
        vec3 frame=shop||tower?vec3(.045,.052,.06):vec3(.74,.71,.64);
        skinGlow=view*(1.-bar);
        diffuseColor.rgb=mix(tower?vec3(.30,.37,.43):vec3(.15,.175,.19),frame,bar);
        metalnessFactor=1.-bar;
        roughnessFactor=mix(tower?.09:.045,.5,bar);
      }else if(kind==3){
        vec2 brick=vec2(.31,.105);
        float row=floor(q.y/brick.y);
        vec2 b=vec2(q.x/brick.x+.5*mod(row,2.),q.y/brick.y),id=floor(b),f=fract(b);
        vec2 w=px/brick;
        float clear=1.-smoothstep(.22,.75,max(w.x,w.y));
        float joint=min(smoothstep(.02,.035+w.x,min(f.x,1.-f.x)),smoothstep(.055,.1+w.y,min(f.y,1.-f.y)));
        float r=hash(id);
        vec3 clay=base*(.70+.5*r)*mix(vec3(1.),vec3(1.1,.9,.8),step(.8,hash(id+7.)));
        vec3 mortar=mix(vec3(.31,.28,.245),base,.42);
        diffuseColor.rgb=mix(base*.92,mix(mortar,clay,joint),clear)*(.82+.3*noise2(q*.7+seed*9.));
        skinHeight=clear*(joint*.011+.004*noise2(q*26.));
        roughnessFactor=.9;
      }else if(kind==4){
        vec3 clay=texture2D(facade,q*.21).rgb;
        float stain=noise2(vec2(q.x*1.7,q.y*.22)+seed*31.);
        diffuseColor.rgb=base*clamp(.26+clay*1.42,.5,1.4)*(.87+.2*noise2(q*.43+seed*17.)-.13*smoothstep(.6,.95,stain));
        skinHeight=(1.-smoothstep(14.,45.,away))*(.016*dot(clay,vec3(.4))+.005*noise2(q*19.));
        roughnessFactor=.93;
      }else if(kind==5||kind==9){
        vec2 g=kind==5?q.yx:q;
        float pitch=kind==5?.19:.27,id=floor(g.x/pitch),f=fract(g.x/pitch);
        float w=px[kind==5?1:0]/pitch,clear=1.-smoothstep(.2,.7,w);
        float grain=noise2(vec2(g.x*38.,g.y*1.4)+id*13.);
        float seam=smoothstep(.0,.07+w,f)*smoothstep(0.,.05+w,1.-f);
        float worn=noise2(vec2(g.y*.6,id*3.1));
        diffuseColor.rgb=base*mix(.9,(.74+.2*grain+.22*hash(vec2(id,3.)))*mix(.34,1.,seam),clear)*(.88+.2*worn);
        skinHeight=clear*(.016*f*seam+.002*grain);
        roughnessFactor=.84;
      }else if(kind==6){
        // Overlapping tiles. The slope runs along x on every pitched roof.
        vec2 tile=vec2(.34,.27);float run=abs(q.x);
        float row=floor(run/tile.x);
        vec2 b=vec2(run/tile.x,q.y/tile.y+.5*mod(row,2.)),id=floor(b),f=fract(b);
        vec2 w=px/tile;float clear=1.-smoothstep(.22,.75,max(w.x,w.y));
        float curve=1.-pow(abs(f.y-.5)*2.,3.);
        float lip=smoothstep(0.,.14,1.-f.x);
        diffuseColor.rgb=base*mix(.82,(.6+.46*hash(id))*(.5+.5*lip)*(.7+.34*curve),clear)*(.82+.3*noise2(q*.5));
        skinHeight=clear*(.03*f.x*lip+.018*curve);
        roughnessFactor=.8;
      }else if(kind==7){
        vec3 nn=pow(abs(faceN),vec3(4.));nn/=nn.x+nn.y+nn.z;
        vec3 s=blockPos*.105;
        vec3 skinA=texture2D(stoneMap,s.zy).rgb*nn.x+texture2D(stoneMap,s.xz).rgb*nn.y+texture2D(stoneMap,s.xy).rgb*nn.z;
        s*=4.3;
        vec3 skinB=texture2D(stoneMap,s.zy).rgb*nn.x+texture2D(stoneMap,s.xz).rgb*nn.y+texture2D(stoneMap,s.xy).rgb*nn.z;
        float close=1.-smoothstep(18.,75.,away);
        float l=dot(skinA,vec3(.4)),m=dot(skinB,vec3(.4));
        ${region?'':`vec3 far3=blockPos*.019;
        float big=dot(texture2D(stoneMap,far3.zy).rgb*nn.x+texture2D(stoneMap,far3.xz).rgb*nn.y+texture2D(stoneMap,far3.xy).rgb*nn.z,vec3(.4));
        base*=.5+big*2.;`}
        ${region?'':'l=mix(l,.2,.85*smoothstep(35.,190.,away));'}
        diffuseColor.rgb=base*(.34+l*2.5)*mix(1.,.62+m*1.35,close);
        skinHeight=l*.85*(1.-smoothstep(120.,420.,away))+m*.1*close;
        roughnessFactor=.95;
      }else if(kind==8){
        // Two staggered layers of leaves. Only the gaps between both are open.
        vec2 g=q*13.+noise2(q*3.)*1.2,id=floor(g),f=fract(g)-.5;
        vec2 g2=q*11.+vec2(3.4,7.7),id2=floor(g2),f2=fract(g2)-.5;
        float r=hash(id),turn=r*6.28;
        float under=length(f2*vec2(1.,1.4));
        bool top=length(f*vec2(1.,1.5))<.47;
        if(!top){r=hash(id2)*.6;turn=r*9.;f=f2;}
        f=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*f;
        float near=1.-smoothstep(18.,50.,away);
        if(!top&&under>.56&&near>.4)discard;
        diffuseColor.rgb=base*mix(.9,(top?.72:.42)+.62*r,near)*(.78+.44*noise2(q*1.6))*(1.-.22*step(abs(f.y),.035)*near);
        skinHeight=near*.016*(r+f.x*.5);
        roughnessFactor=.78;
      }else if(kind==10){
        skinGlow=base*mix(.45,4.2,dark);
      }else if(kind==12){
        diffuseColor.rgb=base*.5;metalnessFactor=1.;roughnessFactor=.1;
        skinGlow=base*.09*(1.-dark);
      }else if(kind==13){
        diffuseColor.rgb=base*(.9+.12*noise2(q*1.4));
        skinHeight=.05*noise2(q*2.3)+.004*noise2(q*31.)*(1.-smoothstep(10.,40.,away));
        roughnessFactor=.72;
      }else if(kind==14){
        float weave=sin(q.x*190.)*sin(q.y*190.)*(1.-smoothstep(4.,14.,away));
        diffuseColor.rgb=base*(.93+.07*weave)*(.9+.16*noise2(q*2.));
        roughnessFactor=.95;
      }else{
        vec3 clay=texture2D(facade,q*.27).rgb;
        vec3 rockSkin=texture2D(stoneMap,q*.157).rgb;
        vec3 detail=mix(clamp(.15+clay*1.62,.47,1.53),.43+rockSkin*2.73,${region?'smoothstep(.07,.33,1.-max(max(abs(faceN.y),abs(faceN.z)),abs(faceN.x)))':'.67'});
        diffuseColor.rgb*=detail;
      }
      #ifdef USE_INSTANCING
        // Splash dirt around the foot of a wall.
        if(kind>=3&&kind<=5){
          diffuseColor.rgb*=.62+.38*smoothstep(-.2,1.9,blockPos.y+.5*noise2(q*2.));
          // Shade under the eaves of a full-height wall.
          if(paneV.w>5.&&abs(faceN.y)<.3)diffuseColor.rgb*=.58+.42*smoothstep(0.,1.5,paneV.w-paneV.y);
        }
        if(kind==1||kind==2){
          float lid=.45+.55*smoothstep(0.,kind==2?.9:.4,paneV.w-paneV.y);
          diffuseColor.rgb*=lid;skinGlow*=mix(lid,1.,dark);
        }
      #endif
    `)
    .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      if(skinHeight!=0.)normal=bumped(normal,skinHeight);`)
    .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
      totalEmissiveRadiance+=skinGlow;`));
}

// Shared by expedition scenery and reusable Solara templates.
function structureTools(face){
  function beam(a,b,r,col,sides=5,taper=1){
    const axis=Wt(...b).sub(Wt(...a)).normalize();
    const u=Wt(0,Math.abs(axis.y)>.9?0:1,Math.abs(axis.y)>.9?1:0).cross(axis).normalize().multiplyScalar(r);
    const v=axis.clone().cross(u);
    let low,high;
    for(let k=0;k<=sides;k++){
      const theta=k*zn/sides,s=Math.sin(theta),c=Math.cos(theta);
      const dir=[u.x*c+v.x*s,u.y*c+v.y*s,u.z*c+v.z*s];
      const l=a.map((x,i)=>x+dir[i]),h=b.map((x,i)=>x+dir[i]*taper);
      if(k)face(low,l,h,high,col);
      low=l;high=h;
    }
  }
  function box(x,y,z,sx,sy,sz,col){
    const a=x-sx/2,b=x+sx/2,c=z-sz/2,d=z+sz/2,f=y+sy;
    face([a,y,c],[a,f,c],[b,f,c],[b,y,c],col);
    face([a,y,d],[b,y,d],[b,f,d],[a,f,d],col);
    face([a,y,c],[a,y,d],[a,f,d],[a,f,c],col);
    face([b,y,c],[b,f,c],[b,f,d],[b,y,d],col);
    face([a,f,c],[a,f,d],[b,f,d],[b,f,c],col);
    face([a,y,c],[b,y,c],[b,y,d],[a,y,d],col);
  }
  return {face,beam,box};
}
