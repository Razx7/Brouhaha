/* ===================== ÉTAT ===================== */
const G={scene:'title',mode:'none',map:'village',p:{x:7,y:14,dir:0,moving:false,prog:0,dx:0,dy:0,idle:9,turn:0,st:0},fol:{x:7,y:14,ox:7,oy:14,dir:0,on:false,emo:0},
 team:[],box:[],bag:{capsule:0,baume:0,elixir:0,tisane:0,grelotor:0},money:120,seen:new Set(),caught:new Set(),flags:{},safe:0,runLock:false,steps:0,fade:0,fxT:0,t:0,banner:null,clock:8,flash:0,rhythm:true};
const DIRV=[[0,1],[-1,0],[1,0],[0,-1]],DIRN={down:0,left:1,right:2,up:3},OPP=[3,2,1,0];
const cv=$('#top'),lo=cv.getContext('2d',{alpha:false}),hv=$('#hud'),hu=hv.getContext('2d');let cx=lo,HSIG='';let RS=2,VW=320,VH=192;
const F=(s,b)=>`${b?700:500} ${s}px Pix,"Trebuchet MS",sans-serif`;
/* le canvas épouse l'écran : échelle entière, plus de décor quand l'écran est plus large */
function fit(){
  const r=cv.parentElement.getBoundingClientRect(),dpr=window.devicePixelRatio||1,pw=Math.max(16,Math.round(r.width*dpr)),ph=Math.max(16,Math.round(r.height*dpr));
  RS=Math.max(1,Math.round(Math.min(ph/196,pw/270)));VW=Math.ceil(pw/RS);VH=Math.ceil(ph/RS);
  if(cv.width!==VW||cv.height!==VH){cv.width=VW;cv.height=VH}if(hv.width!==pw||hv.height!==ph){hv.width=pw;hv.height=ph}HSIG='';
  cv.style.width=VW*RS/dpr+'px';cv.style.height=VH*RS/dpr+'px';hv.style.width=pw/dpr+'px';hv.style.height=ph/dpr+'px';
  const br=$('#bottom').getBoundingClientRect(),sc=$('#bscale'),compact=br.height<200,u=compact?Math.min(br.width/310,br.height/150):Math.min(br.width/340,br.height/222);
  sc.style.width=br.width/u+'px';sc.style.height=br.height/u+'px';sc.style.transform=`scale(${u})`;sc.classList.toggle('compact',compact)}
const curMap=()=>MAPS[G.map];
function rrect(g,x,y,w,hh,r,fill,stroke,lw=1){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+hh,r);g.arcTo(x+w,y+hh,x,y+hh,r);g.arcTo(x,y+hh,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.stroke()}}
/* cadre commun à tout le jeu : crème, liseré prune, filet corail, coins coupés au pixel */
function frame9(x,y,w,hh,o={}){x|=0;y|=0;w|=0;hh|=0;const D='#2b2147',g=cx;
  g.fillStyle='rgba(24,12,48,.35)';g.fillRect(x+3,y+hh,w-4,3);g.fillRect(x+w,y+4,2,hh-3);
  g.fillStyle=D;g.fillRect(x+3,y,w-6,hh);g.fillRect(x,y+3,w,hh-6);g.fillRect(x+1,y+1,w-2,hh-2);
  g.fillStyle=o.fill||'#fff6e2';g.fillRect(x+3,y+2,w-6,hh-4);g.fillRect(x+2,y+3,w-4,hh-6);
  g.fillStyle=o.lit||'#ffffff';g.fillRect(x+3,y+2,w-6,1);g.fillStyle=o.low||'#ecd9bb';g.fillRect(x+3,y+hh-4,w-6,2);
  if(o.trim!==0){g.fillStyle=o.trim||'#ff8f6a';g.fillRect(x+6,y+4,w-12,1);g.fillRect(x+6,y+hh-6,w-12,1);g.fillRect(x+4,y+6,1,hh-12);g.fillRect(x+w-5,y+6,1,hh-12);g.fillRect(x+5,y+5,1,1);g.fillRect(x+w-6,y+5,1,1);g.fillRect(x+5,y+hh-7,1,1);g.fillRect(x+w-6,y+hh-7,1,1)}}
function txt(s,x,y,o={}){cx.font=F(o.size||12,o.b);cx.textAlign=o.align||'left';cx.textBaseline='alphabetic';y+=(o.size||12)*.8;
  if(o.line){cx.lineJoin='round';cx.lineWidth=3;cx.strokeStyle=o.line;cx.strokeText(s,x,y)}if(o.shadow){cx.fillStyle=o.shadow;cx.fillText(s,x+1,y+1)}cx.fillStyle=o.color||'#2b2147';cx.fillText(s,x,y)}
const tw=(s,z=12,b)=>{cx.font=F(z,b);return cx.measureText(s).width};

/* ===================== DIALOGUES ===================== */
const DLG={active:false,kind:'say',lines:[],total:0,shown:0,name:'',char:null,crea:null,res:null,auto:0,wait:0,tk:0,rise:0};
const DZ=13,DL=16;
function wrapText(t,w){const out=[];let c='';for(const k of t.split(' ')){const q=c?c+' '+k:k;if(tw(q,DZ)>w&&c){out.push(c);c=k}else c=q}out.push(c);return out}
const dlgW=()=>VW-8-30,dlgMax=()=>VH<215?2:3;
function openDlg(kind,text,o,res){const l=wrapText(text,dlgW());const same=DLG.active&&DLG.char===(o.char||null);
  Object.assign(DLG,{active:true,kind,lines:l,total:l.join('').length,shown:0,name:o.name||'',char:o.char||null,crea:o.crea??null,res,auto:o.auto||0,wait:0,tk:0,rise:same?1:0})}
/* un texte trop long est découpé en plusieurs pages */
function say(text,o={}){const l=wrapText(text,dlgW()),n=dlgMax();if(l.length<=n)return new Promise(r=>openDlg('say',text,o,r));
  return(async()=>{for(let i=0;i<l.length;i+=n)await new Promise(r=>openDlg('say',l.slice(i,i+n).join(' '),o,r))})()}
async function sayAll(list,o){for(const t of list)await say(t,o)}
function showPrompt(text,o={}){openDlg('ask',text,o,null)}
function hideDlg(){DLG.active=false;DLG.res=null}
function dlgAdvance(){if(!DLG.active||DLG.kind!=='say')return;if(DLG.shown<DLG.total){DLG.shown=DLG.total;return}const r=DLG.res;DLG.active=false;DLG.res=null;SFX.move();if(r)r()}
function updateDlg(){if(!DLG.active)return;DLG.rise=Math.min(1,DLG.rise+.12);
  if(DLG.shown<DLG.total){const a=DLG.shown|0;DLG.shown=Math.min(DLG.total,DLG.shown+1.3*SPEED.v);if((DLG.shown|0)!==a&&++DLG.tk%3===0)SFX.tick(DLG.char?.7+(seedOf(DLG.char)&7)*.09:1)}
  else if(DLG.kind==='say'&&DLG.auto&&(DLG.wait+=SPEED.v)>DLG.auto*.06)dlgAdvance()}
function drawDlg(){if(!DLG.active)return;const n=Math.max(DLG.kind==='ask'?1:2,DLG.lines.length),bh=n*DL+17,bw=VW-8,bx=4,by=Math.round(VH-bh-5+(1-easeOut(DLG.rise))*14);
  const talk=DLG.kind==='say'&&DLG.shown<DLG.total;let nx=bx+10;
  if(DLG.char){const m=talk&&(G.t>>2)%3?1:(G.t%210<7?2:0),x=bx+8;cx.save();cx.globalAlpha=.35;cx.drawImage(tinted2('por'+DLG.char,()=>portrait(DLG.char,0),'#1a0e38'),x+3,by-59);cx.restore();cx.drawImage(portrait(DLG.char,m),x,by-61);nx=bx+76}
  else if(DLG.crea!=null){cx.drawImage(creature(DLG.crea,1,false,(G.t>>4)%4),bx+4,by-66);nx=bx+84}
  frame9(bx,by,bw,bh);
  if(DLG.name){const w=tw(DLG.name,12,1)+18;frame9(Math.min(nx,VW-w-6),by-13,w,18,{fill:'#4a3a78',lit:'#6a58a0',low:'#3a2c62',trim:0});txt(DLG.name,Math.min(nx,VW-w-6)+9,by-9,{b:1,color:'#ffe9b8'})}
  let q=DLG.shown|0,y=by+10;for(const l of DLG.lines){txt(l.slice(0,Math.max(0,q)),bx+13,y,{size:DZ});q-=l.length;y+=DL}
  if(DLG.kind==='say'&&!talk){const ax=bx+bw-19,ay=by+bh-14+((G.t>>4)&1);cx.fillStyle='#2b2147';cx.fillRect(ax-1,ay-1,11,4);cx.fillRect(ax+1,ay+3,7,2);cx.fillRect(ax+3,ay+5,3,2);cx.fillStyle='#ff7a5a';cx.fillRect(ax,ay,9,2);cx.fillRect(ax+2,ay+2,5,2);cx.fillRect(ax+4,ay+4,1,2)}}
const TINT={};const tinted2=(k,f,col)=>TINT[k+col]||(TINT[k+col]=tinted(f(),col));

/* ===================== ENTRÉES ===================== */
const IN={stack:[],run:false,pending:null,pt:0,act:false};
const heldDir=()=>IN.stack.length?IN.stack[IN.stack.length-1]:null;
/* somme des directions tenues ; la plus récente gagne sur chaque axe */
const vec=l=>{let x=0,y=0;for(const d of l){const[a,b]=DIRV[d];if(a)x=a;if(b)y=b}return x||y?[x,y]:null};
function dirDown(d){const n=performance.now();IN.pending=IN.pending&&n-IN.pt<45?[...IN.pending,d]:[d];IN.pt=n;if(!IN.stack.includes(d))IN.stack.push(d);if(UI.focus)uiNav(d)}
/* tout relâcher : appelé dès qu'on n'est plus certain qu'une touche ou un doigt est encore posé */
const HELD=new Map();let padOff=()=>{};
function releaseAll(){HELD.clear();IN.stack=[];IN.pending=null;IN.run=false;padOff();document.querySelectorAll('[data-b].on').forEach(e=>e.classList.remove('on'))}
addEventListener('click',()=>auInit(),true);addEventListener('touchend',()=>auInit(),true);/* sur mobile, le son ne démarre qu'au relâchement */
function dirUp(d){IN.stack=IN.stack.filter(x=>x!==d)}
function press(b){auInit();
  if(RH.on){if(b==='a'||b==='b')RH.hit();return}
  if(b==='select'){toggleMute();return}
  if(DLG.active&&DLG.kind==='say'){if(b==='a'||b==='b')dlgAdvance();return}
  if(b==='y'&&G.scene==='world'&&G.mode==='explore'){G.runLock=!G.runLock;SFX.ok();refreshExplore();return}
  if(UI.focus){if(b==='a')UI.activate();else if(b==='b')UI.goBack();else if((b==='x'||b==='start')&&G.mode==='menu')UI.goBack();return}
  if(G.scene==='world'&&G.mode==='explore'){if(b==='a'){if(G.p.moving)IN.act=true;else interact()}else if(b==='x'||b==='start'){G.mode='menu';SFX.open();UI.focusMenu()}}}
function toggleMute(){setMute(!AU.muted);refreshExplore();SFX.ok()}
const KEYS={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',z:'up',w:'up',s:'down',q:'left',a:'left',d:'right'};
const KBTN={Enter:'a',' ':'a',e:'a',j:'a',Backspace:'b',Escape:'b',x:'b',k:'b',m:'x',Tab:'x',i:'x',c:'y',p:'select'};
addEventListener('keydown',e=>{if(e.key==='Meta'||e.key==='Alt'||e.key==='Control'||e.key==='ContextMenu'){releaseAll();return}if(e.ctrlKey||e.metaKey||e.altKey||e.target.tagName==='TEXTAREA')return;const k=e.key.length===1?e.key.toLowerCase():e.key;auInit();
  if(KEYS[k]){e.preventDefault();const d=DIRN[KEYS[k]];HELD.set(e.code||k,d);if(!e.repeat||UI.focus)dirDown(d);return}
  if(k==='f'&&!e.repeat){$('#fs').click();return}
  if(k==='Shift'){IN.run=true;return}
  if(KBTN[k]){e.preventDefault();if(!e.repeat){if(KBTN[k]==='b')IN.run=true;press(KBTN[k])}}});
/* on suit la touche physique (code) : son caractère peut changer entre l'appui et le relâchement */
addEventListener('keyup',e=>{const k=e.key.length===1?e.key.toLowerCase():e.key,c=e.code||k,d=HELD.has(c)?HELD.get(c):KEYS[k]?DIRN[KEYS[k]]:null;HELD.delete(c);if(d!=null&&![...HELD.values()].includes(d))dirUp(d);if(e.key==='Meta')releaseAll();if(k==='Shift'||KBTN[k]==='b')IN.run=false});
for(const n of['blur','contextmenu','pagehide'])addEventListener(n,releaseAll);document.addEventListener('visibilitychange',()=>{if(document.hidden)releaseAll()});
/* plus aucun doigt sur l'écran : rien ne peut rester enfoncé */
for(const n of['touchend','touchcancel'])addEventListener(n,e=>{if(!e.touches.length){padOff();if(!HELD.size){IN.stack=[];IN.run=false}}},true);
document.querySelectorAll('[data-b]').forEach(el=>{const b=el.dataset.b;
  el.addEventListener('pointerdown',e=>{e.preventDefault();try{el.setPointerCapture(e.pointerId)}catch(_){}el.classList.add('on');if(b==='b')IN.run=true;press(b);if(navigator.vibrate)try{navigator.vibrate(8)}catch(_){}});
  const up=()=>{el.classList.remove('on');if(b==='b')IN.run=false};for(const n of['pointerup','pointercancel','lostpointercapture'])el.addEventListener(n,up)});
(function dpad(){const el=$('#dpad'),zone=$('#cl'),arms={0:$('.d',el),1:$('.l',el),2:$('.r',el),3:$('.u',el)};let cur=[],pid=null;
  /* secteurs : 54° pour chaque direction, 36° pour chaque diagonale */
  const at=e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;if(Math.hypot(x,y)<.08)return[];const h_=x<0?1:2,v=y<0?3:0,a=Math.abs(x),b=Math.abs(y),m=a>b?h_:v;return Math.min(a,b)>Math.max(a,b)*.51&&!UI.focus?[m,m===h_?v:h_]:[m]};
  const set=l=>{for(const d of cur)if(!l.includes(d)){dirUp(d);arms[d].classList.remove('on')}for(const d of l)if(!cur.includes(d)){dirDown(d);arms[d].classList.add('on')}if(cur.length)IN.pending=null;cur=l;tilt(l)};
  /* un nouveau doigt prend toujours la main : la croix ne peut pas rester bloquée */
  zone.addEventListener('pointerdown',e=>{e.preventDefault();auInit();pid=e.pointerId;try{zone.setPointerCapture(pid)}catch(_){}set(at(e))});
  zone.addEventListener('pointermove',e=>{if(e.pointerId===pid)set(at(e))});
  padOff=()=>{pid=null;if(cur.length)set([])};
  const end=e=>{if(e.pointerId!==pid)return;pid=null;set([])};for(const n of['pointerup','pointercancel'])addEventListener(n,end,true);for(const n of['pointerup','pointercancel','lostpointercapture'])zone.addEventListener(n,end);
  /* souris : bouton lâché hors de la fenêtre */
  addEventListener('pointermove',e=>{if(pid===e.pointerId&&e.pointerType==='mouse'&&!e.buttons)end(e)},true)})();
/* dans une page intégrée, le clavier n'arrive qu'une fois la fenêtre active */
addEventListener('pointerdown',()=>{try{window.focus()}catch(_){}},true);try{window.focus()}catch(_){}
/* menus : l'action part dès l'appui ; dans les listes qui défilent, elle attend le relâchement */
$('#bscale').addEventListener('pointerdown',e=>{IN.eat=false;const b=e.target.closest('.btn');if(DLG.active&&DLG.kind==='say'&&!UI.focus&&!RH.on){e.preventDefault();dlgAdvance();IN.eat=true;return}if(!b||b.disabled||b.closest('.scroll')||b.dataset.late||b.classList.contains('tap')||e.button>0)return;IN.eat=true;b.click()});
$('#bscale').addEventListener('click',e=>{if(e.isTrusted&&IN.eat&&e.detail){IN.eat=false;e.stopPropagation();e.preventDefault()}},true);
$('#top').addEventListener('pointerdown',()=>{auInit();if(RH.on)RH.hit();else if(DLG.active&&DLG.kind==='say')dlgAdvance()});
(function fullscreen(){const b=$('#fs'),el=document.documentElement,req=el.requestFullscreen||el.webkitRequestFullscreen,ex=document.exitFullscreen||document.webkitExitFullscreen;if(!req){b.hidden=true;return}
  const is=()=>document.fullscreenElement||document.webkitFullscreenElement;
  b.addEventListener('click',()=>{auInit();try{const p=is()?ex.call(document):req.call(el,{navigationUI:'hide'});if(p&&p.catch)p.catch(()=>{})}catch(_){}b.blur()});
  const upd=()=>{b.textContent=is()?'Quitter':'Plein écran';setTimeout(fit,60)};document.addEventListener('fullscreenchange',upd);document.addEventListener('webkitfullscreenchange',upd)})();

/* ===================== DÉPLACEMENTS ===================== */
const BADGES=['g1','g2','g3','g4','g5','g6','g7','g8','g9','g10','g11','g12','g13','g14','g15'],badges=()=>BADGES.filter(k=>G.flags[k]).length;
const shown=n=>!(n.gate===1&&G.flags.g1&&G.flags.g2)&&!(n.gate===3&&G.flags.g3)&&!(n.boss&&G.flags.fin)&&!(n.c2&&!G.flags.fin)&&!(n.talk==='zoeC2'&&G.flags.c2)&&!(n.gate===6&&G.flags.g6)&&!(n.gate===7&&G.flags.g6&&G.flags.g7)&&!(n.gate===8&&G.flags.g8)&&!(n.gate===9&&G.flags.g9)&&!(n.gate===10&&G.flags.g10)&&!(n.end5&&G.flags.fin5)&&!(n.gate===12&&G.flags.g12)&&!(n.end6&&G.flags.fin6)&&!(n.c7&&!G.flags.fin6)&&!(n.end7&&G.flags.fin7)&&!(n.end3&&G.flags.fin3)&&!(n.gate===5&&G.flags.g4&&G.flags.g5);
const npcsOf=m=>m.npcs.filter(shown);
const npcAt=(x,y)=>npcsOf(curMap()).find(n=>n.x===x&&n.y===y||n.mv&&n.x+n.mv[0]===x&&n.y+n.mv[1]===y);
const itemAt=(x,y)=>curMap().items.find(i=>i.x===x&&i.y===y&&!G.flags['i_'+i.id]);
const blocked=(x,y)=>curMap().solid(x,y)||!!npcAt(x,y)||!!itemAt(x,y);
const tkey=n=>'t_'+(typeof n.talk==='string'?n.talk:n.name),beaten=n=>G.flags[tkey(n)];
function place(map,x,y,dir=0){G.map=map;IN.act=false;Object.assign(G.p,{x,y,dir,moving:false,prog:0,f:0,idle:9});Object.assign(G.fol,{x,y,ox:x,oy:y,dir,on:false})}
function updateNpcs(){const m=curMap();for(const n of npcsOf(m)){
  if(n.mv){n.pr=(n.pr||0)+1;if(n.pr>=TS){n.x+=n.mv[0];n.y+=n.mv[1];n.mv=null;n.pr=0}continue}
  if(n.fixed||n.talking||n.trainer||G.mode!=='explore')continue;
  n.t=(n.t??rnd(60,200))-1;if(n.t>0)continue;n.t=rnd(80,260);n.dir=rnd(0,3);const[a,b]=DIRV[n.dir],X=n.x+a,Y=n.y+b;
  if(Math.random()<.6&&Math.abs(X-n.hx)<=2&&Math.abs(Y-n.hy)<=2&&!blocked(X,Y)&&!(X===G.p.x&&Y===G.p.y)&&!(G.p.moving&&X===G.p.x+G.p.dx&&Y===G.p.y+G.p.dy)&&!m.warps[X+','+Y]&&m.tile(X,Y)!==','){n.mv=[a,b];n.pr=0}}}
function updateWorld(){const p=G.p,m=curMap();
  if(p.moving){const sp=Math.round(((IN.run||G.runLock)?6:11)*(p.dx&&p.dy?1.41:1));p.f=(p.f||0)+1;p.prog=Math.min(TS,Math.round(p.f*TS/sp));p.st+=TS/sp;if(p.f<sp)return;p.f=0;
    p.x+=p.dx;p.y+=p.dy;p.prog=0;p.moving=false;G.fol.ox=G.fol.x;G.fol.oy=G.fol.y;afterStep();if(G.mode!=='explore')return;if(IN.act){IN.act=false;interact();if(G.mode!=='explore')return}}
  const w=vec(IN.stack)||(IN.pending&&performance.now()-IN.pt<140?vec(IN.pending):null);IN.pending=null;
  if(!w){p.idle++;p.st=0;return}
  let[dx,dy]=w;const free=(a,b)=>!blocked(p.x+a,p.y+b);
  /* en diagonale, on ne coupe pas les angles : si un côté est pris, on glisse le long de l'obstacle */
  if(dx&&dy&&!(free(dx,dy)&&free(dx,0)&&free(0,dy))){const h_=free(dx,0),v=free(0,dy),keepV=DIRV[p.dir][1]===dy;if(h_&&v)keepV?dx=0:dy=0;else if(v)dx=0;else if(h_)dy=0;else keepV?dx=0:dy=0}
  if(!(dx&&dy&&(DIRV[p.dir][0]===dx||DIRV[p.dir][1]===dy)))p.dir=dx?(dx<0?1:2):(dy<0?3:0);
  const nx=p.x+dx,ny=p.y+dy;
  if(blocked(nx,ny)){p.idle++;p.st=0;if(!p.bump||G.t-p.bump>24){p.bump=G.t;SFX.bump()}return}
  if(m.tile(nx,ny)===','&&!G.team.length){G.mode='dialog';IN.stack=[];sayAll(['Les hautes herbes bruissent… Il y a sûrement des Brouhas là-dedans !','Mieux vaut avoir un compagnon avant d’y aller. La Prof. Mirabelle t’attend au laboratoire, au toit vert !']).then(()=>{G.mode='explore';refreshExplore()});return}
  /* le premier Brouha en forme suit le joueur, une case derrière */
  const f=G.fol;f.ox=f.x;f.oy=f.y;f.x=p.x;f.y=p.y;f.on=f.on||f.ox!==f.x||f.oy!==f.y||true;f.dir=f.ox<f.x?2:f.ox>f.x?1:f.oy<f.y?0:f.oy>f.y?3:f.dir;
  p.moving=true;p.dx=dx;p.dy=dy;p.prog=0;p.idle=0;if(m.tile(nx,ny)===','){SFX.rustle();puff(nx*TS+16,ny*TS+20,m.pal)}}
function seesPlayer(n){const[a,b]=DIRV[n.dir];for(let i=1;i<=n.sight;i++){const X=n.x+a*i,Y=n.y+b*i;if(X===G.p.x&&Y===G.p.y)return i;if(curMap().solid(X,Y)||npcAt(X,Y))return 0}return 0}
/* un passage gardé reste fermé, même si on contourne le garde */
const LOCK={'desert>ciel':'g6','ciel>echo':'g7','marais>volcan':'g8','volcan>archives':'g9','automne>foire':'g10','foire>lune':'g11','jungle>cite':'g12','cite>arc':'g13','sucre>manoir':'g14','manoir>silence':'g15'};
async function lockedWarp(m){const p=G.p,v=DIRV[p.dir];G.mode='dialog';IN.stack=[];SFX.bump();place(m.id,p.x-v[0],p.y-v[1],p.dir);const n=m.npcs.find(n=>n.gate&&shown(n));await say(n?n.name+' te fait signe de revenir.':'Le chemin est fermé. Quelqu’un d’important, tout près, doit en avoir la clé.');G.mode='explore'}
function afterStep(){const p=G.p,m=curMap(),w=m.warps[p.x+','+p.y];if(w){const L=LOCK[m.id+'>'+w.map];if(L&&!G.flags[L]){lockedWarp(m);return}doWarp(w);return}
  G.steps++;
  if(G.team.some(c=>c.hp>0))for(const n of npcsOf(m))if(n.trainer&&n.sight&&!beaten(n)&&(n.talk!=='zoe1'||G.flags.starter)){const d=seesPlayer(n);if(d){spotted(n,d);return}}
  const cave=m.wild&&m.wild.floor&&m.tile(p.x,p.y)===m.wild.floor;
  if(m.tile(p.x,p.y)===','||cave){if(G.safe>0)G.safe--;else if(G.team.some(c=>c.hp>0)&&Math.random()<m.wild.rate)startWild()}}
async function spotted(n,d){G.mode='dialog';IN.stack=[];SFX.alert();n.emo=60;await sleep(700);const[a,b]=DIRV[n.dir];for(let i=1;i<d;i++){n.mv=[a,b];n.pr=0;while(n.mv)await sleep(16)}G.p.dir=OPP[n.dir];await runTalk(n)}
async function fadeTo(v,ms=260){const a=G.fade;await animate(ms,t=>G.fade=a+(v-a)*t)}
const prepFor=m=>{if(!m.indoor)musPrep('battle','duel',...(['bois','lac','crete','neige','engrenages','desert','ciel','marais','volcan','automne','foire','jungle','cite','sucre','manoir'].includes(m.id)?['gardien']:m.id==='echo'?['larsen']:m.id==='silence'?['duel','essi']:m.id==='arc'?['duel','discorde']:m.id==='lune'?['duel','coda']:m.id==='archives'?['duel','oubline']:m.id==='grotte'?['boss']:[]));else if(m.tour)musPrep('duel','maestro')};
const musicFor=m=>m.id==='village'&&G.flags.g3&&!G.flags.fin?'grotte':m.music;
async function doWarp(w){G.mode='warp';IN.stack=[];if(MAPS[w.map].indoor||curMap().indoor)SFX.door();await fadeTo(1,220);
  place(w.map,w.x,w.y,w.dir);for(const n of curMap().npcs)if(!n.mv){n.x=n.hx;n.y=n.hy}
  /* libère le terrain des cartes quittées */for(const q of Object.values(MAPS))if(q!==curMap()&&!q.indoor){q.chunks={}}else if(q!==curMap())q.room=null;
  warm();if(/^center/.test(G.map))G.flags.refuge=G.map;G.banner={text:curMap().name,t:0};playMusic(musicFor(curMap()));autosave();refreshExplore();prepFor(curMap());await sleep(60);await fadeTo(0,220);G.mode='explore'}
/* pendant le fondu : dessins et terrain visibles sont préparés d'avance */
/* images du héros préparées une à une, pour ne jamais bloquer */
const HTODO=[];function heroPrep(){if(HTODO.length)hero('player',...HTODO.shift())}
function warm(){const m=curMap();for(const n of npcsOf(m))if(n.char)for(let d=0;d<4;d++)person(n.char,d);for(let d=0;d<4;d++)hero('player',d);HTODO.length=0;for(const[q,n]of[['walk',8],['idle',4],['run',8]])for(const d of[1,2,0,3])for(let f=0;f<n;f++)HTODO.push([d,q,f]);for(let f=0;f<4;f++)HTODO.push([0,'joy',f])
  const l=G.team.find(c=>c.hp>0);if(l)for(let f=0;f<5;f++){creature(l.id,.5,false,f);creature(l.id,.5,true,f)}
  if(m.indoor){roomCanvas(m);return}
  if(!m.warmed){m.warmed=1;for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){const f=OBJ[m.o[y][x]];if(f)f(x,y,m)}for(const h_ of m.houses)house(h_);for(let v=0;v<4;v++)for(let f=0;f<4;f++)tallRow(v,f,m.pal);if(m.fount)for(let f=0;f<3;f++)fountain(f);if(m.big)for(const q of m.big)for(let f=0;f<q.n;f++)q.f(f*8);clouds()}
  const[a,b]=camera();for(let y=Math.floor(b/CH);y<=(b+VH)/CH;y++)for(let x=Math.floor(a/CH);x<=(a+VW)/CH;x++)if(x>=0&&y>=0&&x*CH<m.w*TS&&y*CH<m.h*TS)chunk(m,x,y)}
/* terrain voisin : fabriqué par tranches de 2,5 ms, sans jamais bloquer une image */
let GEN=null;
function prefetch(m,ox,oy){if(GEN&&(GEN.m!==m||m.chunks[GEN.k]))GEN=null;
  if(!GEN){let bd=1e9,b=null;for(let y=Math.max(0,Math.floor(oy/CH)-1);y<=(oy+VH)/CH+1&&y*CH<m.h*TS;y++)for(let x=Math.max(0,Math.floor(ox/CH)-1);x<=(ox+VW)/CH+1&&x*CH<m.w*TS;x++){if(m.chunks[x+','+y])continue;const d=Math.abs((x+.5)*CH-ox-VW/2)+Math.abs((y+.5)*CH-oy-VH/2);if(d<bd){bd=d;b=[x,y]}}if(!b)return;GEN={m,k:b+'',g:chunkGen(m,b[0],b[1])}}
  const t=performance.now();while(performance.now()-t<2.5)if(GEN.g.next().done){GEN=null;return}}

/* ===================== RENDU ===================== */
function pPos(){const p=G.p;return[p.x*TS+(p.moving?p.dx*p.prog:0),p.y*TS+(p.moving?p.dy*p.prog:0)]}
function camera(){const m=curMap(),[x,y]=pPos(),W=m.w*TS,H=m.h*TS;return[W<=VW?-((VW-W)>>1):clamp(Math.round(x+16-VW/2),0,W-VW),H<=VH?-((VH-H)>>1):clamp(Math.round(y+10-VH/2),0,H-VH)]}
const shadow=w=>spr('sh'+w,()=>{const h_=Math.max(3,w*.36|0),[c,g]=mkCanvas(w,h_);g.fillStyle='#1c0f3a';for(let y=0;y<h_;y++){const v=(y+.5-h_/2)/(h_/2),a=Math.sqrt(1-v*v)*w/2;g.fillRect(Math.round(w/2-a),y,Math.round(a*2),1)}return c});
const AMB=[[0,'#4450a4'],[5,'#5058aa'],[6.4,'#e6a49c'],[8,'#fff4e4'],[12,'#ffffff'],[17,'#fff2dc'],[18.8,'#f8a07c'],[20.3,'#8468b4'],[21.6,'#4450a4'],[24,'#4450a4']];
function ambient(){const h_=G.clock;for(let i=1;i<AMB.length;i++)if(h_<=AMB[i][0]){const a=AMB[i-1],b=AMB[i];return mix(a[1],b[1],(h_-a[0])/(b[0]-a[0]))}return'#ffffff'}
const night=()=>clamp(G.clock<12?(7-G.clock)/1.6:(G.clock-18.4)/1.8,0,1);
/* halo en paliers, pour rester dans le style pixel */
const halo=(r,col)=>spr('halo'+r+col,()=>{const[c,g]=mkCanvas(r*2,r*2),im=g.createImageData(r*2,r*2),[a,b,d]=rgb(col);for(let y=0;y<r*2;y++)for(let x=0;x<r*2;x++){const q=1-Math.hypot(x+.5-r,y+.5-r)/r;if(q<=0)continue;const l=Math.min(7,Math.floor(q*q*(3-2*q)*8+(((x+y)&1)?.35:-.1)))/7,i=(y*r*2+x)*4;im.data[i]=a;im.data[i+1]=b;im.data[i+2]=d;im.data[i+3]=Math.max(0,l*255)}g.putImageData(im,0,0);return c});
let LC=null,LG=null;const LIGHTS=[];
const light=(x,y,r,c,a=1)=>LIGHTS.push([x,y,r,c,a]);
function applyLights(base){if(!LC||LC.width!==VW||LC.height!==VH)[LC,LG]=mkCanvas(VW,VH);
  LG.globalCompositeOperation='source-over';LG.globalAlpha=1;LG.fillStyle=base;LG.fillRect(0,0,VW,VH);LG.globalCompositeOperation='lighter';
  for(const[x,y,r,c,a]of LIGHTS){LG.globalAlpha=clamp(a,0,1);LG.drawImage(halo(r,c),Math.round(x-r),Math.round(y-r))}LIGHTS.length=0;
  cx.globalCompositeOperation='multiply';cx.drawImage(LC,0,0);cx.globalCompositeOperation='source-over'}
const clouds=()=>spr('clouds',()=>{const S=256,[c,g]=mkCanvas(S,S),im=g.createImageData(S,S),n=(x,y,k,s)=>{const X=x/S*k,Y=y/S*k,a=Math.floor(X),b=Math.floor(Y),u=X-a,v=Y-b,U=u*u*(3-2*u),V=v*v*(3-2*v),H=(i,j)=>hash(i%k,j%k,s);return lerp(lerp(H(a,b),H(a+1,b),U),lerp(H(a,b+1),H(a+1,b+1),U),V)};
  for(let y=0;y<S;y++)for(let x=0;x<S;x++){const v=n(x,y,3,1)*.65+n(x,y,8,2)*.35;const i=(y*S+x)*4;im.data[i]=30;im.data[i+1]=20;im.data[i+2]=80;im.data[i+3]=v>.58?46:0}g.putImageData(im,0,0);return c});
/* particules d'ambiance et de contact, en coordonnées monde */
const PT=[],PF2=[];
const greyMask=()=>spr('gris',()=>{const[c,g]=mkCanvas(160,160),im=g.createImageData(160,160);for(let y=0;y<160;y++)for(let x=0;x<160;x++){const d=Math.hypot(x-80,y-80),i=(y*160+x)*4;im.data[i]=im.data[i+1]=im.data[i+2]=128;im.data[i+3]=d<42?0:d<52?90:d<64?170:255}g.putImageData(im,0,0);return c});
function puff(x,y,pal){for(let i=0;i<7;i++)PT.push({x:x+rnd(-10,10),y,vx:(Math.random()-.5)*1.4,vy:-.8-Math.random()*1.2,g:.07,l:34,c:pick(PAL_G[pal]||PAL_G.village),s:2})}
const DUST=Array.from({length:34},(_,i)=>i);
function drawAmbience(m,ox,oy){const t=G.t,k=m.amb,N=night();
  for(const i of DUST){const a=hash(i,1),b=hash(i,2),c=hash(i,3),W=VW+60,H=VH+60;const w=(vx,vy,sx=0,sy=0)=>{const X=(((a*W*3+t*vx+Math.sin(t/50+i)*sx-ox)%W)+W)%W-30,Y=(((b*H*3+t*vy+Math.cos(t/43+i*2)*sy-oy)%H)+H)%H-30;return[X|0,Y|0]};
    if(k==='petals'&&i<20&&N<.8){const[x,y]=w(-.35-c*.3,.35+c*.35,12);const f=(t>>3)+i&3;cx.fillStyle=c>.5?'#ffc4da':'#ff9cc0';cx.fillRect(x,y,f&1?3:2,f&1?2:3);cx.fillStyle='#fff0f6';cx.fillRect(x,y,1,1)}
    else if((k==='fireflies'||k==='petals'&&N>=.8)&&i<26){const[x,y]=w((c-.5)*.3,(a-.5)*.2,20,14),g=.5+.5*Math.sin(t/(18+c*14)+i*2);if(k==='fireflies'&&N<.35){cx.fillStyle=`rgba(240,255,190,${.25+.35*g})`;cx.fillRect(x,y,1+(c>.7),1+(c>.7))}else{light(x,y,14,'#c8d880',g*.55);PF.push([x,y,g])}}
    else if(k==='wind'&&i<16){const[x,y]=w(2.4+c*2,.25,0,8);cx.fillStyle=`rgba(255,248,226,${.2+c*.3})`;cx.fillRect(x,y,10+c*16|0,1);if(i<5){cx.fillStyle='#b8a850';cx.fillRect(x+4,y+6,2,2)}}
    else if(k==='gulls'&&i<3){const X=((a*W+t*(.6+c*.4))%(W+80))-40,Y=b*VH*.7,f=Math.sin(t/9+i)*3|0;cx.fillStyle='rgba(28,15,58,.25)';cx.fillRect(X+8,Y+40,9,2);cx.fillStyle='#fff';cx.fillRect(X-1,Y,3,2);cx.fillRect(X-6,Y-f,5,2);cx.fillRect(X+2,Y-f,5,2);cx.fillStyle='#5a5a7a';cx.fillRect(X-8,Y-f-(f>0?1:-1),3,1);cx.fillRect(X+6,Y-f-(f>0?1:-1),3,1)}
    else if(k==='sugar'&&i<20){const[x,y]=w((c-.5)*.4,.3+c*.35,10);cx.fillStyle=['#ff9ac8','#fff','#8ae0e8','#ffe88a'][i&3];cx.fillRect(x,y,2,c>.6?2:1)}
    else if(k==='wisps'&&i<16){const[x,y]=w((c-.5)*.4,-.12-c*.12,26),g=.5+.5*Math.sin(t/26+i*2);light(x,y,20,'#9affd8',g*.6);PF2.push([x|0,y|0,g*.9])}
    else if(k==='neon'&&i<26){const[x,y]=w(-.8,5+c*2,0,0);cx.fillStyle=c>.5?'rgba(150,200,255,.45)':'rgba(255,150,220,.4)';cx.fillRect(x,y,1,6+c*6|0)}
    else if(k==='glitter'&&i<24){const[x,y]=w((c-.5)*.3,-.25-c*.3,12),g=.5+.5*Math.sin(t/14+i*2.3);if(g>.35){cx.fillStyle=['#fff','#fff0a0','#ffc0dc','#b8e4ff'][i&3];const s=g>.8?2:1;cx.fillRect(x-s,y,s*2+1,1);cx.fillRect(x,y-s,1,s*2+1)}}
    else if(k==='leaves'&&i<20){const[x,y]=w(-.5-c*.4,.45+c*.4,18),f=(t>>3)+i&3;cx.fillStyle=['#f0a03a','#e0602e','#ffd05a'][i%3];cx.fillRect(x,y,f&1?4:2,f&1?2:4);cx.fillStyle='#fff0b0';cx.fillRect(x+1,y,1,1)}
    else if(k==='confetti'&&i<18){const[x,y]=w((c-.5)*.6,.5+c*.5,10),f=(t>>2)+i&3;cx.fillStyle=['#ff7a9a','#ffd04a','#6ad8f0','#a0f0a0','#fff'][i%5];cx.fillRect(x,y,f&1?3:1,f&1?1:3)}
    else if(k==='bubbles'&&i<26){const[x,y]=w((c-.5)*.2,-.5-c*.5,6),q=c>.8?3:c>.45?2:1;cx.fillStyle='rgba(200,250,255,.75)';if(q===1)cx.fillRect(x,y,1,1);else{cx.fillRect(x+1,y,q,1);cx.fillRect(x+1,y+q+1,q,1);cx.fillRect(x,y+1,1,q);cx.fillRect(x+q+1,y+1,1,q);cx.fillStyle='#fff';cx.fillRect(x+1,y+1,1,1)}}
    else if(k==='sand'&&i<22){const[x,y]=w(1.6+c*2.2,.12,0,6);cx.fillStyle=`rgba(255,226,160,${.25+c*.35})`;cx.fillRect(x,y,5+c*12|0,1)}
    else if(k==='snow'){const[x,y]=w(-.35+c*.5,.6+c*.9,14);cx.fillStyle=c>.6?'#ffffff':'#d8ecff';const s=c>.75?3:c>.4?2:1;cx.fillRect(x,y,s,s)}
    else if(k==='sparks'&&i<18){const[x,y]=w((c-.5)*.5,-.4-c*.5,9),g=.5+.5*Math.sin(t/12+i*2);cx.fillStyle=c>.5?'#ffc04a':'#ff8a3a';cx.fillRect(x,y,2,2);light(x,y,10,'#ffb050',g*.4*Math.max(.2,N))}
    else if(k==='spores'&&i<24){const[x,y]=w((c-.5)*.2,-.18-c*.15,10);const g=.5+.5*Math.sin(t/30+i);light(x,y,12,'#7fe8ff',g*.5);PF.push([x,y,g*.8])}}}
const PF=[];
const WX={rain:0,tgt:0,next:2600};
function updateSky(){G.clock=(G.clock+24/36000)%24;if(--WX.next<=0){WX.tgt=WX.tgt?0:Math.random()<.4?1:0;WX.next=WX.tgt?rnd(1500,3000):rnd(3000,7000)}WX.rain+=(WX.tgt-WX.rain)*.012}
function drawRain(a,floor=.3){const t=G.t;cx.fillStyle=`rgba(214,230,255,${.6*a})`;for(let i=0;i<120*a;i++){const s=5+hash(i,3)*4,x=(hash(i,1)*(VW+60)-t*1.6%(VW+60)+(VW+60))%(VW+60)-20,y=(hash(i,2)*VH+t*s)%VH;cx.fillRect(x|0,y|0,1,5);cx.fillRect((x|0)-1,(y|0)+5,1,3)}
  for(let i=0;i<30*a;i++){const p=(t+hash(i,9)*60)%40;if(p<9){const k=(t+hash(i,9)*60)/40|0,x=hash(i,k,7)*VW|0,y=VH*floor+hash(i,k,8)*VH*(1-floor)|0,r=1+p*.5|0;cx.fillStyle=`rgba(226,240,255,${.55*(1-p/9)})`;cx.fillRect(x-r,y,1,1);cx.fillRect(x+r,y,1,1);cx.fillRect(x-r+1,y-1,r*2-1,1);cx.fillRect(x-r+1,y+1,r*2-1,1)}}}
const OBJ={T:(x,y)=>tree(hash(x,y,5)*3|0),P:(x,y)=>tree(3+(hash(x,y,5)*2|0)),C:()=>tree(5),Y:()=>tree(6),X:()=>tree(7),B:(x,y)=>bush(hash(x,y,4)*3|0),O:(x,y,m)=>boulder(hash(x,y,4)*2|0,!!m.dark),K:(x,y)=>crystal(hash(x,y,4)*3|0),f:(x,y)=>flowers(hash(x,y,4)*5|0),u:mushrooms,U:stump,N:(x,y)=>snowTree(hash(x,y,5)*2|0),A:(x,y)=>cactus(hash(x,y,5)*2|0),Q:column,J:(x,y)=>speaker(hash(x,y,5)*2|0),'$':(x,y)=>lollipop(hash(x,y,5)*3|0),'*':candyCane,'+':(x,y)=>cupcake(hash(x,y,5)*2|0),'(':(x,y)=>grave(hash(x,y,5)*3|0),')':ghostLamp,'8':(x,y)=>jungleTree(hash(x,y,5)*3|0),'9':(x,y,m)=>m.obj(x,y+1)==='9'?roof(hash(x,y,5)*4|0,(x&&m.obj(x-1,y)!=='9'?1:0)|(x<m.w-1&&m.obj(x+1,y)!=='9'?2:0)|(y&&m.obj(x,y-1)!=='9'?4:0)):building(hash(x,y,5)*4|0),'0':(x,y)=>neonSign(hash(x,y,5)*3|0),'%':(x,y)=>totem(hash(x,y,5)*2|0),'&':(x,y)=>prism(hash(x,y,5)*3|0),'1':(x,y)=>tree(8+(hash(x,y,5)*3|0)),'2':()=>tree(11),'3':(x,y)=>tent(hash(x,y,5)*3|0),'4':(x,y)=>moonrock(hash(x,y,5)*3|0),'5':(x,y)=>lampion(hash(x,y,5)*4|0),'6':(x,y)=>pumpkin(hash(x,y,5)*2|0),'7':scarecrow,W:(x,y)=>willow(hash(x,y,5)*2|0),I:(x,y)=>basalt(hash(x,y,5)*2|0),E:(x,y)=>coral(hash(x,y,5)*3|0),M:(x,y)=>bookshelf(hash(x,y,5)*3|0),G:(x,y)=>gear(hash(x,y,5)*2|0),L:lampPost,S:signPost,F:(x,y,m)=>fence(m.obj(x-1,y)==='F',m.obj(x+1,y)==='F')};
const SHW={'$':30,'*':20,'+':26,'(':26,')':14,'8':46,'0':14,'%':30,'&':28,'1':40,'2':40,'3':52,'4':28,'5':14,'6':26,'7':22,W:44,I:36,E:26,M:34,A:26,Q:26,J:32,N:38,G:34,T:40,P:38,C:40,Y:26,X:22,B:30,O:32,K:24,U:26,L:14,S:18};
function drawEmote(k,x,y){const s=spr('emo'+k,()=>{const[c,g]=mkCanvas(20,20);R(g,'#2b2147',3,0,14,16);R(g,'#2b2147',1,2,18,12);R(g,'#fff',3,2,14,12);R(g,'#fff',2,3,16,10);R(g,'#2b2147',7,15,6,2);R(g,'#fff',8,14,4,2);R(g,'#2b2147',9,17,2,1);
  if(k==='!'){R(g,'#e8453a',9,4,3,5);R(g,'#e8453a',9,11,3,2)}if(k==='♥'){const h2='#ff5f7a';R(g,h2,6,5,3,3);R(g,h2,11,5,3,3);R(g,h2,5,6,10,3);R(g,h2,7,9,6,1);R(g,h2,8,10,4,1);R(g,h2,9,11,2,1);R(g,'#ffc4cf',6,6,1,1)}if(k==='♪'){R(g,'#5a4ab0',9,4,2,7);R(g,'#5a4ab0',10,4,4,2);R(g,'#5a4ab0',6,9,5,4)}return c});cx.drawImage(s,x-10|0,y-20+(Math.sin(G.t/8)*1.4|0))}
function renderWorld(){const m=curMap(),p=G.p,t=G.t,[ox,oy]=camera(),[px,py]=pPos(),E=[],ev=(y,f)=>E.push([y,f]),N=night();
  if(m.indoor){cx.fillStyle='#3a2646';cx.fillRect(0,0,VW,VH);cx.drawImage(roomCanvas(m),-ox,-oy);
    for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){const o=m.o[y][x];if(!FURN[o])continue;const an='fm'.includes(o),c=furn(o,(x*7+y)%9,m.obj(x-1,y)===o,m.obj(x+1,y)===o,an?(t>>3)%4:0),w=(FW[o]||1)*TS,X=x*TS+((w-c.width)>>1)-ox,Y=y*TS+31-c.height-oy;
      ev(y*TS+(o==='h'?14:27),()=>{cx.globalAlpha=.25;cx.drawImage(shadow(w),x*TS-ox+2,y*TS+24-oy);cx.globalAlpha=1;cx.drawImage(c,X,Y)});
      if(o==='f')light(x*TS+32-ox,y*TS+14-oy,64+(hash(t>>3,1)*3|0)*2,'#ffb060',.9);if(o==='m')light(x*TS+32-ox,y*TS-8-oy,40,'#8fffe0',.5)}}
  else{cx.fillStyle='#1c1430';cx.fillRect(0,0,VW,VH);
    for(let y=Math.max(0,Math.floor(oy/CH));y*CH<Math.min(oy+VH,m.h*TS);y++)for(let x=Math.max(0,Math.floor(ox/CH));x*CH<Math.min(ox+VW,m.w*TS);x++)cx.drawImage(chunk(m,x,y),x*CH-ox,y*CH-oy);
    prefetch(m,ox,oy);
    const x0=Math.floor(ox/TS)-1,x1=Math.floor((ox+VW)/TS)+1,y0=Math.floor(oy/TS)-1,y1=Math.floor((oy+VH)/TS)+3;
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){if(!m.in(x,y))continue;const g_=m.g[y][x],o=m.o[y][x],X=x*TS-ox,Y=y*TS-oy;
      if(g_==='l'){const s=Math.sin(t/26+hash(x,y,1)*40);if(s>.5){const q=(s-.5)*8|0;cx.fillStyle='#fff0a0';cx.fillRect(X+6+hash(x,y,3)*18|0,Y+8+hash(x,y,5)*16|0,2+q,2);cx.fillStyle='#ffd060';cx.fillRect(X+7+hash(x,y,3)*18|0,Y+7+hash(x,y,5)*16|0,q,1)}if((x+y)%3===0)light(X+16,Y+16,40,'#ff8a3a',.35)}
      if(g_==='~'){for(let i=0;i<2;i++){const s=Math.sin(t/38+hash(x,y,i)*40);if(s>.35){const w=3+(s*7|0);cx.fillStyle=m.dark?'#6fc0e0':'#c4ecff';cx.fillRect(X+4+hash(x,y,i+3)*16|0,Y+7+hash(x,y,i+5)*20|0,w,1);cx.fillRect(X+6+hash(x,y,i+3)*16|0,Y+6+hash(x,y,i+5)*20|0,w>>1,1)}}
        if(N>.4&&hash(x,y,9)>.8){cx.fillStyle='#fff';cx.fillRect(X+hash(x,y,1)*28|0,Y+10+hash(x,y,2)*18|0,1,1)}}
      if(g_===','&&!o){for(const[k,b]of[[0,18],[1,34]]){const f=((t/13+x*.8+y*.5+k)|0)%4;ev(y*TS+b-(k?0:3),()=>cx.drawImage(tallRow(hash(x,y,k)*4|0,f,m.pal),X-2,Y+b-22))}}
      const f=OBJ[o];if(f){const c=f(x,y,m),flat=o==='f'||o==='u';const dr=()=>{if(SHW[o]){cx.globalAlpha=.28;const s=shadow(SHW[o]);cx.drawImage(s,X+18-(SHW[o]>>1),Y+29-(s.height>>1));cx.globalAlpha=1}cx.drawImage(c,X+16-(c.width>>1),Y+31-c.height)};if(flat)dr();else ev(y*TS+28,dr)}
      if(o===')')light(X+22,Y-14,72,'#a8ffd8',.85);
      if(o==='0')light(X+16,Y-12,70,['#8af8f0','#ff9ad8','#ffe08a'][hash(x,y,5)*3|0],.85);if(o==='9'&&m.obj(x,y+1)!=='9')light(X+16,Y-14,54,'#c8b8ff',.4);
      if(o==='5'){light(X+16,Y-16,66,['#ff9a7a','#ffdc7a','#8af0e0','#ffa8d8'][hash(x,y,5)*4|0],.85)}if(o==='3')light(X+16,Y+18,46,'#ffc890',.7);
      if(o==='L'&&N>0)light(X+16,Y-10,74,'#ffc49a',N*.95);if(o==='K'&&(N>0||m.dark))light(X+16,Y+12,44,['#6fe6f0','#b888ff','#ff8fc0'][hash(x,y,4)*3|0],(.6+.2*Math.sin(t/30+x))*(m.dark?1:N));if(o==='u'&&m.dark)light(X+16,Y+18,30,'#ff9ab8',.5)}
    for(const h_ of m.houses){const c=house(h_),X=h_.x*TS-8-ox,Y=(h_.y+1)*TS+4-c.height-oy;if(X>VW||X+c.width<0||Y>VH||Y+c.height<0)continue;ev(h_.y*TS+20,()=>{cx.fillStyle='rgba(28,15,58,.26)';cx.fillRect(X+14,Y+c.height-6,c.width-14,9);cx.fillRect(X+c.width-14,Y+44,10,c.height-46);cx.drawImage(c,X,Y)});
      if(h_.chim)for(let i=0;i<4;i++){const q=((t+i*30)%120)/120;ev(1e6,()=>{cx.fillStyle=`rgba(250,244,255,${.5*(1-q)})`;const s=4+q*8|0;cx.fillRect(X+8+h_.chim*TS+7+Math.sin(q*5+i)*5+q*8|0,Y-4-q*34|0,s,s*.8|0)})}
      if(N>0)for(const k of h_.win){light(X+8+k*TS+16,Y+c.height-50,38,'#ffcf7a',N);LW.push([X+8+k*TS+6,Y+c.height-61,20,21])}if(N>0)light(X+8+h_.door*TS+16,Y+c.height-26,30,'#ffb860',N*.6)}
    if(m.big)for(const q of m.big){const X=q.x*TS+16-(q.w>>1)-ox,Y=(q.y+1)*TS-q.h-oy;if(X>VW||X+q.w<0||Y>VH||Y+q.h<0)continue;ev(q.y*TS+20,()=>cx.drawImage(q.f(t),X,Y));if(q.l)light(X+84,Y+46,120,'#d0b0ff',.7);if(q.r){light(X+88,Y+84,110,'#ffd8a0',.75);for(let i=0;i<24;i++){const a=i/24*6.283;PF2.push([X+88+Math.cos(a)*65|0,Y+84+Math.sin(a)*65|0,((i+(t>>3))%3)?.35:1])}}}
    if(m.fount){const X=m.fount[0]*TS-2-ox,Y=m.fount[1]*TS+34-88-oy;ev(m.fount[1]*TS+18,()=>cx.drawImage(fountain((t/7|0)%3),X,Y))}
    if(m.cave){const X=m.cave[0]*TS-ox,Y=(m.cave[1]-1)*TS-oy;const q=cx.createLinearGradient(0,Y,0,Y+58);q.addColorStop(0,'rgba(10,4,30,.96)');q.addColorStop(1,'rgba(10,4,30,0)');cx.fillStyle=q;cx.fillRect(X,Y,64,58)}}
  for(const i of m.items)if(!G.flags['i_'+i.id]){const X=i.x*TS-ox,Y=i.y*TS-oy;ev(i.y*TS+20,()=>{cx.globalAlpha=.3;cx.drawImage(shadow(16),X+9,Y+23);cx.globalAlpha=1;cx.drawImage(orb(i.k==='page'?'page':'g'),X+6,Y+5-(Math.abs(Math.sin(t/16+i.x))*4|0));if((t+i.x*9)%70<14){cx.fillStyle='#fff';const q=(t+i.x*9)%70;cx.fillRect(X+22,Y+4-(q>>2),1,7);cx.fillRect(X+19,Y+7-(q>>2),7,1)}});light(X+16,Y+14,22,'#ffe08a',.6)}
  for(const n of npcsOf(m)){const X=n.x*TS+(n.mv?n.mv[0]*n.pr:0),Y=n.y*TS+(n.mv?n.mv[1]*n.pr:0);ev(Y+24,()=>{const sx=X-ox,sy=Y-oy;cx.globalAlpha=.3;cx.drawImage(shadow(n.crea!=null?50:20),sx+16-(n.crea!=null?25:10),sy+(n.crea!=null?22:25));cx.globalAlpha=1;
      if(n.crea!=null){const c=creature(n.crea,1,false,(t>>4)%4);cx.drawImage(c,sx+16-38,sy+30-c.height)}else {const c=person(n.char,n.dir,n.mv?[1,2,3,2][(n.pr>>3)%4]:0,((t+n.x*31)>>5)&1);cx.drawImage(c,sx+16-(c.width>>1),sy+31-c.height)}
      if(n.emo>0){n.emo--;drawEmote('!',sx+16,sy-(n.crea!=null?44:12))}else if(questMark(n))drawEmote('!',sx+16,sy-(n.crea!=null?44:12))})}
  /* compagnon */
  const lead=G.team.find(c=>c.hp>0),f=G.fol;
  if(lead&&f.on){const q=p.moving?p.prog/TS:1,X=lerp(f.ox,f.x,q)*TS,Y=lerp(f.oy,f.y,q)*TS;if(Math.abs(X-px)+Math.abs(Y-py)>6)ev(Y+23,()=>{const mv=p.moving,c=creature(lead.id,.5,f.dir===3,mv?(t>>2)%4:(t%200<6?4:(t>>4)%4)),hop=mv?Math.abs(Math.sin(q*Math.PI*2))*4|0:0;cx.globalAlpha=.3;cx.drawImage(shadow(22),X-ox+5,Y-oy+23);cx.globalAlpha=1;cx.drawImage(c,X-ox-3|0,Y-oy-6-hop|0);if(f.emo>0){f.emo--;drawEmote(f.ek||'♥',X-ox+16,Y-oy-2)}})}
  ev(py+24.5,()=>{const rn=IN.run||G.runLock,X=px-ox-6|0,Y=py-oy-21|0;cx.globalAlpha=.3;cx.drawImage(shadow(22),px-ox+5,py-oy+25);cx.globalAlpha=1;let c;
    /* joie en recevant un cadeau, tête qui bat la mesure quand on attend, sinon marche ou course */
    if(p.moving)G.joy=0;if(G.joy>0){G.joy--;c=hero('player',0,'joy',(G.joy>>2)&3)}else if(p.moving)c=hero('player',p.dir,rn?'run':'walk',(p.st/(rn?8:6)|0)&7);else if(p.idle>360&&G.mode==='explore'){c=hero('player',p.dir,'groove',(t>>4)&3,t%190<7?1:0);const q=t%96;if(q<60){cx.globalAlpha=1-q/60;drawEmote('♪',px-ox+(((t/96|0)&1)?30:4)+Math.sin(q/9)*3|0,py-oy-12-(q>>2));cx.globalAlpha=1}}else c=hero('player',p.dir,'idle',(t>>4)&3,t%210<7?1:0);
    cx.drawImage(c,X,Y)});
  E.sort((a,b)=>a[0]-b[0]);for(const e of E)e[1]();
  for(let i=PT.length-1;i>=0;i--){const q=PT[i];q.x+=q.vx;q.y+=q.vy;q.vy+=q.g;if(--q.l<=0){PT.splice(i,1);continue}cx.fillStyle=q.c;cx.fillRect(q.x-ox|0,q.y-oy|0,q.s,q.s)}
  /* lumière */
  if(m.indoor){const d=1-N;if(d>0)for(const X of m.wins){const x=X-ox,y=10-oy;for(const[a,w,o]of[[.2,20,0],[.13,8,3],[.1,5,12]]){const q=cx.createLinearGradient(0,y+30,0,y+150);q.addColorStop(0,`rgba(255,238,170,${a*d})`);q.addColorStop(1,'rgba(255,238,170,0)');cx.fillStyle=q;cx.beginPath();cx.moveTo(x-10+o,y+4);cx.lineTo(x-10+o+w,y+4);cx.lineTo(x+40+o+w*1.4,y+150);cx.lineTo(x+40+o,y+150);cx.fill()}
        for(let i=0;i<9;i++){const q=(hash(i,X)*110+t*.12)%110;cx.fillStyle=`rgba(255,250,214,${.35+.4*Math.sin(t/20+i)})`;cx.fillRect(x-6+q*.45+hash(i,X,2)*22|0,y+34+q|0,1,1)}}
    if(N>0){light(VW/2,VH/2-20,190,'#ffdca0',.75);applyLights(mix('#ffffff','#7a70b8',N))}else LIGHTS.length=0}
  else{const rn=m.dark||m.amb==='snow'||m.amb==='sand'||m.pal==='ciel'||m.pal==='volcan'||m.pal==='archives'||m.pal==='foire'||m.pal==='lune'||m.pal==='cite'||m.pal==='arc'||m.pal==='sucre'||m.pal==='manoir'||m.grey?0:WX.rain;PF.length=0;
    if(!m.dark&&m.pal!=='engrenages'&&m.pal!=='volcan'&&m.pal!=='archives'&&m.pal!=='foire'&&m.pal!=='lune'&&m.pal!=='cite'&&m.pal!=='arc'&&m.pal!=='manoir'&&!m.grey&&N<.6&&rn<.5){cx.globalAlpha=1-N;const c=clouds(),ax=((-ox-t*.18)%256+256)%256-256|0,ay=((-oy-t*.07)%256+256)%256-256|0;for(let y=ay;y<VH;y+=256)for(let x=ax;x<VW;x+=256)cx.drawImage(c,x,y);cx.globalAlpha=1}
    drawAmbience(m,ox,oy);
    let a=m.dark?'#2c2860':ambient();if(m.canopy)a=hex(rgb(a).map((v,i)=>v*[.84,.95,.88][i]));if(rn>.02)a=mix(a,hex(rgb(a).map((v,i)=>v*[.66,.72,.86][i])),rn);
    if(m.pal==='echo')a='#8a84d8';if(m.pal==='manoir')a='#9a94d4';if(m.grey)a='#dfe0ee';if(m.pal==='cite')a='#a8a4e4';if(m.pal==='foire')a='#a89cdc';if(m.pal==='lune')a='#dcdcf8';if(m.pal==='archives')a='#a4dcf0';if(m.pal==='volcan')a=mix(a,'#ffd0b0',.6);if(m.dark){light(px-ox+16,py-oy+10,110+(t>>4&1)*2,'#ffdfa0',1)}else if(N>0)light(px-ox+16,py-oy+10,56,'#c8b8ff',N*.4);
    if(a!=='#ffffff'||LIGHTS.length)applyLights(a);
    if(N>0){cx.globalAlpha=N*.85;for(const[x,y,w,h_]of LW){cx.fillStyle='#ffd982';cx.fillRect(x,y,w,h_);cx.fillStyle='#fff2b8';cx.fillRect(x+1,y+1,w-2,8);cx.fillStyle='#8a5c3c';cx.fillRect(x+9,y,2,h_);cx.fillRect(x,y+9,w,2)}cx.globalAlpha=1}
    LW.length=0;for(const q of PF2)PF.push(q);PF2.length=0;
    for(const[x,y,g]of PF){cx.fillStyle=m.dark?'#c8faff':'#f0ffa0';cx.globalAlpha=g;cx.fillRect(x-1,y,3,1);cx.fillRect(x,y-1,1,3);cx.globalAlpha=1}
    if(m.canopy&&N<.5)for(let i=0;i<4;i++){const x=((i*131-ox*.6)%(VW+160)+VW+160)%(VW+160)-90,q=cx.createLinearGradient(0,0,0,VH);q.addColorStop(0,`rgba(255,250,190,${.17*(1-N)*(1-rn)*(.8+.2*Math.sin(t/60+i))})`);q.addColorStop(1,'rgba(255,250,190,0)');cx.fillStyle=q;cx.beginPath();cx.moveTo(x,0);cx.lineTo(x+22+i*6,0);cx.lineTo(x+90+i*6,VH);cx.lineTo(x+50,VH);cx.fill()}
    if(rn>.05)drawRain(rn);
    /* village rêvé : tout est gris, sauf autour du joueur */
    if(m.grey&&!G.flags.fin7&&G.color!==1){const X=px-ox+16|0,Y=py-oy+8|0,k=(G.color||0)*(VW+VH);cx.globalCompositeOperation='saturation';cx.fillStyle='#808080';if(k)  {cx.beginPath();cx.rect(0,0,VW,VH);cx.arc(X,Y,60+k,0,6.2832,true);cx.fill()}else{/* un seul passage : quatre bandes et un masque rond adouci */const q=80,x0=X-q,y0=Y-q;cx.fillRect(0,0,VW,Math.max(0,y0));cx.fillRect(0,y0+q*2,VW,Math.max(0,VH-y0-q*2));cx.fillRect(0,y0,Math.max(0,x0),q*2);cx.fillRect(x0+q*2,y0,Math.max(0,VW-x0-q*2),q*2);cx.drawImage(greyMask(),x0,y0)}cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}}}
function hudWorld(){
  if(G.banner){const b=G.banner;const q=b.t<16?easeOut(b.t/16):b.t>140?1-(b.t-140)/16:1;if(b.t>156)G.banner=null;else{const w=tw(b.text,14,1)+34;frame9(8,6-(1-q)*34,w,26,{fill:'#4a3a78',lit:'#6a58a0',low:'#3a2c62',trim:'#ffc857'});txt(b.text,8+w/2,13-(1-q)*34,{size:14,b:1,align:'center',color:'#ffe9b8'})}}}
const LW=[];
