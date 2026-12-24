'use strict';
/* =====================================================================
   BROUHAHA — un seul fichier. Images, musiques et sons sont créés par le code.
   ===================================================================== */
const $=(s,r=document)=>r.querySelector(s);
const sleep=ms=>new Promise(r=>setTimeout(r,ms/SPEED.v));
const SPEED={v:1};
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,t)=>a+(b-a)*t;
function hash(x,y,s=0){let h=(Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(s,2147483647))|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296}
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const seedOf=s=>{let n=7;for(const c of String(s))n=(n*31+c.charCodeAt(0))|0;return n};
/* bruit de valeur lissé, 0..1 */
function noise2(x,y,s=0){const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);
  const a=hash(xi,yi,s),b=hash(xi+1,yi,s),c=hash(xi,yi+1,s),d=hash(xi+1,yi+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
function animate(ms,fn,ease=x=>x){ms/=SPEED.v;return new Promise(res=>{const t0=performance.now();(function s(){const t=Math.min(1,(performance.now()-t0)/ms);fn(ease(t));if(t<1)requestAnimationFrame(s);else res()})()})}
const easeOut=t=>1-(1-t)*(1-t),easeIn=t=>t*t,easeBack=t=>1+2.7*Math.pow(t-1,3)+1.7*Math.pow(t-1,2);
function h(tag,props,...kids){if(props==null||typeof props!=='object'||props.nodeType||Array.isArray(props)){kids.unshift(props);props={}}
  const e=document.createElement(tag);
  for(const k in props){const v=props[k];if(k==='class')e.className=v;else if(k==='on'){for(const ev in v)e.addEventListener(ev,v[ev])}else if(k==='style')e.style.cssText=v;else if(v!==false&&v!=null)e.setAttribute(k,v)}
  for(const kid of kids.flat()){if(kid==null||kid===false)continue;e.append(kid.nodeType?kid:document.createTextNode(kid))}return e}

/* ===================== AUDIO ===================== */
const AU={ctx:null,out:null,mus:null,muted:false,tok:0,cur:null,playing:null};
const NOTE={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const midi=n=>{const m=/^([A-G])(#|b)?(\d)$/.exec(n);return NOTE[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+12*(+m[3]+1)};
const mf=m=>440*Math.pow(2,(m-69)/12);
function auInit(){
  if(AU.ctx){if(AU.ctx.state==='suspended')AU.ctx.resume();return}
  const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
  AU.ctx=new C();const c=AU.ctx;AU.out=c.createGain();AU.out.gain.value=AU.muted?0:.6;
  const comp=c.createDynamicsCompressor();AU.out.connect(comp);comp.connect(c.destination);
  AU.mus=c.createGain();AU.mus.gain.value=.85;AU.mus.connect(AU.out);
  
  if(AU.cur)playMusic(AU.cur,true)}
function setMute(m){AU.muted=m;if(AU.out)AU.out.gain.value=m?0:.6}
const now=()=>AU.ctx?AU.ctx.currentTime:0;
function tone(f,t,d,type='square',v=.1,to=null,dest=null){
  if(!AU.ctx)return;const c=AU.ctx,o=c.createOscillator(),g=c.createGain();
  o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  o.connect(g);g.connect(dest||AU.out);o.start(t);o.stop(t+d+.03)}
let NBUF=null;
function noise(d=.12,v=.2,fq=0,t=now(),dest=null,type='bandpass'){
  if(!AU.ctx)return;const c=AU.ctx;if(!NBUF){NBUF=c.createBuffer(1,c.sampleRate,c.sampleRate);const a=NBUF.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
  const s=c.createBufferSource();s.buffer=NBUF;s.loop=true;const g=c.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  if(fq){const f=c.createBiquadFilter();f.type=type;f.frequency.value=fq;s.connect(f);f.connect(g)}else s.connect(g);
  g.connect(dest||AU.out);s.start(t,Math.random()*.5);s.stop(t+d+.02)}
function seq(list,step=.08,type='square',v=.09){if(!AU.ctx)return;let t=now()+.01;for(const n of list){if(n)tone(typeof n==='number'?n:mf(midi(n)),t,step*1.25,type,v);t+=step}}
const SFX={
  ok(){seq(['E6','A6'],.045,'square',.05)},back(){seq(['A5','E5'],.045,'square',.05)},
  move(){tone(1300,now(),.025,'square',.022)},
  tick(p=1){tone((620+Math.random()*90)*p,now(),.026,'square',.02)},
  open(){seq(['C6','G6'],.04,'triangle',.07)},
  bump(){tone(120,now(),.09,'square',.07,70)},
  step(){noise(.04,.05,900)},rustle(){noise(.12,.09,3200)},
  hit(){noise(.12,.28);tone(190,now(),.12,'sawtooth',.1,60)},
  superhit(){noise(.22,.38);tone(280,now(),.24,'sawtooth',.13,45);tone(900,now(),.1,'square',.06,300)},
  weak(){noise(.07,.1);tone(150,now(),.08,'square',.05,100)},
  door(){seq(['G4','C5','E5'],.06,'triangle',.12)},
  alert(){seq(['B5','E6'],.06,'square',.1)},
  encounter(){seq(['A4','C5','E5','A5','C6','E6','A5','E5','C5','A4','C#5','E5','A5','C#6','E6','A6'],.04,'square',.07)},
  heal(){seq(['C5','E5','G5','C6','E6','G6','C7'],.1,'triangle',.14)},
  up(){seq(['C5','E5','A5'],.05,'triangle',.12)},down(){seq(['A4','F4','C4'],.05,'triangle',.12)},
  lvl(){seq(['C5','E5','G5','C6','G5','C6','E6'],.08,'square',.08)},
  catchOk(){seq(['C5','E5','G5','C6','E5','G5','C6','E6','G6'],.09,'square',.08)},
  bell(p=1){for(const[k,v]of[[1,.12],[2.76,.05],[5.4,.03]])tone(1050*p*k,now(),.7/k+.1,'sine',v)},
  shake(){SFX.bell(.8)},
  throw(){tone(420,now(),.35,'sine',.12,1100)},
  faint(){tone(420,now(),.6,'square',.09,50)},
  save(){seq(['E5','G5','B5','E6'],.07,'triangle',.12)},
  fanfare(){seq(['C5','C5','C5','G4','C5','E5','G5'],.1,'square',.08)},
  bad(){seq(['E4','C4'],.1,'square',.06)},coin(){seq(['B5','E6'],.05,'square',.06)},
  perfect(){seq(['E6','B6','E7'],.035,'triangle',.12)},good(){seq(['E6','A6'],.035,'triangle',.08)},
  thunder(){noise(1.4,.22,140,now(),null,'lowpass')},
  charge(){tone(110,now(),.8,'sawtooth',.07,880)},
  clang(){for(const[f,v]of[[820,.1],[1340,.07],[2210,.05]])tone(f,now(),.35,'square',v*.7,f*.97);noise(.09,.2,3800)},
  evo(){seq(['C5','G5','C6','D5','A5','D6','E5','B5','E6','F5','C6','F6','G6','C7'],.12,'triangle',.12)},
};
/* cri propre à chaque Brouha, tiré de son numéro */
function cry(id,p=1){if(!AU.ctx)return;const r=mulberry(id*97+13),t=now(),n=2+Math.floor(r()*3),base=(id===23?70:180+r()*520)*p,ty=['square','sawtooth','triangle'][Math.floor(r()*3)];
  let at=t;for(let i=0;i<n;i++){const d=.07+r()*.13,f=base*(.7+r()*.9);tone(f,at,d,ty,.09,f*(.55+r()*1.1));if(r()<.35)noise(d,.05,f*3,at);at+=d*.8}}
