import * as T from 'three';

export function random(seed) {
  return () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
}

const sphere = new T.SphereGeometry(1, 26, 18);
const up = new T.Vector3(0, 1, 0);
export const matte = (color, roughness = 0.72, metalness = 0) =>
  new T.MeshStandardMaterial({ color, roughness, metalness });

export function ellipsoid(parent, material, x,y,z, sx,sy,sz) {
  const mesh = new T.Mesh(sphere, material);
  mesh.position.set(x,y,z);
  mesh.scale.set(sx,sy,sz);
  parent.add(mesh);
  return mesh;
}

export const gold = matte(0xeeb05c, .31, .57);
export const pineRadius = y => 3.66 * Math.pow(Math.max(0, 1 - (y - .3) / 9.05), 1.20);
const tip = new T.CylinderGeometry(0, 0.052, 1, 4, 1);
function place(instance, index, between, to, width, color) {
  const direction = to.clone().sub(between);
  const matrix = new T.Matrix4().compose(between.clone().lerp(to,.5),
    new T.Quaternion().setFromUnitVectors(up,direction.clone().normalize()),
    new T.Vector3(width,direction.length(),width));
  instance.setMatrixAt(index,matrix);
  instance.setColorAt(index,color);
}

export function makePine() {
  const tree = new T.Group();
  const r = random(42092);
  const forest = [0x06362e,0x09543f,0x147052,0x247853,0x316c52,0x569581].map(c => new T.Color(c));
  const wood = new T.Color(0x765441);
  const trunk = new T.Mesh(new T.CylinderGeometry(.085,.29,8.65,11),matte(0x614332));
  trunk.position.y = 4.28;
  tree.add(trunk);
  const needles = new T.InstancedMesh(tip,matte(0xffffff,.92),97500);
  let index = 0;
  for(let layer = 0; layer < 24; layer++){
    const y = .89 + layer * .35;
    const size = pineRadius(y);
    const count = Math.max(5,Math.round(8+size*2.5));
    for(let branch = 0; branch < count; branch++){
      const angle = ((branch+r()*.72)/count)*Math.PI*2+layer*2.4;
      const length = size*(.82+r()*.26);
      const base = new T.Vector3(0,y+.16+r()*.17,0);
      const reach = at => new T.Vector3(Math.cos(angle)*length*at,base.y-.36*Math.sin(at*2.7)*length/3+.18*at,Math.sin(angle)*length*at);
      place(needles,index++,base,reach(1),.43,wood);
      const forks = 3 + Math.round(length*3);
      for(let j = 1; j <= forks; j++){
        const at = j/forks;
        const center = reach(at);
        for(const side of [-1,1]){
          const turn = angle + side*(.95+r()*.49);
          const forkSize = (.14+length*.26)*(1-at*.84)*(.73+r()*.37);
          const end = center.clone().add(new T.Vector3(Math.cos(turn)*forkSize,-.1+r()*.28,Math.sin(turn)*forkSize));
          const spikes = 3+Math.round(forkSize*6);
          for(let k=0;k<spikes;k++){
            const fraction = k/spikes;
            const root = center.clone().lerp(end,fraction);
            const each = 3;
            for(let n=0;n<each;n++){
              const sweep=turn+(n%2===0?-1:1)*(0.39+r()*1.10);
              const span=(.11+length*.067)*(.70+r()*.65)*(1-fraction*.56);
              const point=root.clone().add(new T.Vector3(Math.cos(sweep)*span,(r()-.25)*span,Math.sin(sweep)*span));
              place(needles,index++,root,point,.44+r()*.73,forest[Math.floor(r()*forest.length)]);
            }
          }
        }
      }
      for(let n=0;n<16;n++){
        const at=.23+n/21;
        const root=reach(at);
        const sweep=angle+(r()-.5)*2;
        const span=.15+r()*.15;
        place(needles,index++,root,root.clone().add(new T.Vector3(Math.cos(sweep)*span,.05+r()*.16,Math.sin(sweep)*span)),.58,forest[n%forest.length]);
      }
    }
  }
  needles.count=index;
  tree.add(needles);
  return tree;
}

export function makeStar() {
  const outline=new T.Shape();
  for(let i=0;i<10;i++){
    const a=Math.PI/2+i*Math.PI/5, r=i%2===0?.59:.258;
    const x=r*Math.cos(a),y=r*Math.sin(a);
    if(i===0)outline.moveTo(x,y);else outline.lineTo(x,y);
  }
  outline.closePath();
  const geo=new T.ExtrudeGeometry(outline,{depth:.12,bevelEnabled:true,bevelThickness:.069,bevelSize:.062,bevelSegments:2,steps:1});
  geo.translate(0,0,-.06);
  const material = new T.MeshStandardMaterial({color:0xffdb87,metalness:.4,roughness:.27,emissive:0xff9e30,emissiveIntensity:1.08});
  return new T.Mesh(geo,material);
}

export function gift(parent, x,z,size,color,ribbon,rotation){
  const gift=new T.Group();
  gift.position.set(x,0,z);gift.rotation.y=rotation;parent.add(gift);
  const body=matte(color,.55), wrap=matte(ribbon,.36,.25);
  function box(w,h,d,y,material){
    const part=new T.Mesh(new T.BoxGeometry(w,h,d),material);
    part.position.y=y;
    gift.add(part);
  }
  box(size,size*.75,size,.375*size,body);
  box(size*1.06,size*.17,size*1.06,size*.78,body);
  box(size*.13,size*.88,size*1.08,size*.441,wrap);
  box(size*1.08,size*.879,size*.13,size*.443,wrap);
  for(const s of [-1,1]){
    const bow=new T.Mesh(new T.TorusGeometry(size*.145,size*.032,8,18),wrap);
    bow.rotation.z=s*.48;bow.scale.x=1.35;bow.position.set(s*size*.14,size*.99,0);gift.add(bow);
  }
  ellipsoid(gift,wrap,0,size*.884,0,size*.073,size*.062,size*.073);
}
