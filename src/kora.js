// Player and showroom only. Keep the same PBR light path and draw calls.
// Fine satin-metallic finish under a sharper lacquer highlight. Limit grain
// at distance using the screen-space footprint so it doesn't sparkle in motion.
function finishKora(material) {
  material.vertexColors=true;
  material.metalness=.53;
  material.roughness=.228;
  material.clearcoatRoughness=.105;
  material.envMapIntensity=1.205;
  material.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 koraPanel;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\nkoraPanel=position;');
    shader.fragmentShader='varying vec3 koraPanel;\n'+shader.fragmentShader.replace(
      '#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      vec3 pK=fract(koraPanel*vec3(137.35,143.92,152.76));
      pK+=dot(pK,pK.yzx+19.19);
      float grainK=fract((pK.x+pK.y)*pK.z)-.5;
      float weightK=1.-smoothstep(.0015,.006,length(fwidth(koraPanel)));
      roughnessFactor+=grainK*weightK*.064;
      diffuseColor.rgb*=1.+grainK*weightK*.075;`);
  };
}
