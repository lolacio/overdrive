// Arcade tuning, keyed by model so new releases cannot shift the existing tunes.
// Front weight %, spring rate %, low-speed torque %, high-speed grip gain %,
// breakaway %, braking %, tyre grip %. All percentages except balance and
// downforce are relative to the original car and its installed upgrades.
const chassisTunes={
  'Kora S1':       [60, 94, 102,  1,  83, 102, 101],
  'Mori XR':       [61,106, 104,  2,  86, 104, 102],
  'Vanta GT':      [51, 96, 102,  4,  95, 101, 101],
  'Rook V8':       [56, 91, 118,  2, 125,  98,  97],
  'Arden RS':      [46,133,  94, 16, 103, 112, 104],
  'Ion X':         [44,125, 103, 17,  96, 110, 102],
  'Pico 12':       [62, 88, 105,  0,  80, 100, 102],
  'Hale LX':       [61, 80, 101,  1,  81,  98, 100],
  'Otto 80':       [53, 87, 106,  0, 105,  96, 100],
  'Norr 240':      [54, 78, 107,  1, 109,  97,  99],
  'Lumo A2':       [63,114,  98,  3,  91, 104, 103],
  'Brix R':        [57,102, 107,  3,  97, 104, 102],
  'Sable ST':      [55, 96, 105,  4,  90, 103, 100],
  'Aki ZR':        [50,112,  97,  3, 102, 105, 103],
  'Kite 86':       [51,104, 108,  2, 147, 102,  98],
  'Sora TT':       [49,113,  91,  6, 118, 104, 102],
  'Raiden 4':      [58,108, 105,  7, 101, 106, 102],
  'Kumo R':        [54,115,  96,  9,  93, 108, 101],
  'Duke 69':       [57, 76, 121,  0, 134,  91,  96],
  'Marauder':      [56, 88, 117,  3, 120,  99,  98],
  'Bison Z':       [54,106, 115,  6, 121, 103,  99],
  'Kern M3':       [50,114, 105,  6, 110, 106, 103],
  'Aero 6':        [56, 95, 110,  6,  87, 102, 100],
  'Lenz SL':       [51, 99, 109,  7, 103, 105, 101],
  'Falk 9':        [39,119, 101, 11, 113, 109, 102],
  'Voss GTR':      [53,120, 104, 12,  97, 110, 102],
  'Orsa V':        [43,123,  97, 12, 110, 109, 104],
  'Talon S':       [46,129,  93, 14, 108, 112, 106],
  'Dardo 12':      [43,121, 104, 13,  99, 110, 102],
  'Fiero LM':      [44,137,  95, 22, 105, 114, 105],
  'Veloce':        [52,115, 109, 12, 118, 106, 100],
  'Prism E':       [49,118, 124, 13,  93, 111, 100],
  'Aster V16':     [45,117, 111, 14, 101, 109,  99],
  'Nova XR':       [43,128, 103, 23, 106, 113, 102],
  'Ghost 73':      [48,123, 110, 11, 123, 108, 103],
  'Helix P1':      [45,143,  98, 27, 104, 116, 106],
  'Nami 16':       [52, 93, 112,  0, 153,  99,  97],
  'Flint 68':      [58, 74, 120,  0, 130,  92,  96],
  'Vale ES':       [60, 90, 103,  1,  84, 103, 101],
  'Kiri 4':        [59, 87, 108,  1,  85, 102, 102],
  'Rei RS':        [49,125,  95,  6, 100, 110, 105],
  'Elden 20':      [51,103, 102,  2, 106, 102, 102],
  'Ridge 6':       [54, 89, 112,  3, 106, 105,  99],
  'Torvik T5':     [58, 84,  96,  3,  87, 101, 100],
  'Senka GT':      [52, 97, 105,  5, 101, 104, 100],
  'Pika R2':       [58, 88, 111,  3, 102, 104, 102],
  'Norr 240 Rally':[54, 80, 109,  2,  94, 102, 100],
  'Vela S':        [47, 85, 109,  3, 142, 101, 100],
  'Torvik RX':     [55, 90, 105,  5, 107, 105, 101],
  'Kuro B6':       [48, 94,  96,  8, 120, 109, 103],
  'Tusk 4':        [53, 68, 118,  0,  79,  96,  98],
  'Dingo':         [41, 73, 113,  1, 131,  99,  99],
  'Boulder LT':    [59, 75, 116,  0, 106,  96,  97],
  'Safar':         [55, 70, 109,  2,  82, 100, 100],
  'Voltis R':       [48,126, 123, 18,  88, 116, 102],
  'Sovereign One':  [42,125,  98, 16, 118, 111, 103],
  'Falk GTR':       [39,138,  94, 24, 105, 119, 105],
  'Venara Spider':  [46,112, 102, 12, 103, 107, 103],
  'Regent Phantom': [49, 76, 116,  5,  79, 107,  99],
  'Kern M8':        [53,106, 116,  6, 142, 107,  99],
  'Imperial GT':    [55, 97, 112,  9,  89, 111, 101],
  'Toro RS':        [56,101, 110,  6,  94, 112, 101],
  'Titan G63':      [54, 74, 121,  1,  87, 103,  98],
  'Titan TT':      [49, 63, 119,  3, 124, 102,  98],
  'Skadi RX':      [43, 92, 106,  8, 112, 108, 103],
  'Boreal 4':      [56, 66, 120,  0,  84, 102,  99],
  'Monsoon T1':    [49, 78, 108,  7, 108, 110, 103]
};
function tuneChassis(car){
  const [front,spring,torque,wing,slide,brake,tyre]=chassisTunes[car.name];
  const [width,length,axle,,height]=car.z;
  const inertia=(car.mass/1500)*(width*width+length*length)/5.45;
  const cg=pe((height-.8)*.55+.24,.39,.96);
  const stiffness=spring*.01*(1+(car.response-1)*.55);
  const rotation=pe(Math.pow(inertia,-.39)*Math.sqrt(spring*.01),.66,1.35);
  car.chassis={
    front:front*.01,stiffness,torque:torque*.01,loose:slide*.01,
    roll:cg/(width*.64),yaw:pe(1/inertia,.62,1.38),
    lock:pe(1.32/axle,.81,1.13),wing:wing*.01,
    recovery:pe((car.drive==='AWD'?1.19:1.03)*rotation*100/slide,.62,1.48),
    travel:pe((car.terrain?.193:.117)/stiffness,.08,.31)
  };
  car.response*=rotation;
  car.grip*=tyre*.01;
  car.brakes*=brake*.01*pe(Math.pow(1450/car.mass,.24),.88,1.06);
  car.slip*=Math.sqrt(slide*.01);
  return car;
}
function tyreDownforce(car,v){
  return 1+car.chassis.wing*pe(v/76)**2+car.aero*pe(v/51)**2;
}
// Approximate driven axle load, traction loss and steering balance. Use the
// same per-tick outputs for terrain, city streets, circuits and the highway.
function tyreForces(out,car,v,throttle,brake,turn,grip=1){
  const p=car.chassis,fwd=car.drive==='FWD',awd=car.drive==='AWD';
  const steer=pe(Math.abs(turn)),launch=pe(1-v/31);
  const torque=1+(p.torque-1)*launch;
  const load=pe(p.front+(.11*brake-.075*throttle)*p.roll,.31,.73);
  const driven=awd?.95:fwd?load:1-load;
  const demand=car.acc*torque*throttle*(.27+.73*launch);
  const capacity=car.grip*(.23+driven)*(.48+.52*grip)*(1-.2*steer);
  const spin=pe((demand-capacity)/Math.max(4,capacity))*(1-.09*car.diff);
  out.wheelspin=spin;
  out.pull=torque*(1-.23*spin);
  const fast=pe(v/52),limit=steer*pe(v/14);
  const push=(p.front-.5)*.57+(fwd?.105*throttle:awd?.022*throttle:0);
  const rear=awd?.22:fwd?0:1;
  const slip=rear*(spin*.45+pe(p.loose-.96)*.73*throttle)*(1-.45*fast);
  // Outside-front saturation under power versus rear rotation on lift or braking.
  const saturation=pe((v-57)/32)*pe((steer-.76)/.24)**2;
  out.balance=1+limit*(slip*.31-push+brake*((.51-p.front)*.62-.045*p.roll))-.13*saturation;
  out.breakaway=limit*slip+.19*saturation*p.loose;
  out.stability=1-(.08*p.roll+.07*(p.loose-1))*brake*limit;
}
function tyreSpeed(car,state,wheel,speed){
  if(!state.wheelspin||car.drive!=='AWD'&&(car.drive==='FWD')!==(wheel.position.z<0))return speed;
  return speed+state.wheelspin*12;
}
