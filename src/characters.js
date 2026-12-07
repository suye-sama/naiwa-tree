import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { surfaceFinish } from './character-material.js';
import { random } from './models.js';

const round = new T.SphereGeometry(1, 22, 15);
const fine = new T.SphereGeometry(1, 14, 9);
const cap = new T.ConeGeometry(1, 1, 16);
const halo = new T.TorusGeometry(1, .10, 7, 24);
const crystal = new T.OctahedronGeometry(1);
const pillow = new RoundedBoxGeometry(.36,.32,.16,3,.058);
const rail = new T.CylinderGeometry(.022,.022,1,10);
const toe = 0x785636;
const zAxis = new T.Vector3(0, 0, 1);
const yAxis = new T.Vector3(0, 1, 0);
// Silhouettes follow the Naiwa Hub frames for the regular frog, the lankier
// costumed poses and the egg-shaped sleeping character.
const profiles = {
  frog:[[0,-.55],[.14,-.54],[.27,-.52],[.37,-.46],[.438,-.35],[.457,-.225],[.447,-.094],[.414,.028],[.352,.13],[.300,.238],[.281,.365],[.269,.450],[.227,.526],[.158,.566],[.079,.586],[0,.59]],
  tall:[[0,-.49],[.15,-.488],[.285,-.465],[.357,-.40],[.406,-.299],[.418,-.165],[.405,-.052],[.375,.064],[.306,.17],[.250,.281],[.233,.396],[.217,.487],[.181,.552],[.113,.586],[0,.607]],
  egg:[[0,-.55],[.145,-.541],[.275,-.52],[.351,-.456],[.413,-.366],[.453,-.231],[.457,-.097],[.423,.051],[.367,.197],[.296,.33],[.222,.432],[.13,.483],[0,.51]]
};
const profileFor = {
  pink:'tall',shades:'tall',dance:'tall',skirt:'tall',angel:'tall',sleepy:'egg',bellylaugh:'tall',lean:'tall'
};
const foreheadLean = { shy:-.10,huh:.18,thought:-.10,pink:-.084,angel:-.06,dance:-.063,lean:-.105,bellylaugh:-.069 };
const facialFeatures = {
  shy:[.384,.84,.28,.083],laugh:[.4,.92,.33,.108],cheer:[.395,.83,.28,.073],
  wave:[.407,.74,.28,.071],angel:[.405,.91,.277,.073],dance:[.416,.82,.29,.070],
  pink:[.408,.92,.31,.078],shades:[.372,.78,.37,.066],purple:[.366,.85,.285,.094],
  huh:[.345,.96,.325,.080],sleepy:[.234,.58,.24,.067],skirt:[.412,.81,.29,.065],
  tongue:[.379,.84,.28,.073],thought:[.392,.87,.29,.073],
  lean:[.395,.76,.31,.082],bellylaugh:[.419,.76,.32,.061],foot:[.416,.78,.32,.077]
};
const cream = 0xffeabb;
const pupil = 0x130f14;
const iris = 0x718253;
const mouth = 0x613523;
const gold = 0xfbd087;

export function characterGeometry(key) {
  const parts=[];
  const skin=key==='pink'?0xf095b5:key==='purple'?0xf8c256:key==='sleepy'?0xffd77a:key==='foot'?0xf7b839:0xf9cc58;
  const silhouetteCurve=new T.SplineCurve((profiles[profileFor[key]||'frog']).map(([r,y])=>new T.Vector2(r,y)));
  const profile=silhouetteCurve.getPoints(36).map(({x,y})=>[Math.max(0,x),y]).sort((a,b)=>a[1]-b[1]);
  const lean=foreheadLean[key]||0;
  const depth=.866;
  const centerAt=y=>lean*T.MathUtils.smoothstep(y,-.24,.57);
  function radiusAt(y){
    const i=profile.findIndex(([,height])=>y<=height);
    if(i<1)return 0;
    const [[r0,y0],[r1,y1]]=profile.slice(i-1,i+1);
    return T.MathUtils.lerp(r0,r1,(y-y0)/(y1-y0));
  }
  function onSurface(angle,y,offset=.008){
    const r=radiusAt(y);
    return [centerAt(y)+(r+offset)*Math.sin(angle),y,(depth*r+offset)*Math.cos(angle)];
  }

  function add(shape,color,position,scale,rotation = new T.Quaternion(),vertexTint) {
    const g=shape.clone().applyMatrix4(new T.Matrix4().compose(
      new T.Vector3(...position),rotation,new T.Vector3(...scale)
    ));
    const tint=new T.Color(color);
    const colors=new Float32Array(g.attributes.position.count*3);
    for(let i=0;i<g.attributes.position.count;i++){
      const c=vertexTint?vertexTint(i):tint;
      c.toArray(colors,i*3);
    }
    g.setAttribute('surfaceNap',new T.BufferAttribute(
      new Float32Array(g.attributes.position.count).fill(surfaceFinish(color)),1
    ));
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

  function patch(color, angle,y,width,height, offset=.01, convexity=0, tilt=0){
    const positions=[];
    const uv=[];
    const indices=[];
    const steps=width>.6?30:18,rings=width>.6?6:3;
    function sample(u,v,t){
      const a=u*Math.cos(tilt)-v*Math.sin(tilt);
      const b=u*Math.sin(tilt)+v*Math.cos(tilt);
      positions.push(...onSurface(angle+a*width,y+b*height,offset+convexity*(1-t*t)));
      uv.push((u+1)/2,(v+1)/2);
    }
    sample(0,0,0);
    for(let ring=1;ring<=rings;ring++){
      for(let i=0;i<steps;i++){
        const a=Math.PI*2*i/steps,t=ring/rings;
        sample(t*Math.cos(a),t*Math.sin(a),t);
        const point=1+(ring-1)*steps+i;
        const next=1+(ring-1)*steps+(i+1)%steps;
        if(ring===1)indices.push(0,point,next);
        else indices.push(point-steps,point,next,next, next-steps,point-steps);
      }
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    geo.setIndex(indices);geo.computeVertexNormals();
    add(geo,color,[0,0,0],[1,1,1]);geo.dispose();
  }

  const silhouette=new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),48);
  const vertices=silhouette.attributes.position;
  const baseTint=new T.Color(skin);
  const bellyTint=new T.Color(key==='pink'?0xfac1ca:cream);
  const blend=new T.Color();
  for(let i=0;i<vertices.count;i++){
    vertices.setXYZ(i,vertices.getX(i)+centerAt(vertices.getY(i)),vertices.getY(i),vertices.getZ(i)*depth);
  }
  silhouette.computeVertexNormals();
  function fabricTint(theta,y){
    const fabricEdge=Math.hypot(theta/1.15,(y+.174)/.33);
    const patchCoverage=1-T.MathUtils.smoothstep(fabricEdge,.81,1.04);
    const crease=1-.15*(1-T.MathUtils.smoothstep(y,-.545,-.31));
    return blend.copy(baseTint).lerp(bellyTint,patchCoverage).multiplyScalar(crease);
  }
  function bodyTint(i){
    const y=vertices.getY(i);
    return fabricTint(Math.atan2(vertices.getX(i)-centerAt(y),vertices.getZ(i)/depth),y);
  }
  add(silhouette,skin,[0,0,0],[1,1,1],new T.Quaternion(),bodyTint);
  silhouette.dispose();

  // Fine tapered strands follow the surface and break up the silhouette in close views.
  const rng=random(57463+key.charCodeAt(0));
  const hairPositions=[],hairNormals=[],hairUvs=[],hairColors=[],hairIndices=[];
  for(let i=0;i<320;i++){
    const angle=(rng()-.5)*Math.PI*2;
    const y=T.MathUtils.lerp(profile[0][1]+.065,profile.at(-1)[1]-.042,rng());
    if(y>.17&&Math.abs(angle)<1.31)continue;
    const normal=new T.Vector3(Math.sin(angle)*depth,
      (radiusAt(y-.003)-radiusAt(y+.003))/.006,Math.cos(angle)).normalize();
    const tangent=new T.Vector3(Math.cos(angle),0,-Math.sin(angle));
    const bitangent=normal.clone().cross(tangent).normalize();
    const root=new T.Vector3(...onSurface(angle,y,-.0025));
    const tip=root.clone().addScaledVector(normal,.009+rng()*.010)
      .addScaledVector(bitangent,-.007+rng()*.006)
      .addScaledVector(tangent,(rng()-.5)*.011);
    const color=fabricTint(angle,y).clone().multiplyScalar(.89+rng()*.28);
    for(const axis of [tangent,bitangent]){
      const offset=.0008+rng()*.00075;
      const start=hairPositions.length/3;
      const left=root.clone().addScaledVector(axis,-offset);
      const right=root.clone().addScaledVector(axis,offset);
      for(const point of [left,right,tip]){
        hairPositions.push(...point);
        hairNormals.push(...normal);
        hairColors.push(...color);
        hairUvs.push(0,0);
      }
      hairIndices.push(start,start+1,start+2,start,start+2,start+1);
    }
  }
  const hairs=new T.BufferGeometry();
  hairs.setAttribute('position',new T.Float32BufferAttribute(hairPositions,3));
  hairs.setAttribute('normal',new T.Float32BufferAttribute(hairNormals,3));
  hairs.setAttribute('uv',new T.Float32BufferAttribute(hairUvs,2));
  hairs.setAttribute('color',new T.Float32BufferAttribute(hairColors,3));
  hairs.setAttribute('surfaceNap',new T.Float32BufferAttribute(new Float32Array(hairPositions.length/3).fill(1),1));
  hairs.setIndex(hairIndices);
  parts.push(hairs);

  const [eyeY,eyeSeparation,eyeWidth,eyeHeight]=facialFeatures[key];
  for(const side of [-1,1]){
    const angle=side*eyeSeparation;
    const y=eyeY+(key==='huh'?-.058*side:key==='shy'?-.026*side:0);
    if(key==='shades'){
      patch(0x231d2d,angle,y,.47,.056,.013,.009,side*.07);
      patch(0x61738a,angle-.10,y+.012,.12,.007,.028);
    }else if(key==='bellylaugh'){
      line(mouth,[-.23,-.10,0,.10,.23].map(u=>onSurface(angle+u,y-.019*(u/.23)**2,.013)),.011);
    }else{
      patch(key==='purple'?0x48a556:iris,angle,y,eyeWidth,eyeHeight,.007,.008);
      patch(pupil,angle-side*.023,y-.003,eyeWidth*.70,eyeHeight*.76,.017,.012);
      patch(0xfbf2c8,angle-.067,y+eyeHeight*.32,.031,.009,.030);
    }
    if(!['sleepy','pink','dance','skirt','shades','bellylaugh','lean','foot'].includes(key)){
      ball(skin,side*.157,-.516,.084,.085,.046,.091,side*.10);
    }
  }
  const mouthY=key==='sleepy'?.127:key==='laugh'?.159:key==='bellylaugh'?.278:.216;
  if(key==='shades'){
    line(0x292435,[-.52,-.29,0,.29,.52].map(a=>onSurface(a,eyeY+.014,.019)),.014);
  }
  if(['pink','tongue','purple','dance','bellylaugh','foot'].includes(key)){
    const broad=key==='bellylaugh'||key==='foot';
    patch(mouth,0,mouthY,broad?.48:key==='pink'?.41:.31,broad?.078:key==='pink'?.06:.034,.01,.003,-.15);
    if(broad){
      patch(0xfff0d6,-.015,mouthY+.028,.32,.021,.015,.001,-.12);
      patch(0xe28372,.014,mouthY-.043,.22,.024,.017,.002);
    }
    if(key==='pink'||key==='tongue')patch(0xef8a93,.028,mouthY-.026,.17,.022,.017,.006);
    if(key==='tongue')ball(0xf08089,.036,mouthY-.035,radiusAt(mouthY)*depth+.049,.047,.021,.059,.14);
  }else{
    const arc=key==='laugh'?-.023:key==='cheer'||key==='angel'||key==='huh'?-.005:.027;
    line(mouth,[-.38,-.19,0,.19,.38].map(a=>onSurface(a,mouthY+arc*(a/.38)**2-(key==='huh'?.062*a:0),.011)),.0083);
  }

  const arms = {
    shy:[[.26,.273,.183],[.28,.248,.211]],
    cheer:[[.373,.14,.313],[.418,-.218,.091]],
    wave:[[.399,-.193,.146],[.409,-.220,.133]],
    dance:[[.221,.494,.205],[.342,-.246,.22]],
    angel:[[.044,.168,.366],[.053,.168,.365]],
    thought:[[.03,.208,.299],[.288,-.24,.315]],
    purple:[[.47,.26,.112],[.495,.21,.102]],
    skirt:[[.45,-.112,.171],[.50,.419,.10]],
    sleepy:[[.233,-.17,.36],[.233,-.16,.36]],
    lean:[[.43,-.206,.04],[.469,-.09,.147]],
    bellylaugh:[[-.036,-.24,.396],[.023,-.19,.408]],
    foot:[[-.118,-.023,.35],[-.07,-.081,.317]]
  };
  const ends=arms[key]||[[.388,-.154,.188],[.388,-.154,.188]];
  for (const [i,side] of [-1,1].entries()) {
    const p=ends[i], hand=[p[0]*side,p[1],p[2]];
    const lifted=(key==='dance'&&side===-1)||(key==='skirt'&&side===1)||key==='purple';
    const elbow=[side*(lifted?.45:.409),lifted?(p[1]-.12):Math.min(.015,p[1]-.06),lifted?.15:.106];
    limb(skin,[side*.306,.057,.04],elbow,.086);
    limb(skin,elbow,hand,.077);
    const darkHand=(key==='cheer'||key==='thought')&&side===-1||key==='dance'||key==='angel'||key==='skirt'||key==='purple'||key==='lean'||key==='bellylaugh';
    const glove=key==='skirt'||key==='purple'?0x37323b:0x776a42;
    ball(darkHand?glove:skin,...hand,.074,.081,.057,side*.14,fine);
    if(key==='shy')ball(skin,hand[0]-side*.014,hand[1]-.063,hand[2]-.017,.060,.112,.06,side*.21,fine);
    if(key==='pink'){
      limb(0x7ec6ef,[side*.226,.272,.286],[side*.222,.143,.294],.027,.018);
      ball(0xa7e8fb,side*.225,.132,.305,.032,.043,.019,side*.12,fine);
    }
  }

  if(key==='cheer'){
    limb(0x776a42,[-.389,.164,.33],[-.402,.277,.33],.037,.034);
    for(let finger=0;finger<3;finger++)ball(0x80744a,-.362,.112+finger*.037,.362,.067,.021,.022,.10,fine);
  }
  if(key==='angel'){
    for(const side of [-1,1]){
      for(let i=0;i<3;i++)ball(0xffeed9,side*(.412+i*.055),.221-i*.127,-.157,.241-i*.022,.075,.064,side*(.51+i*.17));
    }
    add(halo,gold,[0,.697,.003],[.18,.18,.18],new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),Math.PI/2-.16));
  }
  if(key==='sleepy'){
    const bend=new T.Quaternion().setFromAxisAngle(zAxis,.83);
    add(cap,0xf5cf6f,[-.066,.519,-.022],[.235,.349,.204],bend);
    ball(0xffefd2,-.057,.398,.017,.281,.052,.204,.22);
    ball(0xffefd2,-.215,.636,-.023,.056,.055,.055);
    add(pillow,0xfff0dd,[0,-.186,.372],[1,1,1],new T.Quaternion().setFromAxisAngle(zAxis,-.05));
  }
  if(key==='lean'){
    for(const side of [-1,1]){
      limb(skin,[side*.153,-.373,.067],[side*.191,-.476,.315],.098,.097);
      ball(toe,side*.19,-.487,.34,.105,.079,.111,side*.10);
    }
    for(const x of [-.38,.01,.40])add(rail,0x484950,[x,-.224,-.335],[1,.64,1]);
    add(rail,0x60636a,[.01,.095,-.335],[1,.84,1],new T.Quaternion().setFromAxisAngle(zAxis,Math.PI/2));
  }
  if(key==='foot'){
    limb(skin,[.204,-.359,.041],[.278,-.218,.576],.128,.127);
    ball(toe,.305,-.149,.630,.213,.272,.109,-.14);
    const toeWidths=[.078,.070,.060,.048];
    for(const [i,width] of toeWidths.entries()){
      ball(toe,.115+i*.104,.077+(.031-i*.026),.638,width,.102-i*.015,.081,-i*.09);
    }
    limb(skin,[-.186,-.399,.05],[-.218,-.565,.190],.088,.102);
    ball(skin,-.223,-.563,.219,.104,.060,.111);
  }
  if(['pink','dance','skirt','shades','bellylaugh'].includes(key)){
    for(const side of [-1,1]){
      const step=key==='dance'?.082*side:key==='shades'?.055*side:0;
      limb(skin,[side*.159,-.394,.036],[side*.152,-.654+step,.049],.089,.102);
      ball(skin,side*.152,-.65+step,.093,.09,.053,.117);
    }
  }
  if(key==='purple'||key==='skirt'){
    const jewel=key==='purple'?0x9a65cf:0x383746;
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

  const needsUniform=parts.some(g=>!g.index);
  const uniform=needsUniform?parts.map(g=>g.index?g.toNonIndexed():g):parts;
  const result=mergeGeometries(uniform);
  if(key==='lean')result.rotateX(-.20);
  if(key==='bellylaugh')result.rotateX(.26).rotateZ(.10);
  uniform.forEach((g,i)=>{if(g!==parts[i])g.dispose()});
  parts.forEach(g=>g.dispose());
  return result;
}
