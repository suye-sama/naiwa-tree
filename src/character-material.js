import * as T from 'three';

const polishedColors = new Set([
  0x130f14, 0x718253, 0x48a556, 0xfbf2c8, 0x231d2d,
  0x61738a, 0x292435, 0x7ec6ef, 0xa7e8fb, 0xfbd087,
]);
const satinColors = new Set([0x613523,0xef8a93,0xf08089,0x776a42,0x80744a,0x37323b]);

export function surfaceFinish(color){
  if(polishedColors.has(color))return 0;
  if(satinColors.has(color))return .37;
  return 1;
}

export function makeCharacterMaterial(){
  const material=new T.MeshPhysicalMaterial({
    vertexColors:true,
    roughness:.79,
    metalness:0,
    sheen:1,
    sheenColor:0xfff0c7,
    sheenRoughness:.79,
    clearcoat:.84,
    clearcoatRoughness:.102,
    fog:false
  });
  material.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>',`#include <common>
        attribute float surfaceNap;
        varying vec3 vSurfacePoint;
        varying float vSurfaceNap;
      `)
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        vSurfacePoint = position;
        vSurfaceNap = surfaceNap;
      `);
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <common>',`#include <common>
        varying vec3 vSurfacePoint;
        varying float vSurfaceNap;
        float fleecePattern(vec3 p) {
          vec3 u = p * vec3(143.0, 132.0, 151.0);
          return sin(u.x + 1.6 * sin(u.z * .84)) * sin(u.y + 2.1 * cos(u.x * .71)) *
            cos(u.z + sin(u.y * .81));
        }
      `)
      .replace('#include <color_fragment>',`#include <color_fragment>
        float pile = smoothstep(.48, .96, vSurfaceNap);
        vec3 pixelSpan = fwidth(vSurfacePoint);
        float inFocus = 1.0 - smoothstep(.007, .027, max(max(pixelSpan.x, pixelSpan.y), pixelSpan.z));
        float fineFleece = fleecePattern(vSurfacePoint) * inFocus;
        float napVariation = sin(dot(vSurfacePoint, vec3(24.0, 38.0, 37.0))) *
          cos(dot(vSurfacePoint, vec3(51.0, -25.0, 16.0))) * .025;
        diffuseColor.rgb *= 1.0 + pile * (fineFleece * .125 + napVariation);
      `)
      .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
        roughnessFactor = mix(.17, roughnessFactor, sqrt(vSurfaceNap));
      `)
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
        vec3 axisX = cross(dFdy(-vViewPosition), normal);
        vec3 axisY = cross(normal, dFdx(-vViewPosition));
        float area = dot(dFdx(-vViewPosition), axisX);
        float strandBump = fineFleece * pile * .0010;
        vec3 fibreGradient = sign(area) * (dFdx(strandBump) * axisX + dFdy(strandBump) * axisY);
        normal = normalize(max(abs(area), 1e-8) * normal - fibreGradient);
      `)
      .replace('#include <lights_physical_fragment>',`#include <lights_physical_fragment>
        material.sheenColor *= sqrt(diffuseColor.rgb) * (.37 * pile);
        material.clearcoat *= 1.0 - smoothstep(0.0, .4, vSurfaceNap);
      `);
  };
  return material;
}
