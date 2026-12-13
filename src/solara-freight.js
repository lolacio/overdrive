// Local +Z points down the nose. Rings run from tail to radome. Small jets
// share the tooling but have shorter swept wings and aft-mounted engines.
function solPlane({face,box,beam},i,l){
  const {metal,black,light}=bayFinish,jet=i>=3,k=jet?.46:1;
  const white=metal(0xf2f4ef),pane=metal(0x142f48),silver=metal(0x99afbb);
  const color=metal([0x137789,0x1f4181,0xc55d36,0x294055,0xabab98][i]);
  const trim=metal(i%2?0x53ddce:0xffb847),rubber=0x15191c;
  const P=(x,y,z)=>[x*k,y*k,z*k];
  const line=(a,b,r,c,n=6,t=1)=>beam(P(...a),P(...b),r*k,c,n,t);
  const part=(x,y,z,w,h,d,c)=>box(x*k,y*k,z*k,w*k,h*k,d*k,c);
  const sheet=(a,b,c,d,t)=>face(P(...a),P(...b),P(...c),P(...d),t);
  const n=l===2?24:l?16:10;
  function shell(x,stations,material){
    for(let m=1;m<stations.length;m++)for(let j=0;j<n;j++){
      const p=([z,y,r],a)=>P(x+r*Math.cos(a*zn/n),y+r*Math.sin(a*zn/n),z);
      const a=stations[m-1],b=stations[m];
      face(p(a,j),p(a,j+1),p(b,j+1),p(b,j),material(m,j));
    }
  }
  shell(0,[[-29,6.9,.05],[-26,6.7,.93],[-20,6.1,2.15],[-13,5.55,2.96],
    [18,5.55,2.96],[22,5.4,2.76],[25,4.96,2.22],[27,4.6,1.51],[28.3,4.57,.08]],
    (m,j)=>m<3?color:m===3?trim:j>=n*.59&&j<n*.91?color:white);
  for(const s of [-1,1]){
    const fin=(z,y)=>[s*.25,y,z];
    sheet(fin(-26,7),fin(-15,7),fin(-24,17.7),fin(-28,17.7),color);
    sheet(fin(-28,17.7),fin(-24,17.7),fin(-24.7,18.5),fin(-28.1,18.5),trim);
    sheet([s*.28,9,-24],[s*.28,9,-21],[s*.28,16.6,-25],[s*.28,16.6,-26],trim);
    const reach=s*(jet?23:29);
    for(const [x,y,z,a,b,d] of [[reach,6.5,-11,6,-5,2.6],[s*11,8,-27,-18,-23,3]]){
      const u=[s,y-2,a],v=[x,y,z+d],w=[x,y,z],q=[s,y-2,b],raised=p=>[p[0],p[1]+((p===u||p===q)?.77:.24),p[2]];
      sheet(u,v,w,q,silver);sheet(raised(u),raised(v),raised(w),raised(q),white);
      sheet(u,v,raised(v),raised(u),silver);sheet(w,q,raised(q),raised(w),silver);
      if(l&&d<3){
        sheet(w,v,[x+s*1.1,y+3,z+1],[x+s*1.1,y+3,z-.6],color);
        line(u,v,.13,silver);line(q,w,.096,color);
        part(x,y,z+.6,.26,.27,.95,skin('lamp',s>0?0xfa2626:0x43ffab));
      }
    }
    const x=(jet?4.1:10.8)*s,y=jet?6.3:2.66,z=jet?-13:3,r=jet?1.29:1.87;
    line([x,y,z-2],[jet?s*2:x,jet?6:5,z-2],.52,silver);
    shell(x,[[z-5,y,.73*r],[z-2,y,r],[z+1,y,r],[z+1.33,y,.86*r],[z+.99,y,0]],
      m=>m===4?black:m===3?silver:color);
    if(l){
      for(let j=0;j<(l===2?15:7);j++){
        const a=j*zn/(l===2?15:7);
        line([x,y,z+1.13],[x+.8*r*Math.cos(a),y+.8*r*Math.sin(a),z+1.17],.06,silver,4);
      }
      line([x,y,z+1.16],[x,y,z+1.6],.4,silver,8,.08);
    }
    sheet([0,6.3,26.1],[s*1.8,6.38,24.78],[s*1.69,7.24,23.16],[0,7.42,24.44],pane);
    sheet([s*1.8,6.38,24.78],[s*2.82,6.14,21],[s*2.43,7.11,21],[s*1.69,7.24,23.16],pane);
    line([s*3.9,3.97,-2],[s*3.9,.79,-2],.26,silver);
    for(const u of [-2.9,-1.3]){
      line([s*3.35,.72,u],[s*4.44,.72,u],.73,rubber,l?12:6);
      if(l)line([s*4.43,.72,u],[s*4.49,.72,u],.42,silver,8);
    }
    if(!l)continue;
    for(let j=0;j<(jet?12:30);j++){
      const u=-12+j*(jet?2.35:.94);
      part(s*2.953,5.68,u,.15,jet?.87:.59,jet?1.21:.46,pane);
    }
    part(s*2.93,5.23,2,.13,.13,31,trim);
    if(!jet){
      const a=s*2.68,ink=(37+i)*0x1000000+0xffebc4;
      sheet([a,6.89,-5],[a,6.89,5],[a,8.16,5],[a,8.16,-5],ink);
    }
    if(l===2)for(const u of [-12.7,17.22]){
      part(s*2.94,4.47,u,.13,2.25,1.32,silver);
      part(s*3.01,4.55,u,.05,2.09,1.18,white);
      part(s*3.05,5.7,u,.06,.5,.48,pane);
    }
  }
  line([0,3.53,18],[0,.57,18],.21,silver);
  line([-.51,.57,18],[.51,.57,18],.58,rubber,10);

}

function solTerminal({box,beam,face,label},i,l){
  const {glass,metal,black,light,ivory,brass}=bayFinish;
  const vip=i===7,roof=vip?brass:metal(0xe4ebf3),h=vip?13:22;
  box(0,-1,0,67,2,56,ivory);
  box(0,1,-2,66.95,h-1,48,glass(vip?0x697483:0x4ba7be));
  for(const y of [1,7.8,h-.6])box(0,y,-1,67,.62,53,roof);
  // Each bay carries a folded, cantilevered roof on paired wishbones.
  const arc=x=>h+.8+6.7*Math.cos(x*tt/67);
  const n=l?16:6;
  for(let j=0;j<n;j++){
    const a=67*j/n-33.5,b=a+67/n;
    const p=(x,z,r=0)=>[x,arc(x)+z*.055+r,z];
    face(p(a,-30),p(a,34),p(b,34),p(b,-30),roof);
    face(p(a,34),p(b,34),p(b,34,-1.24),p(a,34,-1.24),black);
    if(l){
      beam(p(a,34,-.92),p(b,34,-.92),.095,light,4);
      beam(p(a,-30),p(a,34),.14,black,4);
    }
  }
  for(const s of [-1,1]){
    const x=s*22;
    for(const d of [-1,1])beam([x,0,26],[x+9*d,arc(x+9*d)+1.36,26],.55,roof,7,.71);
    box(x,-1,26,2.26,2.2,2.26,black);
  }
  label(vip?36:i===3?32:i%2?33:34,0,h-5.62,26,30,5);
  if(!vip){
    // Glazed boarding bridge on the air side, ending at the left door.
    box(-3,4.8,-52,4.65,4.78,52,glass(0x637e91));
    box(-3,9.58,-52,5,.37,52,roof);
    box(-3,4.54,-52,5,.38,52,black);
    for(const z of [-40,-72])box(-3,-1,z,1.7,5.6,2,black);
  }
  if(!l)return;
  box(0,7.88,33,67,.68,28,roof);
  box(0,7.79,46.98,67,.13,.17,light);
  for(const s of [-1,1]){
    box(s*26,-.4,45,1.15,8.4,1.15,black);
    box(s*26,2.17,45,1.24,2,1.24,brass);
    if(!vip)label(53+i,s*26,4.4,45.62,4,2.84);
    for(const d of [-1,1])beam([s*26,5,45],[s*26+5*d,8,45],.21,roof);
  }
  for(let j=-4;j<=4;j++){
    box(j*7.8,0,22.31,.22,h,.57,roof);
    box(j*7.8,7.71,35,.23,.11,16,light);
    if(l===2){
      box(j*7.8,1,22.9,6.65,5.6,.58,black);
      box(j*7.8,1,23.27,6.25,5.36,.28,glass(0x568493));
      box(j*7.8,1,23.46,.13,5.38,.11,roof);
    }
  }
}
function solControl({box,beam,face,label},i,l){
  const {glass,ivory,metal,light,black}=bayFinish;
  const ring=(y,h,r,t,c)=>beam([0,y,0],[0,y+h,0],r,c,l?24:12,t/r);
  ring(-2,9,18,18,black);ring(7,61,11,6,ivory);
  ring(62,9,7,17,metal(0x527080));ring(71,1,17,17,ivory);
  ring(72,9,15,18,glass(0x2e687b));ring(81,1,20,20,light);
  ring(82,3,20,12,black);ring(85,1,13,.1,ivory);
  ring(85,17,.64,.31,black);ring(102,1,.42,.38,skin('lamp',0xff2929));
  if(l)for(let j=0;j<12;j++){
    const c=Math.cos(j*zn/12),s=Math.sin(j*zn/12);
    beam([c*15,72,s*15],[c*18,81,s*18],.24,ivory);
    beam([c*11,6,s*11],[c*6.58,63,s*6.58],.31,j%3?black:light);
    if(j%3===0)beam([c*12,85,s*12],[c*12,94,s*12],.13,black);
  }
  if(l)label(52,0,34,10.9,16,5);
}
// Hangars open at both ends. No solid collision box across the apron.
function solHangar({box,beam,face,label},i,l){
  const {metal,light,ivory,black,glass}=bayFinish;
  const steel=metal(i===1?0xba7331:0x2a6383);
  for(const s of [-1,1]){
    box(s*39,-1,0,2,23,100,metal(0xb2b9ba));
    box(s*38.7,14,0,2.8,6,100,glass(0x6a9199));
    box(s*33,-.52,0,9,1,99,black);
    for(const d of [-1,1]){
      box(s*34,-1,d*49,10,24,2,steel);
      box(s*28.8,.1,d*50.1,.6,22,.4,light);
      if(l)for(let j=0;j<5;j++)box(s*(30+1.86*j),0,d*50.24,.42,22,.48,ivory);
    }
    face([0,30,-51],[0,30,51],[s*41,22,51],[s*41,22,-51],ivory);
    if(l)for(let j=-4;j<=4;j++){
      const z=j*11;
      beam([s*37,0,z],[s*37,22,z],.47,steel);
      beam([s*37,22,z],[0,29.8,z],.47,steel);
      beam([s*37,22,z],[0,22,z],.22,steel);
      for(let k=1;k<6;k++)beam([s*k*6,22,z],[s*(k-1)*6,29.54-(k-1)*1.24,z],.19,black);
      box(s*12,21.65,z,.54,.32,7,light);
      box(s*26,.02,z,.29,.021,10.8,0xfbd136);
    }
  }
  for(const d of [-1,1]){
    box(0,22,d*50,80,2,2,steel);
    face([-40,24,d*50],[40,24,d*50],[.01,30,d*50],[0,30,d*50],steel);
  }
  label(40+i,0,22.15,51.1,27,5.3);
}
function solThreshold({box},i){
  // Stencil the runway heading into the tarmac in the approach direction.
  const col=0xecebe1;
  const bar=(x,z,w,d)=>box(x,.065,z,w,.013,d,col);
  const digits=i<2?'18':'36';
  for(let k=0;k<2;k++){
    const x=k*7-3.5;
    for(const j of ({1:[1,2],8:[0,1,2,3,4,5,6],3:[0,1,2,3,6],6:[0,2,3,4,5,6]})[digits[k]]){
      if(j===0||j===3||j===6)bar(x,j===0?-7:j===3?7:0,5.5,1.34);
      else bar(x+(j<=2?2.12:-2.12),j===1||j===5?-3.5:3.5,1.25,7);
    }
  }
  bar(-2,15,1,8);
  if(i===0||i===3){
    bar(0,11.5,5,1);bar(2,13.4,1,4);bar(0,15.5,5,1);
    for(let j=0;j<5;j++)bar(j*.5,16+j*.65,1.3,.8);
  }else bar(0,18.5,5,1);
}
function solEdge({box,beam},i,l){
  const c=skin('lamp',[0xffe5a4,0x289bff,0x58faba,0xff5151][i]);
  box(0,.05,0,.41,.34,.41,c);
  if(l)box(0,-.56,0,.32,.67,.32,0x545256);
}

// Standard forty-foot boxes, grouped into 24 m blocks. Keep the corner
// posts, door rods, ribs and placards on a shared close-detail mesh.
const solCargo=[0xc64d28,0x16787b,0x334f78,0xe7bd5c,0x913c3b,0xa9babb,0x398460,0x306ba3];
function solStack({box,beam,label},i,l){
  const {metal,black,ivory}=bayFinish,rows=1+i%3;
  for(let j=0;j<rows;j++)for(let k=0;k<2;k++){
    const x=k*12.2-6.1,y=j*2.93,c=metal(solCargo[(i*3+j*5+k)%8]);
    box(x,y,0,12.08,2.87,2.46,c);
    if(!l)continue;
    for(const s of [-1,1]){
      for(const v of [.09,2.78])box(x,y+v,1.24*s,12.11,.155,.12,c);
      for(const d of [-1,1])box(x+5.98*d,y,1.21*s,.16,2.88,.18,c);
      if(l===2){
        for(let b=-13;b<=13;b++)box(x+b*.416,y+.19,s*1.244,.16,2.46,.073,c);
        const end=x+6.055*s;
        for(const d of [-1,1]){
          box(end,y+1.04,d*.65,.13,.11,.59,black);
          for(const a of [.35,.98])box(end,y+.15,a*d,.062,2.61,.06,ivory);
        }
      }
    }
    if((k+j)%2===0)label(43+(i%3),x,y+.92,1.302,5.2,1.31);
  }
}
// Ship bow points east when yaw is zero. Contoured hull stations keep
// the painted load line and bulwark continuous around the taper.
function solShip({box,face,beam,label},i,l){
  const {metal,black,light,ivory,glass}=bayFinish;
  const hull=metal([0x13354a,0x243f47,0x743839,0x1d4760][i]);
  const stations=[[-132,13],[-120,20],[-93,21],[71,21],[99,18],[124,10],[138,.2]];
  for(let j=1;j<stations.length;j++){
    const [x,r]=stations[j-1],[u,v]=stations[j];
    const p=(a,b,y)=>[a,y,b*(y<0?.84:1)];
    for(const s of [-1,1])for(const [y,h,c] of [[-7,2.2,metal(0xa03929)],[2.2,13.3,hull],[13.3,14.1,ivory]]){
      face(p(x,s*r,y),p(u,s*v,y),p(u,s*v,h),p(x,s*r,h),c);
    }
    face(p(x,r,14),p(u,v,14),p(u,-v,14),p(x,-r,14),black);
  }
  box(-132,-5,0,.31,19,26,hull);
  for(let s=-1;s<=1;s+=2){
    box(-100,14,s*7,23,19,16,ivory);
    box(-101,33,s*11,23,5,22,glass(0x588293));
    box(-100,38,s*11,25,1.1,23,ivory);
    if(l)for(let j=1;j<=4;j++){
      box(-100,14+j*3.85,s*15,22,1.72,.13,black);
      box(-100,13.6+j*3.85,s*15,24,.38,1.42,ivory);
    }
  }
  box(-121,14,0,12,23,11,hull);box(-121,33,0,12.1,2,11.1,0xe57d39);
  beam([-100,39,0],[-100,54,0],.51,ivory);
  beam([-100,48,-6],[-100,48,6],.22,black);
  box(-100,54,0,.77,.73,.77,light);
  label(45,-20,6,21.13,38,6);
  // Share a single colour field between the distant bay silhouettes
  // and the individual containers at closer ranges.
  for(let j=0;j<14;j++){
    const x=-80+j*12.52,height=3+(j*7+i)%4;
    for(let b=-3;b<=3;b++){
      const count=height-((b+4+j+i)%3===0?1:0),z=b*5.26;
      if(!l){box(x,14,z,12.15,count*2.95,5.12,metal(solCargo[(j+b+count+i+8)%8]));continue}
      for(let h=1;h<=count;h++){
        const c=metal(solCargo[(j+b+h+i+8)%8]);
        box(x,14+(h-1)*2.95,z,12.14,2.86,5.1,c);
        if(l===2&&Math.abs(b)===3)for(const s of [-1,1])box(x+s*5.93,11.11+h*2.95,z,.13,2.91,5.26,ivory);
      }
    }
  }
  if(l)for(const s of [-1,1]){
    beam([-114,15,20*s],[72,15,20*s],.09,ivory);
    for(let j=-112;j<73;j+=6)beam([j,14,s*20],[j,15,s*20],.09,ivory);
    beam([116,14,s*5],[116,27,s*5],.29,ivory);
  }
}
// Rail-mounted gantries face the berth along +X. A separate narrow portal
// carries stacks over the bonded shortcut without blocking the road.
function solCrane({box,beam,label},i,l){
  const {metal,black,ivory,light,glass}=bayFinish;
  const c=metal(i?0x148ca4:0xf69033),wire=metal(0x353e44);
  for(const s of [-1,1]){
    for(const d of [-1,1]){
      const x=d*17,z=s*14;
      box(x,0,z,6,4.3,11,black);
      beam([x,4,z],[d*9,58,z],2.48,c,4,.77);
      beam([x,19,z],[d*9,52,-z],.78,c,4);
      beam([d*9,58,z],[4,93,z],1.64,ivory,4,.78);
      if(l)for(let j=-1;j<=1;j++)box(x,1.78,z+j*3.49,6.4,.52,2,metal(0xa4a9af));
    }
    box(29,56,s*14,142,3.19,3,c);
    box(29,62,s*14,142,1.21,1.34,c);
    for(const x of [-40,-27,49,72,99])beam([x,62,s*14],[4,92,s*14],.24,wire,5);
    if(l)for(let j=0;j<23;j++)beam([j*6-40,59,s*14],[j*6-34,62,s*14],.4,ivory,4);
    box(4,93,s*14,.97,1,.97,skin('lamp',0xff3622));
    box(-32,59,s*10,21,9,12,ivory);
    if(l)for(let j=0;j<5;j++)box(j*25-23,55.58,s*14,4,.42,1.8,light);
  }
  box(4,91,0,3,2,30,c);box(9,56,0,5,4,30,c);
  box(56,55,0,10,5,30,black);box(56,49,10,7,6,7,glass(0x5095ac));
  label(44,29,57.4,15.6,26,5.3);
  for(const d of [-1,1])for(const s of [-1,1])beam([56+s*4,55,d*6],[56+s*4,39,d*6],.14,wire);
  box(56,38,0,10,2,14,c);
  if(i){
    box(56,35.1,0,2.48,2.9,12.15,metal(0xc24f2c));
    if(l)for(const s of [-1,1])for(let j=-12;j<=12;j++)box(56+1.24*s,35.2,j*.47,.13,2.68,.18,metal(0xab4021));
  }
}
function solDock({box,beam},i,l){
  const {black,ivory,brass}=bayFinish;
  box(0,-13,0,4,13,55,ivory);
  for(const s of [-1,1]){
    box(-2,-1,s*15,2,2,4,black);
    box(2.11,-6,s*15,1.34,5.7,4,black);
    if(l){
      for(const d of [-1,1])beam([-2,.73,s*15+d],[-2,1.88,s*15+d],.41,brass);
      box(-2,1.84,s*15,1,.3,3.58,brass);
    }
  }
  if(l)for(let j=0;j<18;j++)box(-1.84,0,j*3-25.5,.65,.11,2.94,j%2?black:0xfebc2c);
}
function solGantry({box,beam,label},i,l){
  const {black,light,metal,ivory}=bayFinish,c=metal(i?0x2f7791:0xe99c39);
  for(const s of [-1,1]){
    box(0,-1,s*11,20,10,4,black);
    box(0,1,s*8.9,20,.21,.24,light);
    for(const x of [-8,8]){
      box(x,-1,s*9.62,1.65,11,1.6,c);
      if(l)for(let j=0;j<4;j++)box(x,1+j*1.35,s*9.59,1.69,.43,1.69,black);
      beam([x,6,s*9],[x,9,s*5],.28,ivory,4);
      box(x,8.67,s*3,1.82,.24,.53,light);
    }
  }
  box(0,9,0,20,1,26,c);
  for(let j=0;j<3;j++)box(0,10+j*3,0,19.84,2.94,24.4,metal(solCargo[(j+i*4)%8]));
  if(i)for(const s of [-1,1])box(0,18.96,s*9,18.4,.06,.38,light);
}
function solShed({box,beam,label},i,l){
  const {black,ivory,light,metal,glass}=bayFinish,c=metal([0x227f89,0xb55e2c,0x345776][i]);
  box(0,-1,0,78,16,46,metal(0xc3c4bf));box(0,15,0,81,.78,48,c);
  box(0,10.4,0,78.2,3,46.2,glass(0x39505d));
  for(let j=-3;j<=3;j++){
    const x=j*10.6;
    box(x,0,23.2,9,8.9,.45,black);
    box(x,1.1,23.46,8.24,7.38,.24,c);
    if(l){
      box(x,9.35,24,8.6,.27,2.95,ivory);
      box(x,9.24,24.77,6,.13,.33,light);
      for(const s of [-1,1])box(x+4.55*s,0,24,.39,2.4,.38,0xffbd25);
      if(l===2)for(let k=1;k<9;k++)box(x,1.3+k*.8,23.61,8.18,.067,.08,black);
    }
  }
  label(43+i,0,11.51,23.44,20,4.82);
}

function freightDistricts(drive,lib,plant,contact){
  const w=drive.world,{sin,cos,abs}=Math,put=lib.place;
  function solid(kind,id,x,z,a,width,depth,y=w.ground(x,z)){
    put(kind,id,x,y,z,a);
    drive.blockBox(x,z,a,width,depth);
    contact.add(x,z,a,width*.5,depth*.5,1.6,.46,y);
  }
  function mast(x,z,a=0){
    put('street',0,x,w.ground(x,z),z,a);drive.block(x,z,.28);
  }
  // Edge lights are flush and non-blocking at runway crossings.
  for(const r of w.roads){
    if(r.kind!=='runway'&&r.kind!=='taxi')continue;
    let next=12;
    for(const p of r.path){
      if(p.s<next)continue;
      next=p.s+26;
      for(const s of [-1,1]){
        const x=p.x+s*(r.width+.61)*cos(p.h),z=p.z+s*(r.width+.61)*sin(p.h);
        if(!w.locate(x,z,null,1,r.id))put('edgeLamp',r.kind==='taxi'?1:p.s<60?2:p.s>1590?3:0,x,p.y,z,0);
      }
    }
  }
  for(const [i,id] of w.strips.entries()){
    const x=w.paths[id][0].x;
    put('runway',i,x,8,-4188,tt);put('runway',i+2,x,8,-2682,0);
  }
  function plane(x,z,i,yaw=0){
    const scale=i<3?1:.46;
    solid('aircraft',i,x,z,yaw,6.2*scale,55*scale);
    drive.blockBox(x-3*sin(yaw)*scale,z-3*cos(yaw)*scale,yaw,scale*(i<3?54:43),10*scale);
  }
  for(let j=0;j<7;j++){
    const x=3184+67*j;
    solid('terminal',j,x,-3378,0,67,56);
    drive.blockBox(x-3,-3430,0,5,52);
    for(const s of [-1,1])drive.block(x+s*26,-3333,.77);
    plane(x,-3473,(j*2+1)%3);
    for(const s of [-1,1]){
      const u=x+s*19;
      plant(u,-3314,.91,j%2);mast(u+4,-3314);
      put('garden',j%2,u-4,w.ground(u-4,-3314),-3314,0);
    }
  }
  solid('control',0,3000,-3380,0,36,36);
  solid('control',0,3885,-3980,0,36,36);
  for(const [i,x] of [3100,3350,3600].entries()){
    put('hangar',i,x,7.84,-3910,-tt/2);
    for(const s of [-1,1]){
      drive.blockBox(x,-3910+s*34.5,0,101,11);
      // Business aircraft parked inside leave the central run clear.
      plane(x,-3910+s*19.5,3+i%2,s*tt/2);
    }
    solid('shed',i,x,-4110,tt,78,47);
    const stand=i===2?x-80:x+75;
    solid('terminal',7,stand,-2954,0,67,56);
    for(const s of [-1,1]){
      drive.block(stand+s*26,-2909,.77);
      plane(stand+s*26,-2869,3+(i+1)%2,s*.56);
    }
    for(let j=0;j<3;j++)plane(x+67*j-60,-3664,(j+i)%3,tt);
  }
  // Terminal forecourt, parking bays and approach palms.
  for(let j=0;j<17;j++){
    const x=3120+j*33;
    mast(x,-3265,tt);
    plant(x+5,-3265,.94,j%2);plant(x+16,-3265,.87,(j+1)%2);
    for(let k=0;k<4;k++){
      const u=x+5*k;
      drive.parked.push({x:u,z:-3254,h:tt,paint:(k+3*j)%12});
      drive.blockBox(u,-3254,0,2,4.6);
    }
    put('garden',j%2,x+10,w.ground(x,-3265),-3265,0);
  }
  for(const x of [2950,3860])for(const z of [-3180,-2990,-2870]){
    solid('shed',z===-2990?0:1,x,z,0,78,47);
  }
  for(let x=2940;x<=3930;x+=48){
    if(w.locate(x,-2742,null,12))continue;
    plant(x,-2742,1.21,0);mast(x+4,-2742);
  }

  // Four cut-in berths. Cranes straddle a service lane, the booms
  // reaching over the stacks on the seaward side of the quay.
  for(let j=0;j<4;j++){
    const z=240+480*j;
    solid('ship',j,4839,z,0,268,42,0);
    for(let k=0;k<4;k++)solid('dock',0,4669,z-82.5+55*k,0,4,55,5.6);
    for(const s of [-1,1]){
      const v=z+s*34;
      put('crane',j%2,4638,5.44,v,0);
      for(const a of [-1,1])for(const b of [-1,1])drive.blockBox(4638+a*17,v+b*14,0,6,11);
    }
  }
  // A broad-phase grid for the shipping yard keeps the obstacle course
  // clear at bends and at the boundaries of pre-existing roads.
  const plots=new Map();
  function stack(x,z,a,id,margin=4){
    const c=cos(a),s=sin(a),i=Math.floor(x/32),j=Math.floor(z/32);
    const dx=12.25*abs(c)+1.32*abs(s),dz=12.25*abs(s)+1.32*abs(c);
    for(let m=i-1;m<=i+1;m++)for(let n=j-1;n<=j+1;n++){
      const list=plots.get(m+n*512);
      if(list?.some(p=>abs(p.x-x)<p.dx+dx&&abs(p.z-z)<p.dz+dz))return;
    }
    for(const k of [-12,-6,0,6,12])if(w.locate(x+k*c,z-k*s,null,margin+1.5))return;
    const key=i+j*512;
    if(!plots.has(key))plots.set(key,[]);
    plots.get(key).push({x,z,dx,dz});
    solid('boxStack',id%6,x,z,a,24.4,2.53);
  }
  let next=27;
  for(const p of w.paths[w.slalom]){
    if(p.s<next)continue;
    next=p.s+25;
    for(const s of [-1,1]){
      const x=p.x+s*14.5*cos(p.h),z=p.z+s*14.5*sin(p.h);
      stack(x,z,tt/2-p.h,2+Math.floor(p.s/31)%4,1.6);
      if(p.s%91<32)put('edgeLamp',2,p.x+s*7*cos(p.h),p.y,p.z+s*7*sin(p.h),0);
    }
  }
  for(let j=0;j<30;j++){
    const x=3440+20*j;
    put('gantry',j%2,x,5.6,-300,0);
    for(const s of [-1,1])drive.blockBox(x,-300+11*s,0,20,4.2);
  }
  // Colour groups, cross aisles and end stops vary by loading block.
  for(const [x,z,cols,rows] of [
    [3430,-480,18,5],[3440,-225,18,4],[3440,234,15,5],[3430,621,23,5],
    [3430,946,22,4],[3440,1376,17,4],[3430,1550,18,6],
    [4190,-437,11,5],[4200,412,11,4],[4310,660,9,5],[4340,930,8,4],
    [4330,1140,9,5],[4330,1375,9,3],[4330,1560,9,5]
  ]){
    for(let j=0;j<cols;j++)for(let k=0;k<rows;k++){
      const u=x+j*25.6+Math.floor(j/5)*13,v=z+3.35*k+Math.floor(k/3)*15;
      if(u>4554)continue;
      stack(u,v,0,(j*7+k+Math.floor(x/11))%6);
    }
  }
  for(const [z,start,count] of [[-722,3370,6],[-377,3490,5],[411,3450,5],[1144,3450,1],[1678,3670,4]]){
    for(let j=0;j<count;j++)solid('shed',j%3,start+108*j,z,0,78,47);
  }
  for(const x of [3348,4121,4581])for(let z=-530;z<1741;z+=66){
    if(!w.locate(x,z,null,8)&&w.ground(x,z)>3)mast(x,z,tt/2);
  }
}
