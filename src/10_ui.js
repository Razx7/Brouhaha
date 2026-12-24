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
 retour:s=>{s.poly([[9,5],[9,19],[2,12]],'#fff',{flat:4});s.cap(9,12,2,20,12,2,'#fff',{flat:4})},
};
function ico(n,px=24){if(ITEMS[n]&&ITEMS[n].cap){const c=grelot(24,ITEMS[n].ic);return elc(c,px)}const c=spr('ico'+n,()=>{const s=new Sculpt(24,24);ICO[n](s);return s.bake()});return elc(c,px)}
function elc(c,px,cls='ic'){const e=document.createElement('canvas');e.width=c.width;e.height=c.height;e.className=cls;if(px)e.style.width=px+'px';e.getContext('2d').drawImage(c,0,0);return e}
const chip=t=>h('span',{class:'chip',style:`background:${TYPES[t]}`},t);
const hpbar=c=>{const r=c.hp/c.maxhp;return h('div',{class:'bar'},h('i',{style:`width:${Math.max(r>0?4:0,r*100)}%;background:${hpCol(r)}`}))};
const head=(t,...r)=>h('div',{class:'head'},h('b',t),h('span',{class:'hr'},r));
const backBtn=(res,l='Retour')=>h('button',{class:'btn back',on:click(res)},ico('retour',13),l);
const btn=(cls,ic,label,fn,sub)=>h('button',{class:'btn '+cls,on:click(fn)},ic&&ico(ic,cls.includes('big')?30:24),h('span',label,sub&&h('small',sub)));

/* ---------- exploration ---------- */
const MCOL={'.':'#7ccf6a',',':'#3f9a52','d':'#4b9f5a','=':'#e8cc94','~':'#4a9ae8','s':'#f2dca4','q':'#c8c3cc','r':'#c0a488','c':'#7a739a','#':'#5a5070','b':'#b07a48','w':'#e0b078'},OCOL={T:'#2f7f45',P:'#2a6f58',C:'#f59cc0',Y:'#4aa85a',X:'#7a6a68',H:'#d8604e',O:'#8a8494',K:'#7fe6f0',F:'#b88a58',D:'#5a2a3a','#':'#4a3658'};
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
  const n=h('div',{class:'panel'},h('div',{class:'head'},h('b',m.name),h('span',{class:'hr'},[h('em',{id:'clk'},hhmm()),h('em',G.money+' ♪'),h('em',{class:'bd'},[0,1,2].map(i=>h('i',{class:G.flags['g'+(i+1)]?'on b'+i:''})))])),
    h('div',{class:'mid'},MV.c,h('div',{class:'col'},h('div',{class:'goal'},h('b','Objectif'),currentGoal()),h('div',{class:'slots'},slots))),
    h('div',{class:'menu'},mb('carte','Carte','map'),mb('equipe','Équipe','team'),mb('sac','Sac','bag'),mb('quetes','Quêtes','quests'),mb('dex','Dex','dex'),mb('reglages','Réglages','settings')));
  setBottom(n,{focus:!!focus,sel:'.menu .btn',back:()=>{UI.focus=false;G.mode='explore';UI.paint()}});drawMini()}
UI.focusMenu=()=>buildExplore(true);
async function openSub(k){if(G.scene!=='world'||G.mode!=='explore'&&G.mode!=='menu')return;G.mode='sub';IN.stack=[];
  if(k==='team')await teamMenu();else if(k==='bag')await bagMenu();else if(k==='dex')await dexScreen();else if(k==='map')await mapScreen();else if(k==='quests')await questScreen();else await settingsScreen();G.mode='explore';buildExplore(false)}
const screen=(build,o={})=>new Promise(res=>{const b=o.back;setBottom(build(res),{...o,back:typeof b==='function'?b:()=>res(b===undefined?-1:b)})});
function mapScreen(){return screen(r=>{MV=mapView(curMap(),316,146,true);const n=h('div',{class:'panel'},head('Carte',curMap().name),h('div',{class:'grow mid c'},MV.c),backBtn(()=>r()));setTimeout(drawMini);return n})}
function questScreen(){return screen(r=>h('div',{class:'panel'},head('Quêtes',`${QUESTS().filter(q=>q[2]>=1).length} / ${QUESTS().length}`),h('div',{class:'grow scroll list'},QUESTS().map(([t,d,p])=>h('div',{class:'quest'+(p>=1?' done':'')},h('i',p>=1?'✓':'♪'),h('div',h('b',t),h('small',d),p<1&&p>0&&h('div',{class:'bar'},h('i',{style:`width:${p*100}%;background:#ff8f4a`})))))),backBtn(()=>r())),{sel:'.btn'})}
async function settingsScreen(){for(;;){const r=await screen(r=>h('div',{class:'panel'},head('Réglages'),h('div',{class:'grid g3 grow'},btn('big green','save','Sauvegarder',()=>r('save')),btn('big blue',AU.muted?'muet':'son',AU.muted?'Son coupé':'Son activé',()=>r('snd')),btn('big gold',G.runLock?'course':'marche',G.runLock?'Course':'Marche',()=>r('run')),btn('big coral','rythme',G.rhythm?'Rythme : oui':'Rythme : non',()=>r('rh')),btn('big mint','vitesse',SPEED.v>1?'Combats ×1,6':'Combats ×1',()=>r('sp')),btn('big plum','aide','Aide',()=>r('help'))),backBtn(()=>r(-1))),{start:0});
  if(r===-1)return;if(r==='save'){const ok=saveGame();SFX.save();G.canAuto=ok;await flash(ok?'Partie sauvegardée !':'Sauvegarde impossible…')}else if(r==='snd')setMute(!AU.muted);else if(r==='run')G.runLock=!G.runLock;else if(r==='rh')G.rhythm=!G.rhythm;else if(r==='sp')SPEED.v=SPEED.v>1?1:1.6;else await helpScreen()}}
async function flash(t){setBottom(h('div',{class:'panel c'},ico('save',48),h('b',{class:'big'},t)),{focus:false});await sleep(1000)}
function helpScreen(){const L=(a,b)=>h('p',h('b',a),' ',b);return screen(r=>h('div',{class:'panel'},head('Aide'),h('div',{class:'grow scroll paper'},L('Croix · flèches · ZQSD','se déplacer'),L('A · Entrée · Espace','parler, ramasser, valider'),L('B · Échap · Maj','annuler ; maintenir pour courir'),L('X · START · M','ouvrir le menu'),L('Y · C','marche ou course automatique'),L('SELECT · P','couper le son'),L('F','plein écran'),L('En combat','appuie sur A quand l’anneau touche le cercle : tes coups font plus mal et ceux d’en face moins.'),L('Vacarme','la jauge ♪ monte à chaque échange. Pleine, elle libère une attaque surpuissante.')),backBtn(()=>r())))}

/* ---------- équipe ---------- */
const row=(c,fn,extra)=>h('button',{class:'btn row'+(c.hp<=0?' ko':''),on:click(fn)},spriteEl(c.id,40),h('div',{class:'info'},h('div',{class:'nm'},h('b',cname(c)),h('small','N.'+c.lvl),c.st&&h('span',{class:'chip',style:`background:${STN[c.st][1]}`},STN[c.st][0])),hpbar(c),h('small',extra||`${c.hp}/${c.maxhp} PV`)));
function teamScreen(o={}){return screen(r=>h('div',{class:'panel'},head(o.title||'Équipe',`${G.team.length} / 6`),h('div',{class:'grid g2 grow scroll'},G.team.map((c,i)=>row(c,()=>r(i)))),!o.forced&&backBtn(()=>r(-1))),{back:o.forced?()=>{}:-1})}
async function teamMenu(){if(!G.team.length){SFX.bad();return flashMsg('Pas encore de compagnon. Va voir la Prof. Mirabelle !')}for(;;){const i=await teamScreen();if(i<0)return;await summary(G.team,i)}}
async function flashMsg(t){setBottom(h('div',{class:'panel c'},ico('equipe',48),h('b',{class:'big'},t)),{focus:false});await sleep(1500)}
const mvCard=(m,fn,vs)=>{const v=MOVES[m],e=vs&&v.p?typeMul(v.t,vs):1;return h('button',{class:'btn mv',style:`--c:${TYPES[v.t]}`,on:click(fn)},h('b',m),h('small',v.t+' · '+(v.p?'Puis. '+v.p:'Soutien')+(e>1?' · ♪♪ Fort':e<1?' · Faible':'')))};
async function summary(list,i){for(;;){const c=list[i],s=SP[c.id],st=(l,v,k)=>h('div',{class:'st'},h('span',l),h('div',{class:'bar'},h('i',{style:`width:${Math.min(100,v/k*100)}%;background:#ff8f4a`})),h('b',v));
  const r=await screen(r=>h('div',{class:'panel'},head(s.name,chip(s.t),h('em','Niveau '+c.lvl)),h('div',{class:'grow mid'},h('div',{class:'stage'},spriteEl(c.id,96)),h('div',{class:'col'},h('div',{class:'st'},h('span','PV'),hpbar(c),h('b',`${c.hp}/${c.maxhp}`)),st('Attaque',c.atk,70),st('Défense',c.def,70),st('Vitesse',c.spd,70),h('div',{class:'st'},h('span','XP'),h('div',{class:'bar'},h('i',{style:`width:${c.xp/needXp(c.lvl)*100}%;background:#58a8f0`})),h('b',`${c.xp}/${needXp(c.lvl)}`)),h('div',{class:'mvs'},c.moves.map(m=>h('span',{style:`--c:${TYPES[MOVES[m].t]}`},m))))),h('div',{class:'rowb'},backBtn(()=>r(-1)),i>0&&list===G.team&&h('button',{class:'btn back',on:click(()=>r('up'))},'Mettre en tête'),h('button',{class:'btn back',on:click(()=>r('next'))},'Suivant'))));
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
  await screen(r=>h('div',{class:'panel'},head(sn?s.name:'???',sn&&chip(s.t),h('em','N° '+String(i+1).padStart(2,'0'))),h('div',{class:'grow mid'},h('div',{class:'stage'},spriteEl(i,96,{sil:!sn})),h('div',{class:'paper col'},h('p',ct?s.desc:sn?'Tu l’as croisé, mais il garde encore ses secrets.':'Pas encore rencontré. Tends l’oreille…'),sn&&h('p',h('small',where(i))),ct&&s.evo!=null&&h('p',h('small',`Évolue au niveau ${s.evoL}.`)))),backBtn(()=>r())))}}
const where=i=>{const a=Object.values(MAPS).filter(m=>m.wild&&m.wild.r.some(r=>r[0]===i)).map(m=>m.name);return a.length?'Habitat : '+a.join(', '):'Habitat inconnu'};

/* ---------- choix ---------- */
function askChoice(text,labels,o={}){showPrompt(text,o);return new Promise(res=>{const done=i=>{hideDlg();refreshIdle();res(i)};setBottom(h('div',{class:'panel c choice'},labels.map((l,i)=>h('button',{class:'btn big '+['green','gold','coral'][Math.min(i,2)],on:click(()=>done(i))},h('span',l)))),{back:()=>done(labels.length-1)})})}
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

/* ===================== SAUVEGARDE ===================== */
const SAVEKEY='brouhaha-save-v1';
function saveGame(){try{localStorage.setItem(SAVEKEY,JSON.stringify({v:2,team:G.team,box:G.box,bag:G.bag,money:G.money,seen:[...G.seen],caught:[...G.caught],flags:G.flags,map:G.map,p:{x:G.p.x,y:G.p.y,dir:G.p.dir},runLock:G.runLock,rhythm:G.rhythm,clock:G.clock,speed:SPEED.v}));return true}catch(e){return false}}
/* l'enregistrement automatique n'écrase jamais une partie que l'on n'a ni chargée ni déjà sauvée */
function autosave(){if(G.canAuto&&G.team.length)saveGame()}
const readSave=()=>{try{const d=JSON.parse(localStorage.getItem(SAVEKEY));return d&&Array.isArray(d.team)&&d.p?d:null}catch(e){return null}};
function loadGame(){const d=readSave();if(!d)return false;const fix=c=>{const q={...c,id:clamp(c.id|0,0,SP.length-1)};q.moves=(c.moves||[]).filter(m=>MOVES[m]);if(!q.moves.length)q.moves=movesAt(q.id,q.lvl);calc(q);q.hp=clamp(c.hp??q.maxhp,0,q.maxhp);return q};
  Object.assign(G,{team:d.team.map(fix),box:(d.box||[]).map(fix),bag:{capsule:0,baume:0,elixir:0,tisane:0,grelotor:0,...d.bag},money:d.money??200,seen:new Set(d.seen),caught:new Set(d.caught),flags:d.flags||{},runLock:!!d.runLock,rhythm:d.rhythm!==false,clock:d.clock??9});SPEED.v=d.speed||1;
  if(G.flags.starter&&G.flags.first==null){const s=[...G.team,...G.box].find(c=>c.id<3);G.flags.first=s?s.id:1}
  const m=MAPS[d.map]?d.map:'village';let{x,y,dir}=d.p;if(d.v!==2||MAPS[m].solid(x,y)||MAPS[m].warps[x+','+y]){if(MAPS[m].indoor){x=MAPS[m].door;y=MAPS[m].h-2}else if(m==='village'){x=21;y=21}else{const w=Object.values(MAPS).flatMap(q=>Object.values(q.warps)).find(w=>w.map===m);x=w.x;y=w.y}}
  place(m,x,y,dir||0);G.canAuto=true;return true}

/* ===================== TITRE, GÉNÉRIQUE ===================== */
function showTitle(){G.scene='title';G.mode='none';B.scene='village';const d=readSave();if(AU.ctx||1)playMusic('title');
  setBottom(h('div',{class:'panel c choice'},d&&h('button',{class:'btn big green',on:click(()=>startGame(true))},h('span','Continuer',h('small',`${(d.caught||[]).length} ami${(d.caught||[]).length>1?'s':''} · ${['g1','g2','g3'].filter(k=>(d.flags||{})[k]).length} carillon(s) · ${(MAPS[d.map]||MAPS.village).name}`))),
    h('button',{class:'btn big '+(d?'gold':'green'),on:click(async()=>{if(d){const ok=await screen(r=>h('div',{class:'panel c choice'},h('b',{class:'big'},'Commencer une nouvelle aventure ?'),h('p',{class:'lab c'},'Ta partie actuelle restera là tant que tu ne sauvegardes pas.'),btn('big coral',null,'Oui, tout recommencer',()=>r(1)),btn('big green',null,'Non, revenir',()=>r(0))),{back:()=>showTitle()});if(!ok)return showTitle()}startGame(false)})},h('span','Nouvelle partie')),
    h('div',{class:'parade'},[0,1,2,20,18,22].map(i=>spriteEl(i,42))),h('p',{class:'lab c'},'Clavier : flèches, Entrée, Échap · Aide dans Réglages')))}
function renderTitle(){const W=VW,H=VH,t=G.t;layoutBattle();B.scene='village';cx.drawImage(battleBg(),-12,0);
  for(const i of DUST){if(i>16)break;const x=((hash(i,1)*W*2-t*(.3+hash(i,2)*.3))%(W+20)+W+20)%(W+20)-10,y=((hash(i,3)*H+t*(.3+hash(i,4)*.3))%H);cx.fillStyle=i&1?'#ffc4da':'#ff9cc0';cx.fillRect(x|0,y|0,3,2)}
  const ids=H>230?[0,1,2,6,17,19]:[3,0,1,2,6,19,20],k=1,step=(W+90)/ids.length;ids.forEach((id,i)=>{const x=((i*step+t*.35)%(W+90))-76,y=H-24-(i%2)*15,hop=Math.abs(Math.sin(t/11+i*1.7))*6|0;cx.globalAlpha=.3;cx.drawImage(shadow(44),x+16|0,y-6);cx.globalAlpha=1;const c=creature(id,k,false,(t>>3)%4);cx.drawImage(c,x|0,y-c.height+4-hop)});}
function hudTitle(){const W=VW,H=VH,t=G.t;
  const fs=Math.min(W*.185,H*.3)|0,ly=H*(H>230?.3:.36),str='BROUHAHA';cx.font=`700 ${fs}px Pix,sans-serif`;cx.textAlign='left';cx.textBaseline='alphabetic';const w=[...str].map(c=>cx.measureText(c).width),tot=w.reduce((a,b)=>a+b);
  for(const pass of[0,1,2,3]){let x=(W-tot)/2;[...str].forEach((c,i)=>{const y=ly+Math.sin(t/16+i*.7)*3;cx.lineJoin='round';if(pass===0){cx.strokeStyle='#2b2147';cx.lineWidth=fs*.26;cx.strokeText(c,x,y+fs*.09)}else if(pass===1){cx.strokeStyle='#fff6e2';cx.lineWidth=fs*.13;cx.strokeText(c,x,y)}else if(pass===2){cx.fillStyle='#d8432f';cx.fillText(c,x,y+fs*.05)}else{const q=cx.createLinearGradient(0,y-fs*.7,0,y);q.addColorStop(0,'#ffe06a');q.addColorStop(.5,'#ffb03a');q.addColorStop(.51,'#ff8f3a');q.addColorStop(1,'#ff6a3a');cx.fillStyle=q;cx.fillText(c,x,y)}x+=w[i]})}
  const s='Écoute. Le monde a des choses à te dire.',z=Math.min(14,W/22)|0,sw=tw(s,z,1)+22;frame9((W-sw)/2,ly+fs*.24,sw,z+12,{fill:'#4a3a78',lit:'#6a58a0',low:'#3a2c62',trim:0});txt(s,W/2,ly+fs*.24+6,{size:z,b:1,align:'center',color:'#ffe9b8'})}
const CR={y:0,done:null};
function credits(){G.scene='credits';playMusic('victoire');setTimeout(()=>AU.playing==='victoire'&&playMusic('title'),12000);const L=['BROUHAHA','','Une aventure en pixels et en notes','','Dessins, musiques et cris','fabriqués ligne par ligne, en code','','Police « Jersey »','licence libre OFL','','Avec, dans le rôle du bruit :',...SP.map(s=>s.name),'','Et toi, dans le rôle de l’oreille.','','MERCI D’AVOIR ÉCOUTÉ'];CR.l=L;CR.y=0;
  return new Promise(r=>{CR.done=()=>{G.scene='world';r()};setBottom(h('div',{class:'panel c choice'},h('b',{class:'big'},'Le monde a retrouvé sa voix.'),h('p',{class:'lab c'},'L’aventure continue : il reste des Brouhas à rencontrer.'),h('button',{class:'btn big gold',on:click(()=>{const d=CR.done;CR.done=null;if(d)d()})},h('span','Reprendre'))),{back:null})})}
function renderCredits(){CR.y+=.45;cx.fillStyle='#241a48';cx.fillRect(0,0,VW,VH);for(let i=0;i<70;i++){cx.fillStyle=`rgba(255,244,214,${.3+.6*Math.abs(Math.sin(G.t/40+i))})`;cx.fillRect(hash(i,1)*VW|0,hash(i,2)*VH|0,1,1)}
  if(CR.y>CR.l.length*22+VH+30){const d=CR.done;CR.done=null;if(d)d()}}
function hudCredits(){
  CR.l.forEach((s,i)=>{const y=VH+20+i*22-CR.y;if(y<-20||y>VH+10)return;const id=SP.findIndex(q=>q.name===s);if(id>=0){const c=creature(id,.5,false,(G.t>>4)%4);cx.drawImage(c,VW/2-(i%2?100:-60)|0,y-14|0)}txt(s,VW/2,y,{size:i===0?22:13,b:i===0||id>=0,align:'center',color:i===0?'#ffd34d':'#fff2d8'})})}

/* ===================== BOUCLE ===================== */
async function startGame(load){auInit();await fadeTo(1,350);if(load&&loadGame()){}else{Object.assign(G,{team:[],box:[],bag:{capsule:0,baume:0,elixir:0,tisane:0,grelotor:0},money:120,seen:new Set(),caught:new Set(),flags:{},clock:8,safe:0});G.canAuto=!readSave();place('village',7,14,0)}
  G.scene='world';G.mode='dialog';warm();playMusic(musicFor(curMap()));G.banner={text:curMap().name,t:0};buildExplore(false);await fadeTo(0,350);
  if(!load){await say('Un matin comme les autres à Bourg-Herbette, le village le plus bruyant du monde.');await say('Mais aujourd’hui, en tendant bien l’oreille… il manque quelque chose.')}
  G.mode='explore';refreshExplore()}
function tick(){G.t++;if(!(G.scene==='world'&&G.mode==='explore'&&!DLG.active))IN.pending=null;
  if(G.scene==='world'){updateSky();updateNpcs();if(G.mode==='explore'&&!DLG.active)updateWorld()}
  if(G.scene==='battle')tickBattle();updateDlg();if(G.banner&&G.scene==='world')G.banner.t++;
  if(G.scene==='world'&&G.t%8===0){drawMini();const c=$('#clk');if(c)c.textContent=hhmm()}
  if(G.scene==='world'&&WX.rain>.6&&!curMap().indoor&&!curMap().dark&&G.t%900===0&&Math.random()<.5){SFX.thunder();G.flash=.5;setTimeout(()=>G.flash=0,90)}}
function drawWipe(){const t=G.fxT;if(t<.4){cx.fillStyle=`rgba(255,250,230,${Math.abs(Math.sin(t/.4*7.85))*.8})`;cx.fillRect(0,0,VW,VH);return}
  /* ondes sonores qui envahissent l'écran */
  const u=(t-.4)/.6,R0=Math.hypot(VW,VH)/2+10;cx.fillStyle='#1c1238';const n=9;for(let i=0;i<n;i++){const r=R0*(i+1)/n,w=R0/n*clamp(u*1.9-(i/n)*.8,0,1)+(u>=.98?2:0);if(w<=0)continue;cx.beginPath();cx.arc(VW/2,VH/2,r,0,6.284);cx.arc(VW/2,VH/2,Math.max(0,r-w),0,6.284,true);cx.fill()}}
function render(){cx=lo;cx.setTransform(1,0,0,1,0,0);cx.imageSmoothingEnabled=false;const sc=G.scene;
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
addEventListener('pagehide',()=>{if(G.scene==='world'&&G.mode==='explore')autosave()});
fit();showTitle();requestAnimationFrame(frame);
if(document.fonts&&document.fonts.load)Promise.all([document.fonts.load('500 12px Pix'),document.fonts.load('700 12px Pix')]).catch(()=>{});
window.__G=G;window.__B=B;
