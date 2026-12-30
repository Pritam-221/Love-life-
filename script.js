document.addEventListener('error',e=>{const t=e.target,s=t.tagName==='IMG'&&t.getAttribute('src');if(s&&s.startsWith('assets/'))t.src=s.slice(7)},true);
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],R=Math.random,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,src=n=>`assets/memory-${String(n).padStart(2,'0')}.jpg`;
let cur=0,timers=[],audio,playing=false;const later=(f,ms)=>timers.push(setTimeout(f,ms));
/* 3D garden */
let setSky=()=>{};
try{
const T=THREE,r=new T.WebGLRenderer({canvas:$('#world'),antialias:true});r.setPixelRatio(Math.min(devicePixelRatio,2));
const sc=new T.Scene(),cam=new T.PerspectiveCamera(58,1,.1,120);
const paint=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'));return new T.CanvasTexture(c)};
const rad=(x,cx,cy,r0,stops)=>{const g=x.createRadialGradient(cx,cy,0,cx,cy,r0);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g};
const glowT=paint(64,64,x=>{x.fillStyle=rad(x,32,32,32,['#fff','rgba(255,240,210,.5)','rgba(255,240,210,0)']);x.fillRect(0,0,64,64)});
const flower=([a,b],n)=>paint(256,256,x=>{x.translate(128,128);
[[118,a,b],[88,b,a],[56,a,'#fff4ee']].forEach(([L,c1,c2],k)=>{for(let i=0;i<n;i++){x.save();x.rotate((i+k/2)*6.283/n);const g=x.createLinearGradient(0,0,0,-L);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.shadowColor='rgba(50,0,30,.45)';x.shadowBlur=10;x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-L*.55,-L*.4,-L*.35,-L*1.05,0,-L*.92);x.bezierCurveTo(L*.35,-L*1.05,L*.55,-L*.4,0,0);x.fill();x.restore()}});
x.fillStyle=rad(x,0,0,24,['#fff3a0','#f5a623','#8a4b12']);x.beginPath();x.arc(0,0,22,0,7);x.fill()});
const blooms=[['#b3124f','#ff8fb8'],['#e8890c','#ffe38a'],['#6a2fb5','#d9b3ff'],['#d9434e','#ffb59e'],['#f3c6d8','#ffffff'],['#8e0f24','#ff4d6a']].map((c,i)=>flower(c,[6,9,7,5,8,6][i]));
const flowers=[],sg=new T.CylinderGeometry(.012,.02,1,5),sm=new T.MeshBasicMaterial({color:0x2f7040});
for(let i=0;i<260;i++){const h=.25+R()*.95,x=(R()-.5)*24,z=7-R()*28,s=new T.Mesh(sg,sm);s.scale.y=h;s.position.set(x,h/2,z);sc.add(s);
const f=new T.Sprite(new T.SpriteMaterial({map:blooms[i%6],alphaTest:.4}));f.position.set(x,h,z);f.scale.setScalar(.3+R()*.32);f.material.rotation=R()*6;f.userData=f.material.rotation;sc.add(f);flowers.push(f)}
/* grass */
const v=[],col=[],C=new T.Color();for(let i=0;i<9000;i++){const x=(R()-.5)*30,z=9-R()*32,h=.15+R()*.4;v.push(x-.025,0,z,x+.025,0,z,x+(R()-.5)*.2,h,z);C.setHSL(.27+R()*.07,.5,.14);col.push(C.r,C.g,C.b,C.r,C.g,C.b);C.offsetHSL(0,0,.3);col.push(C.r,C.g,C.b)}
const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(v,3));gg.setAttribute('color',new T.Float32BufferAttribute(col,3));sc.add(new T.Mesh(gg,new T.MeshBasicMaterial({vertexColors:true,side:2})));
const ground=new T.Mesh(new T.PlaneGeometry(120,120),new T.MeshBasicMaterial({color:0x1f4a2a}));ground.rotation.x=-Math.PI/2;ground.position.y=-.01;sc.add(ground);
/* butterflies */
const wing=(a,b)=>paint(256,256,x=>{const shape=()=>{x.beginPath();x.moveTo(4,120);x.bezierCurveTo(40,0,190,-10,250,30);x.bezierCurveTo(255,100,170,135,60,132);x.bezierCurveTo(200,140,215,215,140,248);x.bezierCurveTo(70,255,20,190,4,135);x.closePath()};
shape();x.fillStyle=rad(x,0,128,260,['#2a1030',a,b,'#fff6d8']);x.fill();x.save();shape();x.clip();x.strokeStyle='rgba(30,5,25,.55)';x.lineWidth=3;
for(const [ex,ey] of[[240,35],[235,80],[180,125],[190,200],[140,240],[80,235]]){x.beginPath();x.moveTo(4,128);x.quadraticCurveTo(ex/2,ey/2+40,ex,ey);x.stroke()}
x.lineWidth=26;x.strokeStyle='#1d0a22';shape();x.stroke();x.fillStyle='#fff';for(const [px,py] of[[236,42],[232,68],[208,98],[194,205],[168,232],[136,242]]){x.beginPath();x.arc(px,py,4,0,7);x.fill()}x.restore()});
const wings=[['#d81b73','#ff9ac4'],['#e86a10','#ffd05a'],['#3a55d8','#8fd8ff'],['#7b2fd0','#e6a8ff']].map(([a,b])=>new T.MeshBasicMaterial({map:wing(a,b),transparent:true,alphaTest:.2,side:2}));
const wg=new T.PlaneGeometry(.34,.34);wg.translate(.17,0,0);wg.rotateX(-Math.PI/2);const bugs=[];
for(let i=0;i<30;i++){const b=new T.Group();for(const d of[-1,1]){const w=new T.Mesh(wg,wings[i%4]);w.scale.x=d;b.add(w)}b.userData={x:(R()-.5)*8,y:.9+R()*2.4,z:3-R()*9,p:R()*9};b.rotation.x=.7;sc.add(b);bugs.push(b)}
/* sky, clouds, lights */
const cloudT=paint(256,128,x=>{for(let i=0;i<28;i++){const px=50+R()*156,py=55+R()*30,s=20+R()*28;x.fillStyle=rad(x,px,py,s,['rgba(255,255,255,.5)','rgba(255,255,255,0)']);x.fillRect(px-s,py-s,s*2,s*2)}});
const sprite=(map,o)=>new T.Sprite(new T.SpriteMaterial(Object.assign({map,transparent:true,depthWrite:false,fog:false},o)));
const clouds=[];for(let i=0;i<9;i++){const c=sprite(cloudT);c.position.set((R()-.5)*70,7+R()*9,-34-R()*8);c.scale.set(18,9,1);sc.add(c);clouds.push(c)}
const sun=sprite(glowT,{blending:T.AdditiveBlending});sun.position.set(6,10,-32);sun.scale.setScalar(13);sc.add(sun);
const dots=(n,s,o)=>{const a=[];for(let i=0;i<n;i++)a.push((R()-.5)*26,R()*o.h,7-R()*28);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));const p=new T.Points(g,new T.PointsMaterial({map:o.map,color:o.c,size:s,transparent:true,depthWrite:false,blending:o.b||1}));sc.add(p);return p};
const petalT=paint(64,64,x=>{x.fillStyle=rad(x,32,50,44,['#fff','#ff9dbd','#e0427a']);x.beginPath();x.moveTo(32,60);x.bezierCurveTo(0,35,10,2,32,12);x.bezierCurveTo(54,2,64,35,32,60);x.fill()});
const glow=dots(420,.16,{h:8,map:glowT,c:0xffe2a0,b:T.AdditiveBlending}),petals=dots(110,.2,{h:11,map:petalT,c:0xffffff});
const stars=dots(500,.12,{h:30,map:glowT,c:0xffffff,b:T.AdditiveBlending});stars.position.set(0,6,-12);
const bg=document.createElement('canvas');bg.width=2;bg.height=256;const bx=bg.getContext('2d'),bt=new T.CanvasTexture(bg);sc.background=bt;
const make=a=>a.map(c=>new T.Color(c));let goal=make(['#4f8fe0','#a9d4f5','#ffe3c4']),now=make(['#4f8fe0','#a9d4f5','#ffe3c4']);sc.fog=new T.Fog(0xffe3c4,12,42);
setSky=p=>goal=make(p);
const size=()=>{r.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};size();addEventListener('resize',size);
(function draw(ms){requestAnimationFrame(draw);const t=calm?0:ms/1000||0;
now.forEach((c,i)=>c.lerp(goal[i],.025));const g=bx.createLinearGradient(0,0,0,256);now.forEach((c,i)=>g.addColorStop([0,.3,.55][i],c.getStyle()));bx.fillStyle=g;bx.fillRect(0,0,2,256);bt.needsUpdate=true;sc.fog.color.copy(now[2]);
const day=Math.min(1,(now[1].r+now[1].g+now[1].b)/2);stars.material.opacity=1-day;sun.material.color.copy(now[2]).lerp(new T.Color(0xffffff),.5);
clouds.forEach((c,i)=>{c.material.opacity=.15+day*.75;c.position.x=((i*9+t*.3)%80)-40});
cam.position.set(Math.sin(t*.12)*1.8,2.2,7+Math.cos(t*.1)*1.3);cam.lookAt(0,1.7,-3);
flowers.forEach((f,i)=>f.material.rotation=f.userData+Math.sin(t*1.2+i)*.1);
petals.position.y=-(t*.45%5);glow.position.y=Math.sin(t*.5)*.35;
bugs.forEach(b=>{const u=b.userData,a=Math.sin(t*10+u.p)*1.1;b.position.set(u.x+Math.sin(t*.45+u.p)*2,u.y+Math.sin(t*1.6+u.p)*.4,u.z+Math.cos(t*.4+u.p));b.rotation.y=Math.cos(t*.45+u.p)*.7;b.children[0].rotation.z=-a;b.children[1].rotation.z=a});
r.render(sc,cam)})();
}catch(e){console.warn(e);$('#world').style.background='linear-gradient(#4f8fe0,#ffe3c4 55%,#1f4a2a)'}
/* love word portrait */
const LOVE=['Love','प्यार','ପ୍ରେମ','প্রেম','காதல்','ప్రేమ','Amour','Amor','Amore','Liebe','愛','사랑','حب','Любовь','Αγάπη','ความรัก'];
let raf;function portrait(){const c=$('#fly'),x=c.getContext('2d'),img=$('#real'),W=900,H=1200;c.width=W;c.height=H;img.style.opacity=0;c.style.opacity=1;
const layer=()=>{const e=document.createElement('canvas');e.width=W;e.height=H;return e},m=layer(),q=m.getContext('2d'),P=[];
q.font='900 23px sans-serif';q.textBaseline='top';q.fillStyle='#000';
for(let y=0,n=0;y<H;y+=23){for(let px=-R()*40;px<W;){const t=LOVE[n++*7%LOVE.length],w=q.measureText(t).width+5;q.fillText(t,px,y);P.push({x:px,y,w,d:R(),a:R()*6.28});px+=w}}
const k=Math.max(W/img.naturalWidth,H/img.naturalHeight),iw=img.naturalWidth*k,ih=img.naturalHeight*k,pic=()=>q.drawImage(img,(W-iw)/2,(H-ih)/2,iw,ih);
q.globalCompositeOperation='source-in';pic();q.globalCompositeOperation='source-atop';q.fillStyle='rgba(255,240,230,.18)';q.fillRect(0,0,W,H);q.globalCompositeOperation='destination-over';q.globalAlpha=.92;pic();q.globalCompositeOperation='source-over';q.globalAlpha=1;const V=q.createRadialGradient(W*.45,H*.36,W*.25,W*.45,H*.36,W*.75);V.addColorStop(0,'rgba(16,6,28,0)');V.addColorStop(1,'rgba(16,6,28,.4)');q.fillStyle=V;q.fillRect(0,0,W,H);
const ease=v=>1-Math.pow(1-Math.max(0,Math.min(1,v)),4),t0=performance.now();cancelAnimationFrame(raf);
(function f(now){const t=(now-t0)/1000+(calm?7:0);x.globalAlpha=1;x.fillStyle='#10061c';x.fillRect(0,0,W,H);x.save();x.translate(W/2,H/2);
if(t<3.2){const i=Math.floor(t/.4),u=t/.4-i,z=2.2-1.2*ease(u*2.5);x.scale(z,z);x.rotate((i%2?1:-1)*(1-ease(u*2))*.2);x.textAlign='center';x.textBaseline='middle';x.font='900 210px sans-serif';
x.fillStyle=['#ff6f9f','#ffd27a','#fff','#b79bff'][i%4];x.fillText(LOVE[i],0,0,W*.8/z)}
else{const z=t<7?1.5-.5*ease((t-3.2)/3):1+.08*ease((t-7)/4);x.scale(z,z);x.translate(-W/2,-H/2);
for(const p of P){const e=ease((t-3.2-p.d*1.6)/1.8);if(!e)continue;const r=(1-e)*900,s=1+(1-e)*5;x.globalAlpha=e;x.drawImage(m,Math.max(0,p.x),p.y,p.w,23,p.x+Math.cos(p.a+e*3)*r,p.y+Math.sin(p.a+e*3)*r,p.w*s,23*s)}}
x.restore();
if(t>10.6){x.globalAlpha=Math.max(0,1-Math.abs(t-11)/.4);x.fillStyle='#fff';x.fillRect(0,0,W,H)}
if(t>11){img.style.opacity=1;c.style.opacity=0}
if(t<12)raf=requestAnimationFrame(f)})(t0)}
/* cubes */
const faces=['rotateY(0deg)','rotateY(90deg)','rotateY(180deg)','rotateY(-90deg)','rotateX(90deg)','rotateX(-90deg)'];
$$('.cube').forEach(c=>{let x=-15,y=25,vx=0,vy=0,z=1,down=null;const st=c.parentNode;
faces.forEach((f,i)=>{const m=new Image();m.loading='lazy';m.alt='Gelhu';m.src=src(+c.dataset.from+i);m.style.transform=f+' translateZ(calc(var(--s) / 2))';c.append(m)});
st.onpointerdown=e=>{down=e;vx=vy=0;st.setPointerCapture(e.pointerId)};
st.onpointermove=e=>{if(!down)return;vy=(e.clientX-down.clientX)*.5;vx=-(e.clientY-down.clientY)*.5;x+=vx;y+=vy;down=e};
st.onpointerup=st.onpointercancel=()=>down=null;st.ondblclick=()=>z=z>1?1:1.3;
st.onwheel=e=>{e.preventDefault();z=Math.min(1.4,Math.max(.7,z-e.deltaY*.001))};
(function spin(){if(!down){x+=vx;y+=vy;vx*=.93;vy*=.93;if(!calm)y+=.12}c.style.transform=`scale(${z}) rotateX(${x}deg) rotateY(${y}deg)`;requestAnimationFrame(spin)})()});
/* counter */
const start=new Date(2025,1,4),addM=n=>{const d=new Date(2025,1+n,4);return d};
function count(){const now=new Date();let m=(now.getFullYear()-2025)*12+now.getMonth()-1;if(addM(m)>now)m--;
const a=addM(m),today=new Date(now.getFullYear(),now.getMonth(),now.getDate()),days=Math.round((today-a)/864e5);
const v=[Math.floor(m/12),m%12,days,now.getHours(),now.getMinutes(),now.getSeconds()];
$('#count').innerHTML=['Years','Months','Days','Hours','Minutes','Seconds'].map((n,i)=>`<div><b>${v[i]}</b>${n}</div>`).join('')}
count();setInterval(count,1000);
$('#line').innerHTML=[['4 February 2025','Our story began'],['16 May 2025','Your head on my shoulder',13],['17 May 2025','I proposed to you, with chocolates 🍫'],['24 May 2025','That look of yours',14],['16 June 2025','Holding on close',15],['19 August 2025','Just us',16],['23 July 2026','Still smiling together',17],['Today','Still choosing you']].map(([d,t,i])=>`<li><b>${d}</b><br>${t}${i?`<img loading="lazy" src="${src(i)}" alt="Us">`:''}</li>`).join('');
/* letter and music */
const LETTER=`My Dearest Gelhu,

If someone asked me for the most beautiful thing that ever happened to me, I wouldn't need a second. I would simply say your name.

I still remember the beginning of our story. I never knew one ordinary moment could open into something so extraordinary. Since 4 February 2025, you have quietly found your way into every beautiful thought, every little dream, and every future I imagine.

I don't know how to explain what happens inside me when you smile. Your happiness has become something I treasure more than my own comfort. Sometimes I wish I could pause time, just to stay in those little moments with you.

I love the way you rest your head on my shoulder. I love holding your hand in crowded places, because even in a world full of people, I want you to feel you are never alone. I love surprising you with roses, not because flowers can say everything, but because every month I want to remind you that you are still my favourite person.

I don't promise you a life without difficulties. I promise I want to face them beside you. I want to be the shoulder you lean on, the one who listens when the world feels too loud, and the one who celebrates even your smallest victories.

One day, I dream of building a beautiful home with you. Not just walls and windows, but a place filled with your laughter, your favourite things, your dreams, and little pieces of you in every corner.

I want to see you reach everything your heart desires, to protect your smile, and to remind you how special you are, especially on the days you forget.

And if I could live a thousand lives, I would still hope that somehow, somewhere, I would find you in every one of them.

I want to love you through ordinary mornings, difficult evenings, silly arguments, sudden surprises, and every little chapter still waiting for us.

You are the person with whom I want to make memories I haven't even imagined yet.

I may never find words strong enough. But I hope every rose, every effort, every hug, and every moment beside you tells you what my words cannot.

If my heart had a home, it would always be wherever you are.

Forever choosing you,
Your Love ❤️`;
function tune(){const A=audio,ch=[[261,329,392,494],[220,261,329,392],[174,220,261,329],[196,247,294,392]];let n=0;setInterval(()=>{if(!playing)return;const o=A.createOscillator(),g=A.createGain(),t=A.currentTime;o.frequency.value=ch[(n>>3)%4][[0,1,2,3,2,1,2,1][n%8]];n++;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.09,t+.05);g.gain.exponentialRampToValueAtTime(.001,t+2);o.connect(g).connect(A.destination);o.start(t);o.stop(t+2)},420)}
function music(on){if(!audio){audio=new(window.AudioContext||window.webkitAudioContext)();tune()}audio.resume();playing=on;$('#music').textContent=on?'Music on':'Music off'}
$('#music').onclick=()=>music(!playing);
let typer;$('#open').onclick=()=>{music(true);$('#env').classList.add('go');$('#open').hidden=true;later(()=>{const l=$('#letter');l.hidden=false;let i=0;const done=()=>$('#s5 .next').hidden=false;if(calm){l.textContent=LETTER;return done()}typer=setInterval(()=>{l.textContent=LETTER.slice(0,i+=2);if(i>=LETTER.length){clearInterval(typer);done()}},60);l.onclick=()=>i=LETTER.length},900)};
/* scenes */
const skies=[['#4f8fe0','#a9d4f5','#ffe3c4'],['#1c1248','#6b3f8f','#f29bb0'],['#05030f','#1d1040','#5a2a63'],['#02041a','#0c1650','#3b3d80'],['#030b1c','#0d2440','#2c5266'],['#3b3f8f','#f08a8a','#ffd59a']];
function show(n){timers.forEach(clearTimeout);timers=[];clearInterval(typer);cur=n;$$('section').forEach((s,i)=>{s.classList.toggle('on',i===n);if(i===n)s.scrollTop=0});setSky(skies[n]);$('#skip').hidden=n>1;
if(n===1)portrait();
if(n===4){$('#env').className='';$('#open').hidden=false;$('#letter').hidden=true;$('#s5 .next').hidden=true}
if(n===5)$$('#wish>*').forEach((e,i)=>{e.classList.remove('on');later(()=>e.classList.add('on'),calm?0:800+i*2200)})}
$$('.next').forEach(b=>b.onclick=()=>show(cur+1));$('#skip').onclick=()=>show(2);$('#replay').onclick=()=>show(0);
const ready=()=>{$('#bar').value=100;$('#enter').hidden=false};
$('#real').onload=ready;$('#real').onerror=ready;$('#real').src='assets/her-main-photo.jpg';
$('#enter').onclick=()=>{$('#load').hidden=true;$('#music').hidden=false;show(0)};
