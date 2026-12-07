import * as T from 'three';
import shyImage from '../dist/assets/shy.webp';
import laughImage from '../dist/assets/laugh.webp';
import cheerImage from '../dist/assets/cheer.webp';
import waveImage from '../dist/assets/wave.webp';
import angelImage from '../dist/assets/angel.webp';
import danceImage from '../dist/assets/dance.webp';

// Traced around each character in its original Naiwa Hub preview frame.
const profiles = {
  shy: { image:shyImage, outline:[[9,319],[16,285],[30,253],[37,241],[23,223],[20,194],[31,172],[46,148],[58,116],[69,104],[81,103],[97,71],[119,40],[140,20],[168,10],[193,6],[224,9],[250,21],[276,41],[287,66],[297,86],[297,113],[291,144],[288,196],[289,241],[298,282],[306,319]] },
  laugh: { image:laughImage, outline:[[0,319],[0,250],[15,212],[30,166],[40,138],[56,111],[82,93],[111,80],[139,73],[168,72],[191,74],[224,85],[251,100],[268,116],[281,141],[288,169],[295,212],[307,250],[319,283],[319,319]] },
  cheer: { image:cheerImage, outline:[[34,319],[37,299],[17,288],[7,267],[7,247],[15,219],[35,194],[61,173],[76,163],[78,144],[84,137],[98,137],[111,108],[125,81],[137,49],[153,32],[175,19],[198,18],[224,26],[238,45],[246,63],[246,88],[245,122],[249,146],[262,175],[290,208],[307,246],[320,290],[319,319]] },
  wave: { image:waveImage, outline:[[32,319],[24,298],[20,263],[22,226],[23,192],[30,164],[42,141],[56,130],[80,116],[95,104],[102,83],[107,61],[112,43],[125,25],[146,17],[168,16],[188,23],[199,39],[205,66],[212,91],[224,112],[243,131],[255,149],[260,174],[261,198],[252,235],[253,275],[245,319]] },
  angel: { image:angelImage, outline:[[60,319],[65,297],[55,293],[46,280],[43,259],[53,240],[76,213],[82,194],[88,176],[104,175],[108,159],[114,148],[128,142],[127,121],[120,98],[116,81],[122,64],[140,52],[160,44],[182,44],[198,49],[216,63],[228,87],[239,116],[255,149],[261,144],[271,129],[290,128],[305,134],[319,151],[319,285],[306,286],[315,319]] },
  dance: { image:danceImage, outline:[[121,319],[116,287],[111,264],[106,232],[95,199],[87,175],[85,148],[94,128],[101,116],[88,104],[76,94],[70,80],[73,62],[88,44],[104,29],[118,28],[128,31],[143,28],[148,32],[163,22],[183,19],[198,32],[206,49],[210,62],[230,67],[247,81],[254,101],[259,128],[254,140],[243,157],[222,175],[208,183],[203,200],[195,223],[190,257],[187,286],[181,319],[170,319],[160,282],[151,249],[141,223],[135,255],[133,277],[130,304],[128,319]] }
};

const textureLoader = new T.TextureLoader();
const frontMaterials = new Map();
const backing = new T.MeshStandardMaterial({color:0xd5a14e,roughness:.5,metalness:.16});
const trim = new T.MeshStandardMaterial({color:0xe1a64e,roughness:.42,metalness:.30,side:T.DoubleSide});
const loopMetal = new T.MeshStandardMaterial({color:0xefbe6e,roughness:.31,metalness:.61});
const cache = new Map();

function curveOutline(points) {
  const perimeter = new T.CatmullRomCurve3(points.map(([x,y])=>new T.Vector3(x,y,0)),true,'centripetal');
  return perimeter.getSpacedPoints(104).slice(0,-1).map(p=>new T.Vector2(
    T.MathUtils.clamp(p.x,0,319.8),T.MathUtils.clamp(p.y,0,319.8)
  )).filter((p,i,array)=>!i||p.distanceToSquared(array[i-1])>.0001);
}

function distanceToEdge(x,y,outline){
  let distance=Infinity;
  for(let i=0;i<outline.length;i++){
    const a=outline[i],b=outline[(i+1)%outline.length],dx=b.x-a.x,dy=b.y-a.y;
    const t=T.MathUtils.clamp(((x-a.x)*dx+(y-a.y)*dy)/(dx*dx+dy*dy||1),0,1);
    distance=Math.min(distance,(x-a.x-t*dx)**2+(y-a.y-t*dy)**2);
  }
  return Math.sqrt(distance);
}

function orient(geo) {
  geo.computeVertexNormals();
  return geo;
}

function build(key) {
  const outline=curveOutline(profiles[key].outline);
  const tris=T.ShapeUtils.triangulateShape(outline,[]);
  const bounds=new T.Box2().setFromPoints(outline);
  const center=bounds.getCenter(new T.Vector2());
  const size=bounds.getSize(new T.Vector2());
  const scale=1.01/size.y;
  const height=(x,y,side)=>{
    const radius=T.MathUtils.clamp(distanceToEdge(x,y,outline)/(Math.min(size.x,size.y)*.33),0,1);
    return side*(.037+(side===1?.183:.194)*Math.sin(radius*Math.PI/2));
  };
  function shell(side){
    const positions=[],uvs=[],indices=[],at=new Map();
    const index=(x,y)=>{
      const id=Math.round(x*10000)+','+Math.round(y*10000);
      if(at.has(id))return at.get(id);
      const n=positions.length/3;
      positions.push((x-center.x)*scale,(center.y-y)*scale+.13,height(x,y,side));
      uvs.push(x/320,1-y/320);at.set(id,n);
      return n;
    };
    for(const vertices of tris){
      const [a,b,c]=vertices.map(i=>outline[i]);
      const n=6;
      const grid=[];
      for(let u=0;u<=n;u++){
        grid[u]=[];
        for(let v=0;v<=n-u;v++)grid[u][v]=index(a.x+(u*(b.x-a.x)+v*(c.x-a.x))/n,a.y+(u*(b.y-a.y)+v*(c.y-a.y))/n);
      }
      const outward=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
      const push=(i,j,k)=>side*outward<0?indices.push(i,j,k):indices.push(i,k,j);
      for(let u=0;u<n;u++)for(let v=0;v<n-u;v++){
        push(grid[u][v],grid[u+1][v],grid[u][v+1]);
        if(v<n-u-1)push(grid[u+1][v],grid[u+1][v+1],grid[u][v+1]);
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    geo.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));
    geo.setIndex(indices);
    return orient(geo);
  }
  const border=[],borderIndex=[];
  for(const p of outline){
    const x=(p.x-center.x)*scale,y=(center.y-p.y)*scale+.13;
    border.push(x,y,.037,x,y,-.037);
  }
  for(let i=0;i<outline.length;i++){
    const a=i*2,b=((i+1)%outline.length)*2;
    borderIndex.push(a,a+1,b,b,a+1,b+1);
  }
  const edge=new T.BufferGeometry();
  edge.setAttribute('position',new T.Float32BufferAttribute(border,3));edge.setIndex(borderIndex);
  const front=shell(1), back=shell(-1);
  return {front,back,edge:orient(edge)};
}

export function makePhotoFrog(key){
  if(!cache.has(key)){
    cache.set(key,build(key));
    const map=textureLoader.load(profiles[key].image);
    map.colorSpace=T.SRGBColorSpace;
    map.anisotropy=4;
    frontMaterials.set(key,new T.MeshStandardMaterial({
      map,emissiveMap:map,emissive:0xb5a07e,emissiveIntensity:.72,roughness:.72,metalness:0
    }));
  }
  const parts=cache.get(key);
  const model=new T.Group();
  model.add(new T.Mesh(parts.front,frontMaterials.get(key)),new T.Mesh(parts.back,backing),new T.Mesh(parts.edge,trim));
  const loop=new T.Mesh(new T.TorusGeometry(.063,.015,8,24),loopMetal);
  loop.position.y=.675;model.add(loop);
  const string=new T.Mesh(new T.CylinderGeometry(.008,.008,.23,7),loopMetal);
  string.position.set(0,.83,0);model.add(string);
  if(key==='angel'){
    const halo=new T.Mesh(new T.TorusGeometry(.155,.015,8,30),loopMetal);
    halo.rotation.x=1.02;halo.position.set(.09,.61,.13);model.add(halo);
  }
  return model;
}
