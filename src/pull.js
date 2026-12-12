import * as T from 'three';

const clamp=T.MathUtils.clamp;
const zero=()=>({value:0,velocity:0});
function step(spring,target,stiffness,drag,dt){
  spring.velocity+=((target-spring.value)*stiffness-spring.velocity*drag)*dt;
  spring.value+=spring.velocity*dt;
}

// Lean about the base in camera space. Each ornament then swings on its own hinge.
export function attachPull({canvas,camera,orbit,rig,tiles,tree,pick,topper,trunk,release,hideReaction,reduced}){
  const lean=zero(), stretch=zero();
  const swings=tiles.map((tile,i)=>({tile,pendulum:zero(),frequency:128+71*Math.sin(i*17.2)}));
  const axis=new T.Vector3();
  let grip=null, held=false, leanTo=0, stretchTo=0;
  const center=new T.Vector3(), top=new T.Vector3(), bottom=new T.Vector3();

  function finish(celebrate){
    if(held&&celebrate){
      const force=Math.min(1,Math.hypot(leanTo*5,stretchTo*7));
      for(const [i,{pendulum}] of swings.entries()){
        pendulum.velocity+=force*(4.6*Math.sin(i*3.69)+leanTo*13);
      }
      release(force);
    }
    orbit.enableRotate=true;
    grip=null;
    held=false;
    leanTo=stretchTo=0;
  }
  canvas.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0){finish(false);return}
    if(!tree.visible)return;
    const rect=canvas.getBoundingClientRect();
    const item=pick(e);
    const direct=item===topper||item===trunk||item?.userData?.wish;
    center.set(0,4.6,0).project(camera);
    top.set(0,10.1*rig.userData.height,0).project(camera);
    bottom.set(0,0,0).project(camera);
    const h=rect.height*(top.y-bottom.y)*.5;
    const ratio=((1-bottom.y)*rect.height*.5-e.offsetY)/h;
    const offset=Math.abs(e.offsetX-(center.x+1)*rect.width*.5);
    if(!item&&(ratio<0||ratio>1||offset>h*(.48-.4*ratio)))return;
    grip={x:e.clientX,y:e.clientY,id:e.pointerId,direct,h,start:e.timeStamp};
    if(direct)orbit.enableRotate=false;
  });
  canvas.addEventListener('pointermove',e=>{
    if(!grip||grip.id!==e.pointerId)return;
    const dx=e.clientX-grip.x,dy=e.clientY-grip.y;
    if(!held){
      if(Math.hypot(dx,dy)<7)return;
      // A quick horizontal swipe still orbits at every magnification.
      if(!grip.direct&&Math.abs(dx)>Math.abs(dy)*1.08&&e.timeStamp-grip.start<320){
        finish(false);
        return;
      }
      held=true;
      hideReaction();
      orbit.enableRotate=false;
    }
    const length=Math.min(grip.h,canvas.clientHeight);
    leanTo=.26*Math.tanh(dx/(length*.31));
    stretchTo=-.16*Math.tanh(dy/(length*.19));
    if(reduced){leanTo*=.4;stretchTo*=.4}
  });
  canvas.addEventListener('pointerup',e=>{
    if(grip?.id===e.pointerId)finish(true);
  });
  for(const event of ['pointercancel','lostpointercapture']){
    canvas.addEventListener(event,e=>{if(grip?.id===e.pointerId)finish(false)});
  }
  function shake(){
    if(!tree.visible||reduced)return;
    lean.velocity+=1.55;
    for(const [i,{pendulum}] of swings.entries())pendulum.velocity+=Math.sin(i*8.72)*4;
    release(.8);
  }
  function update(dt){
    if(!tree.visible){
      if(held||grip)finish(false);
      lean.value=lean.velocity=stretch.value=stretch.velocity=0;
    }
    for(let remaining=dt;remaining>0;remaining-=.008){
      const delta=Math.min(.008,remaining);
      const v=lean.velocity;
      step(lean,leanTo,held?460:114,held||reduced?37:5.6,delta);
      step(stretch,stretchTo,held?480:166,held||reduced?39:6.4,delta);
      for(const [i,{tile,pendulum,frequency}] of swings.entries()){
        if(!tree.visible||reduced){
          pendulum.value=pendulum.velocity=tile.swing=0;
          continue;
        }
        pendulum.velocity-=(lean.velocity-v)*(.8+tile.position.y*.21);
        const drive=stretch.velocity*.35*Math.sin(i*2.38);
        step(pendulum,drive,frequency,4.1,delta);
        tile.swing=clamp(pendulum.value,-.7,.7);
      }
    }
    axis.set(camera.position.x,0,camera.position.z).normalize();
    rig.quaternion.setFromAxisAngle(axis,-lean.value);
    rig.scale.y=1+(rig.userData.height-1)*tiles[0].attachment+stretch.value;
    return {swing:clamp(-lean.velocity*.27+stretch.velocity*.13,-.5,.5),
      energy:Math.min(1,Math.abs(lean.velocity)+Math.abs(stretch.velocity)+Math.abs(lean.value)*3)};
  }
  return {update,shake};
}
