// Red Canyon's road network. Missions, scenery and the driving model share it.
// It loads before the career, which measures its routes without the terrain.
const canyonRoutes=[
  // Clockwise highway, its two ends meet at the trading post.
  [[-398,1060],[-535,951],[-679,754],[-828,522],[-855,340],[-914,186],[-1158,85],[-1250,-144],[-1211,-338],[-985,-420],[-876,-513],[-948,-601],[-1168,-611],[-1234,-741],[-1040,-984],[-754,-1125],[-473,-1150],[-208,-994],[42,-977],[286,-1070],[476,-1232],[749,-1215],[913,-1025],[901,-845],[1060,-550],[1288,-345],[1232,-92],[1041,79],[1104,294],[1240,559],[1195,916],[995,1120],[681,1173],[458,1030],[210,1025],[-113,1156]],
  [[-828,522],[-685,418],[-554,243],[-302,280],[-100,184],[79,197],[268,87],[552,165],[778,5],[1041,79]],
  [[-398,1060],[-135,845],[121,764],[260,542],[576,489],[735,665],[945,730],[1195,916]],
  [[-985,-420],[-788,-351],[-632,-532],[-410,-455],[-260,-515],[-141,-716],[42,-977]],
  [[-302,280],[-228,10],[-342,-198],[-260,-515],[47,-414],[321,-530],[423,-775],[286,-1070]],
  [[268,87],[461,-146],[633,-264],[557,-504],[779,-638],[1060,-550]],
  [[210,1025],[121,764],[-70,595],[-100,184],[122,-68],[47,-414]],
  [[778,5],[753,288],[576,489],[427,340],[268,87]]
];
const dustGrid=[
  [-535,952,190,952],[-371,1038,166,1038],[-169,866,166,866],[-200,1114,10,1114],
  [-308,982,-308,1104],[-220,905,-220,1139],[-132,844,-132,1156],
  [-44,813,-44,1140],[44,798,44,1100],[132,866,132,1054]
];
// Smooth centreline through the control points. marks[i] is the sample at
// control point i, so missions can follow part of a road.
function canyonSpline(control,loop){
  const n=control.length,points=[],marks=[];
  const at=i=>control[loop?(i+n)%n:pe(i,0,n-1)];
  const cubic=(a,b,c,d,t)=>b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)));
  for(let i=0;i<n-(loop?0:1);i++){
    marks.push(points.length);
    const [a,b,c,d]=[at(i-1),at(i),at(i+1),at(i+2)];
    const count=Math.ceil(Math.hypot(b[0]-c[0],b[1]-c[1])/6);
    for(let j=0;j<count;j++)
      points.push({x:cubic(a[0],b[0],c[0],d[0],j/count),z:cubic(a[1],b[1],c[1],d[1],j/count)});
  }
  const last=at(loop?0:n-1);
  marks.push(points.length);
  points.push({x:last[0],z:last[1]});
  return {points,marks};
}
const canyonSplines=canyonRoutes.map((control,id)=>canyonSpline(control,id===0));
// Road splines for an Open World region. Street ids follow the region's roads.
const regionRoads=new Map();
function roadSplines(region){
  if(!region)return {splines:canyonSplines,paved:id=>id===0};
  if(!regionRoads.has(region)){
    const {routes,paved}=frontierLayout(region);
    regionRoads.set(region,{splines:routes.map((control,id)=>canyonSpline(control,id===0)),paved});
  }
  return regionRoads.get(region);
}
// A course is "road:from-to" legs, joined where the roads meet, or a list of
// coordinates across open ground. '>' goes the long way round the highway.
// {street:[...]} is a closed lap on sealed town streets. {blocks:[...]} lists
// only its street corners and rounds them. Start halfway along a straight.
function canyonCourse(spec,laps=1,spacing=230,region=null,layout=null){
  const {splines,paved}=layout||roadSplines(region);
  const free=Array.isArray(spec),roads=new Set(),sealed=[];
  const open=spec.line;
  let town=spec.street||(open||spec.blocks)?.flatMap((p,i,all)=>{
    if(open&&(!i||i===all.length-1))return [p];
    const a=all.at(i-1),b=all[(i+1)%all.length];
    if((p[0]-a[0])*(b[1]-p[1])===(p[1]-a[1])*(b[0]-p[0]))return [p];
    // A true arc. A straight cut would meet the lamp post on the corner.
    const unit=q=>{const d=Math.hypot(q[0]-p[0],q[1]-p[1]);return [(q[0]-p[0])/d,(q[1]-p[1])/d]},u=unit(a),v=unit(b);
    return [0,30,60,90].map(angle=>{
      const i=16-16*Math.sin(angle*tt/180),j=16-16*Math.cos(angle*tt/180);
      return [p[0]+u[0]*i+v[0]*j,p[1]+u[1]*i+v[1]*j];
    });
  });
  // Even steps along the straights keep the curve from swinging wide at a corner.
  if(open||spec.blocks)town=town.flatMap((p,i,all)=>{
    if(open&&i===all.length-1)return [p];
    const q=all[(i+1)%all.length],n=Math.max(1,Math.round(Math.hypot(q[0]-p[0],q[1]-p[1])/22));
    return Array.from({length:n},(_,k)=>[p[0]+(q[0]-p[0])*k/n,p[1]+(q[1]-p[1])*k/n]);
  });
  let path=[],stops;
  // An open-ground loop repeats its points and ends where it began.
  if(free)({points:path,marks:stops}=canyonSpline(laps>1?[...Array.from({length:laps},()=>spec).flat(),spec[0]]:spec,false));
  else if(town)path=canyonSpline(town,!open).points.map(p=>({...p,sealed:true}));
  else for(const leg of spec.split(' ')){
    const [,id,from,way,to]=leg.match(/^(\d+):(\d+)([->])(\d+)$/).map((v,i)=>i===3?v:+v);
    const {points,marks}=splines[id];
    let part;
    if(way==='>')part=from<to?[...points.slice(0,marks[from]+1).reverse(),...points.slice(marks[to],-1).reverse()]:
      [...points.slice(marks[from],-1),...points.slice(0,marks[to]+1)];
    else part=from<to?points.slice(marks[from],marks[to]+1):points.slice(marks[to],marks[from]+1).reverse();
    if(layout&&path.length&&Math.hypot(path.at(-1).x-part[0].x,path.at(-1).z-part[0].z)>1)throw Error("Broken junction "+leg+" in "+spec);
    roads.add(id);
    path.push(...(path.length?part.slice(1):part).map(p=>({x:p.x,z:p.z,sealed:paved(id),road:id})));
  }
  if(laps>1&&!free){const lap=path.slice(1);for(let i=1;i<laps;i++)path.push(...lap.map(p=>({...p})))}
  // Round the corner where two roads join, inside the width of the trail.
  for(let pass=0;pass<3;pass++)path=path.map((p,i)=>{
    const a=path[i-1],b=path[i+1];
    return a&&b?{...p,x:(a.x+2*p.x+b.x)/4,z:(a.z+2*p.z+b.z)/4}:p;
  });
  let length=0;
  path.forEach((p,i)=>{
    const a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)];
    if(i){const d=Math.hypot(p.x-a.x,p.z-a.z);length+=d;if(p.sealed)sealed.push(d)}
    p.s=length;p.h=Math.atan2(b.x-a.x,a.z-b.z);
  });
  // Signed curvature over 20 m, for rivals and for the target times.
  const turn=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
  path.forEach((p,i)=>{
    const a=path[Math.max(0,i-2)],b=path[Math.min(path.length-1,i+2)];
    p.bend=turn(a.h,b.h)/Math.max(4,b.s-a.s);
  });
  const count=Math.max(3,Math.round(length/laps/spacing))*laps;
  const gates=free?stops.map(i=>coursePoint(path,path[i].s)):Array.from({length:count+1},(_,i)=>coursePoint(path,length*i/count));
  return {path,gates,length,laps,roads:[...roads],free,sealed:sealed.reduce((a,b)=>a+b,0)/length};
}
function coursePoint(path,s,lane=0){
  let lo=0,hi=path.length-1;
  while(lo<hi-1){const mid=(lo+hi)>>1;if(path[mid].s>s)hi=mid;else lo=mid}
  const p=path[lo],q=path[hi],t=pe((s-p.s)/Math.max(.01,q.s-p.s));
  const h=p.h+Math.atan2(Math.sin(q.h-p.h),Math.cos(q.h-p.h))*t;
  return {x:p.x+(q.x-p.x)*t+Math.cos(h)*lane,z:p.z+(q.z-p.z)*t+Math.sin(h)*lane,h,s,index:lo};
}
