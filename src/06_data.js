/* ===================== RÈGLES ===================== */
const TYPES={Flore:'#4fae4a',Braise:'#ee6c34',Onde:'#3b8fe0',Éclair:'#e8ac1e',Roc:'#9a7f68',Vent:'#4fb8c8',Ombre:'#6a55a8',Givre:'#58a8dc',Acier:'#7484a0',Astral:'#5a62d8',Neutre:'#8e889c'};
const EFF={Flore:{Onde:2,Roc:2,Flore:.5,Braise:.5,Vent:.5},Braise:{Flore:2,Onde:.5,Braise:.5,Roc:.5},Onde:{Braise:2,Roc:2,Flore:.5,Onde:.5},Éclair:{Onde:2,Vent:2,Flore:.5,Éclair:.5,Roc:.5},
 Roc:{Braise:2,Vent:2,Éclair:2,Roc:.5,Flore:.5},Vent:{Flore:2,Roc:.5,Éclair:.5},Ombre:{Ombre:2,Neutre:.5},Neutre:{Roc:.5,Ombre:.5},Givre:{Flore:2,Vent:2,Roc:2,Braise:.5,Onde:.5,Givre:.5,Acier:.5},Acier:{Givre:2,Roc:2,Braise:.5,Onde:.5,Éclair:.5,Acier:.5}};
Object.assign(EFF.Braise,{Givre:2,Acier:2});Object.assign(EFF.Roc,{Givre:2,Acier:.5});EFF.Astral={Ombre:2,Neutre:2,Astral:2,Acier:.5,Braise:.5};EFF.Ombre.Astral=2;EFF.Neutre.Astral=.5;
EFF.Neutre.Acier=EFF.Flore.Acier=EFF.Vent.Acier=.5;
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
 'Flocon tranchant':{t:'Givre',p:50,acc:100},'Souffle glacé':{t:'Givre',p:65,acc:95,fx:{para:.2}},'Blizzard sonore':{t:'Givre',p:90,acc:90},
 'Coup de clé':{t:'Acier',p:50,acc:100},'Marteau-pilon':{t:'Acier',p:85,acc:90},'Blindage':{t:'Acier',p:0,acc:100,fx:{me:['def',1]}},'Tempo d’acier':{t:'Acier',p:70,acc:100},
 'Riff électrique':{t:'Éclair',p:70,acc:95,fx:{para:.15}},'Fausse note':{t:'Neutre',p:75,acc:95,fx:{foe:['def',-1],ch:.3}},'Pluie d’arpèges':{t:'Flore',p:75,acc:95},'Cuivres ardents':{t:'Braise',p:75,acc:95,fx:{brule:.15}},'Chant des fonds':{t:'Onde',p:75,acc:95},'Face B':{t:'Ombre',p:75,acc:95},'Grand Final':{t:'Braise',p:110,acc:85},
 'Rayon d’étoile':{t:'Astral',p:55,acc:100},'Chant céleste':{t:'Astral',p:80,acc:95},'Boucle infinie':{t:'Astral',p:105,acc:90},'Tempête de sable':{t:'Roc',p:85,acc:95},'Aiguillon pincé':{t:'Roc',p:65,acc:100,fx:{para:.2}},'Mirage brûlant':{t:'Braise',p:85,acc:95,fx:{brule:.2}},'Grelots piquants':{t:'Flore',p:85,acc:95},'Orage de laine':{t:'Vent',p:95,acc:90,fx:{para:.15}},'Reflet moqueur':{t:'Ombre',p:85,acc:100,fx:{foe:['def',-1],ch:.3}},'Bug sonore':{t:'Éclair',p:90,acc:95,fx:{para:.2}},
 'Air de lyre':{t:'Vent',p:85,acc:100},'Tango du marais':{t:'Onde',p:85,acc:95,fx:{drain:.3}},'Lueur égarée':{t:'Ombre',p:75,acc:100},'Solo de lave':{t:'Braise',p:95,acc:90,fx:{brule:.2}},'Lames de basalte':{t:'Roc',p:95,acc:90},'Cent aiguilles':{t:'Éclair',p:90,acc:95,fx:{para:.15}},'Jet d’encre':{t:'Onde',p:80,acc:100,fx:{foe:['atk',-1],ch:.3}},'Cor des abysses':{t:'Onde',p:95,acc:90},'Pliage coupant':{t:'Neutre',p:90,acc:100},'Glas profond':{t:'Acier',p:95,acc:90},'Souvenir volé':{t:'Ombre',p:85,acc:100,fx:{drain:.3}},'Page blanche':{t:'Ombre',p:110,acc:90},
 'Glands-maracas':{t:'Neutre',p:95,acc:100},'Ronflement':{t:'Flore',p:95,acc:95,fx:{foe:['atk',-1],ch:.2}},'Archet hanté':{t:'Ombre',p:95,acc:95},'Double croche':{t:'Vent',p:50,acc:100,fx:{prio:1}},'Volée noire':{t:'Vent',p:100,acc:95},'Lustre ardent':{t:'Braise',p:105,acc:90,fx:{brule:.2}},'Tour de manège':{t:'Acier',p:95,acc:95},'Pop-pop-pop':{t:'Braise',p:90,acc:100},'Clair de lune':{t:'Astral',p:90,acc:100},'Coulisse cosmique':{t:'Acier',p:100,acc:95},'Chute d’étoile':{t:'Roc',p:105,acc:90},'Dernière note':{t:'Astral',p:115,acc:90},
 'Contre-ut':{t:'Vent',p:105,acc:95},'Bongo furieux':{t:'Flore',p:105,acc:95},'Charme grave':{t:'Ombre',p:100,acc:95,fx:{dodo:.12}},'Coup de grelot':{t:'Éclair',p:60,acc:100,fx:{prio:1}},'Slap foudroyant':{t:'Éclair',p:110,acc:95,fx:{para:.1}},'Pleine puissance':{t:'Acier',p:100,acc:100},'Scratch':{t:'Ombre',p:100,acc:100,fx:{foe:['def',-1],ch:.25}},'Pas de boléro':{t:'Acier',p:110,acc:95},'Glissando irisé':{t:'Astral',p:105,acc:100},'Gamme givrée':{t:'Givre',p:105,acc:95},'Aria bulleuse':{t:'Onde',p:105,acc:100,fx:{drain:.2}},'Grand désaccord':{t:'Éclair',p:110,acc:90,fx:{para:.1}},
 'Câlin collant':{t:'Neutre',p:100,acc:100,fx:{drain:.25}},'Double croquant':{t:'Roc',p:110,acc:95},'Souffle sucré':{t:'Givre',p:70,acc:100},'Tempête de dragées':{t:'Givre',p:115,acc:92},'Hou-hou bémol':{t:'Ombre',p:110,acc:95},'Clac-clac':{t:'Roc',p:108,acc:98},'Toile accordée':{t:'Flore',p:105,acc:100,fx:{para:.12}},'Marche vide':{t:'Acier',p:115,acc:92},'Éclat de miroir':{t:'Astral',p:108,acc:100},'Bâillement royal':{t:'Vent',p:105,acc:95,fx:{dodo:.12}},'Coup de crayon':{t:'Neutre',p:112,acc:98},'Et si…':{t:'Astral',p:110,acc:95},
};
const SP=[
 ['Feuillou','Flore',45,49,49,45,64,.45,'Son bourgeon capte le soleil. Il pousse mieux quand on lui parle.',[[1,'Charge'],[1,'Fouet-liane'],[6,'Spore-feuille'],[10,'Vampigraine'],[14,'Berceuse']],8,14],
 ['Braisillon','Braise',42,54,42,58,64,.45,'Sa flamme de crête s’attise quand il est ému. Attention aux câlins.',[[1,'Griffade'],[1,'Étincelle'],[6,'Flammèche'],[10,'Morsure'],[14,'Échauffement']],10,14],
 ['Gouttelin','Onde',50,46,52,42,64,.45,'Il rebondit dans les flaques et croit que la pluie est une fête.',[[1,'Charge'],[1,'Bulle'],[6,'Jet d’eau'],[10,'Carapace'],[14,'Coup de tête']],12,14],
 ['Plumette','Vent',40,45,40,56,50,.6,'Elle pépie dès l’aube. Personne ne sait ce qu’elle raconte.',[[1,'Picorage'],[1,'Charge'],[5,'Rafale'],[10,'Cri strident'],[15,'Bourrasque']],14,14],
 ['Mulotte','Neutre',48,52,44,48,50,.6,'Collectionne les cailloux brillants dans ses joues.',[[1,'Charge'],[1,'Griffade'],[5,'Morsure'],[9,'Échauffement'],[13,'Coup de tête'],[18,'Gros dodo']],100,22],
 ['Bourdonette','Flore',38,50,38,62,58,.5,'Son bourdonnement apaise les herbes agitées.',[[1,'Piqûre'],[1,'Charge'],[6,'Fouet-liane'],[9,'Berceuse'],[12,'Spore-feuille'],[17,'Vampigraine']],101,20],
 ['Éclabulle','Éclair',44,50,40,66,70,.35,'Crépite quand il est content. Évitez de le caresser par temps sec.',[[1,'Charge'],[1,'Décharge'],[8,'Cri strident'],[13,'Foudroiement']],15,18],
 ['Cailloux','Roc',55,58,70,25,66,.4,'Dort si longtemps que la mousse lui pousse sur le dos.',[[1,'Charge'],[1,'Jet de galets'],[8,'Coup de tête'],[12,'Gros dodo'],[16,'Éboulement']],16,20],
 ['Bosquelin','Flore',62,64,64,58,120,.2,'Ses bois fleurissent à la première note du printemps.',[[1,'Charge'],[1,'Fouet-liane'],[6,'Spore-feuille'],[10,'Vampigraine'],[14,'Berceuse'],[20,'Coup de tête']],9,24],
 ['Sylvacarme','Flore',84,84,82,68,190,.1,'Quand il chante, la forêt entière reprend le refrain.',[[1,'Fouet-liane'],[6,'Spore-feuille'],[10,'Vampigraine'],[14,'Berceuse'],[24,'Chœur sylvestre']]],
 ['Flambrillon','Braise',58,72,54,74,120,.2,'Il danse autour des feux de camp et ne s’arrête qu’à l’aube.',[[1,'Griffade'],[1,'Étincelle'],[6,'Flammèche'],[10,'Morsure'],[14,'Échauffement'],[20,'Coup de tête']],11,24],
 ['Brasonnerre','Braise',78,96,72,84,190,.1,'Son rugissement fait vibrer les vitres à trois villages de là.',[[1,'Étincelle'],[6,'Flammèche'],[10,'Morsure'],[14,'Échauffement'],[24,'Solo brûlant']]],
 ['Torrentin','Onde',66,62,68,56,120,.2,'Il fait des vocalises sous les cascades pour couvrir leur bruit.',[[1,'Charge'],[1,'Bulle'],[6,'Jet d’eau'],[10,'Carapace'],[14,'Coup de tête'],[20,'Morsure']],13,24],
 ['Maréchoral','Onde',90,82,88,62,190,.1,'Chef de chœur des marées. Même les vagues suivent sa mesure.',[[1,'Bulle'],[6,'Jet d’eau'],[10,'Carapace'],[14,'Coup de tête'],[24,'Raz-de-chorale']]],
 ['Sifflaile','Vent',64,66,54,82,120,.25,'Le vent dans ses plumes joue toujours la même mélodie.',[[1,'Picorage'],[1,'Charge'],[5,'Rafale'],[10,'Cri strident'],[15,'Bourrasque'],[20,'Échauffement']],108,36],
 ['Tonnebulle','Éclair',66,76,58,86,140,.18,'Une boule de poils devenue nuage d’orage. Il gronde en dormant.',[[1,'Charge'],[1,'Décharge'],[8,'Cri strident'],[13,'Foudroiement'],[22,'Coup de tête']],109,38],
 ['Rocambol','Roc',82,82,98,34,140,.18,'Le cristal de son ventre garde l’écho de tout ce qu’il a entendu.',[[1,'Charge'],[1,'Jet de galets'],[8,'Coup de tête'],[12,'Gros dodo'],[16,'Éboulement']],110,38],
 ['Croassin','Onde',54,52,50,50,62,.5,'Sa gorge gonfle comme un ballon. Le record est de quatre minutes.',[[1,'Bulle'],[1,'Charge'],[7,'Berceuse'],[11,'Jet d’eau'],[17,'Coup de tête']],102,24],
 ['Lucillon','Éclair',42,52,42,68,62,.45,'Les soirs d’été, ils clignotent tous en rythme.',[[1,'Charge'],[1,'Décharge'],[8,'Berceuse'],[12,'Murmure'],[16,'Foudroiement']],103,22],
 ['Champitou','Flore',56,48,56,30,60,.5,'Tapote son chapeau pour appeler ses amis. Ça sonne creux.',[[1,'Charge'],[1,'Piqûre'],[7,'Vampigraine'],[10,'Berceuse'],[15,'Spore-feuille']],104,20],
 ['Pincelot','Onde',50,62,64,38,64,.45,'Claque des pinces comme des castagnettes.',[[1,'Griffade'],[1,'Bulle'],[8,'Carapace'],[12,'Jet d’eau'],[16,'Éboulement']],105,26],
 ['Échauve','Ombre',46,58,44,72,66,.45,'Se guide à la voix. Il connaît chaque recoin de la grotte par cœur.',[[1,'Murmure'],[1,'Morsure'],[9,'Rafale'],[14,'Cri strident'],[18,'Chut !']],106,27],
 ['Chuchombre','Ombre',48,60,48,60,72,.35,'Répète tout bas les secrets qu’on croit garder pour soi.',[[1,'Murmure'],[1,'Charge'],[8,'Berceuse'],[13,'Chut !'],[20,'Grand Silence']],107,28],
 ['Mutisse','Ombre',88,84,80,78,240,.05,'Il a avalé tous les sons du monde, faute d’en avoir un à lui.',[[1,'Murmure'],[1,'Chut !'],[1,'Morsure'],[24,'Grand Silence']]],
 ['Flocolin','Givre',52,56,48,72,78,.45,'Ses oreilles captent le bruit que fait un flocon en se posant.',[[1,'Charge'],[1,'Flocon tranchant'],[24,'Berceuse'],[28,'Souffle glacé']],25,33],
 ['Avalièvre','Givre',80,86,68,98,170,.15,'Il court devant les avalanches et leur donne le départ.',[[1,'Coup de tête'],[1,'Flocon tranchant'],[28,'Souffle glacé'],[33,'Échauffement'],[38,'Blizzard sonore']]],
 ['Boulonin','Acier',50,54,68,44,78,.45,'Fait clic quand il est content, clac quand il boude.',[[1,'Charge'],[1,'Coup de clé'],[26,'Blindage'],[30,'Décharge']],27,35],
 ['Rouagon','Acier',86,96,104,56,180,.12,'Mille engrenages, aucun qui grince : il se bichonne chaque soir.',[[1,'Coup de clé'],[1,'Morsure'],[26,'Blindage'],[35,'Tempo d’acier'],[40,'Marteau-pilon']]],
 ['Mouettrombe','Vent',62,64,56,80,95,.4,'Réveille le port à six heures. Même le dimanche.',[[1,'Picorage'],[1,'Rafale'],[27,'Cri strident'],[31,'Bourrasque']],111,40],
 ['Pianours','Neutre',90,82,76,46,120,.3,'Se gratter le ventre lui prend des heures : il en tire des valses.',[[1,'Griffade'],[1,'Morsure'],[27,'Berceuse'],[31,'Fausse note'],[38,'Gros dodo']],112,42],
 ['Tambourax','Roc',84,80,92,32,115,.32,'Marche au pas depuis trois cents ans. Il n’est jamais arrivé.',[[1,'Jet de galets'],[1,'Coup de tête'],[28,'Échauffement'],[33,'Éboulement']],113,42],
 ['Harpégie','Flore',68,74,64,84,120,.3,'Le vent joue dans ses bois. Elle choisit les courants d’air avec soin.',[[1,'Fouet-liane'],[1,'Coup de tête'],[28,'Berceuse'],[32,'Pluie d’arpèges'],[38,'Vampigraine']],114,42],
 ['Vinylune','Ombre',70,76,66,72,120,.3,'Ses yeux tournent à trente-trois tours. Ne le fixe pas trop longtemps.',[[1,'Murmure'],[1,'Rafale'],[28,'Berceuse'],[32,'Face B'],[39,'Grand Silence']],115,42],
 ['Néonguille','Éclair',62,78,56,88,115,.32,'Éclaire les canaux de Port-Refrain les soirs de panne.',[[1,'Décharge'],[1,'Bulle'],[29,'Cri strident'],[33,'Riff électrique'],[40,'Foudroiement']],116,40],
 ['Cuivrasier','Braise',72,84,66,68,120,.3,'Astique son tuba à la flamme. Il joue faux, mais très chaud.',[[1,'Flammèche'],[1,'Coup de tête'],[29,'Échauffement'],[33,'Cuivres ardents'],[41,'Solo brûlant']],117,42],
 ['Méduson','Onde',80,68,72,54,110,.35,'Ses grelots tintent au gré des marées. Les marins dorment mieux.',[[1,'Jet d’eau'],[1,'Bulle'],[28,'Berceuse'],[32,'Chant des fonds'],[38,'Gros dodo']],118,40],
 ['Stalagmitaine','Givre',96,88,98,30,150,.2,'Capitaine des glaces éternelles. Son rire décroche les stalactites.',[[1,'Flocon tranchant'],[1,'Éboulement'],[31,'Blindage'],[36,'Souffle glacé'],[42,'Blizzard sonore']],140,44],
 ['Métronaute','Acier',64,72,78,62,115,.3,'Tic. Tac. Tic. Tac. Il n’a jamais eu une seconde de retard.',[[1,'Coup de clé'],[1,'Cri strident'],[30,'Tempo d’acier'],[36,'Échauffement']],119,42],
 ['Diapazor','Acier',94,98,92,82,220,.06,'Quand il vibre, tout s’accorde sur lui. De gré ou de force.',[[1,'Tempo d’acier'],[1,'Cri strident'],[38,'Fausse note'],[42,'Marteau-pilon']]],
 ['Cacophénix','Braise',104,102,86,100,260,.04,'Né du tout premier vacarme. Chacune de ses plumes joue une note différente.',[[1,'Cuivres ardents'],[1,'Bourrasque'],[1,'Riff électrique'],[44,'Grand Final']]],
 ['Piquetambour','Flore',78,84,82,56,150,.32,'Fait la fête toute l’année sous le soleil. Ne l’applaudis pas de trop près.',[[1,'Piqûre'],[1,'Spore-feuille'],[46,'Échauffement'],[50,'Grelots piquants']],120,56],
 ['Scorpizz','Roc',74,94,90,78,155,.3,'Pince les cordes, pince les gens. Toujours en mesure.',[[1,'Griffade'],[1,'Aiguillon pincé'],[48,'Éboulement'],[53,'Tempête de sable']],121,56],
 ['Chamélodie','Roc',104,80,92,48,155,.3,'Ses deux bosses sont accordées à la quinte. Il traverse le désert en jazz.',[[1,'Coup de tête'],[1,'Éboulement'],[47,'Gros dodo'],[52,'Tempête de sable']],122,57],
 ['Fennote','Braise',62,78,56,92,130,.36,'Entend une fausse note à trente kilomètres. Et vient te le dire.',[[1,'Flammèche'],[1,'Morsure'],[46,'Cri strident'],[49,'Cuivres ardents']],44,52],
 ['Fennécho','Braise',84,96,74,112,215,.12,'Ses oreilles renvoient les sons plus beaux qu’elles ne les ont reçus.',[[1,'Morsure'],[1,'Cuivres ardents'],[46,'Cri strident'],[52,'Mirage brûlant'],[58,'Solo brûlant']]],
 ['Nimbelin','Vent',68,66,68,80,130,.36,'On le compte pour s’endormir. Il compte aussi, mais il triche.',[[1,'Rafale'],[1,'Berceuse'],[50,'Bourrasque']],46,54],
 ['Cumulonbêle','Vent',98,98,92,78,215,.12,'Quand il bêle, il pleut. Quand il boude, il grêle.',[[1,'Bourrasque'],[1,'Berceuse'],[50,'Décharge'],[54,'Orage de laine'],[59,'Foudroiement']]],
 ['Carillange','Astral',82,82,92,74,165,.28,'Sonne quand quelqu’un, quelque part, réussit enfin sa chanson.',[[1,'Rayon d’étoile'],[1,'Blindage'],[51,'Berceuse'],[55,'Chant céleste']],123,60],
 ['Comélodie','Astral',118,86,84,62,175,.24,'Nage entre les nuages en fredonnant. Son chant met mille ans à finir.',[[1,'Rayon d’étoile'],[1,'Chant des fonds'],[52,'Gros dodo'],[56,'Chant céleste']],124,62],
 ['Échologue','Ombre',84,88,80,92,165,.28,'Imite tout ce qu’il entend, toi compris. Surtout toi.',[[1,'Face B'],[1,'Cri strident'],[54,'Reflet moqueur'],[58,'Grand Silence']],125,62],
 ['Pixélodie','Éclair',78,102,78,104,170,.26,'Un morceau mal enregistré qui a pris vie. Il saute, il saute, il saute.',[[1,'Riff électrique'],[1,'Fausse note'],[54,'Bug sonore'],[59,'Foudroiement']],126,63],
 ['Larsen','Astral',116,110,98,108,280,.03,'Né le jour où un son s’est entendu lui-même. Il cherche encore qui a parlé en premier.',[[1,'Chant céleste'],[1,'Bug sonore'],[1,'Reflet moqueur'],[58,'Boucle infinie']]],
 ['Libellyre','Vent',76,92,72,116,175,.28,'Chaque battement d’aile pince une corde. Les soirs d’été, le marais joue sans chef.',[[1,'Bourrasque'],[1,'Rayon d’étoile'],[58,'Berceuse'],[63,'Air de lyre']],127,66],
 ['Tortinette','Onde',78,72,90,46,145,.34,'Sa carapace est un piano à pouces. Elle ne connaît qu’un air, mais elle y tient.',[[1,'Jet d’eau'],[1,'Carapace'],[58,'Chant des fonds']],54,62],
 ['Tortango','Onde',108,96,118,58,225,.12,'Danse le tango très, très lentement. Personne n’a jamais osé partir avant la fin.',[[1,'Chant des fonds'],[1,'Carapace'],[60,'Coup de tête'],[62,'Tango du marais'],[68,'Raz-de-chorale']]],
 ['Follète','Ombre',70,98,70,106,175,.28,'Une chanson dont tout le monde a oublié les paroles. Elle cherche encore la première.',[[1,'Face B'],[1,'Flammèche'],[59,'Lueur égarée'],[64,'Reflet moqueur']],128,67],
 ['Salamandoline','Braise',82,106,78,102,180,.26,'Accorde sa mandoline dans la lave. Les cordes tiennent. Les spectateurs, moins.',[[1,'Cuivres ardents'],[1,'Échauffement'],[62,'Mirage brûlant'],[66,'Solo de lave']],129,69],
 ['Magmarimba','Roc',112,102,120,40,190,.2,'Tapez sur son ventre : do, ré, mi. Tapez trop fort : éruption.',[[1,'Éboulement'],[1,'Blindage'],[62,'Cuivres ardents'],[67,'Lames de basalte']],130,70],
 ['Hérissonde','Éclair',80,100,86,96,180,.26,'Capte toutes les radios du monde. S’endort toujours pendant la météo.',[[1,'Riff électrique'],[1,'Morsure'],[61,'Blindage'],[65,'Cent aiguilles']],131,69],
 ['Poulpitre','Onde',88,96,82,80,185,.26,'Écrit huit symphonies à la fois. Se trompe de page une fois sur deux.',[[1,'Chant des fonds'],[1,'Face B'],[62,'Jet d’encre'],[67,'Raz-de-chorale']],132,72],
 ['Hippocor','Onde',84,104,88,90,185,.26,'Sonne le rappel des marées. Les vagues reviennent, un peu vexées.',[[1,'Jet d’eau'],[1,'Cri strident'],[63,'Rayon d’étoile'],[68,'Cor des abysses']],133,72],
 ['Papirouette','Neutre',74,100,70,118,180,.28,'Une partition qui en a eu assez d’être rangée. Elle s’est pliée toute seule.',[[1,'Fausse note'],[1,'Bourrasque'],[63,'Air de lyre'],[67,'Pliage coupant']],134,72],
 ['Baudrillon','Acier',102,108,110,48,190,.2,'Sa cloche attire les curieux. Ses dents aussi, mais moins longtemps.',[[1,'Tempo d’acier'],[1,'Morsure'],[64,'Chant des fonds'],[68,'Glas profond']],135,74],
 ['Oubline','Ombre',118,112,102,112,290,.03,'Elle mange les chansons parce qu’elle n’en a jamais eu à elle. Personne ne lui en avait proposé.',[[1,'Souvenir volé'],[1,'Chant céleste'],[1,'Air de lyre'],[1,'Page blanche']]],
 ['Maracureuil','Neutre',88,108,80,122,185,.28,'Il enterre ses maracas à l’automne et oublie où. Au printemps, la forêt fait tchic-tchic.',[[1,'Fausse note'],[1,'Morsure'],[70,'Échauffement'],[74,'Glands-maracas']],136,78],
 ['Potironflon','Flore',124,96,108,32,185,.28,'Ronfle en do grave. Les villages voisins règlent leurs horloges dessus.',[[1,'Pluie d’arpèges'],[1,'Gros dodo'],[70,'Grelots piquants'],[75,'Ronflement']],137,78],
 ['Épouviolon','Ombre',90,110,90,92,190,.24,'Censé faire peur aux corbeaux. Ils viennent de loin pour l’écouter.',[[1,'Face B'],[1,'Berceuse'],[71,'Reflet moqueur'],[76,'Archet hanté']],138,81],
 ['Corbécroche','Vent',84,112,78,120,190,.24,'Arrive toujours une demi-seconde avant tout le monde. C’est écrit sur sa queue.',[[1,'Air de lyre'],[1,'Double croche'],[72,'Lueur égarée'],[77,'Volée noire']],139,80],
 ['Bougillon','Braise',72,88,74,80,150,.32,'Demande qu’on ne lui chante pas « Joyeux anniversaire ». Il sait comment ça finit.',[[1,'Cuivres ardents'],[1,'Berceuse'],[71,'Mirage brûlant']],69,74],
 ['Chandelyre','Braise',98,122,96,88,235,.12,'Illuminait les plus beaux bals. Il connaît encore le nom de chaque danseur.',[[1,'Mirage brûlant'],[1,'Rayon d’étoile'],[72,'Solo de lave'],[78,'Lustre ardent']]],
 ['Galopiano','Acier',96,104,102,104,195,.22,'Galope depuis cent ans sans avoir quitté le manège. Il trouve la vue magnifique.',[[1,'Tempo d’acier'],[1,'Bourrasque'],[72,'Chant céleste'],[77,'Tour de manège']],141,86],
 ['Popcornet','Braise',86,102,84,100,185,.26,'Chaque grain qui saute fait une note. Le parfum caramel est livré avec.',[[1,'Cuivres ardents'],[1,'Double croche'],[73,'Riff électrique'],[76,'Pop-pop-pop']],142,85],
 ['Sélénote','Astral',92,100,88,116,195,.24,'Saute si haut qu’il entend la mer des deux côtés de la nuit.',[[1,'Rayon d’étoile'],[1,'Berceuse'],[74,'Chant céleste'],[78,'Clair de lune']],143,88],
 ['Astrombone','Acier',98,110,108,76,195,.22,'Joue très fort dans l’espace, où personne ne l’entend. Il attend toujours les applaudissements.',[[1,'Tempo d’acier'],[1,'Rayon d’étoile'],[74,'Bug sonore'],[79,'Coulisse cosmique']],144,88],
 ['Météorgue','Roc',112,118,122,42,200,.18,'Tombé du ciel en pleine toccata. Il a fini le morceau dans le cratère.',[[1,'Lames de basalte'],[1,'Blindage'],[75,'Solo de lave'],[80,'Chute d’étoile']],145,89],
 ['Coda','Astral',124,118,112,114,300,.03,'Elle referme les chansons, doucement, comme on borde un lit. Sans elle, aucune ne pourrait recommencer.',[[1,'Clair de lune'],[1,'Volée noire'],[1,'Berceuse'],[1,'Dernière note']]],
 ['Toucantor','Vent',94,112,88,116,200,.24,'Son contre-ut fait tomber les mangues. Il ne chante donc jamais le ventre vide.',[[1,'Air de lyre'],[1,'Double croche'],[80,'Cri strident'],[84,'Contre-ut']],146,90],
 ['Bongorille','Flore',122,118,106,62,205,.2,'Discute en bongos avec la vallée d’en face. Ils ne sont pas d’accord sur le tempo.',[[1,'Pluie d’arpèges'],[1,'Échauffement'],[80,'Éboulement'],[85,'Bongo furieux']],147,91],
 ['Cobralto','Ombre',96,112,92,108,200,.24,'D’habitude, on charme les serpents avec de la musique. Lui, il inverse les rôles.',[[1,'Archet hanté'],[1,'Berceuse'],[81,'Reflet moqueur'],[86,'Charme grave']],148,91],
 ['Tigrelot','Éclair',78,94,74,104,160,.32,'Son grelot trahit chacune de ses embuscades. Il est persuadé que c’est de la chance.',[[1,'Coup de grelot'],[1,'Morsure'],[80,'Riff électrique']],80,84],
 ['Tigroove','Éclair',102,126,92,118,245,.12,'Une seule ligne de basse, et toute la jungle marche en rythme.',[[1,'Coup de grelot'],[1,'Cent aiguilles'],[82,'Échauffement'],[86,'Slap foudroyant']]],
 ['Ratdio','Acier',90,108,98,112,200,.26,'Ne capte qu’une station. Personne d’autre ne la reçoit. Il dit que c’est la meilleure.',[[1,'Tempo d’acier'],[1,'Bug sonore'],[83,'Morsure'],[87,'Pleine puissance']],149,93],
 ['Matoudisque','Ombre',94,116,86,120,205,.22,'Dort dix-huit heures, mixe six heures. Refuse toute demande spéciale.',[[1,'Face B'],[1,'Riff électrique'],[84,'Berceuse'],[88,'Scratch']],150,94],
 ['Roboléro','Acier',104,114,116,82,205,.2,'Danse le même pas depuis sa mise en service, un tout petit peu plus fort chaque jour.',[[1,'Tour de manège'],[1,'Blindage'],[84,'Cuivres ardents'],[88,'Pas de boléro']],151,94],
 ['Licorde','Astral',100,116,96,118,215,.2,'Ses cordes ne vibrent que si deux personnes l’écoutent ensemble.',[[1,'Clair de lune'],[1,'Air de lyre'],[86,'Chant céleste'],[90,'Glissando irisé']],152,95],
 ['Escargamme','Givre',118,102,128,28,205,.22,'Monte la gamme en une heure. La redescend le lendemain. Ne le pressez pas.',[[1,'Blizzard sonore'],[1,'Carapace'],[85,'Gros dodo'],[89,'Gamme givrée']],153,95],
 ['Axolalto','Onde',112,108,96,92,205,.24,'Si sa voix se casse, elle repousse. En mieux.',[[1,'Cor des abysses'],[1,'Gros dodo'],[85,'Cri strident'],[89,'Aria bulleuse']],154,95],
 ['Discorde','Éclair',118,114,108,112,310,.03,'Deux têtes, deux chansons, un seul cœur. Elles ont mis mille ans à s’en rendre compte.',[[1,'Slap foudroyant'],[1,'Solo de lave'],[1,'Blizzard sonore'],[1,'Grand désaccord']]],
 ['Guimollo','Neutre',126,104,96,70,205,.26,'Si doux que ses adversaires s’excusent. Colle un peu quand il fait chaud.',[[1,'Glands-maracas'],[1,'Gros dodo'],[90,'Berceuse'],[93,'Câlin collant']],155,96],
 ['Macaronde','Roc',102,112,124,78,205,.24,'Croustillant dehors, rythmé dedans. Claque des coques quand on passe le dessert.',[[1,'Chute d’étoile'],[1,'Carapace'],[90,'Coup de tête'],[94,'Double croquant']],156,96],
 ['Dragelet','Givre',86,98,84,98,165,.3,'Son souffle recouvre tout d’une fine couche de sucre. Les parents sont contre.',[[1,'Souffle sucré'],[1,'Morsure'],[91,'Chant céleste']],91,94],
 ['Dragélice','Givre',114,124,104,112,250,.1,'Ses ailes de verre jouent toutes seules quand le vent se lève. Il fait semblant de jouer.',[[1,'Souffle sucré'],[1,'Air de lyre'],[92,'Gamme givrée'],[96,'Tempête de dragées']]],
 ['Spectrombone','Ombre',98,120,90,114,210,.22,'Traverse les murs. Son trombone, non. Il l’oublie à chaque fois.',[[1,'Archet hanté'],[1,'Double croche'],[92,'Cri strident'],[95,'Hou-hou bémol']],157,97],
 ['Squelophone','Roc',96,122,98,110,210,.22,'Joue sur ses propres côtes. La quatrième est un peu fausse depuis une chute.',[[1,'Lames de basalte'],[1,'Slap foudroyant'],[92,'Échauffement'],[95,'Clac-clac']],158,97],
 ['Arachnarpe','Flore',104,112,102,116,210,.22,'Tisse des harpes entre les portes. Merci de passer en jouant.',[[1,'Grelots piquants'],[1,'Archet hanté'],[93,'Reflet moqueur'],[96,'Toile accordée']],159,98],
 ['Armurmure','Acier',110,116,132,54,215,.18,'Il n’y a personne à l’intérieur. Il en est le premier surpris.',[[1,'Pas de boléro'],[1,'Blindage'],[93,'Charme grave'],[97,'Marche vide']],160,98],
 ['Miroitelet','Astral',98,114,96,122,215,.22,'Roi d’un royaume qui n’existe que dans les flaques.',[[1,'Glissando irisé'],[1,'Air de lyre'],[95,'Reflet moqueur'],[98,'Éclat de miroir']],161,100],
 ['Oreillion','Vent',128,110,112,64,215,.22,'Roi de la sieste. Son rugissement est un ronflement qui a mal tourné.',[[1,'Contre-ut'],[1,'Gros dodo'],[95,'Berceuse'],[98,'Bâillement royal']],162,100],
 ['Croquinote','Neutre',100,118,92,120,215,.22,'Quelqu’un a commencé à le dessiner, puis est allé goûter. Il continue tout seul.',[[1,'Pliage coupant'],[1,'Fausse note'],[95,'Double croche'],[98,'Coup de crayon']],163,100],
 ['Essi','Astral',120,112,110,118,320,.03,'La septième note. Elle a toujours été là, entre La et Do, à attendre qu’on la joue.',[[1,'Éclat de miroir'],[1,'Aria bulleuse'],[1,'Berceuse'],[1,'Et si…']]],
 ['Mulodrame','Neutre',74,76,68,78,140,.2,'Meurt sur scène tous les soirs. Se relève pour les applaudissements.',[[1,'Morsure'],[1,'Cri strident'],[22,'Coup de tête'],[30,'Fausse note'],[40,'Glands-maracas']]],
 ['Apicello','Flore',70,78,62,84,140,.2,'La reine de la ruche. Son violoncelle est ciré à la main, au miel d’acacia.',[[1,'Piqûre'],[1,'Berceuse'],[20,'Spore-feuille'],[30,'Pluie d’arpèges'],[42,'Grelots piquants']]],
 ['Crapaudiva','Onde',88,78,78,58,150,.18,'Refuse de chanter sous la pluie. Sauf si on insiste. On n’a jamais besoin d’insister.',[[1,'Jet d’eau'],[1,'Cri strident'],[24,'Berceuse'],[32,'Chant des fonds'],[44,'Raz-de-chorale']]],
 ['Luciolaser','Éclair',68,82,64,98,145,.18,'Transforme n’importe quelle clairière en piste de danse. Les hiboux ont porté plainte.',[[1,'Décharge'],[1,'Rafale'],[22,'Échauffement'],[31,'Riff électrique'],[43,'Foudroiement']]],
 ['Champitam','Flore',92,70,88,42,145,.2,'Un orchestre à lui tout seul, et deux petits qui font les chœurs.',[[1,'Spore-feuille'],[1,'Vampigraine'],[20,'Berceuse'],[30,'Pluie d’arpèges'],[42,'Chœur sylvestre']]],
 ['Castapince','Onde',78,92,96,52,155,.18,'Ses castagnettes s’entendent d’un port à l’autre. Il attend toujours un « olé ».',[[1,'Jet d’eau'],[1,'Carapace'],[26,'Griffade'],[34,'Chant des fonds'],[45,'Raz-de-chorale']]],
 ['Chauvécho','Ombre',76,90,70,104,155,.18,'Le vent dans ses ailes joue de l’orgue. Il se guide sur l’accord final.',[[1,'Chut !'],[1,'Bourrasque'],[27,'Cri strident'],[35,'Face B'],[46,'Grand Silence']]],
 ['Murmurombre','Ombre',80,92,80,88,155,.16,'Garde tous les secrets du monde dans un carnet. Il n’a jamais tourné la dernière page.',[[1,'Chut !'],[1,'Berceuse'],[28,'Face B'],[38,'Grand Silence'],[50,'Reflet moqueur']]],
 ['Sifflaigle','Vent',88,98,76,112,205,.1,'Siffle au sommet des montagnes. L’écho lui répond une octave plus bas, par respect.',[[1,'Bourrasque'],[1,'Picorage'],[36,'Cri strident'],[42,'Air de lyre'],[54,'Contre-ut']]],
 ['Tonnorage','Éclair',90,108,82,106,215,.08,'Compte entre l’éclair et le tonnerre. S’il arrive à zéro, courez.',[[1,'Foudroiement'],[1,'Morsure'],[38,'Échauffement'],[45,'Cent aiguilles'],[56,'Slap foudroyant']]],
 ['Rocathédrale','Roc',112,96,128,38,215,.08,'Quand le soleil traverse sa rosace, il se met à jouer. Il faut mille ans pour l’accorder.',[[1,'Éboulement'],[1,'Blindage'],[38,'Rayon d’étoile'],[46,'Lames de basalte'],[58,'Chute d’étoile']]],
 ['Albatrombe','Vent',88,94,80,102,185,.14,'Capitaine au long cours. Sonne le départ, l’arrivée, et la pause goûter.',[[1,'Bourrasque'],[1,'Jet d’eau'],[40,'Cuivres ardents'],[47,'Air de lyre'],[58,'Volée noire']]],
 ['Oursonate','Neutre',116,108,98,52,200,.12,'Un piano à queue, avec des griffes. Il ne joue qu’en smoking, et seulement si on se tait.',[[1,'Fausse note'],[1,'Gros dodo'],[42,'Berceuse'],[49,'Pliage coupant'],[60,'Câlin collant']]],
 ['Tambourasque','Roc',108,104,118,42,200,.12,'Toute une batterie sur le dos. Les solos durent trois jours. Prévoyez une tente.',[[1,'Éboulement'],[1,'Blindage'],[42,'Coup de tête'],[49,'Lames de basalte'],[60,'Clac-clac']]],
 ['Cerfonie','Flore',92,98,84,108,200,.12,'À l’aube, la forêt s’accorde sur ses bois. Il attend que le dernier merle soit prêt.',[[1,'Pluie d’arpèges'],[1,'Chant céleste'],[42,'Berceuse'],[49,'Grelots piquants'],[60,'Toile accordée']]],
 ['Éclipsillon','Ombre',94,102,88,94,200,.12,'Quand il déploie son disque, la lune passe devant le soleil. Face A : la nuit.',[[1,'Face B'],[1,'Berceuse'],[42,'Rayon d’étoile'],[49,'Archet hanté'],[60,'Scratch']]],
 ['Murénéon','Éclair',86,106,78,106,195,.12,'L’enseigne la plus dangereuse du port. Clignote : « Entrez ». N’entrez pas.',[[1,'Riff électrique'],[1,'Jet d’eau'],[40,'Morsure'],[48,'Cent aiguilles'],[59,'Bug sonore']]],
 ['Fanfournaise','Braise',96,110,90,82,205,.12,'Une fanfare entière, avec les pompiers derrière, au cas où.',[[1,'Cuivres ardents'],[1,'Échauffement'],[42,'Mirage brûlant'],[50,'Solo de lave'],[61,'Lustre ardent']]],
 ['Médusoprano','Onde',106,90,98,72,195,.13,'Sa note la plus haute fait briller le plancton jusqu’à l’horizon.',[[1,'Chant des fonds'],[1,'Cri strident'],[40,'Berceuse'],[48,'Cor des abysses'],[59,'Aria bulleuse']]],
 ['Métronarque','Acier',88,98,110,80,200,.12,'Règne sur les secondes. Accorde parfois une minute de grâce, jamais deux.',[[1,'Tempo d’acier'],[1,'Blindage'],[42,'Éboulement'],[50,'Glas profond'],[61,'Pas de boléro']]],
 ['Cactimbale','Flore',102,112,106,70,225,.1,'Chef d’orchestre des dunes. On le salue de loin, très poliment.',[[1,'Grelots piquants'],[1,'Échauffement'],[56,'Coup de tête'],[63,'Ronflement'],[74,'Bongo furieux']]],
 ['Scorpizzicato','Roc',94,120,108,94,230,.1,'Pince si vite qu’on n’entend qu’une seule note. Elle fait mal.',[[1,'Tempête de sable'],[1,'Aiguillon pincé'],[56,'Chut !'],[64,'Lames de basalte'],[75,'Clac-clac']]],
 ['Caravalse','Roc',128,100,114,62,230,.1,'Une caravane entière à lui seul. Il traverse les dunes à trois temps.',[[1,'Tempête de sable'],[1,'Gros dodo'],[57,'Berceuse'],[65,'Lames de basalte'],[76,'Chute d’étoile']]],
 ['Archangélus','Astral',102,106,112,92,235,.09,'Quand il sonne, même les disputes s’arrêtent pour écouter.',[[1,'Chant céleste'],[1,'Blindage'],[60,'Berceuse'],[67,'Clair de lune'],[79,'Glissando irisé']]],
 ['Symphonébule','Astral',140,106,104,72,240,.09,'Porte une galaxie sur le dos. Elle est accordée en la bémol.',[[1,'Chant céleste'],[1,'Chant des fonds'],[62,'Gros dodo'],[69,'Clair de lune'],[80,'Éclat de miroir']]],
 ['Caméléopéra','Ombre',104,110,100,106,235,.09,'Joue tous les rôles, y compris le public. Se rappelle lui-même six fois.',[[1,'Reflet moqueur'],[1,'Cri strident'],[62,'Échauffement'],[70,'Archet hanté'],[81,'Scratch']]],
 ['Gigamixel','Éclair',98,124,100,108,240,.08,'Un vieux morceau qui a trouvé la mise à jour. Il ne saute plus : il atterrit.',[[1,'Bug sonore'],[1,'Fausse note'],[63,'Blindage'],[71,'Cent aiguilles'],[82,'Slap foudroyant']]],
 ['Libelluth','Vent',94,112,88,130,235,.09,'Ses quatre ailes jouent quatre voix. La cinquième, c’est le marais.',[[1,'Air de lyre'],[1,'Rayon d’étoile'],[66,'Berceuse'],[73,'Volée noire'],[84,'Contre-ut']]],
 ['Follégende','Ombre',92,118,88,122,235,.09,'La chanson a retrouvé ses paroles. Maintenant, impossible de s’en débarrasser.',[[1,'Lueur égarée'],[1,'Mirage brûlant'],[67,'Berceuse'],[74,'Archet hanté'],[85,'Hou-hou bémol']]],
 ['Salamandragon','Braise',104,126,96,114,245,.07,'Un solo de lui suffit à faire fondre la scène. Les techniciens portent des bottes.',[[1,'Solo de lave'],[1,'Échauffement'],[69,'Bourrasque'],[77,'Lustre ardent'],[90,'Grand Final']]],
 ['Volcymbale','Roc',132,120,136,44,245,.07,'Un coup de cymbale, une éruption. Il s’excuse après chaque concert.',[[1,'Lames de basalte'],[1,'Cuivres ardents'],[70,'Blindage'],[78,'Chute d’étoile'],[90,'Double croquant']]],
 ['Hérissonar','Éclair',100,120,106,110,240,.08,'Entend une mouche éternuer sur la lune. Lui répond « à tes souhaits ».',[[1,'Cent aiguilles'],[1,'Blindage'],[69,'Morsure'],[77,'Tempo d’acier'],[88,'Slap foudroyant']]],
 ['Krakantate','Onde',114,118,100,92,245,.07,'Compose, dirige, joue et applaudit. Il lui reste deux bras pour le thé.',[[1,'Jet d’encre'],[1,'Face B'],[72,'Cri strident'],[80,'Cor des abysses'],[91,'Aria bulleuse']]],
 ['Léviacor','Onde',108,122,106,104,245,.07,'Un seul appel de son cor, et la mer se retire pour mieux écouter.',[[1,'Cor des abysses'],[1,'Rayon d’étoile'],[72,'Échauffement'],[80,'Gamme givrée'],[92,'Aria bulleuse']]],
 ['Origamajor','Neutre',98,120,90,134,240,.08,'Mille plis, pas une rature. Défile seul, mais très en rang.',[[1,'Pliage coupant'],[1,'Air de lyre'],[72,'Échauffement'],[80,'Glands-maracas'],[92,'Coup de crayon']]],
 ['Abyssonnerie','Acier',128,122,130,58,245,.07,'Trois cloches au fond de la mer. Quand elles sonnent, les bateaux font demi-tour.',[[1,'Glas profond'],[1,'Morsure'],[74,'Blindage'],[82,'Pas de boléro'],[93,'Marche vide']]],
 ['Écurumba','Neutre',106,126,96,132,250,.06,'Trois jours de carnaval par semaine. Le reste du temps, elle répète.',[[1,'Glands-maracas'],[1,'Double croche'],[78,'Échauffement'],[86,'Pliage coupant'],[96,'Coup de crayon']]],
 ['Carrossonge','Flore',146,112,128,42,250,.06,'Avance en dormant. Dépose toujours ses passagers à la bonne adresse, à minuit pile.',[[1,'Ronflement'],[1,'Gros dodo'],[78,'Berceuse'],[87,'Bongo furieux'],[97,'Toile accordée']]],
 ['Épouvirtuose','Ombre',108,126,106,106,250,.06,'Les corbeaux réservent leurs places un an à l’avance. Il joue sans regarder.',[[1,'Archet hanté'],[1,'Berceuse'],[81,'Double croche'],[88,'Scratch'],[97,'Hou-hou bémol']]],
 ['Corbourrasque','Vent',102,126,94,132,250,.06,'Il arrive avant le vent. Le vent est vexé.',[[1,'Volée noire'],[1,'Double croche'],[80,'Lueur égarée'],[88,'Contre-ut'],[98,'Bâillement royal']]],
 ['Glacimiral','Givre',118,104,122,42,215,.09,'Commande une flotte de glaçons. Elle fond un peu au printemps, mais le moral tient.',[[1,'Souffle glacé'],[1,'Blindage'],[44,'Coup de tête'],[52,'Blizzard sonore'],[64,'Gamme givrée']]],
 ['Cavalcadence','Acier',108,120,112,126,255,.06,'Il a enfin quitté le manège. Le manège essaie de le rattraper.',[[1,'Tour de manège'],[1,'Bourrasque'],[86,'Double croche'],[92,'Pleine puissance'],[102,'Marche vide']]],
 ['Popéra','Braise',110,128,98,112,255,.06,'Trois actes, deux entractes, un seau de caramel. La salle finit toujours couverte de maïs.',[[1,'Pop-pop-pop'],[1,'Double croche'],[85,'Cri strident'],[92,'Lustre ardent'],[102,'Grand Final']]],
 ['Sérénalune','Astral',106,118,104,132,260,.06,'Joue de la harpe au clair de lui-même. Les marées règlent leurs pas dessus.',[[1,'Clair de lune'],[1,'Berceuse'],[88,'Air de lyre'],[94,'Glissando irisé'],[104,'Éclat de miroir']]],
 ['Cosmorchestre','Acier',116,122,124,86,260,.06,'Soixante musiciens dans un seul scaphandre. Il a enfin reçu des applaudissements, de très loin.',[[1,'Coulisse cosmique'],[1,'Clair de lune'],[88,'Blindage'],[95,'Pas de boléro'],[104,'Marche vide']]],
 ['Toccatastrophe','Roc',130,128,134,48,260,.05,'Quand il s’assoit au clavier, on évacue la vallée. Puis on revient, parce que c’est beau.',[[1,'Chute d’étoile'],[1,'Blindage'],[89,'Lustre ardent'],[96,'Double croquant'],[106,'Clac-clac']]],
 ['Toucantatrice','Vent',108,126,100,130,260,.06,'Son contre-contre-ut ouvre les noix de coco à trois kilomètres.',[[1,'Contre-ut'],[1,'Cri strident'],[90,'Double croche'],[97,'Bâillement royal'],[107,'Pliage coupant']]],
 ['Gorillégro','Flore',138,130,120,74,265,.05,'Quatre bongos, un seul tempo : vite. La vallée d’en face a fini par le suivre.',[[1,'Bongo furieux'],[1,'Échauffement'],[91,'Lames de basalte'],[98,'Toile accordée'],[108,'Câlin collant']]],
 ['Contrebasilic','Ombre',112,128,108,116,265,.05,'Son regard ne change personne en pierre. Il endort, simplement, en si grave.',[[1,'Charme grave'],[1,'Berceuse'],[91,'Archet hanté'],[98,'Hou-hou bémol'],[108,'Page blanche']]],
 ['Satellirat','Acier',106,122,114,122,265,.05,'Diffuse sa station dans toute la galaxie. Toujours pas d’auditeur, mais de très belles vues.',[[1,'Pleine puissance'],[1,'Bug sonore'],[93,'Blindage'],[99,'Éclat de miroir'],[109,'Marche vide']]],
 ['Discothéminou','Ombre',108,130,100,130,265,.05,'La fête commence quand il se lève. Il se lève à minuit, s’étire, et se recouche.',[[1,'Scratch'],[1,'Slap foudroyant'],[94,'Berceuse'],[100,'Hou-hou bémol'],[110,'Page blanche']]],
 ['Boléromega','Acier',118,128,126,94,270,.05,'Le même pas depuis toujours, mais maintenant la terre entière le fait avec lui.',[[1,'Pas de boléro'],[1,'Lustre ardent'],[94,'Échauffement'],[101,'Pleine puissance'],[111,'Marche vide']]],
 ['Pégarpège','Astral',112,126,106,128,270,.05,'Chaque plume est une corde. En vol, il laisse un accord derrière lui, comme un sillage.',[[1,'Glissando irisé'],[1,'Air de lyre'],[95,'Berceuse'],[102,'Contre-ut'],[112,'Dernière note']]],
 ['Escargantua','Givre',142,114,142,32,265,.05,'Sept étages, sept notes, un appétit. Il a mis un an à monter jusqu’ici.',[[1,'Gamme givrée'],[1,'Gros dodo'],[95,'Carapace'],[102,'Double croquant'],[112,'Tempête de dragées']]],
 ['Axolossal','Onde',134,122,112,96,270,.05,'Quand sa voix repousse, elle repousse en plus grand. Les vitres aussi, il faudra les refaire.',[[1,'Aria bulleuse'],[1,'Gros dodo'],[95,'Cri strident'],[102,'Raz-de-chorale'],[112,'Câlin collant']]],
 ['Guimammouth','Neutre',148,118,116,72,270,.05,'Disparu depuis dix mille ans, retrouvé dans un paquet de bonbons.',[[1,'Câlin collant'],[1,'Gros dodo'],[96,'Coup de tête'],[103,'Glands-maracas'],[113,'Tempête de dragées']]],
 ['Macaroyal','Roc',118,124,138,86,270,.05,'Trois parfums, trois rythmes, une couronne. On ne le mange pas : on demande audience.',[[1,'Double croquant'],[1,'Carapace'],[96,'Échauffement'],[103,'Câlin collant'],[113,'Chute d’étoile']]],
 ['Polterguitare','Ombre',110,134,98,126,275,.05,'Hante les salles de concert. Les régisseurs lui laissent une loge.',[[1,'Hou-hou bémol'],[1,'Slap foudroyant'],[97,'Cri strident'],[104,'Scratch'],[114,'Page blanche']]],
 ['Requiemosaure','Roc',122,138,116,96,280,.04,'Soixante-dix millions d’années de silence, puis un solo. Ça valait l’attente.',[[1,'Clac-clac'],[1,'Morsure'],[97,'Échauffement'],[104,'Double croquant'],[114,'Chute d’étoile']]],
 ['Tarentulyre','Flore',114,126,112,124,275,.05,'Quand elle joue, on danse. On ne choisit pas. C’est une vieille tradition.',[[1,'Toile accordée'],[1,'Hou-hou bémol'],[98,'Berceuse'],[105,'Bongo furieux'],[115,'Archet hanté']]],
 ['Armurtissimo','Acier',122,132,144,58,280,.04,'Il n’y a toujours personne dedans. Mais maintenant, personne chante très fort.',[[1,'Marche vide'],[1,'Blindage'],[98,'Charme grave'],[105,'Pas de boléro'],[115,'Clac-clac']]],
 ['Paonorama','Astral',110,128,108,132,280,.04,'Dans chacun de ses miroirs, le même paysage, un peu plus beau.',[[1,'Éclat de miroir'],[1,'Air de lyre'],[100,'Reflet moqueur'],[106,'Glissando irisé'],[116,'Dernière note']]],
 ['Matelion','Vent',146,122,124,72,280,.04,'Le seul roi à gouverner entièrement couché. Son peuple est très reposé.',[[1,'Bâillement royal'],[1,'Gros dodo'],[100,'Câlin collant'],[106,'Contre-ut'],[116,'Ronflement']]],
 ['Chefdœuvre','Neutre',114,132,106,128,285,.04,'Il s’est terminé tout seul, un soir, avec les couleurs qui restaient. Il ne retoucherait rien.',[[1,'Coup de crayon'],[1,'Pliage coupant'],[100,'Glissando irisé'],[107,'Toile accordée'],[117,'Et si…']]],
].map((a,id)=>({id,name:a[0],t:a[1],hp:a[2],atk:a[3],def:a[4],spd:a[5],xp:a[6],catch:a[7],desc:a[8],learn:a[9],evo:a[10],evoL:a[11]}));
const ITEMS={
 capsule:{n:'Grelot',ic:'grelot',d:'Son tintement invite un Brouha sauvage à devenir ton ami.',price:60,cap:1},
 grelotor:{n:'Grelot d’or',ic:'grelotor',d:'Un tintement si pur que presque aucun Brouha n’y résiste.',price:220,cap:2.1},
 baume:{n:'Baume',ic:'baume',d:'Rend 25 PV à un Brouha.',price:40,heal:25},
 elixir:{n:'Sirop de miel',ic:'elixir',d:'Rend 70 PV et soigne brûlure, paralysie et sommeil.',price:120,heal:70,cure:1},
 tisane:{n:'Tisane tonique',ic:'tisane',d:'Remet sur pied un Brouha K.O. avec la moitié de ses PV.',price:180,revive:.5},
};
const MAXLV=120,needXp=l=>Math.round(l*12+Math.max(0,l-25)*l*1.1);
function calc(c){const s=SP[c.id],L=c.lvl,f=b=>Math.floor(2*b*L/100)+5;c.maxhp=Math.floor(2*s.hp*L/100)+L+10;c.atk=f(s.atk);c.def=f(s.def);c.spd=f(s.spd)}
function movesAt(id,lvl){return[...new Set(SP[id].learn.filter(x=>x[0]<=lvl).map(x=>x[1]))].slice(-4)}
function mkCreature(id,lvl){const c={id,lvl,xp:0,moves:movesAt(id,lvl)};calc(c);c.hp=c.maxhp;return c}
const cname=c=>SP[c.id].name;
const typeMul=(mt,dt)=>(EFF[mt]&&EFF[mt][dt])||1;

/* ===================== CARTES ===================== */
const MAPS={};
const SOLIDG=new Set(['~','#','v','l']),SOLIDO=new Set([...'TPYXBROLSUKHFNGVZAQJWIEMC1234567890%&$*+()']);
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
 m.npc({x:11,y:33,dir:1,char:'rando',name:'Basile',trainer:1,sight:4,team:[[4,5],[19,6]],prize:60,talk:['Un promeneur ! Tu entends ce bruissement ? C’est mon équipe !'],lose:'Le bois murmure que tu as du talent…',after:['Les Champitous sortent après la pluie. Tapote un tronc, tu verras.']})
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

/* ===================== CHAPITRE 2 : LES TERRES DU TEMPO ===================== */
room('center2','Refuge du Port',['#############','#############','#kp..m_..pkk#','#...........#','#..ccccccc..#','#...........#','#h.........h#','#...........#','#p.........p#','######D######'],{floor:'carreau',fcol:'#b4d4f0',wallc:'#dceaf8',rugs:[[4,6,5,2,'#3f78c8']],deco:[['fen',3],['notes',8],['fen',10]]})
 .npc({x:6,y:3,dir:0,char:'nurse2',name:'Soigneur Marin',talk:'nurse',fixed:1});
room('shop2','Comptoir des Marées',['#############','#############','#eee.bkb.eee#','#...........#','#...ccccc...#','#...........#','#ee.......bb#','#...........#','#p.........p#','######D######'],{wallc:'#d4ecec',rugs:[[4,6,5,2,'#2f9a94']],deco:[['fen',4],['carte',8]]})
 .npc({x:6,y:3,dir:0,char:'vendeuse',name:'Perle, marchande',talk:'shop',fixed:1});
room('opera','Opéra du Grand Large',['###############','###############','#p.o_..k..o_.p#','#.............#','#....ccccc....#','#.............#','#hhhh.....hhhh#','#hhhh.....hhhh#','#hhhh.....hhhh#','#.............#','#######D#######'],{wallc:'#e8b8b8',music:'port',rugs:[[6,3,3,7,'#a82848']],deco:[['notes',3],['fen',7],['notes',11]]})
 .npc({x:7,y:3,dir:0,char:'diva',name:'La Castafolle',talk:'diva',fixed:1});
const TW=(id,n,rows,o)=>room(id,n,rows,{wallc:'#6a4a7a',floor:'carreau',fcol:'#a890c0',music:'tour',tour:1,...o});
TW('tour1','Tour du Métronome, 1er étage',['###############','###############','#g.k..m_..k..g#','#.............#','#..kk.....kk..#','#.............#','#.............#','#..kk.....kk..#','#.............#','#p...........p#','#######D#######'],{rugs:[[6,3,3,7,'#7a2f6a']],deco:[['horloge',3],['fen',7],['horloge',11]]})
 .npc({x:6,y:8,dir:2,char:'sbire',name:'Unisson Do',trainer:1,sight:3,team:[[37,38],[26,38]],prize:480,talk:['Un. Deux. Un. Deux. Tu marches à contretemps.'],lose:'… Trois ?',after:['Un. Deux… Trois ? Tiens, c’est joli, trois.'],fixed:1})
 .npc({x:9,y:5,dir:1,char:'sbire',name:'Unisson Mi',trainer:1,sight:3,team:[[37,39],[32,39],[37,39]],prize:520,talk:['Le Maestro a horreur des solistes.'],lose:'Fausse note…',after:['Avant, je jouais du triangle. J’adorais le triangle.'],fixed:1});
TW('tour2','Tour du Métronome, 2e étage',['###############','###############','#k.g..o_..g..k#','#.............#','#.kkk.....kkk.#','#.............#','#.............#','#.kkk.....kkk.#','#.............#','#p...........p#','#######D#######'],{rugs:[[6,3,3,7,'#8a2f4a']],deco:[['horloge',2],['horloge',7],['horloge',12]]})
 .npc({x:7,y:5,dir:0,char:'bemol',name:'Bémol, bras droit',trainer:1,sight:0,talk:'bemol',fixed:1});
TW('sommet','Sommet du Métronome',['###############','###############','#g.....o_....g#','#.............#','#.............#','#.............#','#.............#','#.............#','#.............#','#p...........p#','#######D#######'],{music:'tour',rugs:[[5,3,5,6,'#a82848']],deco:[['fen',3],['horloge',7],['fen',11]]})
 .npc({x:7,y:4,dir:0,char:'maestro',name:'Maestro Métronome',trainer:1,sight:0,talk:'maestro',fixed:1});
for(const[a,b]of[['tour1','tour2'],['tour2','sommet']]){MAPS[a].o[2][7]='';MAPS[a].o[2][6]='';MAPS[a].o[1][7]='D';MAPS[a].up=7;MAPS[a].warp(7,1,b,7,MAPS[b].h-2,3);MAPS[b].warp(MAPS[b].door,MAPS[b].h-1,a,7,2,0)}

(function port(){const m=new GMap('port','Port-Refrain',50,40,'q',{pal:'port',music:'port',amb:'gulls'}),r=m.rng;m.wild={r:[[28,34,28],[35,24,28],[33,18,29],[29,12,29],[20,12,27]],rate:.12};
 m.rect(0,28,50,12,'~').rect(0,26,50,2,'s');for(let x=0;x<50;x++)if(r()<.5)m.set(x,28,'s');
 for(let y=0;y<26;y++)for(let x=0;x<50;x++){const d=Math.min(x,y,49-x);if(d<2)m.o[y][x]='T'}
 m.blob(8,20,6,4,'.').blob(42,20,6,4,'.').blob(9,6,6.5,3.4,'.').blob(41,6,6.5,3.4,'.');m.blob(8,20.5,4,2.4,',','.').blob(42.5,20.5,4,2.4,',','.').blob(8,5.4,4,1.8,',','.');
 m.rect(23,26,4,9,'b').rect(18,33,14,3,'b');
 m.house('center2',8,13,5,2,{roof:'#4a86d8',win:[0,3.7],sign:'coeur',scol:'#5aa0f0',wall:'#f0f6fc',style:'bois'},'center2',6,8);
 m.house('opera',20,11,9,4,{roof:'#b83a58',win:[0,1.4,6.4,7.8],sign:'note',scol:'#ffc23a',wall:'#fbe6c8',style:'pierre',rh:72},'opera',7,9);
 m.house('shop2',37,13,5,2,{roof:'#2f9a94',win:[0,3.7],sign:'sac',scol:'#e08a3a',chim:.6},'shop2',6,8);
 for(const[x,y,roof,wall,st,ch]of[[13,6,'#efa02e','#fff0d8','',3.4],[31,6,'#8a5cc0','#f4e4f0','bois',.6],[15,23,'#e0705a','#f8ecdc','pierre',0],[31,23,'#5a9a5a','#f4f0dc','',3.5]]){m.houses.push({id:'dp'+x+y,x,y,w:5,door:2,roof,wall,style:st||undefined,win:[0,3.7],chim:ch||undefined});for(let j=y-2;j<=y;j++)for(let i=x;i<x+5;i++){m.set(i,j,'q');m.o[j][i]='H'}}
 for(let y=18;y<=20;y++)for(let x=24;x<=26;x++)m.o[y][x]='H';m.fount=[24,20];
 for(const y of[0,1])for(const x of[23,24,25,26])m.o[y][x]='';for(const x of[24,25])m.set(x,0,'=');m.rect(23,0,4,8,'q');
 for(const x of[48,49])for(const y of[15,16])m.set(x,y,'q');
 for(const[x,y]of[[18,14],[30,14],[13,21],[37,21],[22,25],[27,25],[21,3],[28,3],[46,13]])m.put(x,y,'L');for(const[x,y]of[[19,17],[30,17],[19,21],[31,19]])m.put(x,y,'C');for(const[x,y]of[[4,26],[11,27],[17,27],[33,27],[40,26],[46,27]])m.put(x,y,'Y');for(const[x,y]of[[19,33],[20,33],[30,35]])m.put(x,y,'B');
 m.scatter('f',.08,'.').scatter('B',.03,'.');
 m.warp(24,0,'neige',19,44,3).warp(25,0,'neige',20,44,3).warp(49,15,'engrenages',1,19,2).warp(49,16,'engrenages',1,20,2);
 m.sign(21,24,'PORT-REFRAIN','Ville des chansons, des marées et des chansons sur les marées.').sign(28,5,'↑ Cimes du Givre','Couvrez vos oreilles. Vraiment.').sign(45,17,'→ Vallée des Engrenages','Attention aux doigts.');
 m.npc({x:25,y:32,dir:0,char:'marin',name:'Capitaine Ressac',talk:'ferry',fixed:1}).npc({x:23,y:16,dir:0,char:'zoe',name:'Zoé',talk:'zoe3',fixed:1}).npc({x:13,y:17,dir:0,char:'girl',name:'Colombe',talk:['Tous les musiciens jouent pareil, maintenant. Clic, clac, clic, clac.','Hier encore, mon père inventait une chanson par jour.']}).npc({x:36,y:17,dir:1,char:'old',name:'Vieux loup de mer',talk:['La mer, elle, n’a jamais tenu un tempo. C’est pour ça qu’on l’aime.']})
  .npc({x:24,y:3,dir:0,char:'sbire',name:'Unisson Ré',trainer:1,sight:4,fixed:1,team:[[26,28],[37,29]],prize:300,talk:['Halte ! Circulation au pas. Une, deux. Une, deux.'],lose:'Désynchronisé…',after:['Je… je peux danser ?']})
  .npc({x:46,y:15,dir:1,char:'sbire',name:'Unisson Fa',trainer:1,sight:4,fixed:1,team:[[37,29],[33,30]],prize:320,talk:['Ta démarche est irrégulière. C’est interdit.'],lose:'Erreur de rythme.',after:['Mes pieds font ce qu’ils veulent ! C’est merveilleux !']});
 m.item(4,18,'elixir',2).item(45,22,'grelotor',2).item(29,34,'tisane').item(5,4,'capsule',5)})();
MAPS.lac.npc({x:14,y:18,dir:1,char:'marin',name:'Capitaine Ressac',talk:'ferry',fixed:1,c2:1});MAPS.village.npc({x:24,y:20,dir:1,char:'zoe',name:'Zoé',talk:'zoeC2',fixed:1,c2:1});

(function neige(){const m=new GMap('neige','Cimes du Givre',40,46,'#',{pal:'neige',music:'neige',amb:'snow'}),r=m.rng;m.wild={r:[[24,34,31],[36,10,33],[32,18,31],[30,20,32],[29,14,32]],rate:.12};
 const p=[[19,45],[19,38],[10,34],[9,26],[18,22],[29,24],[33,17],[27,10],[18,8]];m.path(p,4,'n').blob(10,34,6,4,'n').blob(9,25,5.4,4,'n').blob(30,24,6,5,'n').blob(30,37,6.4,4.4,'n').path([[20,39],[30,37]],3,'n').blob(32,15,4.4,4,'n').blob(18,8,8,4.6,'n').blob(18,22,5,3.4,'n').path([[9,24],[8,15]],3,'n').blob(8,14,4,3.4,'n');
 m.blob(30,37.6,3.8,2.4,',','n').blob(9,35.4,3,1.8,',','n').blob(8,24,2.6,2.2,',','n').blob(31.4,26,2.8,2,',','n').blob(33,14,2.2,2,',','n').blob(18,22.4,3.4,2,'i','n').blob(20,9.4,4.4,2,'i','n').blob(8,14,2,1.5,'~','n');
 for(const x of[18,19,20,21]){m.set(x,45,'n');m.set(x,44,'n')}for(const x of[19,20])m.warp(x,45,'port',x+5,1,0);
 m.scatter('N',.35,'#',(x,y)=>[[1,0],[-1,0],[0,1],[0,2],[0,-1]].every(([a,b])=>m.tile(x+a,y+b)==='#')).scatter('N',.05,'n').scatter('O',.035,'n').scatter('K',.012,'n').clear([[19,45],[19.5,39],[11,35],[10,27],[18,23],[29.5,25],[33.5,18],[27.5,11],[18,9]]);
 m.npc({x:12,y:32,dir:0,char:'skieur',name:'Blaise',trainer:1,sight:4,team:[[24,32],[30,32]],prize:360,talk:['Quelle poudreuse ! Et quel silence… enfin, presque.'],lose:'Avalanche !',after:['Les Flocolins évoluent quand ils ont assez couru.']}).npc({x:28,y:26,dir:1,char:'skieur',name:'Neva',trainer:1,sight:4,team:[[32,33],[24,33],[29,34]],prize:390,talk:['On glisse, on tourne, on s’affronte !'],lose:'Gamelle.',after:['Isolde chante au sommet. Seule, depuis des années.']})
  .npc({x:18,y:7,dir:0,char:'isolde',name:'Isolde, gardienne des Cimes',trainer:1,sight:0,talk:'g4',fixed:1});
 m.item(8,17,'grelotor',2).item(33,37,'elixir',3).item(36,24,'tisane',2).item(5,34,'baume',4);m.sign(22,43,'CIMES DU GIVRE','La gardienne Isolde n’accepte que les voix sincères.')})();

(function engrenages(){const m=new GMap('engrenages','Vallée des Engrenages',50,38,'#',{pal:'engrenages',music:'engrenages',amb:'sparks'}),r=m.rng;m.wild={r:[[26,30,35],[34,20,35],[37,22,36],[33,18,35],[31,12,35]],rate:.12};
 const p=[[0,19],[8,19],[13,10],[23,8],[28,17],[23,27],[33,31],[41,24],[41,10]];m.path(p,4,'e').blob(13,11,6,4,'e').blob(27,17,6,5,'e').blob(24,28,6,4,'e').blob(41,24,5,5,'e').blob(41,9,5.4,4.4,'e').blob(9,28,6,4.4,'e').path([[8,20],[9,28]],3,'e');
 m.blob(8,29,3.8,2.4,'.','e').blob(8,29,3,1.8,',','.').blob(13,8.6,3.2,1.6,'.','e').blob(13,8.6,2.6,1.2,',','.').blob(29.6,19,3,2.2,'.','e').blob(29.6,19,2.4,1.8,',','.').blob(25,30,3.2,1.6,'.','e').blob(25,30,2.6,1.2,',','.').blob(43,26,2.2,2.4,',','e').blob(23,13,2,1.4,'~','e');
 for(const y of[18,19,20,21]){m.set(0,y,'e');m.set(1,y,'e')}for(const y of[19,20])m.warp(0,y,'port',48,y-4,1);
 m.scatter('G',.12,'#',(x,y)=>[[1,0],[-1,0],[0,1],[0,2],[0,-1]].every(([a,b])=>m.tile(x+a,y+b)==='#')).scatter('G',.03,'e').scatter('O',.02,'e').scatter('L',.012,'e').clear([[0,19],[8.5,19.5],[13.5,11],[23,9],[28.5,17],[23.5,27],[33,31.5],[41.5,24],[41.5,9]]);
 m.house('tour1',38,7,7,3,{roof:'#6a3f8a',win:[0,1.2,4.8,6],sign:'note',scol:'#d8486a',wall:'#a89cc0',style:'pierre',rh:120},'tour1',7,9);
 m.npc({x:15,y:13,dir:0,char:'ouvrier',name:'Rivet',trainer:1,sight:4,team:[[26,35],[34,36]],prize:420,talk:['Pause café terminée ! En garde !'],lose:'Un boulon a sauté.',after:['Avant, chaque machine avait sa chanson. Maintenant, tout fait tic-tac.']}).npc({x:25,y:25,dir:0,char:'ouvrier',name:'Clavette',trainer:1,sight:4,team:[[33,36],[37,36],[26,37]],prize:450,talk:['Attention, je suis remontée à bloc !'],lose:'Détraquée…',after:['Victor saura t’ouvrir la tour. S’il pense que tu le mérites.']})
  .npc({x:41,y:22,dir:0,char:'victor',name:'Victor, gardien des Rouages',trainer:1,sight:0,talk:'g5',fixed:1}).npc({x:41,y:8,dir:0,char:'sbire',name:'Unisson Sol',talk:'gate5',gate:5,fixed:1});
 m.item(6,30,'grelotor',3).item(45,24,'elixir',3).item(20,29,'tisane',2).item(30,14,'baume',5);m.sign(4,17,'VALLÉE DES ENGRENAGES','Gardien : Victor. Silence interdit, vacarme obligatoire. (rayé) TEMPO OBLIGATOIRE.')})();

/* ===================== CHAPITRE 3 : L'ÉCHO SANS FIN ===================== */
room('center3','Refuge de l’Oasis',['#############','#############','#kp..m_..pkk#','#...........#','#..ccccccc..#','#...........#','#h.........h#','#...........#','#p.........p#','######D######'],{wallc:'#fbe0b4',rugs:[[4,6,5,2,'#d8743a']],deco:[['fen',3],['notes',8],['fen',10]]})
 .npc({x:6,y:3,dir:0,char:'nurse3',name:'Soigneuse Samia',talk:'nurse',fixed:1});
room('shop3','Souk des Échos',['#############','#############','#eee.bkb.eee#','#...........#','#...ccccc...#','#...........#','#ee.......bb#','#...........#','#p.........p#','######D######'],{wallc:'#f4c890',rugs:[[4,6,5,2,'#a83a5a']],deco:[['cadre',4],['carte',8]]})
 .npc({x:6,y:3,dir:0,char:'vendeur',name:'Idir, marchand',talk:'shop',fixed:1});

(function desert(){const m=new GMap('desert','Dunes Chantantes',52,44,'#',{pal:'desert',music:'desert',amb:'sand'}),r=m.rng;m.wild={r:[[40,28,47],[41,24,48],[42,20,48],[43,20,47],[30,8,48]],rate:.12};
 const p=[[25,41],[25,33],[12,30],[10,20],[22,16],[36,20],[42,12],[30,6],[24,3],[24,0]];m.path(p,5,'s').blob(25,36,13,6,'s').blob(11,29,8,5,'s').blob(11,19,7,5,'s').blob(24,16,7,4.6,'s').blob(38,20,9,6,'s').blob(42,11,6,4.6,'s').blob(40,34,7,5,'s').path([[33,36],[40,34]],4,'s');
 m.rect(0,40,52,4,'~').rect(22,38,8,2,'s').rect(24,39,4,4,'b');m.blob(25,33,4,2.2,'~','s').blob(25,33,5.4,3.2,'.','s');
 m.blob(11,30,4,2.2,',','s').blob(9,18,3.4,2.2,',','s').blob(39,22,4,2.4,',','s').blob(44,10,2.6,2.2,',','s').blob(41,34,4,2.4,',','s').blob(22,15,3,1.6,',','s');
 for(const y of[0,1,2])for(const x of[23,24,25,26])m.set(x,y,'s');
 m.scatter('A',.05,'s').scatter('O',.03,'s').scatter('A',.05,'#',(x,y)=>[[1,0],[-1,0],[0,1],[0,2],[0,-1]].every(([a,b])=>m.tile(x+a,y+b)==='#'));
 m.house('center3',14,36,5,2,{roof:'#e07a3a',win:[0,3.7],sign:'coeur',scol:'#ff7a5a',wall:'#fbe6c4',flat:1},'center3',6,8);m.house('shop3',32,36,5,2,{roof:'#b83a5a',win:[0,3.7],sign:'sac',scol:'#ffc23a',wall:'#f4d4a4',flat:1},'shop3',6,8);
 for(const[x,y]of[[20,31],[30,31],[19,35],[31,35],[22,38],[29,38]])m.put(x,y,'Y');m.put(23,38,'L').put(28,38,'L');
 m.clear([[25,41],[25.5,37],[17,37.5],[13,31],[11,21],[22,17],[36,21],[42,13],[31,7],[24,4],[24,0]]).clear([[25.5,37.5],[34,37.5],[40,35]]).clear([[25.5,38],[19,34],[13,31]]);
 for(const x of[24,25])m.warp(x,0,'ciel',x-4,42,3);
 m.npc({x:26,y:41,dir:0,char:'marin',name:'Capitaine Ressac',talk:'ferry',fixed:1}).npc({x:21,y:37,dir:0,char:'zoe',name:'Zoé',talk:'zoe4',fixed:1}).npc({x:12,y:26,dir:0,char:'nomade',name:'Tarik',trainer:1,sight:4,fixed:1,team:[[42,49],[40,49]],prize:620,talk:['Tu as dit quelque chose ? … Tu as dit quelque chose ? … Ah non, c’est la dune.'],lose:'Perdu… perdu… perdu…',after:['Ici, chaque mot revient trois fois. Hier, c’était deux.']}).npc({x:31,y:19,dir:1,char:'nomade',name:'Noor',trainer:1,sight:4,fixed:1,team:[[43,50],[41,50],[40,50]],prize:660,talk:['Le vent joue ma chanson d’hier. À l’envers. Bats-toi, ça me changera !'],lose:'Du sable plein les oreilles.',after:['Sahel médite au nord-est. Essaie de ne pas crier son nom.']})
  .npc({x:42,y:10,dir:0,char:'sahel',name:'Sahel, gardien des Dunes',trainer:1,sight:0,talk:'g6',fixed:1}).npc({x:24,y:3,dir:0,char:'nomade',name:'Guetteuse du vent',talk:'gate6',gate:6,fixed:1});
 m.item(42,35,'grelotor',4).item(7,20,'elixir',4).item(38,17,'tisane',2).item(6,30,'baume',6);m.sign(30,38,'DUNES CHANTANTES','Parlez une seule fois, s’il vous plaît.')})();

(function ciel(){const m=new GMap('ciel','Jardins du Ciel',44,46,'v',{pal:'ciel',music:'ciel',amb:'petals'}),r=m.rng;m.wild={r:[[45,28,52],[47,22,53],[48,14,53],[28,14,52],[31,12,52]],rate:.12};
 const p=[[20,44],[20,37],[9,32],[10,22],[22,18],[34,22],[35,11],[21,6],[21,0]];m.path(p,3,'o').blob(20,38,7,5,'o').blob(9,30,6,5,'o').blob(11,20,5.4,4.4,'o').blob(22,18,6,4.4,'o').blob(34,22,6.4,5.4,'o').blob(34,10,6,4.6,'o').blob(21,7,6.6,4.4,'o').blob(33,36,6,4.6,'o').path([[24,38],[33,36]],3,'b');
 m.blob(20,38,4.6,3,'.','o').blob(9,30,4.2,3.2,'.','o').blob(34,22,4.6,3.6,'.','o').blob(33,36,4.2,3,'.','o').blob(22,18,3.8,2.6,'.','o');
 m.blob(8,31,3,2,',','.').blob(35,23,3,2.2,',','.').blob(33,36.6,3.2,2,',','.').blob(23,17,2.4,1.6,',','.').blob(17,39,2,1.6,',','.').blob(10,19,1.8,1.4,'~','o');
 for(const x of[19,20,21,22]){m.set(x,43,'o');m.set(x,44,'o');m.set(x,45,'o')}for(const x of[20,21])m.warp(x,45,'desert',x+4,1,0);for(const y of[0,1,2,3])for(const x of[20,21,22,23])m.set(x,y,'o');
 m.scatter('Q',.045,'o').scatter('C',.05,'.').scatter('f',.14,'.').scatter('K',.012,'o').clear([[20,45],[20.5,38],[10,32],[11,22],[22,19],[34,22.5],[35,12],[22,7],[21,0]]);
 for(const x of[21,22])m.warp(x,0,'echo',x-4,40,3);
 m.npc({x:11,y:27,dir:0,char:'berger',name:'Alizée',trainer:1,sight:4,fixed:1,team:[[45,53],[47,53]],prize:760,talk:['Attention au bord ! Et attention à moi !'],lose:'Mes moutons s’envolent…',after:['Les Nimbelins comptent les humains pour s’endormir.']}).npc({x:28,y:19,dir:1,char:'berger',name:'Zéphyr',trainer:1,sight:4,fixed:1,team:[[46,54],[28,54],[48,54]],prize:800,talk:['D’en haut, on voit la spirale. Elle grandit. On y va ?'],lose:'Trou d’air !',after:['Tous les échos du monde montent jusqu’ici. Et après… ils tournent en rond.']})
  .npc({x:34,y:9,dir:0,char:'celeste',name:'Céleste, gardienne du Ciel',trainer:1,sight:0,talk:'g7',fixed:1}).npc({x:21,y:3,dir:0,char:'bemol',name:'Bémol, éclaireur',talk:'gate7',gate:7,fixed:1});
 m.item(35,37,'grelotor',4).item(8,28,'elixir',4).item(37,20,'tisane',3).item(12,18,'baume',6);m.sign(23,42,'JARDINS DU CIEL','Prière de ne rien laisser tomber.')})();

(function echo(){const m=new GMap('echo','Cœur de l’Écho',36,44,'v',{pal:'echo',music:'echo',dark:1,amb:'spores'}),r=m.rng;m.wild={r:[[49,36,56],[50,34,57],[32,14,56],[23,2,58]],rate:.055,floor:'z'};
 m.path([[17,43],[17,36],[27,33],[28,24],[17,22],[7,20],[8,11],[17,8]],3,'z').blob(17,37,5,3.4,'z').blob(28,29,4.4,4,'z').blob(17,22,5,3.4,'z').blob(7,16,4.4,4.6,'z').blob(17,7,7,5,'z').path([[17,22],[26,14]],2,'z').blob(27,13,4,3.4,'z');
 m.scatter('J',.045,'z').scatter('K',.04,'z').clear([[17,43],[17.5,37],[27,34],[28,25],[17,23],[8,21],[8.5,12],[17,9]]).clear([[17,23],[26,14]]);
 for(const x of[16,17,18,19]){m.set(x,42,'z');m.set(x,43,'z')}for(const x of[17,18])m.warp(x,43,'ciel',x+4,1,0);for(let y=4;y<=11;y++)for(let x=14;x<=20;x++)if(m.g[y][x]==='z')m.o[y][x]='';for(const[x,y]of[[12,5],[22,5],[12,10],[22,10]])if(m.g[y][x]==='z')m.put(x,y,'J');
 m.npc({x:29,y:29,dir:0,char:'severin',name:'Écho de Séverin',trainer:1,sight:4,fixed:1,team:[[19,55],[9,57]],prize:900,talk:['Chut… Entends-tu les feuilles… les feuilles… les feuilles…'],lose:'… bien beau son… beau son…',after:['(L’écho répète la même phrase, encore et encore.)']}).npc({x:18,y:21,dir:0,char:'ignace',name:'Écho d’Ignace',trainer:1,sight:4,fixed:1,team:[[16,57],[11,58]],prize:940,talk:['PLUS FORT ! PLUS FORT ! PLUS FORT !'],lose:'… fort… fort…',after:['(L’écho grésille.)']}).npc({x:8,y:15,dir:0,char:'coraline',name:'Écho de Coraline',trainer:1,sight:4,fixed:1,team:[[35,57],[13,58],[20,57]],prize:980,talk:['Dis quelque chose… Tu entends ? Tu entends ? Tu entends ?'],lose:'… tasse… tasse…',after:['(L’écho ondule comme de l’eau.)']})
  .npc({x:17,y:6,dir:0,crea:51,name:'Larsen',talk:'larsen',fixed:1,end3:1});
 m.item(27,13,'grelotor',5).item(6,18,'elixir',5).item(30,31,'tisane',3).item(26,14,'elixir',2)})();

/* ===================== CHAPITRE 4 : LA CHANSON OUBLIÉE ===================== */
room('center4','Refuge des Saules',['#############','#############','#kp..m_..pkk#','#...........#','#..ccccccc..#','#...........#','#h.........h#','#...........#','#p.........p#','######D######'],{wallc:'#d4ecc8',rugs:[[4,6,5,2,'#5a9a6a']],deco:[['fen',3],['horloge',8],['fen',10]]})
 .npc({x:6,y:3,dir:0,char:'nurse4',name:'Soigneuse Nymphe',talk:'nurse',fixed:1});
room('shop4','Bazar du Ponton',['#############','#############','#eee.bkb.eee#','#...........#','#...ccccc...#','#...........#','#ee.......bb#','#...........#','#p.........p#','######D######'],{wallc:'#c8dcb0',rugs:[[4,6,5,2,'#8a6a3a']],deco:[['carte',4],['cadre',8]]})
 .npc({x:6,y:3,dir:0,char:'vendeuse',name:'Lisière, marchande',talk:'shop',fixed:1});

(function marais(){const m=new GMap('marais','Marais des Murmures',48,42,'~',{pal:'marais',music:'marais',amb:'fireflies'}),r=m.rng;m.wild={r:[[52,30,59],[53,30,59],[55,24,60],[42,8,59],[40,8,59]],rate:.12};
 const p=[[24,38],[24,31],[37,27],[38,17],[25,14],[10,16],[12,6],[21,4],[21,0]];m.path(p,4,'j').blob(24,32,13,5,'d').blob(38,26,7,5,'d').blob(38,16,6,4.6,'d').blob(24,14,7,4.4,'d').blob(10,16,6.4,5,'d').blob(13,6,6,4,'d').blob(22,4,5,3.4,'d').blob(8,31,6,4.4,'d').path([[8,30],[14,31]],3,'b').path([[31,16],[34,17]],3,'b').path([[15,15],[18,14]],3,'b').path([[38,20],[38,22]],3,'b');
 m.path([[24,37],[24,32],[34,28.5]],2,'j').path([[37,27],[38,23]],2,'j').path([[37,17],[35,17]],2,'j').path([[29,15],[21,15]],2,'j');
 m.blob(40,27,3.6,2.4,',','d').blob(40,15,3,2,',','d').blob(23,12.6,3.4,1.6,',','d').blob(8,18,3.4,2,',','d').blob(7,31,3.6,2.4,',','d').blob(14,5,2.8,1.6,',','d').blob(20,30,2.4,1.2,',','d');
 m.rect(22,37,6,5,'b');for(const y of[0,1,2])for(const x of[20,21,22,23])m.set(x,y,'j');
 m.house('center4',14,33,5,2,{roof:'#5a8a5a',win:[0,3.7],sign:'coeur',scol:'#ff9ac0',wall:'#dfe8c8',flat:1},'center4',6,8);m.house('shop4',30,33,5,2,{roof:'#8a6a3a',win:[0,3.7],sign:'sac',scol:'#ffc23a',wall:'#d8d0a8',flat:1},'shop4',6,8);
 m.scatter('W',.09,'d').scatter('u',.07,'d').scatter('U',.02,'d').scatter('f',.05,'d').put(21,37,'').put(22,38,'L').put(27,38,'L');
 m.clear([[24,40],[24.5,34],[16,34]]).clear([[24.5,34],[32,34]]).clear([[24.5,34],[25,31],[37,28],[38.5,18],[25,15],[11,17],[13,7],[21.5,4],[21.5,0]]).clear([[24,34],[20,32],[8,31]]);
 for(const x of[21,22])m.warp(x,0,'volcan',x-1,41,3);
 m.npc({x:26,y:40,dir:0,char:'marin',name:'Capitaine Ressac',talk:'ferry',fixed:1}).npc({x:21,y:35,dir:0,char:'zoe',name:'Zoé',talk:'zoe5',fixed:1}).npc({x:39,y:23,dir:0,char:'passeur',name:'Roselin',trainer:1,sight:4,fixed:1,team:[[53,60],[52,60]],prize:1050,talk:['Je chantais pour guider les barques. Trois mots. Je les ai perdus. Tu les as, toi ?'],lose:'La la… la quoi, déjà ?',after:['Les lueurs, sur l’eau : chacune est une chanson que quelqu’un a oubliée.']}).npc({x:28,y:15,dir:2,char:'passeur',name:'Sagne',trainer:1,sight:4,fixed:1,team:[[55,61],[52,61],[53,61]],prize:1100,talk:['On oublie tout, ici. Même de perdre. Vérifions !'],lose:'Ça, je m’en souviendrai.',after:['Mélisse tient une liste de tous les airs du marais. Elle raccourcit chaque nuit.']})
  .npc({x:9,y:14,dir:0,char:'melisse',name:'Mélisse, gardienne du Marais',trainer:1,sight:0,talk:'g8',fixed:1}).npc({x:21,y:3,dir:0,char:'passeur',name:'Vieux passeur',talk:'gate8',gate:8,fixed:1});
 m.item(6,29,'grelotor',5).item(41,14,'elixir',4).item(24,11,'tisane',3).item(15,4,'baume',6);m.sign(29,36,'MARAIS DES MURMURES','Merci de noter vos chansons avant d’entrer.')})();

(function volcan(){const m=new GMap('volcan','Mont Basson',46,44,'#',{pal:'volcan',music:'volcan',amb:'sparks'}),r=m.rng;m.wild={r:[[56,34,63],[57,26,64],[58,28,63],[36,6,63],[41,6,63]],rate:.12};
 const p=[[20,43],[20,36],[33,31],[35,20],[21,19],[9,14],[12,6],[21,4],[21,0]];
 m.blob(18,27,10,4.4,'l').blob(27,10,9,4.6,'l').blob(5,24,4,7,'l').blob(41,35,4,5,'l').rect(26,8,3,18,'l');
 m.path(p,4,'y').blob(21,37,7,4.4,'y').blob(34,31,6.4,5,'y').blob(36,20,6,5,'y').blob(20,19,5,4,'y').blob(10,14,6,5,'y').blob(13,6,6,3.8,'y').blob(37,10,5,4,'y').path([[36,18],[37,11]],3,'y');
 m.rect(26,16,3,8,'l').rect(25,18,5,3,'b');m.blob(38,31,1.8,1.4,'l','y').blob(24.5,38,1.8,1.2,'l','y').blob(7,11,1.6,1.2,'l','y');
 m.blob(33,33,3.4,2,',','y').blob(38,21,2.8,2.2,',','y').blob(18,20,2.4,1.4,',','y').blob(10,16.6,3.2,1.8,',','y').blob(37,9.6,2.8,1.8,',','y').blob(17,38,2.4,1.6,',','y');
 for(const y of[0,1,2])for(const x of[20,21,22,23])m.set(x,y,'y');for(const x of[19,20,21,22]){m.set(x,42,'y');m.set(x,43,'y')}
 m.scatter('I',.06,'y').scatter('O',.025,'y').scatter('I',.07,'#',(x,y)=>[[1,0],[-1,0],[0,1],[0,2],[0,-1]].every(([a,b])=>m.tile(x+a,y+b)==='#'));
 m.clear([[20,43],[20.5,37],[33,31.5],[35.5,21],[30,19]]).clear([[25,19],[21,19.5],[10,15],[12.5,7],[21.5,4],[21.5,0]]).clear([[36,20],[37,11]]);
 for(const x of[20,21])m.warp(x,43,'marais',x+1,1,0);for(const x of[21,22])m.warp(x,0,'archives',x-2,43,3);
 m.npc({x:32,y:29,dir:0,char:'forgeron',name:'Enclume',trainer:1,sight:4,fixed:1,team:[[58,63],[56,63]],prize:1200,talk:['Je forge des cloches ! Mais… quel son, déjà ? Ding ? Dong ? Aide-moi à cogner !'],lose:'DONG ! C’était DONG !',after:['La montagne ronflait en fa. Depuis hier, elle hésite.']}).npc({x:22,y:18,dir:1,char:'forgeron',name:'Tisonne',trainer:1,sight:4,fixed:1,team:[[57,64],[56,64],[58,64]],prize:1250,talk:['Fais gaffe où tu marches, et fais gaffe à moi !'],lose:'Refroidie…',after:['Quelqu’un est descendu par la cheminée, avec des caisses. Pleines de papier. Dans un volcan !']})
  .npc({x:9,y:12,dir:0,char:'ferreol',name:'Ferréol, gardien du Basson',trainer:1,sight:0,talk:'g9',fixed:1}).npc({x:21,y:3,dir:0,char:'sahel',name:'Sahel, en voyage',talk:'gate9',gate:9,fixed:1});
 m.item(38,8,'grelotor',5).item(36,33,'elixir',4).item(16,37,'baume',6).item(15,5,'tisane',3);m.sign(24,40,'MONT BASSON','Volcan en répétition. Entrée libre, sortie rapide.')})();

(function archives(){const m=new GMap('archives','Archives Englouties',40,46,'v',{pal:'archives',music:'archives',amb:'bubbles'}),r=m.rng;m.wild={r:[[59,30,67],[60,28,67],[61,24,67],[62,18,68]],rate:.05,floor:'a'};
 for(const q of[[14,36,12,10],[18,29,4,8],[6,24,28,6],[5,15,9,9],[27,14,9,11],[23,17,5,3],[13,13,11,8],[17,8,4,6],[11,1,16,8]])m.rect(...q,'a');
 for(const[x,y,w]of[[14,36,12],[6,24,28],[5,15,9],[27,14,9],[13,13,11],[11,1,16]])for(let i=x;i<x+w;i++)if(m.tile(i,y-1)==='v'&&(i-x)%4!==3)m.put(i,y,'M');
 for(const[x,y]of[[14,44],[25,44],[6,29],[33,29],[5,23],[13,23],[27,24],[35,24],[13,20],[23,20],[11,8],[26,8],[16,6],[21,6]])m.put(x,y,'Q');m.scatter('E',.05,'a');m.blob(9,20,2.6,1.8,',','a').blob(32,20,2.8,2,',','a').blob(28,27,2.6,1.2,',','a');
 m.clear([[19,45],[19.5,38],[19.5,27],[31,26.5],[31,18],[23,18],[18.5,17],[18.5,4]]).clear([[19,27],[9,26],[9,18]]);for(const x of[18,19,20,21]){m.set(x,44,'a');m.set(x,45,'a')}for(const x of[19,20])m.warp(x,45,'volcan',x+2,1,0);
 m.npc({x:17,y:26,dir:0,char:'archiviste',name:'Archiviste Index',trainer:1,sight:4,fixed:1,team:[[61,66],[59,66]],prize:1350,talk:['Chut. Une chanson rangée est une chanson sauvée. Tu fais trop de bruit pour tenir sur une étagère.'],lose:'… Rayon « défaites », donc.',after:['Dame Sourdine range tout elle-même. Elle dit qu’ainsi, rien ne se perd plus jamais.']}).npc({x:30,y:21,dir:0,char:'archiviste',name:'Archiviste Marge',trainer:1,sight:4,fixed:1,team:[[60,67],[62,67],[59,67]],prize:1400,talk:['Les étagères se vident la nuit. On croit que c’est l’humidité. Ne le répète pas !'],lose:'Ça, je ne l’écrirai pas.',after:['Il y a des trous dans les pages. Des petits trous ronds. Comme… des bouchées.']})
  .npc({x:9,y:19,dir:0,char:'biblio',name:'Ondine, en mission',talk:'ondine4',fixed:1}).npc({x:19,y:4,dir:0,char:'sourdine',name:'Dame Sourdine',talk:'sourdine',fixed:1});
 m.item(6,21,'grelotor',5).item(34,22,'elixir',5).item(22,15,'tisane',3).item(24,5,'elixir',3)})();

/* ===================== CHAPITRE 5 : LA DERNIÈRE NOTE ===================== */
room('center5','Refuge des Feuilles',['#############','#############','#kp..m_..pkk#','#...........#','#..ccccccc..#','#...........#','#h.........h#','#...........#','#p.........p#','######D######'],{wallc:'#f4dcb0',rugs:[[4,6,5,2,'#c8622a']],deco:[['fen',3],['notes',8],['fen',10]]})
 .npc({x:6,y:3,dir:0,char:'nurse5',name:'Soigneuse Ambre',talk:'nurse',fixed:1});
room('shop5','Épicerie du Potager',['#############','#############','#eee.bkb.eee#','#...........#','#...ccccc...#','#...........#','#ee.......bb#','#...........#','#p.........p#','######D######'],{wallc:'#f0c890',rugs:[[4,6,5,2,'#8a4a2a']],deco:[['cadre',4],['horloge',8]]})
 .npc({x:6,y:3,dir:0,char:'vendeur',name:'Cèpe, marchand',talk:'shop',fixed:1});

(function automne(){const m=new GMap('automne','Val d’Automne',50,42,'d',{pal:'automne',music:'automne',amb:'leaves'}),r=m.rng;m.wild={r:[[64,30,71],[65,26,71],[67,24,72],[54,10,71],[48,10,71]],rate:.12};
 m.ring(3,()=>'1').scatter('1',.5,'d');const p=[[25,38],[25,31],[12,27],[10,16],[24,14],[38,18],[40,8],[26,5],[25,0]];
 m.path(p,5,'.').blob(25,33,13,5,'.').blob(11,27,7,5,'.').blob(10,16,6,5,'.').blob(25,14,8,4.4,'.').blob(39,18,7,5,'.').blob(39,8,6,4,'.').blob(26,5,6,3.6,'.').blob(40,30,6,4,'.').path([[34,32],[40,30]],3,'.');m.path([[25.5,38],[25.5,33],[12.5,28],[11,17],[24,15],[38.5,19],[40,9],[26,6],[25.5,0]],2,'=');
 m.blob(9,30,3.6,2,',','.').blob(8,14,3,2,',','.').blob(27,12,4,1.6,',','.').blob(42,21,3,2,',','.').blob(42,7,2.6,2,',','.').blob(41,31,3.6,2,',','.').blob(19,16.5,2,1,',','.');m.rect(0,38,50,4,'~').rect(23,37,6,4,'b');for(let x=0;x<50;x++)if(m.g[37][x]==='d')m.o[37][x]='1';
 m.house('center5',15,33,5,2,{roof:'#c8582a',win:[0,3.7],sign:'coeur',scol:'#ffb04a',wall:'#fbe8c4',flat:1},'center5',6,8);m.house('shop5',32,33,5,2,{roof:'#8a4a3a',win:[0,3.7],sign:'sac',scol:'#ffd04a',wall:'#f0d4a0',flat:1},'shop5',6,8);
 m.scatter('1',.05,'.').scatter('6',.05,'.').scatter('U',.02,'.').scatter('u',.04,'.').put(14,24,'7').put(35,15,'7').put(22,37,'').put(23,37,'L').put(28,37,'L');
 m.clear([[25,39],[25.5,34],[17,35]]).clear([[25.5,35],[34,35],[40,30]]).clear([[25.5,34],[13,28],[11,17],[24,15],[38.5,19],[40,9],[26,6],[25.5,0]]);for(const x of[25,26])m.warp(x,0,'foire',x-2,41,3);
 m.npc({x:27,y:39,dir:0,char:'marin',name:'Capitaine Ressac',talk:'ferry',fixed:1}).npc({x:22,y:35,dir:0,char:'zoe',name:'Zoé',talk:'zoe6',fixed:1}).npc({x:13,y:22,dir:0,char:'cueilleur',name:'Châtaigne',trainer:1,sight:4,fixed:1,team:[[64,72],[65,72]],prize:1500,talk:['Je ramasse des feuilles depuis trois semaines. Le tas ne finit jamais. Pause duel !'],lose:'Bon. Je retourne au tas.',after:['Les arbres perdent leurs feuilles, et il en reste toujours autant. Toujours.']}).npc({x:31,y:16,dir:1,char:'cueilleur',name:'Girolle',trainer:1,sight:4,fixed:1,team:[[67,73],[54,72],[64,73]],prize:1550,talk:['Ma soupe mijote depuis lundi. Elle n’est jamais prête. J’ai du temps !'],lose:'Et la soupe qui n’est toujours pas prête…',after:['Octave attend au nord-est, devant le vieil arbre.']})
  .npc({x:39,y:7,dir:0,char:'octave',name:'Octave, gardien de l’Automne',trainer:1,sight:0,talk:'g10',fixed:1}).npc({x:25,y:3,dir:0,char:'forain',name:'Contrôleur de tickets',talk:'gate10',gate:10,fixed:1});
 m.item(43,29,'grelotor',5).item(7,17,'elixir',5).item(30,13,'tisane',3).item(29,4,'baume',6);m.sign(29,35,'VAL D’AUTOMNE','Bientôt l’hiver. (« Bientôt » est repeint chaque année.)')})();

(function foire(){const m=new GMap('foire','Fête de Minuit',48,44,'d',{pal:'foire',music:'foire',amb:'confetti'}),r=m.rng;m.wild={r:[[71,30,75],[70,24,75],[68,28,73],[66,18,75]],rate:.12};
 m.ring(2,()=>'2').scatter('2',.42,'d');m.rect(22,30,5,14,'p').blob(24,23,14,9,'p').rect(22,0,5,16,'p').rect(8,21,12,4,'p').blob(8,23,6,5.4,'p').rect(30,21,10,4,'p').blob(40,23,6,5.4,'p').blob(24,6,7,4,'p').blob(9,35,6,4,'.').path([[9,28],[9,33]],3,'.').blob(39,35,6,4,'.').path([[39,28],[39,33]],3,'.').blob(9,10,6,4,'.').path([[9,13],[9,18]],3,'.').blob(39,10,6,4,'.').path([[39,13],[39,18]],3,'.');
 m.blob(9,35,4,2.6,',','.').blob(39,35,4,2.6,',','.').blob(9,10,4,2.6,',','.').blob(39,10,4,2.6,',','.');
 for(const[x,y]of[[13,18],[17,16],[31,16],[35,18],[14,29],[34,29],[4,21],[44,21],[19,5],[29,5]])m.put(x,y,'3');for(const[x,y]of[[21,33],[27,33],[21,38],[27,38],[21,42],[27,42],[12,20],[12,26],[36,20],[36,26],[21,11],[27,11],[21,1],[27,1],[18,29],[30,29],[19,24],[29,24],[15,26],[33,26],[19,19],[29,19]])m.put(x,y,'5');
 for(let x=21;x<=27;x++)m.put(x,21,'H');m.big=[{x:24,y:21,w:176,h:196,f:t=>wheel((t>>3)%16),n:16,r:1}];m.clear([[24,43],[24.5,30],[31,28],[33,22],[30,17],[24,14],[24,0]]).clear([[31,28],[18,28],[16,23],[8,23]]).clear([[33,23],[40,23]]);
 for(const x of[23,24])m.warp(x,43,'automne',x+2,1,0);for(const x of[23,24])m.warp(x,0,'lune',x-3,37,3);
 m.npc({x:20,y:31,dir:0,char:'nurse2',name:'Soigneuse de garde',talk:'nurse',fixed:1}).npc({x:28,y:31,dir:0,char:'forain',name:'Bonimenteur',talk:'arene',fixed:1}).npc({x:17,y:24,dir:0,char:'forain',name:'Jongleur Trémolo',trainer:1,sight:4,fixed:1,team:[[71,75],[68,73],[71,75]],prize:1700,talk:['Je lance trois balles ! Elles ne retombent plus ! Au secours ! Euh, je veux dire : en garde !'],lose:'Elles sont toujours en l’air…',after:['Cela fait trois semaines que j’ai les bras levés.']}).npc({x:32,y:24,dir:0,char:'forain',name:'Voyante Fermata',trainer:1,sight:4,fixed:1,team:[[66,75],[69,76],[55,75]],prize:1800,talk:['Je vois… je vois… minuit. Encore minuit. Toujours minuit. Et toi, à terre !'],lose:'Ça, je ne l’avais pas vu.',after:['La directrice est tout au nord. Elle garde les yeux sur l’horloge. Pour qu’elle ne bouge pas.']})
  .npc({x:24,y:6,dir:0,char:'ritournelle',name:'Ritournelle, directrice de la Fête',trainer:1,sight:0,talk:'g11',fixed:1});
 m.item(7,36,'grelotor',5).item(41,34,'elixir',5).item(7,9,'tisane',4).item(41,9,'elixir',4);m.sign(26,40,'FÊTE DE MINUIT','Ouvert jusqu’à minuit. Il est minuit.')})();

(function lune(){const m=new GMap('lune','Mer de la Dernière Note',42,40,'v',{pal:'lune',music:'lune',amb:'spores'}),r=m.rng;m.wild={r:[[72,34,78],[73,28,78],[74,20,79],[47,18,78]],rate:.05,floor:'x'};
 const p=[[20,39],[20,31],[8,25],[10,14],[23,17],[33,12],[21,5]];m.path(p,4,'x').blob(21,33,7,4.6,'x').blob(9,26,6,5,'x').blob(10,14,6,5,'x').blob(24,18,7,5,'x').blob(33,12,6,5,'x').blob(21,5,8,4.6,'x');
 m.scatter('4',.06,'x').scatter('K',.02,'x').clear([[20,39],[20.5,32],[9,26],[11,15],[23,18],[33.5,13],[21,6]]);for(const x of[19,20,21,22]){m.set(x,38,'x');m.set(x,39,'x')}for(const x of[20,21])m.warp(x,39,'foire',x+3,1,0);for(let y=3;y<=8;y++)for(let x=18;x<=24;x++)if(m.g[y][x]==='x')m.o[y][x]='';
 m.big=[{x:33,y:30,w:120,h:120,f:()=>earth(),n:1}];
 m.npc({x:8,y:22,dir:0,char:'isolde',name:'Isolde, venue t’aider',trainer:1,sight:4,fixed:1,team:[[36,78],[72,78]],prize:2000,talk:['J’ai suivi tes traces jusqu’ici. Avant ce qui vient, laisse-moi t’échauffer !'],lose:'Tu peux y aller. Vraiment.',after:['Ici, la neige ne tombe pas. Elle attend.']}).npc({x:23,y:15,dir:0,char:'victor',name:'Victor, venu t’aider',trainer:1,sight:4,fixed:1,team:[[73,79],[74,79]],prize:2100,talk:['HÉ ! ON S’ENTEND MAL, SUR LA LUNE ! UN DERNIER RÉGLAGE ?'],lose:'MOTEUR AU POIL !',after:['LE CYGNE EST AU NORD. IL N’A PAS L’AIR MÉCHANT. IL A L’AIR FATIGUÉ.']}).npc({x:34,y:9,dir:0,char:'maestro',name:'Maestro Métronome',talk:'maestro5',fixed:1}).npc({x:21,y:4,dir:0,crea:75,name:'Coda',talk:'coda',fixed:1,end5:1});
 m.item(12,27,'grelotor',6).item(6,14,'elixir',6).item(28,19,'tisane',4)})();

/* ===================== CHAPITRE 6 : À DEUX VOIX ===================== */
room('center6','Refuge de la Canopée',['#############','#############','#kp..m_..pkk#','#...........#','#..ccccccc..#','#...........#','#h.........h#','#...........#','#p.........p#','######D######'],{wallc:'#cfe8b8',rugs:[[4,6,5,2,'#2f8a4a']],deco:[['fen',3],['notes',8],['fen',10]]})
 .npc({x:6,y:3,dir:0,char:'nurse6',name:'Soigneuse Liane',talk:'nurse',fixed:1});
room('shop6','Comptoir du Tam-Tam',['#############','#############','#eee.bkb.eee#','#...........#','#...ccccc...#','#...........#','#ee.......bb#','#...........#','#p.........p#','######D######'],{wallc:'#e8d8a0',rugs:[[4,6,5,2,'#b8622a']],deco:[['carte',4],['cadre',8]]})
 .npc({x:6,y:3,dir:0,char:'vendeuse',name:'Papaye, marchande',talk:'shop',fixed:1});

(function jungle(){const m=new GMap('jungle','Jungle Percussion',48,42,'d',{pal:'jungle',music:'jungle',amb:'fireflies',canopy:1}),r=m.rng;m.wild={r:[[76,28,81],[77,24,81],[78,22,81],[79,26,80]],rate:.12};
 m.ring(3,()=>'8').scatter('8',.44,'d');const p=[[23,38],[23,31],[36,26],[37,16],[22,13],[9,17],[10,7],[23,5],[23,0]];
 m.path(p,5,'.').blob(23,33,13,5,'.').blob(36,26,7,5,'.').blob(37,16,6,5,'.').blob(22,13,8,4,'.').blob(9,17,6,5,'.').blob(11,8,7,4.6,'.').blob(23,5,6,3.6,'.').blob(8,30,5,4,'.').path([[8,31],[14,33]],3,'.');
 m.blob(23,22,10,3.6,'~').path([[31,22],[47,21]],2,'~').path([[0,23],[14,22]],2,'~');m.rect(35,20,5,4,'b');m.path([[23.5,38],[23.5,32],[36,27],[37.5,25]],2,'=').path([[37.5,18],[37.5,16],[22,14],[10,17.5],[11,9],[23.5,5],[23.5,0]],2,'=');
 m.rect(6,5,9,4,'q');m.blob(38,28,3.4,2,',','.').blob(40,15,2.6,2.4,',','.').blob(24,11.4,3.6,1.4,',','.').blob(7,20,3,1.8,',','.').blob(8,30,3.6,2.4,',','.').blob(20,16,2.6,1.2,',','.');
 m.rect(0,38,48,4,'~').rect(21,37,6,4,'b');for(let x=0;x<48;x++)if(m.g[37][x]==='d')m.o[37][x]='8';
 m.house('center6',13,33,5,2,{roof:'#3a9a5a',win:[0,3.7],sign:'coeur',scol:'#ffd04a',wall:'#e8e0b0',flat:1},'center6',6,8);m.house('shop6',30,33,5,2,{roof:'#c8702a',win:[0,3.7],sign:'sac',scol:'#ffe06a',wall:'#e0cc90',flat:1},'shop6',6,8);
 m.scatter('8',.05,'.').scatter('Y',.03,'.').scatter('f',.07,'.').scatter('u',.03,'.');for(const[x,y]of[[6,5],[14,5],[6,8],[14,8],[19,3],[28,3]])m.put(x,y,'%');m.put(21,37,'L').put(26,37,'L');
 m.clear([[23,39],[23.5,34],[15,35]]).clear([[23.5,34.5],[32,35]]).clear([[23.5,34],[36,27],[37.5,18],[22,14],[10,17.5],[11,9],[10,7]]).clear([[11,9],[23.5,5],[23.5,0]]).clear([[15,35],[9,32]]);for(const x of[23,24])m.warp(x,0,'cite',x-1,41,3);
 m.npc({x:25,y:39,dir:0,char:'marin',name:'Capitaine Ressac',talk:'ferry',fixed:1}).npc({x:20,y:35,dir:0,char:'zoe',name:'Zoé',talk:'zoe7',fixed:1}).npc({x:33,y:24,dir:0,char:'pisteur',name:'Maracuja',trainer:1,sight:4,fixed:1,team:[[79,81],[76,82]],prize:2300,talk:['Toute la jungle joue en même temps ! On ne s’entend plus tomber !'],lose:'QUOI ? J’AI PERDU ? PLUS FORT !',after:['Avant, on jouait chacun son tour. C’était bien, chacun son tour.']}).npc({x:26,y:14,dir:1,char:'pisteur',name:'Baobab',trainer:1,sight:4,fixed:1,team:[[77,82],[78,82],[79,82]],prize:2400,talk:['Mon rythme est le bon. Le tien est mauvais. Discutons-en.'],lose:'Ton rythme n’était pas si mal.',after:['Djemba, la gardienne, est aux ruines, à l’ouest. Elle jouait en duo, autrefois. Ne lui en parle pas.']})
  .npc({x:10,y:6,dir:0,char:'djemba',name:'Djemba, gardienne de la Jungle',trainer:1,sight:0,talk:'g12',fixed:1}).npc({x:23,y:3,dir:0,char:'pisteur',name:'Guetteur Kapok',talk:'gate12',gate:12,fixed:1});
 m.item(6,31,'grelotor',6).item(41,17,'elixir',6).item(18,12,'tisane',4).item(27,5,'baume',6);m.sign(28,36,'JUNGLE PERCUSSION','Prière de jouer chacun son tour. (Quelqu’un a barré « chacun ».)')})();

(function cite(){const m=new GMap('cite','Cité Casque',48,44,'k',{pal:'cite',music:'cite',amb:'neon'}),r=m.rng;m.wild={r:[[81,34,84],[82,30,85],[83,24,85],[70,12,84]],rate:.14};
 for(let y=0;y<44;y++)for(let x=0;x<48;x++)m.o[y][x]='9';m.rect(20,30,6,14,'k').rect(5,29,38,5,'k').rect(5,15,5,18,'k').rect(38,15,5,18,'k').rect(5,15,38,5,'k').rect(20,0,6,16,'k').blob(23,7,9,5,'k').rect(12,21,10,7,'.').rect(26,21,10,7,'.').rect(9,23,4,3,'k').rect(35,23,4,3,'k').rect(21,23,6,3,'k');
 m.blob(16.5,24.5,3.6,2.4,',','.').blob(31.5,24.5,3.6,2.4,',','.');for(const[x,y]of[[12,21],[21,21],[12,27],[21,27],[26,21],[35,21],[26,27],[35,27]])m.put(x,y,'C');
 for(const[x,y]of[[19,34],[26,34],[5,29],[42,29],[5,19],[42,19],[19,16],[26,16],[16,5],[30,5],[16,9],[30,9],[10,29],[37,29],[13,19],[34,19],[20,40],[25,40],[20,1],[25,1]])if(m.g[y][x]==='k'&&(m.o[y][x]===''||m.o[y][x]==='9'))m.put(x,y,'0');
 for(let x=29;x<=33;x++)m.put(x,14,'H');m.big=[{x:31,y:14,w:168,h:118,f:t=>billboard((t>>3)%8),n:8,l:1}];
 m.clear([[22,43],[22.5,31],[7,31],[7,17],[22,17],[22.5,0]]).clear([[22.5,31],[40,31],[40,17],[23,17]]).clear([[7,24],[40,24]]);for(const x of[22,23])m.warp(x,43,'jungle',x+1,1,0);for(const x of[22,23])m.warp(x,0,'arc',x-2,37,3);
 m.npc({x:27,y:31,dir:0,char:'nurse2',name:'Soigneuse du métro',talk:'nurse',fixed:1}).npc({x:14,y:31,dir:0,char:'citadin',name:'Passant',talk:'casque',fixed:1}).npc({x:8,y:22,dir:0,char:'citadine',name:'Pixel',trainer:1,sight:4,fixed:1,team:[[82,85],[81,85]],prize:2600,talk:['Hein ? Je n’entends que moi, là-dedans. C’est parfait. Je suis géniale. Duel ?'],lose:'Attends, je remets ma chanson de victoire quand même.',after:['Tu parles ? Tes lèvres bougent.']}).npc({x:39,y:22,dir:0,char:'citadin',name:'Larsen junior',trainer:1,sight:4,fixed:1,team:[[83,85],[82,85],[80,86]],prize:2700,talk:['Casque Bulle, édition limitée. Zéro voisin, zéro dispute. Zéro ami, aussi, mais bon.'],lose:'J’ai… entendu quelque chose. C’était toi ?',after:['Monsieur Solo a inventé le casque Bulle. Il ne l’enlève jamais. Jamais.']})
  .npc({x:23,y:6,dir:0,char:'solo',name:'Monsieur Solo, maître de la Cité',trainer:1,sight:0,talk:'g13',fixed:1});
 m.item(13,26,'grelotor',6).item(34,22,'elixir',6).item(41,16,'tisane',4).item(6,32,'elixir',4);m.sign(28,33,'CITÉ CASQUE','Un habitant, une chanson. Merci de ne pas partager.')})();

(function arc(){const m=new GMap('arc','L’Arc des Accords',42,40,'v',{pal:'arc',music:'arc',amb:'glitter'}),r=m.rng;m.wild={r:[[84,32,88],[85,32,88],[86,30,88],[75,1,88]],rate:.05,floor:'g'};
 const p=[[20,39],[20,32],[31,27],[32,18],[18,18],[8,12],[20,5]];m.path(p,4,'g').blob(21,33,7,4.6,'g').blob(32,27,6,5,'g').blob(32,18,6,4.6,'g').blob(18,19,7,4.6,'g').blob(8,12,5.4,5,'g').blob(21,5,8,4.6,'g');
 m.blob(33,28,3.4,2.2,'.','g').blob(17,20,3.6,2,'.','g').blob(33,28,2.4,1.4,',','.').blob(17,20,2.6,1.2,',','.');m.scatter('&',.06,'g').scatter('f',.2,'.').clear([[20,39],[20.5,33],[31.5,28],[32.5,19],[18,18.5],[9,13],[21,6]]);
 for(const x of[19,20,21,22]){m.set(x,38,'g');m.set(x,39,'g')}for(const x of[20,21])m.warp(x,39,'cite',x+2,1,0);for(let y=3;y<=8;y++)for(let x=18;x<=24;x++)if(m.g[y][x]==='g')m.o[y][x]='';
 m.big=[{x:34,y:11,w:304,h:168,f:()=>rainbow(),n:1},{x:8,y:30,w:304,h:168,f:()=>rainbow(),n:1}];
 m.npc({x:30,y:25,dir:0,char:'coraline',name:'Coraline, en renfort',trainer:1,sight:4,fixed:1,team:[[86,88],[60,88]],prize:3000,talk:['Je t’ai apporté une tasse de thé. Elle s’est renversée sur l’arc-en-ciel. Duel pour me faire pardonner ?'],lose:'Tu écoutes vraiment bien.',after:['On entend deux voix, là-haut. Elles disent la même chose. En même temps. En criant.']}).npc({x:15,y:17,dir:0,char:'severin',name:'Séverin, en renfort',trainer:1,sight:4,fixed:1,team:[[84,88],[9,89],[77,88]],prize:3100,talk:['Tu te souviens ? Le bois, le premier carillon. Quel chemin depuis ! Montre-moi.'],lose:'Oui. Quel chemin.',after:['Un arbre n’est jamais d’accord avec le vent. Regarde comme ils dansent.']})
  .npc({x:7,y:10,dir:0,char:'maestro',name:'Maestro Métronome',talk:'maestro6',fixed:1}).npc({x:21,y:4,dir:0,crea:87,name:'Discorde',talk:'discorde',fixed:1,end6:1});
 m.item(35,29,'grelotor',6).item(34,16,'elixir',6).item(14,20,'tisane',5)})();

/* ===================== CHAPITRE 7 : LA NOTE QUI MANQUE ===================== */
room('center7','Refuge en Guimauve',['#############','#############','#kp..m_..pkk#','#...........#','#..ccccccc..#','#...........#','#h.........h#','#...........#','#p.........p#','######D######'],{wallc:'#ffe0ee',rugs:[[4,6,5,2,'#ff9ac8']],deco:[['fen',3],['notes',8],['fen',10]]})
 .npc({x:6,y:3,dir:0,char:'nurse7',name:'Soigneuse Dragée',talk:'nurse',fixed:1});
room('shop7','Confiserie du Rêve',['#############','#############','#eee.bkb.eee#','#...........#','#...ccccc...#','#...........#','#ee.......bb#','#...........#','#p.........p#','######D######'],{wallc:'#d8f4ec',rugs:[[4,6,5,2,'#c87ab0']],deco:[['cadre',4],['horloge',8]]})
 .npc({x:6,y:3,dir:0,char:'confiseur',name:'Nougat, marchand',talk:'shop',fixed:1});

MAPS.village.npc({x:24,y:21,dir:0,crea:47,name:'Carillange, veilleur',talk:'reve',fixed:1,c7:1});
(function sucre(){const m=new GMap('sucre','Pays Sucré',46,42,'~',{pal:'sucre',music:'sucre',amb:'sugar'}),r=m.rng;m.wild={r:[[88,30,90],[89,26,90],[90,24,89],[71,10,90],[84,10,90]],rate:.12};
 const p=[[21,40],[21,32],[9,27],[10,15],[23,17],[35,23],[36,13],[24,5],[24,0]];m.path(p,4,'h').blob(22,33,13,5.4,'h').blob(9,26,7,5,'h').blob(10,15,6.4,5,'h').blob(24,17,7,4.4,'h').blob(35,23,7,5,'h').blob(37,12,7.6,5,'h').blob(24,5,6.4,3.8,'h').path([[14,18],[19,19]],3,'b').path([[15,29],[12,28]],3,'b').path([[29,20],[31,21]],3,'b').path([[29,8],[32,10]],3,'b');
 m.blob(7,27,4,2.6,'.','h').blob(9,13.6,3.8,2.2,'.','h').blob(24,15.6,4,1.8,'.','h').blob(37,25,4,2.2,'.','h').blob(12,33,2.6,2.4,'.','h').blob(7,27,3.4,2,',','.').blob(9,13.6,3,1.6,',','.').blob(24,15.6,3.2,1.2,',','.').blob(37,25,3.2,1.6,',','.').blob(12,33,2,1.6,',','.');
 for(const y of[0,1,2,3])for(const x of[23,24,25,26])m.set(x,y,'h');m.house('center7',14,33,5,2,{roof:'#ff8ab8',win:[0,3.7],sign:'coeur',scol:'#ffffff',wall:'#fff4e0',flat:1},'center7',6,8);m.house('shop7',27,33,5,2,{roof:'#7ad0c8',win:[0,3.7],sign:'sac',scol:'#ffffff',wall:'#ffe8f2',flat:1},'shop7',6,8);
 for(let x=34;x<=40;x++)m.put(x,10,'H');m.big=[{x:37,y:10,w:224,h:196,f:()=>cakeCastle(),n:1}];m.scatter('$',.045,'h').scatter('*',.035,'h').scatter('+',.03,'h').scatter('$',.06,'.').scatter('f',.08,'.');
 m.clear([[21,39],[21.5,34],[16,35]]).clear([[21.5,35],[29,35]]).clear([[21.5,34],[9.5,28],[11,16],[23,18],[35.5,24],[36,13],[30,9],[24.5,5],[24.5,0]]).clear([[36,13],[38,13]]);for(const x of[24,25])m.warp(x,0,'manoir',x-2,39,3);
 m.npc({x:24,y:37,dir:0,crea:47,name:'Carillange, veilleur',talk:'reveil',fixed:1}).npc({x:11,y:21,dir:0,char:'confiseur',name:'Berlingot',trainer:1,sight:4,fixed:1,team:[[88,90],[90,89]],prize:3300,talk:['Et si les nuages étaient en barbe à papa ? Ils le sont ! Et si je te battais ?'],lose:'Et si on disait que ça ne comptait pas ?',after:['Ici, il suffit de dire « et si ». Fais attention à la suite de la phrase.']}).npc({x:29,y:21,dir:1,char:'confiseur',name:'Réglisse',trainer:1,sight:4,fixed:1,team:[[89,90],[85,90],[88,91]],prize:3400,talk:['Goûte la rivière ! Du chocolat ! Je n’ai plus jamais faim. … Je n’ai plus jamais envie, non plus.'],lose:'Ça, ça avait du goût.',after:['La reine gagne toujours. C’est la règle. C’est elle qui l’a rêvée.']})
  .npc({x:37,y:12,dir:0,char:'zoereine',name:'Zoé, reine du Pays Sucré',trainer:1,sight:0,talk:'g14',fixed:1});
 m.item(5,25,'grelotor',6).item(8,17,'elixir',6).item(26,19,'tisane',5).item(21,6,'elixir',4);m.sign(25,32,'PAYS SUCRÉ','Et si… on ne se brossait pas les dents ?')})();

(function manoir(){const m=new GMap('manoir','Manoir des Regrets',46,42,'t',{pal:'manoir',music:'manoir',amb:'wisps'}),r=m.rng;m.wild={r:[[92,30,93],[93,26,93],[94,24,94],[95,18,94]],rate:.12};
 m.ring(3,()=>'X').scatter('X',.4,'t');const p=[[22,41],[22,33],[9,28],[9,19],[22,16],[35,19],[37,9],[33,3],[22,2],[22,0]];
 m.path(p,4,'t').blob(22,33,7,4.4,'t').blob(9,28,6,4.6,'t').blob(9,18,5.4,4.6,'t').blob(23,17,11,4,'t').blob(36,19,6,5,'t').blob(37,9,5,4,'t').path([[22,33],[36,31]],3,'t').blob(37,30,5.4,4.4,'t');m.path([[22.5,41],[22.5,33],[9.5,28.5],[9.5,19.5],[22.5,16.5],[35.5,19.5],[37.5,10],[33.5,3.5],[22.5,2.5],[22.5,0]],2,'q');
 m.blob(7,30,3.4,2.2,'.','t').blob(6.6,16.6,2.8,2.2,'.','t').blob(39,20,3,2.6,'.','t').blob(38,31,3.6,2.4,'.','t').blob(7,30,2.8,1.8,',','.').blob(6.6,16.6,2.2,1.8,',','.').blob(39,20,2.4,2.2,',','.').blob(38,31,3,2,',','.');
 for(let x=18;x<=26;x++)for(const y of[12,13])m.put(x,y,'H');m.big=[{x:22,y:13,w:256,h:204,f:()=>mansion(),n:1}];m.scatter('(',.1,'t',(x,y)=>x>4&&x<41&&y>4).scatter('6',.02,'t');for(const[x,y]of[[20,35],[25,35],[12,25],[12,21],[17,16],[28,16],[32,22],[39,15],[35,6],[27,5],[20,4],[25,40],[20,40]])m.put(x,y,')');
 m.clear([[22,41],[22.5,33],[9.5,28],[9.5,19],[22.5,16.5],[35.5,19.5],[37.5,10],[33.5,3.5],[22.5,2.5],[22.5,0]]).clear([[22.5,33],[37,31]]);for(const x of[22,23]){m.warp(x,41,'sucre',x+2,1,0);m.warp(x,0,'silence',x-1,1,0)}
 m.npc({x:10,y:24,dir:0,char:'valet',name:'Majordome Soupente',trainer:1,sight:4,fixed:1,team:[[92,93],[94,93]],prize:3700,talk:['Madame ne reçoit pas. Madame regrette. C’est son occupation principale.'],lose:'Je regrette d’avoir essayé.',after:['Chaque pierre, ici, est une phrase qu’on n’a pas dite.']}).npc({x:31,y:18,dir:1,char:'valet',name:'Jardinier Chrysanthème',trainer:1,sight:4,fixed:1,team:[[93,94],[95,94],[66,94]],prize:3800,talk:['Et si j’avais planté des tulipes ? Et si j’avais arrosé ? Et si, et si… En garde.'],lose:'Et si je replantais ?',after:['Derrière le manoir, le chemin mène à un village tout gris. Tu vas le reconnaître. Pas lui.']})
  .npc({x:22,y:15,dir:0,char:'baronne',name:'Baronne Soupir',trainer:1,sight:0,talk:'g15',fixed:1});
 m.item(37,28,'grelotor',6).item(5,19,'elixir',6).item(40,8,'tisane',5).item(8,32,'elixir',4);m.sign(24,37,'MANOIR DES REGRETS','Entrez. Ou n’entrez pas. Vous vous le demanderez longtemps.')})();

/* Bourg-Silence : le village en miroir, tel qu'il serait si personne n'était sorti ce matin-là */
(function silence(){const V=MAPS.village,W=V.w,m=new GMap('silence','Bourg-Silence',W,V.h,'.',{pal:'village',music:'silence',amb:'none',grey:1});m.wild={r:[[96,34,96],[97,33,96],[98,33,96]],rate:.1};
 m.g=V.g.map(q=>[...q].reverse());m.o=V.o.map(q=>[...q].reverse().map(c=>c==='D'?'H':c));for(const q of V.houses)m.houses.push({...q,id:'s_'+q.id,x:W-q.x-q.w,door:q.w-1-q.door,chim:0});m.fount=[21,19];for(let y=0;y<m.h;y++)for(let x=0;x<W;x++)if(m.o[y][x]==='S')m.signs[x+','+y]=['… … …','(Les lettres sont effacées. Ou personne ne les a jamais écrites.)'];
 for(const x of[21,22])m.warp(x,0,'manoir',x+1,1,0);
 m.npc({x:34,y:16,dir:0,char:'mom',name:'… Maman ?',talk:'gris_mom',fixed:1}).npc({x:33,y:20,dir:0,char:'kid',name:'… Léo ?',talk:'gris_leo',fixed:1}).npc({x:7,y:16,dir:0,char:'prof',name:'… Mirabelle ?',talk:'gris_prof',fixed:1}).npc({x:14,y:21,dir:0,char:'zoe',name:'… Zoé ?',talk:'gris_zoe',fixed:1}).npc({x:21,y:21,dir:0,char:'dormeur',name:'Toi, en plein sommeil',talk:'essi',fixed:1,end7:1}).npc({x:23,y:22,dir:0,crea:99,name:'Essi',talk:'essi',fixed:1,end7:1});
 m.item(39,24,'grelotor',7).item(3,33,'elixir',7)})();

/* replace personnages et objets mal posés sur la case accessible la plus proche */
for(const m of Object.values(MAPS)){if(m.indoor)continue;
  const seen=new Set(),st=[Object.keys(m.warps)[0].split(',').map(Number)];
  while(st.length){const[x,y]=st.pop(),k=x+','+y;if(seen.has(k)||m.solid(x,y))continue;seen.add(k);st.push([x+1,y],[x-1,y],[x,y+1],[x,y-1])}
  const used=new Set(Object.keys(m.warps));
  for(const o of[...m.npcs.filter(n=>!n.gate&&!n.boss),...m.items]){let b=null,bd=1e9;if(seen.has(o.x+','+o.y)&&!used.has(o.x+','+o.y)){used.add(o.x+','+o.y);continue}
    for(const k of seen){if(used.has(k))continue;const[x,y]=k.split(',').map(Number),d=(x-o.x)**2+(y-o.y)**2;if(d<bd){bd=d;b=[x,y]}}
    [o.x,o.y]=b;if('hx'in o){o.hx=o.x;o.hy=o.y}used.add(b+'')}
  for(const n of m.npcs)m.o[n.y][n.x]=''}
