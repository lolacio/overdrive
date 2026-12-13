// Stable model IDs also index the garage, saved upgrades and downloadable assets.
const priceList = [
  0,18000,80000,440000,980000,2800000, // original lineup
  2000,7500,15000,25000,32000,45000,120000,55000,220000,290000,360000,690000,
  130000,520000,840000,400000,760000,920000,1100000,1450000,1700000,2000000,
  2400000,3600000,5200000,8000000,9000000,15000000,1250000,12000000
];
if(priceList.length!==je.length)throw Error('Missing car price');
je.forEach((car,index)=>{
  car.price=priceList[index];
  car.elite=car.price>=9000000;
});
// Winning every career mission earns the Helix P1. Everything else is bought.
function legendEarned(id) {
  if(je[id].preview)return false;
  return id===35&&(he.legacyHelix||os.every(event=>he.career?.[event.id]?.win));
}
function purchaseCost(id){
  if(je[id].preview)return null;
  return he.levels[id]||legendEarned(id)?0:je[id].price;
}
function legendInfo(id){
  if(legendEarned(id))return 'Free claim earned';
  return id===35?'Buy now or win all '+os.length+' career missions':'A street legend';
}

// New entries are appended after every archived car to keep paint and upgrades stable.
const addStarter=({base,scale,lift=0,tyre=1,size,late,...spec})=>{
  // Trucks are modelled from scratch and list their own measurements.
  if(size){je.push({...spec,z:size});return}
  const [wide,roof,long]=scale;
  const z=je[base].z.map((value,index)=>index===0?value*wide:
    index===4?(.83+(value-.83)*roof)*long:value*long);
  // Rally cars sit higher on taller tires.
  z[3]+=lift;z[4]+=lift;z[9]*=tyre;
  je.push({...spec,z});
};
newStarters.filter(car=>!car.late).forEach(addStarter);
// Solara rebuilt six original cars and added nine. The six are for sale with
// their new bodies. The nine stay test drives until the owner prices them, and
// never enter the purchase list, AI pool or save selection.
const previewIds=solaraCollection.filter(({id,size,...spec})=>{
  if(id===je.length)je.push({...spec,z:size});
  const car=je[id];
  if(!car||car.name!==spec.name||car.z.some((x,j)=>x!==size[j]))throw Error('Collection mismatch '+id);
  Object.assign(car,spec,{bay:true});
  if(id>=36)Object.assign(car,{preview:true,price:null,elite:false});
  return id>=36;
}).map(car=>car.id);
newStarters.filter(car=>car.late).forEach(addStarter);
const garageSection=id=>je[id].preview?2:Number(offRoad(id));
const offRoad=id=>!!je[id].terrain;
const garageSet=id=>je[id].preview?previewIds:Ps.filter(item=>offRoad(item)===offRoad(id));
// The position counts inside the open section, as the arrows do.
const garagePlace=id=>(garageSet(id).indexOf(id)+1)+' / '+garageSet(id).length;
// Street, circuit and highway grids stay on road cars.
const roadCars=()=>Ps.filter(id=>!offRoad(id));
function garageSections(id){
  return '<div class="garageTabs">'+['Road','Off-Road','Solara'].map((label,i)=>
    ke('section'+i,label,'','aria-pressed="'+(garageSection(id)===i)+'"')).join('')+'</div>';
}
function terrainBars(car){
  return '<div class="terrain">'+[['Dirt','dirt'],['Sand','sand'],['Climbs','climb']].map(([label,key])=>
    `<div><div class="stat"><div class="small">${label}</div><strong>${car.terrain[key].toFixed(1)}</strong></div><div class="bar"><div style="width:${car.terrain[key]*10}%"></div></div></div>`).join('')+'</div>';
}
function selectStarter(save){
  if(!starterIds.includes(save.id)){
    save.parkedCar=save.id;
    save.id=0;
  }
  save.levels[0]??=[0,0,0,0];
}
