/* ===================== LA CONSOLE =====================
   Coque translucide dessinée une fois (et à chaque redimensionnement) : circuits, plastique,
   cuvettes, vis. Seuls bougent ensuite des calques légers : halo d'écran, LED, membranes. */
const SHELLS={
 violet:{n:'Améthyste',hi:'#b9a4ff',a:'#7d66e0',b:'#5540b4',c:'#2c1c74',pcb:'#1c3a5c',tr:'#ffcf6a',pad:'#2a2050',padh:'#5a4a94',arr:'#cfc2ff',led:'#8affd0'},
 corail:{n:'Corail',hi:'#ffd0bc',a:'#ff8468',b:'#e2503f',c:'#8a1f34',pcb:'#5a2038',tr:'#ffe0a0',pad:'#fff2e0',padh:'#ffffff',arr:'#d8503c',led:'#ffe27a'},
 lagon:{n:'Lagon',hi:'#c2fff4',a:'#35c8bd',b:'#128f98',c:'#07465e',pcb:'#0c3a44',tr:'#ffd98a',pad:'#0d3a4c',padh:'#2a7086',arr:'#a8fff0',led:'#ffd45a'},
 nuit:{n:'Minuit',hi:'#8ea2d8',a:'#39456f',b:'#222b4c',c:'#0c1128',pcb:'#0d2434',tr:'#58e0d0',pad:'#11172e',padh:'#38446c',arr:'#7fe8dc',led:'#ff6ab0'},
 miel:{n:'Miel',hi:'#fff4c4',a:'#ffc23c',b:'#e8901c',c:'#8c430c',pcb:'#5a3412',tr:'#fff0b0',pad:'#4a2410',padh:'#8a4c22',arr:'#ffe08a',led:'#7affc0'},
 givre:{n:'Givre',hi:'#ffffff',a:'#dfe8f4',b:'#b4c4da',c:'#64769a',pcb:'#8fb0c0',tr:'#d89a3a',pad:'#3a4668',padh:'#6f7fa8',arr:'#dfeaff',led:'#ff7a5a'},
};
const SH={k:'violet',cv:$('#shell'),t:0,lv:0,bars:new Float32Array(16),an:null,buf:null,calm:matchMedia('(prefers-reduced-motion: reduce)').matches};
const ga=(c,a)=>rgba(c,a);
function rr(g,x,y,w,h_,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h_,r);g.arcTo(x+w,y+h_,x,y+h_,r);g.arcTo(x,y+h_,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
/* carte électronique d'une zone : pistes à 45°, puces, condensateurs, bobines */
function board(g,z,S,seed){const[x0,y0,w,h_]=z,r=mulberry(seed),U=11,cw=Math.floor(w/U),ch=Math.floor(h_/U);if(cw<4||ch<4)return;g.save();g.beginPath();g.rect(x0,y0,w,h_);g.clip();g.lineCap='round';g.lineJoin='round';
  const used=new Set(),P=(a,b)=>[x0+(a+.5)*U,y0+(b+.5)*U],D=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]];
  for(let i=0;i<cw*ch/14;i++){let a=r()*cw|0,b=r()*ch|0,d=(r()*4|0)*2;if(used.has(a+','+b))continue;const p=[[a,b]];used.add(a+','+b);for(let k=0;k<26;k++){if(r()<.2)d=(d+(r()<.5?1:7))%8;const n=[a+D[d][0],b+D[d][1]];if(n[0]<0||n[1]<0||n[0]>=cw||n[1]>=ch||used.has(n+''))break;[a,b]=n;used.add(n+'');p.push(n)}
    if(p.length<4)continue;for(const[lw,c]of[[3.4,ga('#000000',.34)],[2.1,ga(S.tr,.85)],[.7,ga('#ffffff',.5)]]){g.lineWidth=lw;g.strokeStyle=c;g.beginPath();p.forEach((q,j)=>{const[X,Y]=P(...q);j?g.lineTo(X,Y):g.moveTo(X,Y)});g.stroke()}
    for(const q of[p[0],p[p.length-1]]){const[X,Y]=P(...q);g.fillStyle=ga(S.tr,.95);g.beginPath();g.arc(X,Y,3.4,0,7);g.fill();g.fillStyle=ga('#0a0618',.85);g.beginPath();g.arc(X,Y,1.5,0,7);g.fill()}}
  const names=['BRH-01','ÉCHO 24','VACARME','GRELOT','SON·8','TEMPO'];let ni=r()*6|0;
  for(let i=0;i<Math.max(2,w*h_/21000);i++){const cwid=46+r()*46,chei=30+r()*30,X=x0+r()*(w-cwid),Y=y0+r()*(h_-chei);g.fillStyle=ga('#000',.35);rr(g,X+3,Y+5,cwid,chei,4);g.fill();for(let k=6;k<cwid-4;k+=7){g.fillStyle='#d8dcec';g.fillRect(X+k,Y-4,3,chei+8);g.fillStyle=ga('#000',.3);g.fillRect(X+k+2,Y-4,1,chei+8)}
    const q=g.createLinearGradient(X,Y,X+cwid,Y+chei);q.addColorStop(0,'#3c3a52');q.addColorStop(.5,'#1d1b30');q.addColorStop(1,'#12101f');g.fillStyle=q;rr(g,X,Y,cwid,chei,4);g.fill();g.strokeStyle='rgba(255,255,255,.22)';g.lineWidth=1;g.stroke();g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.arc(X+7,Y+7,2,0,7);g.fill();g.font='700 9px Pix,sans-serif';g.textAlign='center';g.fillText(names[ni++%6],X+cwid/2,Y+chei/2+4)}
  for(let i=0;i<w*h_/9000;i++){const X=x0+r()*w,Y=y0+r()*h_,R_=5+r()*7,q=g.createRadialGradient(X-R_*.3,Y-R_*.4,1,X,Y,R_);q.addColorStop(0,'#ffffff');q.addColorStop(.35,'#c4cbe0');q.addColorStop(1,'#59627e');g.fillStyle=ga('#000',.35);g.beginPath();g.arc(X+2,Y+4,R_,0,7);g.fill();g.fillStyle=q;g.beginPath();g.arc(X,Y,R_,0,7);g.fill();g.strokeStyle=ga('#1c1838',.6);g.lineWidth=1;g.beginPath();g.moveTo(X-R_*.5,Y);g.lineTo(X+R_*.5,Y);g.moveTo(X,Y-R_*.5);g.lineTo(X,Y+R_*.5);g.stroke()}
  for(let i=0;i<w*h_/5200;i++){const X=x0+r()*w,Y=y0+r()*h_;g.save();g.translate(X,Y);if(r()<.5)g.rotate(1.571);g.fillStyle='#e8e4f4';g.fillRect(-6,-2.5,12,5);g.fillStyle=pick2(r,['#d8643c','#3c6ad8','#2f2b48','#3fae78']);g.fillRect(-3.5,-2.5,7,5);g.restore()}
  g.restore()}
const pick2=(r,a)=>a[r()*a.length|0];
function drawShell(){const con=$('#console'),W=con.clientWidth,H=con.clientHeight,S=SHELLS[SH.k],dpr=Math.min(2,window.devicePixelRatio||1),c=SH.cv;if(!W||!H)return;
  c.width=Math.round(W*dpr);c.height=Math.round(H*dpr);const g=c.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);
  const R_=s=>{const e=$(s);if(!e||e.hidden)return null;const q=e.getBoundingClientRect();return q.width?{x:q.left,y:q.top,w:q.width,h:q.height,cx:q.left+q.width/2,cy:q.top+q.height/2}:null},T=R_('#sT'),B_=R_('#sB'),Hg=R_('#hinge'),dp=R_('#dpad'),ab=R_('#abxy'),land=W>H;
  /* 1. fond et circuits */
  let q=g.createLinearGradient(0,0,W*.4,H);q.addColorStop(0,mix(S.pcb,'#ffffff',.12));q.addColorStop(1,mix(S.pcb,'#000000',.35));g.fillStyle=q;g.fillRect(0,0,W,H);
  g.fillStyle='rgba(255,255,255,.035)';for(let x=0;x<W;x+=11)g.fillRect(x,0,1,H);for(let y=0;y<H;y+=11)g.fillRect(0,y,W,1);
  const Z=land?[[0,0,T.x,H],[T.x+T.w,0,W-T.x-T.w,H],[T.x,B_.y,B_.x-T.x,H-B_.y],[B_.x+B_.w,B_.y,T.x+T.w-B_.x-B_.w,H-B_.y]]:[[0,B_.y+B_.h,W,H-B_.y-B_.h]];Z.forEach((z,i)=>board(g,z,S,i*77+5));
  /* 2. plastique teinté : laisse voir les circuits, plus dense vers les bords */
  q=g.createLinearGradient(0,0,W*.35,H);q.addColorStop(0,ga(S.a,.6));q.addColorStop(.5,ga(S.b,.5));q.addColorStop(1,ga(S.c,.56));g.fillStyle=q;g.fillRect(0,0,W,H);
  q=g.createRadialGradient(W/2,H*.45,Math.min(W,H)*.25,W/2,H/2,Math.hypot(W,H)*.56);q.addColorStop(0,ga(S.b,0));q.addColorStop(1,ga(S.c,.5));g.fillStyle=q;g.fillRect(0,0,W,H);
  /* grandes lumières de studio */
  const beam=(x,w,a)=>{const k=g.createLinearGradient(x,0,x+w,w*.35);k.addColorStop(0,'rgba(255,255,255,0)');k.addColorStop(.5,`rgba(255,255,255,${a})`);k.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=k;g.beginPath();g.moveTo(x,0);g.lineTo(x+w,0);g.lineTo(x+w-H*.34,H);g.lineTo(x-H*.34,H);g.fill()};
  beam(W*.06,W*.2,.17);beam(W*.29,W*.05,.12);beam(W*.86,W*.16,.12);beam(W*1.06,W*.07,.1);
  q=g.createRadialGradient(W*.12,-H*.05,10,W*.12,-H*.05,Math.max(W,H)*.6);q.addColorStop(0,ga(S.hi,.6));q.addColorStop(1,ga(S.hi,0));g.fillStyle=q;g.fillRect(0,0,W,H);
  /* 3. bord épais : chanfrein, joint, reflet */
  const e=land?9:5;for(let i=0;i<e;i++){g.strokeStyle=ga('#ffffff',.3*(1-i/e));g.lineWidth=1;g.beginPath();g.moveTo(i+.5,H);g.lineTo(i+.5,i+.5);g.lineTo(W,i+.5);g.stroke();g.strokeStyle=ga(mix(S.c,'#000000',.5),.5*(1-i/e));g.beginPath();g.moveTo(W-i-.5,0);g.lineTo(W-i-.5,H-i-.5);g.lineTo(0,H-i-.5);g.stroke()}
  if(land){g.lineWidth=1.5;g.strokeStyle=ga('#0a0420',.4);rr(g,14,14,W-28,H-28,26);g.stroke();g.strokeStyle=ga('#ffffff',.22);rr(g,15.5,15.5,W-31,H-31,25);g.stroke()}
  /* 4. logements : écrans, croix, boutons */
  const recess=(z,r,p)=>{if(!z)return;for(let i=p;i>0;i--){g.fillStyle=ga('#0a0420',.5/p);rr(g,z.x-i,z.y-i+1,z.w+i*2,z.h+i*2,r+i);g.fill()}g.strokeStyle=ga('#ffffff',.3);g.lineWidth=1.2;rr(g,z.x-p,z.y-p+1.5,z.w+p*2,z.h+p*2,r+p);g.stroke()};
  recess(T,16,land?7:3);recess(B_,16,land?7:3);
  const dish=(z,r)=>{if(!z)return;g.fillStyle=ga('#ffffff',.16);g.beginPath();g.arc(z.cx,z.cy+1.6,r+1.5,0,7);g.fill();const k=g.createRadialGradient(z.cx,z.cy+r*.25,r*.1,z.cx,z.cy,r);k.addColorStop(0,ga(mix(S.b,S.hi,.12),.96));k.addColorStop(.72,ga(S.b,.95));k.addColorStop(.93,ga(S.c,.96));k.addColorStop(1,ga(mix(S.c,'#000000',.5),.95));g.fillStyle=k;g.beginPath();g.arc(z.cx,z.cy,r,0,7);g.fill();
    /* disque usiné : fins cercles concentriques */
    g.lineWidth=.8;for(let i=r*.2;i<r*.95;i+=3){g.strokeStyle=ga(i%6<3?'#ffffff':'#000000',.045);g.beginPath();g.arc(z.cx,z.cy,i,0,7);g.stroke()}
    g.lineWidth=2;g.strokeStyle=ga('#000000',.35);g.beginPath();g.arc(z.cx,z.cy,r-1,Math.PI*1.05,Math.PI*1.95);g.stroke();g.strokeStyle=ga('#ffffff',.4);g.beginPath();g.arc(z.cx,z.cy,r-.5,Math.PI*.12,Math.PI*.88);g.stroke()};
  const room=land?14:3;dish(dp,Math.min(dp.w/2+room,land?1e9:dp.x+dp.w/2-1));dish(ab,Math.min(ab.w/2+room,land?1e9:W-ab.cx-1));
  /* haut-parleurs : chambre sombre sous la membrane animée */
  for(const s of['#hp1','#hp2']){const z=R_(s);if(z){dish(z,z.w/2+9)}}
  /* 5. vis à empreinte étoilée, dans les zones libres */
  const all=[T,B_,Hg,dp,ab,R_('#pSel'),R_('#pSta'),R_('#fs'),R_('#hp1'),R_('#hp2')].filter(Boolean),clear=(x,y)=>all.every(z=>x<z.x-16||x>z.x+z.w+16||y<z.y-16||y>z.y+z.h+16);
  const screw=(x,y,a)=>{if(!clear(x,y))return;const r=land?9:6;g.fillStyle=ga('#0a0420',.6);g.beginPath();g.arc(x,y,r+3,0,7);g.fill();g.strokeStyle=ga('#ffffff',.35);g.lineWidth=1;g.beginPath();g.arc(x,y+.8,r+3,.3,2.8);g.stroke();const k=g.createLinearGradient(x-r,y-r,x+r,y+r);k.addColorStop(0,'#ffffff');k.addColorStop(.45,'#aab0c8');k.addColorStop(1,'#565c78');g.fillStyle=k;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle='#262338';g.beginPath();for(let i=0;i<12;i++){const t=a+i*Math.PI/6,q2=r*(i%2?.34:.62);g[i?'lineTo':'moveTo'](x+Math.cos(t)*q2,y+Math.sin(t)*q2)}g.fill()};
  if(land)for(const[x,y,a]of[[36,36,.3],[W-36,36,1],[36,H-36,.7],[W-36,H-36,.1],[T.x+18,H-30,.5],[T.x+T.w-18,H-30,.9]])screw(x,y,a);
  /* 6. grain très fin du plastique moulé */
  const r=mulberry(9);for(let i=0;i<W*H/260;i++){g.fillStyle=r()<.5?'rgba(255,255,255,.05)':'rgba(10,0,40,.06)';g.fillRect(r()*W,r()*H,1,1)}
  con.style.setProperty('--pad',S.pad);con.style.setProperty('--padh',S.padh);con.style.setProperty('--arr',S.arr);con.style.setProperty('--sa',S.a);con.style.setProperty('--sb',S.b);con.style.setProperty('--sc',S.c);con.style.setProperty('--shi',S.hi);con.style.setProperty('--led',S.led);
  const m=$('meta[name=theme-color]');if(m)m.content=S.b;document.body.style.background=S.b}
let shellT=0;const shellSoon=()=>{clearTimeout(shellT);shellT=setTimeout(drawShell,60)};
function setShell(k){if(!SHELLS[k])return;SH.k=k;try{localStorage.setItem('brouhaha-coque',k)}catch(e){}drawShell()}
/* ---------- calques vivants ---------- */
const glow=$('#glow').getContext('2d'),VU=[...document.querySelectorAll('.vu')].map(c=>[c,c.getContext('2d')]),HP=[...document.querySelectorAll('.hp .cone')];
function consoleTick(t){
  /* halo : l'image du haut réduite à 12×8, floutée par simple agrandissement */
  if(t%5===0){glow.globalAlpha=.35;glow.drawImage(cv,0,0,12,8)}
  if(SH.calm||t%2)return;
  if(AU.ctx&&!SH.an){SH.an=AU.ctx.createAnalyser();SH.an.fftSize=64;SH.an.smoothingTimeConstant=.55;AU.out.connect(SH.an);SH.buf=new Uint8Array(32)}
  let bass=0;if(SH.an&&!AU.muted){SH.an.getByteFrequencyData(SH.buf);bass=(SH.buf[0]+SH.buf[1])/510}
  SH.lv+=((bass*bass)-SH.lv)*(bass*bass>SH.lv?.65:.2);
  const s=(1+SH.lv*.09).toFixed(3);if(s!==SH.ls){SH.ls=s;for(const c of HP)c.style.transform=`scale(${s})`}
  const N=12,L=SHELLS[SH.k];for(const[c,g]of VU){const w=c.width,h_=c.height,p=w/N;g.clearRect(0,0,w,h_);for(let i=0;i<N;i++){const k=c.dataset.r?i:N-1-i,v=SH.an&&!AU.muted?SH.buf[1+k]/255:0,on=v*v*1.5>.12+.02*k||(!SH.lv||SH.lv<.004)&&k===((t>>3)%40);g.fillStyle=k>8?'#ff6a6a':k>5?'#ffd45a':L.led;g.globalAlpha=on?1:.13;g.fillRect(Math.round(i*p+1),1,Math.round(p-3),h_-2);if(on){g.globalAlpha=.55;g.fillStyle='#fff';g.fillRect(Math.round(i*p+2),2,Math.round(p-5),2)}}g.globalAlpha=1}}
/* la croix bascule vraiment du côté appuyé */
function tilt(l){let x=0,y=0;for(const d of l){const[a,b]=DIRV[d];x+=a;y+=b}const e=$('#dpad .cross');e.style.transform=x||y?`rotateX(${-y*13}deg) rotateY(${x*13}deg) translateZ(-3px)`:''}
/* à la souris, les reflets suivent doucement */
if(matchMedia('(hover:hover)').matches&&!SH.calm){let q=0;addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||q)return;q=requestAnimationFrame(()=>{q=0;$('#sheen').style.transform=`translate(${(e.clientX/innerWidth-.5)*90|0}px,${(e.clientY/innerHeight-.5)*50|0}px)`})})}
async function shellScreen(){const ks=Object.keys(SHELLS),was=SH.k;let st=ks.indexOf(SH.k);for(;;){const r=await screen(r=>h('div',{class:'panel'},head('Couleur de la coque',SHELLS[SH.k].n),h('div',{class:'grid g3 grow'},ks.map((k,i)=>h('button',{class:'btn big sw'+(k===SH.k?' got':''),style:`--f:${SHELLS[k].a};--l:${SHELLS[k].hi};--d:${SHELLS[k].b}`,on:click(()=>r(i))},h('span',SHELLS[k].n)))),backBtn(()=>r(-1))),{start:st});if(r===-1)return;st=r;setShell(ks[r])}}
try{const k=localStorage.getItem('brouhaha-coque');if(SHELLS[k])SH.k=k}catch(e){}
addEventListener('resize',shellSoon);addEventListener('orientationchange',()=>setTimeout(drawShell,180));if(window.ResizeObserver)new ResizeObserver(shellSoon).observe($('#console'));
drawShell();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(drawShell);
