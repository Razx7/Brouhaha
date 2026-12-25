/* ===================== LE HÉROS =====================
   Dessin à part, plus détaillé que les passants : 44×52, pieds à y=50, centre x=22.
   Poses : idle (4 images), walk et run (8 images), groove (attente en musique), joy (saut de joie). */
const LOOKS={skin:['#ffe2c8','#f6c79c','#dba577','#b87a4c','#8a5432','#5e3a28'],hs:['pointes','meches','bob','long','couettes','fou'],hair:['#2c2438','#5a3626','#a8623a','#eab94a','#d8484a','#f07ab0','#4a7ad8','#4fbf9a','#eae6f2'],top:['#ff7f3f','#e8465a','#4a9ae8','#4fb86a','#8a5ad8','#f4b82e','#3f4668','#f2eefc'],pants:['#3d5488','#4a4454','#7a5a3c','#5a7a4a','#b8b0c8','#8a3a5a'],hat:['#2fb7a8','#ffd04a','#ff5a8a','#5a8af0','#f4f4fa','#3a3450']};
const LOOKN={skin:'Peau',hs:'Coupe',hair:'Cheveux',top:'Haut',pants:'Bas',hat:'Casque'},HSN={pointes:'En pics',meches:'Mèches',bob:'Carré',long:'Longs',couettes:'Couettes',fou:'Bouclés'};
const LOOK={skin:1,hs:0,hair:1,top:0,pants:0,hat:0};
const HEROES={player:{},dormeur:{pj:1},reflet:{neon:1}};
function heroStyle(key){const v=HEROES[key],L=LOOK,q={skin:LOOKS.skin[L.skin],hair:LOOKS.hair[L.hair],hs:LOOKS.hs[L.hs],top:LOOKS.top[L.top],pants:LOOKS.pants[L.pants],hatc:LOOKS.hat[L.hat],scarf:L.top===5?'#3aa8a0':'#ffd34d',shoe:L.top===1?'#3a4a7a':'#d9453a',bag:L.top===2?'#c8703a':'#4a6ab0',eye:['#3a7a5a','#4a6ac8','#8a5a2a'][(L.hair+L.skin)%3],sole:'#fff6ea'};
  if(v.pj)Object.assign(q,{top:'#8ab0e8',pants:'#8ab0e8',shoe:'#f0f0fa',scarf:null,hatc:null,bag:null});
  if(v.neon)Object.assign(q,{skin:'#6a62a8',hair:'#2a2052',top:'#ff4ab0',pants:'#2a2358',hatc:'#5af0ff',scarf:'#5af0ff',shoe:'#5af0ff',bag:'#3a2f7a',eye:'#5af0ff',sole:'#ff4ab0'});return q}
/* garde le portrait et les anciens dessins accordés au look choisi */
function applyLook(l){for(const k in LOOKS){const v=l&&l[k];LOOK[k]=Number.isInteger(v)&&v>=0&&v<LOOKS[k].length?v:k==='skin'||k==='hair'?1:0}
  for(const k in HEROES){const q=heroStyle(k);Object.assign(CHAR[k],{skin:q.skin,hair:q.hair,hs:q.hs,top:q.top,pants:q.pants,hatc:q.hatc,hat:q.hatc?'casque':null,scarf:q.scarf,eye:q.eye})}
  for(const o of[HCACHE,POR])for(const id in o)if(/^(player|dormeur|reflet)/.test(id))delete o[id];if(typeof TINT!=='undefined')for(const id in TINT)if(/^por(player|dormeur|reflet)/.test(id))delete TINT[id];if(typeof GL3!=='undefined'&&GL3.forget)GL3.forget()}
const HCACHE={};
function hero(key,dir,pose='idle',f=0,bl=0){const id=[key,dir,pose,f,bl].join('_');if(HCACHE[id]&&!REC)return HCACHE[id];
  if(dir===2){const c=hero(key,1,pose,f,bl),[o,g]=mkCanvas(c.width,c.height);g.translate(c.width,0);g.scale(-1,1);g.drawImage(c,0,0);return HCACHE[id]=o}
  const P=heroStyle(key),pj=HEROES[key].pj,s=REC?new REC(44,52,3):new Sculpt(44,52);s.cx=22;const jy=pose==='joy'?[0,-3,-5,-3][f&3]:0;s.dy=4+jy;
  const side=dir===1,back=dir===3,run=pose==='run',mv=run||pose==='walk',ph=mv?f/8*Math.PI*2:0,A=Math.sin(ph),groove=pose==='groove',joy=pose==='joy';
  const br=mv||joy?0:[0,.5,1,.5][f&3],bob=mv?-Math.abs(Math.cos(ph))*(run?2:1.1)+(run?1:.6):groove?(f&1?.9:0):0;
  const by=bob+br*.5,H=P.hair,T=P.top,Td=mul(T,.84,.78,.86),Hd=mul(H,.82,.76,.88),lean=side&&run?-2.2:side&&mv?-.5:0;
  const tilt=groove?(f&2?.8:-.8):0,hx=22+lean*1.3+tilt,hy=17+by*1.1+br*.4,ty=30+by,tx=22+lean*.6;
  const hand=(x,y)=>s.el(x,y,2,1.9,P.skin),shoe=(x,y,q)=>{s.el(x,y,q?3.6:3,2.1,P.shoe);s.cap(x-(q?2.6:1.9),y+1.5,.7,x+(q?2.4:1.9),y+1.5,.7,P.sole,{on:1,lit:1,flat:4});if(q)s.el(x-2.5,y+.4,1,1,P.sole,{on:1,lit:1})};
  /* --- sac à dos (derrière) --- */
  const bag=()=>{if(!P.bag)return;const B=P.bag;if(side){s.poly([[tx+3,24.5+by],[tx+8.6,25+by],[tx+9.6,29+by],[tx+9,35.6+by],[tx+3,36+by]],B);s.el(tx+8,32+by,2,2.6,mix(B,'#ffffff',.25));s.cap(tx+7.4,25+by,.6,tx+9.6+A*.5,17.6+by,.5,'#c8ccd8');s.el(tx+9.6+A*.5,17+by,1.1,1.1,'#ff5a6a')}
    else if(back){s.poly([[15.6,24.6+by],[28.4,24.6+by],[30,28+by],[29.6,36.4+by],[14.4,36.4+by],[14,28+by]],B);s.poly([[15,25+by],[29,25+by],[28.4,29.4+by],[22,31+by],[15.6,29.4+by]],mix(B,'#ffffff',.22),{on:1,lit:1});s.el(22,33+by,2.9,2.6,'#2a2440',{on:1,lit:1});s.el(22,33+by,1.5,1.4,P.hatc||'#fff',{on:1,lit:1});s.cap(28.6,25+by,.6,31.4,17+by,.5,'#c8ccd8');s.el(31.6,16.4+by,1.1,1.1,'#ff5a6a');s.el(14,35+by+Math.abs(A),1.7,1.7,'#ffd04a')}};
  /* Z : profondeur imposée aux pièces du modèle 3D (sans effet sur le dessin) */const Z=(z,d)=>{s.Z=z;s.Zd=d};Z(-7.4);
  /* en 3D : volumes cachés de face, sac à dos et arrière du crâne */if(REC&&!side&&!back){if(P.bag){Z(-6.6,3.4);s.poly([[15.4,25],[28.6,25],[29.4,30],[28.8,36.6],[15.2,36.6],[14.6,30]],P.bag);Z(-9.6,1.4);s.poly([[17.6,30.4],[26.4,30.4],[26,35.4],[18,35.4]],mix(P.bag,'#ffffff',.25))}}
  /* cheveux longs vus de face : derrière tout le reste */Z(-5,2.4);if(P.hs==='long'&&!side&&!back)s.poly([[hx-10,hy-2],[hx-11,hy+8],[hx-10+A,hy+17],[hx+10+A,hy+17],[hx+11,hy+8],[hx+10,hy-2]],Hd);
  Z(0);
  /* --- jambes --- */
  const leg=(a,lift,c,near)=>{/* profil */const kx=22+a*.42-(lift>.4?1.6:.4),ax=22+a+(run&&lift>1?1.8:0),ay=42.6-lift;s.tube([[tx+near*.4,35+by,3],[kx,38.8+by*.4-lift*.45,2.7],[ax,ay,2.3]],c);s.cap(ax-1.6,ay-.2,.8,ax+1.8,ay-.2,.8,mix(c,'#ffffff',.3),{on:1,lit:1});shoe(ax-1,44-lift,1)};
  const amp=run?7.4:4.8,lf=run?4.6:2.2;
  if(side){const a1=mv?A*amp:0,l1=mv?Math.max(0,Math.cos(ph))*lf:0,l2=mv?Math.max(0,-Math.cos(ph))*lf:0;/* bras et jambe du fond */
    if(joy)s.cap(tx,25+by,2.3,tx-3,15+by,2,Td),hand(tx-3.4,13.4+by);else{const q=mv?-A*(run?6:4):0;if(run)s.tube([[tx,26+by,2.4],[tx+1-q*.4,30.4+by,2.2],[tx-3.4-q*.8,28+by,2]],Td),hand(tx-4.8-q*.8,27.2+by);else s.cap(tx,26+by,2.3,tx-q-.4,33+by,2.1,Td),hand(tx-q-.8,34.6+by)}
    leg(mv?-a1:1,l1,mul(P.pants,.8,.75,.85),1);bag();leg(a1-(mv?0:.6),l2,P.pants,-1)}
  else{for(const q of[-1,1]){const l=mv?Math.max(0,A*q)*(run?4.4:2.5):groove&&q>0&&f&1?1:0,fw=mv?-A*q*(run?1:.6)*(back?-1:1):0,x=22+q*3.5;s.tube([[22+q*3,35+by,3],[x,39.4+by*.4-l*.6,2.7],[x+q*.1,42.4-l+fw*.4,2.4]],P.pants);s.cap(x-1.7,42.4-l,.8,x+1.7,42.4-l,.8,mix(P.pants,'#ffffff',.3),{on:1,lit:1});shoe(x+q*.3,44-l+Math.max(0,fw)*.5)}}
  /* --- torse : sweat à capuche --- */
  const armF=(q,b)=>{const sw=mv?A*q*(run?3.2:2):0;if(joy){s.tube([[22+q*6.4,26.4+by,2.4],[22+q*13,23+by,2.3],[22+q*(16+(f&1)),14+by,2]],T);hand(22+q*(16.4+(f&1)),12.4+by);return}
    const X=22+q*(7+br*.3),Y=26.4+by;if(run)s.tube([[X,Y,2.5],[X+q*2.2,Y+4,2.3],[X+q*.4,Y+5.4+sw,2.1]],T),hand(X-q*.6,Y+5.6+sw*1.3);else{s.cap(X,Y,2.5,X+q*1.3,33+by+sw,2.2,T);s.cap(X+q*.2,33.2+by+sw,.8,X+q*2.6,33.2+by+sw,.8,mix(T,'#ffffff',.4),{on:1,lit:1});hand(X+q*1.4,35+by+sw)}};
  if(!side&&back){armF(-1);armF(1)}
  if(side){s.el(tx,ty,5.8,6.6,T);s.cap(tx-4.6,35.6+by,1.2,tx+4.6,35.6+by,1.2,Td);if(P.bag)s.tube([[tx-1,24+by,1],[tx-2.6,28.6+by,1],[tx+2,34+by,1]],mul(P.bag,.85,.8,.85));if(!pj)s.poly([[tx-5.6,31+by],[tx-1.4,31+by],[tx-.8,34.4+by],[tx-5,34.4+by]],Td,{on:1})}
  else{Z(0,4.6);s.poly([[15.4,24.4+by],[28.6,24.4+by],[29.6,35+by],[27.4,36.8+by],[16.6,36.8+by],[14.4,35+by]],T);s.cap(16,36+by,1.1,28,36+by,1.1,Td);
    if(!back){if(pj){for(const y of[28,31.4,34.6])s.dot(22,y+by,.7,.7,'#fff');for(const[x,y]of[[18,29],[26,31],[18.4,34]])s.dot(x,y+by,.9,.9,'#ffe9a0')}else{s.poly([[17.4,32+by],[26.6,32+by],[28,35.4+by],[16,35.4+by]],Td,{on:1});for(let i=0;i<4;i++)s.cap(19.2+i*1.9,30.4+by,.55,19.2+i*1.9,30.4+by-[1.4,3,2.2,.8][(i+(groove?f:0))&3],.55,P.hatc,{on:1,lit:1,flat:4})}if(P.bag)for(const q of[-1,1])s.cap(22+q*4.7,25+by,.95,22+q*5.7,33.6+by,.95,P.bag,{on:1,lit:1})}else bag()}
  Z(0);if(!side&&!back){armF(-1);armF(1)}
  if(side){if(joy)s.cap(tx+1,25.6+by,2.5,tx+3.4,15+by,2.2,T),hand(tx+3.8,13.2+by);else{const q=mv?A*(run?6.4:4.2):0;if(run)s.tube([[tx+.6,26.4+by,2.6],[tx+1.8-q*.45,31+by,2.4],[tx-2.8-q*.85,29.4+by,2.1]],T),hand(tx-4.4-q*.85,28.6+by);else{s.cap(tx+.6,26.4+by,2.5,tx+.4-q,33.2+by,2.2,T);s.cap(tx-1-q,33.4+by,.8,tx+1.8-q,33.4+by,.8,mix(T,'#ffffff',.4),{on:1,lit:1});hand(tx+.2-q,35.2+by)}}}
  /* capuche et écharpe */
  if(!pj&&back)s.el(22,25+by,6.8,2.8,Td);if(!pj&&side)s.el(tx+3.4,24.4+by,3,2.6,Td);
  if(P.scarf){const w=mv?Math.sin(ph*2)*1.2:br*.6,L=run?9:mv?6:3.6;if(side){s.tube([[tx+3,24.6+by,1.8],[tx+3+L*.55,25.6+by+w+(run?.6:1),1.8],[tx+3+L+(run?1.6:0),25.8+by-w+(run?1:3),1.4]],P.scarf);s.el(tx,24.4+by,5.4,2.3,P.scarf)}else{if(back)s.tube([[25,25+by,1.8],[27+w*.6,28.6+by,1.8],[27.6-w,32+by-(run?2:0),1.4]],P.scarf);s.el(22,24.6+by,6.8,2.4,P.scarf);if(!back)Z(4.8),s.cap(25,26+by,1.6,26+w*.4,30+by-(mv?.6:0),1.5,P.scarf)}}
  Z(0);
  /* --- cheveux longs derrière la tête --- */
  const sw2=mv?A*1.2:tilt*.4,HS=P.hs;
  if(HS==='long'&&side){s.poly([[hx+1,hy-6],[hx+10,hy-4],[hx+11+(run?3:0),hy+7],[hx+9+(run?5:sw2),hy+16],[hx+3+(run?3:0),hy+15],[hx+1,hy+6]],Hd);}
  if(HS==='couettes'){if(side)s.tube([[hx+7,hy-2,3],[hx+11+(run?2.4:0),hy+3-(run?1.6:0),3.6],[hx+11.4+sw2+(run?3.6:0),hy+10-(run?3:0),2]],H);else s.tube([[hx+9,hy-1,2.8],[hx+13,hy+4-(run?1.4:0),3.4],[hx+12.6,hy+11-(run?2:0),1.9]],H,{m:0}),s.tube([[hx-9,hy-1,2.8],[hx-13,hy+4-(run?1.4:0),3.4],[hx-12.6,hy+11-(run?2:0),1.9]],H)}
  /* --- tête --- */
  if(REC&&!side&&!back)Z(HS==='bob'||HS==='long'?-5:-2.4),s.cap(hx,hy-1.8,9.9,hx,hy+(HS==='bob'||HS==='long'?5:1.6),HS==='bob'||HS==='long'?8.6:9.4,H),Z(0);
  if(!side)for(const q of[-1,1])s.el(hx+q*9.4,hy+2,1.6,2.2,P.skin);s.el(hx,hy,9.7,9.4,P.skin);
  if(!back){const dk='#241835',shut=bl||pj&&pose==='idle'&&f===3;
    if(side){const ex=hx-6.2;s.el(hx-9.3,hy+3.2,1,.9,P.skin);if(shut)s.dot(ex,hy+2.8,1.6,.55,dk);else{s.dot(ex,hy+1.8,1.6,2.7,dk);s.dot(ex-.1,hy+2.9,1.2,1.3,P.eye);s.dot(ex-.5,hy+.4,.7,.8,'#fff')}s.dot(ex+.4,hy-2.6,1.8,.55,Hd);s.dot(hx-3.6,hy+5,1.8,1,mix(P.skin,'#ff6a6a',.45));if(joy||run)s.dot(hx-8,hy+6.2,1.2,.9,'#8a2f40');else s.dot(hx-8,hy+6.2,1,.45,'#a04848')}
    else{for(const q of[-1,1]){const ex=hx+q*4.2;if(shut||joy&&f&2){s.arc(ex,hy+3,1.8,1.2,joy?3.3:.2,joy?6.1:2.94,dk,.6)}else{s.dot(ex,hy+2,1.9,2.8,dk);s.dot(ex,hy+3.2,1.4,1.4,P.eye);s.dot(ex-.6,hy+.7,.8,.9,'#fff');s.dot(ex+.8,hy+3.6,.45,.45,'#fff')}s.dot(ex,hy-2.4,1.9,.55,Hd);s.dot(hx+q*6.6,hy+5.6,1.7,1,mix(P.skin,'#ff6a6a',.45))}
      s.dot(hx,hy+4.4,.6,.5,mul(P.skin,.86,.74,.74));if(joy)s.dot(hx,hy+6.6,1.9,1.5,'#8a2f40'),s.dot(hx,hy+7.3,1.1,.6,'#ff8a92');else if(pj)s.dot(hx,hy+6.4,.8,.7,'#a04848');else s.arc(hx,hy+5.4,1.8,1.1,.25,2.9,'#a04848',.5)}}
  /* --- casque : l'arceau passe sous les mèches --- */
  const C=P.hatc,cup=(x,y,w)=>{s.el(x,y,w,4.5,C);s.el(x,y,w*.55,2.6,'#2a2440',{on:1,lit:1});s.el(x,y,w*.3,1.4,groove&&f&1?'#ffffff':mix(C,'#ffffff',.55),{on:1,lit:1,flat:5})};
  /* --- coiffure --- */
  const band=()=>{if(!C)return;if(side)s.tube([[hx+.6,hy-1,1.7],[hx+.8,hy-7,1.8],[hx+.4,hy-11.4,1.8]],C);else s.tube([[hx-10.4,hy-1,1.6],[hx-8.6,hy-8.4,1.8],[hx,hy-12.2,1.9],[hx+8.6,hy-8.4,1.8],[hx+10.4,hy-1,1.6]],C)};
  const spike=(x,y,tx_,ty_,w)=>s.poly([[x-w,y],[tx_,ty_],[x+w,y]],H);
  if(back){s.el(hx,hy-1,10.6,10.2,H);if(HS==='long')s.poly([[hx-10,hy-2],[hx+10,hy-2],[hx+10.6+sw2*.4,hy+10],[hx+6,hy+17],[hx,hy+15],[hx-6,hy+17],[hx-10.6+sw2*.4,hy+10]],H);else if(HS==='bob')s.poly([[hx-10.6,hy-2],[hx+10.6,hy-2],[hx+11,hy+9],[hx+5,hy+10.6],[hx-5,hy+10.6],[hx-11,hy+9]],H);else if(HS==='meches')s.poly([[hx-9,hy+3],[hx+9,hy+3],[hx+7,hy+9],[hx+2,hy+7.6],[hx-3,hy+10.6],[hx-7,hy+8]],H)}
  else if(side){s.poly([[hx-8.4,hy-3],[hx-7,hy-9],[hx,hy-11.4],[hx+7,hy-9.6],[hx+11,hy-3],[hx+10.6,hy+4],[hx+7,hy+8.6],[hx+3,hy+5],[hx+2,hy-1],[hx-3,hy-2.6]],H);if(HS==='bob')s.poly([[hx+1,hy-2],[hx+11,hy-3],[hx+11.4+(run?1.6:0),hy+8],[hx+7,hy+10.4],[hx+1.6,hy+9]],H)}
  else{Z(3,6.6);s.poly([[hx-10.4,hy+3],[hx-10.6,hy-4],[hx-6.4,hy-9.8],[hx,hy-11.2],[hx+6.4,hy-9.8],[hx+10.6,hy-4],[hx+10.4,hy+3],[hx+8,hy-1.6],[hx+4,hy-3.8],[hx,hy-2.6],[hx-4,hy-3.8],[hx-8,hy-1.6]],H);if(HS==='bob')s.tube([[hx-9.6,hy-1,2.4],[hx-10,hy+5,2.8],[hx-8,hy+9.4,1.8]],H),s.tube([[hx+9.6,hy-1,2.4],[hx+10,hy+5,2.8],[hx+8,hy+9.4,1.8]],H);if(HS==='long')for(const q of[-1,1])s.tube([[hx+q*9.6,hy,2],[hx+q*10,hy+8,2.2],[hx+q*9+sw2*.4,hy+15,1.4]],H)}
  Z(0);band();Z(1.6,7.4);const w2=mv?-Math.sin(ph*2)*.8:br*.4,R_=run&&side?2:0;
  if(HS==='pointes'){const u=w2,r=R_;/* une seule silhouette, bien découpée */
    if(side){s.poly([[hx-9.4,hy-1],[hx-9,hy-6],[hx-12+r,hy-12+u],[hx-5.4,hy-10.4],[hx-5+r,hy-17+u],[hx+.4,hy-12],[hx+4+r*1.6,hy-18+u],[hx+5,hy-11],[hx+13+r*1.4,hy-14+u],[hx+9.4,hy-7],[hx+17+r,hy-7+u],[hx+11,hy-2.4],[hx+16+r,hy+1+u],[hx+10.4,hy+3],[hx+12+r,hy+8+u],[hx+7,hy+8],[hx+4,hy+4],[hx+2.6,hy-2],[hx-.6,hy-4],[hx-2,hy+.6],[hx-4.4,hy-3.6],[hx-6.6,hy+1]],H);s.poly([[hx-7,hy-7],[hx-4,hy-13+u],[hx,hy-9],[hx+4,hy-14+u],[hx+5,hy-8],[hx,hy-6.4]],H,{on:1,t:1})}
    else if(back)s.poly([[hx-10.6,hy+4],[hx-11,hy-3],[hx-15,hy-9+u],[hx-9,hy-8.6],[hx-8,hy-15+u],[hx-3.4,hy-11.4],[hx,hy-18.6+u],[hx+3.6,hy-11.4],[hx+9,hy-15+u],[hx+9,hy-8.4],[hx+15,hy-8+u],[hx+11,hy-3],[hx+10.6,hy+4],[hx+8,hy+7],[hx+6,hy+11.6],[hx+2.6,hy+8.4],[hx,hy+12.6],[hx-3,hy+8.4],[hx-6.4,hy+11.4],[hx-8,hy+7]],H);
    else{s.poly([[hx-10.4,hy+2],[hx-10.8,hy-4],[hx-15,hy-9+u],[hx-9.4,hy-9],[hx-8.6,hy-15.4+u],[hx-3.6,hy-12],[hx-.4,hy-19+u],[hx+3.4,hy-12],[hx+9.4,hy-16+u],[hx+9.4,hy-9],[hx+15.4,hy-8.4+u],[hx+10.8,hy-4],[hx+10.4,hy+2],[hx+8.4,hy-2.4],[hx+6.4,hy+1.4],[hx+3.4,hy-3.4],[hx+.6,hy+.6],[hx-2.4,hy-3.6],[hx-6,hy+1.6],[hx-8,hy-2.4]],H);s.poly([[hx-7,hy-7],[hx-6,hy-12+u],[hx-2,hy-9],[hx,hy-15+u],[hx+3,hy-9],[hx+1,hy-6.4],[hx-3,hy-5.4]],H,{on:1,t:1})}}
  Z(4.6,5.6);if(HS==='meches'){if(side)s.poly([[hx-1,hy-13],[hx-9,hy-10+w2],[hx-12,hy-3+w2],[hx-6,hy-2],[hx+2,hy-7]],H),s.poly([[hx+4,hy-9],[hx+13+R_,hy-10+w2],[hx+10,hy-3]],H);else if(!back)s.poly([[hx-3,hy-13+w2],[hx+8,hy-10],[hx+10,hy-4],[hx+2,hy-4],[hx-3,hy+3],[hx-9,hy+5],[hx-11,hy-2],[hx-9,hy-9]],H);else s.poly([[hx-6,hy-10],[hx+3,hy-14+w2],[hx+7,hy-8],[hx,hy-6]],H)}
  if(HS==='bob'){if(!back)s.poly(side?[[hx-9,hy-1.4],[hx-8.6,hy-8],[hx-1,hy-10],[hx+1,hy-2]]:[[hx-9,hy-1],[hx-8,hy-9],[hx+8,hy-9],[hx+9,hy-1],[hx+4,hy-2],[hx,hy-1.2],[hx-4,hy-2]],H);s.el(hx+(side?2:5),hy-10.6,2.6,2.4,P.scarf||'#ffd34d')}
  if(HS==='long'){if(!back)s.poly(side?[[hx-9,hy],[hx-8,hy-9],[hx,hy-11],[hx-3,hy-3]]:[[hx-10,hy+3],[hx-9,hy-8],[hx,hy-11],[hx+9,hy-8],[hx+10,hy+3],[hx+6,hy-3],[hx,hy-7],[hx-6,hy-3]],H)}
  Z(0);if(HS==='couettes'){for(const q of side?[1]:[-1,1])s.el(hx+(side?7:q*9.4),hy-2.4,1.9,1.9,P.top);if(!back)Z(6.4,3);if(!back)for(const[x,q]of side?[[-5,-8],[-1,-3]]:[[-5,-6],[0,0],[5,6]])s.poly([[hx+x-3,hy-7],[hx+x+3,hy-7],[hx+q,hy-.4]],H)}
  Z(1);if(HS==='fou'){for(const[x,y,r]of side?[[-7,-6,3.8],[-3,-11,4.2],[3,-13,4.4],[9,-9,4.4],[12,-3,4],[11,3,3.6]]:[[-10,-5,4],[-6,-10,4.2],[0,-13,4.6],[6,-10,4.2],[10,-5,4],[-11,1,3],[11,1,3]])s.el(hx+x,hy+y+w2*.5,r,r*.95,H);if(!back)Z(7);if(!back)for(const x of side?[-6,-1]:[-5,0,5])s.el(hx+x,hy-5,3,2.8,H);else for(const[x,y]of[[-5,2],[0,4],[5,2],[-3,-4],[4,-4]])s.el(hx+x,hy+y,4,3.8,H)}
  Z(0);if(C){if(side)cup(hx+1.4,hy+1.4,4);else for(const q of[-1,1])cup(hx+q*10.8,hy+1.4,2.9)}
  Z(0,8.4);if(pj&&!back)s.poly(side?[[hx-7,hy-9],[hx+6,hy-9],[hx+15,hy-3+w2],[hx+3,hy-15]]:[[hx-8,hy-8],[hx+8,hy-8],[hx+15,hy-2],[hx+4,hy-16],[hx-4,hy-15]],'#6a90d8'),s.el(hx+15,hy-2,2.2,2.2,'#fff');
  if(REC)return s;return HCACHE[id]=s.bake()}
