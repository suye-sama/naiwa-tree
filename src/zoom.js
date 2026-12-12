import { MathUtils } from 'three';

// Crop the camera frustum, keeping the 3D scene and its raycaster in the same coordinates.
export function attachZoom(camera,orbit,canvas,reduced,hideReaction){
  const get=id=>document.getElementById(id);
  const plus=get('zoom-in'), minus=get('zoom-out'), hint=get('zoom-hint');
  const limit=4;
  let scale=1, x=.5, y=.5, width=1, height=1;
  let goal={scale,x,y};
  let hintTimer;
  orbit.enableZoom=false;
  // OrbitControls handles one pointer. Reserve two contacts for our optical zoom and pan.
  orbit.touches.TWO=null;
  hint.textContent=matchMedia('(pointer: coarse)').matches
    ?'单指旋转 · 双指平移或缩放':'左键旋转 · 右键平移';

  // Limit the crop to the scene on very wide or very tall displays.
  function clampView(view){
    const edge=.5/view.scale;
    const halfW=Math.min(.5-edge,.36*height/width);
    const halfH=Math.min(.5-edge,.61*width/height);
    view.x=MathUtils.clamp(view.x,.5-halfW,.5+halfW);
    view.y=MathUtils.clamp(view.y,.5-halfH,.5+halfH);
  }
  function project(){
    if(scale===1)camera.clearViewOffset();
    else camera.setViewOffset(width*scale,height*scale,width*(x*scale-.5),height*(y*scale-.5),width,height);
  }
  function update(dt){
    if(scale===goal.scale && x===goal.x && y===goal.y)return;
    const t=reduced||dt===Infinity?1:1-Math.exp(-18*dt);
    scale=MathUtils.lerp(scale,goal.scale,t);
    x=MathUtils.lerp(x,goal.x,t);
    y=MathUtils.lerp(y,goal.y,t);
    if(Math.abs(goal.scale-scale)<.001){
      scale=goal.scale;
      x=goal.x;
      y=goal.y;
    }
    project();
  }
  function setView(value,u=.5,v=.5,dx=0,dy=0,instant=false){
    const next=MathUtils.clamp(value,1,limit);
    if(next===goal.scale && !dx && !dy)return;
    const change=1/goal.scale-1/next;
    const showHint=goal.scale===1 && next>1;
    goal={
      scale:next,
      x:goal.x+(u-.5)*change-dx/next,
      y:goal.y+(v-.5)*change-dy/next
    };
    clampView(goal);
    plus.disabled=next===limit;
    minus.disabled=next===1;
    const readout=get('magnification');
    const label=next.toFixed(1)+'×';
    if(readout.textContent!==label)readout.textContent=label;
    if(showHint){
      hint.hidden=false;
      clearTimeout(hintTimer);
      hintTimer=setTimeout(()=>hint.hidden=true,3200);
    }else if(next===1||dx||dy)hint.hidden=true;
    hideReaction();
    if(instant||reduced)update(Infinity);
  }
  function step(direction){
    const stops=[1,1.5,2,2.5,3,3.5,4];
    if(direction<0)stops.reverse();
    setView(stops.find(n=>(n-goal.scale)*direction>.001)??(direction>0?limit:1));
  }
  const reset=()=>setView(1);
  plus.onclick=()=>step(1);
  minus.onclick=()=>step(-1);
  get('fit').onclick=reset;
  canvas.addEventListener('wheel',e=>{
    e.preventDefault();
    const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?height:1);
    setView(goal.scale*Math.exp(-MathUtils.clamp(delta*.0022,-.42,.42)),e.offsetX/width,e.offsetY/height);
  },{passive:false});
  canvas.addEventListener('dblclick',e=>{
    if(goal.scale>1)reset();
    else setView(2.5,e.offsetX/width,e.offsetY/height);
  });

  const pointers=new Map();
  function gesture(){
    const [a,b]=pointers.values();
    if(!b)return {u:a.x,v:a.y,span:1};
    return {u:(a.x+b.x)/2,v:(a.y+b.y)/2,span:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))};
  }
  canvas.addEventListener('pointerdown',e=>{
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId,{x:e.offsetX,y:e.offsetY});
  });
  canvas.addEventListener('pointermove',e=>{
    if(!pointers.has(e.pointerId))return;
    const before=gesture();
    pointers.set(e.pointerId,{x:e.offsetX,y:e.offsetY});
    if(pointers.size===1&&!(e.pointerType==='mouse'&&(e.buttons&2)))return;
    const after=gesture();
    setView(goal.scale*after.span/before.span,before.u/width,before.v/height,
      (after.u-before.u)/width,(after.v-before.v)/height,true);
  });
  for(const type of ['pointerup','pointercancel','lostpointercapture']){
    canvas.addEventListener(type,e=>pointers.delete(e.pointerId));
  }
  function resize(w,h){
    width=w;
    height=h;
    clampView(goal);
    update(Infinity);
    project();
  }
  return {step,reset,update,resize};
}
