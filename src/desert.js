// Races across Red Canyon outside the career. They run on canyonMission and
// keep their own bests and difficulty. Append new races so bests keep their place.
const desertRaces=[
  canyon('Dune Dash','terrain',[[640,1250],[790,1190],[900,1060],[820,930],[700,860],[790,740],[960,810],[1090,720],[1040,565],[900,590],[780,440],[880,370]],null,{pay:4000,kind:'Dune race'}),
  canyon('Dune Sea Laps','terrain',[[1000,650],[1120,740],[1120,880],[1040,990],[890,990],[780,890],[810,760]],null,{pay:4500,kind:'Dune race',laps:2}),
  canyon('Boulder Run','terrain',[[-700,-1060],[-840,-960],[-960,-860],[-900,-730],[-760,-660],[-800,-540],[-700,-440],[-820,-300],[-700,-190],[-860,-110],[-820,20],[-660,60]],null,{pay:5000,kind:'Rock race'}),
  canyon('Washboard','sprint','1:9-1',null,{pay:4000,kind:'Gravel race'}),
  canyon('Dry River Loop','circuit','2:2-4 7:2-4 1:6-4 6:3-1',null,{pay:5000,kind:'Gravel race',laps:2}),
  canyon('Rim Highway','sprint','0:20-35',null,{pay:6000,kind:'Highway race'}),
  canyon('Midnight Descent','sprint','3:6-0 0:9-4',null,{pay:5500,kind:'Night race',night:true}),
  canyon('Switchback Slide','drift','4:7-0',null,{pay:5000,kind:'Drift event',goal:900})
];
desertRaces.forEach((event,index)=>{
  const rivals=isTimed(event)?0:3;
  Object.assign(event,{id:100+index,index,chapter:4,slot:index,title:'Red Canyon',boss:'',driver:46,tint:'#ffb04f',finale:false,rivals,
    desert:true,baseReward:event.pay,traffic:trafficLevel(event,rivals)});
  configureMission(event,1);
});
const desertShare=[0,1,.4,.2,0];
function desertBook(){
  const book=he.desert??={};
  if(!difficulties[book.level])book.level=1;
  book.best??={};
  return book;
}
const desertNear=s=>desertRaces.findIndex(({course:{gates:[g]}})=>(g.x-s.x)**2+(g.z-s.z)**2<22**2);
const desertBest=(event,best)=>event.goalPoints?qi(best)+' points':Xi(best);
function desertMenu(){
  const book=desertBook();
  if(me){Ei=true;tr(null);rr()}
  desertRaces.forEach(event=>configureMission(event,book.level));
  const tiers=difficulties.map((name,i)=>ke('tier'+i,name+' <span>'+rewardPercent[i]+'%</span>','tier','aria-pressed="'+(book.level===i)+'"')).join('');
  ci('Red Canyon races','<p>Open to everyone. No career progress needed. Second place pays 40% and third 20%.</p><div class="tiers" style="--tint:#ffb04f">'+tiers+'</div><div class="rally">'+
    desertRaces.map((event,i)=>ke('rally'+i,'<div class="info"><div class="small">'+event.kind+(event.laps>1?' · '+event.laps+' laps':'')+'</div><div class="heading">'+event.name+'</div><div class="sub">'+
      Dn(event.length)+' · '+(event.rivals?event.rivals+' rivals':event.goalPoints+' points')+(book.best[i]?' · Best '+desertBest(event,book.best[i]):'')+
      '</div></div><b class="good">'+qi(event.reward)+' CR</b>','card')).join('')+'</div>','events desert');
}
function desertRun(race){
  if(!me)canyonLaunch={kt,ht,jn};
  Object.assign(canyonLaunch,{race,at:null});
  if(race)configureMission(race,desertBook().level);
  kt=true;ht=false;jn=-1;fd();
}
// Free roam continues from the place where the race ended.
function desertLeave(){
  const {x,z,h}=me.state;
  canyonLaunch.race=null;canyonLaunch.at={x,z,h};fd();
}
function expedition(car){
  const {race,at}=canyonLaunch;
  if(race)return canyonMission(race,car);
  const drive=canyonDrive(car,canyonStart,canyonKit,frontierChoice);
  if(drive.world.solara)drive.night=solaraNight;
  if(at)drive.warp(at);
  return drive;
}
function desertAction(action){
  if(me?.mission&&!me.mission.desert)return false;
  if(/^rally\d$/.test(action)){desertRun(desertRaces[+action.slice(5)]);return true}
  if(/^tier[0-3]$/.test(action)){
    const box=ll.querySelector('.dialog'),scroll=box.scrollTop;
    desertBook().level=+action.at(-1);Hi();desertMenu();
    ll.querySelector('.dialog').scrollTop=scroll;return true;
  }
  if($t==='events desert'&&action==='close'){if(me)ol();else canyonMenu();return true}
  if(me?.mission){
    if(action==='roam'||action==='close'&&$t==='results'){desertLeave();return true}
    return false;
  }
  if(action==='desert'||action==='street'&&me?.canyon&&!me.world.region&&!$t){
    const near=me?desertNear(me.state):-1;
    if(action==='street'&&near<0)return false;
    if(near<0||$t)desertMenu();else desertRun(desertRaces[near]);
    return true;
  }
  return false;
}
function desertPause(){
  const event=me.mission;
  ci(event.name,'<p>'+el(event,me.car)+'</p>'+ke('resume','Resume','action')+ke('map','Map','secondary')+ke('reset','Reset car','secondary')+
    ke('retry','Restart race','secondary')+ke('roam','Leave race & free roam','secondary')+ke('options','Settings','secondary')+ke('exit','Back to menu','secondary'),'pause');
}
function desertResult(){
  const s=me.state,event=me.mission,{won,reason}=me.result(),book=desertBook(),place=event.rivals?s.place:won?1:4;
  const prize=Math.round(event.reward*(desertShare[place]||0)),score=event.goalPoints?s.points:s.clock,old=book.best[event.index];
  const record=won&&(!old||(event.goalPoints?score>old:score<old));
  if(record)book.best[event.index]=score;
  he.total+=s.distance;he.money+=prize;Hi();
  ci(won?record&&old?'New best':'Victory':reason,'<p>'+event.name+' · '+me.car.name+' · '+difficulties[event.level]+'</p>'+
    (event.goalPoints?At('Drift points',s.points+' / '+event.goalPoints):At('Position','P'+s.place+' / '+(event.rivals+1)))+
    At('Time',Xi(s.clock))+(book.best[event.index]?At('Best',desertBest(event,book.best[event.index])):'')+
    (s.skills.total?At('Slides and near misses',ls(s.skills.total)):'')+
    At('Credits earned',ls(prize))+At('Balance',ls(he.money))+
    ke('roam',Ko('Keep exploring'),'action')+ke('retry','Race again','secondary')+ke('exit','Back to menu','secondary'),'results');
  Us(won?870:290,.28);
}
// A named arch stands over every start line during free roam.
function desertArches(scene,w){
  const post=new Ct(.34,5.6,.34),band=new Ct(.4,.42,.4),board=new Ct(13.4,1.7,.3);
  const teal=un(0x2cd6c8,1.5),dark=new Kt({color:0x151628});
  for(const event of desertRaces){
    const [g]=event.course.gates,arch=new vs();
    for(const side of [-1,1]){
      Xt(arch,post,teal,side*6.7,2.8,0);
      for(let i=0;i<4;i++)Xt(arch,band,dark,side*6.7,.6+i*.9,0);
    }
    const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=128;
    const ctx=canvas.getContext('2d');
    ctx.fillStyle='#10222c';ctx.fillRect(0,0,1024,128);
    ctx.fillStyle='#2cd6c8';ctx.fillRect(0,0,1024,9);ctx.fillRect(0,119,1024,9);
    for(const x of [0,960])for(let i=0;i<8;i++){ctx.fillStyle=(i+(i>>2))%2?'#fff':'#10222c';ctx.fillRect(x+(i%4)*16,32+(i>>2)*32,16,32)}
    ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='italic 800 84px C, sans-serif';
    ctx.fillText(event.name.toUpperCase(),512,68,860);
    const map=new _s(canvas);map.colorSpace=en;map.anisotropy=4;
    Xt(arch,board,new Kt({map}),0,5.5,0);
    arch.position.set(g.x,w.sample(g.x,g.z)-.2,g.z);arch.rotation.y=-g.h;
    scene.add(arch);
  }
}
