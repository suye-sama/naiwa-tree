'use strict';
const W=480,H=319, CX=240;
function rand(seed){return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}}
function surface(w=W,h=H){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function poly(g,pts,c){const lo=Math.floor(Math.min(...pts.map(p=>p[1]))),hi=Math.ceil(Math.max(...pts.map(p=>p[1])));for(let y=lo;y<hi;y++){let xs=[];for(let i=0,j=pts.length-1;i<pts.length;j=i++){let [a,b]=pts[i],[d,e]=pts[j];if((b<=y+.5&&e>y+.5)||(e<=y+.5&&b>y+.5))xs.push(a+(y+.5-b)*(d-a)/(e-b))}xs.sort((a,b)=>a-b);for(let i=0;i<xs.length;i+=2)rect(g,Math.round(xs[i]),y,Math.round(xs[i+1])-Math.round(xs[i]),1,c)}}
function line(g,x,y,X,Y,c,width=1){const n=Math.max(Math.abs(X-x),Math.abs(Y-y));for(let t=0;t<=n;t++)rect(g,x+(X-x)*t/(n||1),y+(Y-y)*t/(n||1),width,width,c)}
function twinkle(g,x,y,s,c){rect(g,x-s,y,s*2+1,1,c);rect(g,x,y-s,1,s*2+1,c);if(s>2)rect(g,x-1,y-1,3,3,c)}
function sprite(g,rows,pal,x,y,s=1){rows.forEach((r,j)=>[...r].forEach((v,i)=>{if(pal[v])rect(g,x+i*s,y+j*s,Math.round(x+(i+1)*s)-Math.round(x+i*s),Math.round(y+(j+1)*s)-Math.round(y+j*s),pal[v])}))}
function sky(){const c=surface(),g=c.getContext('2d'),r=rand(195);let gradient=g.createLinearGradient(0,0,0,245);gradient.addColorStop(0,'#171d38');gradient.addColorStop(.5,'#353658');gradient.addColorStop(.85,'#706081');gradient.addColorStop(1,'#aa849a');g.fillStyle=gradient;g.fillRect(0,0,W,H);
for(let i=0;i<178;i++){let x=r()*W,y=r()*191,s=r();if(s>.91)twinkle(g,x,y,2,r()>.45?'#f5d6a0':'#a3accd');else rect(g,x,y,s>.65?2:1,1,s>.55?'#c1bed2':'#767f9f')}
for(let i=0;i<26;i++){let x=r()*W,y=105+r()*94;rect(g,x,y,13+r()*48,1+r()*2,'#a194b328')}
const moon=['.....gggg....','...ggg.......','..ggg........','.gggg........','.gggg........','ggggg........','gggggg.......','.gggggg....g.','.ggggggggggg.','..ggggggggg..','....ggggg....'];sprite(g,moon,{g:'#ffe8ad'},381,44,1.4);
function ridge(points,base,cap,shade){poly(g,[...points,[480,255],[0,255]],base);for(let i=1;i<points.length-1;i++){let [x,y]=points[i],[a,b]=points[i-1],[d,e]=points[i+1];if(b>y&&e>y){let w=(x-a)*.46,h=(b-y)*.46;poly(g,[[x-w,y+h],[x,y],[x+(d-x)*.5,y+(e-y)*.5],[x+3,y+5],[x+1,y+8],[x-3,y+5],[x-8,y+12],[x-6,y+8]],cap);poly(g,[[x,y+1],[x+(d-x)*.82,y+(e-y)*.82],[x+10,y+14]],shade)}}}
ridge([[0,194],[28,166],[49,180],[94,143],[125,171],[155,156],[188,182],[226,148],[269,179],[309,159],[341,178],[390,141],[425,171],[451,150],[480,172]],'#5a5d86','#9c91ac','#6e6d94');
ridge([[0,178],[32,200],[70,176],[95,194],[133,166],[172,195],[211,172],[254,192],[282,175],[321,194],[365,171],[402,194],[440,168],[480,193]],'#434f75','#80829f','#56618a');
function pine(x,b,h,w,d,l,snow=false){rect(g,x-1,b-h*.22,3,h*.24,d);for(let k=0;k<4;k++){let y=b-h+h*k*.18,bottom=y+h*(.39+k*.035),wid=w*(.33+k*.22);poly(g,[[x,y],[x-wid,bottom-2],[x-wid*.49,bottom-4],[x-wid*.61,bottom],[x,bottom-3],[x+wid*.63,bottom],[x+wid*.51,bottom-4],[x+wid,bottom-2]],d);poly(g,[[x,y],[x-wid,bottom-2],[x-wid*.3,bottom-6],[x-wid*.53,bottom-5],[x-1,y+h*.19]],l);if(snow&&k%2===0)line(g,x-1,y+3,x-wid*.59,bottom-h*.13,'#a0b4cc')}}
for(let layer=0;layer<3;layer++){let b=208+layer*16;poly(g,[[0,b-3],[55,b-9],[108,b+2],[201,b-8],[268,b+3],[370,b-12],[480,b],[480,270],[0,270]],['#4c587a','#384967','#263d56'][layer]);for(let x=-8;x<492;x+=4+r()*8){let h=12+r()*(18+layer*6);pine(x,b+r()*9,h,h*.19,['#4c5979','#374a68','#283e57'][layer],['#5a6787','#435774','#344d65'][layer])}}
poly(g,[[0,231],[32,225],[71,227],[105,238],[145,240],[183,236],[255,245],[310,229],[380,222],[421,225],[480,212],[480,H],[0,H]],'#a9bbd2');poly(g,[[0,244],[57,235],[108,241],[167,251],[241,250],[296,241],[369,230],[420,231],[480,224],[480,H],[0,H]],'#c5d3e3');
pine(21,242,64,16,'#20364a','#395164',true);pine(461,235,77,18,'#263c50','#40596a',true);pine(432,232,49,11,'#304659','#496373',true);
// A small snow-covered cabin on the forest edge.
rect(g,68,201,5,12,'#534453');rect(g,67,200,7,3,'#b9c3d7');[[70,196,4],[74,191,5],[72,186,6],[68,182,4]].forEach(([x,y,w])=>rect(g,x,y,w,2,'#b2a4b27a'));
poly(g,[[46,216],[58,203],[77,216],[77,235],[46,235]],'#594753');rect(g,70,216,15,18,'#444253');for(let y=220;y<235;y+=4)rect(g,46,y,39,1,'#34374b');poly(g,[[41,217],[56,201],[74,201],[90,217],[71,219],[56,206],[45,219]],'#33394c');poly(g,[[41,216],[56,199],[76,200],[91,216],[70,216],[55,204],[45,216]],'#e0e0e5');poly(g,[[57,201],[75,202],[86,213],[69,213]],'#a4b3ca');rect(g,51,222,8,8,'#e5aa6b');rect(g,52,222,5,6,'#ffe4a1');rect(g,54,222,1,8,'#76565a');rect(g,50,225,9,1,'#76565a');rect(g,66,220,7,14,'#3a3444');rect(g,77,221,5,6,'#f2bb79');rect(g,43,234,42,2,'#a9b6ca');
poly(g,[[0,263],[36,256],[91,258],[142,266],[199,263],[261,269],[328,256],[394,251],[447,254],[480,248],[480,H],[0,H]],'#dae2ed');poly(g,[[0,287],[40,279],[87,281],[142,273],[204,279],[260,278],[320,271],[370,276],[430,266],[480,269],[480,H],[0,H]],'#e6e9f1');
for(let i=0;i<130;i++){let x=r()*W,y=241+r()*78;rect(g,x,y,2+r()*11,1,r()>.55?'#f5f1f4':'#a9bbd28c')}
for(let i=0;i<5;i++){let x=365+i*12,y=250-i*1.5;rect(g,x,y-10,3,12,'#625b6c');rect(g,x,y-11,3,2,'#e1e2ed');if(i<4){line(g,x+2,y-7,x+12,y-9,'#82788a',2);line(g,x+2,y-3,x+12,y-5,'#82788a',1)}}
return c}
function star(g,x,y,s=1){const pat=['......a......','......a......','.....aba.....','.....aba.....','.aaaaabbaaaa.','aabbbbbbbbbaa','..abbbbbbbba.','...abbbccca..','....abbcca...','...abbabcca..','...aba.acca..','..aa.....aa..'];sprite(g,pat,{a:'#dc983f',b:'#ffe68a',c:'#f4bd54'},x-6*s,y-6*s,s)}
const tiers=[[52,100,24],[68,124,39],[89,151,55],[111,180,72],[137,209,88],[164,239,105],[195,267,124]];
function evergreen(){
 const c=surface(),g=c.getContext('2d'),r=rand(821);
 rect(g,CX-10,245,20,35,'#5c443c');rect(g,CX-7,251,5,29,'#97704e');rect(g,CX+3,248,4,30,'#755340');
 // Each crown is a fan of overlapping branches. Their tips curl above the shaded underside.
 for(let ti=tiers.length-1;ti>=0;ti--){
  const [t,b,w]=tiers[ti],h=b-t;
  const fringe=[];for(let i=-9;i<=9;i++){const a=i/9;fringe.push([CX+w*a,b-7*Math.abs(a)+(i%2?0:-5)+r()*3])}
  poly(g,[[CX,t-1],...fringe],'#123d39');
  const limbs=[-1,1,-.79,.79,-.59,.59,-.39,.39,-.19,.19,0];
  for(const a of limbs){
   const side=a<0?-1:1,abs=Math.abs(a),x=CX+a*w,y=b-9*abs+r()*4,spread=w*(.12+.03*(1-abs)),shoulder=CX+a*w*.44;
   const tip=[x,y-5*abs],under=[x-side*spread*.48,y+1],fork=[x-side*spread*.38,y-3],root=[CX+a*w*.045,t+1];
   const coords=[root,[shoulder,t+h*.44],[x-side*spread*.65,y-10],tip,under,fork,[x-side*spread*.95,y+2],[x-side*spread*1.13,y-1],[x-side*spread*1.4,y+1],[CX+a*w*.25,t+h*.65]];
   poly(g,coords,abs>.86?'#194d40':a<-.15?'#286449':a>.15?'#1a533f':'#245e45');
   const high=a<-.15?'#4e8961':a>.15?'#346f50':'#407d58';
   poly(g,[root,[shoulder+side*spread*.1,t+h*.46],[x-side*spread*.53,y-8],tip,[x-side*spread*.63,y-4],[x-side*spread*.52,y-6],[x-side*spread*1.11,y-7],[shoulder-side*spread*.28,t+h*.57]],high);
   for(let n=0;n<Math.max(3,spread*.6);n++){
    const v=.25+r()*.68,xx=CX+(x-CX)*v+(r()-.5)*spread*.65,yy=t+(y-t)*v,ln=2+r()*(1+ti*.5);
    line(g,xx,yy,xx+side*ln,yy+1+r()*2,r()>.53?'#78a47b':'#174c3e');
   }
   if(abs>.3&&r()>.2){const xx=x-side*spread*.8,yy=y-8;line(g,xx-2*side,yy-1,xx+side*spread*.3,yy+1,a<0?'#b4d1bb':'#8bb3a0',2);line(g,xx+side*spread*.38,yy+2,x-side*3,y-4,'#709c86',1)}
  }
 }
 return c
}
const garlands=[[78,16,7],[104,29,11],[135,49,13],[165,66,17],[197,83,19],[227,101,23]];
function garland(g,lit,t){const colors=['#ffc65f','#f37980','#8adbe3','#f1a9cf','#b0e29c'];garlands.forEach(([y,w,deep],j)=>{let py=0;for(let i=0;i<=2*w;i++){let v=i/(2*w),yy=y+Math.sin(Math.PI*v)*deep+(v-.5)*6,xx=CX-w+i;if(i)line(g,xx-1,py,xx,yy,'#b39254');py=yy;if(i%(j<2?9:13)===3){let col=colors[(Math.floor(i/12)+j)%5];if(lit){let pulse=((i+j+Math.floor(t))%5===0);rect(g,xx-2,yy-1,6,5,col+'35');rect(g,xx,yy,3,3,col);rect(g,xx,yy,1,1,'#fff4cc');if(pulse)twinkle(g,xx+1,yy+1,3,col+'ab')}else rect(g,xx,yy,2,2,'#636d66')}}})}
function packageArt(g,x,y,w,h,base,shadow,ribbon){rect(g,x+2,y+3,w,h,shadow);rect(g,x,y+2,w-2,h,base);rect(g,x,y,w+2,4,base);rect(g,x,y+4,w+2,1,shadow);rect(g,x+w*.42,y,4,h+2,ribbon);line(g,x+w*.47,y,x+w*.21,y-5,ribbon,2);line(g,x+w*.21,y-5,x+w*.15,y-3,ribbon,2);line(g,x+w*.15,y-3,x+w*.47,y,ribbon,2);line(g,x+w*.47,y,x+w*.69,y-5,ribbon,2);line(g,x+w*.69,y-5,x+w*.78,y-4,ribbon,2);line(g,x+w*.78,y-4,x+w*.47,y,ribbon,2)}
const holidayRows={
bell:['....aa....','...abba...','..acbbca..','..acbbca..','..acbbca..','.acbbbbca.','acccccccca','....aa....'],
heart:['.aa..aa.','abbabbba','acbbbbba','abbbbbaa','.abbbba.','..abba..','...aa...'],
cane:['..aaaa..','.abbcca.','abbcccca','accaacca','....abba','....abba','....acca','....acca','....abba','....abba'],
sock:['...aaaaa','...accca','...abbba','...abbba','.aabbbaa','abbbbba.','abbbba..','.aaaa...'],
bow:['aa.....aa','aba...aba','abbaaabba','.abbabba.','..ababa..','..ab.ba..','.aba.aba.'],
ball:['...aa...','..acca..','.abbbba.','abccbbba','abcbbbba','abbbbbba','.abbbba.','..aaaa..']};
const holidayPal={bell:['#ad7940','#eeb84e','#ffe39b'],heart:['#bc4b66','#ec7889','#ffd7c1'],cane:['#aa515f','#df6c74','#f3e6cb'],sock:['#9a4652','#e06d72','#fff0d6'],bow:['#a84b64','#e77c91','#efafac'],ball:['#537b98','#78bac9','#c6edf1']};
function holiday(g,key,x,y,s){const pat=holidayRows[key],p=holidayPal[key];sprite(g,pat,{a:p[0],b:p[1],c:p[2]},x-pat[0].length*s/2,y-pat.length*s/2,s)}
function logo(){let g=document.querySelector('#logo').getContext('2d');sprite(g,['.........rrr........','.......rrwwrr.......','......rrrrrrrw......','....wwwwwwwww.......','....ppp...ppp.......','...phhhp.phhhp......','..phwwhhphwwhhp.....','..phwkhhhhwkhhp.....','..phhhhhhhhhhhp.....','.phbbhhhhhhbbhhp....','.phhhhkhhkhhhhhp....','..phhhhkkhhhhhp.....','...pphhhhhhhpp......','.....ppppppp........'],{r:'#d6707d',w:'#ffece0',p:'#a58247',h:'#f3d27a',b:'#e8a582',k:'#453747'},0,2,2)}

