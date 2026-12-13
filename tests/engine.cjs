const fs = require('node:fs');
const filename = fs.readFileSync('index.html','utf8').match(/game-[\da-f]+\.js/)[0];
function engine(file=filename,transform=source=>source) {
  // Run the real game logic up to the browser initialization boundary.
  const js = fs.readFileSync(file,'utf8').split('var wt=i=>document.getElementById')[0];
  const api = 'os,Ds,je,Go,Ls,Ay,_h,df,Mi,qt,vh,Fr,qo,Xo,Mh,Gm,Qf,Wm,Kf,bh,el,Is,js';
  const extra = file===filename?',tyreForces,tyreSpeed,tyreDownforce,solaraRegion,canyonCourse,bayStop,raceMaps,mapRaces,racesOpen,canyonMission,coursePace,coursePoint,advice,offRoad,frontierRegions,canyonWorld,canyonDrive,canyonScenery,vs,dustCards,dustTrial,dustService,dustActivities,starterIds,selectStarter,cy,Ps,configureMission,chooseDifficulty,migrateCareer,isTimed,legendEarned,purchaseCost,setSave:save=>he=save':'';
  return eval(transform(js)+';var he;return {'+api+extra+'}})()');
}
module.exports={engine,filename};
