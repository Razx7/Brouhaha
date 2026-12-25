/* ===================== PERSONNAGES =====================
   Fiche : skin, hair (couleur), hs (coiffure), top, pants, shoe, + hat, coat, glasses, beard, apron, scarf, dress */
const CHAR={
 player:{skin:'#f6c79c',hair:'#5a3626',hs:'pointes',top:'#ff7f3f',pants:'#3d5488',shoe:'#d9453a',hat:'casque',hatc:'#2fb7a8',scarf:'#ffd34d',eye:'#3a7a5a'},
 mom:{skin:'#f6c79c',hair:'#8d4a2c',hs:'chignon',top:'#ec6f8f',pants:'#7a5a9a',shoe:'#5a3a3a',apron:'#fff1d8',dress:1,eye:'#6a4a2a'},
 prof:{skin:'#eebd92',hair:'#b9bdd6',hs:'fou',top:'#46a58f',pants:'#4d5a78',shoe:'#3a3448',coat:'#f5f7ff',glasses:'#4a3f6a',eye:'#4a6aa0'},
 kid:{skin:'#d99a68',hair:'#3a2622',hs:'court',top:'#56b86a',pants:'#8a5a36',shoe:'#3a3448',hat:'casquette',hatc:'#f0b32e',eye:'#4a2f22'},
 girl:{skin:'#fbd3b0',hair:'#f0b344',hs:'couettes',top:'#9c72dc',pants:'#5a4a9a',shoe:'#7a3a6a',dress:1,eye:'#5a4ab0'},
 old:{skin:'#e8b088',hair:'#eeeef6',hs:'chauve',top:'#7a9a5a',pants:'#6a5a4a',shoe:'#3f3430',vest:'#8a5a38',beard:1,eye:'#4a4a5a'},
 nurse:{skin:'#f8cda8',hair:'#3f9f98',hs:'bob',top:'#fff6ee',pants:'#e87a7a',shoe:'#c85a6a',apron:'#ff9f8a',dress:1,hat:'bandeau',hatc:'#ff8f7a',eye:'#2f7a78'},
 zoe:{skin:'#a86a44',hair:'#e24a68',hs:'meches',top:'#2f3a66',pants:'#e8c04a',shoe:'#f4f4f4',scarf:'#4ad0d8',eye:'#c04a2a'},
 biblio:{skin:'#f3d2b4',hair:'#4a3a70',hs:'long',top:'#6a4a8a',pants:'#4a3a5a',shoe:'#3a2a3a',glasses:'#c8963a',dress:1,scarf:'#e8c86a',eye:'#6a4ab0'},
 vendeur:{skin:'#8f5a3a',hair:'#2a2230',hs:'court',top:'#ffd257',pants:'#4a6a8a',shoe:'#3a3448',apron:'#4aa088',beard:1,eye:'#3a2a22'},
 severin:{skin:'#e2ab7c',hair:'#3f7a44',hs:'long',top:'#3d7a4c',pants:'#6a5238',shoe:'#4a3a2a',coat:'#8a6a44',scarf:'#b8d86a',eye:'#3f8a3f'},
 coraline:{skin:'#fcdcc4',hair:'#3a8ad8',hs:'long',top:'#ff8a70',pants:'#2f62a8',shoe:'#f4e4c8',dress:1,scarf:'#eafcff',eye:'#2f7ad0'},
 ignace:{skin:'#c98556',hair:'#e8522e',hs:'fou',top:'#3a2f3f',pants:'#7a3a34',shoe:'#2a2230',coat:'#a83a30',beard:1,eye:'#d86a1a'},
 rando:{skin:'#eab88c',hair:'#7a4a2a',hs:'court',top:'#d8743a',pants:'#6a7a4a',shoe:'#4a3a2a',hat:'casquette',hatc:'#7a9a4a',eye:'#4a3a2a'},
 nageur:{skin:'#c98a5c',hair:'#22202c',hs:'pointes',top:'#3fc0d8',pants:'#f2705a',shoe:'#c98a5c',eye:'#2a5a6a'},
 mineur:{skin:'#d8a074',hair:'#4a3a34',hs:'court',top:'#7a86a0',pants:'#4a4a5a',shoe:'#3a2a22',hat:'casque',hatc:'#f0c040',beard:1,eye:'#4a3a34'},
 nurse2:{skin:'#c98a5c',hair:'#e8e4f0',hs:'court',top:'#fff6ee',pants:'#3f78c8',shoe:'#2a4a8a',apron:'#7ab0f0',eye:'#2f5a9a'},
 vendeuse:{skin:'#f3cfae',hair:'#e87a4a',hs:'bob',top:'#2f9a94',pants:'#3a5a6a',shoe:'#3a3448',apron:'#ffe8b0',dress:1,eye:'#2f7a5a'},
 diva:{skin:'#8f5a3a',hair:'#3a1f4a',hs:'chignon',top:'#d83a6a',pants:'#8a2a5a',shoe:'#ffc23a',dress:1,scarf:'#ffd34a',eye:'#8a3a6a'},
 marin:{skin:'#e0a478',hair:'#dfe4ee',hs:'court',top:'#2f4a8a',pants:'#e8ecf4',shoe:'#3a3448',hat:'casquette',hatc:'#f4f6ff',beard:1,eye:'#3a6aa0'},
 sbire:{skin:'#e8d4cc',hair:'#3a3448',hs:'bob',top:'#4a3a62',pants:'#2f2840',shoe:'#1f1a2c',coat:'#5a4a72',glasses:'#ff5a6a',eye:'#ff5a6a'},
 bemol:{skin:'#d8a890',hair:'#7a8ad0',hs:'meches',top:'#241c38',pants:'#3a2f5a',shoe:'#1a1428',coat:'#3a4a9a',scarf:'#ff5a7a',eye:'#5a6ae0'},
 maestro:{skin:'#f0d0b8',hair:'#f4f4fc',hs:'fou',top:'#fff8f0',pants:'#241c30',shoe:'#15101e',coat:'#2a2038',scarf:'#d8385a',beard:1,eye:'#a83050'},
 isolde:{skin:'#fbe4dc',hair:'#a8d4f8',hs:'long',top:'#e8f4ff',pants:'#7ab0e0',shoe:'#5a8ac8',dress:1,scarf:'#7ac0f4',eye:'#4a8ad8'},
 victor:{skin:'#a86a44',hair:'#4a3a34',hs:'court',top:'#c8783a',pants:'#4a5468',shoe:'#2a2630',apron:'#7a5238',hat:'casque',hatc:'#ffb03a',beard:1,eye:'#d87a1a'},
 skieur:{skin:'#f0c0a0',hair:'#8a4a2a',hs:'court',top:'#e84a6a',pants:'#3a4a7a',shoe:'#ffd34a',hat:'bandeau',hatc:'#4ad0d8',scarf:'#fff4dc',eye:'#4a3a2a'},
 ouvrier:{skin:'#d89a6c',hair:'#3a2a24',hs:'chauve',top:'#e8a83a',pants:'#4a5a78',shoe:'#3a2f2a',vest:'#5a6a88',beard:1,eye:'#4a3a2a'},
 nurse3:{skin:'#a86a44',hair:'#5a2f4a',hs:'long',top:'#fff0dc',pants:'#d8743a',shoe:'#a8502a',apron:'#ffb060',dress:1,eye:'#8a4a2a'},
 nomade:{skin:'#b87a4c',hair:'#3a2a30',hs:'bob',top:'#f4e4c0',pants:'#c8743a',shoe:'#6a4028',coat:'#e8c890',scarf:'#3a8ac8',eye:'#4a3022'},
 sahel:{skin:'#8a5432',hair:'#2a2030',hs:'court',top:'#d84a3a',pants:'#f4dcb0',shoe:'#5a3824',coat:'#fff0d0',scarf:'#ffb42e',beard:1,eye:'#d8862a'},
 berger:{skin:'#f4cfb0',hair:'#a8c8f0',hs:'meches',top:'#ffffff',pants:'#7aa0d8',shoe:'#f0d8a0',scarf:'#ffc0d8',eye:'#5a8ad8'},
 celeste:{skin:'#f8dcd0',hair:'#ffe6a0',hs:'long',top:'#e4ecff',pants:'#8a9af0',shoe:'#ffd45a',dress:1,hat:'bandeau',hatc:'#ffd45a',scarf:'#b8a8ff',eye:'#6a6af0'},
 reflet:{skin:'#6a62a8',hair:'#241c4a',hs:'pointes',top:'#ff4ab0',pants:'#2a2358',shoe:'#5af0ff',hat:'casque',hatc:'#5af0ff',scarf:'#3a2f7a',eye:'#5af0ff'},
 nurse4:{skin:'#f0c8a4',hair:'#4a7a5a',hs:'long',top:'#e8fff0',pants:'#4a8a6a',shoe:'#6a4a34',apron:'#a8e0a0',dress:1,eye:'#3a7a5a'},
 passeur:{skin:'#c89a70',hair:'#8a8a7a',hs:'court',top:'#8aa06a',pants:'#5a5a44',shoe:'#3a3024',coat:'#5a7a5a',hat:'bandeau',hatc:'#c8b46a',beard:1,eye:'#5a6a3a'},
 melisse:{skin:'#d8a47c',hair:'#2f6a4a',hs:'long',top:'#c8f0a0',pants:'#3a6a5a',shoe:'#5a3a2a',dress:1,scarf:'#ffb0d0',eye:'#4a9a5a'},
 forgeron:{skin:'#c88a64',hair:'#c8482a',hs:'pointes',top:'#5a4a58',pants:'#3a3040',shoe:'#241c28',apron:'#b86a3a',eye:'#d87a2a'},
 ferreol:{skin:'#a8683f',hair:'#ff8a3a',hs:'pointes',top:'#3a2f40',pants:'#5a3a34',shoe:'#241c28',coat:'#c8402a',beard:1,scarf:'#ffd24a',eye:'#ffa02a'},
 archiviste:{skin:'#e8d0c8',hair:'#5a6a9a',hs:'bob',top:'#dfeaf6',pants:'#3a4a7a',shoe:'#24284a',coat:'#6a8ab8',eye:'#4a5a9a'},
 sourdine:{skin:'#f0dcd8',hair:'#e8e4f4',hs:'long',top:'#3a2f6a',pants:'#2a2250',shoe:'#1d1634',coat:'#5a4a98',scarf:'#c8b8f0',dress:1,eye:'#7a5af0'},
 nurse5:{skin:'#e8b890',hair:'#c8582a',hs:'long',top:'#fff4e0',pants:'#a8542a',shoe:'#5a3424',apron:'#f0a050',dress:1,eye:'#8a4a1a'},
 cueilleur:{skin:'#d8a880',hair:'#8a3a1a',hs:'court',top:'#d88a3a',pants:'#5a4430',shoe:'#3a2820',coat:'#a84a2a',scarf:'#ffd86a',hat:'bandeau',hatc:'#7a8a3a',eye:'#6a3a1a'},
 octave:{skin:'#e8c8a8',hair:'#e8e4e0',hs:'court',top:'#fff0d8',pants:'#6a4a3a',shoe:'#3a2820',coat:'#b8622a',beard:1,scarf:'#d8402a',eye:'#8a5a2a'},
 forain:{skin:'#c8946a',hair:'#2a2038',hs:'meches',top:'#fff4f0',pants:'#d83a5a',shoe:'#2a1a30',coat:'#e8465a',scarf:'#ffd04a',eye:'#5a3a7a'},
 ritournelle:{skin:'#f4d8d0',hair:'#ff5a9a',hs:'pointes',top:'#ffe49a',pants:'#5a2a7a',shoe:'#2a1a40',coat:'#8a2a8a',dress:1,scarf:'#ffd04a',hat:'casque',hatc:'#ffd04a',eye:'#d83a8a'},
 nurse6:{skin:'#8a5a3a',hair:'#1f2a24',hs:'long',top:'#f0ffe8',pants:'#2f8a5a',shoe:'#5a3a24',apron:'#7ad86a',dress:1,eye:'#3a6a3a'},
 pisteur:{skin:'#9a6844',hair:'#2a2028',hs:'court',top:'#e8d06a',pants:'#6a5a34',shoe:'#3a2c20',coat:'#4a8a4a',scarf:'#ff7a4a',hat:'bandeau',hatc:'#e8463a',eye:'#4a3a2a'},
 djemba:{skin:'#6e4530',hair:'#241a24',hs:'pointes',top:'#ffb42e',pants:'#c8402a',shoe:'#4a2c20',coat:'#2f9a6a',dress:1,scarf:'#ffe06a',eye:'#d8862a'},
 citadin:{skin:'#e8c0a0',hair:'#3a3a6a',hs:'meches',top:'#4a4a7a',pants:'#24244a',shoe:'#ff5ab0',coat:'#5a5a9a',hat:'casque',hatc:'#ff5ab0',eye:'#4a5ac8'},
 citadine:{skin:'#c08a64',hair:'#4af0e0',hs:'bob',top:'#ff5ab0',pants:'#2a2450',shoe:'#4af0e0',hat:'casque',hatc:'#4af0e0',eye:'#8a3ac8'},
 solo:{skin:'#e0b490',hair:'#e8e0f8',hs:'pointes',top:'#1d1834',pants:'#1d1834',shoe:'#ffd04a',coat:'#e8edf8',hat:'casque',hatc:'#ffd04a',scarf:'#ffd04a',eye:'#5a6ac8'},
 nurse7:{skin:'#ffe0d0',hair:'#ff9ac8',hs:'long',top:'#fff6fa',pants:'#c87ab0',shoe:'#8a4a6a',apron:'#ffc0dc',dress:1,eye:'#c84a8a'},
 confiseur:{skin:'#f0c8a8',hair:'#7a4a2a',hs:'bob',top:'#fff6ec',pants:'#8a5a3a',shoe:'#5a3424',apron:'#ff9ac0',scarf:'#8ad8c8',hat:'bandeau',hatc:'#ffffff',eye:'#8a4a2a'},
 zoereine:{skin:'#8a5a3c',hair:'#ff5a7a',hs:'meches',top:'#fff0a0',pants:'#ff9ac8',shoe:'#ffd04a',coat:'#ff7ab0',dress:1,hat:'bandeau',hatc:'#ffd04a',scarf:'#8ae0d8',eye:'#5a3a2a'},
 valet:{skin:'#c8c8d8',hair:'#3a3a4a',hs:'court',top:'#f0f0f8',pants:'#24243a',shoe:'#14142a',coat:'#3a3a5a',scarf:'#8a2a4a',eye:'#6a8a9a'},
 baronne:{skin:'#dcd8ec',hair:'#4a3a6a',hs:'chignon',top:'#3a2a5a',pants:'#2a1e44',shoe:'#14102a',dress:1,coat:'#5a3a7a',scarf:'#d8c8f0',eye:'#8a6ac8'},
 dormeur:{skin:'#f6c79c',hair:'#5a3626',hs:'pointes',top:'#8ab0e8',pants:'#8ab0e8',shoe:'#e8e8f4',scarf:'#ffffff',eye:'#3a7a5a'},
};
const PEO={};let REC=null;/* atelier 3D : quand il est actif, le dessin est enregistré pour être mis en volume */
/* sprite 32×40, pieds à y=38 ; fr : 0 repos, 1/3 enjambées, 2 passage */
function person(key,dir,fr=0,br=0){
  if(HEROES[key])return hero(key,dir,fr?'walk':'idle',fr?[0,2,4,6][fr]:br);
  const id=key+dir+fr+br;if(PEO[id]&&!REC)return PEO[id];
  if(dir===2){const c=person(key,1,fr,br),[o,g]=mkCanvas(c.width,c.height);g.translate(c.width,0);g.scale(-1,1);g.drawImage(c,0,0);return PEO[id]=o}
  const P=CHAR[key],s=REC?new REC(32,40,3):new Sculpt(32,40),side=dir===1,back=dir===3,st=fr===1?1:fr===3?-1:0,by=(fr===2||fr===0&&br)?0:fr?1:0,u=fr===0&&br?.6:0;
  s.cx=16;const H=P.hair,T=P.top,hy=13+by+u*.7;
  /* jambes */
  if(side){const a=st*3.4;s.cap(17,28,2.4,17-a,35,2,mul(P.pants,.8,.75,.85));s.el(16-a-.4,36.6,3,1.7,mul(P.shoe,.85,.8,.9));s.cap(15.5,28,2.5,15.5+a,35,2.1,P.pants);s.el(14.5+a,36.8,3.2,1.8,P.shoe)}
  else for(const q of[-1,1]){const l=st*q>0?1:st?-1.8:0;s.cap(16+q*3,28,2.5,16+q*3.1,34.5+l,2.1,P.pants);s.el(16+q*3.3,36.5+l,2.9,1.9,P.shoe)}
  /* cheveux arrière */
  if((P.hs==='long')&&!back)s.poly(side?[[15,8],[26,10],[26,28],[18,29]]:[[6,12],[5,27],[9,30],[23,30],[27,27],[26,12]],mul(H,.85,.8,.9));
  /* corps */
  const y=by+u;
  const armC=P.coat||T,arm=(x,q,sw)=>{s.cap(x,22+y,2.2,x+(side?sw:q*.8),28+y+(side?0:sw*.5),1.9,armC);s.el(x+(side?sw*1.15:q*.9),29.6+y+(side?0:sw*.5),1.9,1.8,P.skin)};
  if(side)arm(17,1,st*3.2);else if(back){arm(9.6,-1,st*-1.6);arm(22.4,1,st*1.6)}
  if(P.dress){s.poly(side?[[11,20+y],[20,20+y],[22.5,31+y],[10,31+y]]:[[10.5,20+y],[21.5,20+y],[24,31+y],[8,31+y]],T)}
  else s.el(16,25+y,side?5:6.6,6,T);
  if(P.vest&&!back)s.poly(side?[[14,20+y],[21,20+y],[21,30+y],[14,30+y]]:[[9,20+y],[13,20+y],[13,31+y],[9,31+y]],P.vest,{m:side?0:1,on:1});if(P.vest&&back)s.el(16,25+y,6,5.6,P.vest,{on:1});
  if(P.coat){s.poly(side?[[11,19+y],[20.5,19+y],[22,32.5+y],[11.5,32.5+y]]:[[9.5,19+y],[22.5,19+y],[24,33+y],[8,33+y]],P.coat);if(!back&&!side){s.poly([[14,20+y],[18,20+y],[17.4,31+y],[14.6,31+y]],T,{on:1});s.dot(20.5,26+y,1.2,1,'#7ab8e8')}}
  if(P.apron&&!back)s.poly(side?[[10,24+y],[13,23+y],[13,31+y],[9.5,31+y]]:[[12.5,23+y],[19.5,23+y],[21,31+y],[11,31+y]],P.apron,{on:1});
  if(!side&&!back){arm(9.6,-1,st*1.6);arm(22.4,1,st*-1.6)}
  if(side)s.n&&s.cap(16,22+y,2.2,16-st*3.2,28+y,1.9,armC)&&s.el(16-st*3.6,29.6+y,1.9,1.8,P.skin);
  if(P.scarf){s.el(16,20+y,side?5:6.4,2.1,P.scarf);if(back||side)s.cap(20,21+y,1.4,22+st,26+y,1.6,P.scarf)}
  /* tête */
  const hx=side?15:16;
  if(P.hs==='chignon')s.el(side?21:16,3+by,4,3.6,H);
  if(P.hs==='couettes'){if(side)s.cap(22,14+by,2.6,24,22+by,2.4,H);else s.cap(5,13+by,2.6,3.6,21+by,2.4,H,{m:1})}
  s.el(hx,hy,8.8,8.6,P.skin);
  if(!back){
    if(side){s.dot(9.6,hy+2,1.25,2,'#241835');s.dot(9.2,hy+1,.5,.6,'#fff');s.dot(12,hy+5,1.4,.8,mix(P.skin,'#ff6a6a',.45));s.dot(7,hy+3.6,.7,.7,mul(P.skin,.9,.8,.8))}
    else{s.dot(12.2,hy+2.2,1.35,2.1,'#241835',{m:1});s.dot(11.9,hy+1.2,.5,.6,'#fff');s.dot(19.4,hy+1.2,.5,.6,'#fff');s.dot(9.6,hy+5,1.4,.8,mix(P.skin,'#ff6a6a',.45),{m:1});s.dot(16,hy+5.4,1,.5,'#a04848')}
    if(P.beard){if(side)s.poly([[7,hy+4],[14,hy+4],[17,hy+2],[16,hy+9],[9,hy+9.5]],H);else s.poly([[8.6,hy+3],[12,hy+5],[20,hy+5],[23.4,hy+3],[21,hy+9],[16,hy+10.5],[11,hy+9]],H)}
    if(P.glasses){if(side)s.arc(9.8,hy+2.2,2.4,2.6,0,6.28,P.glasses,.5);else for(const q of[-1,1])s.arc(16+q*3.9,hy+2.2,2.7,2.7,0,6.28,P.glasses,.5)}}
  /* coiffure */
  const cap_=()=>{if(back){s.el(16,hy-.6,9.6,8.8,H)}else if(side)s.poly([[6.4,hy-1],[7,hy-7],[12,hy-10],[19,hy-10],[24.4,hy-5],[25,hy+4],[21,hy+8],[17.5,hy+3],[16,hy-2],[11,hy-3]],H);
    else s.poly([[6.2,hy+4],[6,hy-4],[10,hy-9.4],[16,hy-10.4],[22,hy-9.4],[26,hy-4],[25.8,hy+4],[24,hy-1],[20,hy-3.5],[17,hy-1.6],[14,hy-3.6],[9.5,hy-1]],H)};
  if(P.hs==='chauve'){if(back)s.poly([[7,hy-1],[25,hy-1],[23,hy+7],[9,hy+7]],H);else if(side)s.poly([[16,hy-2],[24,hy-3],[23,hy+6],[18,hy+5]],H);else{s.el(7.4,hy+1,2,3.6,H,{m:1});s.dot(12.2,hy-1,1.8,.7,H,{m:1})}s.dot(13,hy-6,2.2,1.2,mix(P.skin,'#fff',.6))}
  else{cap_();
    if(P.hs==='pointes'){for(const[x,yy]of side?[[21,-7],[24.5,-3],[24.5,2]]:[[8,-7],[24,-7],[5.5,-1],[26.5,-1]])s.poly([[x-2.4,hy+yy+3],[x+(x>16?2.6:-2.6),hy+yy-3.4],[x+2.4,hy+yy+3]],H)}
    if(P.hs==='fou'){for(const[x,yy,r]of side?[[12,-9,3],[18,-10,3.4],[23.5,-6,3.4],[24.5,0,3]]:[[8,-6,3.4],[12.5,-9.6,3.2],[19,-9.8,3.4],[24,-6,3.4],[5.6,0,2.6],[26.4,0,2.6]])s.el(x,hy+yy,r,r,H)}
    if(P.hs==='bob'){if(back)s.poly([[6,hy],[26,hy],[26,hy+9],[6,hy+9]],H);else if(side)s.poly([[16,hy-2],[25,hy-3],[25,hy+8],[17,hy+8]],H);else s.cap(6.6,hy,2.2,7,hy+7,2.4,H,{m:1})}
    if(P.hs==='meches'){if(side)s.poly([[4,hy-1],[10,hy-10],[18,hy-7],[12,hy-2]],H);else if(!back)s.poly([[5,hy+2],[9,hy-9],[21,hy-10],[17,hy-3],[10,hy-1]],H);s.cap(22,hy+3,2.6,24,hy+9,1.6,H)}
    if(P.hs==='long'){if(back)s.poly([[6.6,hy-2],[25.4,hy-2],[25.6,hy+10],[21,hy+15],[16,hy+13.4],[11,hy+15],[6.4,hy+10]],H);else if(!side)s.cap(6.6,hy+1,2,6,hy+13,2,H,{m:1})}
    if(P.hs==='couettes'&&!side){s.dot(6.2,hy-1,1.4,1.4,'#ff6a8a',{m:1})}}
  if(P.hat==='casquette'){const C=P.hatc;if(back)s.el(16,hy-4,9.8,6.4,C);else if(side){s.poly([[6.5,hy-2],[8,hy-8],[14,hy-11],[21,hy-10],[25.4,hy-5],[25,hy-1]],C);s.cap(8,hy-2,1.4,1.6,hy-1,1.3,mul(C,.85,.8,.85))}else{s.poly([[6.4,hy-2],[8,hy-8],[13,hy-11],[19,hy-11],[24,hy-8],[25.6,hy-2]],C);s.el(16,hy-1.8,8.4,2.3,mul(C,.88,.82,.88))}}
  if(P.hat==='casque'){const C=P.hatc;/* casque audio */if(side){s.tube([[15,hy+1,1.4],[16,hy-10,1.5],[17,hy-10.2,1.5]],C);s.el(16,hy+1.4,3.4,3.9,C);s.el(16,hy+1.4,1.6,2,mix(C,'#fff',.5))}else{s.tube([[6,hy,1.3],[8,hy-8.4,1.5],[16,hy-11,1.6],[24,hy-8.4,1.5],[26,hy,1.3]],C);s.el(5.6,hy+1.6,2.4,3.8,C,{m:1})}}
  if(P.hat==='bandeau'){if(side)s.tube([[11,hy-9,1.2],[16,hy-9.6,1.4],[21,hy-8,1.2]],P.hatc);else s.tube([[7.5,hy-6,1.2],[16,hy-9.6,1.5],[24.5,hy-6,1.2]],P.hatc);if(!side&&!back)s.el(21,hy-8.4,2,2,'#fff')}
  if(REC)return s;return PEO[id]=s.bake()}

/* portraits 64×64 : mood 0 normal, 1 bouche ouverte, 2 yeux fermés */
const POR={};
function portrait(key,mood=0){const id=key+mood;if(POR[id])return POR[id];const P=CHAR[key],s=new Sculpt(64,64);s.cx=32;const H=P.hair,S=P.skin,hd=mul(H,.82,.76,.88);
  if(P.hs==='long')s.poly([[11,26],[7,56],[14,66],[50,66],[57,56],[53,26]],hd);
  if(P.hs==='chignon')s.el(32,4,9,7.5,H);if(P.hs==='couettes'){s.tube([[11,26,5],[5,38,6],[7,52,3]],H,{m:1});s.dot(11.5,24,3,3,'#ff6a8a',{m:1})}
  s.poly([[8,66],[11,54],[22,48],[42,48],[53,54],[56,66]],P.coat||P.top);s.cap(32,42,6,32,52,6.5,S);
  if(P.coat){s.poly([[25,50],[39,50],[37,66],[27,66]],P.top);s.poly([[24,48],[18,55],[27,64],[29,52]],P.coat,{m:1})}else s.poly([[24,49],[32,57],[40,49],[42,52],[32,62],[22,52]],mix(P.top,'#ffffff',.35));
  if(P.vest)s.poly([[8,66],[11,54],[20,49],[24,66]],P.vest,{m:1});
  if(P.apron)s.poly([[20,58],[44,58],[46,66],[18,66]],P.apron);
  if(P.scarf){s.el(32,50,14,5,P.scarf);s.cap(41,52,3.4,45,62,4,P.scarf)}
  s.el(13,31,4,5.5,S,{m:1});s.el(32,29,18.5,18.5,S);s.el(32,36,14.5,11.8,S,{on:1,lit:1});
  const ey=30;
  if(mood===2)s.arc(24,ey,3.6,2.4,.2,Math.PI-.2,'#241835',.8),s.arc(40,ey,3.6,2.4,.2,Math.PI-.2,'#241835',.8);
  else{s.dot(24,ey,4.4,5.4,'#ffffff',{m:1});s.dot(24.4,ey+.4,3.5,4.9,'#241835',{m:1});s.dot(24.4,ey+2,2.7,2.7,P.eye,{m:1});for(const x of[23,38.4])s.dot(x,ey-1.6,1.4,1.5,'#fff');for(const x of[26,41])s.dot(x,ey+2.8,.7,.7,'#fff');for(let i=0;i<9;i++)s.dot(20+i,ey-4.8+Math.abs(i-4)*.24,.7,.7,'#241835',{m:1})}
  const bc=P.hs==='chauve'?H:mul(H,.7,.62,.75);for(let i=0;i<8;i++)s.dot(20+i*1.1,ey-9+Math.abs(i-4)*.35-(P===CHAR.zoe?i*-.3:0),.9,.9,bc,{m:1});
  s.dot(32,36.4,1.2,.8,mul(S,.85,.72,.72));s.dot(19,37.5,3.4,1.7,mix(S,'#ff6a6a',.42),{m:1});
  if(P.beard)s.poly([[13.5,33],[19,39],[26,38.6],[32,40],[38,38.6],[45,39],[50.5,33],[49,45],[41,52],[32,55],[23,52],[15,45]],H);
  if(mood===1){s.dot(32,42.4,3.8,2.9,'#6a1f34');s.dot(32,44,2.4,1.1,'#ff8a92');s.dot(32,40.3,2.4,.6,'#fff')}else s.arc(32,40.5,3.8,2.2,.15,Math.PI-.15,'#8a3a40',.75);
  if(P.glasses)for(const q of[-1,1]){s.arc(32+q*8,ey+.6,6.6,6.6,0,6.28,P.glasses,.9);s.dot(32,ey-.4,1.6,.7,P.glasses)}
  if(P.hs==='chauve'){s.el(13,26,4,8,H,{m:1});s.dot(25,15,5,2.4,mix(S,'#fff',.6))}
  else{s.poly([[12,34],[9,22],[14,10],[24,3],[40,3],[50,10],[55,22],[52,34],[49,24],[43,17],[38,22],[33,16],[27,23],[22,17],[15,24]],H);s.poly([[18,13],[26,7],[36,6],[28,10],[21,16]],H,{on:1,t:1});
    if(P.hs==='pointes')for(const[x,y,q]of[[12,12,-1],[52,12,1],[9,25,-1],[55,25,1],[24,3,-1],[41,3,1]])s.poly([[x-4,y+5],[x+q*6,y-7],[x+4,y+5]],H);
    if(P.hs==='fou')for(const[x,y,r]of[[12,14,7],[21,6,7],[33,3,7.5],[45,7,7],[53,15,7],[9,27,5],[55,27,5]])s.el(x,y,r,r*.95,H);
    if(P.hs==='bob')s.tube([[12,22,5],[10,36,5.4],[14,45,4]],H,{m:1});
    if(P.hs==='meches'){s.poly([[8,34],[13,10],[30,1],[50,8],[40,16],[24,20],[15,30]],H);s.tube([[53,28,4],[56,40,4],[52,52,2]],H)}
    if(P.hs==='long')s.tube([[12,24,4.4],[9,42,5],[12,60,4]],H,{m:1})}
  if(P.hat==='casquette'){s.poly([[11,19],[14,8],[24,1],[40,1],[50,8],[53,19]],P.hatc);s.el(32,18.5,19,5,mul(P.hatc,.88,.82,.88));s.el(32,9,4,4,'#fff6dc',{on:1,t:2})}
  if(P.hat==='casque'){s.tube([[10,28,2.6],[13,9,3],[32,0,3.2],[51,9,3],[54,28,2.6]],P.hatc);s.el(9.5,31,5,8,P.hatc,{m:1});s.el(8.4,31,2.2,4,mix(P.hatc,'#fff',.5),{m:1})}
  if(P.hat==='bandeau'){s.tube([[13,15,2.4],[32,5,3],[51,15,2.4]],P.hatc);s.el(44,10,4,4,'#fff')}
  return POR[id]=s.bake()}
