/* ===================== COMBAT ===================== */
const mkSide=()=>({push:0,lean:0,spin:0,x:0,y:0,a:1,s:1,sy:1,vis:false,white:0,atk:0,def:0,vol:0});
const B={foe:null,ally:null,fo:mkSide(),al:mkSide(),parts:[],nums:[],waves:[],cap:null,hpd:{foe:0,ally:0},xpf:0,shake:0,dark:0,bolts:[],scene:'village',intro:0,tr:null,left:0};
const FO={x:0,y:0},AL={x:0,y:0};
function layoutBattle(){if(GL3.init()){B.bw=clamp(Math.round(VW*.5),126,158);GL3.layout();return}const tall=VH>230;B.kf=tall?1.3:1;B.ka=tall?1.7:1.3;FO.x=Math.round(VW*(tall?.7:.73));FO.y=Math.round(VH*(tall?.42:.45));AL.x=Math.round(VW*(tall?.27:.25));AL.y=VH-(tall?56:49);B.bw=clamp(Math.round(VW*.5),126,158)}
/* décor peint une fois par lieu et par taille, avec les mêmes arbres et couleurs que la carte */
function battleBg(){const N=Math.round(night()*3)/3,ti=G.scene==='title',key='bg'+B.scene+VW+'x'+VH+N+ti;return spr(key,()=>{const[c,g]=mkCanvas(VW+24,VH),W=VW+24,hz=Math.round(VH*(VH>230?.31:.33)),id=MAPS[B.scene]&&!MAPS[B.scene].indoor?B.scene:'grotte',P=(PAL_G[MAPS[id].pal]).map(rgb),r=mulberry(seedOf(id)),cave=id==='grotte';
  const sky=cave?['#1c1834','#2a2448','#3a3260','#4c4476']:id==='bois'?['#5fb0a0','#86c8a8','#b4dfb0','#e2f3c0']:id==='crete'?['#5a86c8','#8fb0dc','#f2c8a8','#ffe6b8']:['#4a9ae8','#7abcf4','#aadcfa','#e2f6fc'];
  for(let y=0;y<hz+4;y++)for(let b=0;b<1;b++){const t=y/hz*3,k=Math.min(2,t|0),f=t-k;R(g,f>.5&&(y&1)||f>.8?sky[k+1]:sky[k],0,y,W,1)}
  if(!cave)for(let i=0;i<5;i++){const x=r()*W|0,y=8+r()*hz*.45|0,s=new Sculpt(70,26);s.soft=2;for(let k=0;k<7;k++)s.el(12+k*7.5,15-Math.sin(k/6*3.14)*6+r()*3,7+r()*3,5+r()*3,'#ffffff',{flat:k%2?5:4});g.globalAlpha=.85;g.drawImage(s.bake({line:false}),x-30,y)}g.globalAlpha=1;
  const hill=(base,amp,fq,col,lit,sd)=>{for(let x=0;x<W;x++){const h_=base+(noise2(x/fq,1,sd)-.5)*amp*2|0;R(g,lit,x,h_,1,2);R(g,col,x,h_+2,1,hz-h_+6);if(hash(x,h_,sd)>.7)R(g,lit,x,h_+4+hash(x,2,sd)*12|0,1,2)}};
  if(cave){hill(hz*.35,16,14,'#2c2648','#443c6a',3);hill(hz*.7,12,10,'#3a3460','#5a5286',5);for(let x=0;x<W;x+=9+r()*14)for(let k=0,l=8+r()*hz*.5;k<l;k++)R(g,k<2?'#2a2448':'#3c3460',x+k*.12|0,k|0,Math.max(1,7*(1-k/l))|0,1);for(let i=0;i<7;i++){const q=crystal(i);g.drawImage(q,i*W/7+r()*18|0,hz-30+r()*6|0)}}
  else{if(id==='crete'){hill(hz*.42,26,26,'#a08aa8','#d8c0d0',3);hill(hz*.68,18,18,'#8a7088','#c0a0a8',5)}else hill(hz*.62,14,40,id==='bois'?'#5a9a78':'#7ab88a',id==='bois'?'#7ab890':'#a0d8a0',3);
    if(id==='lac'){for(let y=hz-16;y<hz+3;y++){R(g,y%4<2?'#4fa4ea':'#3a8ad8',0,y,W,1);for(let i=0;i<8;i++)R(g,'#c8f0ff',r()*W|0,y,3+r()*8|0,1)}for(let i=0;i<4;i++)g.drawImage(tree(6),[8,46,W-70,W-34][i],hz-68)}
    else if(id==='crete'){for(let i=0;i<5;i++)g.drawImage(i%2?tree(7):boulder(1),i*W/5+r()*20|0,hz-(i%2?68:24))}
    else for(let k=0;k<2;k++)for(let x=-20-k*16;x<W;x+=id==='bois'?26:34)g.drawImage(tree(id==='bois'?(r()*5|0):r()<.2?5:r()<.35?3:r()*3|0),x+r()*8|0,hz-(k?64:76)+r()*4|0)}
  const im=g.getImageData(0,0,W,VH),D=im.data,gr=cave?['#4a4468','#5a5478','#6c668c','#807aa0'].map(rgb):id==='crete'?['#a08468','#b4977a','#c6ab8c','#d8c0a0'].map(rgb):id==='lac'?['#d0ac6c','#e2c486','#f0d8a0','#faeac0'].map(rgb):P;
  for(let y=hz;y<VH;y++){const d=y-hz+7,v=2600/d;for(let x=0;x<W;x++){const u=(x-W/2)*62/d,n=noise2(u/15+50,v/9,5)*.7+noise2(u/4+9,v/2.6,6)*.3+(((x+y)&1)?.025:-.025),q=gr[n>.66?3:n>.46?2:n>.28?1:0],o=(y*W+x)*4,f=d<11?.84:1;D[o]=q[0]*f;D[o+1]=q[1]*f;D[o+2]=q[2]*f;D[o+3]=255}}g.putImageData(im,0,0);
  for(let i=0;i<W*.45;i++){const y=hz+8+Math.pow(r(),1.4)*(VH-hz-10)|0,x=r()*W|0,s=(y-hz)/(VH-hz),h_=2+s*7|0;if(id==='lac'||id==='crete'||cave){R(g,hex(gr[0]),x,y+1,2+s*4|0,1+s*2|0);R(g,hex(gr[3]),x,y,2+s*4|0,1)}else{for(let k=-1;k<=1;k++){R(g,hex(P[k?1:0]),x+k*(1+s*2)|0,y-h_+Math.abs(k)*2,1+(s>.6),h_);R(g,hex(P[3]),x+k*(1+s*3)|0,y-h_+Math.abs(k)*2,1,1+s*2|0)}}}
  for(const[X,Y,w]of ti?[]:[[FO.x+12,FO.y,B.kf*44],[AL.x+12,AL.y,B.ka*42]]){const h_=w*.27;for(let y=-h_;y<=h_+4;y++)for(let x=-w;x<=w;x++){const e=(x/w)**2+(Math.min(y,h_)/h_)**2,a=X+x|0,b=Y+y|0;if(b>=VH||b<0||a<0||a>=W)continue;const e2=(x/w)**2+((y-4)/h_)**2;if((x/w)**2+(y/h_)**2<=1){const n=noise2(x/9+20,y/4+9,4)+(((a+b)&1)?.04:-.04);const q=(x/w)**2+(y/h_)**2;R(g,hex(q>.9?gr[0]:n>.6?gr[3]:n>.35?gr[2]:gr[1]),a,b)}else if(e2<=1)R(g,cave?'#2c2648':'#6a4c38',a,b)}}
  if(N&&!cave){g.globalCompositeOperation='multiply';g.fillStyle=mix('#ffffff','#5a60b4',N);g.fillRect(0,0,W,VH);g.globalCompositeOperation='source-over';for(let i=0;i<50*N;i++)R(g,'#fff',r()*W|0,r()*hz*.6|0)}
  return c})}
const hpCol=r=>r>.5?'#4fd07a':r>.22?'#ffc23a':'#ff5a4a';
const STN={brule:['BRÛ','#e8603a'],para:['PAR','#d8a01e'],dodo:['DODO','#7a7ab8']};
function bar(x,y,w,hh,q,col){R(cx,'#2b2147',x,y,w,hh);R(cx,'#6a5f80',x+1,y+1,w-2,hh-2);const k=Math.round((w-2)*clamp(q,0,1));if(k>0){R(cx,col,x+1,y+1,k,hh-2);R(cx,mix(col,'#ffffff',.5),x+1,y+1,k,1);if(hh>5)R(cx,mix(col,'#2b2147',.3),x+1,y+hh-2,k,1)}}
function infoBox(x,y,w,c,hp,mine){const s=SP[c.id],hh=mine?48:33,sd=mine?B.al:B.fo;frame9(x,y,w,hh);R(cx,TYPES[s.t],x+8,y+8,4,9);R(cx,mix(TYPES[s.t],'#fff',.5),x+8,y+8,1,9);{const lw=w-31-tw('N.'+c.lvl,11);let z=12;while(z>8&&tw(s.name,z,1)>lw)z-=.5;txt(s.name,x+16,y+7+(12-z)*.6,{size:z,b:1})}txt('N.'+c.lvl,x+w-9,y+7,{size:11,align:'right',color:'#7a5a4a'});
  let bx=x+9;if(c.st){const[n,k]=STN[c.st];R(cx,k,x+8,y+20,n.length*6+4,8);txt(n,x+10,y+20,{size:8,b:1,color:'#fff'});bx+=n.length*6+5}
  bar(bx,y+20,x+w-9-bx,7,hp/c.maxhp,hpCol(hp/c.maxhp));
  if(mine){txt(`${Math.ceil(hp)}/${c.maxhp}`,x+w-9,y+28,{size:10,align:'right',color:'#5a4a6a'});txt('XP',x+9,y+29,{size:8,color:'#3b78c8'});bar(x+22,y+30,w-76,5,B.xpf,'#58a8f0');const full=sd.vol>=100;txt('♪',x+9,y+36,{size:9,color:'#d8543a'});bar(x+22,y+38,w-31,5,sd.vol/100,full&&(G.t>>3)&1?'#fff0a0':'#ff8f4a')}
  else if(G.caught.has(c.id))cx.drawImage(grelot(10),x+w-19,y-3)}
const NOTE_=spr('note8',()=>{const[c,g]=mkCanvas(8,10);R(g,'#fff',4,0,1,7);R(g,'#fff',5,0,2,2);R(g,'#fff',1,6,4,3);return c});
function drawPart(p){cx.globalAlpha=clamp(p.l/p.max*2,0,1);const x=p.x|0,y=p.y|0;
  if(p.sh==='leaf'){cx.fillStyle=p.c;const f=(p.l>>2)&1;cx.fillRect(x-2,y,f?5:3,f?2:3);cx.fillStyle='#eaffb0';cx.fillRect(x-1,y,2,1)}
  else if(p.sh==='note')cx.drawImage(tinted2('note',()=>NOTE_,p.c),x-4,y-5);
  else if(p.sh==='rock'){const s=p.s;cx.fillStyle='#4a3a3a';cx.fillRect(x-s-1,y-s,s*2+2,s*2);cx.fillRect(x-s,y-s-1,s*2,s*2+2);cx.fillStyle=p.c;cx.fillRect(x-s,y-s,s*2,s*2);cx.fillStyle='#e0c8a8';cx.fillRect(x-s,y-s,s,2)}
  else if(p.sh==='bub'){cx.fillStyle=p.c;const s=p.s;cx.fillRect(x-s+1,y-s,s*2-2,1);cx.fillRect(x-s+1,y+s-1,s*2-2,1);cx.fillRect(x-s,y-s+1,1,s*2-2);cx.fillRect(x+s-1,y-s+1,1,s*2-2);cx.fillStyle='#fff';cx.fillRect(x-s+1,y-s+1,1,1)}
  else if(p.sh==='shard'){cx.fillStyle='#5a98d4';cx.fillRect(x-2,y-p.s-1,4,p.s*2+1);cx.fillStyle=p.c;cx.fillRect(x-1,y-p.s,2,p.s*2);cx.fillStyle='#fff';cx.fillRect(x-1,y-p.s,1,p.s)}
  else if(p.sh==='slash'){cx.fillStyle=p.c;for(let i=-p.s;i<=p.s;i++)cx.fillRect(x+i,y+i*i/p.s*.45*(p.vx>0?1:-1)|0,2,2)}
  else{cx.fillStyle=p.c;cx.fillRect(x,y,p.s,p.s)}cx.globalAlpha=1}
function ringPx(x,y,r,c,w=2){cx.fillStyle=c;const n=Math.max(12,r*5|0);for(let i=0;i<n;i++){const a=i/n*6.283;cx.fillRect(x+Math.cos(a)*r|0,y+Math.sin(a)*r|0,w,w)}}
function renderBattle(){layoutBattle();const W=VW,H=VH;let sx=0,sy=0;if(B.shake>0){sx=(Math.random()-.5)*B.shake|0;sy=(Math.random()-.5)*B.shake|0}
  cx.save();cx.translate(sx,sy);const d3=GL3.ok;if(d3)cx.drawImage(GL3.battle(),0,0);else cx.drawImage(battleBg(),-12-Math.round(B.intro*10),0);
  if(B.dark>0&&!d3){cx.fillStyle=`rgba(18,8,44,${B.dark})`;cx.fillRect(-20,-20,W+40,H+40)}
  const spriteB=(o,base,c,k,back)=>{if(!o.vis||!c)return;const st=c.st==='dodo',f=st?4:(G.t%190<6?4:(G.t>>4)%4),im=d3?{width:76*k,height:72*k}:creature(c.id,k,back,f),w=im.width*o.s,h_=im.height*o.s*o.sy,x=Math.round(base.x-w/2+o.x),y=Math.round(base.y+k*4-h_+o.y);
    if(!d3){cx.globalAlpha=.3*clamp(o.a,0,1)*Math.min(1,o.s);const s=shadow(Math.round(k*46));cx.drawImage(s,Math.round(base.x-s.width/2+o.x*.7),base.y-(s.height>>1));cx.globalAlpha=clamp(o.a,0,1);
    cx.drawImage(o.white>0?tinted2('cr'+c.id+k+back,()=>creature(c.id,k,back,0),'#ffffff'):im,x,y,w,h_);cx.globalAlpha=1}
    if(st&&G.t%60<40)txt('z',x+w*.7+(G.t%60)/5,y+6-(G.t%60)/4,{size:12,b:1,color:'#fff',line:'#4a4a8a'});if(c.st==='brule'&&G.t%9===0)B.parts.push({x:base.x+rnd(-16,16),y:base.y-rnd(10,40),vx:0,vy:-.7,g:0,l:20,max:20,c:pick(['#ff7a2a','#ffd23a']),s:2});if(c.st==='para'&&G.t%22===0)B.parts.push({x:base.x+rnd(-20,20),y:base.y-rnd(10,45),vx:0,vy:0,g:0,l:7,max:7,c:'#ffe95c',s:4})};
  if(!d3&&B.intro>0&&B.tr&&!B.fo.vis&&B.tr.char){const c=person(B.tr.char,0,0,(G.t>>5)&1);cx.drawImage(c,FO.x-c.width+B.intro*W*.6,FO.y+6-c.height*2,c.width*2,c.height*2)}
  spriteB(B.fo,FO,B.foe,B.kf,false);spriteB(B.al,AL,B.ally,B.ka,true);
  for(const w of B.waves){cx.globalAlpha=clamp(1-w.r/w.max,0,1);ringPx(w.x,w.y,w.r,w.c,w.w||2);cx.globalAlpha=1}
  if(B.cap){const c=B.cap;cx.save();cx.translate(Math.round(c.x),Math.round(c.y));cx.rotate(c.r||0);cx.drawImage(grelot(20,c.k),-10,-13);cx.restore()}
  for(const p of B.parts)drawPart(p);
  for(const b of B.bolts){cx.fillStyle=b.l>4?'#fff':'#ffe95c';let x=b.x;for(let y=-4;y<b.y;y+=3){x+=hash(y,b.s,b.l>>2)*9-4.5;cx.fillRect(x-1|0,y,b.w,4)}}
  if(WX.rain>.1&&B.scene!=='grotte')drawRain(WX.rain,.45);
  cx.restore()}
function hudBattle(){const W=VW,H=VH;if(!B.kf)return;
  if(B.fo.vis&&B.foe)infoBox(5-Math.round(B.intro*180),5,B.bw,B.foe,B.hpd.foe,false);
  if(B.tr&&B.team)B.team.forEach((c,i)=>{cx.globalAlpha=c.hp>0?1:.35;cx.drawImage(grelot(10),8+i*12-Math.round(B.intro*180),39)});cx.globalAlpha=1;
  if(B.al.vis&&B.ally)infoBox(W-B.bw-6,H-(DLG.active&&DLG.kind==='ask'?88:104)-(DLG.active&&DLG.lines.length>2?16:0),B.bw,B.ally,B.hpd.ally,true);
  for(const n of B.nums){const q=1-n.l/n.max;txt(n.t,n.x,n.y-easeOut(Math.min(1,q*2))*22,{size:n.z||16,b:1,align:'center',color:n.c,line:'#2b2147'})}
  if(RH.on)RH.draw()}
function tickBattle(){if(B.shake>0)B.shake=Math.max(0,B.shake-.45);for(const k of['fo','al'])if(B[k].white>0)B[k].white--;
  for(const p of B.parts){p.x+=p.vx;p.y+=p.vy;p.vy+=p.g||0;if(p.dr){p.vx*=p.dr;p.vy*=p.dr}p.l--}B.parts=B.parts.filter(p=>p.l>0);
  for(const w of B.waves)w.r+=w.v;B.waves=B.waves.filter(w=>w.r<w.max);for(const b of B.bolts)b.l--;B.bolts=B.bolts.filter(b=>b.l>0);for(const n of B.nums)n.l--;B.nums=B.nums.filter(n=>n.l>0)}

/* ---------- en rythme ! : appuyer quand l'anneau rejoint le cercle ---------- */
const RH={on:false,res:null,t0:0,D:820,q:0,T:26,
 now(){return clamp((performance.now()-this.t0)/this.D,0,1.25)},rad(){return Math.max(2,this.T+(1-this.now())*62)},
 start(def){if(!G.rhythm)return Promise.resolve(0);return new Promise(r=>{Object.assign(this,{on:true,res:r,t0:performance.now(),def,done:0});rhythmPanel(def);const chk=()=>{if(!this.on||this.done)return;if(this.now()>=1.2)this.end(0);else requestAnimationFrame(chk)};chk()})},
 hit(){if(!this.on||this.done||this.now()<.25)return;const d=Math.abs(this.now()-1)*this.D;this.end(d<62?2:d<140?1:0,d>=140)},
 end(q,miss){this.done=1;const P=this.def?AL:FO,y=P.y-34;if(q){q===2?SFX.perfect():SFX.good();B.nums.push({t:q===2?'PARFAIT !':'Bien !',x:P.x,y:y-30,c:q===2?'#ffe95c':'#a8f0c0',l:46,max:46,z:14});B.waves.push({x:P.x,y,r:this.T,v:3,max:70,c:q===2?'#ffe95c':'#a8f0c0'})}else if(miss)SFX.bad();setTimeout(()=>{this.on=false;battleIdle();this.res(q)},q||miss?120:0)},
 draw(){if(this.done)return;const P=this.def?AL:FO,x=P.x,y=P.y-34,n=Math.abs(this.now()-1)*this.D<62;ringPx(x,y,this.T,'#2b2147',4);ringPx(x,y,this.T,n?'#ffe95c':'#ffffff',2);ringPx(x,y,this.rad(),this.def?'#7fd8ff':'#ff8f4a',3)}};

/* ---------- effets par type ---------- */
const FXC={Flore:['#4fae4a','#8fe070','#c8f59a'],Braise:['#ff5a2a','#ff9a3a','#ffe06a'],Onde:['#3b8fe0','#8fd0ff','#e0f8ff'],Éclair:['#ffe95c','#fff6b0','#ffffff'],Roc:['#a08468','#c8ab8c','#7a6050'],Vent:['#8fe0ec','#d8fbff','#ffffff'],Ombre:['#6a4ac0','#a07cf0','#2a1a5a'],Neutre:['#ffffff','#ffe9a8','#ffc0a0'],Givre:['#8fd0ff','#d8f2ff','#ffffff'],Acier:['#c8d4e8','#ffb04a','#ffffff'],Astral:['#8a8aff','#5af0ff','#fff2a0']};
async function moveFx(type,side,loud){const A=side==='ally'?AL:FO,T=side==='ally'?FO:AL,ka=side==='ally'?B.ka:B.kf,ax=A.x,ay=A.y-30*ka,tx=T.x,ty=T.y-28*(side==='ally'?B.kf:B.ka),C=FXC[type],P=(o)=>B.parts.push({g:0,l:30,max:30,s:3,c:pick(C),vx:0,vy:0,...o}),dx=tx-ax,dy=ty-ay;
  if(loud){SFX.charge();for(let i=0;i<4;i++){B.waves.push({x:ax,y:ay,r:4,v:3.2,max:150,c:C[i%3],w:3});for(let k=0;k<5;k++)P({x:ax,y:ay,vx:dx/34+(Math.random()-.5)*3,vy:dy/34-1.5*Math.random()-.4,g:.05,l:38,max:38,sh:'note'});await sleep(120)}}
  const fly=(n,f,gap)=>(async()=>{for(let i=0;i<n;i++){f(i);await sleep(gap)}})();
  if(type==='Flore')await fly(14,i=>P({x:ax,y:ay,vx:dx/24+(Math.random()-.5),vy:dy/24+Math.sin(i)*1.3,l:26,max:30,sh:'leaf'}),22);
  else if(type==='Braise')await fly(18,i=>P({x:ax,y:ay,vx:dx/20+(Math.random()-.5)*.8,vy:dy/20+(Math.random()-.5)*.8,l:20,max:24,s:rnd(3,7)}),18);
  else if(type==='Onde')await fly(14,i=>P({x:ax,y:ay,vx:dx/24+(Math.random()-.5)*.6,vy:dy/24-1.7,g:.14,l:24,max:30,sh:'bub',s:rnd(3,6)}),20);
  else if(type==='Éclair'){B.dark=.45;for(let i=0;i<3;i++){B.bolts.push({x:tx+rnd(-12,12),y:ty+16,l:9,s:rnd(0,99),w:3});SFX.weak();G.flash=.35;await sleep(90)}G.flash=0;animate(200,t=>B.dark=.45*(1-t))}
  else if(type==='Roc'){await fly(6,i=>P({x:tx+rnd(-22,22),y:-10,vy:4,g:.35,l:Math.max(12,Math.sqrt(ty)*1.5)|0,max:60,sh:'rock',s:rnd(4,7)}),55);await sleep(120)}
  else if(type==='Vent')await fly(7,i=>P({x:ax,y:ay+rnd(-10,10),vx:dx/16,vy:dy/16,l:18,max:22,sh:'slash',s:rnd(7,12)}),40);
  else if(type==='Ombre'){animate(200,t=>B.dark=.5*t);for(let i=0;i<20;i++){const a=i/20*6.283;P({x:tx+Math.cos(a)*52,y:ty+Math.sin(a)*40,vx:-Math.cos(a)*2.4,vy:-Math.sin(a)*1.9,l:22,max:26,s:4})}await sleep(340);animate(260,t=>B.dark=.5*(1-t))}
  else if(type==='Givre'){for(let i=0;i<16;i++){P({x:tx+rnd(-46,46),y:ty-70-rnd(0,40),vx:rnd(-6,6)/10,vy:5,l:20,max:24,sh:'shard',s:rnd(3,6)});if(i%2)await sleep(26)}}
  else if(type==='Astral'){animate(220,t=>B.dark=.55*t);for(let i=0;i<18;i++){const a=i*.7,q=1-i/18;P({x:tx+Math.cos(a)*70*q,y:ty+Math.sin(a)*52*q,vx:0,vy:-.3,l:26-i*.6|0,max:26,s:3,sh:i%3?undefined:'note'});B.waves.push({x:tx,y:ty,r:60*q+4,v:-.6,max:90,c:C[i%3]});await sleep(24)}animate(260,t=>B.dark=.55*(1-t))}
  else if(type==='Acier'){SFX.clang();for(let i=0;i<26;i++){const a=Math.random()*6.283,v=2+Math.random()*4;P({x:tx,y:ty,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1,g:.18,l:rnd(12,26),max:26,s:2})}await sleep(60)}
  await sleep(type==='Neutre'?20:130);
  for(let i=0;i<18;i++){const a=Math.random()*6.283,v=1+Math.random()*2.6;P({x:tx,y:ty,vx:Math.cos(a)*v,vy:Math.sin(a)*v,dr:.93,l:rnd(14,26),max:26,s:rnd(2,4),sh:type==='Flore'?'leaf':type==='Roc'?'rock':undefined})}
  B.waves.push({x:tx,y:ty,r:4,v:4,max:44,c:'#ffffff'})}

/* ---------- déroulement ---------- */
async function battleOpen(foe,tr,scene){G.mode='battle';IN.stack=[];stopMusic();SFX.encounter();hideDlg();
  await animate(900,t=>G.fxT=t);
  Object.assign(B,{foe,parts:[],nums:[],waves:[],bolts:[],cap:null,shake:0,dark:0,scene,intro:1,tr,ally:G.team.find(c=>c.hp>0)});Object.assign(B.fo,mkSide());Object.assign(B.al,mkSide());
  G.seen.add(foe.id);B.hpd.foe=foe.hp;B.hpd.ally=B.ally.hp;B.xpf=B.ally.xp/needXp(B.ally.lvl);GL3.C.e=[7,5,-5];GL3.C.t=[0,1,0];GL3.C.sp=.075;GL3.shot(tr&&tr.boss?'low':'wide');layoutBattle();if(GL3.ok){GL3.arena(scene);GL3.model(foe.id);GL3.model(B.ally.id)}G.scene='battle';G.fade=1;G.fxT=0;battleIdle();playMusic(tr?(tr.theme||(tr.boss?'boss':tr.guard?'gardien':'duel')):'battle')}
const sceneOf=()=>curMap().tour?'tour':curMap().indoor?'village':G.map;
async function startWild(){const m=curMap(),tot=m.wild.r.reduce((a,b)=>a+b[1],0);let r=Math.random()*tot,pk=m.wild.r[0];for(const q of m.wild.r){if((r-=q[1])<0){pk=q;break}}
  const foe=mkCreature(pk[0],Math.max(2,pk[2]+rnd(-1,1)));await battleOpen(foe,null,sceneOf());B.fo.vis=true;if(!GL3.ok)B.fo.x=VW*.6;else{B.fo.push=-3.4;animate(900,t=>B.fo.push=-3.4*(1-easeOut(t)))}animate(420,t=>G.fade=1-t);animate(800,t=>B.intro=1-easeOut(t));await animate(800,t=>{if(!GL3.ok)B.fo.x=VW*.6*(1-easeOut(t))});cry(foe.id);
  await say(`Un ${cname(foe)} sauvage apparaît !`,{auto:900});await sendOut(B.ally,true);await endBattle(await battleLoop())}
async function startTrainer(n,team,o={}){const list=team.map(([id,l])=>mkCreature(id,l));B.team=list;await battleOpen(list[0],{...n,...o,boss:o.boss},sceneOf());
  animate(420,t=>G.fade=1-t);if(o.boss){B.fo.vis=true;B.fo.a=0;animate(900,t=>B.intro=1-t);await animate(1200,t=>{B.fo.a=t;B.dark=.5*(1-t)});cry(list[0].id);B.shake=8;await say(o.intro||'Mutisse étouffe le moindre bruit !',{auto:1100})}
  else{B.intro=1;await animate(700,t=>B.intro=1-easeOut(t)*.98);await say(`${n.name.split(',')[0]} veut se battre !`,{char:n.char,name:n.name,auto:1000});await animate(300,t=>B.intro=.02+t*.98);B.intro=0;await foeOut(list[0])}
  B.intro=0;await sendOut(B.ally,true);const res=await battleLoop();const win=res==='win';if(win&&!o.boss){B.fo.vis=false;await say(o.lose||'Bien joué !',{name:n.name,char:n.char});if(o.prize){G.money+=o.prize;SFX.coin();await say(`Tu gagnes ${o.prize} ♪ !`,{auto:900})}}
  await endBattle(res,true);B.team=null;return win}
async function foeOut(c){B.foe=c;B.hpd.foe=c.hp;G.seen.add(c.id);Object.assign(B.fo,mkSide(),{vol:B.fo.vol,s:.1,vis:true,white:14});SFX.bell();B.waves.push({x:FO.x,y:FO.y-30,r:4,v:4,max:80,c:'#ffe9a8'});animate(380,t=>B.fo.s=.1+.9*easeBack(t));await say(`${B.tr.name.split(',')[0]} envoie ${cname(c)} !`,{auto:750});cry(c.id)}
async function sendOut(c,first){B.ally=c;B.hpd.ally=c.hp;B.xpf=c.xp/needXp(c.lvl);Object.assign(B.al,mkSide(),{vol:first?20:B.al.vol,s:.1,vis:true,white:14});SFX.bell(1.2);B.waves.push({x:AL.x,y:AL.y-30,r:4,v:4,max:90,c:'#ffe9a8'});animate(380,t=>B.al.s=.1+.9*easeBack(t));await say(`${first?'À toi':'En avant'}, ${cname(c)} !`,{auto:650});cry(c.id,1.1);battleIdle()}
async function battleLoop(){for(;;){const act=await choosePlayerAction();hideDlg();battleIdle();let r=null;
  if(act.t==='fight')r=await fightTurn(act);else if(act.t==='item')r=await doItem(act);
  else if(act.t==='switch'){await say(`Reviens, ${cname(B.ally)} !`,{auto:500});await animate(220,t=>B.al.s=1-t*.95);B.al.vis=false;await sendOut(G.team[act.i]);r=await foeTurn()}
  else if(act.t==='run')r=await doRun();
  if(!r)r=await endTurn();if(r)return r}}
async function choosePlayerAction(){for(;;){GL3.shot('wide');showPrompt(`Que doit faire ${cname(B.ally)} ?`);const m=await battleMain();
  if(m==='fight'){const i=await pickMove(B.ally);if(i>=0)return{t:'fight',m:B.ally.moves[i]}}
  else if(m==='vac')return{t:'fight',m:'VACARME'};
  else if(m==='bag'){const k=await bagScreen(true);if(!k)continue;const it=ITEMS[k];if(it.cap){if(B.tr){SFX.bad();showPrompt('On n’invite pas le Brouha de quelqu’un d’autre !');await sleep(1200);continue}return{t:'item',k}}
    const i=await teamScreen({title:it.n+' : pour qui ?',pick:1});if(i<0)continue;if(!canUse(k,G.team[i])){SFX.bad();showPrompt('Ça n’aurait aucun effet…');await sleep(900);continue}return{t:'item',k,i}}
  else if(m==='team'){const i=await teamScreen({title:'Qui envoyer ?',pick:1});if(i>=0&&G.team[i]!==B.ally&&G.team[i].hp>0)return{t:'switch',i};if(i>=0)SFX.bad()}
  else if(m==='run'){if(B.tr){SFX.bad();showPrompt('Impossible de fuir un duel !');await sleep(900);continue}return{t:'run'}}}}
const stg=n=>n>=0?1+.35*n:1/(1-.35*n);
const spdOf=(c)=>c.spd*(c.st==='para'?.6:1);
const mvOf=(name,c)=>name==='VACARME'?{t:SP[c.id].t,p:105,acc:999,loud:1}:MOVES[name];
function foeMove(){const c=B.foe,ds=SP[B.ally.id].t;if(B.tr&&B.fo.vol>=100)return'VACARME';
  const sc=c.moves.map(n=>{const m=MOVES[n],x=m.fx||{};let v=m.p*typeMul(m.t,ds)*(SP[c.id].t===m.t?1.5:1);if(x.dodo&&m.p===0)v=B.ally.st?0:52;if(x.soin)v=c.hp<c.maxhp*.45?95:0;if(x.me)v=B.fo[x.me[0]]>=2?0:42;if(x.foe&&!m.p)v=B.al[x.foe[0]]<=-2?0:38;return[n,v*(.6+Math.random()*(B.tr?.5:.9))]}).sort((a,b)=>b[1]-a[1]);return sc[0][0]}
async function setHp(side,v){const from=B.hpd[side];await animate(Math.min(800,220+Math.abs(from-v)*26),t=>B.hpd[side]=lerp(from,v,t),easeOut)}
const who=(side)=>cname(side==='ally'?B.ally:B.foe)+(side==='foe'&&!B.tr?' sauvage':'');
async function useMove(side,name){const at=side==='ally'?B.ally:B.foe,df=side==='ally'?B.foe:B.ally,ds=side==='ally'?'foe':'ally',mv=mvOf(name,at),ao=side==='ally'?B.al:B.fo,dob=side==='ally'?B.fo:B.al,P=side==='ally'?AL:FO,T=side==='ally'?FO:AL;
  if(at.st==='dodo'){if(at.sl-->0){await say(`${who(side)} dort profondément…`,{auto:800});return}at.st=null;await say(`${who(side)} se réveille !`,{auto:700})}
  if(at.st==='para'&&Math.random()<.22){B.shake=3;await say(`${who(side)} est paralysé !`,{auto:800});return}
  if(mv.p)GL3.shot(mv.loud?(side==='ally'?'ally':'foe'):'wide');if(mv.loud){ao.vol=0;await say(`${who(side)} libère tout son VACARME !`,{auto:750})}else await say(`${who(side)} utilise ${name} !`,{auto:480});
  if(Math.random()*100>mv.acc){await animate(200,t=>dob.x=Math.sin(t*3.14)*24*(ds==='foe'?1:-1));B.nums.push({t:'Raté',x:T.x,y:T.y-50,c:'#fff',l:40,max:40});await say('L’attaque passe à côté !',{auto:650});return}
  const fx=mv.fx||{},dir=side==='ally'?1:-1;let hitDmg=0;
  if(mv.p){hideDlg();const q=await RH.start(side!=='ally');const k=side==='ally'?[1,1.12,1.3][q]:[1,.85,.68][q];if(q)B.al.vol=Math.min(100,B.al.vol+q*4);
    if(GL3.ok){const far=mv.t==='Neutre'||mv.t==='Acier'?2.7:1;animate(130,t=>{ao.push=-.45*t;ao.lean=-.35*t}).then(()=>animate(130,t=>{ao.push=-.45+(far+.45)*easeIn(t);ao.lean=-.35+.8*t;ao.y=-Math.sin(t*3.14)*14})).then(()=>animate(300,t=>{ao.push=far*(1-easeOut(t));ao.lean=.45*(1-t);ao.y=0}));if(mv.loud)animate(500,t=>ao.spin=t*6.283).then(()=>ao.spin=0)}
    else animate(110,t=>{ao.x=-dir*8*t}).then(()=>animate(110,t=>{ao.x=dir*(-8+34*easeOut(t));ao.y=-dir*8*t})).then(()=>animate(240,t=>{ao.x=dir*26*(1-t);ao.y=-dir*8*(1-t)}));GL3.shot(side==='ally'?'foe':'ally');await sleep(mv.t==='Neutre'||mv.t==='Acier'?250:90);
    await moveFx(mv.t,side,mv.loud);
    const eff=typeMul(mv.t,SP[df.id].t),stab=SP[at.id].t===mv.t?1.5:1,crit=Math.random()<1/16?1.5:1;
    const base=Math.floor(((2*at.lvl/5+2)*mv.p*(at.atk*stg(ao.atk)*(at.st==='brule'?.75:1))/(df.def*stg(dob.def)))/50)+2,dmg=Math.max(1,Math.floor(base*stab*eff*crit*k*(.88+Math.random()*.12)));
    eff>1||mv.loud?SFX.superhit():eff<1?SFX.weak():SFX.hit();B.shake=mv.loud?14:eff>1?9:crit>1?8:4;dob.white=7;B.nums.push({t:'-'+dmg,x:T.x,y:T.y-44,c:eff>1?'#ffe95c':eff<1?'#c8c8d8':'#ffffff',l:52,max:52,z:eff>1||crit>1?20:16});
    animate(300,t=>{const k=Math.sin(t*3.14);if(GL3.ok){dob.push=-.55*k;dob.lean=-.5*k}else dob.x=dir*14*k;dob.sy=1-.16*k}).then(()=>{dob.x=dob.push=dob.lean=0;dob.sy=1});
    hitDmg=Math.min(df.hp,dmg);df.hp=Math.max(0,df.hp-dmg);await setHp(ds,df.hp);if(!mv.loud)ao.vol=Math.min(100,ao.vol+13);dob.vol=Math.min(100,dob.vol+Math.round(hitDmg/df.maxhp*70));
    if(crit>1)await say('En plein dans la cible !',{auto:600});if(eff>1)await say('Ça résonne très fort !',{auto:650});else if(eff<1)await say('Ça ne fait pas beaucoup d’écho…',{auto:650})}
  else{SFX.up();B.waves.push({x:P.x,y:P.y-30,r:4,v:2.6,max:70,c:FXC[mv.t][1]});for(let i=0;i<6;i++)B.parts.push({x:P.x+rnd(-16,16),y:P.y-rnd(10,40),vx:(T.x-P.x)/50*(fx.me||fx.soin?0:1),vy:-1,g:.02,l:34,max:34,sh:'note',c:pick(FXC[mv.t]),s:3});await sleep(320)}
  if(fx.drain&&hitDmg){at.hp=Math.min(at.maxhp,at.hp+Math.max(1,Math.floor(hitDmg*fx.drain)));await setHp(side,at.hp);await say(`${who(side)} récupère de l’énergie.`,{auto:550})}
  if(fx.soin){at.hp=Math.min(at.maxhp,at.hp+Math.floor(at.maxhp*fx.soin));SFX.heal();await setHp(side,at.hp);await say(`${who(side)} se repose et reprend des forces.`,{auto:700})}
  if(fx.me){ao[fx.me[0]]=Math.min(3,ao[fx.me[0]]+fx.me[1]);await say(`${fx.me[0]==='atk'?'L’attaque':'La défense'} de ${who(side)} augmente !`,{auto:750})}
  if(df.hp<=0)return;
  if(fx.foe&&Math.random()<(fx.ch||1)){SFX.down();dob[fx.foe[0]]=Math.max(-3,dob[fx.foe[0]]+fx.foe[1]);await say(`${fx.foe[0]==='atk'?'L’attaque':'La défense'} de ${who(ds)} baisse !`,{auto:750})}
  for(const s of['brule','para','dodo'])if(fx[s]&&!df.st&&Math.random()<fx[s]&&!(s==='brule'&&SP[df.id].t==='Braise')&&!(s==='para'&&SP[df.id].t==='Éclair')){df.st=s;if(s==='dodo')df.sl=rnd(1,2);await say(`${who(ds)} ${s==='brule'?'est brûlé':s==='para'?'est paralysé':'s’endort'} !`,{auto:750});break}}
async function checkKo(){GL3.shot('wide');if(B.foe.hp<=0){const r=await foeFainted();if(r)return r}if(B.ally.hp<=0)return await allyFainted();return null}
async function fightTurn(a){const fm=foeMove(),pr=n=>(MOVES[n]?.fx?.prio||0)*1000,s1=spdOf(B.ally)+pr(a.m),s2=spdOf(B.foe)+pr(fm),af=s1>s2||s1===s2&&Math.random()<.5,foe0=B.foe,al0=B.ally;
  for(const[side,m]of af?[['ally',a.m],['foe',fm]]:[['foe',fm],['ally',a.m]]){if(B.foe!==foe0||B.ally!==al0)break;await useMove(side,m);const f=B.foe,r=await checkKo();if(r)return r;if(B.foe!==f)break}return null}
async function foeTurn(){await useMove('foe',foeMove());return checkKo()}
async function endTurn(){for(const side of['ally','foe']){const c=side==='ally'?B.ally:B.foe;if(c.st==='brule'&&c.hp>0){c.hp=Math.max(0,c.hp-Math.max(1,Math.floor(c.maxhp/12)));SFX.weak();(side==='ally'?B.al:B.fo).white=5;await setHp(side,c.hp);await say(`${who(side)} souffre de sa brûlure.`,{auto:600});const r=await checkKo();if(r)return r}}return null}
const faint=async(o,c)=>{GL3.shot(o===B.fo?'foe':'ally');cry(c.id,.6);await sleep(180);SFX.faint();await animate(620,t=>{if(GL3.ok){o.lean=-1.6*t;o.sy=1-t*.6;o.push=-.4*t}else o.sy=1-t*.75;o.a=1-t*t});o.vis=false;o.lean=o.push=0;GL3.shot('wide')};
async function foeFainted(){const f=B.foe;await faint(B.fo,f);await say(`${who('foe')} n’a plus de voix !`,{auto:800});const g=Math.floor(SP[f.id].xp*f.lvl/7*(B.tr?1.5:1))+1,rest=G.team.filter(c=>c!==B.ally&&c.hp>0);
  if(B.ally.hp>0){await say(`${cname(B.ally)} gagne ${g} points d’expérience !`,{auto:700});await gainXp(B.ally,g)}
  for(const c of rest)await gainXp(c,Math.ceil(g*.5),true);
  if(B.tr&&B.team){const nx=B.team.find(c=>c.hp>0);if(nx){if(B.ally.hp<=0){const r=await allyFainted();if(r)return r}await foeOut(nx);return null}}return'win'}
async function allyFainted(){await faint(B.al,B.ally);await say(`${cname(B.ally)} n’a plus de voix !`,{auto:800});if(!G.team.some(c=>c.hp>0)){await say('Tu n’as plus aucun Brouha en état de se battre…');return'lose'}
  for(;;){showPrompt('Quel Brouha envoyer ?');const i=await teamScreen({title:'Qui envoyer ?',pick:1,forced:1});if(i>=0&&G.team[i].hp>0){hideDlg();await sendOut(G.team[i]);return null}SFX.bad()}}
async function gainXp(c,amt,quiet){if(c.lvl>=MAXLV)return;c.xp+=amt;const mine=c===B.ally;
  for(;;){const need=needXp(c.lvl);if(c.xp<need||c.lvl>=MAXLV){if(mine){const f0=B.xpf;await animate(420,t=>B.xpf=lerp(f0,c.lvl>=MAXLV?0:c.xp/need,t))}break}
    if(mine){const f0=B.xpf;await animate(380,t=>B.xpf=lerp(f0,1,t))}
    c.xp-=need;const o={...c};c.lvl++;calc(c);c.hp=Math.min(c.maxhp,c.hp+c.maxhp-o.maxhp);if(mine){B.hpd.ally=c.hp;B.xpf=0;B.al.white=8;B.waves.push({x:AL.x,y:AL.y-30,r:4,v:3,max:80,c:'#ffe95c'})}SFX.lvl();
    await say(`${cname(c)} passe au niveau ${c.lvl} !`,{auto:quiet?700:1000});if(mine)await say(`PV +${c.maxhp-o.maxhp}  ·  Att. +${c.atk-o.atk}  ·  Déf. +${c.def-o.def}  ·  Vit. +${c.spd-o.spd}`,{auto:1200});
    await learnAt(c)}}
async function learnAt(c){for(const[l,mv]of SP[c.id].learn)if(l===c.lvl&&!c.moves.includes(mv))await learnMove(c,mv)}
async function learnMove(c,mv){if(c.moves.length<4){c.moves.push(mv);return say(`${cname(c)} apprend ${mv} !`)}
  showPrompt(`${cname(c)} veut apprendre ${mv}. Quelle attaque oublier ?`);const i=await forgetScreen(c,mv);hideDlg();if(i>=0){const old=c.moves[i];c.moves[i]=mv;await say(`${cname(c)} oublie ${old} et apprend ${mv} !`)}else await say(`${cname(c)} n’apprend pas ${mv}.`)}
function canUse(k,c){const i=ITEMS[k];return i.revive?c.hp<=0:i.heal?c.hp>0&&(c.hp<c.maxhp||!!(i.cure&&c.st)):false}
function applyItem(k,c){const i=ITEMS[k];G.bag[k]--;const h0=c.hp;if(i.revive)c.hp=Math.floor(c.maxhp*i.revive);if(i.heal)c.hp=Math.min(c.maxhp,c.hp+i.heal);if(i.cure||i.revive)c.st=null;return c.hp-h0}
async function doItem(a){const it=ITEMS[a.k];if(!it.cap){const c=G.team[a.i],q=applyItem(a.k,c);SFX.heal();if(c===B.ally){B.waves.push({x:AL.x,y:AL.y-30,r:4,v:3,max:70,c:'#8fffc0'});await setHp('ally',c.hp)}await say(`${cname(c)} récupère ${q} PV !`,{auto:800});return foeTurn()}
  G.bag[a.k]--;await say(`Tu fais tinter un ${it.n.toLowerCase()} !`,{auto:450});const f=B.foe,s=SP[f.id],p=Math.min(.97,s.catch*it.cap*(1.5-f.hp/f.maxhp)*(1+Math.max(0,8-f.lvl)*.03)*(f.st?1.35:1)),q=Math.pow(p,1/3);let n=0;while(n<3&&Math.random()<q)n++;
  SFX.throw();const sx=AL.x,sy=AL.y-40,ex=FO.x,ey=FO.y-32*B.kf;B.cap={x:sx,y:sy,r:0,k:a.k};await animate(600,t=>{B.cap.x=lerp(sx,ex,t);B.cap.y=lerp(sy,ey,t)-Math.sin(t*3.14)*46;B.cap.r=t*12});
  SFX.bell(1.3);B.cap.r=0;B.fo.white=30;for(let i=0;i<3;i++)B.waves.push({x:ex,y:ey,r:4+i*8,v:3,max:80,c:'#ffe9a8'});await animate(340,t=>{B.fo.s=1-t*.95;B.fo.y=-18*t});B.fo.vis=false;
  const gy=FO.y-4;await animate(360,t=>B.cap.y=lerp(ey,gy,t*t)-(t>.7?Math.sin((t-.7)/.3*3.14)*6:0));
  for(let i=0;i<Math.min(3,n+1);i++){await sleep(330);SFX.bell(.85+i*.12);B.waves.push({x:ex,y:gy-6,r:6,v:1.6,max:40,c:'#fff'});B.parts.push({x:ex+12,y:gy-16,vx:.4,vy:-.8,l:30,max:30,sh:'note',c:'#fff',s:3});await animate(360,t=>B.cap.r=Math.sin(t*6.28)*.5*(1-t*.4));if(i===n)break}
  await sleep(300);
  if(n>=3){GL3.shot('foe');SFX.catchOk();for(let i=0;i<26;i++){const t=i/26*6.283;B.parts.push({x:ex,y:gy-8,vx:Math.cos(t)*2.4,vy:Math.sin(t)*2.4-1,g:.05,dr:.96,l:46,max:46,s:3,sh:i%2?'note':undefined,c:pick(['#ffe95c','#ff9ab0','#8fffd0','#fff'])})}await sleep(800);
    const nw=!G.caught.has(f.id);G.caught.add(f.id);f.st=null;await say(`${cname(f)} aime ce son ! Vous voilà amis !`,{crea:f.id});if(nw)await say('Une nouvelle page s’écrit dans ton Brouhadex.',{auto:900});
    if(G.team.length<6){G.team.push(f);await say(`${cname(f)} rejoint ton équipe !`,{auto:900})}else{G.box.push(f);await say(`Ton équipe est complète : ${cname(f)} part au Refuge.`,{auto:1100})}B.cap=null;return'caught'}
  SFX.hit();B.cap=null;B.fo.vis=true;B.fo.white=10;B.fo.y=0;await animate(260,t=>B.fo.s=.1+.9*easeBack(t));cry(f.id);await say(['Il n’a même pas tendu l’oreille !','Il a hésité… puis s’est ravisé !','Presque ! Il fredonnait déjà !'][n],{auto:900});return foeTurn()}
async function doRun(){if(Math.random()<clamp(.6+(B.ally.spd-B.foe.spd)/60,.35,.97)){SFX.back();await say('Tu t’éclipses sur la pointe des pieds !',{auto:700});return'run'}await say('Impossible de filer !',{auto:700});return foeTurn()}
async function endBattle(res,scripted){hideDlg();for(const c of G.team)if(c.st==='dodo')c.st=null;
  if(res==='lose'){await animate(600,t=>G.fade=t);G.scene='world';{const h_=MAPS[G.flags.refuge]?G.flags.refuge:'center';place(h_,6,5,3)}for(const c of G.team){c.hp=c.maxhp;c.st=null}G.money=Math.floor(G.money*.9);warm();playMusic(musicFor(curMap()));G.mode='dialog';refreshExplore();await animate(500,t=>G.fade=1-t);
    await say('Tes Brouhas n’avaient plus de voix. Repose-toi un peu… Voilà, ils vont mieux !',{name:'Soigneuse Flora',char:'nurse'})}
  else{await animate(320,t=>G.fade=t);B.fo.vis=B.al.vis=false;G.scene='world';playMusic(musicFor(curMap()));if(res==='win'||res==='caught')for(const c of G.team){const s=SP[c.id];if(s.evo!=null&&c.lvl>=s.evoL&&c.hp>0)await evolve(c)}
    G.mode='dialog';refreshExplore();await animate(320,t=>G.fade=1-t)}
  G.safe=4;G.p.moving=false;G.p.prog=0;B.foe=B.ally=null;B.tr=null;G.mode=scripted?'dialog':'explore';refreshExplore()}
/* ---------- évolution ---------- */
const EV={t:0,a:0,b:0,on:false};
async function evolve(c){const a=c.id,b=SP[a].evo;Object.assign(EV,{on:true,a,b,t:0});G.scene='evo';G.mode='battle';hideDlg();battleIdle('Que se passe-t-il ?');await animate(300,t=>G.fade=1-t);cry(a);await say(`Oh ? ${SP[a].name} vibre de tout son corps !`,{auto:1100});stopMusic();SFX.evo();await animate(3000,t=>EV.t=t);G.flash=1;SFX.catchOk();EV.t=2;animate(700,t=>G.flash=1-t);
  const o=c.maxhp;c.id=b;calc(c);c.hp=Math.min(c.maxhp,c.hp+c.maxhp-o);G.seen.add(b);G.caught.add(b);cry(b);await say(`${SP[a].name} devient ${SP[b].name} !`);await learnAt(c);
  /* évolution tardive : propose aussi la meilleure attaque que la nouvelle forme aurait déjà apprise */{const m=SP[b].learn.filter(x=>x[0]<c.lvl&&x[0]>=SP[a].evoL&&MOVES[x[1]].p).pop();if(m&&!c.moves.includes(m[1])&&MOVES[m[1]].p>Math.max(0,...c.moves.filter(q=>MOVES[q].t===MOVES[m[1]].t).map(q=>MOVES[q].p)))await learnMove(c,m[1])}
  await animate(300,t=>G.fade=t);EV.on=false;G.scene='world';playMusic(musicFor(curMap()))}
function renderEvo(){const t=EV.t,W=VW,H=VH;cx.fillStyle='#2a1f56';cx.fillRect(0,0,W,H);for(let i=0;i<14;i++){const r=((G.t*1.6+i*26)%364);ringPx(W/2,H*.44,r,i%2?'#4a3a8a':'#5f4cae',3)}
  const k=Math.min(2,Math.max(1.4,H/150)),show=t>=2?EV.b:t<=0?EV.a:Math.sin(Math.pow(t,2.2)*70)>0?EV.b:EV.a,im=creature(show,k,false,(G.t>>4)%4),c=t>0&&t<2?tinted2('ev'+show+k,()=>creature(show,k),'#fff6d8'):im,s=t>0&&t<2?1+Math.sin(t*40)*.05:1;
  if(GL3.ok){const z=Math.min(W,H*.8)|0,v=GL3.view(show,t>=2?Math.sin(G.t/40)*.5:G.t/(t>0?6:40),z,z);if(v){if(t>0&&t<2){cx.save();cx.filter='brightness(3)';cx.drawImage(v,(W-z)/2|0,H*.44-z*.5|0);cx.restore()}else cx.drawImage(v,(W-z)/2|0,H*.44-z*.5|0)}}else cx.drawImage(c,Math.round(W/2-c.width*s/2),Math.round(H*.44+38*k-c.height*s),c.width*s|0,c.height*s|0);if(t>=2)for(let i=0;i<16;i++){const a=i/16*6.283+G.t/60,r=70+Math.sin(G.t/14+i)*8;cx.drawImage(tinted2('note',()=>NOTE_,['#ffe95c','#ff9ab0','#8fffd0'][i%3]),W/2+Math.cos(a)*r|0,H*.44+Math.sin(a)*r*.8|0)}}
