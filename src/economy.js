// Stable model IDs also index the garage, saved upgrades and downloadable assets.
const priceList = [
  0,18000,80000,440000,760000,1800000, // original lineup
  2000,7500,15000,25000,32000,45000,120000,55000,220000,290000,360000,690000,
  130000,520000,405000,400000,350000,500000,550000,690000,null,1100000,
  null,null,5200000,8000000,null,null,620000,null
];
if(priceList.length!==je.length)throw Error('Missing car price');
je.forEach((car,index)=>{
  car.price=priceList[index];
  car.elite=car.price>=9000000;
});
function legendEarned(id) {
  if(je[id].preview)return false;
  const {street,circuit}=he.victories;
  return id===34?street.length>=4:id===35&&street.length>=Ln.length&&circuit.length>=sn.length;
}
function purchaseCost(id){
  if(je[id].preview)return null;
  return he.levels[id]||legendEarned(id)?0:je[id].price;
}
function legendInfo(id){
  if(legendEarned(id))return 'Free claim earned';
  return id===34?'Buy now or win 4 different street races':'Buy now or win all 4 circuits and 9 street races';
}

// New entries are appended after every archived car to keep paint and upgrades stable.
for(const {base,scale,lift=0,tyre=1,size,...spec} of newStarters){
  // Trucks are modelled from scratch and list their own measurements.
  if(size){je.push({...spec,z:size});continue}
  const [wide,roof,long]=scale;
  const z=je[base].z.map((value,index)=>index===0?value*wide:
    index===4?(.83+(value-.83)*roof)*long:value*long);
  // Rally cars sit higher on taller tires.
  z[3]+=lift;z[4]+=lift;z[9]*=tyre;
  je.push({...spec,z});
}
// Preview-only entries never enter the purchase list, AI pool or save selection.
const previewIds=solaraCollection.map(({id,size,...spec})=>{
  if(id===je.length)je.push({...spec,z:size});
  const car=je[id];
  if(!car||car.name!==spec.name||car.z.some((x,j)=>x!==size[j]))throw Error('Collection mismatch '+id);
  Object.assign(car,spec,{preview:true,price:null,elite:false});
  return id;
});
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
