import * as T from 'three';
import shy from '../dist/assets/shy.webp';
import wave from '../dist/assets/wave.webp';
import angel from '../dist/assets/angel.webp';
import dance from '../dist/assets/dance.webp';
import pink from '../dist/assets/pink.webp';
import shades from '../dist/assets/shades.webp';
import purple from '../dist/assets/purple.webp';
import huh from '../dist/assets/huh.webp';
import skirt from '../dist/assets/skirt.webp';
import tongue from '../dist/assets/tongue.webp';
import thought from '../dist/assets/thought.webp';
import { random } from './models.js';
import { characterGeometry } from './characters.js';
import { makeCharacterMaterial } from './character-material.js';

// Local poster frames and animations from https://naiwahub.com/zh/memes?format=animated
export const memes = [
  ['shy','捧脸奶蛙',shy], ['pink','委屈奶蛙',pink],
  ['wave','摇摆奶蛙',wave], ['purple','紫宝石奶蛙',purple],
  ['laugh','凝视奶蛙'], ['shades','墨镜奶蛙',shades],
  ['angel','天使奶蛙',angel], ['sleepy','睡帽奶蛋'],
  ['cheer','点赞奶蛙'], ['skirt','百褶裙奶蛙',skirt],
  ['dance','跳舞奶蛙',dance], ['huh','疑惑奶蛙',huh],
  ['tongue','吐舌奶蛙',tongue], ['thought','思考奶蛙',thought],
  ['lean','窗边奶蛙'], ['bellylaugh','捧腹大笑'], ['foot','抬脚奶蛙']
].map(([key,name,image])=>({key,name,image:image||'assets/references/'+key+'.png'}));

const turn = Math.PI*2;
export const formationNames = { tree:'圣诞树', heart:'爱心', star:'星星' };
const treePoint = (y,radius,a,lean=0) => target(Math.cos(a)*radius,y,Math.sin(a)*radius,Math.PI/2-a,lean);
function target(x,y,z,yaw,lean=0) {
  return { position:new T.Vector3(x,y,z), rotation:new T.Quaternion().setFromEuler(new T.Euler(0,yaw,lean,'YXZ')) };
}
function treeLayout() {
  const crown = [treePoint(8.51,0,Math.PI/2)];
  // Each tier starts with a wide skirt and narrows before the next skirt begins.
  const tiers = [
    [1.27,3.57,21],[1.98,2.66,17],[2.61,1.67,13],
    [3.22,2.72,15],[3.92,1.91,11],[4.55,1.16,8],
    [5.14,1.88,10],[5.84,1.17,7],[6.49,.66,5],
    [7.05,.97,5],[7.78,.45,3]
  ];
  for(const [row,[y,radius,count]] of tiers.entries()) {
    for(let i=0;i<count;i++){
      const angle=turn*(i+.5*(row%2))/count + row*.24;
      const branch=Math.cos(5*angle+row*.7);
      const spread=radius*(1+.056*branch);
      crown.push(treePoint(y-.16*branch,spread,angle,.10*Math.cos(3*angle+row)));
    }
  }
  for(let i=0;i<4;i++)crown.push(treePoint(.53,.39,turn*i/4+.13));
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
      const outward=Math.atan2(p.x*.38, z || 0.04);
      spots.push(target(p.x,p.y+4.65,z,outward));
    }
  }
  band(34,1,0,.2);
  for(const side of [1,-1]){
    band(19,.91,side*1.05,side===1?.23:.7);
    band(15,.65,side*1.56,.6);
    band(8,.34,side*1.88,.32);
    spots.push(target(0,4.65+(isHeart?.18:0),side*2.06,side===1?0:Math.PI));
  }
  return spots;
}

const tree = treeLayout();
const byHeight = (a,b)=>a.position.y-b.position.y || a.position.x-b.position.x || a.position.z-b.position.z;
export const formations = {
  tree:tree.sort(byHeight),
  heart:solidLayout(heartOutline(),true).sort(byHeight),
  star:solidLayout(starOutline(),false).sort(byHeight)
};
export const pieceCount = tree.length;

function referencePositions(){
  const pinned=new Map();
  const anchors=[
    ['laugh',0,8.51],
    ['sleepy',-.98,5.14],
    ['cheer',.96,5.14],
    ['lean',-1.18,3.92],
    ['foot',1.7,3.22],
    ['bellylaugh',.1,1.98]
  ];
  for(const [key,x,y] of anchors){
    let closest=-1,distance=Infinity;
    formations.tree.forEach(({position:p},i)=>{
      if(pinned.has(i)||p.z<-.01)return;
      const score=(p.x-x)**2+3.5*(p.y-y)**2-.21*p.z;
      if(score<distance){distance=score;closest=i}
    });
    if(closest>=0)pinned.set(closest,memes.findIndex(meme=>meme.key===key));
  }
  return pinned;
}

export function createMosaic(parent){
  const randomize=random(3675);
  const material=makeCharacterMaterial();
  const featured=referencePositions();
  const entries = formations.tree.map((spot,i)=>{
    const index=(i*9+Math.floor(randomize()*memes.length))%memes.length;
    const memeIndex=featured.get(i)??index;
    return {
      memeIndex, position:spot.position.clone(), rotation:spot.rotation.clone(),
      scale:.77+randomize()*.17+(featured.has(i)?.11:0), delay:randomize()*.22, tapped:-2000,
      burst:new T.Vector3((randomize()-.5)*7,(randomize()-.34)*6,(randomize()-.5)*8),
      axis:new T.Vector3(randomize()-.5,randomize()-.5,randomize()-.5).normalize()
    };
  });
  const batches=memes.map((m,memeIndex)=>{
    const items=entries.filter(item=>item.memeIndex===memeIndex);
    const mesh=new T.InstancedMesh(characterGeometry(m.key),material,items.length);
    mesh.castShadow=true;
    mesh.receiveShadow=true;
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    mesh.frustumCulled=false;
    // Raycasting uses this sphere even as instances travel between layouts.
    mesh.boundingSphere = new T.Sphere(new T.Vector3(0,4.5,0),13);
    mesh.userData.items=items;
    parent.add(mesh);
    return {mesh,items};
  });
  const object=new T.Object3D();
  function draw(now,reduced) {
    for (const {mesh,items} of batches) {
      items.forEach((tile,i)=>{
        const t = now-tile.tapped;
        const jump = t<680&&!reduced?Math.sin(t*.014)*(1-t/680)**2:0;
        object.position.copy(tile.position);object.position.y+=jump*.32;
        object.quaternion.copy(tile.rotation);object.rotateZ(jump*.45);
        object.scale.setScalar(tile.scale*(1+jump*.16));
        object.updateMatrix();mesh.setMatrixAt(i,object.matrix);
      });
      mesh.instanceMatrix.needsUpdate=true;
    }
  }
  draw(0,true);
  return {entries, meshes:batches.map(b=>b.mesh), draw};
}
