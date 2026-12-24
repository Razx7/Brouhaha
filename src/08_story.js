/* ===================== HISTOIRE ===================== */
const gain=async(k,n)=>{if(k==='money')G.money+=n;else G.bag[k]=(G.bag[k]||0)+n;SFX.fanfare();await say(k==='money'?`Tu reçois ${n} ♪ !`:`Tu reçois ${n} × ${ITEMS[k].n} !`)};
function questMark(n){const f=G.flags;return n.talk==='mom'&&!f.momGift||n.talk==='prof'&&!f.starter||n.talk==='g1'&&!f.g1||n.talk==='g2'&&!f.g2||n.talk==='g3'&&!f.g3||n.talk==='boss'||n.talk==='zoe1'&&f.starter&&!beaten(n)||n.talk==='zoe2'&&!beaten(n)||n.talk==='papi'&&!f.papi&&G.caught.has(19)||n.talk==='maelle'&&!f.maelle&&(G.caught.has(6)||G.caught.has(15))||n.talk==='biblio'&&!f.pagesOk&&pages()===3}
const PAGES=()=>Object.values(MAPS).flatMap(m=>m.items).filter(i=>i.k==='page');
const pages=()=>PAGES().filter(i=>G.flags['i_'+i.id]).length;
function currentGoal(){const f=G.flags;
  if(!f.momGift&&!f.starter)return'Parle à Maman, dans la maison au toit bleu.';if(!f.starter)return'Va au laboratoire (toit vert) voir la Prof. Mirabelle.';
  if(!f.g1)return'Bois Murmure, au nord : affronte le gardien Séverin.';if(!f.g2)return'Lac Écho, à l’est : rejoins Coraline sur son île.';
  if(!f.g3)return'Crête Tonnerre, au nord du bois : défie Ignace.';if(!f.fin)return'Entre dans la Grotte du Silence, au sommet de la crête.';
  return G.caught.size<SP.length?`Complète ton Brouhadex (${G.caught.size}/${SP.length}).`:'Brouhadex complet ! Tu es la meilleure oreille du village.'}
const QUESTS=()=>{const f=G.flags,c=G.caught;return[
  ['Le premier partenaire','Choisir un Brouha au laboratoire.',f.starter?1:0],
  ['Les trois carillons','Vaincre les gardiens du Bois, du Lac et de la Crête.',badges()/3],
  ['Le Grand Silence','Découvrir ce qui vole les sons du monde.',f.fin?1:0],
  ['La partition perdue','Rapporter 3 pages à la bibliothèque.',f.pagesOk?1:pages()/3*.99],
  ['Le chapeau de Papi','Montrer un Champitou à Papi Gontran.',f.papi?1:0],
  ['Boule d’étincelles','Montrer un Éclabulle à Maëlle.',f.maelle?1:0],
  ['Brouhadex complet',`Se lier avec les ${SP.length} espèces.`,c.size/SP.length]]};
async function interact(){const p=G.p,m=curMap(),[dx,dy]=DIRV[p.dir],x=p.x+dx,y=p.y+dy,o=m.obj(x,y);
  let n=npcAt(x,y);if(!n&&o==='c')n=npcAt(x+dx,y+dy);if(n&&n.mv)return;
  if(n){G.mode='dialog';IN.stack=[];return runTalk(n)}
  const it=itemAt(x,y);if(it){G.mode='dialog';G.flags['i_'+it.id]=1;SFX.bell(1.2);if(it.k==='page'){SFX.fanfare();await say(`Une page de partition couverte de notes ! (${pages()}/3)`);if(pages()===3)await say('Les trois pages sont réunies. Ondine, à la bibliothèque, saura les lire.')}else{G.bag[it.k]=(G.bag[it.k]||0)+it.n;await say(`Tu trouves ${it.n} × ${ITEMS[it.k].n} !`)}G.mode='explore';refreshExplore();return}
  const f=G.fol,lead=G.team.find(c=>c.hp>0);
  if(lead&&f.on&&f.x===x&&f.y===y){G.mode='dialog';f.dir=OPP[p.dir];cry(lead.id);f.emo=90;f.ek=pick(['♥','♪','♥']);await say(pick([`${cname(lead)} se frotte contre ta jambe.`,`${cname(lead)} fredonne un petit air.`,`${cname(lead)} tourne sur lui-même, tout content !`,lead.hp<lead.maxhp*.4?`${cname(lead)} a l’air fatigué…`:`${cname(lead)} bondit d’impatience !`]));G.mode='explore';refreshExplore();return}
  const sg=m.signs[x+','+y],T={k:['« Comment parler à un Brouha sans crier », tome 3. Très corné.','« Les hautes herbes : mode d’emploi ». Il manque la page 12.','Un manuel d’élevage plein de taches de confiture.','« Le Grand Silence, mythe ou réalité ? » Quelqu’un a souligné « réalité ».','Un recueil de berceuses. Tu bâilles rien qu’en l’ouvrant.'],d:['Un lit douillet… mais tu n’as pas sommeil !'],p:['Une plante en pleine forme. On doit lui chanter des chansons.'],t:['La table est mise. Ça sent le pain chaud.'],m:['Le grand carillon de soin ronronne doucement.'],f:['Le feu crépite en rythme.'],s:['Une soupe mijote. Bloup… bloup… bloup.'],l:['Des fioles étiquetées « rire », « éternuement » et « ne pas secouer ».'],g:['Le globe grince. Bourg-Herbette est entouré au crayon rouge.'],o:['Tu joues trois notes. Le voisinage s’en souviendra.'],e:['Des grelots, des baumes, des sirops : tout brille.'],K:['Le cristal vibre sous tes doigts. Il garde l’écho d’une voix.'],H:G.map==='village'&&Math.abs(x-21)<=1&&y>=17&&y<=19?['La fontaine du Grelot d’Or. On dit qu’elle sonne quand un ami arrive.']:null};
  if(o==='o'){seq([pick(['C5','D5','E5']),pick(['G5','A5']),pick(['C6','E6'])],.16,'triangle',.14)}
  const lines=sg||(T[o]&&[pick(T[o])]);if(!lines)return;G.mode='dialog';IN.stack=[];await sayAll(lines,sg?{name:'Panneau'}:{});G.mode='explore';refreshExplore()}
async function runTalk(n){n.talking=true;if(n.char)n.dir=OPP[G.p.dir];try{await talk(n)}finally{n.talking=false;hideDlg()}if(G.scene==='world'){G.mode='explore';refreshExplore()}}
async function healAll(){playMusicOnce();SFX.heal();await animate(900,t=>{G.flash=Math.sin(t*Math.PI)*.8});G.flash=0;for(const c of G.team){c.hp=c.maxhp;c.st=null}autosave();refreshExplore()}
function playMusicOnce(){}
async function duel(n,team,o={}){const w=await startTrainer(n,team,o);if(w)G.flags[tkey(n)]=1;return w}
async function talk(n){const f=G.flags,o={name:n.name,char:n.char};
  if(n.trainer&&n.team){if(beaten(n)||!G.team.some(c=>c.hp>0))return sayAll(beaten(n)?n.after:['Reviens avec un Brouha en forme !'],o);await sayAll(n.talk,o);await duel(n,n.team,{prize:n.prize,lose:n.lose});return}
  switch(n.talk){
  case'mom':if(!f.momGift){f.momGift=1;await sayAll(['Ah, te voilà ! La Prof. Mirabelle t’attend au laboratoire : la maison au toit vert, à l’est du village.','Tiens, prends ça pour la route.'],o);G.bag.capsule+=5;G.bag.baume+=3;SFX.fanfare();await say('Tu reçois 5 grelots et 3 baumes !');await say('Et n’entre pas dans les hautes herbes sans compagnon, c’est dangereux !',o);return}
   if(G.team.some(c=>c.hp<c.maxhp||c.st)){await say('Oh là là, tes Brouhas sont fatigués ! Viens, je m’en occupe.',o);await healAll();return say('Voilà, tout le monde est en pleine forme !',o)}
   return say(f.g3&&!f.fin?'Le village est si calme… Même la bouilloire ne siffle plus. Fais attention à toi.':f.fin?'Écoute-moi ce raffut ! Je suis tellement fière de toi.':pick(['Fais attention dehors, et reviens manger !','Tu as de la chance d’avoir de si bons compagnons.']),o);
  case'nurse':{await say('Bienvenue au Refuge ! Ici, tous les Brouhas sont dorlotés.',o);const r=await askChoice('Que puis-je faire pour toi ?',['Soigner mon équipe','Voir le Refuge','Rien, merci'],o);
   if(r===0){await say('Au son du grand carillon… et hop !',o);await healAll();await say('Voilà ! Ils pètent la forme. À bientôt !',o)}else if(r===1)await boxScreen();else await say('Reviens quand tu veux.',o);return}
  case'prof':return talkProf(n,o);
  case'shop':{await say('Bienvenue au Bazar des Échos ! Regarde, écoute, choisis.',o);await shopScreen();return say('Reviens faire du bruit quand tu veux !',o)}
  case'biblio':if(!f.biblio){f.biblio=1;await sayAll(['Chut… Bienvenue. Enfin, « chut » : c’est une vieille habitude.','On raconte qu’une partition ancienne peut rendre sa voix à qui l’a perdue. Hélas, ses trois pages se sont envolées.','Une est restée au village, une autre est au Bois Murmure, la dernière au Lac Écho. Tu me les rapportes ?'],o);return}
   if(!f.pagesOk&&pages()===3){f.pagesOk=1;await sayAll(['Tu les as toutes ! Voyons… do, la, fa, sol… C’est magnifique.'],o);seq(['C5','E5','G5','A5','G5','E5','F5','A5','C6','B5','C6'],.22,'triangle',.14);await sleep(2600);await say('Je te l’ai recopiée. Joue-la si quelqu’un, un jour, ne sait plus chanter.',o);await gain('grelotor',3);await gain('money',400);return}
   return say(f.pagesOk?'La partition est en sécurité. Et dans ton cœur aussi, j’espère.':`Il te manque ${3-pages()} page${pages()<2?'s':''}. Ouvre l’œil… et l’oreille.`,o);
  case'papi':if(!f.papi){if(G.caught.has(19)){f.papi=1;await sayAll(['Un Champitou ! Toc toc… Ha ! Le même son creux que dans mon enfance.','Tiens, c’est pour toi. Tu m’as rajeuni de soixante ans.'],o);return gain('elixir',3)}return sayAll(['Affaiblis un Brouha avant de lancer ton grelot : ça marche bien mieux.','Dis… il paraît que des Champitous poussent au Bois Murmure. J’aimerais tant en revoir un.'],o)}return say('Toc toc ! Ha ha ! Quel son merveilleux.',o);
  case'leo':return sayAll(f.g3&&!f.fin?['… … …','(Léo ouvre la bouche, mais aucun son n’en sort.)']:f.fin?['OUAAAIS ! J’AI RETROUVÉ MA VOIX ! TU M’ENTENDS ? HÉÉÉ !']:['Les hautes herbes, c’est là que vivent les Brouhas !','Au combat, écoute le tempo : appuie sur A quand l’anneau touche le cercle, ton attaque fera plus mal.'],o);
  case'maelle':if(!f.maelle&&(G.caught.has(6)||G.caught.has(15))){f.maelle=1;await sayAll(['Il crépite ! Il CRÉPITE ! Regarde, mes cheveux se dressent !','Merci de me l’avoir montré. Prends ça, je l’ai trouvé dans la fontaine.'],o);return gain('grelotor',2)}return sayAll(f.maelle?['Quand je serai grande, j’aurai un Tonnebulle. Et un paratonnerre.']:['J’ai entendu un Éclabulle crépiter dans les hautes herbes…','Si tu en attrapes un, tu viens me le montrer ? Promis ?'],o);
  case'zoe1':{if(!f.starter)return say('Je file au labo dès que tu as fini. Moi, c’est Zoé, et je serai la voix la plus forte de la région !',o);if(beaten(n))return say('Je m’entraîne. La prochaine fois, je couvrirai ta voix !',o);
   await sayAll(['Alors, tu as choisi ton partenaire ? Moi aussi !','On va voir lequel chante le plus fort !'],o);const id=G.team[0]?({0:1,8:1,9:1,1:2,10:2,11:2,2:0,12:0,13:0}[G.flags.first]??1):1;f.zoe=id;const w=await duel(n,[[id,5]],{prize:80,lose:'Pas mal… pour un début !'});if(w)await say('Il y a deux gardiens tout près : Séverin au Bois, Coraline au Lac. Le premier aux trois carillons a gagné !',o);return}
  case'zoe2':{if(beaten(n))return say('Va jusqu’au sommet. Quelque chose cloche là-haut… et je n’aime pas ça.',o);await sayAll(['Te revoilà ! J’ai grimpé toute la crête en chantant.','Cette fois, je mets le volume à fond !'],o);const s=f.zoe??1,e=SP[s].evo;await duel(n,[[14,17],[17,17],[e,19]],{prize:320,lose:'Encore ! Tu as vraiment l’oreille…'});return}
  case'g1':return guardian(n,o,'g1',['Chut… Entends-tu les feuilles ? Chacune a sa note.','Je suis Séverin. Voyons si tu sais écouter autant que faire du bruit.'],[[19,8],[5,9],[8,11]],'Carillon des Feuilles',['Le bois approuve. Voici le Carillon des Feuilles.','Coraline, au Lac Écho, garde le deuxième. La crête s’ouvrira quand tu auras les deux.'],300,'Un bien beau son…');
  case'g2':return guardian(n,o,'g2',['Bienvenue au milieu de l’écho ! Dis quelque chose… Tu entends ? Le lac répond.','Je suis Coraline. Montre-moi de quel bois se chauffe ta voix !'],[[20,12],[17,13],[12,15]],'Carillon des Vagues',['Splendide ! Prends le Carillon des Vagues.','Étrange, tout de même… L’écho revient chaque jour un peu plus faible. Comme si quelqu’un le mangeait.'],420,'Je bois la tasse !');
  case'g3':return guardian(n,o,'g3',['PLUS FORT ! Le vent me bouche les oreilles !','Je suis IGNACE ! Ici, on parle avec le TONNERRE !'],[[7,18],[15,20],[10,21]],'Carillon du Tonnerre',['HA ! Voilà ce que j’appelle du bruit ! Le Carillon du Tonnerre est à toi.','Et… tu entends ? Non. Justement. La grotte derrière moi avale tous les sons. Depuis ce matin, même le village s’est tu.','Tu as les trois carillons. Toi seul peux y entrer.'],560,'K.O. debout !');
  case'gate':return sayAll(G.flags.starter?[`La crête est dangereuse. Il faut le Carillon des Feuilles${f.g1?' (tu l’as)':''} et le Carillon des Vagues${f.g2?' (tu l’as)':''} pour passer.`]:['On ne passe pas !'],o);
  case'gate3':return say(n.name==='Mineur muet'?'… … (Il pointe la grotte, puis sa gorge.)':'N’entre pas ! Mon collègue en est sorti sans sa voix. Seul quelqu’un qui porte trois carillons pourrait y tenir.',o);
  case'boss':return finale(n);
  default:if(Array.isArray(n.talk))return sayAll(n.talk,o)}}
async function guardian(n,o,k,intro,team,badge,outro,prize,lose){
  if(G.flags[k])return say(pick(['Continue d’écouter, et tu entendras tout.','Reviens quand tu veux faire un peu de bruit.']),o);
  if(!G.team.some(c=>c.hp>0))return say('Tes Brouhas ont besoin de repos.',o);await sayAll(intro,o);const r=await askChoice('Relever le défi ?',['Oui, à fond !','Pas encore'],o);if(r!==0)return say('Je t’attends. Prépare-toi bien.',o);
  if(!await duel(n,team,{prize,lose,guard:1}))return;G.flags[k]=1;await say(outro[0],o);SFX.catchOk();G.flash=.6;animate(700,t=>G.flash=.6*(1-t));await say(`Tu obtiens le ${badge} !`);await sayAll(outro.slice(1),o);await gain('elixir',2);autosave()}
async function talkProf(n,o){const f=G.flags;
  if(!f.starter){await sayAll(['Ah ! Te voilà enfin ! Je suis la Prof. Mirabelle. Je passe mes journées à écouter le vacarme des Brouhas.','Ces créatures peuplent les hautes herbes. Pour les rencontrer, il te faut un partenaire !','J’en ai trois ici. Lequel veux-tu ?'],o);
    let id;for(;;){id=await chooseStarter(o);if(id!=null)break}
    G.team.push(mkCreature(id,5));G.seen.add(id);G.caught.add(id);f.starter=1;f.first=id;SFX.fanfare();cry(id);await say(`${SP[id].name} te rejoint !`,{crea:id});
    await sayAll(['Parfait ! Va t’entraîner dans les hautes herbes, au nord ou au sud du village.','Affaiblis les Brouhas sauvages, puis lance un grelot : son tintement les invitera à te suivre.','Trois gardiens veillent sur la région. Gagne leurs carillons… et ouvre bien tes oreilles. Les sons s’éteignent, ces temps-ci.'],o);if(!f.momGift){f.momGift=1;await gain('capsule',5)}return}
  if(G.caught.size>=3&&!f.gift2){f.gift2=1;await say('Trois espèces déjà ? Impressionnant ! Prends ces grelots en renfort.',o);return gain('capsule',5)}
  if(G.caught.size>=12&&!f.gift3){f.gift3=1;await say('Douze espèces ! Mon carnet déborde. Voilà de quoi continuer.',o);return gain('grelotor',4)}
  if(G.caught.size>=SP.length)return say('Brouhadex complet ?! Tu es la meilleure oreille du monde. Bravo, champion !',o);
  return say(`Ton Brouhadex compte ${G.caught.size} espèce${G.caught.size>1?'s':''} sur ${SP.length}. Continue d’explorer !`,o)}
async function finale(n){const f=G.flags,o={name:'Mutisse',crea:23};stopMusic();
  await sayAll(['Le silence est si épais que tu entends ton propre cœur.','Au centre de la salle, une créature sombre lève la tête. Son masque n’a pas de bouche.']);
  await say('… … …',o);if(f.pagesOk)await say('La partition vibre dans ton sac.');cry(23);G.flash=.5;await animate(500,t=>G.flash=.5*(1-t));
  const w=await startTrainer(n,[[23,f.pagesOk?24:26]],{boss:1});if(!w)return;
  f.fin=1;await say('Mutisse vacille. Une fissure court le long de son masque…',{});
  if(f.pagesOk){await say('Tu fredonnes la mélodie de la partition. Une note. Puis deux.');seq(['C5','E5','G5','A5','G5','E5','F5','A5','C6'],.24,'triangle',.14);await sleep(2400);await say('La, la… laaa ?',o)}
  else await say('Tes Brouhas se mettent à chanter, tous ensemble. Faux, mais de tout leur cœur.');
  SFX.evo();G.flash=1;await animate(1600,t=>G.flash=1-t);await sayAll(['Tous les sons du monde jaillissent d’un coup : rires, cloches, oiseaux, portes qui grincent !','Il n’avait pas volé les sons par méchanceté. Il voulait juste apprendre à en faire un.']);
  const c=mkCreature(23,26);G.seen.add(23);G.caught.add(23);if(G.team.length<6)G.team.push(c);else G.box.push(c);cry(23);SFX.catchOk();await say(`Mutisse te rejoint${G.team.includes(c)?' !':' au Refuge !'}`,{crea:23});
  playMusic('victoire');await fadeTo(1,900);place('village',21,21,0);G.clock=17.5;WX.rain=WX.tgt=0;warm();for(const q of G.team){q.hp=q.maxhp;q.st=null}await fadeTo(0,900);
  await say('BRAVO !!!',{name:'Maman',char:'mom'});await say('ENCORE ! ENCORE !',{name:'Léo',char:'kid'});await say('Un peu moins fort, voyons… Oh, et puis zut. HOURRA !',{name:'Ondine, bibliothécaire',char:'biblio'});await say('D’accord, tu as gagné. Mais je demande une revanche !',{name:'Zoé',char:'zoe'});
  await credits();playMusic('village');autosave()}
