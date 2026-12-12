// Stable model IDs also index the garage, saved upgrades and downloadable assets.
const priceList = [
  0,18000,60000,180000,760000,1800000, // original lineup
  2000,7500,15000,25000,32000,45000,95000,55000,110000,160000,215000,310000,
  105000,245000,405000,225000,350000,500000,550000,690000,850000,1100000,
  1500000,2750000,5200000,8000000,9000000,15000000,620000,12000000
];
if(priceList.length!==je.length)throw Error('Missing car price');
je.forEach((car,index)=>{
  car.price=priceList[index];
  car.elite=car.price>=9000000;
});
function legendEarned(id) {
  const {street,circuit}=he.victories;
  return id===34?street.length>=4:id===35&&street.length>=Ln.length&&circuit.length>=sn.length;
}
function purchaseCost(id){
  return he.levels[id]||legendEarned(id)?0:je[id].price;
}
function legendInfo(id){
  if(legendEarned(id))return 'Free claim earned';
  return id===34?'Buy now or win 4 different street races':'Buy now or win all 4 circuits and 9 street races';
}

// New entries are appended after every archived car to keep paint and upgrades stable.
for(const {base,scale,...spec} of newStarters){
  const [wide,roof,size]=scale;
  const z=je[base].z.map((value,index)=>index===0?value*wide:
    index===4?(.83+(value-.83)*roof)*size:value*size);
  je.push({...spec,z});
}
function selectStarter(save){
  if(!starterIds.includes(save.id)){
    save.parkedCar=save.id;
    save.id=0;
  }
  save.levels[0]??=[0,0,0,0];
}
