/* ===================== TERRAIN =====================
   Chaque pixel choisit sa matière à partir des cases voisines : les bords sont arrondis et
   irréguliers, la berge descend vers l'eau et les parois rocheuses ont une vraie face. */
const MAT={'.':0,',':0,'d':0,'=':1,'~':2,'s':3,'q':4,'r':5,'c':6,'#':7,'b':8,'n':9,'i':10,'e':11,'v':12,'o':13,'z':14};
/* priorité de recouvrement quand plusieurs matières se touchent */
const PRI=[3,4,1,2,5,2,2,6,7,2,3,2,1,4,4];
const CH=256,MG=30;
const PAL_G={village:['#4f9f4a','#62b452','#79c75c','#97da6c'],bois:['#2f7a4e','#3b8c54','#4b9f5a','#67b765'],lac:['#4fa65a','#62ba60','#7dcd6a','#a0e07c'],crete:['#7a9a4a','#8eac52','#a3bd5e','#bdd073'],grotte:['#4a4668','#565278','#645f88','#777199'],port:['#4f9f5a','#62b45e','#79c76a','#97da7c'],neige:['#8ab4d8','#a8cce8','#c4e0f4','#e4f4ff'],desert:['#6a9a4a','#86b254','#a4c862','#cce484'],ciel:['#5ab88a','#74cc98','#92dcaa','#c0f2c8'],echo:['#2a2458','#3a3278','#4c4298','#7a6ae0'],engrenages:['#6a6a50','#82805a','#9a966a','#bcb484']};
function matAt(map,px,py){ // px,py en pixels monde
  const x=px/TS-.5,y=py/TS-.5,xi=Math.floor(x),yi=Math.floor(y),a=map.m(xi,yi),b=map.m(xi+1,yi),c=map.m(xi,yi+1),d=map.m(xi+1,yi+1);
  if(a===b&&b===c&&c===d)return a;
  const fx=x-xi,fy=y-yi,w=[(1-fx)*(1-fy),fx*(1-fy),(1-fx)*fy,fx*fy],m=[a,b,c,d];
  if(m.includes(8)){return map.m(Math.floor(px/TS),Math.floor(py/TS))===8?8:matNo8(m,w)}
  return matNo8(m,w)}
function matNo8(m,w){let best=-1,bp=-9;for(let i=0;i<4;i++){let s=0;for(let j=0;j<4;j++)if(m[j]===m[i])s+=w[j];if(m[i]===8)s=0;const v=s+PRI[m[i]]*.012;if(v>bp){bp=v;best=m[i]}}return best===-1?2:best}
function chunk(map,cxn,cyn){const key=cxn+','+cyn;if(map.chunks[key])return map.chunks[key];const g=chunkGen(map,cxn,cyn);while(!g.next().done);return map.chunks[key]}
function* chunkGen(map,cxn,cyn){const key=cxn+','+cyn;
  const W=CH,Hh=CH+MG*2,ox=cxn*CH,oy=cyn*CH-MG,M=new Uint8Array(W*Hh),pal=(PAL_G[map.pal]||PAL_G.village).map(rgb),sd=seedOf(map.id)&1023;
  /* une case entourée de la même matière n'a pas besoin du calcul de bord */
  const tx0=ox/TS,ty0=Math.floor(oy/TS),tw_=W/TS,U_=[];for(let y=0;y<=Hh/TS+1;y++)for(let x=0;x<tw_;x++){const X=tx0+x,Y=ty0+y,a=map.m(X,Y);let u=a;for(let j=-1;j<2&&u>=0;j++)for(let i=-1;i<2;i++)if(map.m(X+i,Y+j)!==a){u=-1;break}U_.push(u)}
  for(let y=0;y<Hh;y++){if((y&7)===7)yield;const uy=(Math.floor((oy+y)/TS)-ty0)*tw_;for(let x=0;x<W;x++){const u=U_[uy+(x>>5)];if(u>=0){M[y*W+x]=u;continue}const X=ox+x,Y=oy+y,j=(noise2(X/9,Y/9,sd)-.5)*11+(hash(X>>1,Y>>1,3)-.5)*3,k=(noise2(X/9,Y/9,sd+1)-.5)*11;M[y*W+x]=matAt(map,X+j,Y+k)}}yield;
  /* distances verticales : berge (sous la terre), paroi (au-dessus du sol) */
  const up=new Int16Array(W*Hh),dn=new Int16Array(W*Hh),ru=new Int16Array(W*Hh);
  for(let x=0;x<W;x++){let a=99,r=99;for(let y=0;y<Hh;y++){const i=y*W+x,m=M[i];if(m===2||m===12)up[i]=++a;else{a=0;up[i]=0}if(m===7){r=0;ru[i]=0}else ru[i]=++r}let b=99;for(let y=Hh-1;y>=0;y--){const i=y*W+x;if(M[i]===7)dn[i]=++b;else{b=0;dn[i]=0}}}
  const[c,g]=mkCanvas(CH,CH),im=g.createImageData(CH,CH),D=im.data,T=(o,a,f=1)=>{D[o]=a[0]*f;D[o+1]=a[1]*f;D[o+2]=a[2]*f;D[o+3]=255};
  const C=x=>rgb(x),sand=[C('#d9b878'),C('#ecd296'),C('#f7e4b0')],dirt=[C('#b98d58'),C('#d3aa6e'),C('#e4c284'),C('#f0d59c')],wat=[C('#2a6fc0'),C('#3a8ad8'),C('#4fa4ea'),C('#8fd6fb')],bank=[C('#6a4632'),C('#8a6242'),C('#a97d52')];
  const isCave=map.pal==='grotte',sn=map.pal==='neige',en=map.pal==='engrenages',ds=map.pal==='desert',ec=map.pal==='echo',snow=[C('#b8d0e8'),C('#d6e6f4'),C('#eaf3fb'),C('#ffffff')],ice=[C('#7ab8e8'),C('#98d0f4'),C('#b8e4fc'),C('#e8faff')],steel=[C('#4c5468'),C('#687288'),C('#7c869c'),C('#a0aabe')],rockT=ds?[C('#c08a4c'),C('#d8a460'),C('#ecbe78')]:sn?[C('#c8dcf0'),C('#dceaf8'),C('#f2f8ff')]:en?[C('#4a4456'),C('#5a5268'),C('#6c647c')]:isCave?[C('#2b2744'),C('#343052'),C('#3e3a60')]:[C('#6f8f46'),C('#82a350'),C('#97b65c')],rockF=ds?[C('#7a4a34'),C('#a8683f'),C('#c8864e'),C('#e8b070')]:sn?[C('#5a7aa8'),C('#7898c4'),C('#98b6dc'),C('#c4dcf4')]:en?[C('#3a3444'),C('#5a4a48'),C('#7a604c'),C('#a08058')]:isCave?[C('#3a3458'),C('#4c4670'),C('#625b88'),C('#7d76a2')]:[C('#7a5a4a'),C('#96735a'),C('#b08c6a'),C('#cbab84')],cave=[C('#5a5478'),C('#686288'),C('#777098'),C('#8b84aa')],stone=[C('#8f8a96'),C('#b3adb6'),C('#c8c3c9'),C('#dedad9')],rock=[C('#a08468'),C('#b4977a'),C('#c6ab8c'),C('#d8c0a0')],wood=[C('#7a5236'),C('#a87648'),C('#c08c56'),C('#d8a86c')];
  yield;for(let y=0;y<CH;y++){if((y&7)===7)yield;for(let x=0;x<CH;x++){const i=(y+MG)*W+x,X=ox+x,Y=cyn*CH+y,m=M[i],o=(y*CH+x)*4,L=x?M[i-1]:m,Rr=x<W-1?M[i+1]:m,U=M[i-W],Dn=M[i+W];let f=1;
    if(m===0){const n=noise2(X/38,Y/38,5)*.7+noise2(X/11,Y/11,6)*.3+(((X+Y)&1)?.03:-.03);T(o,pal[n>.62?2:n>.36?1:0]);if((U===1||U===3||U===2)&&U!==0)T(o,pal[3]);if(Dn!==0&&Dn!==7)T(o,pal[0],.82);else if((L!==0||Rr!==0)&&L!==7&&Rr!==7)T(o,pal[0],.92)}
    else if(m===1){const n=noise2(X/16,Y/16,8)*.75+hash(X>>1,Y>>1,9)*.25;T(o,dirt[n>.7?3:n>.42?2:1]);if(U===0||L===0)T(o,dirt[0]);else if(M[i-2*W]===0||(x>1&&M[i-2]===0))T(o,dirt[0],1.1)}
    else if(m===3){const n=noise2(X/20,Y/8+Math.sin(X/22)*1.4,8);T(o,sand[n>.62?2:n>.3?1:0]);if(U===0)T(o,sand[0],.88);if(Dn===2)T(o,sand[0],.8)}
    else if(m===2){const d=up[i];if(d<=5)T(o,bank[d<=1?0:d<=3?2:1],isCave?.6:1);else if(d===6)T(o,wat[0],.8);else{const n=noise2(X/44,Y/20,8);T(o,wat[d<9?0:n>.58?2:1],isCave?.62:1);if(d===7||d===8&&hash(X>>2,0,cyn)>.4)T(o,wat[3])}if((L!==2||Rr!==2)&&d>5)T(o,wat[3])}
    else if(m===4){const by=Math.floor(Y/12),bx=Math.floor((X+(by&1)*9)/18),lx=(X+(by&1)*9)-bx*18,ly=Y-by*12,h_=hash(bx,by,2);if(lx===0||ly===0)T(o,stone[0],.86);else{T(o,stone[h_>.72?3:h_>.3?2:1]);if(lx===1||ly===1)f=1.06;if(lx===17||ly===11)f=.9;D[o]*=f;D[o+1]*=f;D[o+2]*=f*(h_>.5?1.02:.98)}if(U!==4||L!==4)T(o,stone[0],.72)}
    else if(m===5){const n=noise2(X/22,Y/16,8)*.8+hash(X>>1,Y>>1,4)*.2;T(o,rock[n>.66?3:n>.44?2:n>.2?1:0]);if(U===0||L===0)T(o,rock[0],.85)}
    else if(m===6){const n=noise2(X/24,Y/15,8)*.8+hash(X>>1,Y>>1,4)*.2;T(o,cave[n>.7?3:n>.46?2:n>.22?1:0])}
    else if(m===9){const n=noise2(X/26,Y/12,8)*.75+noise2(X/7,Y/5,4)*.25;T(o,snow[n>.6?3:n>.38?2:1]);if(U!==9&&U!==0)T(o,snow[0]);if(hash(X,Y,6)>.996)T(o,snow[3],1.1)}
    else if(m===10){const n=noise2((X+Y)/30,(X-Y)/9,8);T(o,ice[n>.66?3:n>.45?2:1]);if(U!==10||L!==10)T(o,ice[0],.86);if(Math.abs(noise2(X/18,Y/18,3)-.5)<.012)T(o,ice[3])}
    else if(m===11){const gx=X%32,gy=Y%32,h_=hash(X>>5,Y>>5,2);if(gx===0||gy===0)T(o,steel[0],.8);else{T(o,steel[h_>.7?2:1]);if(gx===1||gy===1)T(o,steel[3]);else if(gx===31||gy===31)T(o,steel[0]);else if((gx===5||gx===26)&&(gy===5||gy===26))T(o,steel[3]);else if((gx===6||gx===27)&&(gy===6||gy===27))T(o,steel[0]);else if(h_>.8&&((X+Y)>>3)%2&&gy>12&&gy<20)T(o,[222,168,58]);else if(noise2(X/9,Y/9,7)>.78)T(o,[132,92,70])}if(U!==11&&U!==7)T(o,steel[0],.75)}
    else if(m===12){const d=up[i];if(ec){const n=noise2(X/30,Y/30,8);T(o,d<3?[90,240,255]:d<14?[46-d,34-d,96-d*3]:n>.62?[26,18,58]:[17,11,40]);if(hash(X,Y,5)>.9985)T(o,[190,170,255])}else if(d<16){const q=noise2(X/9,d/6,4);T(o,d<3?[255,255,255]:q>.5?[214,232,252]:[178,206,242],1-d*.006)}else{const n=noise2(X/50,Y/22,8)*.7+noise2(X/16,Y/9,9)*.3;T(o,n>.66?[232,244,255]:n>.56?[190,220,250]:n>.38?[130,184,240]:[110,168,232])}}
    else if(m===13){const n=noise2(X/22,Y/16,8)*.75+noise2(X/7,Y/6,4)*.25;T(o,n>.62?[255,255,255]:n>.4?[240,247,255]:[220,234,252]);if(U===12||L===12||Rr===12)T(o,[255,255,255])}
    else if(m===14){const gx=X%32,gy=Y%32,h_=hash(X>>5,Y>>5,3);if(gx===0||gy===0)T(o,h_>.6?[255,74,176]:[90,240,255]);else{const n=((X^Y)&7)===0?6:0;T(o,h_>.75?[58+n,46+n,120+n]:[42+n,33+n,92+n]);if(gx===1||gy===1||gx===31||gy===31)T(o,[70,56,150])}if(U!==14||L!==14||Rr!==14||Dn!==14)T(o,[90,240,255])}
    else if(m===8){const l=map.m(Math.floor((X-1)/TS),Math.floor(Y/TS)),p=Y%8,sx=hash(Y>>3,X>>5,1);T(o,wood[p===0?0:p===1?3:sx>.5?2:1]);if(hash(X>>3,Y>>3,7)>.9&&p===4)T(o,wood[0]);if(M[i-W]!==8)T(o,wood[0],.7);if(L!==8||Rr!==8)T(o,wood[0],.8)}
    else{const d=dn[i];if(d<=26){const bl=Math.floor((X+noise2(X/7,Y/9,3)*9)/11),v=hash(bl,Math.floor((d+hash(bl,1,2)*8)/9),6),lx=(X+noise2(X/7,Y/9,3)*9)%11;T(o,rockF[v>.7?3:v>.38?2:1],d<4?.72:1);if(lx<1.2)T(o,rockF[0]);if(d>=25)T(o,rockF[3],1.12);if(d===1)T(o,rockF[0],.6)}
      else{const n=noise2(X/26,Y/26,5)+(((X+Y)&1)?.03:-.03);T(o,rockT[n>.6?2:n>.36?1:0]);if(d===27)T(o,rockT[2],1.18);if(U!==7&&U!==undefined)T(o,rockT[2],1.2);if(L!==7||Rr!==7)T(o,rockT[0],.75)}}
    if(m!==7&&m!==2&&m!==12){const q=ru[i];if(q<9){const k=q<6?.68:.84;D[o]*=k;D[o+1]*=k*.97;D[o+2]*=k*1.1}}}}
  g.putImageData(im,0,0);yield;
  /* touffes, cailloux, coquillages : semis sur grille perturbée */
  const at=(X,Y)=>{const x=X-ox,y=Y-oy;return x<3||y<3||x>=W-4||y>=Hh-4?-1:M[y*W+x]};
  for(let gy=0;gy<CH/10;gy++)for(let gx=0;gx<CH/10;gx++){const wx=cxn*100+gx,wy=cyn*100+gy,X=ox+gx*10+Math.floor(hash(wx,wy,1)*9),Y=cyn*CH+gy*10+Math.floor(hash(wx,wy,2)*9),r=hash(wx,wy,3),m=at(X,Y),x=X-ox,y=Y-cyn*CH;if(at(X+3,Y+2)!==m||at(X-2,Y)!==m)continue;
    if(m===0){if(r<.34){const p=PAL_G[map.pal]||PAL_G.village;R(g,p[0],x,y,1,3);R(g,p[0],x+2,y+1,1,2);R(g,p[3],x-1,y-1,1,3);R(g,p[3],x+1,y-1,1,2);R(g,p[2],x+3,y,1,2)}else if(r<.4){R(g,mul(PAL_G[map.pal]?PAL_G[map.pal][0]:'#4f9f4a',.9,.9,.95),x,y,4,1);R(g,PAL_G[map.pal][3],x+1,y-1,2,1)}
      else if(r>.985&&!isCave){const c_=['#ffffff','#ffe066','#ffb0c8'][Math.floor(r*9999)%3];R(g,c_,x,y-1,1,3);R(g,c_,x-1,y,3,1);R(g,'#ffb52e',x,y,1,1)}}
    else if(m===1||m===5||m===6){if(r<.16){const s=m===6?'#4a4568':m===5?'#7d644e':'#a87c4a',l=m===6?'#a39cc0':m===5?'#e4d0b0':'#f7e2b2';R(g,s,x,y+1,3,2);R(g,l,x,y,3,1);R(g,m===6?'#7d76a0':'#cfa870',x,y+1,2,1)}else if(r<.3)R(g,m===6?'#4f4a6e':m===5?'#94785c':'#bd9560',x,y,2,1)}
    else if(m===3){if(r<.1){R(g,'#c49c60',x,y,3,1);R(g,'#fff2c8',x+1,y-1,2,1)}else if(r>.985){R(g,'#ff9f8a',x,y,3,2);R(g,'#ffd8cc',x,y,1,1);R(g,'#c86a5a',x+1,y+2,1,1)}}}
  return map.chunks[key]=c}

/* ===================== VÉGÉTATION ET OBJETS ===================== */
const SPR={};
const spr=(k,f)=>SPR[k]||(SPR[k]=f());
function leafy(s,cx,cy,rx,ry,col,seed,n=26){ // couronne faite de paquets de feuilles
  s.soft=1;const r=mulberry(seed),p=[];n=Math.round(n*1.5);for(let i=0;i<n;i++){const a=r()*6.283,d=Math.sqrt(r());p.push([cx+Math.cos(a)*d*rx,cy+Math.sin(a)*d*ry,2.8+r()*2.6])}
  p.sort((a,b)=>b[1]-a[1]);s.el(cx,cy,rx+1,ry+1,mul(col,.72,.66,.78));
  for(const[x,y,q]of p){const u=(x-cx)/rx,v=(y-cy)/ry,l=-(u*.55+v*.75);s.el(x,y,q,q*.82,l>.45?mix(col,'#f4ff9a',.3):l>-.1?col:mul(col,.8,.76,.86))}
  s.el(cx-rx*.32,cy-ry*.45,rx*.34,ry*.26,mix(col,'#f8ffb0',.42))}
/* v : 0-2 feuillu, 3-4 sapin, 5 cerisier, 6 palmier, 7 arbre mort */
function tree(v){return spr('tree'+v,()=>{const s=new Sculpt(60,76);s.cx=30;const W='#8a5c3c';
  if(v<=2||v===5){const col=v===5?'#f79cc0':['#4fa84a','#3f9a52','#6ab548'][v];
    s.cap(30,56,4.6,30,70,5,W);s.cap(27,70,2.6,21,73.5,1.6,W);s.cap(33,70,2.6,39,73.5,1.6,W);s.cap(30,58,2.6,20,48,2,W);s.cap(30,58,2.6,40,47,2,W);
    leafy(s,30,31,[22,20,23][v%5]||21,[21,23,19][v%5]||20,col,v*31+5,34)}
  else if(v<=4){const col=v===3?'#2f8a5c':'#3a7f6e';s.cap(30,60,3.6,30,71,4,W);
    for(const[y,w,t]of[[62,21,20],[49,18,18],[36,14.5,17],[23,10.5,17]]){const p=[[30,y-t]];const n=5;for(let i=0;i<=n*2;i++){const x=30+w-(i/(n*2))*w*2;p.push([x,y+(i%2?-3.4:2)-Math.abs(x-30)*.06*-1])}s.poly(p,col);s.poly([[30,y-t+2],[30-w*.7,y-3],[30-w*.2,y-5]],mix(col,'#d8f0a0',.3),{on:1,t:1})}}
  else if(v===6){s.tube([[34,72,3.6],[32,58,2.9],[27,42,2.6],[27,28,2.4]],'#b98a58');for(let y=34;y<70;y+=5)s.dot(29+(y-34)*.13,y,2.4,.6,'#7a5638');
    for(const[a,b,c,d]of[[8,20,2,36],[16,8,4,12],[34,4,48,8],[46,14,56,26],[42,26,50,42],[14,28,10,44]])s.tube([[27,24,3],[(a+27)/2+(a-27)*.35,b,3.2],[c,d,1]],'#4aa85a');s.el(24,28,2.8,2.8,'#8a5a34');s.el(30,29,2.8,2.8,'#8a5a34')}
  else{const D='#7a6a68';s.cap(30,40,4,30,71,5,D);s.tube([[30,48,3],[18,34,2.4],[12,18,1.2]],D);s.tube([[30,42,3],[42,28,2.2],[44,12,1.2]],D);s.tube([[18,34,2],[8,32,1]],D);s.tube([[40,30,1.8],[52,24,1]],D)}
  return s.bake()})}
function bush(v){return spr('bush'+v,()=>{const s=new Sculpt(36,30);leafy(s,18,18,14,9,['#4fa84a','#3f9a52','#5aa04a'][v%3],v*7+2,14);if(v===1)for(const[x,y]of[[10,14],[17,10],[24,16],[14,21],[22,22]])s.el(x,y,1.8,1.8,'#ff6a7a');if(v===2)for(const[x,y]of[[9,17],[18,11],[26,15],[17,21]]){s.el(x,y,2.4,2,'#fff');s.dot(x,y,.8,.8,'#ffd23a')}return s.bake()})}
function boulder(v,cave){return spr('rock'+v+cave,()=>{const s=new Sculpt(36,32),G=cave?'#6a648c':['#9a94a4','#a58f7c'][v%2];s.poly(v%2?[[4,28],[3,18],[9,8],[20,4],[30,10],[33,22],[30,29]]:[[3,28],[5,15],[14,6],[25,7],[33,17],[32,28]],G);s.poly([[9,14],[15,7],[23,8],[17,17]],mix(G,'#fff',.25),{on:1,t:1});s.poly([[20,29],[24,18],[33,18],[32,29]],mul(G,.85,.8,.9),{on:1,t:-1});if(!cave){s.el(12,7,5,2.4,'#6fae4c',{on:1,t:1})}return s.bake()})}
function crystal(v){return spr('cry'+v,()=>{const s=new Sculpt(32,40),C=['#6fe6f0','#c08cff','#ff8fc0'][v%3];s.poly([[9,36],[5,22],[9,14],[14,22],[14,36]],C);s.poly([[18,36],[19,24],[25,16],[28,26],[26,36]],C);s.poly([[11,37],[10,14],[16,3],[22,14],[21,37]],C);s.poly([[12,34],[12,15],[16,6],[15,34]],mix(C,'#fff',.6),{on:1,t:1});return s.bake()})}
function flowers(v){return spr('fl'+v,()=>{const[c,g]=mkCanvas(32,26),C=['#ff6f8f','#ffd84a','#ffffff','#a98cff','#ff9a5a'],r=mulberry(v*13+1);for(let i=0;i<7;i++){const x=3+Math.floor(r()*25),y=3+Math.floor(i*2.6),q=C[(v+Math.floor(r()*2))%5],d=mul(q,.75,.65,.8);R(g,'#2f7a44',x+1,y+4,1,5);R(g,'#5dba57',x+2,y+6,2,1);R(g,d,x-1,y+1,5,3);R(g,d,x,y,3,5);R(g,q,x-1,y+1,4,2);R(g,q,x,y,2,4);R(g,mix(q,'#fff',.6),x,y,1,1);R(g,q==='#ffd84a'?'#e8862e':'#ffd23a',x+1,y+2,1,1)}return c})}
function mushrooms(){return spr('mush',()=>{const s=new Sculpt(30,24);for(const[x,y,q]of[[9,14,1],[20,16,.8],[15,20,.6]]){s.cap(x,y,2*q+.6,x,y+5*q,2.4*q+.4,'#f6e6cc');s.el(x,y-2,6*q,4.2*q,'#d8556a');s.dot(x-2*q,y-3.4*q,1.2*q,1*q,'#fff')}return s.bake()})}
function snowTree(v){return spr('snt'+v,()=>{const s=new Sculpt(60,76);s.cx=30;s.cap(30,60,3.6,30,71,4,'#7a5a48');for(const[y,w,t]of[[62,21,20],[49,18,18],[36,14.5,17],[23,10.5,17]]){const p=[[30,y-t]],n=5;for(let i=0;i<=n*2;i++){const x=30+w-(i/(n*2))*w*2;p.push([x,y+(i%2?-3.4:2)])}s.poly(p,v?'#4a86a0':'#3f7a8c');s.poly([[30,y-t-1],[30+w*.62,y-t*.32],[30+w*.3,y-t*.42],[30,y-t*.2],[30-w*.3,y-t*.42],[30-w*.66,y-t*.3]],'#f0f8ff',{t:1})}return s.bake()})}
function gear(v){return spr('gear'+v,()=>{const s=new Sculpt(46,48),c=v?'#c88a4a':'#8c96ac',p=[],n=9;for(let i=0;i<n*4;i++){const a=i/(n*4)*6.283,r=(i%4<2)?20:15.5;p.push([23+Math.cos(a)*r,24+Math.sin(a)*r])}s.poly(p,c);s.el(23,24,11,11,mul(c,.8,.76,.84));s.el(23,24,5,5,'#4a4458');for(let i=0;i<5;i++){const a=i*1.257;s.dot(23+Math.cos(a)*8,24+Math.sin(a)*8,1.4,1.4,'#e8ecf4')}s.poly([[8,46],[14,38],[32,38],[38,46]],'#5a5468');return s.bake()})}
function cactus(v){return spr('cact'+v,()=>{const s=new Sculpt(44,56),G=v?'#5aa85a':'#4a9a62';s.cap(22,18,7,22,50,8,G);s.tube([[22,36,4.4],[9,34,4.4],[7,22,4]],G);if(!v)s.tube([[22,30,4],[35,28,4],[37,15,3.6]],G);for(let y=16;y<50;y+=6)for(const x of[18,22,26])s.dot(x,y+(x%4?2:0),.6,1.6,'#eaffc0');s.el(22,10,4,3,'#ff7aa8');if(v)s.el(7,17,3,2.4,'#ffd04a');return s.bake()})}
function column(){return spr('colon',()=>{const s=new Sculpt(34,62),M='#eef2ff';s.poly([[5,54],[29,54],[31,60],[3,60]],M);s.cap(17,14,7,17,52,7.6,M);for(const x of[12,17,22])for(let y=14;y<52;y++)s.dot(x,y,.5,.6,'#b8c4e8');s.poly([[5,6],[29,6],[26,13],[8,13]],M);s.poly([[3,2],[31,2],[31,7],[3,7]],'#ffe09a');s.tube([[10,50,1.2],[24,38,1.2],[11,26,1.2],[23,16,1.2]],'#7ad09a');return s.bake()})}
function speaker(v){return spr('enc'+v,()=>{const s=new Sculpt(36,56),K='#2c2460',C=v?'#ff4ab0':'#5af0ff';s.poly([[4,4],[32,4],[32,54],[4,54]],K);for(const[y,r]of[[38,10],[16,6.4]]){s.el(18,y,r,r,'#14103a');s.arc(18,y,r-1.4,r-1.4,0,6.28,C,.6);s.el(18,y,r*.5,r*.5,'#4a3f8a');s.dot(18,y,1.4,1.4,C)}return s.bake()})}
function stump(){return spr('stump',()=>{const s=new Sculpt(34,28);s.cap(17,16,10,17,22,11,'#8a5c3c');s.el(17,12,10.5,5.6,'#e2b884');s.arc(17,12,6.5,3.2,0,6.28,'#b98a58');s.arc(17,12,3,1.5,0,6.28,'#b98a58');return s.bake()})}
/* haute herbe : une rangée de brins (f : balancement) */
function tallRow(v,f,pal){return spr('tall'+v+f+pal,()=>{const[c,g]=mkCanvas(36,24),r=mulberry(v*17+3),P=pal==='desert'?['#8a6a34','#b08a40','#d4ac54','#f8dc88']:pal==='ciel'?['#4aa88a','#6ac49a','#94dcb0','#e0ffe0']:pal==='neige'?['#6a94c0','#8ab4d8','#b8d8f0','#f4fbff']:pal==='engrenages'?['#6a4a38','#9a6a40','#c8904a','#ffd88a']:pal==='crete'?['#5f7a34','#7d9a40','#a2b850','#d2dc7c']:pal==='bois'?['#1f5a44','#2f7a50','#469a58','#86cc6a']:pal==='lac'?['#2a7a52','#3f9c58','#62bc5e','#b0ea80']:['#2c7440','#3f9448','#5cb650','#a8e472'],b=[];
  for(let i=0;i<17;i++)b.push([2+i*2+Math.floor(r()*2),11+Math.floor(r()*9),(r()-.5)*7]);b.sort((a,q)=>q[1]-a[1]);
  for(const[x,hh,ln]of b)for(let k=0;k<hh;k++){const t=k/hh,X=Math.round(x+ln*t*t+[-1,0,1,0][f]*t*t*2.2),w=t<.55?3:t<.85?2:1;R(g,P[0],X-1,23-k,w+2,1)}
  for(const[x,hh,ln]of b)for(let k=0;k<hh-1;k++){const t=k/hh,X=Math.round(x+ln*t*t+[-1,0,1,0][f]*t*t*2.2),w=t<.55?2:1;R(g,P[t>.72?3:t>.35?2:1],X,23-k,w,1)}return c})}
function lampPost(){return spr('lamp',()=>{const s=new Sculpt(22,54);s.el(11,50,6,2.6,'#4a4560');s.cap(11,14,1.6,11,49,2,'#5a5474');s.poly([[5,14],[17,14],[15,4],[7,4]],'#ffe28a');s.poly([[4,5],[18,5],[14,0],[8,0]],'#4a4560');s.cap(5,14,1.2,17,14,1.2,'#4a4560');s.dot(9,8,1.4,2.6,'#fffbe0');return s.bake()})}
function signPost(){return spr('sign',()=>{const s=new Sculpt(32,34);s.cap(16,18,2,16,31,2.2,'#8a5c3c');s.poly([[3,4],[29,4],[29,20],[3,20]],'#c08c56');s.poly([[5,6],[27,6],[27,18],[5,18]],'#f2dcae',{on:1,flat:4,lit:1});for(let i=0;i<3;i++)for(let x=0;x<16-i*4;x++)s.dot(8+x,8.5+i*3.4,.5,.5,'#8a6240');return s.bake()})}
function fence(l,r){return spr('fence'+l+r,()=>{const s=new Sculpt(32,28),W='#c99a64';if(l||!r)0;for(const y of[12,19])s.cap(l?-2:6,y,1.9,r?34:26,y,1.9,W);s.poly([[13,25],[13,7],[16,3.5],[19,7],[19,25]],W);return s.bake()})}
function fountain(f){return spr('fount'+f,()=>{const s=new Sculpt(100,88),G='#c9c4cf';s.cx=50;s.el(50,64,46,20,mul(G,.86,.82,.88));s.el(50,60,45,19,G);s.el(50,59,39,15,'#3a8ad8',{flat:2});s.el(50,57,38,13.5,'#58b0ee',{on:1,flat:3,lit:1});
  for(let i=0;i<9;i++){const a=i*.7+f*.35;s.dot(50+Math.cos(a)*(22+i%3*6),58+Math.sin(a)*(7+i%3*2),4,.6,'#c8f0ff')}
  s.cap(50,30,5,50,56,7,G);s.el(50,33,17,6,G);s.el(50,31.4,14.5,4,'#58b0ee',{flat:3});s.poly([[43,29],[43,20],[46,13],[50,10],[54,13],[57,20],[57,29]],'#ffd34d');s.el(50,30,9,2.4,'#e0a02e');s.el(50,9,2.6,2.6,'#ffd34d');s.dot(46,20,1.4,4,'#fff6c8');
  for(const q of[-1,1])for(let i=0;i<14;i++){const t=(i+f*.33)/14;s.dot(50+q*(15+t*9),32+t*t*25,1,1.7,i%2?'#e8fbff':'#9fdcfa',{free:1})}return s.bake()})}
function dockPost(){return spr('dock',()=>{const s=new Sculpt(16,30);s.cap(8,8,4,8,26,4.4,'#8a5c3c');s.el(8,6,4.4,2.4,'#d8a86c');s.cap(4,13,1.2,12,13,1.2,'#f2e6c8');return s.bake()})}
function orb(k){return spr('orb'+k,()=>{if(k==='page'){const s=new Sculpt(20,20);s.poly([[4,3],[15,2],[17,17],[6,18]],'#fff4d4',{flat:4});for(const y of[6,9,12])for(let x=0;x<8;x++)s.dot(6.5+x,y,.5,.5,'#8a6a9a');s.dot(9,14.6,1.6,1.2,'#3a2a5a');s.dot(10.2,12,.5,3,'#3a2a5a');return s.bake()}return grelot(20)})}
/* le grelot, outil d'amitié du monde de Brouhaha */
function grelot(sz=20,ty='grelot'){return spr('gr'+sz+ty,()=>{const s=new Sculpt(20,20,sz/20),C={grelot:'#ffc93d',grelotor:'#ff8f5a',grelotlune:'#b9a4ff'}[ty]||'#ffc93d';s.arc(10,3.2,2,2,0,6.28,mul(C,.6,.45,.5),.6,{free:1});s.el(10,11,7.4,7.2,C);s.poly([[2,10],[18,10],[18,12.4],[2,12.4]],mix(C,'#ffffff',.45),{on:1});s.dot(10,16,1.1,1.1,'#3a2030');s.dot(10,14.4,.6,1.6,'#3a2030');s.dot(7,7.6,1.4,1.1,'#fffbe6');return s.bake()})}

/* ===================== MAISONS (façade + toit en un seul dessin) ===================== */
function house(o){return spr('house'+o.id,()=>{const w=o.w*TS,ov=8,W=w+ov*2,rh=o.rh||58,fh=62,H=rh+fh+16,[c,g]=mkCanvas(W,H),y0=14,fy=y0+rh-8,r=mulberry(seedOf(o.id));
  const wall=ramp(o.wall||'#f4e6c8'),wd=ramp('#8a5c3c'),st=ramp('#a39dac'),rf=ramp(o.roof),x0=ov+4,x1=W-ov-4,fw=x1-x0;
  /* façade */
  R(g,wall[0],x0-1,fy,fw+2,fh+9);R(g,wall[3],x0,fy,fw,fh+8);
  for(let i=0;i<fw*fh/26;i++)R(g,wall[r()>.5?4:2],x0+r()*fw|0,fy+r()*fh|0,2+r()*4|0,1);
  if(o.style==='bois')for(let y=fy;y<fy+fh;y+=7){R(g,wall[1],x0,y,fw,1);R(g,wall[4],x0,y+1,fw,1)}
  if(o.style==='pierre')for(let y=fy,k=0;y<fy+fh;y+=8,k++)for(let x=x0-(k%2)*8;x<x1;x+=16){const a=Math.max(x0,x),b=Math.min(x1,x+15);if(b>a){R(g,wall[2+(r()*3|0)],a,y,b-a,7);R(g,wall[1],a,y+7,b-a+1,1);R(g,wall[1],b,y,1,8)}}
  if(!o.style){for(const x of[x0,x1-5,x0+fw*.33|0,x0+fw*.66|0]){R(g,wd[0],x-1,fy,7,fh);R(g,wd[3],x,fy,5,fh);R(g,wd[4],x,fy,1,fh);R(g,wd[2],x+4,fy,1,fh)}R(g,wd[0],x0,fy+31,fw,5);R(g,wd[3],x0,fy+32,fw,3);R(g,wd[4],x0,fy+32,fw,1)}
  R(g,st[0],x0-1,fy+fh-7,fw+2,16);for(let y=fy+fh-6,k=0;k<2;y+=7,k++)for(let x=x0-(k?6:0);x<x1;x+=13){const a=Math.max(x0,x),b=Math.min(x1,x+12);if(b>a){R(g,st[2+(r()*3|0)],a,y,b-a,6);R(g,st[5],a,y,b-a,1)}}
  const sh=g.createLinearGradient(0,fy,0,fy+20);sh.addColorStop(0,'rgba(40,20,70,.55)');sh.addColorStop(1,'rgba(40,20,70,0)');g.fillStyle=sh;g.fillRect(x0,fy,fw,20);
  /* fenêtres : positions en cases ; allumées la nuit (voir lumières) */
  const dx=ov+o.door*TS;
  for(const k of o.win){const x=ov+k*TS+4,y=fy+13;R(g,wd[0],x-1,y-1,26,27);R(g,'#fff4dc',x,y,24,25);R(g,'#5a86c8',x+2,y+2,20,21);R(g,'#8fc4f0',x+2,y+2,20,12);R(g,'#c8eaff',x+3,y+3,7,4);R(g,'#c8eaff',x+14,y+9,5,2);R(g,'#fff4dc',x+11,y+2,2,21);R(g,'#fff4dc',x+2,y+11,20,2);R(g,rf[3],x+2,y+2,4,9);R(g,rf[3],x+18,y+2,4,9);R(g,rf[1],x+5,y+2,1,9);
    R(g,wd[0],x-3,y+24,30,8);R(g,wd[3],x-2,y+25,28,6);R(g,wd[4],x-2,y+25,28,1);for(let i=0;i<7;i++){const a=x-1+i*4,b=y+20+(i%2)*2;R(g,'#3f9448',a,b+2,4,3);R(g,['#ff6f8f','#ffd84a','#ffffff'][(i+k)%3],a,b,3,3);R(g,'#fff6c0',a+1,b+1,1,1)}}
  /* porte et auvent */
  {const x=dx+3,y=fy+fh+8-42;R(g,wd[0],x-2,y-2,30,44);R(g,wd[4],x-1,y-1,28,43);R(g,wd[0],x+1,y+1,24,41);const d=ramp(o.dcol||'#b9673c');R(g,d[3],x+2,y+2,22,40);for(let i=0;i<4;i++){R(g,d[1],x+7+i*5,y+2,1,40);R(g,d[4],x+3+i*5,y+2,1,40)}R(g,d[0],x+7,y+7,12,11);R(g,'#ffe9a0',x+8,y+8,10,9);R(g,d[0],x+12,y+8,2,9);R(g,'#ffd34d',x+19,y+23,3,3);R(g,'#fff6c8',x+19,y+23,1,1);
    for(let i=0;i<10;i++){const a=x-6+i*4;R(g,'#2a1c44',a,y-13,4,13);R(g,i%2?'#fff6e4':rf[3],a,y-12,4,10);R(g,i%2?'#e6d6c4':rf[2],a,y-4,4,2);R(g,i%2?'#e6d6c4':rf[2],a+1,y-2,2,1)}R(g,rf[4],x-6,y-12,40,1);
    R(g,st[0],x-4,y+39,34,5);R(g,st[4],x-3,y+40,32,3);R(g,st[5],x-3,y+40,32,1)}
  /* toit : tuiles en écailles, faîte, débord */
  const rows=Math.ceil(rh/7);
  for(let k=0;k<rows;k++){const y=y0+k*7,ins=Math.round((1-k/(rows-1))*(o.flat?4:13)),a=1+ins,b=W-1-ins;R(g,rf[0],a-1,y,b-a+2,8);
    for(let x=a-((k%2)?5:0);x<b;x+=10){const p=Math.max(a,x),q=Math.min(b,x+9);if(q<=p)continue;const v=hash(x,k,seedOf(o.id)),t=v>.82?4:v<.16?2:3;R(g,rf[t],p,y,q-p,6);R(g,rf[Math.min(5,t+1)],p,y,q-p,1);R(g,rf[Math.min(5,t+1)],p,y,1,4);R(g,rf[1],p,y+6,q-p,1);R(g,rf[t-1],q-1,y+1,1,5)}}
  const lg=g.createLinearGradient(0,0,W,0);lg.addColorStop(0,'rgba(255,246,190,.16)');lg.addColorStop(.5,'rgba(255,246,190,0)');lg.addColorStop(1,'rgba(40,20,80,.24)');g.globalCompositeOperation='source-atop';g.fillStyle=lg;g.fillRect(0,y0,W,rh);g.globalCompositeOperation='source-over';
  R(g,rf[0],12,y0-5,W-24,8);R(g,rf[4],13,y0-4,W-26,5);R(g,rf[5],13,y0-4,W-26,1);for(let x=22;x<W-20;x+=11)R(g,rf[2],x,y0-4,1,5);
  R(g,wd[0],0,y0+rows*7,W,6);R(g,wd[3],1,y0+rows*7,W-2,4);R(g,wd[5],1,y0+rows*7,W-2,1);
  /* cheminée */
  if(o.chim){const x=ov+o.chim*TS;R(g,'#3a2434',x-1,1,17,26);R(g,'#b4604c',x,4,15,22);for(let y=5;y<26;y+=5)for(let q=(y%2)*3;q<15;q+=7){R(g,'#d8826a',x+q,y,Math.min(6,15-q),4);R(g,'#eaa288',x+q,y,Math.min(6,15-q),1)}R(g,'#3a2434',x-3,0,21,6);R(g,'#c9c4cf',x-2,1,19,4);R(g,'#f0ecf2',x-2,1,19,1)}
  /* lucarne-enseigne */
  if(o.sign){const s=new Sculpt(34,34);s.poly([[17,1],[33,14],[33,32],[1,32],[1,14]],o.wall||'#f4e6c8');s.el(17,19,11,11,'#fff8e4');s.el(17,19,9.4,9.4,o.scol||'#ffd34d');const q='#ffffff',e='#3a2450';
    if(o.sign==='coeur'){s.poly([[17,27],[9.4,18.5],[10,14],[14,12.6],[17,15.4],[20,12.6],[24,14],[24.6,18.5]],q)}
    if(o.sign==='livre'){s.poly([[10,14],[16.6,15.6],[16.6,26],[10,24]],q);s.poly([[24,14],[17.4,15.6],[17.4,26],[24,24]],q)}
    if(o.sign==='fiole'){s.poly([[15,12],[19,12],[19,17],[24,26],[10,26],[15,17]],q);s.poly([[13.4,21],[20.6,21],[23,25.4],[11,25.4]],'#6fe0a0',{on:1})}
    if(o.sign==='sac'){s.el(17,21,6.6,6,q);s.poly([[13,12.4],[21,12.4],[19,16.4],[15,16.4]],q);s.dot(17,21,1.6,2.6,'#e0a02e')}
    if(o.sign==='note'){s.el(14,24,3,2.5,q);s.poly([[15.6,24],[15.6,12],[22,14],[22,17],[17.4,16],[17.4,24]],q)}
    g.drawImage(s.bake(),(W-34)/2|0,y0+8)}
  return c})}

/* ===================== INTÉRIEURS ===================== */
/* boîte en volume : dessus clair, face, contour */
function box(g,x,y,w,hh,top,col){const c=ramp(col);R(g,c[0],x,y,w,hh);R(g,c[4],x+1,y+1,w-2,top);R(g,c[5],x+1,y+1,w-2,1);R(g,c[3],x+1,y+1+top,w-2,hh-top-2);R(g,c[2],x+w-3,y+1+top,2,hh-top-2);R(g,c[1],x+1,y+1+top,w-2,1);return c}
const BOOKS=['#d9534a','#4a7fd4','#4fae6a','#f0b43c','#9a66cc','#ee8a4a','#3fb0b8','#d25a8c','#8a9a44','#5f68d8'];
const FURN={
 k(sd){const[c,g]=mkCanvas(32,58),w=ramp('#9a6440'),r=mulberry(sd*77+5);R(g,w[0],0,0,32,58);R(g,w[4],1,1,30,6);R(g,w[5],1,1,30,1);R(g,w[1],1,7,30,1);R(g,'#3a2234',3,8,26,46);
  for(const by of[22,37,52]){R(g,w[3],2,by,28,3);R(g,w[4],2,by,28,1);R(g,w[0],2,by+3,28,1);let x=3;while(x<28){const q=r();if(q<.12){x+=2;continue}if(q<.2&&x<21){const s=['#6fd0c8','#ffcf5a','#f08a9a'][r()*3|0];R(g,mul(s,.6,.5,.6),x+1,by-6,6,6);R(g,s,x+1,by-6,5,5);R(g,'#fff',x+2,by-5,1,2);x+=8;continue}
    const bw=2+(r()*3|0),bh=8+(r()*5|0),k=ramp(BOOKS[r()*10|0]);if(x+bw>29)break;R(g,k[3],x,by-bh,bw,bh);R(g,k[5],x,by-bh,1,bh);R(g,k[1],x+bw-1,by-bh,1,bh);if(r()<.6)R(g,r()<.5?'#ffe28a':'#fff6e0',x,by-bh+2+(r()*2|0),bw,1);if(r()<.3)R(g,k[0],x,by-3,bw,1);x+=bw}}
  R(g,w[3],0,1,3,56);R(g,w[4],1,1,1,56);R(g,w[2],29,1,2,56);R(g,w[0],31,0,1,58);return c},
 d(){const[c,g]=mkCanvas(34,66),w=ramp('#a8703f');box(g,0,0,34,16,5,'#a8703f');R(g,w[0],1,14,32,50);R(g,'#fff8ec',3,14,28,48);R(g,'#ffffff',6,17,22,11);R(g,'#d8d0e4',6,27,22,2);R(g,'#c4bcd4',6,29,22,1);
  R(g,'#3f78c8',3,33,28,27);for(let y=33;y<60;y+=6)for(let x=3;x<31;x+=7)R(g,((x+y)&1)?'#5a96e4':'#4a86d8',x,y,Math.min(6,31-x),5);R(g,'#ffe08a',3,33,28,4);R(g,'#fff0bc',3,33,28,1);R(g,'#28508c',29,37,2,23);box(g,0,57,34,9,3,'#a8703f');return c},
 t(){const[c,g]=mkCanvas(64,46),w=ramp('#b87a48');for(const x of[5,53]){R(g,w[0],x,26,7,19);R(g,w[2],x+1,26,5,18)}R(g,w[0],0,6,64,28);R(g,w[4],1,7,62,20);R(g,w[5],1,7,62,1);R(g,w[2],1,28,62,5);for(let y=11;y<27;y+=5)R(g,w[3],1,y,62,1);
  R(g,'#fff6e6',17,7,30,20);R(g,'#ff9f8a',17,7,30,1);R(g,'#ff9f8a',17,25,30,2);R(g,'#ff9f8a',17,7,2,20);R(g,'#ff9f8a',45,7,2,20);const s=new Sculpt(20,24);s.el(10,17,5,5,'#6fc0e8');s.cap(10,12,2.4,10,14,2.6,'#6fc0e8');for(const[x,y,q]of[[6,7,'#ff6f8f'],[13,6,'#ffd84a'],[10,3,'#fff']]){s.el(x,y,3,2.8,q);s.dot(x,y,.9,.9,'#ffb52e')}g.drawImage(s.bake(),22,-1);
  for(const x of[7,52]){disc(g,'#c8c0d4',x+2,17,5);disc(g,'#fff',x+2,16,5);disc(g,'#f0e8f4',x+2,16,3)}return c},
 h(){const s=new Sculpt(24,26);s.cap(6,14,1.6,5,23,1.6,'#a8703f',{});s.cap(18,14,1.6,19,23,1.6,'#a8703f');s.el(12,11,9.4,6,'#a8703f');s.el(12,9.4,8,4.6,'#ff8f7a');return s.bake()},
 c(sd,l,r){const[c,g]=mkCanvas(32,46),w=ramp('#a8703f');R(g,w[0],0,8,32,38);R(g,w[3],l?0:1,20,l&&r?32:l||r?31:30,24);R(g,w[1],0,20,32,2);for(const x of[2,18]){R(g,w[1],x,25,12,16);R(g,w[4],x+1,26,11,15);R(g,w[3],x+1,27,10,14)}R(g,w[1],0,43,32,2);R(g,'#f4d6a0',l?0:1,9,l&&r?32:l||r?31:30,11);R(g,'#fff0cc',l?0:1,9,32-(r?0:1)-(l?0:1),2);R(g,'#c89a60',0,18,32,2);if(!l)R(g,w[0],0,8,1,38);if(!r)R(g,w[0],31,8,1,38);return c},
 p(){const s=new Sculpt(34,50);s.cx=17;s.poly([[8,34],[26,34],[23.5,48],[10.5,48]],'#d9744e');s.cap(8,34,2,26,34,2,'#ea8a62');for(const[a,b,c,d]of[[7,24,1,30],[4,14,2,10],[13,8,9,1],[21,8,25,1],[30,14,32,10],[27,24,33,30],[17,10,17,3]])s.tube([[17,33,1.5],[(a+17)/2,(b+26)/2,3],[a,b,3.6],[c,d,1]],'#4fae5a');return s.bake()},
 f(sd,l,r,fr=0){const[c,g]=mkCanvas(64,70);const st=ramp('#a39dac');R(g,st[0],4,0,56,70);for(let y=1,k=0;y<68;y+=8,k++)for(let x=5-(k%2)*7;x<59;x+=14){const a=Math.max(5,x),b=Math.min(59,x+13);if(b>a){R(g,st[2+(hash(x,k)*3|0)],a,y,b-a,7);R(g,st[5],a,y,b-a,1)}}box(g,0,24,64,10,4,'#a8703f');R(g,st[0],14,40,36,30);R(g,'#2a1430',16,42,32,28);
  const F=[['#c8322e',14],['#f57a2e',10],['#ffd23a',6],['#fff6c0',3]];for(const[col,q]of F)for(let x=-q;x<=q;x++){const hh=(q*1.5)*(1-Math.abs(x)/(q+1))*(0.75+.5*hash(x+20,fr,q));R(g,col,32+x,66-hh,1,hh)}R(g,'#6a3a2a',20,65,24,3);R(g,'#8a5236',22,63,20,2);
  const k=new Sculpt(16,14);k.el(8,8,6,5,'#ffd34d');k.dot(8,8,.8,.8,'#3a2030');g.drawImage(k.bake(),8,11);R(g,'#4a7fd4',42,14,7,10);R(g,'#fff',43,15,5,8);R(g,'#ff9f8a',44,17,3,3);return c},
 s(){const[c,g]=mkCanvas(64,52);box(g,0,6,32,46,14,'#8fb8b0');box(g,31,6,33,46,14,'#f0e0c4');for(const x of[5,18]){disc(g,'#3a3448',x+4,14,4);disc(g,'#ff8a4a',x+4,14,2)}R(g,'#2a2440',5,28,22,16);R(g,'#ff9a4a',7,31,18,11);R(g,'#ffd86a',9,36,14,5);R(g,'#d8d0dc',5,25,22,2);R(g,'#8fc4e8',38,10,18,7);R(g,'#5a90c0',38,10,18,1);R(g,'#a8a0b4',46,2,3,9);R(g,'#d8d0dc',46,2,2,9);for(const x of[35,49]){R(g,'#c8a878',x,26,12,20);R(g,'#fff4dc',x+1,27,10,1);R(g,'#a8703f',x+9,34,2,4)}const s=new Sculpt(18,16);s.el(9,10,7,5,'#e8604a');s.cap(3,7,1,15,7,1,'#ffd8c0');g.drawImage(s.bake(),4,-2);return c},
 m(sd,l,r,fr=0){const s=new Sculpt(64,72);s.cx=32;s.poly([[4,70],[4,34],[10,28],[54,28],[60,34],[60,70]],'#f4eee6');s.poly([[8,66],[8,50],[56,50],[56,66]],'#ff9f8a');s.el(32,30,20,8,'#ffd34d');s.el(32,29,16,5.5,'#fff0b0',{flat:4});s.tube([[14,30,2.6],[13,12,2.4],[32,3,2.4],[51,12,2.4],[50,30,2.6]],'#58c0b8');s.poly([[25,20],[26,10],[32,5],[38,10],[39,20]],'#ffd34d');s.el(32,20.5,8.5,2.2,'#e0a02e');s.dot(32,23.4,1.8,1.8,'#a86a1a',{free:1});
  for(let i=0;i<3;i++)s.dot(16+i*16,58,3.4,3.4,(fr+i)%3?'#fff6d0':'#7fffd0');s.poly([[27,42],[29.5,39.6],[32,42],[34.5,39.6],[37,42],[32,48]],'#ff6a7a');return s.bake()},
 l(){const[c,g]=mkCanvas(64,52);box(g,0,10,64,42,16,'#d8dce8');for(const x of[4,24,44]){R(g,'#a8b0c8',x,32,16,16);R(g,'#f4f6ff',x+1,33,14,1);R(g,'#5a6080',x+6,36,4,2)}const s=new Sculpt(64,30);const fl=(x,q)=>{s.poly([[x-2,6],[x+2,6],[x+2,12],[x+7,22],[x-7,22],[x-2,12]],'#dff4ff');s.poly([[x-4,16],[x+4,16],[x+6.4,21.4],[x-6.4,21.4]],q,{on:1,lit:1});s.dot(x-1.6,19,1,1,'#fff')};fl(11,'#6fe0a0');fl(28,'#ff8fb0');s.poly([[40,8],[57,8],[57,22],[40,22]],'#3a4468');s.poly([[42,10],[55,10],[55,20],[42,20]],'#58e0c8',{on:1,flat:4,lit:1});for(let i=0;i<12;i++)s.dot(42.5+i,15+Math.sin(i*1.3)*3,.6,.6,'#0f4a4a');g.drawImage(s.bake(),0,0);return c},
 b(){const s=new Sculpt(30,40);s.cap(15,12,11,15,30,11.4,'#a8703f');s.poly([[2,15],[28,15],[28,18],[2,18]],'#6a6480',{on:1});s.poly([[2,28],[28,28],[28,31],[2,31]],'#6a6480',{on:1});s.el(15,8,9.6,4.6,'#d8a86c');return s.bake()},
 g(){const s=new Sculpt(30,46);s.cap(15,32,2,15,42,2,'#a8703f');s.el(15,43,8,2.6,'#a8703f');s.arc(15,18,13,13.6,-1.9,1.9,'#e0a83c',1,{free:1});s.el(15,18,11,11,'#4a9ae0');s.poly([[8,12],[14,8],[18,13],[14,19],[9,18]],'#6abf5a',{on:1});s.poly([[17,20],[23,17],[24,23],[18,27]],'#6abf5a',{on:1});return s.bake()},
 o(){/* piano droit */const[c,g]=mkCanvas(64,62);box(g,0,4,64,58,7,'#6a3f5a');R(g,'#4a2844',5,16,54,14);R(g,'#ffe28a',24,18,16,10);for(const y of[20,23,26])R(g,'#8a6a4a',26,y,12,1);box(g,0,32,64,13,8,'#7a4a66');R(g,'#fffaf0',3,33,58,7);for(let x=3;x<61;x+=4){R(g,'#c8bcc8',x,33,1,7)}for(let x=5;x<59;x+=4)if((x-5)/4%7!==2&&(x-5)/4%7!==6)R(g,'#2a1c34',x,33,2,4);return c},
 e(sd,l,r){/* étal de boutique */const[c,g]=mkCanvas(32,58),w=ramp('#a8703f');R(g,w[0],0,0,32,58);R(g,w[4],1,1,30,4);R(g,'#4a2c3c',2,6,28,46);const it=['grelot','grelotor','grelotlune'];for(const[by,k]of[[22,0],[37,1],[52,2]]){R(g,w[3],1,by,30,4);R(g,w[5],1,by,30,1);if(k<2)for(let i=0;i<2;i++)g.drawImage(grelot(14,it[(k+i+sd)%3]),2+i*14,by-14);else for(let i=0;i<3;i++){R(g,'#3a2030',4+i*9,by-10,7,10);R(g,['#7fe0a0','#ff9fb0','#8fc8ff'][i],5+i*9,by-9,5,8);R(g,'#fff',5+i*9,by-9,1,6);R(g,'#c89a60',6+i*9,by-12,3,3)}}return c},
};
const FW={t:2,f:2,s:2,m:2,l:2,o:2}; // meubles larges de deux cases
const furn=(ch,sd,l,r,fr=0)=>spr('fu'+ch+(ch==='k'||ch==='e'?sd:'')+l+r+fr,()=>FURN[ch](sd,l,r,fr));
function roomCanvas(m){if(m.room)return m.room;const W=m.w*TS,H=m.h*TS,[c,g]=mkCanvas(W,H),r=mulberry(seedOf(m.id)),wp=ramp(m.wallc||'#f0dcb8'),wh=TS*2;
  /* sol */
  if(m.floor==='carreau'){for(let y=0;y<H;y+=16)for(let x=0;x<W;x+=16){const a=((x+y)>>4)&1,q=ramp(a?'#f2e6d8':(m.fcol||'#e0b8a4'));R(g,q[2],x,y,16,16);R(g,q[3],x+1,y+1,15,15);R(g,q[4],x+1,y+1,14,1);R(g,q[4],x+1,y+1,1,14);if(r()<.2)R(g,q[2],x+4+r()*6|0,y+4+r()*6|0,3,1)}}
  else{const wd=['#d8a468','#cd975a','#deae74','#c48c52'];for(let row=0;row<H/9;row++){let x=-Math.floor(r()*60);while(x<W){const l=38+r()*50|0,q=ramp(wd[r()*4|0]);R(g,q[1],x,row*9,l,9);R(g,q[3],x+1,row*9+1,l-1,7);R(g,q[4],x+1,row*9+1,l-1,1);R(g,q[2],x+1,row*9+7,l-1,1);for(let i=0;i<3;i++)R(g,q[2],x+3+r()*(l-14)|0,row*9+3+r()*3|0,5+r()*9|0,1);R(g,q[1],x+3,row*9+4,1,1);R(g,q[1],x+l-4,row*9+4,1,1);x+=l}}}
  for(const[x,y,w,hh,col]of m.rugs||[]){const X=x*TS+3,Y=y*TS+3,w2=w*TS-6,h2=hh*TS-6,q=ramp(col);R(g,'rgba(50,20,60,.28)',X+1,Y+3,w2+1,h2);for(let i=0;i<w2;i+=3){R(g,'#fff0d0',X+i,Y-2,2,h2+4)}R(g,q[1],X,Y,w2,h2);R(g,'#ffd98a',X+3,Y+3,w2-6,h2-6);R(g,q[3],X+5,Y+5,w2-10,h2-10);
    for(let j=0;j<h2-14;j+=8)for(let i=0;i<w2-14;i+=8)if(((i+j)>>3)&1){R(g,q[2],X+7+i,Y+7+j,6,6);R(g,q[4],X+9+i,Y+9+j,2,2)}
    const cx0=X+w2/2|0,cy0=Y+h2/2|0,n=Math.min(w2,h2)/2-9|0;for(let k=-n;k<=n;k++){const a=n-Math.abs(k);R(g,'#ffd98a',cx0-a,cy0+k,a*2+1,1);if(a>3)R(g,q[2],cx0-a+3,cy0+k,a*2-5,1);if(a>n*.55)R(g,'#fff0d0',cx0-(a-n*.55|0),cy0+k,(a-n*.55|0)*2+1,1)}}
  /* mur du fond */
  R(g,wp[3],0,0,W,wh);for(let x=0;x<W;x+=16){R(g,wp[4],x,0,8,wh);for(let y=12;y<44;y+=14){const o=(x/16&1)*7;R(g,wp[2],x+3,y+o,3,1);R(g,wp[2],x+4,y+o-1,1,3)}}
  const wd=ramp('#a8703f');R(g,wd[0],0,0,W,6);R(g,wd[3],0,0,W,4);R(g,wd[4],0,3,W,1);R(g,wd[0],0,43,W,21);R(g,wd[3],0,44,W,16);R(g,wd[5],0,44,W,1);R(g,wd[2],0,46,W,1);for(let x=0;x<W;x+=20){R(g,wd[1],x+2,49,15,9);R(g,wd[4],x+3,50,14,8);R(g,wd[3],x+3,51,13,7)}R(g,wd[4],0,60,W,2);
  const sg=g.createLinearGradient(0,wh,0,wh+16);sg.addColorStop(0,'rgba(50,20,70,.42)');sg.addColorStop(1,'rgba(50,20,70,0)');g.fillStyle=sg;g.fillRect(0,wh,W,16);
  m.wins=[];for(const[k,x]of m.deco||[]){const X=x*TS+TS/2|0;
    if(k==='fen'){m.wins.push(X);R(g,wd[0],X-15,7,30,33);R(g,'#fff4dc',X-14,8,28,31);R(g,'#7ec4f4',X-11,11,22,25);R(g,'#b8e4ff',X-11,11,22,10);R(g,'#fff',X-9,14,9,2);R(g,'#fff',X-7,13,5,1);R(g,'#fff',X+2,19,7,2);R(g,'#6fbf5c',X-11,30,22,6);R(g,'#93d873',X-11,30,9,2);R(g,'#fff4dc',X-1,11,2,25);R(g,'#fff4dc',X-11,22,22,2);for(const q of[-1,1]){const a=q<0?X-18:X+9;R(g,'#a83a52',a-1,6,11,31);R(g,'#e8667a',a,7,9,28);R(g,'#ff93a0',a+1,7,2,28);R(g,'#c84a62',a+5,8,1,27)}R(g,'#e0a83c',X-20,5,40,2)}
    if(k==='cadre'){R(g,'#4a2c3c',X-13,11,26,23);R(g,'#e0a83c',X-12,12,24,21);R(g,'#fff6e0',X-9,15,18,15);g.drawImage(creature((x*5)%8,.25),X-9,13)}
    if(k==='horloge'){const s=new Sculpt(26,26);s.el(13,13,11,11,'#a8703f');s.el(13,13,8.6,8.6,'#fff8e4',{flat:4});for(const[a,b]of[[13,6],[13,20],[6,13],[20,13]])s.dot(a,b,.7,.7,'#4a2c3c');s.dot(13,10.4,.7,3,'#4a2c3c');s.dot(15,13,2.4,.7,'#d8463e');g.drawImage(s.bake(),X-13,9)}
    if(k==='carte'){R(g,'#4a2c3c',X-23,10,46,28);R(g,'#f4e0b0',X-22,11,44,26);R(g,'#8fc8e8',X+2,16,15,12);R(g,'#7fc06a',X-18,18,14,14);R(g,'#c09a7a',X-10,13,12,8);for(let i=0;i<9;i++)R(g,'#d8463e',X-14+i*3,25-(i%3),2,1)}
    if(k==='notes'){for(const[a,b]of[[-8,16],[2,20],[10,14]]){R(g,'#7a4a9a',X+a,b,2,10);R(g,'#7a4a9a',X+a-3,b+8,5,4);R(g,'#7a4a9a',X+a,b,5,2)}}}
  /* murs latéraux et bas : épaisseur sombre */
  const dk='#3a2646',dl='#57406a';R(g,dk,0,0,10,H);R(g,dl,8,0,2,H);R(g,dk,W-10,0,10,H);R(g,dl,W-10,0,2,H);R(g,dk,0,H-10,W,10);R(g,dl,0,H-10,W,2);
  for(const k in m.warps){const[x,y]=k.split(',').map(Number),X=x*TS;if(y===1){/* escalier vers l'étage */R(g,'#1a1028',X-8,6,48,58);for(let i=0;i<7;i++){const w=40-i*3;R(g,ramp('#a88ac0')[i<2?4:i<4?3:2],X+16-w/2,58-i*7,w,6);R(g,'#f4e4ff',X+16-w/2,58-i*7,w,1)}continue}R(g,'#5a3a4a',X,y*TS+22,TS,10);const q=g.createLinearGradient(0,y*TS,0,y*TS+32);q.addColorStop(0,'rgba(255,244,190,0)');q.addColorStop(1,'rgba(255,244,190,.75)');R(g,'#c8463e',X+2,y*TS+4,28,18);R(g,'#ffd98a',X+4,y*TS+6,24,14);R(g,'#d8564a',X+6,y*TS+8,20,10);g.fillStyle=q;g.fillRect(X,y*TS,TS,32)}
  return m.room=c}
