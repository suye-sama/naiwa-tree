import * as T from 'three';
import { random } from './models.js';

// A single draw call for distant stars, streams of fine dust and soft out-of-focus lights.
// Coordinates live in the viewport, so a close-up never brings this layer in front of the tree.
export function addStardust(scene) {
  const rand = random(35963);
  const points = [], seeds = [];
  const normal = () => (rand()+rand()+rand()+rand()-2)*1.75;
  for(let i=0;i<14000;i++){
    const n=rand();
    const kind=n<.48?0:n<.98?1:n<.996?2:3;
    const u=rand();
    let v=rand();
    if(kind===1){
      const spread=rand();
      v=.31+.31*Math.cos(u*4.8+1.07)+.38*u+normal()*(.012+.125*spread*spread);
    }
    points.push(u,v,kind);
    seeds.push(rand(),rand(),rand(),rand());
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(points,3));
  geometry.setAttribute('seed',new T.Float32BufferAttribute(seeds,4));
  const clock={value:0}, density={value:1}, shift={value:0};
  const material=new T.ShaderMaterial({
    uniforms:{clock,density,shift},
    transparent:true, depthWrite:false, blending:T.AdditiveBlending, toneMapped:false,
    vertexShader:`
      uniform float clock, density, shift;
      attribute vec4 seed;
      varying vec3 color;
      varying float kind;
      void main() {
        kind=position.z;
        float phase=6.283*seed.x;
        float speed=.55+seed.w;
        float wave=sin(clock*speed*1.48+phase);
        float flicker=.69+.31*wave;
        vec2 p=position.xy;
        float depth=.12+seed.z*seed.z;
        if(kind==1.){
          p.y+=.036*sin(8.*p.x+clock*.18)+.014*cos(13.*p.x-clock*.24);
          p+=vec2(sin(phase+clock*.12),cos(phase+clock*.15))*.014*depth;
        }else{
          p.y=fract(p.y+clock*depth*(kind==3.?.014:.006));
          p.x+=.021*sin(phase+clock*.16)*depth;
        }
        p.x+=shift*.026*depth;
        p=p*1.10-.05;
        vec3 gold=vec3(1.,.62,.24);
        vec3 ivory=vec3(1.,.91,.74);
        vec3 tint=mix(gold,ivory,seed.y);
        if(kind!=1. && seed.y<.31)tint=vec3(.66,.79,1.);
        float size=1.4+4.6*pow(seed.z,5.);
        float power=(.22+.73*seed.z)*flicker;
        if(kind==1.){
          size=1.2+3.6*pow(seed.z,5.);
          power*=.96;
        }else if(kind==2.){
          size=10.+30.*pow(seed.z,3.);
          power=.38+.76*pow(flicker,3.);
        }else if(kind==3.){
          size=10.+32.*seed.z;
          power=.055+.15*flicker;
        }
        color=tint*power;
        gl_PointSize=max(1.5,density*size);
        gl_Position=vec4(p*2.-1.,.999999,1.);
      }
    `,
    fragmentShader:`
      varying vec3 color;
      varying float kind;
      void main() {
        vec2 p=abs(2.*gl_PointCoord-1.);
        float d=length(p);
        float glow=exp(-5.*d*d);
        if(kind==2.){
          float ray=exp(-41.*min(p.x,p.y))*pow(max(0.,1.-d),2.);
          glow=1.6*exp(-130.*d*d)+.36*exp(-9.*d*d)+ray;
        }
        if(kind==3.) glow=.6*exp(-4.*d*d)+.4*(1.-smoothstep(.1,.74,d));
        gl_FragColor=vec4(color*glow*(1.-smoothstep(.78,1.,d)),1.);
      }
    `
  });
  const dust=new T.Points(geometry,material);
  dust.frustumCulled=false;
  dust.renderOrder=-20;
  scene.add(dust);
  return {
    resize(w,h,ratio){
      density.value=ratio;
      geometry.setDrawRange(0,T.MathUtils.clamp(Math.floor(w*h*.009),2200,14000));
    },
    update(dt,angle){
      clock.value+=dt;
      shift.value=Math.sin(angle);
    }
  };
}
