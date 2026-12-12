// Circuit coordinates never change during a race. Retain the precise vector path,
// including both strokes, and redraw only the markers from live race positions.
const circuitMaps=new WeakMap();
function rg(canvas,zone,state=null) {
  const ctx=canvas.getContext('2d'), width=canvas.width, height=canvas.height;
  const track=state?me.path:Ls(zone,false);
  let map=circuitMaps.get(track);
  if(!map||map.width!==width||map.height!==height){
    const x=track.table.map(point=>point.x), z=track.table.map(point=>point.z);
    const minX=Math.min(...x),maxX=Math.max(...x),minZ=Math.min(...z),maxZ=Math.max(...z);
    const cx=(minX+maxX)/2,cz=(minZ+maxZ)/2;
    const scale=Math.min(width/(maxX-minX),height/(maxZ-minZ))*.864;
    const project=point=>[width*.5+(point.x-cx)*scale,height*.5+(point.z-cz)*scale];
    const path=new Path2D();
    for(let index=0;index<track.table.length;index+=4)path.lineTo(...project(track.table[index]));
    path.closePath();
    map={width,height,path,project};
    circuitMaps.set(track,map);
  }
  ctx.clearRect(0,0,width,height);
  ctx.lineJoin='round';
  ctx.strokeStyle='#080a10bc';
  ctx.lineWidth=width*.055;
  ctx.stroke(map.path);
  ctx.strokeStyle=state?'#f3f5fbdf':'#d2ff29';
  ctx.lineWidth=width*.027;
  ctx.stroke(map.path);
  if(!state)return;
  function dot(distance,size,color){
    ctx.beginPath();
    ctx.arc(...map.project(track.at(distance)),width*size,0,tt*2);
    ctx.fillStyle=color;
    ctx.fill();
    ctx.strokeStyle='#111';
    ctx.lineWidth=width*.007;
    ctx.stroke();
  }
  for(const rival of me.opponents)if(!rival.out)dot(rival.s,rival.traffic?.011:.019,rival.traffic?'#aaa':'#eee');
  dot(0,.02,'#10141b');
  dot(state.s,.037,'#d2ff29');
}
