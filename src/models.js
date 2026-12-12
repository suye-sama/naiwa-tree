import * as T from 'three';

export function random(seed) {
  return () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
}

export const matte = (color, roughness = 0.72, metalness = 0) =>
  new T.MeshStandardMaterial({ color, roughness, metalness });

export const garlandTurns = 6.5;
export const hangerDrop = .24;

class GarlandCurve extends T.Curve {
  getPoint(t, point = new T.Vector3()) {
    const angle = Math.PI/2 + Math.PI*2*garlandTurns*(t-1);
    const radius = .16 + 4.22*(1-t)**.91;
    return point.set(radius*Math.cos(angle),1.61+7.55*t,radius*Math.sin(angle));
  }
}

export const treeGarland = new GarlandCurve();

export function woodenTrunk() {
  const canvas = document.createElement('canvas');
  const width = canvas.width = 256;
  const height = canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const r = random(23718);
  ctx.fillStyle = '#8a5a3b';
  ctx.fillRect(0,0,width,height);

  const tones = ['#3f231a','#6a422c','#ba8355','#d9a471'];
  for (let i=0;i<180;i++) {
    const x = r()*width;
    const drift = 2 + r()*7;
    const phase = r()*Math.PI*2;
    ctx.strokeStyle = tones[i%tones.length];
    ctx.globalAlpha = .17 + r()*.42;
    ctx.lineWidth = .55 + r()*4;
    ctx.beginPath();
    for (const offset of [-width,0,width]) {
      ctx.moveTo(x+offset,-12);
      for (let y=0;y<=height;y+=8) {
        const grain = Math.sin(y*.021+phase) + .36*Math.sin(y*.073+phase);
        ctx.lineTo(x+offset+drift*grain,y);
      }
    }
    ctx.stroke();
  }
  ctx.globalAlpha = .34;
  ctx.strokeStyle = '#472a1d';
  for (const [x,y] of [[43,110],[134,268],[219,423]]) {
    for (let ring=1;ring<=4;ring++) {
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(x,y,ring*1.8,ring*6,.15,0,Math.PI*2);
      ctx.stroke();
    }
  }

  const grain = new T.CanvasTexture(canvas);
  grain.colorSpace = T.SRGBColorSpace;
  const profile = [
    [0,.015],[.41,.015],[.36,.12],[.31,.36],[.285,1.6],[.235,3.7],[.16,6.4],[.075,8.78],[0,8.78]
  ].map(([radius,y])=>new T.Vector2(radius,y));
  const trunk = new T.Mesh(new T.LatheGeometry(profile,28),new T.MeshStandardMaterial({
    map:grain,bumpMap:grain,bumpScale:.065,roughness:.94
  }));
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  return trunk;
}

export function starTopper() {
  const outline = Array.from({length:10},(_,i)=>{
    const angle = Math.PI/2 + Math.PI*i/5;
    const radius = i%2===0 ? .63 : .28;
    return [radius*Math.cos(angle),radius*Math.sin(angle),0];
  });
  const positions = [];
  const colors = [];
  for (let i=0;i<outline.length;i++) {
    const a=outline[i], b=outline[(i+1)%outline.length];
    positions.push(...a,...b,0,0,.22, ...b,...a,0,0,-.22);
    const facet = new T.Color(i%2===0 ? 0x83bafc : 0xf3fbff);
    for (let side=0;side<2;side++) {
      colors.push(...facet.toArray(),...facet.toArray(),1,.96,.74);
    }
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  geometry.computeVertexNormals();
  return new T.Mesh(geometry,new T.MeshStandardMaterial({
    vertexColors:true,roughness:.17,metalness:.48,emissive:0x609dec,emissiveIntensity:.47
  }));
}
