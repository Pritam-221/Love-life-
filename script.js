const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],R=Math.random,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,src=n=>`assets/memory-${String(n).padStart(2,'0')}.jpg`;
let cur=0,timers=[],audio,playing=false;const later=(f,ms)=>timers.push(setTimeout(f,ms));
/* 3D garden */
let setSky=()=>{};
try{
const r=new THREE.WebGLRenderer({canvas:$('#world'),antialias:true});r.setPixelRatio(Math.min(devicePixelRatio,1.5));
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(60,1,.1,100),sky=new THREE.Color('#8ec5e8'),goal=sky.clone();sc.background=sky;sc.fog=new THREE.Fog(sky,10,38);
sc.add(new THREE.HemisphereLight(0xffffff,0x335533,.9));const sun=new THREE.DirectionalLight(0xffe0b0,.8);sun.position.set(4,8,3);sc.add(sun);
const ground=new THREE.Mesh(new THREE.PlaneGeometry(90,90),new THREE.MeshLambertMaterial({color:0x4f8a45}));ground.rotation.x=-Math.PI/2;sc.add(ground);
const mat=c=>new THREE.MeshLambertMaterial({color:c,side:2}),cols=['#ff6f91','#ffd166','#c58bff','#ff9f68','#fff1f5','#e63956'].map(mat),stem=mat('#2f6b32'),sg=new THREE.CylinderGeometry(.02,.03,1),pg=new THREE.SphereGeometry(.13,8,6),cg=new THREE.SphereGeometry(.08,8,6),gold=mat('#ffcc33'),flowers=[];
for(let i=0;i<190;i++){const f=new THREE.Group(),h=.3+R()*.9,s=new THREE.Mesh(sg,stem);s.scale.y=h;s.position.y=h/2;f.add(s);const c=cols[i%6];for(let p=0;p<6;p++){const m=new THREE.Mesh(pg,c),a=p*Math.PI/3;m.scale.set(1,.35,1);m.position.set(Math.cos(a)*.14,h,Math.sin(a)*.14);f.add(m)}const e=new THREE.Mesh(cg,gold);e.position.y=h+.04;f.add(e);f.position.set((R()-.5)*22,0,6-R()*28);sc.add(f);flowers.push(f)}
const dots=(n,c,s)=>{const a=[];for(let i=0;i<n;i++)a.push((R()-.5)*24,R()*10,6-R()*26);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(a,3));const p=new THREE.Points(g,new THREE.PointsMaterial({color:c,size:s,transparent:true,opacity:.85}));sc.add(p);return p},glow=dots(350,0xffe6a8,.07),petals=dots(120,0xff8fb1,.16);
const wg=new THREE.CircleGeometry(.17,10),bugs=[];
for(let i=0;i<36;i++){const b=new THREE.Group(),m=cols[i%6];for(const d of[-1,1]){const w=new THREE.Group(),q=new THREE.Mesh(wg,m);q.position.x=d*.15;q.rotation.x=-Math.PI/2;w.add(q);b.add(w)}b.userData={x:(R()-.5)*9,y:.8+R()*2.5,z:3-R()*10,p:R()*9};sc.add(b);bugs.push(b)}
const size=()=>{r.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};size();addEventListener('resize',size);
setSky=c=>goal.set(c);
(function draw(ms){requestAnimationFrame(draw);const t=calm?0:ms/1000||0;sky.lerp(goal,.02);sc.fog.color.copy(sky);
cam.position.set(Math.sin(t*.12)*2,2.3,7+Math.cos(t*.1)*1.5);cam.lookAt(0,1.4,-3);
flowers.forEach((f,i)=>f.rotation.z=Math.sin(t*1.3+i)*.07);
petals.position.y=-(t*.4%5);glow.position.y=Math.sin(t*.5)*.3;
bugs.forEach(b=>{const u=b.userData;b.position.set(u.x+Math.sin(t*.5+u.p)*2,u.y+Math.sin(t*1.7+u.p)*.4,u.z+Math.cos(t*.4+u.p));b.children[0].rotation.z=-Math.sin(t*11+u.p);b.children[1].rotation.z=Math.sin(t*11+u.p)});
r.render(sc,cam)})();
}catch(e){$('#world').style.background='linear-gradient(#8ec5e8,#4f8a45)'}
/* butterfly portrait */
let raf;function portrait(){const c=$('#fly'),x=c.getContext('2d'),img=$('#real');img.style.opacity=0;
c.width=600;c.height=800;const W=56,H=75,o=document.createElement('canvas');o.width=W;o.height=H;const q=o.getContext('2d');
let d;try{const s=Math.max(W/img.naturalWidth,H/img.naturalHeight),w=img.naturalWidth*s,h=img.naturalHeight*s;q.drawImage(img,(W-w)/2,(H-h)/2,w,h);d=q.getImageData(0,0,W,H).data}catch(e){img.style.opacity=1;return}
const P=[];for(let j=0;j<H;j++)for(let i=0;i<W;i++){const k=(j*W+i)*4;P.push({tx:(i+.5)*600/W,ty:(j+.5)*800/H,x:R()*600,y:R()*800,p:R()*9,a:R()*6.3,c:`rgb(${d[k]},${d[k+1]},${d[k+2]})`})}
const t0=performance.now();cancelAnimationFrame(raf);
(function f(now){const t=(now-t0)/1000+(calm?7:0);x.clearRect(0,0,600,800);
const g=Math.min(1,Math.max(0,(t-2)/5)),e=g*g*(3-2*g),out=Math.max(0,t-11);
if(t>11)img.style.opacity=1;
for(const p of P){const fx=p.x+Math.sin(t+p.p)*60,fy=p.y+Math.cos(t*1.3+p.p)*60;
const px=fx+(p.tx-fx)*e+Math.cos(p.a)*out*out*220,py=fy+(p.ty-fy)*e+Math.sin(p.a)*out*out*220,w=7*(.65+.35*Math.abs(Math.sin(t*(g<1||out?12:3)+p.p)));
x.fillStyle=p.c;x.beginPath();x.moveTo(px,py);x.lineTo(px-w,py-7);x.lineTo(px-w*.8,py+7);x.lineTo(px,py);x.lineTo(px+w,py-7);x.lineTo(px+w*.8,py+7);x.fill()}
if(t<14)raf=requestAnimationFrame(f);else x.clearRect(0,0,600,800)})(t0)}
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
const skies=['#8ec5e8','#3d2a63','#140c2c','#0a1033','#0d1b2e','#f2a07b'];
function show(n){timers.forEach(clearTimeout);timers=[];clearInterval(typer);cur=n;$$('section').forEach((s,i)=>{s.classList.toggle('on',i===n);if(i===n)s.scrollTop=0});setSky(skies[n]);$('#skip').hidden=n>1;
if(n===1)portrait();
if(n===4){$('#env').className='';$('#open').hidden=false;$('#letter').hidden=true;$('#s5 .next').hidden=true}
if(n===5)$$('#wish>*').forEach((e,i)=>{e.classList.remove('on');later(()=>e.classList.add('on'),calm?0:800+i*2200)})}
$$('.next').forEach(b=>b.onclick=()=>show(cur+1));$('#skip').onclick=()=>show(2);$('#replay').onclick=()=>show(0);
const ready=()=>{$('#bar').value=100;$('#enter').hidden=false};
$('#real').onload=ready;$('#real').onerror=ready;$('#real').src='assets/her-main-photo.jpg';
$('#enter').onclick=()=>{$('#load').hidden=true;$('#music').hidden=false;show(0)};
