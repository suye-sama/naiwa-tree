import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { poses } from './poses.js';

const skin=0xfab530, belly=0xffd597, brown=0x62401f;
const black=0x0d0c08, green=0x77a64d, mouth=0x482019;
const round=new T.SphereGeometry(1,16,12);
const small=new T.SphereGeometry(1,10,7);
const box=new RoundedBoxGeometry(1,1,1,2,.1);
box.setIndex(Array.from({length:box.attributes.position.count},(_,index)=>index));
const hoop=new T.TorusGeometry(1,.075,6,24);
const up=new T.Vector3(0,1,0);
const profile=new T.SplineCurve([
  [0,-.395],[.15,-.37],[.265,-.30],[.347,-.20],[.383,-.065],
  [.375,.055],[.314,.18],[.238,.29],[.20,.414],[.18,.55],
  [.147,.618],[.089,.665],[0,.685]
].map(p=>new T.Vector2(...p))).getPoints(52);

// The face sits slightly forward of the shoulders. The belly is part of the skin.
function body() {
  const geometry=new T.LatheGeometry(profile,44);
  geometry.deleteAttribute('uv');
  const vertices=geometry.attributes.position;
  const colors=[];
  const yellow=new T.Color(skin), cream=new T.Color(belly);
  const tint=new T.Color();
  for(let i=0;i<vertices.count;i++) {
    const x=vertices.getX(i), y=vertices.getY(i), z=vertices.getZ(i);
    const face=T.MathUtils.smoothstep(y,.16,.62);
    vertices.setZ(i,z*.94+face*.075);
    const edge=Math.hypot(Math.atan2(x,z)/1.085,(y+.015)/.285);
    tint.copy(cream).lerp(yellow,T.MathUtils.smoothstep(edge,.91,1.09));
    colors.push(...tint.toArray());
  }
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  geometry.computeVertexNormals();
  // The lathe has two coincident edges along the front of the belly.
  const normals=geometry.attributes.normal;
  const seam=normals.count-profile.length;
  for(let i=0;i<profile.length;i++){
    const n=new T.Vector3().fromBufferAttribute(normals,i);
    n.add(new T.Vector3().fromBufferAttribute(normals,i+seam)).normalize();
    normals.setXYZ(i,n.x,n.y,n.z);
    normals.setXYZ(i+seam,n.x,n.y,n.z);
  }
  return geometry;
}
const torso=body();

// Follow the curved face so even a very thin smirk stays visible from the side.
function cheek(x,y,offset=.004){
  const i=profile.findIndex(p=>p.y>=y);
  const a=profile[i-1],b=profile[i];
  const radius=T.MathUtils.lerp(a.x,b.x,(y-a.y)/(b.y-a.y));
  return [x,y,.94*Math.sqrt(Math.max(0,radius*radius-x*x))+.075*T.MathUtils.smoothstep(y,.16,.62)+offset];
}

// gaze, vertical glance, lift of the right corner, upper lid coverage
const looks={
  rest:[-.006,-.004,0,0], push:[.013,.003,.009,0],
  chin:[-.016,.004,-.004,0], inspect:[-.013,-.015,0,0],
  point:[.019,.001,.013,.06], thumb:[-.013,-.006,-.015,.21],
  rub:[.016,.002,.019,.28], cross:[-.016,.001,.016,.32],
  peek:[-.019,0,-.019,.03], tilt:[.014,-.002,.019,.12],
  kiss:[.015,.003,.015,.19], lean:[.021,.002,-.011,.04],
  wave:[-.016,.005,-.017,.07], twist:[.014,.002,-.018,.24],
  fan:[-.019,.002,.016,.36], phone:[-.014,-.015,.019,.17],
  hips:[.017,.003,.011,.28], shades:[0,0,-.022,0],
  squat:[.018,.005,.022,.12], love:[.004,-.004,.008,0],
  read:[.002,-.016,.002,.11], selfie:[.014,-.008,.016,.16],
  hush:[.003,-.009,0,0], thumbs:[.001,.002,.012,.04],
  melon:[-.011,-.012,-.016,.08], balance:[.012,0,.019,.21],
  laptop:[.006,-.014,.001,.24], scratch:[-.012,.013,0,.02],
  shy:[.012,.006,-.005,.03], dance:[.017,.002,.015,.21],
  skirt:[.015,.002,.019,.06], call:[.021,0,.013,.21],
  slide:[-.017,.002,-.019,.24], angel:[0,0,0,0]
};

export function characterGeometry(key) {
  const pose=poses[key];
  const parts=[torso];
  function add(shape,color,position,scale,rotation=new T.Quaternion()){
    const geometry=shape.clone();
    geometry.deleteAttribute('uv');
    geometry.applyMatrix4(new T.Matrix4().compose(new T.Vector3(...position),rotation,new T.Vector3(...scale)));
    const tint=new T.Color(color);
    const colors=new Float32Array(geometry.attributes.position.count*3);
    for(let i=0;i<colors.length;i+=3)tint.toArray(colors,i);
    geometry.setAttribute('color',new T.BufferAttribute(colors,3));
    parts.push(geometry);
  }
  function ball(color,x,y,z,w,h=w,d=w,tilt=0){
    add(w<.065 ? small : round,color,[x,y,z],[w,h,d],new T.Quaternion().setFromEuler(new T.Euler(0,0,tilt)));
  }
  function segment(color,a,b,radius){
    const start=new T.Vector3(...a), end=new T.Vector3(...b);
    const direction=end.clone().sub(start);
    const length=direction.length();
    const rotation=new T.Quaternion().setFromUnitVectors(up,direction.normalize());
    add(small,color,start.lerp(end,.5).toArray(),[radius,length*.5+radius*.52,radius],rotation);
  }
  function line(color,points,width){
    const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
    const geometry=new T.TubeGeometry(path,10,width,6);
    add(geometry,color,[0,0,0],[1,1,1]);
    geometry.dispose();
  }
  function limb(joints,radii){
    const curve=new T.CatmullRomCurve3(joints.map(p=>new T.Vector3(...p)));
    const steps=14;
    const tube=new T.TubeGeometry(curve,steps,1,12);
    const vertices=tube.attributes.position;
    const normal=tube.attributes.normal;
    const center=new T.Vector3();
    for(let i=0;i<=steps;i++){
      const t=i/steps;
      curve.getPointAt(t,center);
      const radius=t<.5 ? T.MathUtils.lerp(radii[0],radii[1],2*t)
        : T.MathUtils.lerp(radii[1],radii[2],2*t-1);
      for(let j=0;j<=12;j++){
        const v=i*13+j;
        vertices.setXYZ(v,center.x+radius*normal.getX(v),center.y+radius*normal.getY(v),center.z+radius*normal.getZ(v));
      }
    }
    tube.computeVertexNormals();
    add(tube,skin,[0,0,0],[1,1,1]);
    tube.dispose();
  }

  const {expression}=pose;
  const [glance,vertical,curl,lid]=looks[key]??[0,-.002,.003,0];
  const angry=expression==='angry', laugh=expression==='laugh';
  const wide=expression==='gasp', wink=expression==='wink';
  const grin=['rub','thumbs','skirt','fan','squat'].includes(key);
  const sad=expression==='sad'||key==='forehead';
  for(const side of [-1,1]){
    const x=side*.107;
    if(expression==='closed'||laugh||(wink&&side===1)){
      const bend=laugh||wink?.022:-.010;
      line(mouth,[cheek(x-.048,.535),cheek(x,.535+bend),cheek(x+.048,.535)],laugh?.012:.008);
      continue;
    }
    const y=.538+(side*curl*.14);
    const z=cheek(x,y,-.002)[2];
    const radius=wide?.059:.054;
    const dx=glance*.81-side*.006;
    const dy=vertical-(sad?.009:0);
    const pupil=wide?.025:.031;
    const facing=new T.Quaternion().setFromAxisAngle(up,side*.47);
    function eyePart(shape,tint,offset,scale,rotation=facing){
      const center=new T.Vector3(...offset).applyQuaternion(facing);
      add(shape,tint,[x+center.x,y+center.y,z+center.z],scale,rotation);
    }
    eyePart(round,green,[0,0,0],[radius,radius,.026]);
    eyePart(round,black,[dx,dy,.019],[pupil,pupil*1.08,.010]);
    eyePart(small,0xfff9e9,[dx-.009,dy+.013,.028],[.0035,.0035,.0035]);
    if(lid||angry||sad){
      const coverage=angry?.32:sad?.35:lid+side*curl*3;
      const cap=new T.SphereGeometry(1,18,8,0,Math.PI*2,0,Math.acos(.63-coverage*1.22));
      const rotation=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),angry?side*.49:sad?-side*.4:curl*6);
      eyePart(cap,skin,[0,0,0],[radius+.010,radius+.010,.045],rotation.premultiply(facing));
      cap.dispose();
    }
  }

  const width=laugh?.131:wide?.049:grin?.121:wink?.098:expression==='quiet'?.081:.097;
  const bend=laugh?.033:grin?.031:sad||angry?-.016:wide?0:expression==='quiet'?.001:.013;
  const depth=laugh?.105:grin?.042:wink?.058:wide?.058:.009;
  const lip=u=>.434+bend*u*u+curl*(u+.32*u*u*u);
  // A tapered mouth with a raised corner, plus recessed teeth on the wider grins.
  function band(color,lo,hi,offset){
    const positions=[], indices=[];
    for(let i=0;i<=24;i++){
      const u=i/12-1;
      const h=depth*Math.pow(Math.max(0,1-u*u),wide?.48:.72);
      for(const fraction of [lo,hi]){
        positions.push(...cheek(u*width,lip(u)-h*fraction,offset));
      }
      const j=i*2;
      if(i>0)indices.push(j-2,j-1,j,j,j-1,j+1);
    }
    const strip=new T.BufferGeometry();
    strip.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    strip.setIndex(indices);
    strip.computeVertexNormals();
    add(strip,color,[0,0,0],[1,1,1]);
    strip.dispose();
  }
  band(mouth,0,1,.005);
  if(laugh||grin)band(0xfff9e4,.075,grin?.69:.31,.007);
  if(laugh||wink||grin||wide){
    line(mouth,Array.from({length:7},(_,i)=>cheek(width*(i/3-1),lip(i/3-1),.006)),.005);
    if(laugh)band(0xcb5753,.77,.98,.007);
    if(wink)ball(0xf58581,.015,.38,.258,.049,.054,.015,-.25);
  }else{
    line(mouth,Array.from({length:7},(_,i)=>cheek(width*(i/3-1),lip(i/3-1)-.004,.005)),.005);
  }

  for(const [i,side] of [-1,1].entries()){
    const mirror=([x,y,z])=>[side*x,y,z];
    const [elbow,hand]=pose.arms[i].map(mirror);
    const shoulder=[side*.21,.19,.02];
    ball(skin,...shoulder,.085);
    limb([shoulder,elbow,hand],[.085,.073,.046]);
    const [x,y,z]=hand;
    const thumb=key==='thumbs'||(key==='thumb'&&side===1);
    const fist=thumb||key==='box'||key==='fist';
    const palm=key==='box'?0xc93934:brown;
    const size=key==='thumb'&&side===1?.099:key==='box'?.091:.061;
    ball(palm,x,y,z,size,size*1.12,size*.86);
    const raised=y>elbow[1];
    if(thumb)segment(brown,hand,[x-side*.022,y+size*1.97,z+.022],size*.37);
    if(key==='point'&&side===1)segment(brown,hand,[x+.17,y+.073,z],.021);
    if(key==='hush'&&side===1)segment(brown,hand,[.01,.453,.251],.019);
    if(key==='peace'||key==='signs'){
      const direction=key==='signs'&&side<0?-1:1;
      for(const offset of [-.035,.035])segment(brown,hand,[x+offset,y+direction*.14,z+.005],.017);
    }else if(!fist){
      for(let finger=-1;finger<=1;finger++){
        const length=.083-.012*Math.abs(finger);
        const spread=finger*.031;
        if(Math.abs(x)<.24){
          ball(brown,x-side*.038,y+spread,z+.014,length*.71,.019,.029);
        }else{
          ball(brown,x+spread,y+(raised?.042:-.042),z+.012,.019,length*.68,.027);
        }
      }
    }
    const [knee,ankle]=pose.legs[i].map(mirror);
    limb([[side*.144,-.245,.003],knee,ankle],[.13,.091,.045]);
    const [fx,fy,fz]=ankle;
    const lifted=fy>-.1;
    ball(brown,fx+side*.015,fy-.008,fz+.044,.078,lifted?.13:.043,lifted?.06:.126);
    for(let toe=-1;toe<=1;toe++){
      ball(brown,fx+side*.015+toe*.042,fy+(lifted?.083:-.014),fz+(lifted?.081:.138),.034,.03,.05);
    }
  }

  if(key==='love'||key==='kiss'){
    const x=key==='kiss'?.59:0, y=key==='kiss'?.32:.014;
    const size=key==='kiss'?.065:.127;
    for(const side of [-1,1])ball(0xf02d47,x+side*size*.51,y,.433,size*.88,size*1.34,size*.53,-side*.66);
  }
  if(key==='umbrella'){
    line(brown,[[-.29,.08,.41],[-.29,.5,.41],[-.29,.826,.41]],.014);
    const canopy=new T.SphereGeometry(.54,24,8,0,Math.PI*2,0,Math.PI/2);
    add(canopy,0x335691,[-.29,.747,.33],[1,.39,1]);
    canopy.dispose();
  }
  if(key==='angel'){
    for(const side of [-1,1]){
      for(let i=0;i<3;i++)ball(0xfff5df,side*.415,.215-i*.095,-.12,.212-i*.02,.063,.052,side*(.6-i*.2));
    }
    add(hoop,0xffc152,[0,.78,.05],[.17,.17,.17],new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),Math.PI/2));
  }
  if(key==='shades'){
    for(const side of [-1,1])ball(0x181725,side*.098,.525,.222,.091,.064,.034);
    segment(black,[-.079,.54,.226],[.079,.54,.226],.015);
  }
  if(key==='skirt'){
    const skirt=new T.CylinderGeometry(.366,.46,.21,24);
    add(skirt,0x273250,[0,-.225,0],[1,1,.96]);
    skirt.dispose();
    for(const side of [-1,1])ball(0xe55065,.048*side,.268,.231,.063,.04,.036);
  }
  if(key==='orb'||key==='melon'){
    const melon=key==='melon';
    ball(melon?0x2a8c42:0x46efb1,0,-.01,.432,.19,.178,.177);
    if(melon)for(const x of [-.105,0,.105])line(0x14562d,[[x*.6,.146,.488],[x,0,.61-x*x*3],[x*.6,-.16,.49]],.013);
  }
  if(key==='milk'){
    add(box,0x3586ca,[0,.01,.416],[.25,.36,.18]);
    add(box,0xffffff,[0,.07,.423],[.255,.11,.19]);
    segment(0xf6484a,[.05,.175,.42],[.09,.29,.41],.014);
  }
  if(key==='read'||key==='laptop'){
    if(key==='read'){
      for(const side of [-1,1])add(box,0xd58c34,[side*.115,.035,.441],[.237,.29,.032],
        new T.Quaternion().setFromAxisAngle(up,side*.35));
    }else{
      add(box,0x506379,[0,-.285,.43],[.68,.031,.31]);
      add(box,0x213041,[0,-.105,.57],[.68,.37,.027]);
    }
  }
  if(['phone','selfie','call'].includes(key)){
    const hand=key==='selfie'?pose.arms[1][1]:pose.arms[0][1];
    const x=key==='selfie'?hand[0]:-hand[0];
    add(box,key==='selfie'?0xe4e5e0:0x262332,[x,hand[1]+.076,hand[2]+.04],[.13,.235,.032]);
    ball(black,x-.032,hand[1]+.153,hand[2]+.058,.017);
  }
  if(key==='bag'){
    add(box,0x884427,[-.36,-.463,.14],[.28,.24,.19]);
    add(hoop,brown,[-.36,-.347,.14],[.083,.09,.083]);
  }
  if(key==='fan'){
    for(let i=-4;i<=4;i++){
      const angle=i*.24;
      ball(i%2?0xcd5033:0xffc964,.30+.138*Math.sin(angle),.15+.138*Math.cos(angle),.46,.05,.155,.018,-angle);
    }
  }
  const geometry=mergeGeometries(parts);
  for(const part of parts)if(part!==torso)part.dispose();
  geometry.applyQuaternion(new T.Quaternion().setFromEuler(new T.Euler(pose.pitch,pose.turn,pose.lean,'ZXY')));
  return geometry;
}
