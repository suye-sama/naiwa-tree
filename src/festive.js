import * as T from 'three';
import { random, treeGarland } from './models.js';

const turn=2*Math.PI;

// The inner canopy and tapering layers of silver tips share one draw call.
export function addFrost(parent){
  const r=random(3618);
  const coords=[], seeds=[], tips=[];
  for(let row=0;row<16;row++){
    const y=.88+row*.51;
    const maxR=.15+3.86*(1-row/16)**.93;
    const count=12+Math.round(9*maxR);
    for(let n=0;n<count;n++){
      const angle=(n+r()*.64)/count*turn+row*.94;
      const reach=maxR*(.82+.18*r());
      const height=y+r()*.26;
      const curl=(r()-.5)*.32;
      for(let i=0;i<106;i++){
        const t=r();
        const a=angle+curl*t+.085*(r()-r())*(1-t*.75);
        const radius=reach*(.22+.78*t);
        const py=height+.68*(1-t)**2+.12*t**6+(r()-r())*(.09+.24*(1-t));
        coords.push(radius*Math.cos(a),py,radius*Math.sin(a));
        seeds.push(r(),r(),r());
        tips.push(0);
      }
    }
  }
  // Fine branches concentrate the frost along the lip of each tier.
  const tiers=11;
  for(let tier=0;tier<tiers;tier++){
    const base=.69+.751*tier;
    const reach=4.49*(1-tier/tiers)**.91+.13;
    const length=Math.min(1.29,9.15-base);
    const branches=22+Math.floor(19*reach);
    for(let n=0;n<branches;n++){
      const angle=turn*(n+r()*.65)/branches+tier*.71;
      const bend=(r()-.5)*.23;
      const tip=reach*(.945+.063*r());
      const y=base+.085*Math.sin(angle*7+tier)+r()*.09;
      for(let i=0;i<118;i++){
        const t=r()**1.58;
        const height=y+length*t+(r()-r())*(.048+.105*t);
        const a=angle+bend*t+(r()-r())*.072;
        const radius=tip*(1-.056*t)-(.86*t+.17*Math.sin(t*3.14))*Math.min(1,reach)
          +(r()-r())*(.095+.13*t);
        coords.push(radius*Math.cos(a),height,radius*Math.sin(a));
        seeds.push(r(),r(),r());
        tips.push(1-.82*t);
      }
    }
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(coords,3));
  geometry.setAttribute('seed',new T.Float32BufferAttribute(seeds,3));
  geometry.setAttribute('tip',new T.Float32BufferAttribute(tips,1));
  const time={value:0}, size={value:1}, energy={value:0};
  const material=new T.ShaderMaterial({
    transparent:true,depthWrite:false,toneMapped:false,
    uniforms:{time,size,energy},
    vertexShader:`
      attribute vec3 seed;
      attribute float tip;
      uniform float time,size,energy;
      varying vec3 tint;
      varying float density;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        float flicker=pow(.5+.5*sin(time*(1.3+seed.y*2.)+seed.z*64.),6.);
        float rare=pow(seed.x,12.);
        vec3 radial=normalize(mat3(modelViewMatrix)*vec3(position.x,0.,position.z));
        float rim=pow(1.-abs(dot(radial,normalize(eye.xyz))),2.);
        float flash=(.092+rare*.46+flicker*.23+energy*.12)*(1.-.69*smoothstep(5.,9.,position.y));
        float silver=tip*(.11+rim*.95+rare*.36+flicker*.1);
        density=mix(flash,silver,step(.01,tip));
        tint=mix(vec3(.20,.42,.78),vec3(.87,.96,1.),seed.y)+vec3(.36*rim+.31*rare);
        gl_PointSize=clamp((.033+.044*seed.z+.077*rare+.024*tip*rim)*size/max(1.,-eye.z),1.1,13.);
        gl_Position=projectionMatrix*eye;
      }
    `,
    fragmentShader:`
      varying vec3 tint;
      varying float density;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float r=dot(p,p);
        gl_FragColor=vec4(tint, min(1.,density*(.96*exp(-7.*r)+.12*exp(-2.8*r))));
      }
    `
  });
  parent.add(new T.Points(geometry,material));
  return (dt,pixels,amount)=>{
    time.value+=dt;
    size.value=pixels;
    energy.value=amount;
  };
}

export function addFestiveDecor(tree,poses){
  // Place the extra pendants in gaps between existing hooks, never in their place.
  const slots=poses.slice().sort((a,b)=>a.anchor.y-b.anchor.y);
  const bells=[], baubles=[];
  for(let i=0;i<slots.length-1;i++){
    const p=slots[i].anchor, q=slots[i+1].anchor;
    const point=treeGarland.getPoint(((p.y+q.y)/2-1.61)/7.55);
    if(i%5===1&&i<63)bells.push(point);
    else if(i%2===0&&i<68)baubles.push(point);
  }
  const gold=new T.MeshStandardMaterial({color:0xffc052,metalness:.45,roughness:.22,emissive:0x522805});
  const bellProfile=[[.002,-.07],[.104,-.10],[.164,-.12],[.185,-.09],[.158,-.063],[.126,.03],[.12,.094],[.095,.14],[.053,.166],[.002,.176]];
  function place(points,geometry,material,y){
    const mesh=new T.InstancedMesh(geometry,material,points.length);
    points.forEach((p,i)=>mesh.setMatrixAt(i,new T.Matrix4().makeTranslation(p.x,p.y+y,p.z)));
    tree.add(mesh);
    return mesh;
  }
  place(bells,new T.LatheGeometry(bellProfile.map(([x,y])=>new T.Vector2(x,y)),20),gold,-.34);
  place(bells,new T.SphereGeometry(.048,12,8),gold,-.468);
  place([...bells,...baubles],new T.CylinderGeometry(.012,.014,.19,7),gold,-.089);
  const bulbs=place(baubles,new T.SphereGeometry(.116,18,12),new T.MeshStandardMaterial({
    metalness:.28,roughness:.19
  }),-.279);
  const palette=[0xff2441,0x00af96,0xf33e54,0xffba38];
  baubles.forEach((_,i)=>bulbs.setColorAt(i,new T.Color(palette[i%palette.length])));
}
