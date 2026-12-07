import * as T from 'three';
import shy from '../dist/assets/shy.webp';
import laugh from '../dist/assets/laugh.webp';
import cheer from '../dist/assets/cheer.webp';
import wave from '../dist/assets/wave.webp';
import angel from '../dist/assets/angel.webp';
import dance from '../dist/assets/dance.webp';
import pink from '../dist/assets/pink.webp';
import shades from '../dist/assets/shades.webp';
import purple from '../dist/assets/purple.webp';
import huh from '../dist/assets/huh.webp';
import sleepy from '../dist/assets/sleepy.webp';
import skirt from '../dist/assets/skirt.webp';
import tongue from '../dist/assets/tongue.webp';
import thought from '../dist/assets/thought.webp';
import { random } from './models.js';

// Local poster frames and animations from https://naiwahub.com/zh/memes?format=animated
export const memes = [
  ['shy','捧脸奶蛙',shy,0xf4bc75], ['pink','委屈奶蛙',pink,0xf581b7],
  ['wave','摇摆奶蛙',wave,0x83d8bd], ['purple','紫宝石奶蛙',purple,0xac90fa],
  ['laugh','大笑奶蛙',laugh,0xfcd37b], ['shades','墨镜奶蛙',shades,0x76c7f4],
  ['angel','天使奶蛙',angel,0xf6ded0], ['sleepy','睡帽奶蛋',sleepy,0xfbdc7d],
  ['cheer','点赞奶蛙',cheer,0x8be0c2], ['skirt','百褶裙奶蛙',skirt,0xb5a5ff],
  ['dance','跳舞奶蛙',dance,0xf2a370], ['huh','疑惑奶蛙',huh,0x97d6e9],
  ['tongue','吐舌奶蛙',tongue,0xff9d91], ['thought','思考奶蛙',thought,0xf5c18e]
].map(([key,name,image,edge])=>({key,name,image,edge}));

const turn = Math.PI*2;
export const formationNames = { tree:'圣诞树', heart:'爱心', star:'星星' };
const treePoint = (y,radius,a) => target(Math.cos(a)*radius,y,Math.sin(a)*radius,Math.PI/2-a);
function target(x,y,z,yaw) {
  return { position:new T.Vector3(x,y,z), rotation:new T.Quaternion().setFromEuler(new T.Euler(0,yaw,0)) };
}
function treeLayout() {
  const crown = [treePoint(8.93,0,Math.PI/2)];
  const tiers = [
    [.63,3.54,27],[1.52,3.30,25],[2.43,2.81,22],[3.34,2.24,19],[4.25,1.94,16],
    [5.16,1.55,14],[6.07,1.14,11],[6.99,.77,8],[7.93,.44,5]
  ];
  for(const [row,[y,radius,count]] of tiers.entries()) {
    for(let i=0;i<count;i++){
      const angle=turn*(i+.5*(row%2))/count + row*.22;
      const taper=radius*(1+.035*Math.cos(5*angle));
      crown.push(treePoint(y+.09*Math.sin(3*angle+row),taper,angle));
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
      const outward=Math.atan2(p.x*.38, z || 0.04);
      spots.push(target(p.x,p.y+4.65,z,outward));
    }
  }
  band(38,1,0,.2);
  for(const side of [1,-1]){
    band(25,.91,side*1.05,side===1?.23:.7);
    band(19,.65,side*1.56,.6);
    band(10,.34,side*1.88,.32);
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

function makeBadgeGeometry() {
  const face=new T.Shape();
  for(let i=0;i<40;i++){
    const x=Math.cos(turn*i/40), y=Math.sin(turn*i/40);
    const u=.439*Math.sign(x)*Math.abs(x)**.72, v=.439*Math.sign(y)*Math.abs(y)**.72;
    if(i===0)face.moveTo(u,v);else face.lineTo(u,v);
  }
  face.closePath();
  const UVGenerator={
    generateTopUV(_geo, vertices, ia, ib, ic) {
      return [ia,ib,ic].map(i=>new T.Vector2(.5+vertices[i*3]*(vertices[i*3+2]<.075?-1:1),.5+vertices[i*3+1]));
    },
    generateSideWallUV:T.ExtrudeGeometry.WorldUVGenerator?.generateSideWallUV ??
      (()=>[new T.Vector2(),new T.Vector2(),new T.Vector2(),new T.Vector2()])
  };
  return new T.ExtrudeGeometry(face,{
    depth:.15,bevelEnabled:true,bevelSegments:2,bevelThickness:.055,bevelSize:.044,steps:1,UVGenerator
  }).translate(0,0,-.075);
}

export function createMosaic(parent){
  const randomize=random(3675), loader=new T.TextureLoader(), geometry=makeBadgeGeometry();
  const entries = formations.tree.map((spot,i)=>{
    const memeIndex=(i*9+Math.floor(randomize()*memes.length))%memes.length;
    return {
      memeIndex, position:spot.position.clone(), rotation:spot.rotation.clone(),
      scale:.83+randomize()*.17, seed:randomize(), delay:randomize()*.22, tapped:-2000,
      burst:new T.Vector3((randomize()-.5)*7,(randomize()-.34)*6,(randomize()-.5)*8),
      axis:new T.Vector3(randomize()-.5,randomize()-.5,randomize()-.5).normalize()
    };
  });
  const batches=memes.map((m,memeIndex)=>{
    const items=entries.filter(item=>item.memeIndex===memeIndex);
    const map=loader.load(m.image,texture=>{
      const aspect=texture.image.width/texture.image.height;
      texture.repeat.set(Math.min(1,1/aspect),Math.min(1,aspect));
      texture.offset.set((1-texture.repeat.x)/2,(1-texture.repeat.y)/2);
    });
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
    const image=new T.MeshStandardMaterial({
      map,emissiveMap:map,emissive:0xbfac94,emissiveIntensity:.55,roughness:.63
    });
    const rim=new T.MeshStandardMaterial({
      color:m.edge,emissive:m.edge,emissiveIntensity:.13,roughness:.35,metalness:.42
    });
    const mesh=new T.InstancedMesh(geometry,[image,rim],items.length);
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
