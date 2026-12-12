import * as T from 'three';
import { random, treeGarland } from './models.js';

const turn = Math.PI*2;
const luminous = {
  transparent:true, depthWrite:false, blending:T.AdditiveBlending, toneMapped:false
};

// Carry light intensity into the alpha channel for additive blending.
const lightOutput = `
  vec4 light(vec3 rgb) {
    float alpha = clamp(max(rgb.r,max(rgb.g,rgb.b)),0.,1.);
    return vec4(rgb / max(.0001,alpha),alpha);
  }
`;

// All five rings share one surface so their halos blend continuously.
function lightRings(clock, pulse, accent) {
  const material = new T.ShaderMaterial({
    ...luminous,
    side:T.DoubleSide,
    uniforms:{clock,pulse,accent},
    vertexShader:`
      varying vec2 ice;
      void main() {
        ice = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }
    `,
    fragmentShader:`
      ${lightOutput}
      varying vec2 ice;
      uniform float clock;
      uniform float pulse;
      uniform vec3 accent;
      void main() {
        float r = length(ice);
        float angle = atan(ice.y, ice.x);
        float footprint = max(fwidth(r) * .55, .009);
        vec3 color = accent * .21 * exp(-.36*r*r);
        for(int i=0; i<5; i++) {
          float layer = float(i);
          float radius = .83 + layer*.855;
          float d = abs(r-radius);
          float speed = .34 + .11*layer;
          float phase = angle*3. + clock*speed - layer*1.8;
          float flare = pow(.5+.5*cos(phase), 14.);
          float line = 1.-smoothstep(.0, .018+footprint, d);
          float glow = .35*exp(-16.*d) + .10*exp(-4.*d);
          float wave = exp(-4.*abs(r-pulse*2.6));
          vec3 tint = mix(accent, vec3(1.,.91,.73), layer*.235);
          color += tint * (.59 + flare + wave) * (line + glow);
          color += vec3(1.,.93,.72) * flare * exp(-30.*d);
        }
        gl_FragColor = light(color * (1.-smoothstep(4.3,5.,r)));
      }
    `
  });
  const rings = new T.Mesh(new T.PlaneGeometry(10,10),material);
  rings.rotation.x = -Math.PI/2;
  rings.position.y = .01;
  return rings;
}

// Project a soft halo and four narrow rays around each point of light.
function flares(count,clock) {
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position',new T.BufferAttribute(new Float32Array(count*3),3));
  geometry.setAttribute('color',new T.BufferAttribute(new Float32Array(count*3),3));
  geometry.setAttribute('size',new T.BufferAttribute(new Float32Array(count),1));
  const material = new T.ShaderMaterial({
    ...luminous,
    uniforms:{clock,pixels:{value:1}},
    vertexShader:`
      attribute float size;
      attribute vec3 color;
      uniform float pixels;
      uniform float clock;
      varying vec3 tint;
      void main() {
        vec4 eye = modelViewMatrix * vec4(position,1.);
        float twinkle = .78+.22*sin(3.5*clock+float(gl_VertexID)*17.);
        tint = color * twinkle;
        gl_PointSize = max(1., size * pixels * twinkle / max(1.,-eye.z));
        gl_Position = projectionMatrix * eye;
      }
    `,
    fragmentShader:`
      ${lightOutput}
      varying vec3 tint;
      void main() {
        vec2 p = abs(gl_PointCoord*2.-1.);
        float r = length(p);
        float rays = exp(-45.*min(p.x,p.y)) * pow(max(0.,1.-r),2.);
        float glow = exp(-5.*r) + 1.55*exp(-18.*r);
        gl_FragColor = light(tint * (rays+glow) * (1.-smoothstep(.75,1.,r)));
      }
    `
  });
  const cloud = new T.Points(geometry,material);
  cloud.frustumCulled = false;
  return cloud;
}

function setFlare(cloud,i,point,color,size) {
  const attrs = cloud.geometry.attributes;
  attrs.position.setXYZ(i,point.x,point.y,point.z);
  attrs.color.setXYZ(i,...color);
  attrs.size.setX(i,size);
}

export function illuminate(scene,tree,topper) {
  const clock = {value:0};
  const pulse = {value:10};
  const accent = {value:new T.Vector3(.4,.69,1)};
  const rings = lightRings(clock,pulse,accent);
  scene.add(rings);

  const randomize = random(2407);
  const lights = flares(260,clock);
  const gold = [1,.68,.21], cream = [1,.94,.81], ice = [.52,.76,1];
  for(let i=0;i<260;i++) {
    const point = treeGarland.getPointAt((i+.2)/260);
    const size = i%9===0 ? .84 : .19+.19*randomize();
    setFlare(lights,i,point,i%3===0 ? cream : ice,size);
  }
  tree.add(lights);

  const orbit = new T.Group();
  orbit.position.copy(topper.position);
  orbit.rotation.z=.32;
  orbit.rotation.x=.25;
  const ellipse = new T.Mesh(
    new T.TorusGeometry(.85,.009,6,100),
    new T.MeshBasicMaterial({...luminous,color:0xbadfff,opacity:.72})
  );
  ellipse.rotation.x=Math.PI/2;
  orbit.add(ellipse);
  const trail = flares(24,clock);
  for(let i=0;i<24;i++){
    const angle = i*.032;
    const point = new T.Vector3(.85*Math.cos(angle),0,.85*Math.sin(angle));
    setFlare(trail,i,point,cream,i===0 ? .72 : .26*(1-i/24));
  }
  orbit.add(trail);
  tree.add(orbit);
  const diamond=flares(2,clock);
  setFlare(diamond,0,new T.Vector3(0,0,.245),[.29,.39,.53],3.15);
  setFlare(diamond,1,new T.Vector3(.34,.095,.17),[.64,.68,.73],1.05);
  topper.add(diamond);

  const burst = flares(360,clock);
  const origin = new T.Vector3();
  const velocities = [];
  for(let i=0;i<360;i++) {
    const angle = randomize()*turn;
    const speed = 1.1+randomize()*5.6;
    velocities.push(new T.Vector3(Math.cos(angle)*speed,randomize()*4.4-1.8,Math.sin(angle)*speed));
    setFlare(burst,i,origin,[gold,cream,ice][i%3],.12+randomize()*.48);
  }
  scene.add(burst);
  burst.visible=false;
  const point = new T.Vector3();
  return {
    resize(height) {
      for(const cloud of [lights,trail,burst,diamond])cloud.material.uniforms.pixels.value=height*1.5;
    },
    celebrate(y,x=0,z=0) {
      origin.set(x,y,z);
      pulse.value=0;
      burst.visible=true;
    },
    setShape(name) {
      accent.value.set(...({tree:[.4,.69,1],heart:[1,.26,.59],star:ice}[name]));
      burst.visible=false;
      pulse.value=10;
    },
    update(dt) {
      clock.value+=dt;
      trail.rotation.y=clock.value*1.65;
      if(!burst.visible)return;
      const age=pulse.value+=dt;
      const travel=(1-Math.exp(-1.65*age))/1.65;
      const positions=burst.geometry.attributes.position;
      for(const [i,velocity] of velocities.entries()){
        point.copy(origin).addScaledVector(velocity,travel);
        point.y-=1.64*age*age;
        positions.setXYZ(i,point.x,point.y,point.z);
      }
      positions.needsUpdate=true;
      burst.material.uniforms.pixels.value=lights.material.uniforms.pixels.value*(1-T.MathUtils.smoothstep(age,1,2.1));
      if(age>=2.1)burst.visible=false;
    }
  };
}
