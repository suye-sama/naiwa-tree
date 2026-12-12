import * as T from 'three';
import { random, treeGarland } from './models.js';

const turn=2*Math.PI;

// Several sprays of ice crystals grow out of each branch, leaving space around the trunk.
export function addFrost(parent){
  const r=random(3618);
  const coords=[], seeds=[];
  for(let row=0;row<16;row++){
    const y=.88+row*.51;
    const maxR=.15+3.86*(1-row/16)**.93;
    const count=12+Math.round(9*maxR);
    for(let n=0;n<count;n++){
      const angle=(n+r()*.64)/count*turn+row*.94;
      const reach=maxR*(.82+.18*r());
      const height=y+r()*.26;
      const curl=(r()-.5)*.32;
      for(let i=0;i<74;i++){
        const t=r();
        const a=angle+curl*t+.085*(r()-r())*(1-t*.75);
        const radius=reach*(.22+.78*t);
        const py=height+.68*(1-t)**2+.12*t**6+(r()-r())*(.09+.24*(1-t));
        coords.push(radius*Math.cos(a),py,radius*Math.sin(a));
        seeds.push(r(),r(),r());
      }
    }
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(coords,3));
  geometry.setAttribute('seed',new T.Float32BufferAttribute(seeds,3));
  const time={value:0}, size={value:1}, energy={value:0};
  const material=new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,
    uniforms:{time,size,energy},
    vertexShader:`
      attribute vec3 seed;
      uniform float time,size,energy;
      varying vec3 tint;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        float flicker=pow(.5+.5*sin(time*(1.3+seed.y*2.)+seed.z*64.),6.);
        float rare=pow(seed.x,12.);
        float flash=(.105+rare*.74+flicker*.34+energy*.15)*(1.-.63*smoothstep(5.,9.,position.y));
        tint=mix(vec3(.28,.57,1.),vec3(.94,.98,1.),seed.y)*flash;
        gl_PointSize=clamp((.029+.049*seed.z+.091*rare)*size/max(1.,-eye.z),1.1,13.);
        gl_Position=projectionMatrix*eye;
      }
    `,
    fragmentShader:`
      varying vec3 tint;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float r=dot(p,p);
        gl_FragColor=vec4(tint, .75*exp(-7.*r)+.105*exp(-2.8*r));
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

const wishes=[
  ['平安','愿每一次出发，都有平安的归途。'],
  ['好运','下一件好事，正在向你走来。'],
  ['如意','愿心头惦记的事，都有好消息。'],
  ['喜乐','愿你每天都有笑出声的理由。'],
  ['发财','愿你的钱包也过个丰盛的圣诞节。'],
  ['相聚','愿想见的人，就坐在你身旁。'],
  ['心动','愿喜欢的人，也偷偷喜欢你。'],
  ['顺利','愿你一路绿灯，想做的事都顺利。'],
  ['好梦','愿今晚的梦里，有雪也有星星。'],
  ['自由','愿你有时间，去想去的地方。'],
  ['健康','愿你和家人，四季都安康。'],
  ['闪耀','愿你做自己，也闪闪发光。']
];

function tagTexture(word,index){
  const canvas=document.createElement('canvas');
  canvas.width=320;canvas.height=260;
  const g=canvas.getContext('2d');
  g.lineWidth=7;
  g.strokeStyle='#ffe1a0';
  g.beginPath();g.moveTo(160,0);g.lineTo(160,91);g.stroke();
  const bg=g.createLinearGradient(0,65,35,260);
  const colors=index%2?['#1a7975','#072c3b']:['#cd384c','#681229'];
  bg.addColorStop(0,colors[0]);bg.addColorStop(1,colors[1]);
  g.fillStyle=bg;
  g.beginPath();
  g.moveTo(12,111);g.lineTo(39,84);g.lineTo(281,84);g.lineTo(308,111);
  g.lineTo(308,217);g.lineTo(281,244);g.lineTo(39,244);g.lineTo(12,217);g.closePath();
  g.fill();g.stroke();
  g.fillStyle='#fff3ce';g.textAlign='center';g.textBaseline='middle';
  g.font='bold 102px "Microsoft YaHei","PingFang SC",sans-serif';
  g.fillText(word,160,171);
  for(const x of [37,283]){
    g.beginPath();g.moveTo(x,147);g.lineTo(x+8,163);g.lineTo(x,179);g.lineTo(x-8,163);g.fill();
  }
  g.beginPath();g.arc(160,83,12,0,turn);g.fill();
  const texture=new T.CanvasTexture(canvas);
  texture.colorSpace=T.SRGBColorSpace;
  return texture;
}

export function addFestiveDecor(tree,poses){
  // Place the extra pendants in gaps between existing hooks, never in their place.
  const slots=poses.slice().sort((a,b)=>a.anchor.y-b.anchor.y);
  const tags=[], bells=[], baubles=[];
  const levels=new Set([0,3,6,10,14,17,21,25,29,33,38,43]);
  for(let i=0;i<slots.length-1;i++){
    const p=slots[i].anchor, q=slots[i+1].anchor;
    const point=treeGarland.getPoint(((p.y+q.y)/2-1.61)/7.55);
    if(levels.has(i)){
      const n=tags.length;
      const [name,wish]=wishes[n];
      const tag=new T.Sprite(new T.SpriteMaterial({
        map:tagTexture(name,n),toneMapped:false,transparent:false,alphaTest:.45
      }));
      tag.userData.wish=wish;
      tag.position.copy(point);
      tag.center.set(.5,1);
      tag.scale.set(.84,.683,1);
      tags.push(tag);tree.add(tag);
    }else if(i%3===1&&i<50)bells.push(point);
    else if(i<56)baubles.push(point);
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
  return {tags,update(time,swing){
    tags.forEach((tag,i)=>{
      tag.material.rotation=.055*Math.sin(time*1.7+i*19)+swing*(.76+.22*Math.cos(i));
      tag.scale.y=.683/tree.parent.scale.y;
    });
  }};
}
