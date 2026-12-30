document.addEventListener('error',e=>{const t=e.target,s=t.tagName==='IMG'&&t.getAttribute('src');if(s&&s.startsWith('assets/'))t.src=s.slice(7)},true);
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],R=Math.random,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,src=n=>`assets/memory-${String(n).padStart(2,'0')}.jpg`;
let cur=0,timers=[],audio,playing=false;const later=(f,ms)=>timers.push(setTimeout(f,ms));
/* painted garden (no libraries) */
let setSky,tour;
{
let born=performance.now();tour=()=>born=performance.now();
const ease=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)},RX=d=>W*(.68-.33*d+.09*Math.sin(d*6)),RW=d=>5+d*d*W*.2;
const cv=$('#world'),x=cv.getContext('2d');let W,H;
const size=()=>{const k=Math.min(devicePixelRatio,2);W=innerWidth;H=innerHeight;cv.width=W*k;cv.height=H*k;x.setTransform(k,0,0,k,0,0)};size();addEventListener('resize',size);
const art=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'));return c};
const lin=(g,y0,y1,a,b)=>{const l=g.createLinearGradient(0,y0,0,y1);l.addColorStop(0,a);l.addColorStop(1,b);return l};
const petal=(g,cx,cy,a,len,wid,tip,base)=>{g.save();g.translate(cx,cy);g.rotate(a);g.fillStyle=lin(g,-len,0,tip,base);g.shadowColor='#3008';g.shadowBlur=6;g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-wid,-len*.3,-wid*.8,-len,0,-len*.93);g.bezierCurveTo(wid*.8,-len,wid,-len*.3,0,0);g.fill();g.shadowBlur=0;g.strokeStyle='#ffffff45';g.lineWidth=1;for(const s of[-.4,0,.4]){g.beginPath();g.moveTo(0,-4);g.quadraticCurveTo(s*wid,-len*.45,s*wid*.6,-len*.8);g.stroke()}g.restore()};
const ring=(g,cx,cy,n,len,wid,a,b,off=0,sq=1)=>{g.save();g.translate(cx,cy);g.scale(1,sq);for(let i=0;i<n;i++)petal(g,0,0,off+i*6.283/n,len*(.9+R()*.2),wid,a,b);g.restore()};
const disc=(g,cx,cy,r,a,b,dot)=>{const q=g.createRadialGradient(cx-r/3,cy-r/3,1,cx,cy,r);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.beginPath();g.arc(cx,cy,r,0,7);g.fill();g.fillStyle=dot;for(let i=0;i<60;i++){const d=Math.sqrt(i/60)*r*.9,t=i*2.4;g.beginPath();g.arc(cx+Math.cos(t)*d,cy+Math.sin(t)*d,1.6,0,7);g.fill()}};
const plant=(head,top=120)=>art(256,512,g=>{g.lineCap='round';g.strokeStyle=lin(g,top,512,'#5fa34a','#1f4d24');g.lineWidth=8;g.beginPath();g.moveTo(128,512);g.quadraticCurveTo(108,330,128,top);g.stroke();
for(const[y,d]of[[400,-1],[330,1],[250,-1]]){petal(g,120,y,d*1.1,85,28,'#8fd06a','#24562a')}head(g)});
const flowers=[
/* rose */plant(g=>{for(let k=0;k<5;k++)ring(g,128,120,7-(k>2),92-k*17,52-k*9,k%2?'#ff5c7a':'#e0234e','#7a0a28',k*.6,.85);disc(g,128,120,10,'#c4183f','#5a041c','#ff8095')}),
/* daisy */plant(g=>{ring(g,128,120,20,100,17,'#ffffff','#e8d8e8',0,.8);ring(g,128,120,20,84,14,'#fff','#f3e6c8',.16,.8);disc(g,128,120,27,'#ffe15a','#c77d0a','#8a5200')}),
/* sunflower */plant(g=>{ring(g,128,120,18,108,27,'#ffe34d','#e08a00');ring(g,128,120,18,88,23,'#ffd21f','#b86600',.18);disc(g,128,120,42,'#8a4f1d','#2b1205','#d9a441')}),
/* tulip */plant(g=>{for(const a of[-.45,.45,-.17,.17,0])petal(g,128,190,a,135,52,a?'#ff9ad0':'#ffc4e4','#a8176b')},185),
/* lavender */plant(g=>{for(let i=0;i<55;i++){const y=40+i*3.6,w=8+i*.45;petal(g,128+(R()-.5)*w*2,y,(R()-.5)*2,24,10,'#c9a8ff','#5b2fa0')}},60),
/* cherry blossom */plant(g=>{for(const[a,b,s]of[[88,105,1],[166,88,.9],[132,165,.8],[118,58,.65]]){ring(g,a,b,5,56*s,36*s,'#ffe3ee','#f26c9c',R());disc(g,a,b,10*s,'#ffd36a','#d9486f','#fff3b0')}}),
/* blue cosmos */plant(g=>{ring(g,128,120,8,104,42,'#9fd0ff','#3a3fb0',.2,.85);disc(g,128,120,22,'#ffe680','#d28a00','#6b3d00')})];
/* butterflies: monarch, morpho, swallowtail, rose */
const wing=([c1,c2,edge,vein])=>art(256,320,g=>{const up=()=>{g.beginPath();g.moveTo(4,150);g.bezierCurveTo(30,40,170,-12,246,22);g.bezierCurveTo(262,90,190,170,4,165);g.closePath()},low=()=>{g.beginPath();g.moveTo(4,160);g.bezierCurveTo(150,135,232,190,185,252);g.bezierCurveTo(160,285,135,262,128,312);g.bezierCurveTo(105,300,112,275,92,270);g.bezierCurveTo(30,265,6,215,4,170);g.closePath()};
for(const shape of[low,up]){shape();const q=g.createRadialGradient(10,160,5,10,160,250);q.addColorStop(0,edge);q.addColorStop(.28,c2);q.addColorStop(.75,c1);q.addColorStop(1,c2);g.fillStyle=q;g.fill();g.save();shape();g.clip();g.strokeStyle=vein;const top=shape===up;
for(let i=0;i<8;i++){const ex=top?250-i*9:200-i*24,ey=top?15+i*24:190+i*14;g.lineWidth=3;g.beginPath();g.moveTo(6,160);g.quadraticCurveTo(ex*.55,ey*.6+55,ex,ey);g.stroke();g.lineWidth=1;g.beginPath();g.moveTo(ex*.55,(ey+160)/2);g.lineTo(ex*.8,ey+22);g.stroke()}
shape();g.strokeStyle=edge;g.lineWidth=30;g.stroke();g.fillStyle='#fff';const pts=top?[[238,30],[240,55],[232,82],[214,108],[190,128],[215,26]]:[[196,215],[186,240],[166,258],[138,270],[106,262]];for(const[a,b]of pts){g.beginPath();g.ellipse(a,b,5,4,.6,0,7);g.fill()}g.restore()}});
const wings=[['#ff8a12','#ffc247','#180b06','#2a1204'],['#1fa4ff','#7fe6ff','#05113a','#0b2a6b'],['#ffe45c','#fff6b0','#14100a','#2b220c'],['#ff4f9a','#ffb3d6','#3a0728','#6b1247']].map(wing);
const bugs=Array.from({length:18},(_,i)=>({x:i*.618%1,y:.12+i*.377%1*.66,p:R()*9,s:.1+R()*.11,v:.01+i%3*.001,w:wings[i%4]}));
/* meadow */
const tuft=art(128,128,g=>{for(let i=0;i<34;i++){const b=20+R()*88,t=b+(R()-.5)*60,h=30+R()*95;g.fillStyle=lin(g,128-h,128,`hsl(${85+R()*40} 55% ${45+R()*20}%)`,'#173d20');g.beginPath();g.moveTo(b-4,128);g.quadraticCurveTo(b,128-h*.6,t,128-h);g.quadraticCurveTo(b+5,128-h*.6,b+4,128);g.fill()}});
const items=[];for(let i=0;i<330;i++){const d=Math.pow(R(),.8);items.push({x:R()*1.3-.15,d,f:i<170?tuft:flowers[i%7],s:.7+R()*.6,p:R()*9})}items.sort((a,b)=>a.d-b.d);
const stars=Array.from({length:140},()=>[R(),R()*.5,R()*1.6,R()*9]),dust=Array.from({length:50},()=>[R(),R(),R()*9]),clouds=Array.from({length:6},(_,i)=>[i/6,.06+R()*.22,.7+R()]);
const cloud=art(256,128,g=>{for(let i=0;i<40;i++){const a=45+R()*166,b=55+R()*30,r=18+R()*30,q=g.createRadialGradient(a,b,0,a,b,r);q.addColorStop(0,'#fff9');q.addColorStop(1,'#fff0');g.fillStyle=q;g.fillRect(a-r,b-r,r*2,r*2)}});
const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),css=(c,a=1)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`;
let goal=['#4f8fe0','#a9d4f5','#ffe3c4'].map(rgb),now=goal.map(c=>[...c]);setSky=p=>goal=p.map(rgb);
const glow=(a,b,r,c)=>{const q=x.createRadialGradient(a,b,0,a,b,r);q.addColorStop(0,c);q.addColorStop(1,'rgba(255,230,180,0)');x.fillStyle=q;x.fillRect(a-r,b-r,r*2,r*2)};
(function draw(ms){requestAnimationFrame(draw);const t=calm?0:(ms||0)/1000,hz=H*.52,pan=Math.sin(t*.1);
now.forEach((c,i)=>c.forEach((v,k)=>c[k]+=(goal[i][k]-v)*.03));const day=Math.max(0,Math.min(1,(now[1][0]+now[1][1]+now[1][2])/500));
const s=x.createLinearGradient(0,0,0,hz);now.forEach((c,i)=>s.addColorStop(i/2,css(c)));x.fillStyle=s;x.fillRect(0,0,W,H);
x.fillStyle='#fff';for(const[a,b,r,p]of stars){x.globalAlpha=(1-day)*(.5+.5*Math.sin(t*2+p));x.fillRect(a*W,b*H,r,r)}x.globalAlpha=1;
glow(W*.78,H*.2,H*.22,day>.4?'rgba(255,240,200,.95)':'rgba(220,230,255,.8)');
x.globalAlpha=.15+day*.7;for(const[a,b,k]of clouds)x.drawImage(cloud,((a+t*.006)%1)*(W+300)-260,b*H,230*k,100*k);x.globalAlpha=1;
const T=calm?99:((ms||performance.now())-born)/1000;
const zm=cur===0&&T<16?(T<6?2.1-.3*ease(T/6):1.8-.8*ease((T-9)/6)):1,fx=W*(.68-.18*ease((T-5)/5)),fy=hz+H*(-.08+.26*ease((T-5)/5));
x.save();x.translate(fx,fy);x.scale(zm,zm);x.translate(-fx,-fy);
x.lineWidth=H*.009;['#ff3b4e','#ff8c1a','#ffe22e','#43d65c','#2fa8ff','#4a55e0','#9a4be0'].forEach((c,i)=>{x.strokeStyle=c;x.globalAlpha=.75*day*day;x.beginPath();x.arc(W*.45,hz,Math.max(1,W*.56-i*H*.0085),Math.PI,Math.PI*(1+ease((T-2)/6)+.001));x.stroke()});x.globalAlpha=1;
x.fillStyle=lin(x,hz-H*.24,hz,'#8d9fc4','#3f5f63');x.beginPath();x.moveTo(W*.3,hz);x.lineTo(W*.55,hz-H*.17);x.lineTo(W*.7,hz-H*.24);x.lineTo(W*.82,hz-H*.16);x.lineTo(W*1.1,hz);x.fill();
x.fillStyle='#f4f8ff';x.beginPath();x.moveTo(W*.7,hz-H*.24);x.lineTo(W*.63,hz-H*.205);x.lineTo(W*.675,hz-H*.21);x.lineTo(W*.7,hz-H*.19);x.lineTo(W*.73,hz-H*.212);x.lineTo(W*.765,hz-H*.198);x.fill();
[['#7fa6b8',.11,9],['#4f8a6c',.07,14],['#2f6b42',.035,22]].forEach(([c,h,f],l)=>{x.fillStyle=c;x.beginPath();x.moveTo(0,H);for(let i=0;i<=40;i++){const u=i/40;x.lineTo(u*W,hz-H*h*(.6+.4*Math.sin(u*f+l*2+pan*.2*l)))}x.lineTo(W,H);x.fill()});
x.fillStyle=lin(x,hz,H,'#5d9a48','#123018');x.fillRect(0,hz,W,H-hz);
const water=(pts,flow)=>{x.fillStyle=lin(x,hz-H*.19,H,'#dff6ff','#1f78b8');x.beginPath();pts.forEach(([a,b,w],i)=>x[i?'lineTo':'moveTo'](a-w/2,b));[...pts].reverse().forEach(([a,b,w])=>x.lineTo(a+w/2,b));x.fill();
x.strokeStyle='#ffffffc0';x.lineWidth=1.6;x.setLineDash([12,16]);x.lineDashOffset=-t*flow;for(const q of[-.3,0,.28]){x.beginPath();pts.forEach(([a,b,w],i)=>x[i?'lineTo':'moveTo'](a+q*w,b));x.stroke()}x.setLineDash([])};
water([[W*.7,hz-H*.19,4],[W*.675,hz-H*.13,9],[W*.695,hz-H*.07,13],[RX(0),hz,18]],90);
water(Array.from({length:21},(_,i)=>{const d=i/20;return[RX(d),hz+d*(H-hz)*1.05,i?RW(d):18]}),55);
for(let i=0;i<14;i++)glow(RX(0)+Math.sin(i*2.4+t*3)*16,hz-((t*14+i*5)%18),7,'rgba(255,255,255,.75)');
for(const o of items){const k=o.d*o.d,g=o.f===tuft,px=o.x*W+pan*o.d*22;if(Math.abs(px-RX(o.d))<RW(o.d)*.6+6)continue;
const grow=ease((T-1-o.p*.5-(1-o.d)*2)/(g?2:4.5)),bloom=ease((T-3-o.p*.6)/4);if(!grow)continue;h=(g?26+k*H*.13:24+k*H*.27)*o.s*grow,w=g?h*1.5:h/2*(.25+.75*bloom);
x.save();x.translate(px,hz+o.d*(H-hz)*1.05);x.rotate(Math.sin(t*1.4+o.p)*(g?.05:.07));x.drawImage(o.f,-w/2,-h,w,h);x.restore()}
if(day<.97){x.globalCompositeOperation='multiply';x.fillStyle=lin(x,hz-H*.12,hz,'#fff',css([60+195*day,70+185*day,140+115*day]));x.fillRect(0,hz-H*.12,W,H);x.globalCompositeOperation='source-over'}
x.restore();
for(const[a,b,p]of dust){glow(a*W+Math.sin(t*.5+p)*18,((b-t*.012)%1+1)%1*H,4+Math.sin(t*3+p)*2,'rgba(255,235,160,.9)')}
for(const b of bugs){const px=((b.x+t*b.v+Math.sin(t*.6+b.p)*.06)%1.2+1.2)%1.2*W-W*.1,py=b.y*H+Math.sin(t*1.7+b.p)*24,z=b.s*Math.min(W,520),f=.18+.82*Math.abs(Math.cos(t*7+b.p));
x.save();x.translate(px,py);x.rotate(.25+Math.sin(t+b.p)*.2);for(const d of[-1,1]){x.save();x.scale(d*f,1);x.drawImage(b.w,0,-z*.6,z*.8,z);x.restore()}
x.fillStyle='#1c0d12';x.beginPath();x.ellipse(0,0,z*.035,z*.25,0,0,7);x.fill();x.strokeStyle='#1c0d12';x.lineWidth=1.2;for(const d of[-1,1]){x.beginPath();x.moveTo(0,-z*.22);x.quadraticCurveTo(d*z*.05,-z*.42,d*z*.16,-z*.46);x.stroke()}x.restore()}
})();
}
/* love word portrait */
const LOVE=['Love','प्यार','ପ୍ରେମ','প্রেম','காதல்','ప్రేమ','Amour','Amor','Amore','Liebe','愛','사랑','حب','Любовь','Αγάπη','ความรัก'];
let raf;function portrait(){const c=$('#fly'),x=c.getContext('2d'),img=$('#real'),W=900,H=1200;c.width=W;c.height=H;img.style.opacity=0;c.style.opacity=1;
const layer=()=>{const e=document.createElement('canvas');e.width=W;e.height=H;return e},m=layer(),q=m.getContext('2d'),P=[];
q.font='900 19px sans-serif';q.textBaseline='top';q.fillStyle='#000';
for(let y=0,n=0;y<H;y+=19){for(let px=-R()*40;px<W;){const t=LOVE[n++*7%LOVE.length],w=q.measureText(t).width+3;q.fillText(t,px,y);P.push({x:px,y,w,d:R(),a:R()*6.28});px+=w}}
const k=Math.max(W/img.naturalWidth,H/img.naturalHeight),iw=img.naturalWidth*k,ih=img.naturalHeight*k;
const txt=layer();const tq=txt.getContext('2d');tq.drawImage(m,0,0);tq.drawImage(m,7,9);tq.drawImage(m,-11,5);
q.clearRect(0,0,W,H);q.drawImage(txt,0,0);q.globalCompositeOperation='source-in';q.drawImage(img,(W-iw)/2,(H-ih)/2,iw,ih);
q.globalCompositeOperation='lighter';q.globalAlpha=.25;q.drawImage(m,0,0);q.globalCompositeOperation='source-over';q.globalAlpha=1;
const ease=v=>1-Math.pow(1-Math.max(0,Math.min(1,v)),4),t0=performance.now();cancelAnimationFrame(raf);
(function f(now){const t=(now-t0)/1000+(calm?7:0);x.globalAlpha=1;x.fillStyle='#10061c';x.fillRect(0,0,W,H);x.save();x.translate(W/2,H/2);
if(t<3.2){const i=Math.floor(t/.4),u=t/.4-i,z=2.2-1.2*ease(u*2.5);x.scale(z,z);x.rotate((i%2?1:-1)*(1-ease(u*2))*.2);x.textAlign='center';x.textBaseline='middle';x.font='900 210px sans-serif';
x.fillStyle=['#ff6f9f','#ffd27a','#fff','#b79bff'][i%4];x.fillText(LOVE[i],0,0,W*.8/z)}
else{const z=t<7?1.5-.5*ease((t-3.2)/3):1+.08*ease((t-7)/4);x.scale(z,z);x.translate(-W/2,-H/2);
for(const p of P){const e=ease((t-3.2-p.d*1.6)/1.8);if(!e)continue;const r=(1-e)*900,s=1+(1-e)*5;x.globalAlpha=e;x.drawImage(m,Math.max(0,p.x),p.y,p.w,19,p.x+Math.cos(p.a+e*3)*r,p.y+Math.sin(p.a+e*3)*r,p.w*s,19*s)}}
x.restore();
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
if(n===0)tour();if(n===1)portrait();
if(n===4){$('#env').className='';$('#open').hidden=false;$('#letter').hidden=true;$('#s5 .next').hidden=true}
if(n===5)$$('#wish>*').forEach((e,i)=>{e.classList.remove('on');later(()=>e.classList.add('on'),calm?0:800+i*2200)})}
$$('.next').forEach(b=>b.onclick=()=>show(cur+1));$('#skip').onclick=()=>show(2);$('#replay').onclick=()=>show(0);
const ready=()=>{$('#bar').value=100;$('#enter').hidden=false};
$('#real').onload=ready;$('#real').onerror=ready;$('#real').src='assets/her-main-photo.jpg';
$('#enter').onclick=()=>{$('#load').hidden=true;$('#music').hidden=false;show(0)};
