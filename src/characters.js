import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const round = new T.SphereGeometry(1, 14, 10);
const fine = new T.SphereGeometry(1, 10, 7);
const cap = new T.ConeGeometry(1, 1, 16);
const halo = new T.TorusGeometry(1, .10, 7, 24);
const crystal = new T.OctahedronGeometry(1);
const zAxis = new T.Vector3(0, 0, 1);
const yAxis = new T.Vector3(0, 1, 0);
const bodyProfile = [
  [0,-.54],[.14,-.53],[.26,-.50],[.36,-.43],[.42,-.32],[.445,-.19],
  [.438,-.07],[.395,.03],[.333,.14],[.316,.28],[.296,.41],[.252,.51],[.17,.565],[.08,.584],[0,.594]
];
const body = new T.LatheGeometry(bodyProfile.map(([r,y])=>new T.Vector2(r,y)),24);
const cream = 0xffeabb;
const pupil = 0x130f14;
const iris = 0x718253;
const mouth = 0x613523;
const gold = 0xfbd087;

export function characterGeometry(key) {
  const parts=[];
  const skin=key==='pink'?0xf095b5:key==='purple'?0xf8c256:key==='sleepy'?0xffd77a:0xf9cc58;
  const cheeks=key==='pink'?0xec6181:0xf0a449;

  function add(shape,color,position,scale,rotation = new T.Quaternion()) {
    const g=shape.clone().applyMatrix4(new T.Matrix4().compose(
      new T.Vector3(...position),rotation,new T.Vector3(...scale)
    ));
    const tint=new T.Color(color);
    const colors=new Float32Array(g.attributes.position.count*3);
    for(let i=0;i<colors.length;i+=3){colors[i]=tint.r;colors[i+1]=tint.g;colors[i+2]=tint.b}
    g.setAttribute('color',new T.BufferAttribute(colors,3));
    parts.push(g);
  }
  function ball(color,x,y,z,w,h,d,lean=0,shape=round){
    add(shape,color,[x,y,z],[w,h,d],new T.Quaternion().setFromAxisAngle(zAxis,lean));
  }
  function limb(color,a,b,width,depth=width){
    const start=new T.Vector3(...a),end=new T.Vector3(...b);
    const axis=end.clone().sub(start);
    const center=start.clone().lerp(end,.5).toArray();
    add(fine,color,center,[width,axis.length()*.65,depth],new T.Quaternion().setFromUnitVectors(yAxis,axis.normalize()));
  }
  function line(color,points,width){
    const c=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
    const tube=new T.TubeGeometry(c,12,width,6,false);
    add(tube,color,[0,0,0],[1,1,1]);tube.dispose();
  }
  function scarf(color){
    add(halo,color,[0,.005,-.012],[.375,.278,.44],new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),Math.PI/2-.13));
    limb(color,[.18,.035,.276],[.27,-.25,.36],.064,.043);
    limb(color,[.18,.035,.276],[.108,-.196,.381],.062,.038);
    ball(color,.174,.024,.336,.091,.073,.065);
  }

  add(body,skin,[0,0,0],[1,1,.815]);
  ball(cream,0,-.197,.226,.336,.298,.151);
  for (const side of [-1,1]) {
    const x=side*.218;
    const eyeY=key==='huh'&&side===1?.32:.374;
    ball(skin,x,eyeY,.155,.137,.149,.13);
    if(key==='shades'){
      ball(0x231d2d,x,eyeY,.272,.121,.077,.037,side*.105);
      ball(0x637289,x-.022,eyeY+.023,.303,.041,.013,.006,.48,fine);
    }else if(key==='sleepy'){
      line(mouth,[[x-.079,eyeY-.006,.277],[x,eyeY-.033,.293],[x+.079,eyeY-.006,.277]],.012);
    }else{
      ball(iris,x,eyeY,.255,.102,.107,.052);
      ball(pupil,x+side*.008,eyeY+.006,.289,.077,.085,.031);
      ball(0xfff9e4,x-.021,eyeY+.04,.312,.021,.022,.007,0,fine);
      ball(0xf3bb89,x+.031,eyeY-.024,.316,.008,.008,.004,0,fine);
    }
    ball(cheeks,side*.239,.194,.235,.08,.033,.034,side*.31,fine);
    ball(skin,side*.213,-.483,.108,.154,.08,.185,side*.10);
  }
  if(key==='shades')line(0x292435,[[-.14,.384,.293],[0,.413,.302],[.14,.384,.293]],.019);

  if(['laugh','pink','tongue'].includes(key)){
    ball(mouth,0,.191,.274,key==='pink'?.133:.121,key==='tongue'?.051:.092,.039);
    ball(0xf27e79,0,key==='tongue'?.128:.155,.309,.076,key==='tongue'?.061:.033,key==='tongue'?.058:.018);
  }else{
    line(mouth,[[-.102,.223,.267],[-.056,.204,.286],[.009,.199,.29],[.064,.206,.285],[.107, key==='huh'?.196:.225,.267]],.011);
  }

  const arms = {
    shy:[[.333,.176,.296],[.33,.161,.307]],
    cheer:[[.38,.104,.214],[.417,-.193,.102]],
    wave:[[.53,.125,.134],[.48,.024,.203]],
    dance:[[.50,.429,.066],[.42,-.146,.195]],
    angel:[[.061,.078,.418],[.061,.078,.418]],
    thought:[[.043,.187,.317],[.415,-.19,.154]],
    purple:[[.47,.26,.112],[.495,.21,.102]],
    skirt:[[.53,.06,.115],[.51,.117,.12]]
  };
  const ends=arms[key]||[[.388,-.154,.188],[.388,-.154,.188]];
  for (const [i,side] of [-1,1].entries()) {
    const p=ends[i], hand=[p[0]*side,p[1],p[2]];
    const elbow=[side*.422,Math.min(.015,p[1]-.06),.078];
    limb(skin,[side*.306,.057,.04],elbow,.086);
    limb(skin,elbow,hand,.077);
    ball(skin,...hand,.082,.081,.067,side*.17,fine);
    if(key==='pink'){
      limb(0x7ec6ef,[side*.226,.272,.286],[side*.222,.143,.294],.027,.018);
      ball(0xa7e8fb,side*.225,.132,.305,.032,.043,.019,side*.12,fine);
    }
  }

  if(key==='cheer'){
    limb(skin,[-.388,.113,.228],[-.409,.255,.228],.04,.034);
  }
  if(key==='angel'){
    for(const side of [-1,1]){
      for(let i=0;i<3;i++)ball(0xffeed9,side*(.412+i*.055),.221-i*.127,-.157,.241-i*.022,.075,.064,side*(.51+i*.17));
    }
    add(halo,gold,[0,.697,.003],[.18,.18,.18],new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),Math.PI/2-.16));
  }
  if(key==='sleepy'){
    add(cap,0x92a1ea,[-.071,.625,-.013],[.238,.322,.205],new T.Quaternion().setFromAxisAngle(zAxis,.37));
    ball(0xffefd2,-.1,.492,.003,.247,.054,.203,.10);
    ball(0xffefd2,-.128,.785,-.014,.054,.055,.052);
    ball(0xfff1de,.211,-.212,.335,.175,.129,.093,.23);
  }
  if(key==='shy'||key==='cheer'){
    add(cap,0xc4385d,[.03,.59,-.083],[.211,.323,.17],new T.Quaternion().setFromAxisAngle(zAxis,.46));
    ball(0xffeed9,.067,.466,-.072,.213,.044,.174,.20);
    ball(0xffeed9,-.037,.747,-.081,.051,.053,.051);
  }
  if(key==='purple'||key==='skirt'){
    const jewel=key==='purple'?0x9a65cf:0x6e78a0;
    const skirt=new T.CylinderGeometry(.326,.439,.242,20,1,true);
    add(skirt,jewel,[0,-.216,0],[1,1,.88]);skirt.dispose();
    if(key==='purple'){
      scarf(jewel);
      for(const x of [-.14,0,.14])add(crystal,x===0?0x9df3ed:gold,[x,.565- Math.abs(x)*.27,.243],[.055,.086,.043]);
      line(gold,[[-.194,.552,.181],[0,.578,.241],[.194,.552,.181]],.017);
    }else{
      ball(0xfff0df,0,.019,.301,.168,.107,.076);
      ball(0xc2668c,-.056,.018,.36,.078,.042,.04,-.36);
      ball(0xc2668c,.056,.018,.36,.078,.042,.04,.36);
      ball(0xb74472,0,.016,.39,.031,.036,.028);
    }
  }
  if(key==='wave')scarf(0x55a995);
  if(key==='dance')scarf(0xd5729c);

  const needsUniform=parts.some(g=>!g.index);
  const uniform=needsUniform?parts.map(g=>g.index?g.toNonIndexed():g):parts;
  const result=mergeGeometries(uniform);
  uniform.forEach((g,i)=>{if(g!==parts[i])g.dispose()});
  parts.forEach(g=>g.dispose());
  return result;
}
