/* ===================== RÈGLES ===================== */
const TYPES={Flore:'#4fae4a',Braise:'#ee6c34',Onde:'#3b8fe0',Éclair:'#e8ac1e',Roc:'#9a7f68',Vent:'#4fb8c8',Ombre:'#6a55a8',Neutre:'#8e889c'};
const EFF={Flore:{Onde:2,Roc:2,Flore:.5,Braise:.5,Vent:.5},Braise:{Flore:2,Onde:.5,Braise:.5,Roc:.5},Onde:{Braise:2,Roc:2,Flore:.5,Onde:.5},Éclair:{Onde:2,Vent:2,Flore:.5,Éclair:.5,Roc:.5},
 Roc:{Braise:2,Vent:2,Éclair:2,Roc:.5,Flore:.5},Vent:{Flore:2,Roc:.5,Éclair:.5},Ombre:{Ombre:2,Neutre:.5},Neutre:{Roc:.5,Ombre:.5}};
/* p puissance · acc précision · fx effet : brule/para/dodo (chance), drain, soin, stat ±, prio */
const MOVES={
 'Charge':{t:'Neutre',p:40,acc:100},'Coup de tête':{t:'Neutre',p:60,acc:95},'Morsure':{t:'Neutre',p:55,acc:100},'Griffade':{t:'Neutre',p:45,acc:100},'Picorage':{t:'Neutre',p:35,acc:100,fx:{prio:1}},
 'Berceuse':{t:'Neutre',p:0,acc:75,fx:{dodo:1}},'Cri strident':{t:'Neutre',p:0,acc:100,fx:{foe:['def',-1]}},'Échauffement':{t:'Neutre',p:0,acc:100,fx:{me:['atk',1]}},'Gros dodo':{t:'Neutre',p:0,acc:100,fx:{soin:.5}},
 'Fouet-liane':{t:'Flore',p:45,acc:100},'Spore-feuille':{t:'Flore',p:65,acc:95},'Piqûre':{t:'Flore',p:45,acc:100},'Vampigraine':{t:'Flore',p:50,acc:100,fx:{drain:.5}},'Chœur sylvestre':{t:'Flore',p:90,acc:90},
 'Étincelle':{t:'Braise',p:40,acc:100},'Flammèche':{t:'Braise',p:65,acc:95,fx:{brule:.2}},'Solo brûlant':{t:'Braise',p:90,acc:90,fx:{brule:.2}},
 'Bulle':{t:'Onde',p:40,acc:100},'Jet d’eau':{t:'Onde',p:65,acc:95},'Raz-de-chorale':{t:'Onde',p:90,acc:90},'Carapace':{t:'Onde',p:0,acc:100,fx:{me:['def',1]}},
 'Décharge':{t:'Éclair',p:50,acc:100,fx:{para:.15}},'Foudroiement':{t:'Éclair',p:80,acc:90,fx:{para:.2}},
 'Jet de galets':{t:'Roc',p:45,acc:95},'Éboulement':{t:'Roc',p:75,acc:90},'Rafale':{t:'Vent',p:50,acc:100},'Bourrasque':{t:'Vent',p:75,acc:95},
 'Murmure':{t:'Ombre',p:45,acc:100},'Chut !':{t:'Ombre',p:70,acc:95,fx:{foe:['atk',-1],ch:.3}},'Grand Silence':{t:'Ombre',p:85,acc:95},
};
const SP=[
 ['Feuillou','Flore',45,49,49,45,64,.45,'Son bourgeon capte le soleil. Il pousse mieux quand on lui parle.',[[1,'Charge'],[1,'Fouet-liane'],[6,'Spore-feuille'],[10,'Vampigraine'],[14,'Berceuse']],8,14],
 ['Braisillon','Braise',42,54,42,58,64,.45,'Sa flamme de crête s’attise quand il est ému. Attention aux câlins.',[[1,'Griffade'],[1,'Étincelle'],[6,'Flammèche'],[10,'Morsure'],[14,'Échauffement']],10,14],
 ['Gouttelin','Onde',50,46,52,42,64,.45,'Il rebondit dans les flaques et croit que la pluie est une fête.',[[1,'Charge'],[1,'Bulle'],[6,'Jet d’eau'],[10,'Carapace'],[14,'Coup de tête']],12,14],
 ['Plumette','Vent',40,45,40,56,50,.6,'Elle pépie dès l’aube. Personne ne sait ce qu’elle raconte.',[[1,'Picorage'],[1,'Charge'],[5,'Rafale'],[10,'Cri strident'],[15,'Bourrasque']],14,14],
 ['Mulotte','Neutre',48,52,44,48,50,.6,'Collectionne les cailloux brillants dans ses joues.',[[1,'Charge'],[1,'Griffade'],[5,'Morsure'],[9,'Échauffement'],[13,'Coup de tête'],[18,'Gros dodo']]],
 ['Bourdonette','Flore',38,50,38,62,58,.5,'Son bourdonnement apaise les herbes agitées.',[[1,'Piqûre'],[1,'Charge'],[6,'Fouet-liane'],[9,'Berceuse'],[12,'Spore-feuille'],[17,'Vampigraine']]],
 ['Éclabulle','Éclair',44,50,40,66,70,.35,'Crépite quand il est content. Évitez de le caresser par temps sec.',[[1,'Charge'],[1,'Décharge'],[8,'Cri strident'],[13,'Foudroiement']],15,18],
 ['Cailloux','Roc',55,58,70,25,66,.4,'Dort si longtemps que la mousse lui pousse sur le dos.',[[1,'Charge'],[1,'Jet de galets'],[8,'Coup de tête'],[12,'Gros dodo'],[16,'Éboulement']],16,20],
 ['Bosquelin','Flore',62,64,64,58,120,.2,'Ses bois fleurissent à la première note du printemps.',[[1,'Charge'],[1,'Fouet-liane'],[6,'Spore-feuille'],[10,'Vampigraine'],[14,'Berceuse'],[20,'Coup de tête']],9,24],
 ['Sylvacarme','Flore',84,84,82,68,190,.1,'Quand il chante, la forêt entière reprend le refrain.',[[1,'Fouet-liane'],[6,'Spore-feuille'],[10,'Vampigraine'],[14,'Berceuse'],[24,'Chœur sylvestre']]],
 ['Flambrillon','Braise',58,72,54,74,120,.2,'Il danse autour des feux de camp et ne s’arrête qu’à l’aube.',[[1,'Griffade'],[1,'Étincelle'],[6,'Flammèche'],[10,'Morsure'],[14,'Échauffement'],[20,'Coup de tête']],11,24],
 ['Brasonnerre','Braise',78,96,72,84,190,.1,'Son rugissement fait vibrer les vitres à trois villages de là.',[[1,'Étincelle'],[6,'Flammèche'],[10,'Morsure'],[14,'Échauffement'],[24,'Solo brûlant']]],
 ['Torrentin','Onde',66,62,68,56,120,.2,'Il fait des vocalises sous les cascades pour couvrir leur bruit.',[[1,'Charge'],[1,'Bulle'],[6,'Jet d’eau'],[10,'Carapace'],[14,'Coup de tête'],[20,'Morsure']],13,24],
 ['Maréchoral','Onde',90,82,88,62,190,.1,'Chef de chœur des marées. Même les vagues suivent sa mesure.',[[1,'Bulle'],[6,'Jet d’eau'],[10,'Carapace'],[14,'Coup de tête'],[24,'Raz-de-chorale']]],
 ['Sifflaile','Vent',64,66,54,82,120,.25,'Le vent dans ses plumes joue toujours la même mélodie.',[[1,'Picorage'],[1,'Charge'],[5,'Rafale'],[10,'Cri strident'],[15,'Bourrasque'],[20,'Échauffement']]],
 ['Tonnebulle','Éclair',66,76,58,86,140,.18,'Une boule de poils devenue nuage d’orage. Il gronde en dormant.',[[1,'Charge'],[1,'Décharge'],[8,'Cri strident'],[13,'Foudroiement'],[22,'Coup de tête']]],
 ['Rocambol','Roc',82,82,98,34,140,.18,'Le cristal de son ventre garde l’écho de tout ce qu’il a entendu.',[[1,'Charge'],[1,'Jet de galets'],[8,'Coup de tête'],[12,'Gros dodo'],[16,'Éboulement']]],
 ['Croassin','Onde',54,52,50,50,62,.5,'Sa gorge gonfle comme un ballon. Le record est de quatre minutes.',[[1,'Bulle'],[1,'Charge'],[7,'Berceuse'],[11,'Jet d’eau'],[17,'Coup de tête']]],
 ['Lucillon','Éclair',42,52,42,68,62,.45,'Les soirs d’été, ils clignotent tous en rythme.',[[1,'Charge'],[1,'Décharge'],[8,'Berceuse'],[12,'Murmure'],[16,'Foudroiement']]],
 ['Champitou','Flore',56,48,56,30,60,.5,'Tapote son chapeau pour appeler ses amis. Ça sonne creux.',[[1,'Charge'],[1,'Piqûre'],[7,'Vampigraine'],[10,'Berceuse'],[15,'Spore-feuille']]],
 ['Pincelot','Onde',50,62,64,38,64,.45,'Claque des pinces comme des castagnettes.',[[1,'Griffade'],[1,'Bulle'],[8,'Carapace'],[12,'Jet d’eau'],[16,'Éboulement']]],
 ['Échauve','Ombre',46,58,44,72,66,.45,'Se guide à la voix. Il connaît chaque recoin de la grotte par cœur.',[[1,'Murmure'],[1,'Morsure'],[9,'Rafale'],[14,'Cri strident'],[18,'Chut !']]],
 ['Chuchombre','Ombre',48,60,48,60,72,.35,'Répète tout bas les secrets qu’on croit garder pour soi.',[[1,'Murmure'],[1,'Charge'],[8,'Berceuse'],[13,'Chut !'],[20,'Grand Silence']]],
 ['Mutisse','Ombre',88,84,80,78,240,.05,'Il a avalé tous les sons du monde, faute d’en avoir un à lui.',[[1,'Murmure'],[1,'Chut !'],[1,'Morsure'],[24,'Grand Silence']]],
].map((a,id)=>({id,name:a[0],t:a[1],hp:a[2],atk:a[3],def:a[4],spd:a[5],xp:a[6],catch:a[7],desc:a[8],learn:a[9],evo:a[10],evoL:a[11]}));
const ITEMS={
 capsule:{n:'Grelot',ic:'grelot',d:'Son tintement invite un Brouha sauvage à devenir ton ami.',price:60,cap:1},
 grelotor:{n:'Grelot d’or',ic:'grelotor',d:'Un tintement si pur que presque aucun Brouha n’y résiste.',price:220,cap:2.1},
 baume:{n:'Baume',ic:'baume',d:'Rend 25 PV à un Brouha.',price:40,heal:25},
 elixir:{n:'Sirop de miel',ic:'elixir',d:'Rend 70 PV et soigne brûlure, paralysie et sommeil.',price:120,heal:70,cure:1},
 tisane:{n:'Tisane tonique',ic:'tisane',d:'Remet sur pied un Brouha K.O. avec la moitié de ses PV.',price:180,revive:.5},
};
const MAXLV=50,needXp=l=>l*12;
function calc(c){const s=SP[c.id],L=c.lvl,f=b=>Math.floor(2*b*L/100)+5;c.maxhp=Math.floor(2*s.hp*L/100)+L+10;c.atk=f(s.atk);c.def=f(s.def);c.spd=f(s.spd)}
function movesAt(id,lvl){return[...new Set(SP[id].learn.filter(x=>x[0]<=lvl).map(x=>x[1]))].slice(-4)}
function mkCreature(id,lvl){const c={id,lvl,xp:0,moves:movesAt(id,lvl)};calc(c);c.hp=c.maxhp;return c}
const cname=c=>SP[c.id].name;
const typeMul=(mt,dt)=>(EFF[mt]&&EFF[mt][dt])||1;

/* ===================== CARTES ===================== */
const MAPS={};
const SOLIDG=new Set(['~','#']),SOLIDO=new Set([...'TPYXBROLSUKHFNGV']);
class GMap{
 constructor(id,name,w,h_,base,o={}){Object.assign(this,{id,name,w,h:h_,warps:{},npcs:[],items:[],signs:{},houses:[],chunks:{},deco:[],indoor:false,music:'village',pal:'village',wild:null},o);this.g=Array.from({length:h_},()=>Array(w).fill(base));this.o=Array.from({length:h_},()=>Array(w).fill(''));this.rng=mulberry(seedOf(id)+(o.seed||0));MAPS[id]=this}
 in(x,y){return x>=0&&y>=0&&x<this.w&&y<this.h}
 tile(x,y){return this.g[clamp(y,0,this.h-1)][clamp(x,0,this.w-1)]}
 obj(x,y){return this.in(x,y)?this.o[y][x]:''}
 m(x,y){return MAT[this.tile(x,y)]}
 set(x,y,c,clear=true){if(this.in(x,y)){this.g[y][x]=c;if(clear)this.o[y][x]=''}}
 rect(x,y,w,h_,c){for(let j=y;j<y+h_;j++)for(let i=x;i<x+w;i++)this.set(i,j,c);return this}
 blob(cx,cy,rx,ry,c,only){for(let j=Math.floor(cy-ry);j<=cy+ry;j++)for(let i=Math.floor(cx-rx);i<=cx+rx;i++){const d=((i-cx)/rx)**2+((j-cy)/ry)**2;if(d<1-noise2(i/2,j/2,seedOf(this.id))*.25&&this.in(i,j)&&(!only||only.includes(this.g[j][i])))this.set(i,j,c)}return this}
 path(pts,w,c){for(let k=0;k<pts.length-1;k++){const[a,b]=pts[k],[d,e]=pts[k+1],n=Math.max(Math.abs(d-a),Math.abs(e-b))*2||1;for(let i=0;i<=n;i++){const x=a+(d-a)*i/n,y=b+(e-b)*i/n;for(let q=0;q<w;q++)for(let r=0;r<w;r++)this.set(Math.floor(x+q),Math.floor(y+r),c)}}return this}
 /* garantit un passage libre d'objets le long d'un tracé */
 clear(pts){for(let k=0;k<pts.length-1;k++){const[a,b]=pts[k],[d,e]=pts[k+1],n=Math.max(Math.abs(d-a),Math.abs(e-b))*2||1;for(let i=0;i<=n;i++)for(const q of[0,1])for(const r of[0,1]){const x=Math.floor(a+(d-a)*i/n+q),y=Math.floor(b+(e-b)*i/n+r);if(this.in(x,y)){this.o[y][x]='';if(SOLIDG.has(this.g[y][x]))this.g[y][x]='c'}}}return this}
 put(x,y,o){if(this.in(x,y))this.o[y][x]=o;return this}
 ring(n,f){for(let y=0;y<this.h;y++)for(let x=0;x<this.w;x++){const d=Math.min(x,y,this.w-1-x,this.h-1-y);if(d<n||d===n&&this.rng()<.45)this.o[y][x]=f(x,y)}return this}
 scatter(o,p,grounds,pred){for(let y=1;y<this.h-1;y++)for(let x=1;x<this.w-1;x++)if(!this.o[y][x]&&grounds.includes(this.g[y][x])&&this.rng()<p&&(!pred||pred(x,y)))this.o[y][x]=o;return this}
 house(id,x,y,w,doorDx,o,to,tx,ty){this.houses.push({id,x,y,w,door:doorDx,...o});for(let j=y-2;j<=y;j++)for(let i=x;i<x+w;i++){this.set(i,j,'.');this.o[j][i]='H'}
  const dx=x+doorDx;this.o[y][dx]='D';this.warp(dx,y,to,tx,ty,3);MAPS[to].warp(MAPS[to].door,MAPS[to].h-1,this.id,dx,y+1,0);this.set(dx,y+1,'=');return this}
 warp(x,y,to,tx,ty,dir){this.warps[x+','+y]={map:to,x:tx,y:ty,dir};return this}
 npc(o){this.npcs.push({dir:0,...o,hx:o.x,hy:o.y});return this}
 item(x,y,k,n=1){this.items.push({x,y,k,n,id:this.id+x+'_'+y});return this}
 sign(x,y,...t){this.o[y][x]='S';this.signs[x+','+y]=t;return this}
 solid(x,y){if(!this.in(x,y))return true;const o=this.o[y][x];return SOLIDG.has(this.g[y][x])||SOLIDO.has(o)||(this.indoor&&this.isFurn(x,y))}
 isFurn(x,y){const c=this.o[y][x];return c!==''&&c!=='D'}
}
function room(id,name,rows,o={}){const m=new GMap(id,name,rows[0].length,rows.length,'w',{indoor:true,music:'maison',...o});rows.forEach((r,y)=>[...r].forEach((c,x)=>{m.o[y][x]=c==='.'?'':c;if(c==='D')m.door=x}));return m}
room('home','Ta maison',['#############','#############','#kkf_.s_.k._#','#..........d#','#...........#','#..ht_h.....#','#...........#','#p.........p#','#...........#','######D######'],{rugs:[[7,4,4,3,'#c8506a']],deco:[['cadre',5],['fen',8],['horloge',10]]})
 .npc({x:8,y:4,dir:0,char:'mom',name:'Maman',talk:'mom'});
room('center','Refuge des Brouhas',['#############','#############','#kp..m_..pkk#','#...........#','#..ccccccc..#','#...........#','#h.........h#','#...........#','#p.........p#','######D######'],{floor:'carreau',fcol:'#ffc4b0',wallc:'#ffe4d4',rugs:[[4,6,5,2,'#3fa8a0']],deco:[['fen',3],['notes',8],['fen',10]]})
 .npc({x:6,y:3,dir:0,char:'nurse',name:'Soigneuse Flora',talk:'nurse',fixed:1});
room('lab','Laboratoire',['#############','#############','#kkl_.k.l_kk#','#...........#','#...........#','#.l_.....g..#','#...........#','#...........#','#p.........p#','######D######'],{floor:'carreau',fcol:'#b8d8d0',wallc:'#dcecdc',rugs:[[5,5,3,3,'#4a78c8']],deco:[['fen',2],['carte',5],['fen',9]]})
 .npc({x:6,y:4,dir:0,char:'prof',name:'Prof. Mirabelle',talk:'prof',fixed:1});
room('library','Bibliothèque',['###############','###############','#kkkkkk.kkkkkk#','#.............#','#.............#','#kkkk.....kkkk#','#.............#','#...ht_h......#','#kkkk.....kkkk#','#.............#','#######D#######'],{wallc:'#e6d8f0',rugs:[[5,3,5,3,'#7a4aa8']],deco:[['fen',7],['horloge',3],['cadre',11]]})
 .npc({x:7,y:3,dir:0,char:'biblio',name:'Ondine, bibliothécaire',talk:'biblio',fixed:1});
room('shop','Bazar des Échos',['#############','#############','#eee.kbb.eee#','#...........#','#...ccccc...#','#...........#','#ee.......ee#','#...........#','#p.........p#','######D######'],{wallc:'#fbe8b8',rugs:[[4,6,5,2,'#e08a3a']],deco:[['fen',4],['cadre',8]]})
 .npc({x:6,y:3,dir:0,char:'vendeur',name:'Marcel, marchand',talk:'shop',fixed:1});
room('voisin','Maison de Léo et Maëlle',['#############','#############','#k.o_..s_.k_#','#..........d#','#...........#','#.ht_h......#','#...........#','#p.........p#','#...........#','######D######'],{wallc:'#d8ecf4',rugs:[[6,4,4,3,'#4fa088']],deco:[['fen',2],['notes',6],['cadre',9]]})
 .npc({x:4,y:4,dir:0,char:'old',name:'Papi Gontran',talk:'papi'});

(function village(){const m=new GMap('village','Bourg-Herbette',44,36,'.',{amb:'petals'}),R_=m.rng;
 m.wild={r:[[3,34,3],[4,34,3],[5,16,2],[6,6,3]],rate:.12};
 m.ring(2,()=>R_()<.3?'P':'T');
 m.path([[2,18],[43,18]],2,'=').path([[21,0],[21,17]],2,'=').path([[7,13],[7,18]],1,'=').path([[14,13],[14,18]],1,'=').path([[29,13],[29,18]],1,'=').path([[36,13],[36,18]],1,'=').path([[21,19],[21,28]],2,'=').path([[14,28],[32,28]],1,'=').path([[14,27],[14,28]],1,'=').path([[32,27],[32,28]],1,'=');
 m.rect(17,15,10,8,'q');for(const[x,y]of[[17,15],[26,15],[17,22],[26,22]])m.set(x,y,'.');
 m.rect(0,18,2,2,'.').blob(6.5,27,4.6,3.6,'~').rect(0,17,2,4,'.');for(let y=16;y<22;y++)for(let x=0;x<2;x++)m.o[y][x]='T';
 m.blob(7,5.5,4.6,2.6,',').blob(35,6,6,3,',').blob(36,30,5.6,3,',').blob(20,32,5.4,1.8,',');
 m.house('home',5,12,5,2,{roof:'#4a78d0',win:[0,3.6],chim:3.6,sign:'note',scol:'#ff8fa8'},'home',6,8);
 m.house('center',12,12,5,2,{roof:'#e0564a',win:[0,3.7],sign:'coeur',scol:'#ff6f7a',wall:'#fff0e2',style:'bois'},'center',6,8);
 m.house('library',27,12,5,2,{roof:'#8a5cc0',win:[0,3.7],sign:'livre',scol:'#6a4ab0',wall:'#e8dcc8',style:'pierre'},'library',7,9);
 m.house('lab',34,12,5,2,{roof:'#3fa062',win:[0,3.7],sign:'fiole',scol:'#3a8a9a',wall:'#eef2ee',style:'bois',flat:1},'lab',6,8);
 m.house('shop',12,26,5,2,{roof:'#efa02e',win:[0,3.7],sign:'sac',scol:'#d8743a',chim:.6},'shop',6,8);
 m.house('voisin',30,26,5,2,{roof:'#3f9aa8',win:[0,3.7],chim:3.8,wall:'#fbe6d0'},'voisin',6,8);
 for(let y=17;y<=19;y++)for(let x=20;x<=22;x++)m.o[y][x]='H';m.fount=[20,19];
 for(const[x,y]of[[17,16],[26,16],[17,21],[26,21],[10,17],[33,17],[20,26],[24,8],[40,17]])m.put(x,y,'L');
 for(const[x,y]of[[18,14],[25,14],[18,23],[25,23],[11,9],[3,15],[40,14],[9,22]])m.put(x,y,'C');
 for(const x of[4,5,9,10])m.put(x,14,'F');for(const x of[33,34,38,39])m.put(x,14,'F');for(const x of[10,11,17,18])m.put(x,28,'B');
 m.put(35,28,'B').put(36,28,'B').put(11,30,'U');
 m.sign(23,14,'BOURG-HERBETTE','« Ici, les herbes sont hautes et les Brouhas encore plus bruyants. »').sign(23,4,'↑ Bois Murmure','Prêtez l’oreille : les arbres aussi.').sign(39,20,'→ Lac Écho','Criez votre nom. Il vous répondra.');
 m.scatter('f',.07,'.').scatter('B',.018,'.',(x,y)=>y>21||y<9).scatter('T',.02,'.',(x,y)=>(y<9||y>29)&&x>3&&x<40);
 m.npc({x:10,y:20,dir:2,char:'kid',name:'Léo',talk:'leo'}).npc({x:28,y:21,dir:1,char:'girl',name:'Maëlle',talk:'maelle'}).npc({x:38,y:18,dir:1,char:'zoe',name:'Zoé',talk:'zoe1',fixed:1,trainer:1,sight:0});
 m.warp(21,0,'bois',17,44,3).warp(22,0,'bois',18,44,3).warp(43,18,'lac',1,17,2).warp(43,19,'lac',1,18,2);
 m.item(4,24,'baume',2).item(40,33,'capsule',2).item(41,4,'page').item(24,31,'elixir')})();

(function bois(){const m=new GMap('bois','Bois Murmure',36,46,'d',{pal:'bois',music:'bois',amb:'fireflies',canopy:1}),r=m.rng;
 m.wild={r:[[5,20,6],[19,26,6],[18,22,7],[4,14,6],[22,8,8],[0,4,7]],rate:.12};
 for(let y=0;y<46;y++)for(let x=0;x<36;x++)m.o[y][x]=noise2(x/4,y/4,3)>.55?'P':'T';
 const p=[[17,45],[17,39],[10,36],[8,30],[14,26],[23,25],[27,20],[24,14],[16,12],[12,8],[17,4],[17,0]];
 m.path(p,3,'d');m.path(p.map(a=>[a[0]+.5,a[1]+.5]),2,'=');
 m.blob(9,33,6,5,'.').blob(26,27,6,4,'.').blob(24,17,6.5,5,'.').blob(13,10,7,4.6,'.').blob(28,38,5.5,5,'.').blob(19,41,6,3,'.').blob(7,20,4.4,4,'.').path([[21,40],[28,38]],2,'.').path([[8,26],[7,20]],2,'.').path([[7,19],[11,11]],2,'.');
 m.path(p.map(a=>[a[0]+.5,a[1]+.5]),2,'=');
 m.blob(28,28.5,3.8,2,',').blob(6,34.5,2.6,2.6,',').blob(27,38.5,3.6,3,',').blob(21,16.4,2.4,2.2,',','.').blob(9,10.6,2.6,1.9,',','.').blob(7,20,2.8,2.4,',','.').blob(28.4,19.4,1.8,2.4,'~','.');
 m.scatter('f',.05,'.').scatter('u',.05,'.d').scatter('B',.03,'.').scatter('U',.012,'.');
 m.warp(17,45,'village',21,1,0).warp(18,45,'village',22,1,0).warp(19,45,'village',22,1,0);
 for(const x of[17,18,19]){m.set(x,45,'=');m.set(x,44,'=')}for(const x of[17,18]){m.set(x,0,'=');m.set(x,1,'=');m.warp(x,0,'crete',x-1,34,3)}
 m.npc({x:11,y:33,dir:1,char:'rando',name:'Basile',trainer:1,sight:4,team:[[4,5],[19,6]],prize:60,talk:['Un promeneur ! Tu entends ce bruissement ? C’est mon équipe !'],lose:'Le bois murmure que tu es doué…',after:['Les Champitous sortent après la pluie. Tapote un tronc, tu verras.']})
  .npc({x:20,y:24,dir:0,char:'kid',name:'Nino',trainer:1,sight:4,team:[[5,7],[3,7]],prize:70,talk:['Hé ! Ici c’est MON coin à Bourdonettes !'],lose:'Bzzz… perdu.',after:['Quand la jauge de Vacarme est pleine, lâche tout. Ça décoiffe !']})
  .npc({x:16,y:9,dir:0,char:'severin',name:'Séverin, gardien du Bois',trainer:1,sight:0,talk:'g1'})
  .npc({x:17,y:5,dir:0,char:'old',name:'Garde-barrière',talk:'gate',fixed:1,gate:1});
 m.item(30,40,'page').item(5,18,'grelotor').item(30,25,'capsule',3).item(6,37,'baume',2).item(11,7,'tisane');
 m.sign(20,43,'BOIS MURMURE','Le gardien Séverin veille au nord. Marchez doucement.')})();

(function lac(){const m=new GMap('lac','Lac Écho',50,38,'.',{pal:'lac',music:'lac',amb:'gulls'}),r=m.rng;
 m.wild={r:[[17,28,10],[20,22,10],[3,18,10],[6,12,11],[2,4,10]],rate:.12};
 m.ring(2,(x,y)=>x>30?'Y':r()<.4?'P':'T');
 m.blob(27,19,18,13.5,'s').blob(27,19,15.4,11,'~').blob(27,19,4.6,3.4,'s').blob(27,18.8,2.6,1.8,'.');
 m.path([[0,17],[7,17],[9,12],[14,6],[27,4],[40,6]],2,'=').path([[8,17],[9,26],[16,33],[30,34],[42,31]],2,'=');
 m.rect(26,29,2,4,'s').rect(26,21,2,10,'b');m.rect(9,18,3,2,'s').rect(11,18,5,2,'b');
 m.blob(6,8,3.4,3.4,',').blob(20,3.8,4,1.6,',').blob(43,12,3,5,',').blob(8,32,4,2.6,',').blob(38,34,5,1.6,',').blob(44,26,2.6,4,',');
 for(let y=16;y<20;y++)for(let x=0;x<3;x++){m.o[y][x]='';}for(const y of[17,18]){m.set(0,y,'=');m.set(1,y,'=');m.set(2,y,'=');m.warp(0,y,'village',42,y+1,1)}
 for(const y of[16,19])for(const x of[0,1])m.o[y][x]='T';
 m.scatter('f',.05,'.').scatter('Y',.05,'s',(x,y)=>Math.hypot((x-27)/17,(y-19)/12.4)>.99).scatter('O',.02,'s',(x,y)=>x<20||x>34).scatter('B',.02,'.').scatter('T',.03,'.',(x,y)=>(x<8||x>42)&&(y<14||y>24));
 m.put(25,29,'L').put(28,29,'L').put(5,16,'L').put(6,20,'L').put(26,17,'C').put(28,18,'f');
 m.npc({x:14,y:13,dir:3,char:'nageur',name:'Timéo',trainer:1,sight:4,team:[[17,10],[20,10]],prize:110,talk:['L’eau est bonne ! Tu viens faire des vagues ?'],lose:'Plouf…',after:['Coraline attend sur l’île. Prends le ponton au sud.']})
  .npc({x:20,y:32,dir:1,char:'rando',name:'Lise',trainer:1,sight:4,team:[[3,11],[18,11],[6,11]],prize:130,talk:['Crie quelque chose au lac ! … Bon, combattons plutôt.'],lose:'… plutôt… plutôt… plutôt…',after:['L’écho garde tout. Même les bêtises.']})
  .npc({x:41,y:29,dir:1,char:'nageur',name:'Oskar',trainer:1,sight:4,team:[[20,12],[17,12]],prize:130,talk:['Clac clac ! Mes Pincelots tiennent le tempo !'],lose:'Contretemps !',after:['La plage de l’est est la plus tranquille.']})
  .npc({x:27,y:18,dir:0,char:'coraline',name:'Coraline, gardienne du Lac',trainer:1,sight:0,talk:'g2'});
 m.item(15,18,'page').item(45,9,'elixir').item(4,34,'grelotor').item(40,20,'capsule',3).item(24,3,'tisane').item(47,33,'baume',3);
 m.sign(7,15,'LAC ÉCHO','La gardienne Coraline vit sur l’île. Accès par le ponton sud.')})();

(function crete(){const m=new GMap('crete','Crête Tonnerre',36,38,'#',{pal:'crete',music:'crete',amb:'wind'}),r=m.rng;
 m.wild={r:[[7,28,15],[14,14,16],[3,14,14],[6,18,15],[4,14,15],[1,4,14]],rate:.12};
 const p=[[16,37],[16,31],[8,28],[6,21],[14,18],[25,20],[29,14],[24,8],[16,8],[16,4]];
 m.path(p,4,'r');m.blob(9,28,5,3.4,'r').blob(8,21,5,3.6,'r').blob(26,20,6,4,'r').blob(28,12,4.6,4,'r').blob(17,8.4,7,3.4,'r').blob(24,31,6.4,4,'r').path([[18,32],[24,31]],3,'r').blob(16,33,4,3,'r').path([[8,14],[8,20]],3,'r').blob(8,12,3.6,3,'r');
 m.blob(10,29.4,3,2,',','r').blob(6.5,20,2.4,2,',','r').blob(26,18,3.4,1.9,',','r').blob(25,32.4,3.8,2,',','r').blob(29.5,12,2,2.6,',','r').blob(23,22.6,2.6,1.4,'.','r').blob(13,9.8,2.4,1.4,'.','r').blob(8,12,2,1.6,'~','r');
 m.path([[16.5,37],[16.5,31],[8.5,28.5],[7.5,22],[14.5,19],[25,21],[29,14],[24,9],[16.5,9],[16.5,4]],2,'=');
 for(const x of[15,16,17]){m.set(x,36,'=');m.set(x,37,'=');m.warp(x,37,'bois',x===15?17:x+1>18?18:x+1,1,0)}
 m.set(16,3,'c');m.set(17,3,'c');m.set(16,2,'c');m.set(17,2,'c');m.warp(16,2,'grotte',15,33,3).warp(17,2,'grotte',16,33,3);m.cave=[16,3];
 m.scatter('P',.16,'#',(x,y)=>[[1,0],[-1,0],[0,1],[0,-1],[0,2],[0,-2],[1,1],[-1,1]].every(([a,b])=>m.tile(x+a,y+b)==='#')).scatter('O',.05,'r').scatter('X',.03,'r').scatter('f',.12,'.').scatter('K',.008,'r');
 for(const[x,y]of[[16,5],[17,5],[16,4],[17,4],[15,5],[18,5]])m.o[y][x]='';
 m.put(14,7,'L').put(20,7,'L');
 m.npc({x:7,y:25,dir:0,char:'mineur',name:'Gaspard',trainer:1,sight:4,team:[[7,15],[7,16]],prize:180,talk:['Halte ! Mes cailloux ont faim de bagarre !'],lose:'On s’est fait casser les cailloux.',after:['Le tonnerre vient de la grotte… enfin, il venait. Plus un bruit depuis hier.']})
  .npc({x:20,y:21,dir:1,char:'rando',name:'Odile',trainer:1,sight:4,team:[[14,17],[18,16]],prize:190,talk:['Là-haut le vent chante ! Écoute mon équipe !'],lose:'Envolée, ma victoire.',after:['Un sirop de miel guérit tout. Marcel en vend au village.']})
  .npc({x:28,y:16,dir:0,char:'zoe',name:'Zoé',talk:'zoe2',trainer:1,sight:3,fixed:1})
  .npc({x:18,y:6,dir:0,char:'ignace',name:'Ignace, gardien de la Crête',trainer:1,sight:0,talk:'g3',fixed:1})
  .npc({x:16,y:4,dir:0,char:'mineur',name:'Mineur inquiet',talk:'gate3',gate:3,fixed:1}).npc({x:17,y:4,dir:0,char:'mineur',name:'Mineur muet',talk:'gate3',gate:3,fixed:1});
 m.item(27,33,'elixir',2).item(10,12,'grelotor',2).item(31,10,'tisane').item(4,29,'baume',3).item(22,29,'capsule',4);
 m.sign(19,34,'CRÊTE TONNERRE','Attention aux chutes de pierres et aux chanteurs.')})();

(function grotte(){const m=new GMap('grotte','Grotte du Silence',34,36,'#',{pal:'grotte',music:'grotte',dark:1,amb:'spores'}),r=m.rng;
 m.wild={r:[[21,34,20],[22,24,20],[7,22,19],[16,5,21]],rate:.055,floor:'c'};
 m.path([[15,35],[15,29],[7,27],[5,20],[12,16],[24,18],[28,24],[23,29]],3,'c').path([[24,18],[27,11],[18,9]],3,'c').blob(8,27,4.6,3,'c').blob(7,19,4.6,3.6,'c').blob(25,18,5,3.4,'c').blob(27,26,4,3.6,'c').blob(17,7,7,4.4,'c').blob(15,31,4,2.6,'c');
 m.blob(12,28.4,1.8,1.4,'~','c').blob(28,17.5,1.8,1.8,'~','c').blob(4.6,17,1.6,2,'~','c');
 for(const x of[15,16,17]){m.set(x,34,'c');m.set(x,35,'c');m.warp(x,35,'crete',x===15?16:17,3,0)}
 m.scatter('K',.05,'c').scatter('O',.04,'c').scatter('u',.02,'c');for(const y of[29,30,31,32,33,34])for(const x of[15,16,17])m.o[y][x]='';
 m.clear([[15,34],[15.5,30],[8,28],[6,21],[13,17],[25,19],[28,12],[19,10]]);for(let y=5;y<=12;y++)for(let x=14;x<=20;x++)m.o[y][x]='';for(const[x,y]of[[12,6],[22,6],[13,4],[21,4]])if(!m.solid(x,y))m.put(x,y,'K');
 m.npc({x:10,y:22,dir:2,char:'mineur',name:'Berthe',trainer:1,sight:4,team:[[21,20],[7,20],[16,21]],prize:260,talk:['… (elle articule en silence, puis lance un grelot)'],lose:'… !',after:['Oh ! Ma voix est revenue ! Merci !']})
  .npc({x:17,y:6,dir:0,crea:23,name:'Mutisse',talk:'boss',fixed:1,boss:1});
 m.item(28,27,'elixir',2).item(4,22,'tisane').item(29,20,'grelotor').item(24,30,'baume',4)})();

/* replace personnages et objets mal posés sur la case accessible la plus proche */
for(const m of Object.values(MAPS)){if(m.indoor)continue;
  const seen=new Set(),st=[Object.keys(m.warps)[0].split(',').map(Number)];
  while(st.length){const[x,y]=st.pop(),k=x+','+y;if(seen.has(k)||m.solid(x,y))continue;seen.add(k);st.push([x+1,y],[x-1,y],[x,y+1],[x,y-1])}
  const used=new Set(Object.keys(m.warps));
  for(const o of[...m.npcs.filter(n=>!n.gate&&!n.boss),...m.items]){let b=null,bd=1e9;if(seen.has(o.x+','+o.y)&&!used.has(o.x+','+o.y)){used.add(o.x+','+o.y);continue}
    for(const k of seen){if(used.has(k))continue;const[x,y]=k.split(',').map(Number),d=(x-o.x)**2+(y-o.y)**2;if(d<bd){bd=d;b=[x,y]}}
    [o.x,o.y]=b;if('hx'in o){o.hx=o.x;o.hy=o.y}used.add(b+'')}
  for(const n of m.npcs)m.o[n.y][n.x]=''}
