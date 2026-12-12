import * as T from 'three';
import { random, treeGarland, garlandTurns, hangerDrop } from './models.js';
import { ornament } from './ornaments.js';
import { memes } from './gallery.js';
export { memes };

const turn = Math.PI*2;
export const formationNames = { tree:'圣诞树', heart:'爱心', star:'星星' };
function target(x,y,z,yaw,lean=0,scale=1) {
  return { position:new T.Vector3(x,y,z), rotation:new T.Quaternion().setFromEuler(new T.Euler(0,yaw,lean,'YXZ')), scale };
}
function treeLayout() {
  function hanger(progress){
    const anchor=treeGarland.getPoint(progress);
    const yaw=Math.atan2(anchor.x,anchor.z);
    const scale=.84-.20*T.MathUtils.smoothstep(progress,.72,1);
    return {...target(anchor.x,anchor.y-.65,anchor.z,yaw,0,scale),anchor};
  }
  const crown = [hanger(.998)];
  for(const [row,count] of [17,16,14,12,10,7,3].entries()) {
    const span=Math.min(1,garlandTurns-row);
    const offset=.25+.5*(row%2);
    for(let i=0;i<count;i++){
      crown.push(hanger((row+span*(i+offset)/count)/garlandTurns));
    }
  }
  return crown;
}

function heartOutline() {
  return Array.from({length:120},(_,i)=>{
    const a=i*turn/120;
    const x=16*Math.sin(a)**3;
    const y=13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a);
    return new T.Vector3(.237*x,.238*y+.42,0);
  });
}

function starOutline() {
  return Array.from({length:10},(_,i)=>{
    const a=Math.PI/2+i*Math.PI/5, r=i%2===0?3.9:1.73;
    return new T.Vector3(Math.cos(a)*r,Math.sin(a)*r,0);
  });
}

function solidLayout(outline, isHeart) {
  const path=new T.CurvePath();
  for(let i=0;i<outline.length;i++)path.add(new T.LineCurve3(outline[i],outline[(i+1)%outline.length]));
  const spots=[];
  function band(count,radius,z,phase){
    for(let i=0;i<count;i++) {
      const p=path.getPointAt((i+phase)/count).multiplyScalar(radius);
      const outward=Math.atan2(p.x*.38, z || 2.3);
      spots.push(target(p.x,p.y+4.65,z,outward));
    }
  }
  band(34,1,0,.2);
  for(const side of [1,-1]){
    band(14,.73,side*1.04,side===1?.2:.7);
    band(8,.39,side*1.47,side===1?.5:0);
    spots.push(target(0,4.65+(isHeart?.18:0),side*1.72,side===1?0:Math.PI));
  }
  return spots;
}

const byHeight = (a,b)=>a.position.y-b.position.y || a.position.x-b.position.x || a.position.z-b.position.z;
const formations = {
  tree:treeLayout().sort(byHeight),
  heart:solidLayout(heartOutline(),true).sort(byHeight),
  star:solidLayout(starOutline(),false).sort(byHeight)
};

function assignOrnaments(){
  const hanging=formations.tree.map((spot,i)=>i);
  if(Object.values(formations).some(layout=>layout.length!==memes.length) ||
    ['key','image','source'].some(field=>new Set(memes.map(m=>m[field])).size!==hanging.length)){
    throw new Error('Every hanger needs a unique gallery image');
  }
  // Order the front-facing hangers first so the two reference poses are easy to find.
  const indices=new Map();
  const available=new Set(memes.map((_,i)=>i));
  for(const [key,x,y] of [
    ['rest',-.96,3.6], ['grin',1.28,3.62], ['wink',0,8.51],
    ['love',.2,2.21], ['smirk',-.7,5.1], ['rub',.9,5.1],
    ['push',.15,4.2], ['wave',1.8,4.1], ['peek',-1.2,2.6],
    ['peace',-2,2.15], ['tease',1.88,2.24], ['laugh',0,1],
    ['twist',-1.1,1.1], ['victory',1.5,1.1], ['jump',.1,6.9],
    ['shades',2.4,1.45], ['stand',-2.6,1.23], ['night',.52,5.94],
    ['angry',-.43,2.93], ['stance',-1.5,4.23], ['blushnap',2.32,3.1]
  ]){
    const score=i=>{
      const p=formations.tree[i].position;
      return (p.x-x)**2+3.5*(p.y-y)**2-.38*p.z;
    };
    const slot=hanging.filter(i=>!indices.has(i)).sort((a,b)=>score(a)-score(b))[0];
    const index=memes.findIndex(m=>m.key===key);
    if(!available.delete(index))throw new Error('Invalid featured pose '+key);
    indices.set(slot,index);
  }
  // Distribute the new portraits along the entire spiral rather than bunching them at the top.
  const pool=[...available], shuffle=random(16206);
  for(let i=pool.length-1;i>0;i--){
    const j=Math.floor(shuffle()*(i+1));
    [pool[i],pool[j]]=[pool[j],pool[i]];
  }
  const remaining=pool.values();
  for(const i of hanging)if(!indices.has(i))indices.set(i,remaining.next().value);
  return hanging.map(i=>indices.get(i));
}

export function createMosaic(parent){
  const randomize=random(3675);
  const assignments=assignOrnaments();
  const hangingPoses=formations.tree.map(spot=>{
    const position=spot.anchor.clone();
    position.y-=hangerDrop;
    return {...spot,position,attachment:1};
  });
  const entries=hangingPoses.map((spot,i)=>({
    memeIndex:assignments[i], position:spot.position.clone(), formScale:spot.scale,
    scale:.66+randomize()*.064+(assignments[i]<2?.055:0),
    attachment:1, roll:0, delay:randomize()*.22, tapped:-2000,
    burst:new T.Vector3((randomize()-.5)*7,(randomize()-.34)*6,(randomize()-.5)*8)
  }));
  const meshes=[];
  const ready=Promise.all(entries.map(async tile=>{
    const sprite=await ornament(memes[tile.memeIndex]);
    sprite.userData.tile=tile;
    meshes.push(sprite);
    parent.add(sprite);
  }));
  function draw(now,reduced){
    for(const sprite of meshes){
      const {tile,shape}=sprite.userData;
      const t=now-tile.tapped;
      const jump=t<680&&!reduced?Math.sin(t*.014)*(1-t/680)**2:0;
      const scale=tile.formScale*tile.scale;
      // Sprite planes face the lens. The cap stays attached to the same pixel around the tree.
      sprite.center.lerpVectors(shape.center,shape.hook,tile.attachment);
      sprite.position.copy(tile.position);
      sprite.material.rotation=tile.roll+jump*.36+(tile.swing||0);
      sprite.scale.set(shape.width*scale,shape.height*scale/parent.scale.y,1);
    }
  }
  return {entries,layouts:{...formations,tree:hangingPoses},meshes,ready,draw};
}
