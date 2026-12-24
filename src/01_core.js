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
  const d=c.createDelay(.6),fb=c.createGain(),wet=c.createGain();d.delayTime.value=.27;fb.gain.value=.28;wet.gain.value=.2;AU.mus.connect(d);d.connect(fb);fb.connect(d);d.connect(wet);wet.connect(AU.out);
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
  evo(){seq(['C5','G5','C6','D5','A5','D6','E5','B5','E6','F5','C6','F6','G6','C7'],.12,'triangle',.12)},
};
/* cri propre à chaque Brouha, tiré de son numéro */
function cry(id,p=1){if(!AU.ctx)return;const r=mulberry(id*97+13),t=now(),n=2+Math.floor(r()*3),base=(id===23?70:180+r()*520)*p,ty=['square','sawtooth','triangle'][Math.floor(r()*3)];
  let at=t;for(let i=0;i<n;i++){const d=.07+r()*.13,f=base*(.7+r()*.9);tone(f,at,d,ty,.09,f*(.55+r()*1.1));if(r()<.35)noise(d,.05,f*3,at);at+=d*.8}}
/* musique : mélodie + accords (basse, arpège) + batterie. Une mesure = 8 croches. */
const TRACKS={
  title:{bpm:100,mel:'G5:2 C6 B5 G5:2 E5:2 A5:2 C6 B5 G5:4 F5:2 A5 G5 E5:2 C5:2 D5:2 E5 F5 G5:4 G5:2 C6 B5 G5:2 E6:2 D6:2 C6 A5 G5:4 F5 G5 A5 C6 B5:2 G5:2 C6:6 -:2',ch:'C Am F G C Am F C',arp:.035,dr:'k.h.s.h.'},
  village:{bpm:112,mel:'E5:2 G5:2 E5 D5 C5:2 C5:2 E5:2 D5 C5 A4:2 A4:2 C5:2 F5:2 E5 D5 D5:3 E5 D5:2 B4:2 E5:2 G5:2 C6:2 B5 G5 A5:3 G5 E5:2 C5:2 F5:2 A5:2 G5 F5 E5 D5 D5:2 G5:2 B4:2 C5:2',ch:'C Am F G C Am F G',arp:.03,dr:'k.h.s.h.'},
  maison:{bpm:88,mel:'E5:3 D5 C5:2 G4:2 A4:3 B4 C5:4 F5:3 E5 D5:2 A4:2 B4:3 C5 D5:4 E5:3 G5 E5:2 C5:2 A5:3 G5 E5:4 F5:2 E5 D5 C5:2 B4:2 C5:6 -:2',ch:'C F Dm G C Am F C',arp:.04,dr:''},
  bois:{bpm:94,mel:'A4:2 E5:3 D5 C5:2 B4:2 D5:3 C5 B4:2 A4:2 C5:3 B4 A4:2 G#4:4 B4:4 A4:2 E5:3 F5 E5:2 D5:2 G5:3 F5 D5:2 C5:2 E5 D5 C5 B4 A4 G4 A4:6 -:2',ch:'Am G F E Am G F Am',arp:.04,dr:'k..h..h.',lead:'triangle'},
  lac:{bpm:104,mel:'D5 F#5 A5:3 F#5 A5:2 B5:2 A5 F#5 D5:4 E5 G5 B5:3 G5 B5:2 A5:6 -:2 D5 F#5 A5:3 F#5 D6:2 C#6:2 B5 A5 B5:4 G5:2 A5 G5 F#5:2 E5:2 D5:6 -:2',ch:'D Bm Em A D Bm G D',arp:.04,dr:'k.hhs.h.',lead:'triangle'},
  crete:{bpm:126,mel:'E5 E5 G5 A5 B5:2 A5 G5 D5 D5 F#5 A5 G5:2 F#5:2 C5 C5 E5 G5 F#5:2 E5 D5 B4:2 D#5:2 F#5:4 E5 E5 G5 A5 B5:2 D6:2 A5 A5 B5 D6 A5:2 F#5:2 G5:2 E5 G5 F#5:2 D#5:2 E5:6 -:2',ch:'Em D C B Em D C Em',arp:.028,dr:'k.hkshkh'},
  grotte:{bpm:72,mel:'D5:4 -:2 A4:2 Bb4:6 -:2 C5:4 -:2 G4:2 A4:6 -:2 D5:4 F5:2 E5:2 C#5:6 -:2 D5:2 Bb4:4 A4:2 D4:6 -:2',ch:'Dm Bb C A Dm A Bb Dm',arp:.03,dr:'',lead:'sine',lv:.09},
  battle:{bpm:158,mel:'A4 A4 C5 E5 A5:2 G5 E5 F5 F5 A5 C6 A5:2 G5 F5 G5 G5 B5 D6 B5:2 A5 G5 E5 G#5 B5 E6 B5:2 G#5 E5 C6:2 B5 A5 E5:2 A5:2 A5:2 G5 F5 C5:2 F5:2 B5:2 A5 G5 D5:2 G5:2 G#5 B5 E6 D6 B5 G#5 E5:2',ch:'Am F G E Am F G E',arp:.03,dr:'k.hkskh.'},
  duel:{bpm:166,mel:'E5 G5 B5 G5 E6:2 D6 B5 C6 B5 A5 G5 A5:2 E5:2 D5 F#5 A5 F#5 D6:2 C6 A5 B5 A5 F#5 D#5 B4:2 F#5:2 E5 G5 B5 E6 G6:2 F#6 E6 D6 C6 B5 A5 G5:2 A5:2 F#5:2 D5 F#5 A5:2 C6:2 B5 D#6 F#6 D#6 E6:4',ch:'Em C D B Em C D Em',arp:.034,dr:'kkhskkhs'},
  boss:{bpm:140,mel:'D5:3 D5 F5:2 E5:2 C#5:3 A4 C#5:4 Bb4:3 D5 F5:2 G5:2 A5:3 G5 E5:4 D5 A5 D6 A5 F6:2 E6 D6 C#6:3 A5 E5:4 G5 Bb5 D6 Bb5 G5:2 F5 E5 D5:6 -:2',ch:'Dm A Bb A Dm A Gm Dm',arp:.034,dr:'k.kks.kh'},
  victoire:{bpm:132,mel:'C5 C5 C5 E5 G5:2 E5 G5 C6:6 -:2 A5 A5 A5 C6 F5:2 A5:2 G5:6 -:2',ch:'C C F G',arp:.035,dr:'k.hks.h.'},
};
const CHORD={'':[0,4,7],m:[0,3,7]};
function playMusic(name,force){
  AU.cur=name;if(!AU.ctx)return;if(AU.playing===name&&!force)return;AU.playing=name;
  const tk=TRACKS[name],tok=++AU.tok,e8=60/tk.bpm/2,ev=[];let t=0;
  for(const s of tk.mel.trim().split(/\s+/)){const[n,d]=s.split(':'),du=d?+d:1;if(n!=='-')ev.push({t,d:du*.95,f:mf(midi(n)),k:0});t+=du}
  const bars=Math.ceil(t/8),ch=tk.ch.split(' ');
  for(let b=0;b<bars;b++){const m=/^([A-G][#b]?)(m?)$/.exec(ch[b%ch.length]),root=midi(m[1]+'3'),iv=CHORD[m[2]];
    for(const[k,o]of[[0,-12],[3,-12],[4,-5],[6,-12]])ev.push({t:b*8+k,d:1.6,f:mf(root+o),k:1});
    for(let k=0;k<8;k++)ev.push({t:b*8+k,d:.9,f:mf(root+12+iv[[0,1,2,1,0,2,1,2][k]]),k:2});
    if(tk.dr)for(let k=0;k<8;k++){const c=tk.dr[k];if(c!=='.')ev.push({t:b*8+k,k:3,c})}}
  ev.sort((a,b)=>a.t-b.t||a.k-b.k);
  const len=bars*8*e8;let t0=now()+.1,i=0;
  (function tick(){
    if(tok!==AU.tok)return;const n=now();
    for(;;){const e=ev[i],at=t0+e.t*e8;if(at>n+.4)break;
      if(at>n-.05){
        if(e.k===0){tone(e.f,at,e.d*e8,tk.lead||'square',tk.lv||(tk.lead?.085:.04),null,AU.mus);if(!tk.lead)tone(e.f*1.005,at,e.d*e8,'square',.016,null,AU.mus)}
        else if(e.k===1)tone(e.f,at,e.d*e8,'triangle',.12,null,AU.mus);
        else if(e.k===2)tone(e.f,at,e.d*e8,'triangle',tk.arp,null,AU.mus);
        else if(e.c==='k')tone(130,at,.1,'sine',.16,42,AU.mus);
        else noise(e.c==='s'?.11:.035,e.c==='s'?.07:.03,e.c==='s'?1900:7500,at,AU.mus)}
      if(++i>=ev.length){i=0;t0+=len}}
    setTimeout(tick,90)})()}
function stopMusic(){AU.tok++;AU.playing=null;AU.cur=null}
