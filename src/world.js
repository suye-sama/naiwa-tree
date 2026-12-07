import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { random, matte, ellipsoid, gift, starTopper } from './models.js';
import { createMosaic, formations, formationNames, memes, pieceCount } from './mosaic.js';

const get = id => document.getElementById(id);
const world = get('world');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const icons = {
  pine:'M12 2l5 7h-3l5 6h-4l5 5H4l5-5H5l5-6H7z M12 20v2',
  heart:'M12 20S3 15 3 8.9C3 4.7 8.3 3 12 7c3.7-4 9-2.3 9 1.9C21 15 12 20 12 20Z',
  star:'m12 2 3 6 7 1-5 5 1.2 7L12 18l-6.2 3L7 14 2 9l7-1z',
  shuffle:'M3 5h2c5 0 9 14 14 14h2m-3-3 3 3-3 3M3 19h2c5 0 9-14 14-14h2m-3-3 3 3-3 3',
  snow:'M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4M17 19l-1-4 4-1M4 14l4 1-1 4M17 5l-1 4 4 1',
  orbit:'M20 10a8 8 0 1 1-3-4M20 4v6h-6M12 8v4l3 2',
  reset:'M4 10a8 8 0 1 1 1 7M4 4v6h6',
  mute:'M11 5L6 9H3v6h3l5 4zM16 9l5 6m0-6-5 6',
  sound:'M11 5L6 9H3v6h3l5 4zM15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12',
  close:'M6 6l12 12M18 6L6 18',
  drag:'M9 3h6m-3 0v18m-3 0h6M3 9v6m0-3h18m0-3v6'
};
function icon(element,key){
  element.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[key]+'"/></svg>';
}
document.querySelectorAll('[data-icon]').forEach(el=>icon(el,el.dataset.icon));

function start() {
  const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));
  renderer.toneMapping=T.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.16;
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFShadowMap;
  renderer.shadowMap.autoUpdate=false;
  renderer.shadowMap.needsUpdate=true;
  renderer.domElement.tabIndex=0;
  renderer.domElement.setAttribute('aria-label','圣诞树场景。方向键旋转，减号和加号缩放，回车依次查看奶蛙。');
  world.append(renderer.domElement);
  const scene=new T.Scene();
  scene.fog=new T.FogExp2(0x22273f,.033);
  const camera=new T.PerspectiveCamera(33,1,.15,110);
  camera.position.set(.18,5.9,20.9);
  const orbit=new OrbitControls(camera,renderer.domElement);
  orbit.target.set(0,4.65,0);
  orbit.enablePan=false;
  orbit.enableDamping=!reduced;
  orbit.minDistance=10;orbit.maxDistance=31;
  orbit.minPolarAngle=Math.PI*.22;orbit.maxPolarAngle=Math.PI*.54;
  orbit.autoRotateSpeed=.53;
  orbit.rotateSpeed=.7;
  orbit.update();
  orbit.saveState();

  scene.add(new T.HemisphereLight(0xdeebff,0x8180a3,1.18));
  const key=new T.DirectionalLight(0xffe3bc,2.75);
  key.position.set(-5.6,12.4,7.2);
  key.target.position.set(0,4.2,0);
  key.castShadow=true;
  key.shadow.mapSize.set(1024,1024);
  Object.assign(key.shadow.camera,{left:-6.7,right:6.7,top:6.7,bottom:-6.7,near:.5,far:30});
  key.shadow.radius=4.8;
  key.shadow.normalBias=.018;
  key.shadow.bias=-.000085;
  scene.add(key,key.target);
  const rim=new T.DirectionalLight(0xadc8ff,2.28);
  rim.position.set(4,7,-6);scene.add(rim);
  const fill=new T.DirectionalLight(0xe2e9ff,.56);
  fill.position.set(6,5,4);scene.add(fill);

  const glowCanvas=document.createElement('canvas');glowCanvas.width=64;glowCanvas.height=64;
  const ctx=glowCanvas.getContext('2d'), glow=ctx.createRadialGradient(32,32,0,32,32,32);
  glow.addColorStop(0,'rgba(255,255,255,1)');glow.addColorStop(.14,'rgba(255,255,255,.60)');
  glow.addColorStop(.39,'rgba(255,255,255,.16)');glow.addColorStop(1,'rgba(255,255,255,0)');
  ctx.fillStyle=glow;ctx.fillRect(0,0,64,64);
  const texture=new T.CanvasTexture(glowCanvas);
  function halo(color,x,y,z,size,opacity,parent=scene){
    const sprite=new T.Sprite(new T.SpriteMaterial({color,map:texture,transparent:true,opacity,blending:T.AdditiveBlending,depthWrite:false,fog:false}));
    sprite.position.set(x,y,z);sprite.scale.setScalar(size);parent.add(sprite);return sprite;
  }
  const mosaic=createMosaic(scene);
  const topper=starTopper();
  topper.position.set(0,9.53,0);
  topper.castShadow=true;
  scene.add(topper);
  const topperGlow=halo(0xffab48,0,9.53,0,2.3,.74);
  const ribbons=new T.Group();
  const ribbonMaterial=matte(0x5cae83,.5,.21);
  const lampMaterial=new T.MeshStandardMaterial({color:0xffcc89,emissive:0xffa73f,emissiveIntensity:1.27});
  for(const [row,[y,span]] of [[1.07,3.53],[3.02,2.67],[4.94,1.83],[6.87,.94]].entries()){
    const points=[];
    for(let i=0;i<80;i++){
      const a=i*Math.PI/40;
      const r=span*(1+.058*Math.cos(5*a+row*2.1));
      const p=new T.Vector3(r*Math.cos(a),y+.13*Math.cos(5*a+row*2.1),r*Math.sin(a));
      points.push(p);
      if(i%5===row)ellipsoid(ribbons,lampMaterial,p.x,p.y-.052,p.z,.043,.046,.043);
    }
    const loop=new T.CatmullRomCurve3(points,true);
    ribbons.add(new T.Mesh(new T.TubeGeometry(loop,96,.027,6,true),ribbonMaterial));
  }
  scene.add(ribbons);
  let topperSize=1;
  const moonGlow=halo(0x818aff,-9,9,-15,15,.32);
  moonGlow.material.depthTest=false;moonGlow.renderOrder=-2;
  halo(0xe788e8,8,4,-11,13,.20).renderOrder=-1;
  const r=random(7234928);

  const base=new T.Mesh(new T.LatheGeometry([
    [0,-.50],[3.88,-.5],[4.36,-.44],[4.47,-.27],[4.46,-.12],[4.37,-.025],[4.23,.014],[0,.014]
  ].map(p=>new T.Vector2(...p)),88),matte(0xc2d0e8,.82));
  base.receiveShadow=true;
  scene.add(base);
  const ground=new T.Mesh(new T.PlaneGeometry(43,43),new T.MeshBasicMaterial({ color:0x8f92bf, map:texture, transparent:true, opacity:.24, depthWrite:false, fog:false }));
  ground.rotation.x=-Math.PI/2;ground.position.y=-.51;scene.add(ground);
  const contact = new T.Mesh(new T.PlaneGeometry(7.6,7.6),
    new T.MeshBasicMaterial({color:0x30404a,map:texture,transparent:true,opacity:.66,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}));
  contact.rotation.x=-Math.PI/2;contact.position.y=.024;scene.add(contact);

  const drift=matte(0xc8d8e9,.9);
  for(let i=0;i<26;i++){
    const a=r()*Math.PI*2,rad=3.35+r()*.9;
    ellipsoid(scene,drift,Math.cos(a)*rad,-.032,Math.sin(a)*rad,.2+r()*.34,.07+r()*.034,.16+r()*.18);
  }
  const colors=[[0xa93858,0xe9b763],[0x327b6f,0xffc77b],[0x593e80,0xefbfd1],[0xb97b4d,0xf4dbc6]];
  [[-2.72,.92,.67],[2,1.84,.86],[-1.95,2.04,.85],[2.65,1.15,.57],[1.1,2.64,.57],[-2.76,-.76,.56],[1.96,-1.36,.70]].forEach(([x,z,size],i)=>{
    gift(scene,x,z,size*.85,...colors[i%colors.length],r()*1.5);
  });

  const distant=new T.InstancedMesh(new T.ConeGeometry(1,1,9),matte(0xffffff,1),340);
  const dummy=new T.Object3D();
  for(let i=0;i<85;i++){
    const a=r()*Math.PI*2,d=34+r()*14;
    const h=2.8+r()*5.2;
    const tint=new T.Color().setHSL(.60+r()*.037,.32,.12+r()*.085);
    for(let j=0;j<4;j++){
      dummy.position.set(Math.cos(a)*d,-.25+h*(.25+j*.167),Math.sin(a)*d);
      const width=h*(.26-j*.051);dummy.scale.set(width,h*(.61-j*.055),width);dummy.updateMatrix();
      distant.setMatrixAt(i*4+j,dummy.matrix);distant.setColorAt(i*4+j,tint);
    }
  }
  scene.add(distant);

  function points(count, init, material) {
    const storage=new Float32Array(count*3);
    for(let i=0;i<count;i++)storage.set(init(i),i*3);
    const geometry=new T.BufferGeometry();
    geometry.setAttribute('position',new T.BufferAttribute(storage,3));
    const cloud=new T.Points(geometry,material);scene.add(cloud);
    return cloud;
  }
  const sky=points(620,()=>{
    const a=r()*Math.PI*2,d=27+r()*27;
    return [Math.cos(a)*d,3+r()*31,Math.sin(a)*d];
  },new T.PointsMaterial({color:0xedddff,map:texture,size:.215,opacity:.76,transparent:true,depthWrite:false,fog:false,blending:T.AdditiveBlending}));
  sky.frustumCulled=false;
  const snow=points(580,()=>[(r()-.5)*45,r()*21,(r()-.5)*42],
    new T.PointsMaterial({color:0xf5f6ff,map:texture,size:.19,opacity:.94,transparent:true,depthWrite:false,fog:false}));
  const snowPositions=snow.geometry.attributes.position;snow.frustumCulled=false;
  const speed=Array.from({length:snowPositions.count},()=>.25+r()*.70);

  const glintColor=new T.Color(0xffdc9a);
  const glitter=points(64,()=>{
    const a=r()*Math.PI*2,radius=3.5+r()*2.3;
    return [Math.cos(a)*radius,.4+r()*8.8,Math.sin(a)*radius];
  },new T.PointsMaterial({color:glintColor,map:texture,size:.24,opacity:.77,transparent:true,fog:false,depthWrite:false,blending:T.AdditiveBlending}));
  let selected=null, gifOpen=false, last=0, notifyTimer, current='tree', morph=null;
  let lastShadow=0;
  function notify(text){
    get('status').textContent=text;
    clearTimeout(notifyTimer);
    notifyTimer=setTimeout(()=>get('status').textContent='',1850);
  }
  const formationButtons=[...document.querySelectorAll('[data-formation]')];
  get('total').textContent=memes.length+' 款表情 · '+pieceCount+' 个角色';

  function form(name, replay=false){
    if(name===current&&!replay)return;
    current=name;
    hideReaction();
    formationButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.formation===name)));
    const slots=formations[name];
    if(reduced){
      mosaic.entries.forEach((tile,i)=>{tile.position.copy(slots[i].position);tile.rotation.copy(slots[i].rotation)});
      mosaic.draw(0,true);
      renderer.shadowMap.needsUpdate=true;
      notify('已排成'+formationNames[name]);
    }else{
      const starts=mosaic.entries.map(tile=>({position:tile.position.clone(),rotation:tile.rotation.clone()}));
      morph={at:performance.now(),starts,slots};
    }
    glintColor.set({tree:0xffdc9a,heart:0xf492c9,star:0x9ddcf5}[name]);
    glitter.material.color.copy(glintColor);
    playBell({tree:659,heart:784,star:988}[name]);
  }

  const roll=new T.Quaternion();
  function animateForm(t){
    if(!morph)return;
    const elapsed=(t-morph.at)/1000;
    mosaic.entries.forEach((tile,i)=>{
      const p=T.MathUtils.clamp((elapsed-tile.delay)/1.25,0,1);
      const smooth=p*p*(3-2*p);
      const spread=Math.sin(p*Math.PI)**1.40;
      const {position,rotation}=morph.slots[i];
      const from=morph.starts[i];
      tile.position.lerpVectors(from.position,position,smooth).addScaledVector(tile.burst,spread);
      roll.setFromAxisAngle(tile.axis,smooth*Math.PI*2);
      tile.rotation.slerpQuaternions(from.rotation,rotation,smooth).multiply(roll);
    });
    if(elapsed>=1.48){
      morph=null;
      renderer.shadowMap.needsUpdate=true;
      notify('已排成'+formationNames[current]);
    }
  }
  formationButtons.forEach(button=>button.onclick=()=>form(button.dataset.formation));
  get('scatter').onclick=()=>form(current,true);
  get('snow').onclick=event=>{snow.visible=!snow.visible;event.currentTarget.setAttribute('aria-pressed',String(snow.visible))};
  get('spin').onclick=event=>{orbit.autoRotate=!orbit.autoRotate;event.currentTarget.setAttribute('aria-pressed',String(orbit.autoRotate))};
  get('reset').onclick=()=>{orbit.autoRotate=false;get('spin').setAttribute('aria-pressed','false');orbit.reset();resize();notify('视角已恢复')};
  if(matchMedia('(pointer: coarse)').matches)get('hint').textContent='单指旋转 · 双指缩放 · 轻点奶蛙';

  function hideReaction(){
    selected=null;gifOpen=false;get('reaction').hidden=true;get('gif').removeAttribute('src');
  }
  function reveal(f) {
    selected=memes[f.memeIndex];f.tapped=performance.now();gifOpen=false;
    get('frog-name').textContent=selected.name;get('reaction').hidden=false;
    get('gif').src=selected.image;get('gif').alt=selected.name+'原图';get('gif-button').textContent='看原版动图';
    get('gif-button').setAttribute('aria-expanded','false');
    playBell(880);
  }
  get('close').onclick=hideReaction;
  get('gif-button').onclick=()=>{
    if(!selected)return;
    gifOpen=!gifOpen;
    const image=get('gif');image.alt=selected.name+(gifOpen?'动图':'原图');
    if(gifOpen)image.src='assets/'+selected.key+'-anim.webp';
    else image.src=selected.image;
    get('gif-button').textContent=gifOpen?'收起动图':'看原版动图';
    get('gif-button').setAttribute('aria-expanded',String(gifOpen));
  };

  const ray=new T.Raycaster(), ndc=new T.Vector2();
  const interactables=mosaic.meshes;
  function pick(event){
    const bounds=renderer.domElement.getBoundingClientRect();
    ndc.set((event.clientX-bounds.left)/bounds.width*2-1,1-(event.clientY-bounds.top)/bounds.height*2);
    ray.setFromCamera(ndc,camera);
    const hit=ray.intersectObjects(interactables,false)[0];
    return hit ? hit.object.userData.items[hit.instanceId] : null;
  }
  let down=null, keyboardFrog=-1;
  const canvas=renderer.domElement;
  canvas.addEventListener('pointerdown',e=>{down=e.isPrimary?{x:e.clientX,y:e.clientY,id:e.pointerId}:null});
  canvas.addEventListener('pointercancel',()=>{down=null});
  canvas.addEventListener('pointerup',e=>{
    if(!down||e.pointerId!==down.id||Math.hypot(down.x-e.clientX,down.y-e.clientY)>8){down=null;return}
    down=null;const item=pick(e);
    if(item)reveal(item);
  });
  let hoverTime=-Infinity;
  canvas.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||e.timeStamp-hoverTime<55)return;
    hoverTime=e.timeStamp;
    canvas.style.cursor=down?'grabbing':pick(e)?'pointer':'grab';
  });
  canvas.addEventListener('keydown',e=>{
    const movement={ArrowLeft:-.15,ArrowRight:.15};
    if(e.key in movement){
      e.preventDefault();const relative=camera.position.clone().sub(orbit.target);
      relative.applyAxisAngle(new T.Vector3(0,1,0),movement[e.key]);camera.position.copy(orbit.target).add(relative);
      orbit.update();
    }else if(['-','+','='].includes(e.key)){
      e.preventDefault();const relative=camera.position.clone().sub(orbit.target);
      relative.setLength(T.MathUtils.clamp(relative.length()+(e.key==='-'?1:-1),orbit.minDistance,orbit.maxDistance));
      camera.position.copy(orbit.target).add(relative);orbit.update();
    }else if(e.key==='Enter'){
      const visible=mosaic.entries.filter(f=>f.position.x*camera.position.x+f.position.z*camera.position.z>=0);
      if(visible.length)reveal(visible[(++keyboardFrog)%visible.length]);
    }
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape')hideReaction()});

  function resize(){
    const {clientWidth:w,clientHeight:h}=world;
    viewportWidth=w;
    renderer.setSize(w,h,false);camera.aspect=w/h;
    camera.fov=w>730?37:Math.min(69,Math.max(36,42*h/w*.55));
    camera.setViewOffset(w,h,w>730?-w*.134:0,w>730?0:-h*.035,w,h);
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(world);
  resize();

  renderer.setAnimationLoop(t=>{
    const dt=Math.min(.05,(t-(last||t))/1000);last=t;
    orbit.update(dt);
    if(!reduced){
      if(snow.visible){
        for(let i=0;i<snowPositions.count;i++){
          const j=i*3;snowPositions.array[j]+=Math.sin(t*.0008+i)*dt*.25;
          snowPositions.array[j+1]-=speed[i]*dt;if(snowPositions.array[j+1]<-.28)snowPositions.array[j+1]=20;
        }
        snowPositions.needsUpdate=true;
      }
      glitter.rotation.y=t*.000055;
    }
    animateForm(t);
    mosaic.draw(t,reduced);
    const topperTarget=current==='tree'&&!morph?1:0;
    topperSize=reduced?topperTarget:T.MathUtils.damp(topperSize,topperTarget,7,dt);
    topper.visible=topperSize>.025;topperGlow.visible=topper.visible;
    ribbons.visible=topper.visible;
    ribbons.scale.setScalar(topperSize);
    topper.scale.setScalar(topperSize);
    topperGlow.material.opacity=topperSize*.74;
    if(!reduced)topper.rotation.y=.33*Math.sin(t*.0013);
    if(morph&&t-lastShadow>90){
      renderer.shadowMap.needsUpdate=true;
      lastShadow=t;
    }

    renderer.render(scene,camera);
  });
  world.dataset.ready='true';
}

let audio=null, tune=null, soundOn=false;
function playBell(frequency,duration=.27){
  if(!audio||!soundOn)return;
  const at=audio.currentTime, gain=audio.createGain();
  gain.gain.setValueAtTime(.0001,at);
  gain.gain.exponentialRampToValueAtTime(.1,at+.013);
  gain.gain.exponentialRampToValueAtTime(.0001,at+duration+.11);
  gain.connect(audio.destination);
  const tone=audio.createOscillator();
  tone.type='sine';tone.frequency.value=frequency;tone.connect(gain);
  tone.start(at);tone.stop(at+duration+.13);tone.onended=()=>{tone.disconnect();gain.disconnect()};
}
get('sound').onclick=async e=>{
  const button=e.currentTarget;
  button.disabled=true;
  try{
    if(soundOn){
      soundOn=false;clearInterval(tune);await audio.suspend();
    }else{
      audio=audio||new (window.AudioContext||window.webkitAudioContext)();
      await audio.resume();soundOn=true;
      const notes=[659,659,659,0,659,659,659,0,659,784,523,587,659,0,0,0,698,698,698,698,698,659,659,659,659,587,587,659,587,0,784,0];
      let step=0;
      const play=()=>{const note=notes[step++%notes.length];if(note)playBell(note,.37)};
      play();tune=setInterval(play,319);
    }
    button.setAttribute('aria-pressed',String(soundOn));
    button.querySelector('span').textContent=soundOn?'音乐开':'音乐关';
    icon(button.querySelector('i'),soundOn?'sound':'mute');
  }catch{get('status').textContent='浏览器暂时无法播放音乐'}
  finally{button.disabled=false}
};
try{
  start();
}catch(error){
  console.error(error);
  get('unsupported').hidden=false;
}
