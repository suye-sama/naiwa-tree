import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { random, matte, gold, ellipsoid, makePine, makeStar, pineRadius, gift } from './models.js';
import { makePhotoFrog } from './photo-frogs.js';

const get = id => document.getElementById(id);
const world = get('world');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const icons = {
  spark:'M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z',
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
  renderer.toneMappingExposure=1.35;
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

  scene.add(new T.HemisphereLight(0xf2dcff,0x486b86,1.65));
  const key=new T.DirectionalLight(0xffdbb3,2.5);
  key.position.set(-4,8,6);scene.add(key);
  const rim=new T.DirectionalLight(0xa8a0ff,2.45);
  rim.position.set(4,7,-6);scene.add(rim);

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
  const tree=makePine();
  scene.add(tree);
  const moonGlow=halo(0x818aff,-9,9,-15,15,.32);
  moonGlow.material.depthTest=false;moonGlow.renderOrder=-2;
  const star=makeStar();
  star.position.set(0,9.53,0);tree.add(star);
  const starGlow=halo(0xffad59,0,9.53,0,3.10,.82,tree);
  const r=random(7234928);

  const base=new T.Mesh(new T.LatheGeometry([
    [0,-.50],[3.88,-.5],[4.36,-.44],[4.47,-.27],[4.46,-.12],[4.37,-.025],[4.23,.014],[0,.014]
  ].map(p=>new T.Vector2(...p)),88),matte(0xc2d0e8,.82));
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
    gift(scene,x,z,size,...colors[i%colors.length],r()*1.5);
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

  const lightColors=[0xffa42f,0xf24279,0xffcf56,0x4af5d9,0xb884ff];
  const wireMat=matte(0xbb9160,.38,.62);
  const baubleMat=[matte(0xdb9753,.22,.64),matte(0xaf3757,.24,.36),matte(0x5da58e,.24,.49)];
  const bulbs=[],bright=[];
  const spiral=[];
  for(let i=0;i<=304;i++){
    const t=i/304,y=.88+t*7.20, a=.45+t*31.42,rad=pineRadius(y)*(.97+.05*Math.sin(2*a))+.035;
    const v=new T.Vector3(Math.cos(a)*rad,y,Math.sin(a)*rad);
    spiral.push(v);
    if(i%3!==0)continue;
    const color=lightColors[Math.floor(r()*lightColors.length)];
    const material=new T.MeshStandardMaterial({color,emissive:color,emissiveIntensity:1.4,roughness:.26});
    const bulb=ellipsoid(tree,material,v.x,v.y-.047,v.z,.042,.053,.042);
    const aura=halo(color,v.x,v.y-.047,v.z,.64,.85,tree);
    bulbs.push(bulb);bright.push(aura);
    if(i%12===3 && y<7.9){
      const size=.085+r()*.079;
      ellipsoid(tree,baubleMat[(i/3)%3],v.x*1.045,y-.24,v.z*1.045,size,size,size);
      ellipsoid(tree,gold,v.x*1.045,y-.23+size,v.z*1.045,size*.37,.027,size*.34);
    }
  }
  const wire=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(spiral),250,.009,5),wireMat);
  tree.add(wire);

  const frogs=[
    {key:'angel',name:'天使奶蛙',line:'把今天的好运，分你一半。',y:7.12,a:1.47,s:.94},
    {key:'shy',name:'捧脸奶蛙',line:'被你发现啦。圣诞快乐！',y:5.89,a:2.09,s:1.09},
    {key:'laugh',name:'大笑奶蛙',line:'哈哈哈，今晚要笑个够！',y:5.1,a:.88,s:1.12},
    {key:'wave',name:'摇摆奶蛙',line:'嘘，跟着铃铛的节拍。',y:3.72,a:1.87,s:1.04},
    {key:'cheer',name:'点赞奶蛙',line:'这棵圣诞树，给你一百分。',y:2.88,a:.53,s:1.12},
    {key:'dance',name:'跳舞奶蛙',line:'一起来跳一支雪夜舞吧。',y:2.0,a:2.30,s:1.18},
    {key:'shy',name:'捧脸奶蛙',line:'雪花落到我的圣诞帽上了。',y:3.05,a:3.60,s:1.13},
    {key:'laugh',name:'大笑奶蛙',line:'轮到我在树后面讲笑话！',y:4.64,a:4.30,s:1.06},
    {key:'dance',name:'跳舞奶蛙',line:'你转一圈，我也转一圈。',y:5.87,a:5.20,s:1.02},
    {key:'cheer',name:'点赞奶蛙',line:'转到背面也有礼物哦。',y:2.05,a:5.35,s:1.16}
  ];
  frogs.forEach(f=>{
    const model=makePhotoFrog(f.key),rad=pineRadius(f.y)*.99+.42;
    model.position.set(Math.cos(f.a)*rad,f.y,Math.sin(f.a)*rad);
    const outward=Math.atan2(Math.cos(f.a),Math.sin(f.a));
    f.yaw=Math.sin(f.a)>0?outward*.59:outward;
    model.rotation.y=f.yaw;
    model.scale.setScalar(f.s);
    tree.add(model);
    model.traverse(child=>{child.userData.frog=f});
    f.model=model;
  });

  let lit=true, selected=null, gifOpen=false, last=0, notifyTimer;
  function notify(text){get('status').textContent=text;clearTimeout(notifyTimer);notifyTimer=setTimeout(()=>get('status').textContent='',1850)}
  function toggleLights(){
    lit=!lit;get('lights').setAttribute('aria-pressed',String(lit));
    get('lights').querySelector('span').textContent=lit?'熄灭彩灯':'点亮圣诞树';
    bulbs.forEach(b=>b.material.emissiveIntensity=lit?1.4:0);
    bright.forEach(a=>a.visible=lit);
    starGlow.visible=lit;star.material.emissiveIntensity=lit?1.08:.06;
    playBell(lit?784:523);
  }
  get('lights').onclick=toggleLights;
  get('snow').onclick=event=>{snow.visible=!snow.visible;event.currentTarget.setAttribute('aria-pressed',String(snow.visible))};
  get('spin').onclick=event=>{orbit.autoRotate=!orbit.autoRotate;event.currentTarget.setAttribute('aria-pressed',String(orbit.autoRotate))};
  get('reset').onclick=()=>{orbit.autoRotate=false;get('spin').setAttribute('aria-pressed','false');orbit.reset();resize();notify('视角已恢复')};
  if(matchMedia('(pointer: coarse)').matches)get('hint').textContent='单指旋转 · 双指缩放 · 轻点奶蛙';

  function hideReaction(){
    selected=null;gifOpen=false;get('reaction').hidden=true;get('gif').hidden=true;get('gif').removeAttribute('src');
  }
  function reveal(f) {
    selected=f;f.tapped=performance.now();gifOpen=false;
    get('frog-name').textContent=f.name;get('frog-line').textContent=f.line;get('reaction').hidden=false;
    get('gif').hidden=true;get('gif').removeAttribute('src');get('gif-button').textContent='看原版动图';
    get('gif-button').setAttribute('aria-expanded','false');
    playBell(880);
  }
  get('close').onclick=hideReaction;
  get('gif-button').onclick=()=>{
    if(!selected)return;
    gifOpen=!gifOpen;
    const image=get('gif');image.hidden=!gifOpen;image.alt=selected.name+'动图';
    if(gifOpen)image.src='assets/'+selected.key+'-anim.webp';
    else image.removeAttribute('src');
    get('gif-button').textContent=gifOpen?'收起动图':'看原版动图';
    get('gif-button').setAttribute('aria-expanded',String(gifOpen));
  };

  const ray=new T.Raycaster(), ndc=new T.Vector2();
  const interactables=[star,...frogs.map(f=>f.model)];
  function pick(event){
    const bounds=renderer.domElement.getBoundingClientRect();
    ndc.set((event.clientX-bounds.left)/bounds.width*2-1,1-(event.clientY-bounds.top)/bounds.height*2);
    ray.setFromCamera(ndc,camera);
    const hit=ray.intersectObjects(interactables,true)[0];
    if(!hit)return null;
    // The projection can hit an ornament on the far side through the needles.
    return hit.object===star || hit.point.x*camera.position.x+hit.point.z*camera.position.z>-.5?hit.object:null;
  }
  let down=null, keyboardFrog=-1;
  const canvas=renderer.domElement;
  canvas.addEventListener('pointerdown',e=>{down=e.isPrimary?{x:e.clientX,y:e.clientY,id:e.pointerId}:null});
  canvas.addEventListener('pointercancel',()=>{down=null});
  canvas.addEventListener('pointerup',e=>{
    if(!down||e.pointerId!==down.id||Math.hypot(down.x-e.clientX,down.y-e.clientY)>8){down=null;return}
    down=null;const item=pick(e);
    if(item===star)toggleLights();
    else if(item?.userData.frog)reveal(item.userData.frog);
  });
  canvas.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')canvas.style.cursor=down?'grabbing':pick(e)?'pointer':'grab'});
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
      const visible=frogs.filter(f=>f.model.position.x*camera.position.x+f.model.position.z*camera.position.z>0);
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
      if(lit)bright.forEach((a,i)=>a.material.opacity= .68+.20*Math.sin(t*.0019+i*1.59));
      star.rotation.y=.16*Math.sin(t*.0012);
    }
    frogs.forEach((f,i)=>{
      const elapsed=t-(f.tapped??-2000);
      const bounce=elapsed<870&&!reduced? Math.sin(elapsed*.010)*Math.pow(1-elapsed/870,2):0;
      f.model.position.y=f.y+bounce*.35;
      f.model.rotation.z=bounce*.39+(reduced?0:Math.sin(t*.0014+i)*.047);
      f.model.rotation.y=f.yaw+bounce*.54;
    });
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
