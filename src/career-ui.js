function qm(save,event,{btn,nf,km,time}) {
  const scores=save.career, chapter=event.chapter, record=scores[event.id], car=bh(event,save);
  const wins=Xo(scores,chapter), page=Math.floor(event.slot/5), unlocked=qo(scores,event);
  const chapterOpen=Mh(scores,chapter), final=Ds[chapter].at(-1);
  const stages=['Qualifying','Contenders','Finals'];
  const status=!chapterOpen?'Beat '+Nr[chapter-1][1]+' to enter':
    !unlocked?'Win '+(requirement(event)-wins)+' more to enter':
    scores[final.id]?.win?'Chapter complete':wins>=11?'Boss duel open':(11-wins)+' wins to '+event.boss;
  const sweep=jf(scores,chapter)?'Sweep earned':'Win all 15 for '+(save.levels[event.sweep]?nf(Jf(event.sweep))+' CR':je[event.sweep].name);
  const [pick,why]=advice(event);
  const surface=event.course?.free?'Open ground':event.course?.sealed>.98?'Asphalt':event.course?.sealed<.02?'Gravel':'Asphalt '+Math.round(100*(event.course?.sealed||0))+'% · Gravel';
  const course=event.canyon?(event.region?.name||'Red Canyon')+' · '+surface+(event.laps>1?' · '+event.laps+' laps':'')+(event.night?' · Night':''):event.street?No(event.street.origin).name+' · '+(event.street.gates.length-1)+' gates':
    event.meters?sn[event.zone].name+' · Highway':sn[event.zone].circuit+(event.reverse?' · Reverse':'')+' · '+event.laps+' lap'+(event.laps>1?'s':'');
  const chapters=Nr.map(([name],index)=>{
    const won=Ds[index].filter(item=>scores[item.id]?.win).length;
    return btn('chapter'+index,`<div class="small">Ch. ${Xm(index+1)} &nbsp; ${Mh(scores,index)?won+' / 15':'Locked'}</div><div class="heading">${name}</div>`,index===chapter?'active':'');
  }).join('');
  const choices=difficulties.map((name,index)=>btn('difficulty'+index,
    name+' <span>'+rewardPercent[index]+'%</span>','tier',
    'aria-pressed="'+(event.level===index)+'" aria-label="'+name+', '+rewardPercent[index]+'% reward"')).join('');
  const rounds=Ds[chapter].slice(page*5,page*5+5).map(item=>{
    const result=scores[item.id];
    const label=result?.perfect?'Perfect':result?.clean?'Clean':result?.win?'Won':qo(scores,item)?nf(item.reward)+' CR':'Locked';
    return btn('entry'+item.id,`<span class="roundno">${result?.win?'✓':Xm(item.slot+1)}</span>
      <div class="info"><div class="small">${item.canyon&&item.format==='sprint'?(item.road?'Highway sprint':'Rally sprint'):yh[item.format]}</div><div class="heading">${item.name}</div></div>
      <span class="small">${label}</span>`,'card '+(event===item?'selected ':'')+(item.finale?'boss':''));
  }).join('');
  return `<div class="season" style="--tint:${event.tint}">
    <div class="chapters">${chapters}</div>
    <div class="split mission"><span>${status}</span><span class="small">${sweep} · ${os.filter(item=>scores[item.id]?.win).length} / ${os.length} wins</span></div>
    <div class="schedule"><div class="stages">
      <div class="stage-tabs">${stages.map((stage,index)=>btn('stage'+index,stage+' <span>'+Ds[chapter].slice(index*5,index*5+5).filter(item=>scores[item.id]?.win).length+'/5</span>',index===page?'current':'')).join('')}</div>
      <div class="rounds">${rounds}</div></div>
      <section class="brief">
        <div class="course">${Ey(event)}</div>
        <div class="split"><span class="small">${course}</span><b>${km(event.length)}</b></div>
        <div class="heading">${event.name}</div><p>${event.traffic?['','Light','Moderate','Heavy'][event.traffic]+' traffic · ':''}${el(event,car)}</p>
        <div class="tiers" role="group" aria-label="Mission difficulty">${choices}</div>
        <div class="sub pick">${event.loan!=null?'Why this car':'Recommended · <b>'+je[pick].name+'</b>'} · ${why}</div>
        <div class="split detail"><span>${event.loan!=null?'Loan car':'Equipped'} · ${car.name}</span>
          <strong>${record?.win?'Replay 75% · ':''}${nf(Qf(event,scores))} CR</strong></div>
        <div class="sub">${record?.best?'Best '+time(record.best)+' · ':''}${record?.clean?'Clean ✓':'Clean +20%'} · ${record?.perfect?'Perfect ✓':'Perfect +10% on Hard or Extreme'}</div>
        ${btn('careerStart',unlocked?(record?.win?'Race again':'Start event')+' <span>→</span>':status,'action',unlocked?'':'disabled')}
      </section>
    </div></div>`;
}
function al(event=Ns) {
  Ns=event;
  const heading=event.chapter>3?'Frontier / Career':Fs[59]?.win?'West Coast champion':'West Coast / Career';
  ci(heading,qm(he,event,{btn:ke,nf:qi,km:Dn,time:Xi}),'career');
  // Bring the open chapter into view. The row scrolls sideways.
  const row=ll.querySelector('.chapters'),tile=row?.querySelector('.active');
  if(tile)row.scrollLeft=tile.offsetLeft-row.offsetLeft-(row.clientWidth-tile.clientWidth)/2;
}
function Uy(){
  const state=me.state, {won,reason}=me.result();
  const {first,prize,bonus,perfect,gift,credit,total}=Gm(Je,Fs,state,won,he.levels);
  he.total+=state.distance;
  he.money+=total;
  Hi();
  const champion=Je.finale&&first&&(Je.chapter===3||Je===os.at(-1));
  const next=Fr(Fs);
  const message=!won?el(Je,me.car):champion?(Je.chapter===3?'All four West Coast bosses defeated · '+Nr[4][0]+' unlocked':Je.title+' is yours'):
    first&&Je.finale?Nr[Je.chapter+1][0]+' unlocked':jf(Fs,Je.chapter)&&os.every(item=>Fs[item.id]?.win)?'Career complete':
    'Next · '+next.name;
  const title=!won?reason:champion?(Je.chapter===3?'West Coast champion':Je.title+' champion'):perfect?'Perfect win':bonus?'Clean victory':'Victory';
  const summary=Je.meters?At('Distance',Dn(state.distance))+At('Close passes',state.bonus/120):
    Je.canyon&&Je.goalPoints?At(Je.format==='drift'?'Drift points':'Metres in the air',state.points+' / '+Je.goalPoints):
    Je.format==='drift'?At('Drift points',state.skills.total+' / '+Je.goalPoints):
    isTimed(Je)?At('Gates cleared',(state.gate-1)+' / '+((Je.course||Je.street).gates.length-1)):
    At('Position','P'+state.place+' / '+(Je.rivals+1));
  ci(title,'<p>'+Je.name+' · '+me.car.name+' · '+difficulties[Je.level]+' · '+rewardPercent[Je.level]+'%</p>'+summary+
    At('Time',Xi(state.clock))+At('Impacts / Resets',state.count+' / '+(state.reset||0))+
    (Je.canyon&&state.skills.total?At('Slides and near misses',ls(state.skills.total)):'')+
    At(first?'Win reward':won?'Replay · 75%':'Credits earned',ls(prize))+
    (bonus?At('Clean bonus',ls(bonus)):'')+(perfect?At('Perfect bonus',ls(perfect)):'')+
    (gift?At('Won all 15 · New car',gift):credit?At('Won all 15 · Car owned',ls(credit)):'')+
    At('Balance',ls(he.money))+'<p class="good">'+message+'</p>'+
    (won?ke('continueCareer',Ko('Continue'),'action')+ke('retry','Race again','secondary'):
    ke('retry',Ko('Retry'),'action')+ke('exit','Chapter events','secondary')),'results');
  Us(won?870:290,.28);
}
