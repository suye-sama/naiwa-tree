import * as T from 'three';

export function random(seed) {
  return () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
}

const sphere = new T.SphereGeometry(1, 26, 18);
export const matte = (color, roughness = 0.72, metalness = 0) =>
  new T.MeshStandardMaterial({ color, roughness, metalness });

export function ellipsoid(parent, material, x,y,z, sx,sy,sz) {
  const mesh = new T.Mesh(sphere, material);
  mesh.position.set(x,y,z);
  mesh.scale.set(sx,sy,sz);
  parent.add(mesh);
  return mesh;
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
export function starTopper() {
  const shape = new T.Shape();
  for(let i=0;i<10;i++){
    const angle = Math.PI/2 + Math.PI*i/5, r = i%2===0 ? .52 : .245;
    const x = r*Math.cos(angle), y = r*Math.sin(angle);
    if(i===0)shape.moveTo(x,y);else shape.lineTo(x,y);
  }
  shape.closePath();
  return new T.Mesh(
    new T.ExtrudeGeometry(shape,{depth:.13,bevelThickness:.035,bevelSize:.04,bevelSegments:2}).translate(0,0,-.065),
    new T.MeshStandardMaterial({color:0xffd477,roughness:.28,metalness:.43,emissive:0xf0a436,emissiveIntensity:1.12})
  );
}
