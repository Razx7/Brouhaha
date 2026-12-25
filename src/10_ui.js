/* ===================== ÉCRAN DU BAS ===================== */
const UI={root:$('#bscale'),items:[],fi:0,focus:false,back:null,
 activate(){const e=this.items[this.fi];if(e)e.click()},goBack(){if(this.back){SFX.back();this.back()}},
 paint(){this.items.forEach((e,i)=>{const on=this.focus&&i===this.fi;e.classList.toggle('focus',on);if(on)e.scrollIntoView({block:'nearest',inline:'nearest'})})}};
function setBottom(node,o={}){UI.root.replaceChildren(node);UI.items=[...UI.root.querySelectorAll(o.sel||'.btn:not([disabled])')];UI.fi=clamp(o.start||0,0,Math.max(0,UI.items.length-1));UI.focus=o.focus!==false;UI.back=o.back||null;UI.paint()}
function uiNav(d){if(!UI.items.length)return;{const z=$('.scroll',UI.root),y=DIRV[d][1];/* liste de lecture : la croix fait défiler */if(z&&y&&!z.querySelector('.btn')){z.scrollTop+=y*56;return}}const c=UI.items[UI.fi].getBoundingClientRect(),x0=c.left+c.width/2,y0=c.top+c.height/2,v=DIRV[d];let best=-1,bs=1e9;
  UI.items.forEach((e,i)=>{if(i===UI.fi)return;const r=e.getBoundingClientRect(),dx=r.left+r.width/2-x0,dy=r.top+r.height/2-y0,al=dx*v[0]+dy*v[1],pe=Math.abs(dx*v[1])+Math.abs(dy*v[0]);if(al<=2)return;const s=al+pe*2.2;if(s<bs){bs=s;best=i}});if(best>=0){UI.fi=best;UI.paint();SFX.move()}else{const z=$('.scroll',UI.root);if(z)z.scrollTop+=v[1]*56}}
const click=f=>({click:e=>{auInit();SFX.ok();f(e)}});
/* icônes dessinées par l'atelier */
const ICO={
 carte:s=>{s.poly([[2,6],[9,3],[9,19],[2,21]],'#f6e2b0');s.poly([[9,3],[15,6],[15,22],[9,19]],'#d9b878');s.poly([[15,6],[22,3],[22,19],[15,22]],'#f6e2b0');s.dot(5,12,1.6,3,'#5dba57');s.dot(18.4,12,1.8,1.8,'#e8453a');s.dot(18.4,15,.7,1.6,'#e8453a')},
 equipe:s=>{s.el(12,16,6,5,'#ff8f6a');for(const[x,y]of[[5,10],[9.4,5.6],[14.6,5.6],[19,10]])s.el(x,y,2.5,3,'#ff8f6a')},
 sac:s=>{s.arc(12,6,3.4,3.6,0,6.28,'#6a3f2a',.9,{free:1});s.poly([[4,8],[20,8],[22,20],[19,22],[5,22],[2,20]],'#c9763f');s.poly([[4,8],[20,8],[19,14],[12,16],[5,14]],'#e2975a');s.el(12,15,2,2,'#ffd34d')},
 quetes:s=>{s.poly([[5,4],[19,4],[19,20],[5,20]],'#fff0cc');s.cap(4,4,2,20,4,2,'#e2b070');s.cap(4,20,2,20,20,2,'#e2b070');for(const y of[8,11.5,15])for(let x=0;x<9;x++)s.dot(7.6+x,y,.5,.5,'#a8764a')},
 dex:s=>{s.poly([[2,5],[11,7],[11,22],[2,19]],'#e8584e');s.poly([[22,5],[13,7],[13,22],[22,19]],'#e8584e');s.poly([[4,4],[11.6,6],[11.6,19.6],[4,17]],'#fff8ea',{flat:4});s.poly([[20,4],[12.4,6],[12.4,19.6],[20,17]],'#fff8ea',{flat:4});s.dot(8,11,2,2,'#5dba57');s.dot(16,11,2,.6,'#8a6a9a');s.dot(16,13.6,2,.6,'#8a6a9a')},
 reglages:s=>{for(let i=0;i<8;i++){const a=i*.785;s.el(12+Math.cos(a)*8,12+Math.sin(a)*8,2.6,2.6,'#a8b0c8')}s.el(12,12,8,8,'#a8b0c8');s.el(12,12,3.4,3.4,'#4a4470',{flat:1})},
 combat:s=>{s.poly([[19,2],[22,5],[10,17],[7,14]],'#e8eef8');s.cap(5,12,1.4,12,19,1.4,'#ffc93d');s.cap(8,16,1.5,4,20,1.8,'#8a5c3c')},
 fuite:s=>{s.el(10,10,8,5.4,'#e8f4ff');s.el(15,14,6.6,4.6,'#e8f4ff');s.el(6,15,4,3,'#e8f4ff');for(const y of[19,21.6])s.cap(11,y,.7,20,y,.7,'#bcd4ec')},
 vacarme:s=>{s.poly([[2,9],[7,9],[13,4],[13,20],[7,15],[2,15]],'#ff8f4a');s.arc(13,12,4,5,-1,1,'#fff0a0',.9,{free:1});s.arc(13,12,7,8,-1,1,'#ffd34d',.9,{free:1});s.arc(13,12,10,11,-.9,.9,'#ff8f4a',.9,{free:1})},
 save:s=>{s.poly([[3,3],[18,3],[21,6],[21,21],[3,21]],'#4a86d8');s.poly([[7,3],[16,3],[16,9],[7,9]],'#e8eef8',{flat:4});s.dot(13.6,6,1,2,'#4a86d8');s.poly([[6,12],[18,12],[18,21],[6,21]],'#fff8ea',{flat:4})},
 son:s=>{s.poly([[3,9],[8,9],[13,4],[13,20],[8,15],[3,15]],'#6fd0c0');s.arc(13,12,4,5,-1,1,'#fff',.8,{free:1});s.arc(13,12,7,8,-1,1,'#fff',.8,{free:1})},
 muet:s=>{s.poly([[3,9],[8,9],[13,4],[13,20],[8,15],[3,15]],'#a8a0b8');s.cap(16,9,.9,21,15,.9,'#ff6a5a');s.cap(21,9,.9,16,15,.9,'#ff6a5a')},
 course:s=>{s.poly([[3,8],[9,8],[13,13],[21,15],[21,19],[3,19]],'#ff6f5a');s.poly([[2,18],[22,18],[22,21],[2,21]],'#fff');s.dot(11,14,2,.6,'#fff')},
 marche:s=>{s.poly([[6,4],[12,4],[12,13],[20,15],[20,19],[6,19]],'#a8703f');s.poly([[5,18],[21,18],[21,21],[5,21]],'#5a3a2a')},
 aide:s=>{s.el(12,12,10,10,'#6fa8f0');s.arc(12,9,3.4,3.4,-2.9,1,'#fff',1,{free:1});s.dot(12.4,13.4,1,1.6,'#fff');s.dot(12.4,17.4,1.2,1.2,'#fff')},
 rythme:s=>{s.arc(12,12,9,9,0,6.28,'#ff8f4a',1,{free:1});s.arc(12,12,5,5,0,6.28,'#fff',1,{free:1});s.el(12,12,2.4,2.4,'#ffd34d')},
 vitesse:s=>{s.poly([[2,4],[12,12],[2,20]],'#8fe070');s.poly([[12,4],[22,12],[12,20]],'#8fe070')},
 baume:s=>{s.cap(12,13,7.4,12,16,7.4,'#7fe0a0');s.poly([[5,3],[19,3],[19,8],[5,8]],'#e2b070');s.dot(12,14.6,1.4,4,'#fff');s.dot(12,14.6,4,1.4,'#fff')},
 elixir:s=>{s.poly([[9,3],[15,3],[15,9],[20,15],[20,21],[4,21],[4,15],[9,9]],'#ffb84a');s.poly([[8.6,1],[15.4,1],[15.4,4],[8.6,4]],'#a8703f');s.dot(8,16,1.2,2.4,'#fff')},
 tisane:s=>{s.arc(18,13,3.6,3.6,-1.4,1.4,'#e8e0f0',1.2,{free:1});s.poly([[4,9],[18,9],[16,19],[6,19]],'#e8e0f0');s.el(11,9,7,2.2,'#8fc070');s.dot(9,4.6,.7,2,'#fff',{free:1});s.dot(13,3.6,.7,2,'#fff',{free:1})},
 coque:s=>{s.poly([[3,2],[21,2],[22,11],[2,11]],'#8f78e8');s.poly([[5,4],[19,4],[19,9.4],[5,9.4]],'#8fe0c0',{flat:3});s.poly([[2,12],[22,12],[21,22],[3,22]],'#8f78e8');s.dot(7,17,1,2.6,'#fff2dc');s.dot(7,17,2.6,1,'#fff2dc');s.dot(17,15.4,1.2,1.2,'#ff6a4e');s.dot(15,18.4,1.2,1.2,'#ffc247')},
 retour:s=>{s.poly([[9,5],[9,19],[2,12]],'#fff',{flat:4});s.cap(9,12,2,20,12,2,'#fff',{flat:4})},
};
function ico(n,px=24){if(ITEMS[n]&&ITEMS[n].cap){const c=grelot(24,ITEMS[n].ic);return elc(c,px)}const c=spr('ico'+n,()=>{const s=new Sculpt(24,24);ICO[n](s);return s.bake()});return elc(c,px)}
function elc(c,px,cls='ic'){const e=document.createElement('canvas');e.width=c.width;e.height=c.height;e.className=cls;if(px)e.style.width=px+'px';e.getContext('2d').drawImage(c,0,0);return e}
const chip=t=>h('span',{class:'chip',style:`background:${TYPES[t]}`},t);
/* modèle 3D tournant dans les fiches ; se fait tourner au doigt */
const VW3={el:null,id:0,yaw:0,sil:false,drag:null};
function heroEl(px){const im=hero('player',0),e=h('canvas',{width:44,height:52,class:'spr',style:`width:${px}px`});e.getContext('2d').drawImage(im,0,0);return e}
function model3d(id,px,sil){if(!GL3.init())return id==='hero'?heroEl(px*.7):spriteEl(id,px,{sil});const e=h('canvas',{width:110,height:104,class:'spr m3d',style:`width:${px}px`});Object.assign(VW3,{el:e,id,sil:!!sil,yaw:-.5,drag:null});e.addEventListener('pointerdown',v=>{VW3.drag=v.clientX;try{e.setPointerCapture(v.pointerId)}catch(_){}});e.addEventListener('pointermove',v=>{if(VW3.drag!=null){VW3.yaw+=(v.clientX-VW3.drag)*.02;VW3.drag=v.clientX}});for(const n of['pointerup','pointercancel'])e.addEventListener(n,()=>VW3.drag=null);return e}
function tick3d(){const e=VW3.el;if(!e)return;if(!e.isConnected){if(VW3.on)VW3.el=null;return}VW3.on=true;if(VW3.drag==null)VW3.yaw+=.018;if(G.t&1)return;const g=e.getContext('2d'),v=GL3.view(VW3.id,VW3.yaw,110,104,VW3.sil);if(v){g.clearRect(0,0,110,104);g.drawImage(v,0,0)}}
const hpbar=c=>{const r=c.hp/c.maxhp;return h('div',{class:'bar'},h('i',{style:`width:${Math.max(r>0?4:0,r*100)}%;background:${hpCol(r)}`}))};
const head=(t,...r)=>h('div',{class:'head'},h('b',t),h('span',{class:'hr'},r));
const backBtn=(res,l='Retour')=>h('button',{class:'btn back',on:click(res)},ico('retour',13),l);
const btn=(cls,ic,label,fn,sub)=>h('button',{class:'btn '+cls,on:click(fn)},ic&&ico(ic,cls.includes('big')?30:24),h('span',label,sub&&h('small',sub)));

/* ---------- exploration ---------- */
const MCOL={'.':'#7ccf6a',',':'#3f9a52','d':'#4b9f5a','=':'#e8cc94','~':'#4a9ae8','s':'#f2dca4','q':'#c8c3cc','r':'#c0a488','c':'#7a739a','#':'#5a5070','b':'#b07a48','n':'#eaf3fb','i':'#a8dcf8','e':'#7c869c','v':'#8ab8ec','o':'#f4f9ff','z':'#4a3f9a','l':'#ff8a34','y':'#6a5460','a':'#8cc4c4','j':'#8a7452','x':'#b0b0d0','p':'#e8b8a8','k':'#5a5890','h':'#fad49c','t':'#5e547a','g':'#ffd8dc','w':'#e0b078'},OCOL={T:'#2f7f45',P:'#2a6f58',C:'#f59cc0',Y:'#4aa85a',X:'#7a6a68',H:'#d8604e',O:'#8a8494',K:'#7fe6f0',F:'#b88a58',N:'#5a9ab0',G:'#b08050',A:'#4a9a62',Q:'#c0c8e0',J:'#ff4ab0','$':'#ff7ab0','*':'#e83a5a','+':'#ffb0d4','(':'#a8a6bc',')':'#8af0c8','8':'#1f8a48','9':'#2f2a5a','0':'#4af0e0','%':'#9aa89a','&':'#c8b0ff','1':'#d8742e','2':'#3a4a80','3':'#e8465a','4':'#8a8ab0','5':'#ffd04a','6':'#e87a2a','7':'#8a5a34',W:'#54885a',I:'#3a2c38',E:'#ff7a8a',M:'#4a5a78',D:'#5a2a3a','#':'#4a3658'};
function mini(m,s){const k=m.id+s;return spr('mini'+k,()=>{const[c,g]=mkCanvas(m.w*s,m.h*s);for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){const o=m.o[y][x];let q=OCOL[o]||(m.indoor&&o&&o!=='D'?'#a8703f':MCOL[m.g[y][x]]);R(g,q,x*s,y*s,s,s)}for(const h_ of m.houses)R(g,h_.roof,h_.x*s,(h_.y-2)*s,h_.w*s,s*2),R(g,'#fff4dc',h_.x*s,h_.y*s,h_.w*s,s),R(g,'#5a2a3a',(h_.x+h_.door)*s,h_.y*s,s,s);return c})}
let MV=null;
function mapView(m,w,hh,full){const c=h('canvas',{width:w,height:hh,class:'map'});return{c,m,w,h:hh,full}}
function drawMini(){if(!MV||!MV.c.isConnected)return;const{c,w,h:hh,full}=MV,m=curMap(),g=c.getContext('2d'),s=full?Math.max(2,Math.floor(Math.min(w/m.w,hh/m.h))):m.indoor?Math.min(8,Math.floor(Math.min(w/m.w,hh/m.h))):4,im=mini(m,s),px=(G.p.x+.5)*s,py=(G.p.y+.5)*s;g.imageSmoothingEnabled=false;R(g,'#241a40',0,0,w,hh);
  const ox=im.width<=w?(im.width-w)/2:clamp(px-w/2,0,im.width-w),oy=im.height<=hh?(im.height-hh)/2:clamp(py-hh/2,0,im.height-hh);g.drawImage(im,-ox|0,-oy|0);
  for(const n of npcsOf(m)){const x=(n.x+.5)*s-ox|0,y=(n.y+.5)*s-oy|0,q=questMark(n);R(g,'#2b2147',x-2,y-2,5,5);R(g,q?'#ffd34d':n.trainer&&!beaten(n)?'#ff6a5a':'#fff',x-1,y-1,3,3)}
  if((G.t>>4)&1)R(g,'#fff',px-ox-3|0,py-oy-3|0,7,7);R(g,'#2b2147',px-ox-2|0,py-oy-2|0,5,5);R(g,'#ff7a3a',px-ox-1|0,py-oy-1|0,3,3)}
const hhmm=()=>`${String(G.clock|0).padStart(2,'0')}:${String((G.clock%1*6|0)*10).padStart(2,'0')}`;
function refreshExplore(){if(G.scene!=='world'||G.mode==='battle'||G.mode==='sub'||(UI.focus&&G.mode==='menu'))return;buildExplore(false)}
function buildExplore(focus){const m=curMap();MV=mapView(m,112,96);
  const slots=Array.from({length:6},(_,i)=>{const c=G.team[i];return h('div',{class:'slot'+(c&&c.hp<=0?' ko':'')},c?[spriteEl(c.id,34),hpbar(c)]:h('i'))});
  const mb=(ic,l,k)=>h('button',{class:'btn tile',on:click(()=>openSub(k))},ico(ic,26),h('span',l));
  const n=h('div',{class:'panel'},h('div',{class:'head'},h('b',m.name),h('span',{class:'hr'},[h('i',{id:'sv',class:SV.local||SV.cloud?'':'ko'}),h('em',{id:'clk'},hhmm()),h('em',G.money+' ♪'),h('em',{class:'bd'+(G.flags.fin4?' many':'')},[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14].slice(0,G.flags.fin6?15:G.flags.fin5?13:G.flags.fin4?11:G.flags.fin3?9:G.flags.fin2?7:G.flags.fin?5:3).map(i=>h('i',{class:G.flags['g'+(i+1)]?'on b'+i:''})))])),
    h('div',{class:'mid'},MV.c,h('div',{class:'col'},h('div',{class:'goal'},h('b','Objectif'),currentGoal()),h('div',{class:'slots'},slots))),
    h('div',{class:'menu'},mb('carte','Carte','map'),mb('equipe','Équipe','team'),mb('sac','Sac','bag'),mb('quetes','Quêtes','quests'),mb('dex','Dex','dex'),mb('reglages','Réglages','settings')));
  setBottom(n,{focus:!!focus,sel:'.menu .btn',back:()=>{UI.focus=false;G.mode='explore';UI.paint()}});drawMini()}
UI.focusMenu=()=>buildExplore(true);
async function openSub(k){if(G.scene!=='world'||G.mode!=='explore'&&G.mode!=='menu')return;G.mode='sub';IN.stack=[];
  if(k==='team')await teamMenu();else if(k==='bag')await bagMenu();else if(k==='dex')await dexScreen();else if(k==='map')await mapScreen();else if(k==='quests')await questScreen();else if(await settingsScreen()==='title'){await fadeTo(1,250);showTitle();return fadeTo(0,250)}G.mode='explore';buildExplore(false)}
const screen=(build,o={})=>new Promise(res=>{const b=o.back;setBottom(build(res),{...o,back:typeof b==='function'?b:()=>res(b===undefined?-1:b)})});
function mapScreen(){return screen(r=>{MV=mapView(curMap(),316,146,true);const n=h('div',{class:'panel'},head('Carte',curMap().name),h('div',{class:'grow mid c'},MV.c),backBtn(()=>r()));setTimeout(drawMini);return n})}
function questScreen(){return screen(r=>h('div',{class:'panel'},head('Quêtes',`${QUESTS().filter(q=>q[2]>=1).length} / ${QUESTS().length}`),h('div',{class:'grow scroll list'},QUESTS().map(([t,d,p])=>h('div',{class:'quest'+(p>=1?' done':'')},h('i',p>=1?'✓':'♪'),h('div',h('b',t),h('small',d),p<1&&p>0&&h('div',{class:'bar'},h('i',{style:`width:${p*100}%;background:#ff8f4a`})))))),backBtn(()=>r())),{sel:'.btn'})}
async function settingsScreen(){for(;;){const r=await screen(r=>h('div',{class:'panel'},head('Réglages'),h('div',{class:'grid g4 grow'},btn('big green','save','Sauver',()=>r('save')),btn('big blue',AU.muted?'muet':'son',AU.muted?'Muet':'Son',()=>r('snd')),btn('big gold',G.runLock?'course':'marche',G.runLock?'Course':'Marche',()=>r('run')),btn('big coral','rythme',G.rhythm?'Rythme oui':'Rythme non',()=>r('rh')),btn('big mint','vitesse',SPEED.v>1?'Combat ×1,6':'Combat ×1',()=>r('sp')),btn('big plum','aide','Aide',()=>r('help')),btn('big cream','coque','Style',()=>r('style')),btn('big cream','carte','Titre',()=>r('ttl'))),backBtn(()=>r(-1))),{start:0});
  if(r===-1)return;if(r==='save'){if(await saveScreen()==='title')return'title'}else if(r==='style'){const q=await askChoice('Que veux-tu changer ?',['Mon personnage','La console','Rien'],{});if(q===0)await lookScreen();else if(q===1)await shellScreen()}else if(r==='ttl'){SV.frozen=false;saveGame();return'title'}else if(r==='snd')setMute(!AU.muted);else if(r==='run')G.runLock=!G.runLock;else if(r==='rh')G.rhythm=!G.rhythm;else if(r==='sp')SPEED.v=SPEED.v>1?1:1.6;else await helpScreen()}}
/* ---------- le look du héros : chaque bouton passe au choix suivant ---------- */
async function lookScreen(first){let st=0;const ks=Object.keys(LOOKS);VW3.yaw=0;for(;;){const r=await screen(r=>h('div',{class:'panel'},head(first?'À quoi ressembles-tu ?':'Ton look'),h('div',{class:'grow mid lookw'},h('div',{class:'stage'},model3d('hero',108)),h('div',{class:'grid g2 looks'},ks.map((k,i)=>h('button',{class:'btn look',on:click(()=>r(i))},k==='hs'?h('b',HSN[LOOKS.hs[LOOK.hs]]):h('i',{style:`background:${LOOKS[k][LOOK[k]]}`}),h('span',LOOKN[k]))))),h('div',{class:'rowb'},h('button',{class:'btn back',on:click(()=>r('rnd'))},'Au hasard'),h('button',{class:'btn back ok',on:click(()=>r(-1))},'C’est moi !'))),{start:st});
  if(r===-1){warm();return}const n={...LOOK};if(r==='rnd'){for(const k of ks)n[k]=Math.random()*LOOKS[k].length|0;st=6}else{st=r;n[ks[r]]=(LOOK[ks[r]]+1)%LOOKS[ks[r]].length}applyLook(n);SFX.move()}}
async function saveScreen(){SV.frozen=false;const ok=saveGame();if(ok)SFX.save();else SFX.bad();return screen(r=>h('div',{class:'panel c choice'},ico('save',40),h('b',{class:'big'},ok?`Partie ${SV.slot} sauvegardée !`:'Ce navigateur bloque l’enregistrement.'),h('p',{class:'lab c'},ok?`${SV.cloud?'Enregistrée ici et en ligne.':'Enregistrée sur cet appareil.'} Le jeu sauvegarde aussi tout seul.`:'Copie ton code pour ne rien perdre.'),h('div',{class:'grid g3 wide'},h('button',{class:'btn big green',on:click(()=>r(0))},'Reprendre'),h('button',{class:'btn big blue','data-late':1,on:click(()=>codeOut(payload()).then(()=>r(0)))},'Copier le code'),h('button',{class:'btn big gold',disabled:ok?null:'',on:click(()=>r('title'))},'Écran titre'))),{back:0})}
async function flash(t){setBottom(h('div',{class:'panel c'},ico('save',48),h('b',{class:'big'},t)),{focus:false});await sleep(1000)}
function helpScreen(){const L=(a,b)=>h('p',h('b',a),' ',b);return screen(r=>h('div',{class:'panel'},head('Aide'),h('div',{class:'grow scroll paper'},L('Croix · flèches · ZQSD','se déplacer'),L('A · Entrée · Espace','parler, ramasser, valider'),L('B · Échap · Maj','annuler ; maintenir pour courir'),L('X · START · M','ouvrir le menu'),L('Y · C','marche ou course automatique'),L('SELECT · P','couper le son'),L('F','plein écran'),L('En combat','appuie sur A quand l’anneau touche le cercle : tes coups font plus mal et ceux d’en face moins.'),L('Vacarme','la jauge ♪ monte à chaque échange. Pleine, elle libère une attaque surpuissante.')),backBtn(()=>r())))}

/* ---------- équipe ---------- */
const row=(c,fn,extra)=>h('button',{class:'btn row'+(c.hp<=0?' ko':''),on:click(fn)},spriteEl(c.id,40),h('div',{class:'info'},h('div',{class:'nm'},h('b',cname(c)),h('small','N.'+c.lvl),c.st&&h('span',{class:'chip',style:`background:${STN[c.st][1]}`},STN[c.st][0])),hpbar(c),h('small',extra||`${c.hp}/${c.maxhp} PV`)));
function teamScreen(o={}){return screen(r=>h('div',{class:'panel'},head(o.title||'Équipe',`${G.team.length} / 6`),h('div',{class:'grid g2 grow scroll'},G.team.map((c,i)=>row(c,()=>r(i)))),!o.forced&&backBtn(()=>r(-1))),{back:o.forced?()=>{}:-1})}
async function teamMenu(){if(!G.team.length){SFX.bad();return flashMsg('Pas encore de compagnon. Va voir la Prof. Mirabelle !')}for(;;){const i=await teamScreen();if(i<0)return;await summary(G.team,i)}}
async function flashMsg(t){setBottom(h('div',{class:'panel c'},ico('equipe',48),h('b',{class:'big'},t)),{focus:false});await sleep(1500)}
const mvCard=(m,fn,vs)=>{const v=MOVES[m],e=vs&&v.p?typeMul(v.t,vs):1;return h('button',{class:'btn mv',style:`--c:${TYPES[v.t]}`,on:click(fn)},h('b',m),h('small',v.t+' · '+(v.p?'Puis. '+v.p:'Soutien')+(e>1?' · ♪♪ Fort':e<1?' · Faible':'')))};
async function summary(list,i){for(;;){const c=list[i],s=SP[c.id],st=(l,v,k)=>h('div',{class:'st'},h('span',l),h('div',{class:'bar'},h('i',{style:`width:${Math.min(100,v/k*100)}%;background:#ff8f4a`})),h('b',v));
  const r=await screen(r=>h('div',{class:'panel'},head(s.name,chip(s.t),h('em','Niveau '+c.lvl)),h('div',{class:'grow mid'},h('div',{class:'stage'},model3d(c.id,108),s.evo!=null&&h('span',{class:'evn'+(c.lvl>=s.evoL?' pret':'')},c.lvl>=s.evoL?'Prêt à évoluer !':`Évolue au N.${s.evoL}`)),h('div',{class:'col fiche'},h('div',{class:'st'},h('span','PV'),hpbar(c),h('b',`${c.hp}/${c.maxhp}`)),st('Attaque',c.atk,70),st('Défense',c.def,70),st('Vitesse',c.spd,70),h('div',{class:'st'},h('span','XP'),h('div',{class:'bar'},h('i',{style:`width:${c.xp/needXp(c.lvl)*100}%;background:#58a8f0`})),h('b',`${c.xp}/${needXp(c.lvl)}`)),h('div',{class:'mvs'},c.moves.map(m=>h('span',{style:`--c:${TYPES[MOVES[m].t]}`},m))))),h('div',{class:'rowb'},backBtn(()=>r(-1)),i>0&&list===G.team&&h('button',{class:'btn back',on:click(()=>r('up'))},'Mettre en tête'),h('button',{class:'btn back',on:click(()=>r('next'))},'Suivant'))));
  if(r===-1)return;if(r==='up'){list.unshift(...list.splice(i,1));i=0}else i=(i+1)%list.length;cry(list[i].id)}}
function forgetScreen(c,mv){return screen(r=>h('div',{class:'panel'},head('Apprendre '+mv,chip(MOVES[mv].t)),h('div',{class:'grid g2 grow'},c.moves.map((m,i)=>mvCard(m,()=>r(i)))),backBtn(()=>r(-1),'Ne pas apprendre')))}
/* Refuge : échanger entre l'équipe et les pensionnaires */
async function boxScreen(){for(;;){const r=await screen(r=>h('div',{class:'panel'},head('Refuge',`${G.box.length} pensionnaire${G.box.length>1?'s':''}`),h('div',{class:'grow scroll'},h('p',{class:'lab'},'Avec toi'),h('div',{class:'grid g6'},G.team.map((c,i)=>h('button',{class:'btn cell',on:click(()=>r(['t',i]))},spriteEl(c.id,40),h('small','N.'+c.lvl)))),h('p',{class:'lab'},'Au Refuge'),h('div',{class:'grid g6'},G.box.length?G.box.map((c,i)=>h('button',{class:'btn cell',on:click(()=>r(['b',i]))},spriteEl(c.id,40),h('small','N.'+c.lvl))):h('p',{class:'lab'},'Personne pour l’instant.'))),backBtn(()=>r(-1))));
  if(r===-1)return;const[k,i]=r;if(k==='t'){if(G.team.length<2){SFX.bad();continue}G.box.push(...G.team.splice(i,1))}else if(G.team.length<6)G.team.push(...G.box.splice(i,1));else{const j=await teamScreen({title:'Échanger avec…'});if(j<0)continue;const a=G.team[j];G.team[j]=G.box[i];G.box[i]=a}SFX.bell()}}

/* ---------- sac et boutique ---------- */
function bagScreen(battle){const ks=Object.keys(ITEMS).filter(k=>G.bag[k]>0);return screen(r=>h('div',{class:'panel'},head('Sac',G.money+' ♪'),h('div',{class:'grid g2 grow scroll top'},ks.length?ks.map(k=>h('button',{class:'btn row',on:click(()=>r(k))},ico(k,30),h('div',{class:'info'},h('div',{class:'nm'},h('b',ITEMS[k].n),h('b',{class:'q'},'×'+G.bag[k])),h('small',ITEMS[k].d)))):h('p',{class:'lab'},'Ton sac est vide.')),backBtn(()=>r(null))),{back:null})}
async function bagMenu(){for(;;){const k=await bagScreen();if(!k||k===-1)return;if(ITEMS[k].cap){SFX.bad();continue}const i=await teamScreen({title:ITEMS[k].n+' : pour qui ?'});if(i<0)continue;if(!canUse(k,G.team[i])){SFX.bad();continue}applyItem(k,G.team[i]);SFX.heal()}}
async function shopScreen(){let st=0;for(;;){const ks=Object.keys(ITEMS),r=await screen(r=>h('div',{class:'panel'},head('Bazar des Échos','Bourse : '+G.money+' ♪'),h('div',{class:'grid g2 grow scroll top'},ks.map((k,i)=>h('button',{class:'btn row'+(G.money<ITEMS[k].price?' poor':''),on:click(()=>r(i))},ico(k,30),h('div',{class:'info'},h('div',{class:'nm'},h('b',ITEMS[k].n),h('b',{class:'q'},ITEMS[k].price+' ♪')),h('small',ITEMS[k].d+` (tu en as ${G.bag[k]||0})`))))),backBtn(()=>r(-1),'Terminer')),{start:st});if(r===-1)return;st=r;const k=ks[r];if(G.money<ITEMS[k].price){SFX.bad();continue}G.money-=ITEMS[k].price;G.bag[k]=(G.bag[k]||0)+1;SFX.coin()}}

/* ---------- Brouhadex ---------- */
async function dexScreen(){let st=0;for(;;){const i=await screen(r=>h('div',{class:'panel'},head('Brouhadex',`Vus ${G.seen.size} · Amis ${G.caught.size}/${SP.length}`),h('div',{class:'grid g6 grow scroll'},SP.map((s,i)=>h('button',{class:'btn cell'+(G.caught.has(i)?' got':''),on:click(()=>r(i))},G.seen.has(i)?spriteEl(i,40):h('span',{class:'q'},'?'),h('small',String(i+1).padStart(2,'0'))))),backBtn(()=>r(-1))),{start:st});if(i===-1)return;st=i;const s=SP[i],sn=G.seen.has(i),ct=G.caught.has(i);if(sn)cry(i);
  await screen(r=>h('div',{class:'panel'},head(sn?s.name:'???',sn&&chip(s.t),h('em','N° '+String(i+1).padStart(2,'0'))),h('div',{class:'grow mid'},h('div',{class:'stage'},model3d(i,108,!sn)),h('div',{class:'paper col'+(sn&&evoFam(i).length>1?' avecfam':'')},h('p',ct?s.desc:sn?'Tu l’as croisé, mais il garde encore ses secrets.':'Pas encore rencontré. Tends l’oreille…'),sn&&h('p',h('small',where(i))),sn&&evoLine(i))),backBtn(()=>r())))}}
/* famille : de la première forme à la dernière, silhouettes pour celles qu'on n'a pas encore vues */
const evoFrom=i=>SP.findIndex(s=>s.evo===i),evoFam=i=>{let a=i;while(evoFrom(a)>=0)a=evoFrom(a);const f=[a];while(SP[f[f.length-1]].evo!=null)f.push(SP[f[f.length-1]].evo);return f};
const evoLine=i=>{const f=evoFam(i);if(f.length<2)return null;return h('div',{class:'fam'},f.flatMap((k,j)=>[j>0&&h('i','N.'+SP[f[j-1]].evoL),h('span',{class:(k===i?'me':'')+(G.seen.has(k)?'':' ombre'),title:G.seen.has(k)?SP[k].name:'???'},spriteEl(k,34))]))};
const where=i=>{const a=Object.values(MAPS).filter(m=>m.wild&&m.wild.r.some(r=>r[0]===i)).map(m=>m.name);return a.length?'Habitat : '+a.join(', '):'Habitat inconnu'};

/* ---------- choix ---------- */
/* ---------- composer sa chanson : six notes au choix, de quatre à huit temps ---------- */
const AIRN=['C5','D5','E5','G5','A5','C6','F5','B5'],AIRL=['Do','Ré','Mi','Sol','La','Do','Fa','Si'],PAD6=[0,1,2,3,4,5],PAD8=[0,1,2,6,3,4,7,5];
const airNote=(i,t,v=.13,o=0)=>{const f=mf(midi(AIRN[i])+o);tone(f,t,.7,'triangle',v);tone(f*2,t,.35,'sine',v*.35)};
async function playAir(a,soft){a=Array.isArray(a)&&a.length?a:[2,3,4,3,2,0];if(AU.ctx){const t=now()+.05;a.forEach((n,i)=>{airNote(n,t+i*.34,soft?.07:.13,soft?-12:0);if(i%2===0)tone(mf(midi(['C3','A3','F3','G3'][(i>>1)%4])),t+i*.34,.75,'triangle',.07)})}for(let i=0;i<a.length;i++){SFX.note&&0;await sleep(340)}await sleep(500)}
function composer(ext){const PD=ext?PAD8:PAD6;return new Promise(res=>{const a=[];let last=0;const draw=()=>{showPrompt(a.length?'Ta chanson : '+a.map(i=>AIRL[i]+(i===5?'’':'')).join(' · '):(ext?'Compose ta nouvelle chanson.':'Compose une chanson pour Oubline.')+' Quatre notes au moins, huit au plus.');
   setBottom(h('div',{class:'panel c choice'},h('div',{class:'pads'+(ext?' oct':'')},PD.map((i,j)=>h('button',{class:'btn pad p'+i,...(a.length>7?{disabled:''}:{}),on:{click(){last=j;a.push(i);airNote(i,now());draw()}}},h('span',AIRL[i]+(i===5?'’':''))))),
    h('div',{class:'g3'},h('button',{class:'btn',...(a.length?{}:{disabled:''}),on:{click(){last=0;a.pop();draw()}}},h('span','Effacer')),h('button',{class:'btn gold',...(a.length?{}:{disabled:''}),on:{click(){playAir(a)}}},h('span','Écouter')),h('button',{class:'btn green ok4',...(a.length>3?{}:{disabled:''}),on:{click(){hideDlg();refreshIdle();res(a.slice())}}},h('span','Garder')))),{start:a.length>7?0:last})};draw()})}
/* rejouer sa chanson de mémoire ; après trois erreurs, on la souffle note à note */
function rejouer(a){a=a.filter(n=>n<6);return new Promise(res=>{let i=0,miss=0,busy=false;const txt=m=>showPrompt((m||'Rejoue ta chanson, jusqu’à la dernière note.')+' '+a.map((n,k)=>k<i?AIRL[n]+(n===5?'’':''):'·').join(' '));
  const draw=m=>{txt(m);setBottom(h('div',{class:'panel c choice'},h('div',{class:'pads'},PAD6.map(k=>h('button',{class:'btn pad p'+k+(miss>=3&&k===a[i]?' hint':''),on:{click(){press(k)}}},h('span',AIRL[k]+(k===5?'’':''))))),h('div',{class:'g3'},h('span'),h('button',{class:'btn gold re',on:{click(){if(!busy){busy=true;i=0;playAir(a).then(()=>{busy=false;draw()})}}}},h('span','Réécouter')),h('span'))),{start:UI.fi<6?UI.fi:0})};
  const press=k=>{if(busy)return;UI.fi=k;airNote(k,now());if(k===a[i]){i++;if(i===a.length){busy=true;txt();setTimeout(()=>{hideDlg();refreshIdle();res()},900/SPEED.v)}else draw()}else{miss++;i=miss>=3?i:0;SFX.bad();draw(miss>=3?'Maman la fredonne avec toi. Suis la touche qui brille.':'Presque ! On reprend du début.')}};draw()})}
/* deux voix : la mélodie, et sa petite sœur juste en dessous */
async function playDuo(a){if(AU.ctx){const t=now()+.05;a.forEach((n,i)=>{const f=mf(midi(['G4','A4','C5','E5','F5','A5','C5','G5'][n]));tone(f,t+i*.34,.7,'triangle',.1)})}return playAir(a)}
/* trouver la note qui complète un accord ; après deux erreurs, la bonne touche brille */
async function accorder(){const T=[[0,3,[2]],[4,2,[0,5]],[2,5,[3,4]]];for(let k=0;k<T.length;k++){const[a,b,ok]=T[k];await new Promise(res=>{let miss=0,busy=false;const nm=i=>AIRL[i]+(i===5?'’':''),both=()=>{airNote(a,now(),.12);airNote(b,now()+.32,.12)};
  const draw=m=>{showPrompt((m||(k?'Encore. ':'')+'Tête bleue : '+nm(a)+'. Tête rouge : '+nm(b)+'. Quelle note les réunit ?'));setBottom(h('div',{class:'panel c choice'},h('div',{class:'pads'},PAD6.map(i=>h('button',{class:'btn pad p'+i+(i===a||i===b?' pris':'')+(miss>1&&i===ok[0]?' hint':''),on:{click(){press(i)}}},h('span',nm(i))))),h('div',{class:'g3'},h('span'),h('button',{class:'btn gold re',on:{click(){if(!busy)both()}}},h('span','Réécouter')),h('span'))),{start:UI.fi<6?UI.fi:0})};
  const press=i=>{if(busy)return;UI.fi=i;const t=now();for(const n of[a,b,i])airNote(n,t,.1);if(ok.includes(i)){busy=true;SFX.bell(.4);showPrompt(['L’accord s’ouvre comme une fenêtre.','Les deux têtes se regardent, pour la première fois.','Trois notes, un seul son.'][k]);G.flash=.35;animate(600,q=>G.flash=.35*(1-q));setTimeout(()=>{hideDlg();refreshIdle();res()},1300/SPEED.v)}else{miss++;SFX.bad();draw(i===a||i===b?'Celle-là, une tête la chante déjà. Cherche entre les deux.':miss>1?'Écoute la touche qui brille.':'Ça frotte. Une autre ?')}};both();draw()})}}
/* jouer la gamme entière : la septième marche est muette tant qu'on ne l'a pas trouvée */
function gamme(){return new Promise(res=>{let i=0,miss=0,ok=false,busy=false;const nm=k=>k===7&&!ok?'?':AIRL[k]+(k===5?'’':'');
  const draw=m=>{showPrompt(m||(i?PAD8.slice(0,i).map(nm).join(' · ')+' …':'Joue la gamme, marche après marche, du plus grave au plus aigu.'));setBottom(h('div',{class:'panel c choice'},h('div',{class:'pads oct'},PAD8.map((k,j)=>h('button',{class:'btn pad p'+k+(k===7&&!ok?' vide':'')+(miss>1&&j===i?' hint':''),on:{click(){press(k,j)}}},h('span',nm(k)))))),{start:UI.fi<8?UI.fi:0})};
  const press=(k,j)=>{if(busy)return;UI.fi=j;if(j===i){airNote(k,now(),k===7?.2:.13);i++;miss=0;if(k===7){ok=true;SFX.bell(.8);G.flash=.7;animate(900,q=>G.flash=.7*(1-q))}if(i===8){busy=true;showPrompt('Do · Ré · Mi · Fa · Sol · La · Si · Do’');setTimeout(()=>{hideDlg();refreshIdle();res()},1400/SPEED.v)}else draw(k===7?'… Si. Il reste une marche.':null)}
   else{miss++;SFX.bad();const m=i===6?'Entre La et Do, il y a un trou. Tu l’as entendu ?':'Pas à pas. On reprend du début.';if(i!==6)i=0;draw(m)}};draw()})}
function askChoice(text,labels,o={}){showPrompt(text,o);return new Promise(res=>{const done=i=>{hideDlg();refreshIdle();res(i)};setBottom(h('div',{class:'panel c choice'+(labels.length>4?' tight duo':labels.length>3?' tight':'')},labels.map((l,i)=>h('button',{class:'btn big '+['green','gold','coral'][Math.min(i,2)],on:click(()=>done(i))},h('span',l)))),{back:()=>done(labels.length-1)})})}
function refreshIdle(){if(G.scene==='world'){const m=G.mode;G.mode='dialog';buildExplore(false);G.mode=m}}
async function chooseStarter(o){showPrompt('Touche un Brouha pour faire connaissance.',o);const i=await screen(r=>h('div',{class:'panel'},head('Trois partenaires','Lequel t’appelle ?'),h('div',{class:'grid g3 grow'},[0,1,2].map(i=>h('button',{class:'btn card',on:click(()=>r(i))},spriteEl(i,84),h('b',SP[i].name),chip(SP[i].t)))),h('p',{class:'lab c'},'Flore bat Onde · Onde bat Braise · Braise bat Flore')),{back:()=>{}});cry(i);
  const k=await askChoice(SP[i].desc+` Tu choisis ${SP[i].name} ?`,['Oui, c’est lui !','Non, attends'],{crea:i});return k===0?i:null}

/* ---------- combat ---------- */
function battleIdle(msg){const side=(c,o,l)=>c&&o.vis!==null&&h('div',{class:'vs'},spriteEl(c.id,64),h('b',cname(c)),h('small',chip(SP[c.id].t),' N.'+c.lvl));
  setBottom(h('div',{class:'panel c'},h('div',{class:'versus'},side(B.ally,B.al),h('div',{class:'boom'},ico('vacarme',34),h('small',msg||(B.tr?'Duel !':'Combat !'))),side(B.foe,B.fo))),{focus:false})}
function battleMain(){const full=B.al.vol>=100,a=B.ally;return screen(r=>h('div',{class:'panel'},h('div',{class:'bm'},h('button',{class:'btn big coral fight',on:click(()=>r('fight'))},ico('combat',42),h('span','Attaquer')),
    h('button',{class:'btn big vac'+(full?' full':''),disabled:full?null:'',on:click(()=>r('vac'))},ico('vacarme',36),h('span','Vacarme'),h('div',{class:'bar'},h('i',{style:`width:${B.al.vol}%;background:#ffd34d`}))),
    btn('big gold','sac','Sac',()=>r('bag')),btn('big blue','equipe','Équipe',()=>r('team')),btn('big mint','fuite','Filer',()=>r('run')))),{back:()=>{},start:0})}
function pickMove(c){return screen(r=>h('div',{class:'panel'},head('Quelle attaque ?',chip(SP[B.foe.id].t),h('em',cname(B.foe))),h('div',{class:'grid g2 grow'},c.moves.map((m,i)=>mvCard(m,()=>r(i),SP[B.foe.id].t))),backBtn(()=>r(-1))))}
function rhythmPanel(def){const b=h('button',{class:'btn big tap '+(def?'blue':'coral')},h('span',{class:'huge'},def?'PARE !':'FRAPPE !'),h('small','Touche quand l’anneau rejoint le cercle'));b.addEventListener('pointerdown',e=>{e.preventDefault();RH.hit()});setBottom(h('div',{class:'panel c'},b),{focus:false})}

/* ===================== SAUVEGARDE =====================
   3 emplacements. Chaque partie s'enregistre seule dans le sien, à trois endroits :
   mémoire, navigateur (localStorage) et, sur la page hébergée, base personnelle du joueur.
   La plus récente l'emporte toujours ; la version d'avant est gardée en copie de secours. */
const SAVEKEY='brouhaha-save-v1',keyOf=n=>n===1?SAVEKEY:SAVEKEY+'-'+n,SID=Math.random().toString(36).slice(2);
const SV={slot:0,mem:{},bak:{},local:true,cloud:null,busy:{},last:null,frozen:false,base:0};
const valid=d=>!!(d&&typeof d==='object'&&Array.isArray(d.team)&&d.p&&Number.isFinite(d.p.x)&&Number.isFinite(d.p.y)&&(d.team.length||d.flags&&d.flags.momGift));
const parse=t=>{try{const d=typeof t==='string'?JSON.parse(t):t;return valid(d)?d:null}catch(e){return null}};
const lget=k=>{try{return localStorage.getItem(k)}catch(e){SV.local=false;return null}};
const lset=(k,v)=>{try{localStorage.setItem(k,v);return localStorage.getItem(k)===v}catch(e){return false}};
const newer=(a,b)=>!b?a:!a?b:(a.at||0)>(b.at||0)?a:b;
const readSlot=n=>newer(SV.mem[n],parse(lget(keyOf(n))))||readBak(n);
const readBak=n=>newer(SV.bak[n],parse(lget(keyOf(n)+'-bak')));
const slots=()=>[1,2,3].map(n=>({n,d:readSlot(n)}));
const latest=()=>slots().filter(s=>s.d).sort((a,b)=>(b.d.at||1)-(a.d.at||1))[0];
const payload=()=>({v:2,at:Date.now(),sid:SID,play:Math.round(G.play||0),team:G.team,box:G.box,bag:G.bag,money:G.money,seen:[...G.seen],caught:[...G.caught],flags:G.flags,map:G.map,p:{x:G.p.x,y:G.p.y,dir:G.p.dir},runLock:G.runLock,rhythm:G.rhythm,clock:G.clock,speed:SPEED.v,look:{...LOOK}});
function putBak(n,d){if(!d)return;SV.bak[n]=d;lset(keyOf(n)+'-bak',JSON.stringify(d))}
function saveGame(){if(!SV.slot||G.scene==='title')return false;const t=JSON.stringify(payload()),d=parse(t);if(!d)return false;SV.mem[SV.slot]=SV.last=d;SV.local=lset(keyOf(SV.slot),t);if(!SV.local)SV.local=lset(keyOf(SV.slot),t);cloudPut(SV.slot);badge();return SV.local||!!SV.cloud}
function autosave(){if(!SV.frozen&&(G.team.length||G.flags.momGift))saveGame()}
function badge(){const e=$('#sv');if(e){e.className=SV.local||SV.cloud?'ok':'ko';e.style.animation='none';void e.offsetWidth;e.style.animation=''}}
/* base personnelle : lecture d'abord, puis une écriture à la fois, au plus toutes les 12 s */
const within=(p,ms)=>Promise.race([p,new Promise((_,r)=>setTimeout(()=>r(new Error('délai')),ms))]);
async function cloudOpen(){const c=window.claude;if(!c||!c.use)return;SV.wait=true;try{const[db,u]=await Promise.all([c.use('db'),c.use('user')]);if(!db||!u)return;const id=await u.id();if(!id)return;const doc=n=>db.doc('data/users/'+id+'/slot'+n);
    const C={};for(const n of[1,2,3]){const q=await within(doc(n).get(),10000);if(q.exists)C[n]=parse(q.data().j);else if(q.metadata&&q.metadata.fromCache)throw new Error('cache')}
    const store=(n,d)=>{SV.mem[n]=d;lset(keyOf(n),JSON.stringify(d))};
    for(const n of[1,2,3]){const d=C[n],here=readSlot(n);if(!d)continue;
      if(SV.slot===n){/* partie déjà lancée ici : la version en ligne, si elle est plus avancée, est mise à l'abri */if((d.at||0)>SV.base&&d.sid!==SID){const f=[1,2,3].find(k=>k!==n&&!C[k]&&!readSlot(k));if(f)store(f,d);else putBak(n,d)}}
      else if(!here||(d.at||0)>(here.at||0)){if(here)putBak(n,here);store(n,d)}}
    SV.cloud=doc;for(const{n,d}of slots())if(d)cloudPut(n)}catch(e){SV.cloud=null}finally{SV.wait=false;if(G.scene==='title'&&SV.onTitle)showTitle()}}
async function cloudPut(n){if(!SV.cloud)return;const b=SV.busy[n]||(SV.busy[n]={});if(b.on){b.again=true;return}b.on=true;try{do{b.again=false;const d=readSlot(n);if(d&&d.at!==b.at){await within(SV.cloud(n).set({j:JSON.stringify(d),at:d.at||0}),15000);b.at=d.at}if(b.again||n===SV.slot)await new Promise(r=>setTimeout(r,12000))}while(b.again)}catch(e){b.at=0}b.on=false}
async function cloudDel(n){if(SV.cloud)try{await SV.cloud(n).delete()}catch(e){}}
function eraseSlot(n){delete SV.mem[n];delete SV.bak[n];for(const k of[keyOf(n),keyOf(n)+'-bak'])try{localStorage.removeItem(k)}catch(e){}cloudDel(n)}
/* même partie ouverte dans un autre onglet : celui-ci cesse d'écrire pour ne rien écraser */
addEventListener('storage',e=>{if(SV.slot&&e.key===keyOf(SV.slot)&&e.newValue){const d=parse(e.newValue);if(d&&d.sid!==SID&&!SV.frozen){SV.frozen=true;badge()}}});
/* code de partie, pour changer d'appareil ou garder une copie */
const toCode=d=>'BRH1.'+btoa(unescape(encodeURIComponent(JSON.stringify(d))));
const fromCode=t=>{try{return parse(decodeURIComponent(escape(atob(t.trim().replace(/^BRH1\./,'').replace(/\s+/g,'')))))}catch(e){return null}};
/* cases réellement accessibles d'une carte, pour ne jamais recharger dans un mur */
function reach(m){if(m.reach)return m.reach;const s=new Set(),st=[m.indoor?[m.door,m.h-2]:Object.keys(m.warps)[0].split(',').map(Number)];while(st.length){const[x,y]=st.pop(),k=x+','+y;if(s.has(k)||m.solid(x,y))continue;s.add(k);st.push([x+1,y],[x-1,y],[x,y+1],[x,y-1])}return m.reach=s}
function safeSpot(map,x,y){const m=MAPS[map],ok=(x,y)=>reach(m).has(x+','+y)&&!m.warps[x+','+y]&&!npcsOf(m).some(n=>n.x===x&&n.y===y)&&!m.items.some(i=>i.x===x&&i.y===y&&!G.flags['i_'+i.id]);if(ok(x,y))return[x,y];let b=null,bd=1e9;for(const k of reach(m)){const[a,c]=k.split(',').map(Number),d=(a-x)**2+(c-y)**2;if(d<bd&&ok(a,c)){bd=d;b=[a,c]}}return b}
function loadData(d){const num=(v,z)=>Number.isFinite(v)?v:z,fix=c=>{const q={...c,id:clamp(num(c.id,0)|0,0,SP.length-1),lvl:clamp(num(c.lvl,5)|0,1,MAXLV),xp:Math.max(0,num(c.xp,0))};q.moves=(c.moves||[]).filter(m=>MOVES[m]).slice(0,4);if(!q.moves.length)q.moves=movesAt(q.id,q.lvl);if(!STN[q.st])q.st=null;calc(q);q.hp=clamp(num(c.hp,q.maxhp),0,q.maxhp);return q};
  const ids=a=>new Set((a||[]).filter(i=>SP[i]));
  Object.assign(G,{team:d.team.slice(0,6).map(fix),box:[...(d.box||[]),...d.team.slice(6)].map(fix),bag:{capsule:0,baume:0,elixir:0,tisane:0,grelotor:0,...d.bag},money:num(d.money,200),seen:ids(d.seen),caught:ids(d.caught),flags:{...d.flags},runLock:!!d.runLock,rhythm:d.rhythm!==false,clock:clamp(num(d.clock,9),0,24),play:num(d.play,0)});SPEED.v=d.speed===1.6?1.6:1;applyLook(d.look);
  if(G.flags.starter&&G.flags.first==null){const s=[...G.team,...G.box].find(c=>c.id<3);G.flags.first=s?s.id:1}
  const m=MAPS[d.map]?d.map:'village';let{x,y,dir}=d.p;if(d.v!==2&&m==='village'){x=21;y=21}[x,y]=safeSpot(m,x|0,y|0);place(m,x,y,DIRV[dir]?dir:0);return true}
function loadGame(n){const s=n?{n,d:readSlot(n)}:latest();if(!s||!s.d)return false;loadData(JSON.parse(JSON.stringify(s.d)));SV.slot=s.n;SV.base=s.d.at||0;SV.frozen=false;putBak(s.n,s.d);return true}
const ptime=s=>s>=3600?`${s/3600|0} h ${String((s%3600)/60|0).padStart(2,'0')}`:`${Math.max(1,s/60|0)} min`;
const when=t=>{if(!t)return'';const d=new Date(t),n=new Date(),hm=String(d.getHours()).padStart(2,'0')+'h'+String(d.getMinutes()).padStart(2,'0');return d.toDateString()===n.toDateString()?'aujourd’hui '+hm:`${d.getDate()}/${d.getMonth()+1} à ${hm}`};
const slotInfo=d=>`${(MAPS[d.map]||MAPS.village).name} · ${BADGES.filter(k=>(d.flags||{})[k]).length}/15 carillons · ${(d.caught||[]).length} amis`;
const slotRow=(n,d,fn)=>h('button',{class:'btn row slotrow',on:click(fn)},d&&d.team[0]?spriteEl(clamp(d.team[0].id|0,0,SP.length-1),40):h('span',{class:'q'},n),h('div',{class:'info'},h('b',d?`Partie ${n}`+(d.play?' · '+ptime(d.play):''):`Emplacement ${n} : vide`),d&&h('small',slotInfo(d)),d&&d.at&&h('small','Sauvée '+when(d.at))));
const confirmBox=(t,sub,yes,no='Annuler')=>screen(r=>h('div',{class:'panel c choice'},h('b',{class:'big'},t),sub&&h('p',{class:'lab c'},sub),btn('big coral',null,yes,()=>r(1)),btn('big green',null,no,()=>r(0))),{back:0,start:1});
async function slotsScreen(){for(;;){const n=await screen(r=>h('div',{class:'panel'},head('Mes parties',SV.cloud?'Sauvées en ligne':SV.local?'Sauvées ici':'Non enregistrées !'),h('div',{class:'grow scroll list'},slots().map(s=>slotRow(s.n,s.d,()=>r(s.n)))),h('div',{class:'rowb'},backBtn(()=>r(-1)),h('button',{class:'btn back',on:click(()=>r('code'))},'Entrer un code'))));
  if(n===-1)return null;if(n==='code'){await codeIn();continue}const d=readSlot(n);if(!d){SFX.bad();continue}const bk=readBak(n),alt=bk&&(bk.at||0)!==(d.at||0);
  const a=await screen(r=>h('div',{class:'panel'},head(`Partie ${n}`,slotInfo(d)),h('div',{class:'grid g2 grow'},btn('big green',null,'Jouer',()=>r('go')),h('button',{class:'btn big blue','data-late':1,on:click(()=>r('code'))},'Copier le code'),h('button',{class:'btn big gold',disabled:alt?null:'',on:click(()=>r('bak'))},h('span','Version d’avant',alt&&h('small',when(bk.at)||'ancienne'))),btn('big coral',null,'Effacer',()=>r('del'))),backBtn(()=>r(-1))));
  if(a==='go')return n;if(a==='code')await codeOut(d);if(a==='del'&&await confirmBox(`Effacer la partie ${n} ?`,'Elle sera perdue pour de bon.','Oui, effacer'))eraseSlot(n);
  if(a==='bak'&&await confirmBox('Revenir à la version d’avant ?',slotInfo(bk),'Oui, revenir')){SV.bak[n]=d;lset(keyOf(n)+'-bak',JSON.stringify(d));SV.mem[n]={...bk,at:Date.now()};lset(keyOf(n),JSON.stringify(SV.mem[n]));cloudPut(n)}}}
async function codeOut(d){const c=toCode(d);let ok=false;try{await navigator.clipboard.writeText(c);ok=true}catch(e){}const ta=h('textarea',{class:'code',readonly:''});ta.value=c;await screen(r=>h('div',{class:'panel'},head(ok?'Code copié !':'Ton code de partie'),h('p',{class:'lab'},'Garde-le dans une note : il recrée ta partie sur n’importe quel appareil.'),ta,backBtn(()=>r())))}
async function codeIn(){const ta=h('textarea',{class:'code',placeholder:'BRH1.…',autocapitalize:'off',spellcheck:'false'});const t=await screen(r=>h('div',{class:'panel'},head('Entrer un code'),h('p',{class:'lab'},'Colle ici le code d’une partie.'),ta,h('div',{class:'rowb'},backBtn(()=>r(null)),h('button',{class:'btn back',on:click(()=>r(ta.value))},'Charger'))),{back:null});if(t==null)return;const d=fromCode(t);if(!d){SFX.bad();return flash('Ce code n’est pas valable.')}const n=await pickSlot();if(!n)return;const o=readSlot(n);if(o)putBak(n,o);SV.mem[n]={...d,at:Date.now()};lset(keyOf(n),JSON.stringify(SV.mem[n]));cloudPut(n);SFX.save();await flash('Partie ajoutée !')}
/* emplacement libre, ou choix explicite de la partie à remplacer */
async function pickSlot(){const f=slots().find(s=>!s.d);if(f)return f.n;for(;;){const n=await screen(r=>h('div',{class:'panel'},head('Quelle partie remplacer ?'),h('div',{class:'grow scroll list'},slots().map(s=>slotRow(s.n,s.d,()=>r(s.n)))),backBtn(()=>r(-1),'Annuler')));if(n===-1)return 0;if(await confirmBox(`Remplacer la partie ${n} ?`,slotInfo(readSlot(n)),'Oui, remplacer'))return n}}

/* ===================== TITRE, GÉNÉRIQUE ===================== */
function showTitle(){G.scene='title';G.mode='none';B.scene='village';SV.slot=0;SV.onTitle=true;const l=latest();playMusic('title');const go=f=>async()=>{SV.onTitle=false;await f()};
  setBottom(h('div',{class:'panel c choice'},l&&h('button',{class:'btn big green',on:click(go(()=>startGame(l.n)))},h('span','Continuer',h('small',slotInfo(l.d)))),
    h('button',{class:'btn big '+(l?'gold':'green'),on:click(go(newGame))},h('span','Nouvelle partie')),
    h('button',{class:'btn big plum',on:click(go(async()=>{const n=await slotsScreen();n?startGame(n):showTitle()}))},h('span',l?'Mes parties':'J’ai un code de partie')),
    SV.wait?h('p',{class:'lab c'},'Recherche de tes parties en ligne…'):!SV.local&&!SV.cloud&&h('p',{class:'lab c'},'Ce navigateur bloque l’enregistrement : pense à copier ton code dans Réglages.')))}
async function newGame(){const n=await pickSlot();if(!n)return showTitle();const o=readSlot(n);startGame(0,n,o)}
function renderTitle(){const W=VW,H=VH,t=G.t;layoutBattle();B.scene='village';cx.drawImage(battleBg(),-12,0);
  for(const i of DUST){if(i>16)break;const x=((hash(i,1)*W*2-t*(.3+hash(i,2)*.3))%(W+20)+W+20)%(W+20)-10,y=((hash(i,3)*H+t*(.3+hash(i,4)*.3))%H);cx.fillStyle=i&1?'#ffc4da':'#ff9cc0';cx.fillRect(x|0,y|0,3,2)}
  const ids=H>230?[0,1,2,6,17,19]:[3,0,1,2,6,19,20],k=1,step=(W+90)/ids.length;ids.forEach((id,i)=>{const x=((i*step+t*.35)%(W+90))-76,y=H-(H>230?24:12)-(i%2)*(H>230?15:9),hop=Math.abs(Math.sin(t/11+i*1.7))*6|0;cx.globalAlpha=.3;cx.drawImage(shadow(44),x+16|0,y-6);cx.globalAlpha=1;const c=creature(id,k,false,(t>>3)%4);cx.drawImage(c,x|0,y-c.height+4-hop)});}
function hudTitle(){const W=VW,H=VH,t=G.t;
  const fs=Math.min(W*.185,H*.3)|0,ly=H*(H>230?.3:.32),str='BROUHAHA';cx.font=`700 ${fs}px Pix,sans-serif`;cx.textAlign='left';cx.textBaseline='alphabetic';const w=[...str].map(c=>cx.measureText(c).width),tot=w.reduce((a,b)=>a+b);
  for(const pass of[0,1,2,3]){let x=(W-tot)/2;[...str].forEach((c,i)=>{const y=ly+Math.sin(t/16+i*.7)*3;cx.lineJoin='round';if(pass===0){cx.strokeStyle='#2b2147';cx.lineWidth=fs*.26;cx.strokeText(c,x,y+fs*.09)}else if(pass===1){cx.strokeStyle='#fff6e2';cx.lineWidth=fs*.13;cx.strokeText(c,x,y)}else if(pass===2){cx.fillStyle='#d8432f';cx.fillText(c,x,y+fs*.05)}else{const q=cx.createLinearGradient(0,y-fs*.7,0,y);q.addColorStop(0,'#ffe06a');q.addColorStop(.5,'#ffb03a');q.addColorStop(.51,'#ff8f3a');q.addColorStop(1,'#ff6a3a');cx.fillStyle=q;cx.fillText(c,x,y)}x+=w[i]})}
  const s='Écoute. Le monde a des choses à te dire.',z=Math.min(14,W/22)|0,sw=tw(s,z,1)+22;frame9((W-sw)/2,ly+fs*.17,sw,z+12,{fill:'#4a3a78',lit:'#6a58a0',low:'#3a2c62',trim:0});txt(s,W/2,ly+fs*.17+6,{size:z,b:1,align:'center',color:'#ffe9b8'})}
const CR={y:0,done:null};
function credits(ch=1){G.scene='credits';playMusic('victoire');setTimeout(()=>AU.playing==='victoire'&&playMusic('title'),12000);const L=['BROUHAHA','','Une aventure en pixels et en notes','','Dessins, musiques et cris','fabriqués ligne par ligne, en code','','Police « Jersey »','licence libre OFL','','Avec, dans le rôle du bruit :',...SP.map(s=>s.name),'','Et toi, dans le rôle de l’oreille.','',ch===7?'FIN':'FIN DU CHAPITRE '+ch,'','MERCI D’AVOIR ÉCOUTÉ'];CR.l=L;CR.y=0;
  return new Promise(r=>{CR.done=()=>{G.scene='world';r()};setBottom(h('div',{class:'panel c choice'},h('b',{class:'big'},ch===7?'Et si tu recommençais ?':ch===6?'Et toi, tu fais quelle voix ?':ch===5?'Et demain, on recommence.':ch===4?'Le monde fredonne ta chanson.':ch===3?'Le monde a entendu ta voix.':ch===2?'Le monde joue enfin faux.':'Le monde a retrouvé sa voix.'),h('p',{class:'lab c'},ch===7?'Maman peut t’aider à changer ta chanson. Le Grand Huit t’attend à la Fête de Minuit.':ch===6?'Mais une petite cloche veille, près de la fontaine du village…':ch===5?'Mais Léo et Maëlle ne se parlent plus…':ch===4?'Mais la bouilloire de la Prof. Mirabelle siffle toujours…':ch===3?'Mais Maman a oublié quelque chose… Rentre la voir.':ch===2?'Mais les mots reviennent en double… Parle à Zoé, à Port-Refrain.':'Mais un étrange tic-tac monte du lac… Parle à Zoé, au village.'),h('button',{class:'btn big gold',on:click(()=>{const d=CR.done;CR.done=null;if(d)d()})},h('span','Reprendre'))),{back:null})})}
function renderCredits(){CR.y+=.45;cx.fillStyle='#241a48';cx.fillRect(0,0,VW,VH);for(let i=0;i<70;i++){cx.fillStyle=`rgba(255,244,214,${.3+.6*Math.abs(Math.sin(G.t/40+i))})`;cx.fillRect(hash(i,1)*VW|0,hash(i,2)*VH|0,1,1)}
  if(CR.y>CR.l.length*22+VH+30){const d=CR.done;CR.done=null;if(d)d()}}
function hudCredits(){
  CR.l.forEach((s,i)=>{const y=VH+20+i*22-CR.y;if(y<-20||y>VH+10)return;const id=SP.findIndex(q=>q.name===s);if(id>=0){const c=creature(id,.5,false,(G.t>>4)%4);cx.drawImage(c,VW/2-(i%2?100:-60)|0,y-14|0)}txt(s,VW/2,y,{size:i===0?22:13,b:i===0||id>=0,align:'center',color:i===0?'#ffd34d':'#fff2d8'})})}

/* ===================== BOUCLE ===================== */
async function startGame(load,slot,old){auInit();await fadeTo(1,350);if(load){if(!loadGame(load)){await fadeTo(0,200);return showTitle()}}else{if(!slot)slot=(slots().find(s=>!s.d)||{n:1}).n;if(old)putBak(slot,old);SV.slot=slot;SV.base=0;SV.frozen=false;Object.assign(G,{play:0,team:[],box:[],bag:{capsule:0,baume:0,elixir:0,tisane:0,grelotor:0},money:120,seen:new Set(),caught:new Set(),flags:{},clock:8,safe:0});applyLook();place('village',7,14,0)}
  G.scene='world';G.mode='dialog';warm();playMusic(musicFor(curMap()));prepFor(curMap());G.banner={text:curMap().name,t:0};buildExplore(false);await fadeTo(0,350);
  if(!load){await lookScreen(1);G.joy=60;await say('Un matin comme les autres à Bourg-Herbette, le village le plus bruyant du monde.');await say('Mais aujourd’hui, en tendant bien l’oreille… il manque quelque chose.')}
  G.mode='explore';refreshExplore()}
function tick(){G.t++;if(G.scene==='world'&&G.t%7===0)heroPrep();consoleTick(G.t);if(!(G.scene==='world'&&G.mode==='explore'&&!DLG.active))IN.pending=null;
  if(G.scene==='world'){updateSky();updateNpcs();if(G.mode==='explore'&&!DLG.active)updateWorld()}
  if(G.scene==='battle')tickBattle();updateDlg();if(G.banner&&G.scene==='world')G.banner.t++;
  if(G.scene==='world'&&G.t%8===0){drawMini();const c=$('#clk');if(c)c.textContent=hhmm()}
  /* sauvegarde dès qu'une action se termine, puis toutes les 10 s */
  if(SV.slot&&G.scene!=='title'){G.play=(G.play||0)+1/60;const e=G.scene==='world'&&G.mode==='explore'&&!DLG.active;if(e&&!G.p.moving&&(!SV.was||G.t-SV.t>600)){SV.t=G.t;SV.was=true;autosave()}else if(!e)SV.was=false}
  if(G.scene==='world'&&WX.rain>.6&&!curMap().indoor&&!curMap().dark&&G.t%900===0&&Math.random()<.5){SFX.thunder();G.flash=.5;setTimeout(()=>G.flash=0,90)}}
function drawWipe(){const t=G.fxT;if(t<.4){cx.fillStyle=`rgba(255,250,230,${Math.abs(Math.sin(t/.4*7.85))*.8})`;cx.fillRect(0,0,VW,VH);return}
  /* ondes sonores qui envahissent l'écran */
  const u=(t-.4)/.6,R0=Math.hypot(VW,VH)/2+10;cx.fillStyle='#1c1238';const n=9;for(let i=0;i<n;i++){const r=R0*(i+1)/n,w=R0/n*clamp(u*1.9-(i/n)*.8,0,1)+(u>=.98?2:0);if(w<=0)continue;cx.beginPath();cx.arc(VW/2,VH/2,r,0,6.284);cx.arc(VW/2,VH/2,Math.max(0,r-w),0,6.284,true);cx.fill()}}
function render(){if(G.scene!=='battle'&&G.scene!=='evo')tick3d();cx=lo;cx.setTransform(1,0,0,1,0,0);cx.imageSmoothingEnabled=false;const sc=G.scene;
  if(sc==='title')renderTitle();else if(sc==='world')renderWorld();else if(sc==='evo')renderEvo();else if(sc==='credits')renderCredits();else renderBattle();
  if(G.fxT>0)drawWipe();if(G.flash>0){cx.fillStyle=`rgba(255,252,240,${clamp(G.flash,0,1)})`;cx.fillRect(0,0,VW,VH)}
  if(G.fade>0){cx.fillStyle=`rgba(20,10,40,${clamp(G.fade,0,1)})`;cx.fillRect(0,0,VW,VH)}
  /* textes et cadres : redessinés seulement quand ils changent */
  const t=G.t,live=sc==='battle'&&(B.nums.length||RH.on||B.intro>0),k=live||sc==='credits'||sc==='title'&&!(t&1)?t:[sc,G.fade.toFixed(2),G.fxT>0,G.banner?G.banner.t:0,DLG.active?[DLG.shown|0,DLG.rise,DLG.kind,DLG.lines.join(),DLG.name,DLG.shown<DLG.total?t>>2:t>>4,t%210<7]:0,sc==='battle'?[B.hpd.foe,B.hpd.ally,B.xpf,B.al.vol,B.al.vis,B.fo.vis,B.foe&&B.foe.st,B.ally&&B.ally.st,B.al.vol>=100?t>>3:0,B.team&&B.team.map(c=>c.hp>0)]:0,sc==='title'?t>>1:0].join('|');
  if(k===HSIG)return;HSIG=k;cx=hu;cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,hv.width,hv.height);cx.setTransform(RS,0,0,RS,0,0);cx.imageSmoothingEnabled=false;
  const a=G.fxT>.4?0:1-clamp(G.fade,0,1);if(a>0){cx.globalAlpha=a;if(sc==='world')hudWorld();else if(sc==='battle')hudBattle();else if(sc==='title')hudTitle();else if(sc==='credits')hudCredits();cx.globalAlpha=1}
  drawDlg();cx=lo}
let last=0,acc=0;
/* 60 pas de jeu par seconde ; on ne dessine que si quelque chose a bougé */
function frame(ts){requestAnimationFrame(frame);let d=Math.min(100,ts-last);last=ts;if(Math.abs(d-16.667)<2.5)d=16.667;acc+=d;let n=0;while(acc>=16.66&&n<6){acc-=16.667;tick();n++}if(n===6)acc=0;if(n)render()}
addEventListener('resize',fit);addEventListener('orientationchange',()=>setTimeout(fit,120));
if(window.ResizeObserver){const o=new ResizeObserver(fit);o.observe($('#sT'));o.observe($('#sB'))}
const leave=()=>{if(G.scene==='world'&&G.mode==='explore')autosave()};addEventListener('pagehide',leave);document.addEventListener('visibilitychange',()=>{if(document.hidden)leave()});
fit();lget(SAVEKEY);showTitle();requestAnimationFrame(frame);cloudOpen();
/* une nouvelle version de la page hébergée se recharge seule : on reprend la partie là où elle était */
const hot=window.claude&&window.claude.hot;
if(hot){try{hot.snapshot(()=>SV.slot&&G.scene!=='title'?{n:SV.slot,d:G.scene==='world'&&G.mode==='explore'?payload():SV.last}:{});const go=x=>{const d=x&&parse(x.d);if(!d||G.scene!=='title')return;if((d.at||0)>=((readSlot(x.n)||{}).at||0)){SV.mem[x.n]=d;lset(keyOf(x.n),JSON.stringify(d))}SV.onTitle=false;startGame(x.n)};hot.ready?hot.ready(go):go(hot.data)}catch(e){}}
if(document.fonts&&document.fonts.load)Promise.all([document.fonts.load('500 12px Pix'),document.fonts.load('700 12px Pix')]).catch(()=>{});
window.__G=G;window.__B=B;
