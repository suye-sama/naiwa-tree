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

const frogSkin = [0xe6a73e,0xf8c957,0xebad4f,0xf1b443,0xffcb67,0xf5c349].map(c=>matte(c,.41));
const cream = matte(0xffecb9,.53);
const pupil = matte(0x120b1b,.13);
const dark = matte(0x402019,.61);
const gleam = new T.MeshBasicMaterial({color:0xfff4da});
const cheeks = matte(0xe78d4f,.5);
const red = matte(0xb32f50,.44);
const mint = matte(0x6ac0b1,.45);
const ivory = matte(0xffe9c8,.82);
const skirt = matte(0xc96686,.48);

function tube(parent, material, points, thickness) {
  const curve = new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
  const mesh = new T.Mesh(new T.TubeGeometry(curve,24,thickness,8,false),material);
  parent.add(mesh);
  return mesh;
}

export function makeFrog(kind) {
  const frog = new T.Group();
  const skin=frogSkin[kind];
  ellipsoid(frog,skin,0,-.06,0,.385,.38,.305);
  ellipsoid(frog,cream,0,-.143,.20,.288,.252,.133);
  ellipsoid(frog,skin,0,.217,.043,.407,.307,.289);
  for(const s of [-1,1]){
    ellipsoid(frog,skin,s*.261,.408,.101,.159,.174,.15);
    ellipsoid(frog,pupil,s*.258,.434,.224,.097,.103,.052);
    ellipsoid(frog,gleam,s*.258-.028,.471,.272,.023,.026,.010);
    ellipsoid(frog,cheeks,s*.279,.231,.243,.073,.036,.022).rotation.y=s*.7;
    ellipsoid(frog,skin,s*.238,-.345,.092,.177,.092,.19).rotation.y=s*.25;
    const arm = ellipsoid(frog,skin,s*.347,kind===0?.075:kind===2&&s===-1?.09:kind===5?.115:-.058,.124,.071,.156,.085);
    arm.rotation.z=s*(kind===5?-1.4:kind===0?.30:kind===2&&s===-1?-.63:.70);
    if(kind===0)ellipsoid(frog,skin,s*.331,.18,.22,.068,.069,.058);
  }
  if(kind===1){
    ellipsoid(frog,dark,0,.162,.326,.123,.071,.023);
    ellipsoid(frog,cheeks,0,.129,.345,.068,.023,.009);
  }else{
    tube(frog,dark,[[-.133,.188,.315],[-.06,.157,.333],[0,.15,.337],[.064,.159,.333],[.133,.192,.315]],.012);
  }
  if(kind===4){
    for(const s of [-1,1]){
      for(let f=0;f<3;f++){
        const wing=ellipsoid(frog,ivory,s*(.38+f*.038),.19-f*.095,-.158,.197,.074,.07);
        wing.rotation.z=s*(.56+f*.28);
      }
    }
    const ring=new T.Mesh(new T.TorusGeometry(.155,.022,9,32),gold);
    ring.rotation.x=Math.PI/2-.16;ring.position.set(0,.685,0);frog.add(ring);
  }else if(kind===3||kind===5){
    tube(frog,kind===3?mint:skirt,[[-.31,.025,.06],[-.26,.014,.226],[0,.01,.334],[.25,.02,.236],[.31,.025,.04],[.21,.026,-.20],[0,.026,-.268],[-.25,.023,-.16],[-.31,.025,.06]],.046);
    ellipsoid(frog,kind===3?mint:skirt,.18,-.11,.31,.053,.15,.029).rotation.z=.26;
  }else{
    const hat=new T.Mesh(new T.ConeGeometry(.177,.31,23),red);
    hat.rotation.z=-.27;hat.position.set(-.075,.566,-.013);frog.add(hat);
    ellipsoid(frog,ivory,-.088,.431,-.01,.183,.043,.177);
    ellipsoid(frog,ivory,-.029,.719,-.013,.057,.054,.054);
  }
  const tie=new T.Mesh(new T.TorusGeometry(.067,.013,8,20),gold);
  tie.position.set(0,.755,-.075);
  frog.add(tie);
  tube(frog,gold,[[0,.78,-.075],[0,.89,-.085],[0,1.08,-.15]],.009);
  return frog;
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
