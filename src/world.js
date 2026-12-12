import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { random, matte, starTopper, woodenTrunk, treeGarland, hangerDrop } from './models.js';
import { createMosaic, formationNames, memes } from './mosaic.js';
import { illuminate } from './illumination.js';
import { addStardust } from './stardust.js';
import { attachZoom } from './zoom.js';
import { addFrost, addFestiveDecor } from './festive.js';
import { attachPull } from './pull.js';

const get = id => document.getElementById(id);
const world = get('world');
const controls = document.querySelector('.formations');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const turn = Math.PI * 2;

const music = get('music');
const sound = get('sound');
music.volume = .55;
function updateMusicButton() {
  sound.setAttribute('aria-pressed',String(!music.paused));
  sound.querySelector('span').textContent=music.paused?'音乐关':'音乐开';
}
music.addEventListener('playing',updateMusicButton);
music.addEventListener('pause',updateMusicButton);
sound.onclick=async ()=>{
  get('music-status').textContent='';
  if(!music.paused){
    music.pause();
    return;
  }
  try {
    await music.play();
  } catch(error) {
    if(error.name==='AbortError')return;
    get('music-status').textContent='音乐加载失败，请点击重试';
    updateMusicButton();
  }
};

// The ends of these tapered sections bound the stand, ornaments and star.
const treeProfile = [
  [-.07,4.7],[1.6,4.72],[3.5,3.96],[5.45,3.03],[7.36,1.92],[8.95,1],[10.2,.65]
];

function glowTexture(stops) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext('2d');
  const glow = ctx.createRadialGradient(32,32,0,32,32,32);
  for (const [stop,alpha] of stops) glow.addColorStop(stop,'rgba(255,255,255,'+alpha+')');
  ctx.fillStyle = glow;
  ctx.fillRect(0,0,64,64);
  return new T.CanvasTexture(canvas);
}

function points(scene, count, positionAt, material) {
  const positions = new Float32Array(count * 3);
  for (let i=0;i<count;i++) positions.set(positionAt(i),i*3);
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position',new T.BufferAttribute(positions,3));
  const cloud = new T.Points(geometry,material);
  scene.add(cloud);
  return cloud;
}

function addTreeLights(scene) {
  const map = glowTexture([[0,1],[.24,1],[.41,.68],[.64,.18],[1,0]]);
  const r = random(76952);
  const radiusAt = y => Math.max(.035,4.58-.49*y);
  const fromPolar = (y,radius,angle) => [radius*Math.cos(angle),y,radius*Math.sin(angle)];
  const branchLight = () => {
    const y = .85+8.15*(1-(1-r())**.72);
    const angle = r()*turn;
    const radius = radiusAt(y)*(.24+.75*Math.sqrt(r()));
    return fromPolar(y,radius,angle);
  };
  const material = (color,size,opacity) => new T.PointsMaterial({
    color,size,opacity,map,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false
  });
  points(scene,2220,branchLight,material(0xd2eeff,.118,.95));
  return points(scene,255,branchLight,material(0xfff5d9,.235,.94));
}

function glowMaterial(color,opacity) {
  return new T.MeshBasicMaterial({
    color,opacity,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false
  });
}

function addGarland(parent) {
  const elapsed={value:0};
  const material=new T.ShaderMaterial({
    uniforms:{
      elapsed,
      amber:{value:new T.Color(0x83bafa)},
      white:{value:new T.Color(0xffffff)}
    },
    vertexShader:`
      varying float along;
      varying float facing;
      void main() {
        vec4 view = modelViewMatrix * vec4(position, 1.0);
        along = uv.x;
        facing = max(0.0, dot(normalize(normalMatrix * normal), normalize(-view.xyz)));
        gl_Position = projectionMatrix * view;
      }
    `,
    fragmentShader:`
      uniform float elapsed;
      uniform vec3 amber;
      uniform vec3 white;
      varying float along;
      varying float facing;
      void main() {
        float sweep = pow(.5 + .5*cos(6.2831853*(along*3.0 - elapsed*.58)), 9.0);
        vec3 color = mix(amber, white, .25 + .75*sweep) * (.78 + .25*facing);
        gl_FragColor = vec4(color, 1.0);
        #include <colorspace_fragment>
      }
    `,
    toneMapped:false
  });
  parent.add(new T.Mesh(new T.TubeGeometry(treeGarland,768,.028,8),material));
  parent.add(new T.Mesh(new T.TubeGeometry(treeGarland,768,.068,8),glowMaterial(0x8bcaff,.26)));
  parent.add(new T.Mesh(new T.TubeGeometry(treeGarland,768,.14,8),glowMaterial(0x6babff,.095)));
  return elapsed;
}

function addHangers(parent,poses) {
  const hangers=poses.filter(pose=>pose.anchor);
  const metal=matte(0xffdc99,.35,.36);
  const hook=new T.InstancedMesh(new T.TorusGeometry(.068,.014,8,20),metal,hangers.length);
  const cord=new T.InstancedMesh(new T.CylinderGeometry(.013,.013,hangerDrop-.095,8),metal,hangers.length);
  const collar=new T.InstancedMesh(new T.CylinderGeometry(.037,.059,.046,12),metal,hangers.length);
  const mount=new T.Object3D();
  for(const [i,{anchor,rotation}] of hangers.entries()){
    mount.position.copy(anchor);
    mount.position.y-=.027;
    mount.quaternion.copy(rotation);
    mount.updateMatrix();
    hook.setMatrixAt(i,mount.matrix);
    mount.position.y=anchor.y-(hangerDrop+.075)/2;
    mount.updateMatrix();
    cord.setMatrixAt(i,mount.matrix);
    mount.position.y=anchor.y-hangerDrop+.018;
    mount.updateMatrix();
    collar.setMatrixAt(i,mount.matrix);
  }
  parent.add(hook,cord,collar);
}

function start() {
  const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));
  renderer.toneMapping=T.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.16;
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFShadowMap;
  renderer.shadowMap.autoUpdate=false;
  renderer.shadowMap.needsUpdate=true;
  const canvas=renderer.domElement;
  canvas.tabIndex=0;
  function labelScene(name){
    const hint=name==='tree' ? '拖动星星或树干，松手摇一摇。按空格点亮星星。' : '';
    canvas.setAttribute('aria-label',formationNames[name]+'场景。拖动或方向键旋转，加号和减号缩放，放大后双指或右键平移，按 0 复位。回车查看奶蛙。'+hint);
  }
  labelScene('tree');
  world.append(canvas);
  const scene=new T.Scene();
  const camera=new T.PerspectiveCamera(37,1,.15,140);
  camera.position.set(0,5.7,20.9);
  const orbit=new OrbitControls(camera,canvas);
  orbit.target.set(0,4.45,0);
  orbit.enablePan=false;
  orbit.enableDamping=!reduced;
  orbit.minPolarAngle=Math.PI*.34;
  orbit.maxPolarAngle=Math.PI*.54;
  orbit.autoRotateSpeed=.58;
  orbit.rotateSpeed=.7;
  orbit.update();
  get('spin').onclick=event=>{
    orbit.autoRotate=!orbit.autoRotate;
    event.currentTarget.setAttribute('aria-pressed',String(orbit.autoRotate));
  };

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
  const rim=new T.DirectionalLight(0x74dfff,3.1);
  rim.position.set(4,7,-6);scene.add(rim);
  const fill=new T.DirectionalLight(0xe2e9ff,.56);
  fill.position.set(6,5,4);scene.add(fill);

  const rig=new T.Group();
  scene.add(rig);
  const mosaic=createMosaic(rig);
  const treeDecorations=new T.Group();
  rig.add(treeDecorations);
  const trunk=woodenTrunk();
  treeDecorations.add(trunk);
  const topper=starTopper();
  topper.position.set(0,9.53,0);
  topper.castShadow=true;
  treeDecorations.add(topper);
  const softGlow=glowTexture([[0,1],[.14,.60],[.39,.16],[1,0]]);
  const halo=new T.Sprite(new T.SpriteMaterial({
    color:0xa6d8ff,map:softGlow,transparent:true,opacity:.82,blending:T.AdditiveBlending,depthWrite:false
  }));
  halo.position.set(0,9.53,.06);
  halo.scale.setScalar(3.4);
  treeDecorations.add(halo);

  const garlandClock=addGarland(treeDecorations);
  addHangers(treeDecorations,mosaic.layouts.tree);
  const sparkles=addTreeLights(treeDecorations);
  const frost=addFrost(treeDecorations);
  const decor=addFestiveDecor(treeDecorations,mosaic.layouts.tree);

  const illumination=illuminate(scene,treeDecorations,topper);
  let litUntil=0;
  function lightStar(){
    hideReaction();
    litUntil=performance.now()+1200;
    if(!reduced){
      const at=topper.getWorldPosition(starCenter);
      illumination.celebrate(at.y,at.x,at.z);
    }
  }

  const dust=addStardust(scene);
  const zoom=attachZoom(camera,orbit,canvas,reduced,hideReaction);
  const wish=get('wish');
  let wishTimer;
  function showWish(text){
    hideReaction();
    clearTimeout(wishTimer);
    wish.textContent=text;
    wish.hidden=false;
    wishTimer=setTimeout(()=>wish.hidden=true,3000);
  }

  const reaction=get('reaction'), image=get('gif'), gifButton=get('gif-button');
  let selected=null, gifOpen=false;
  function hideReaction(){
    const restoreFocus=reaction.contains(document.activeElement);
    selected=null;
    reaction.hidden=true;
    image.removeAttribute('src');
    if(restoreFocus)canvas.focus();
  }
  function reveal(tile){
    wish.hidden=true;
    selected=memes[tile.memeIndex];
    tile.tapped=performance.now();
    gifOpen=false;
    get('frog-name').textContent=selected.name;
    reaction.hidden=false;
    image.src=selected.image;
    image.alt=selected.name+'原图';
    get('source').href=selected.source;
    gifButton.hidden=!selected.animation;
    gifButton.textContent='看原版动图';
    gifButton.setAttribute('aria-expanded','false');
  }
  get('close').onclick=hideReaction;
  gifButton.onclick=()=>{
    if(!selected?.animation)return;
    gifOpen=!gifOpen;
    image.alt=selected.name+(gifOpen?'动图':'原图');
    image.src=gifOpen?selected.animation:selected.image;
    gifButton.textContent=gifOpen?'收起动图':'看原版动图';
    gifButton.setAttribute('aria-expanded',String(gifOpen));
  };

  let formation='tree', morph=null, lastShadow=0;
  const buttons=[...controls.querySelectorAll('[data-formation]')];

  function switchFormation(name){
    if(name===formation)return;
    zoom.reset();
    formation=name;
    wish.hidden=true;
    get('shake').hidden=name!=='tree';
    illumination.setShape(name);
    litUntil=0;
    labelScene(name);
    hideReaction();
    for(const button of buttons){
      button.setAttribute('aria-pressed',String(button.dataset.formation===name));
    }
    const slots=mosaic.layouts[name];
    if(reduced){
      mosaic.entries.forEach((tile,i)=>{
        tile.position.copy(slots[i].position);
        tile.attachment=slots[i].attachment??0;
        tile.formScale=slots[i].scale;
      });
      treeDecorations.visible=name==='tree';
      renderer.shadowMap.needsUpdate=true;
      return;
    }
    treeDecorations.visible=false;
    const starts=mosaic.entries.map(tile=>({
      position:tile.position.clone(),attachment:tile.attachment,roll:tile.roll,scale:tile.formScale
    }));
    morph={at:performance.now(),starts,slots};
  }
  function animateFormation(t){
    if(!morph)return;
    const elapsed=(t-morph.at)/1000;
    mosaic.entries.forEach((tile,i)=>{
      const p=T.MathUtils.clamp((elapsed-tile.delay)/1.25,0,1);
      const smooth=p*p*(3-2*p);
      const spread=.16*Math.sin(p*Math.PI);
      const from=morph.starts[i], to=morph.slots[i];
      tile.position.lerpVectors(from.position,to.position,smooth).addScaledVector(tile.burst,spread);
      tile.attachment=T.MathUtils.lerp(from.attachment,to.attachment??0,smooth);
      tile.roll=from.roll*(1-smooth)+.35*Math.sin(p*turn)*(i%2?1:-1);
      tile.formScale=T.MathUtils.lerp(from.scale,to.scale,smooth);
    });
    if(elapsed>=1.48){
      morph=null;
      treeDecorations.visible=formation==='tree';
      illumination.celebrate(formation==='tree'?topper.position.y*rig.userData.height:5.6);
      renderer.shadowMap.needsUpdate=true;
    }else if(t-lastShadow>90){
      lastShadow=t;
      renderer.shadowMap.needsUpdate=true;
    }
  }
  for(const button of buttons)button.onclick=()=>switchFormation(button.dataset.formation);

  const ray=new T.Raycaster(), ndc=new T.Vector2();
  const starCenter=new T.Vector3();

  function pick(event){
    const bounds=canvas.getBoundingClientRect();
    ndc.set((event.clientX-bounds.left)/bounds.width*2-1,1-(event.clientY-bounds.top)/bounds.height*2);
    if(treeDecorations.visible){
      topper.getWorldPosition(starCenter).project(camera);
      const distance=Math.hypot((ndc.x-starCenter.x)*bounds.width/2,(ndc.y-starCenter.y)*bounds.height/2);
      const radius=bounds.height*.33*camera.projectionMatrix.elements[5]/camera.position.distanceTo(topper.position);
      if(distance<Math.max(21,radius))return topper;
    }
    ray.setFromCamera(ndc,camera);
    const hit=ray.intersectObjects(treeDecorations.visible?[trunk,...decor.tags,...mosaic.meshes]:mosaic.meshes,false)[0];
    if(hit?.object===trunk||hit?.object.userData.wish)return hit.object;
    return hit?.object.userData.tile ?? null;
  }
  const pull=attachPull({canvas,camera,orbit,rig,tiles:mosaic.entries,tree:treeDecorations,
    pick,topper,trunk,reduced,hideReaction,release(amount){
      if(amount<.1||reduced)return;
      const at=topper.getWorldPosition(starCenter);
      illumination.celebrate(at.y-.42,at.x,at.z);
      litUntil=performance.now()+1050;
    }});
  get('shake').onclick=()=>{
    pull.shake();
    showWish('试试拉住树顶的星星，再松开！');
  };
  let down=null, keyboardFrog=-1;
  canvas.addEventListener('pointerdown',e=>{down=e.isPrimary&&e.button===0?{x:e.clientX,y:e.clientY,id:e.pointerId}:null});
  canvas.addEventListener('pointercancel',()=>{down=null});
  canvas.addEventListener('pointerup',e=>{
    if(!down||e.pointerId!==down.id||Math.hypot(down.x-e.clientX,down.y-e.clientY)>8){down=null;return}
    down=null;const item=pick(e);
    if(item===topper)lightStar();
    else if(item===trunk)pull.shake();
    else if(item?.userData?.wish){
      showWish(item.userData.wish);
      pull.shake();
    }
    else if(item)reveal(item);
  });
  let hoverTime=-Infinity;
  canvas.addEventListener('pointermove',e=>{
    if(down&&Math.hypot(down.x-e.clientX,down.y-e.clientY)>8)down=null;
    if(e.pointerType!=='mouse'||e.timeStamp-hoverTime<55)return;
    hoverTime=e.timeStamp;
    canvas.style.cursor=down?'grabbing':pick(e)?'pointer':'grab';
  });

  const up=new T.Vector3(0,1,0);
  const relative=new T.Vector3();
  canvas.addEventListener('keydown',e=>{
    relative.copy(camera.position).sub(orbit.target);
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();
      relative.applyAxisAngle(up,e.key==='ArrowLeft'?-.15:.15);
      camera.position.copy(orbit.target).add(relative);
      orbit.update();
    }else if(['-','+','='].includes(e.key)){
      e.preventDefault();
      zoom.step(e.key==='-'?-1:1);
    }else if(e.key==='0'){
      zoom.reset();
    }else if(e.code==='Space'&&treeDecorations.visible){
      e.preventDefault();
      if(!e.repeat)lightStar();
    }else if(e.key==='Enter'){
      const visible=mosaic.entries.filter(f=>f.formScale>=.02&&f.position.x*camera.position.x+f.position.z*camera.position.z>=0);
      if(visible.length)reveal(visible[(++keyboardFrog)%visible.length]);
    }
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape')hideReaction()});

  let framedAngle;
  function frameTree(){
    framedAngle=orbit.getPolarAngle();
    const sinElevation=Math.cos(framedAngle);
    const cosElevation=Math.sin(framedAngle);
    const halfHeight=.965*Math.tan(T.MathUtils.degToRad(camera.fov/2));
    const halfWidth=halfHeight*camera.aspect;
    let distance=0;
    for(const [y,radius] of treeProfile){
      // Project each circular section against the horizontal and vertical frustum planes.
      const height=y*rig.userData.height-orbit.target.y;
      const depth=height*sinElevation;
      const vertical=height*cosElevation/halfHeight;
      distance=Math.max(distance,
        depth+radius*Math.hypot(cosElevation,1/halfWidth),
        depth+vertical+radius*Math.abs(cosElevation-sinElevation/halfHeight),
        depth-vertical+radius*Math.abs(cosElevation+sinElevation/halfHeight));
    }
    relative.copy(camera.position).sub(orbit.target).setLength(distance);
    camera.position.copy(orbit.target).add(relative);
    camera.lookAt(orbit.target);
  }
  function resize(){
    const {clientWidth:w,clientHeight:h}=world;
    if(!w||!h)return;
    renderer.setSize(w,h,false);
    illumination.resize(canvas.height);
    dust.resize(w,h,renderer.getPixelRatio());
    camera.aspect=w/h;
    rig.userData.height=1+.135*(1-T.MathUtils.smoothstep(camera.aspect,.49,.78));
    const targetY=4.45*rig.userData.height;
    camera.position.y+=targetY-orbit.target.y;
    orbit.target.y=targetY;
    frameTree();
    zoom.resize(w,h);
  }
  new ResizeObserver(resize).observe(world);
  resize();

  let last=0;
  renderer.setAnimationLoop(t=>{
    const dt=Math.min(.05,(t-(last||t))/1000);last=t;
    orbit.update(dt);
    zoom.update(dt);
    if(Math.abs(orbit.getPolarAngle()-framedAngle)>.0001)frameTree();
    if(!reduced){
      dust.update(dt,orbit.getAzimuthalAngle());
      sparkles.material.opacity=.82+.10*Math.sin(t*.0019);
      garlandClock.value+=dt;
      illumination.update(dt);
    }
    const flash=litUntil>t ? (reduced?1:(litUntil-t)/1200) : 0;
    topper.material.emissiveIntensity=.26+flash*1.3;
    halo.scale.setScalar(3.4+flash*2.2);
    topper.rotation.y=orbit.getAzimuthalAngle()+(reduced?0:.24*Math.sin(t*.0013));
    animateFormation(t);
    const motion=pull.update(dt);
    frost(reduced?0:dt,canvas.height*1.48,motion.energy);
    decor.update(reduced?0:t*.001,motion.swing);
    mosaic.draw(t,reduced);
    renderer.render(scene,camera);
  });
  mosaic.ready.then(()=>{world.dataset.ready='true'}).catch(error=>{
    console.error(error);
    world.dataset.ready='partial';
  });
}

try {
  start();
} catch(error) {
  console.error(error);
  get('zoom').hidden=true;
  get('shake').hidden=true;
  controls.hidden=true;
  get('unsupported').hidden=false;
}
