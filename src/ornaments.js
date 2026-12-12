import * as T from 'three';

// Normalized outlines for the few portraits photographed against detailed scenery.
// They clip the sprite in the scene only. Both views sample the same original file.
const outlines={
  rub:'M36 100 L37 75 Q32 61 40 48 Q44 33 61 20 C70 -7 110 5 93 34 L100 44 L100 73 L90 80 L82 100 L76 100 L74 96 L57 94 L55 100 Z',
  smirk:'M12 100 Q14 75 12 59 Q11 41 19 29 C31 0 65 5 81 26 Q95 41 91 66 Q90 83 97 100 Z',
  blush:'M18 100 L21 78 Q10 69 0 59 L0 38 Q8 24 27 17 Q34 16 25 29 L32 25 Q42 0 66 4 Q84 8 87 34 Q88 51 100 65 L100 100 Z',
  smug:'M0 100 L0 60 L16 47 Q12 41 19 32 Q27 8 53 13 Q75 12 81 31 Q100 44 77 57 L100 71 L100 90 L73 97 Z'
};
const alphaOnly=new Set(['selfie','splash','laptop','stand','night']);
const softShadow=new Set(['love','tilt','wink','victory','cheek','grapes','kick','mushroom','rest','lotus','curious','milk','grin','weight','walk','down','balance']);
const portraits=new Set(['chin','cross','laugh','inspect','thumb','foot','hush','shock','salute','peace','phone','smug','point','peek','hips','heart','shy','proud','blush','read','suit','rub','smirk','wave','hands','angel','belly','angry','robe','profile','lean']);
const warmFloor=new Set(['love','tilt','wink','kick','victory','grapes','mushroom','cheek']);
const sample=document.createElement('canvas');
const ctx=sample.getContext('2d',{willReadFrequently:true});

function coverage(image,key){
  const ratio=Math.min(1,320/Math.max(image.width,image.height));
  const w=sample.width=Math.round(image.width*ratio);
  const h=sample.height=Math.round(image.height*ratio);
  if(outlines[key]){
    ctx.scale(w/100,h/100);
    ctx.fill(new Path2D(outlines[key]));
  }else{
    ctx.drawImage(image,0,0,w,h);
  }
  const rgba=ctx.getImageData(0,0,w,h).data;
  const mask=new Uint8Array(w*h);
  const hasAlpha=outlines[key]||alphaOnly.has(key);
  const floor=softShadow.has(key);
  const lightFloor=warmFloor.has(key);
  for(let i=0;i<mask.length;i++){
    const p=4*i;
    const r=rgba[p], g=rgba[p+1], b=rgba[p+2];
    // Neutral studio backdrop and floor shadows are outside the printable area.
    const atFloor=floor&&i>w*h*.78;
    const background=Math.min(r,g,b)>(atFloor?72:128) &&
      Math.max(r,g,b)-Math.min(r,g,b)<(atFloor?(lightFloor?75:53):31);
    mask[i]=rgba[p+3]>=100&&(hasAlpha||!background)?255:0;
    if(lightFloor&&i>w*h*.83&&b>110)mask[i]=0;
    if(key==='read'&&i>h*w*.87)mask[i]=0;
    if(key==='raise'&&i>w*h*.81){
      const x=(i%w)/w,y=i/(w*h);
      if(y>.94||((x<.29||x>.76)&&y>.907)||(b>110&&r-b<66))mask[i]=0;
    }
    if(key==='roar'&&i>w*h*.7&&Math.max(r,g,b)-Math.min(r,g,b)<23&&b>48)mask[i]=0;
  }
  // Keep islands such as a floating heart but ignore small detached flecks.
  const queue=new Int32Array(w*h);
  function flood(start,from,to){
    let end=1;
    mask[start]=to;
    queue[0]=start;
    for(let j=0;j<end;j++){
      const k=queue[j];
      if(k%w&&mask[k-1]===from){mask[k-1]=to;queue[end++]=k-1}
      if((k+1)%w&&mask[k+1]===from){mask[k+1]=to;queue[end++]=k+1}
      if(mask[k-w]===from){mask[k-w]=to;queue[end++]=k-w}
      if(mask[k+w]===from){mask[k+w]=to;queue[end++]=k+w}
    }
    return end;
  }
  for(let i=0;i<mask.length;i++)if(mask[i]===255){
    const size=flood(i,255,1);
    if(size<w*h*.0016)for(let j=0;j<size;j++)mask[queue[j]]=0;
  }
  // Protect highlights and white props inside the silhouette.
  if(!hasAlpha)for(let i=0;i<mask.length;i++)if(mask[i]===0){
    const size=flood(i,0,2);
    if(floor&&i>w*h*.8)continue;
    if(key!=='belly'&&key!=='vest'&&size>w*h*.006)continue;
    let interior=true;
    for(let j=0;j<size;j++){
      const k=queue[j];
      if(k<w||k>=w*(h-1)||!((k+1)%w)||!(k%w)){interior=false;break}
    }
    if(interior)for(let j=0;j<size;j++)mask[queue[j]]=1;
  }
  let left=w,right=0,top=h,bottom=0;
  for(let i=0;i<mask.length;i++){
    mask[i]=mask[i]===1?255:0;
    if(!mask[i])continue;
    const x=i%w,y=Math.floor(i/w);
    left=Math.min(left,x);right=Math.max(right,x);
    top=Math.min(top,y);bottom=Math.max(bottom,y);
  }
  if(top>bottom)throw Error('Empty ornament: '+key);
  // Round off the lower edge of head-and-shoulders photos at the frame boundary.
  if(portraits.has(key)){
    const mid=(left+right)/2, radius=(right-left+1)/2;
    for(let x=left;x<=right;x++){
      const cut=bottom-(bottom-top)*.19*(1-Math.sqrt(1-((x-mid)/radius)**2));
      for(let y=bottom;y>cut;y--)mask[y*w+x]=0;
    }
  }
  // Attach the cap to a real, contiguous patch at the upper edge.
  let start=left, best=0, hook=left;
  const row=Math.min(bottom,top+2);
  for(let x=left;x<=right;x++){
    if(mask[row*w+x]===0)start=x+1;
    else if(x-start+1>best){best=x-start+1;hook=(x+start+1)/2}
  }
  const factor=1.45/Math.max(bottom-top+1,(right-left+1)*.98);
  const map=new T.DataTexture(mask,w,h,T.RedFormat);
  map.flipY=true;
  map.magFilter=T.LinearFilter;
  map.minFilter=T.LinearMipmapLinearFilter;
  map.generateMipmaps=true;
  map.needsUpdate=true;
  return {
    map, width:w*factor, height:h*factor,
    hook:new T.Vector2(hook/w,1-row/h),
    center:new T.Vector2((left+right+1)/(2*w),1-(top+bottom+1)/(2*h)),
    contains(uv){
      const x=Math.floor(uv.x*w),y=Math.floor((1-uv.y)*h);
      return mask[y*w+x]===255;
    }
  };
}

const loader=new T.TextureLoader();
export async function ornament(meme){
  const texture=await loader.loadAsync(meme.image);
  texture.colorSpace=T.SRGBColorSpace;
  const shape=coverage(texture.image,meme.key);
  const material=new T.SpriteMaterial({
    map:texture,alphaMap:shape.map,alphaTest:.5,toneMapped:false,
    transparent:false,alphaToCoverage:true
  });
  // RedFormat stores one coverage value per texel instead of three replicated channels.
  material.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <alphamap_fragment>',
      'diffuseColor.a *= texture2D(alphaMap, vAlphaMapUv).r;');
  };
  const sprite=new T.Sprite(material);
  sprite.frustumCulled=false;
  sprite.userData.shape=shape;
  const intersect=sprite.raycast;
  sprite.raycast=function(raycaster,hits){
    const results=[];
    intersect.call(this,raycaster,results);
    for(const hit of results)if(shape.contains(hit.uv))hits.push(hit);
  };
  return sprite;
}
