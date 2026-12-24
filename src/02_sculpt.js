/* ===================== ATELIER DE PIXEL ART =====================
   On « sculpte » des volumes (ellipses, membres, polygones) : chaque pixel reçoit
   une nuance selon l'éclairage (haut-gauche), puis contours et creux sont tracés. */
const TS=32;
function mkCanvas(w,h){const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));const g=c.getContext('2d');g.imageSmoothingEnabled=false;return[c,g]}
function R(g,c,x,y,w=1,h=1){g.fillStyle=c;g.fillRect(x,y,w,h)}
function disc(g,c,cx,cy,r){g.fillStyle=c;for(let y=-r;y<=r;y++){const w=Math.floor(Math.sqrt(r*r-y*y)+.5);g.fillRect(cx-w,cy+y,w*2,1)}}
const rgb=x=>{if(x.length===4)x='#'+x[1]+x[1]+x[2]+x[2]+x[3]+x[3];const n=parseInt(x.slice(1),16);return[n>>16,(n>>8)&255,n&255]};
const hex=a=>'#'+a.map(v=>clamp(Math.round(v),0,255).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>{const A=rgb(a),B=rgb(b);return hex(A.map((v,i)=>v*(1-t)+B[i]*t))};
const mul=(a,r,g,b,o=0)=>{const A=rgb(a);return hex([A[0]*r+o*.7,A[1]*g+o*.4,A[2]*b+o*1.4])};
const rgba=(c,a)=>{const[r,g,b]=rgb(c);return`rgba(${r},${g},${b},${a})`};
/* rampe : [contour, 0 sombre … 4 clair] ; les ombres glissent vers le violet, les lumières vers le jaune */
const RAMPS={};
function ramp(c){return RAMPS[c]||(RAMPS[c]=[mul(c,.27,.19,.34,12),mul(c,.58,.47,.68,4),mul(c,.8,.71,.85),c,mix(c,'#fff0b0',.32),mix(c,'#fffbe6',.62)])}
const LX=-.52,LY=-.66,LZ=.54;
class Sculpt{
  constructor(w,h,k=1){this.k=k;this.w=Math.ceil(w*k);this.h=Math.ceil(h*k);this.cx=w/2;const n=this.w*this.h;this.id=new Uint16Array(n);this.tn=new Int8Array(n);this.rp=new Uint16Array(n);this.raw=new Array(n);this.cols=[null];this.map={};this.n=0;this.dy=0;this.dx=0}
  ri(c){return this.map[c]||(this.map[c]=this.cols.push(ramp(c))-1)}
  tone(nx,ny){const nz=Math.sqrt(Math.max(0,1-nx*nx-ny*ny)),d=nx*LX+ny*LY+nz*LZ;return d>.9?5:d>.62?4:d>.12?3:d>-.32?2:1}
  /* parcours générique : f(x,y) → [nx,ny] ou null */
  _go(x0,y0,x1,y1,c,o,f){
    if(o.m){const o2={...o,m:0};const cx=this.cx*2;this._go(x0,y0,x1,y1,c,o2,f);this._go(cx-x1,y0,cx-x0,y1,c,o2,(x,y)=>{const r=f(cx-x,y);return r&&[-r[0],r[1]]});return}
    const k=this.k,dx=this.dx,dy=this.dy,id=o.on?0:++this.n,ri=this.ri(c);
    for(let y=Math.max(0,Math.floor((y0+dy)*k)-1);y<=Math.min(this.h-1,Math.ceil((y1+dy)*k)+1);y++)for(let x=Math.max(0,Math.floor((x0+dx)*k)-1);x<=Math.min(this.w-1,Math.ceil((x1+dx)*k)+1);x++){
      const i=y*this.w+x;if(o.on&&!this.id[i])continue;if(o.under&&this.id[i])continue;
      const r=f((x+.5)/k-dx,(y+.5)/k-dy);if(!r)continue;
      if(!o.on)this.id[i]=id;
      this.rp[i]=ri;this.raw[i]=undefined;
      if(!o.on||o.lit)this.tn[i]=clamp((o.flat!=null?o.flat:this.tone(r[0],r[1]))+(o.t||0),1,5);
      else if(o.t)this.tn[i]=clamp(this.tn[i]+o.t,1,5)}
    return this}
  el(cx,cy,rx,ry,c,o={}){const a=o.rot||0,ca=Math.cos(a),sa=Math.sin(a),e=Math.max(rx,ry);
    this._go(cx-e,cy-e,cx+e,cy+e,c,o,(x,y)=>{const u=x-cx,v=y-cy,p=(u*ca+v*sa)/rx,q=(-u*sa+v*ca)/ry;if(p*p+q*q>1)return null;return[p*ca-q*sa,p*sa+q*ca]});return this}
  cap(x1,y1,r1,x2,y2,r2,c,o={}){const m=Math.max(r1,r2),dx=x2-x1,dy=y2-y1,L=dx*dx+dy*dy||1;
    this._go(Math.min(x1,x2)-m,Math.min(y1,y2)-m,Math.max(x1,x2)+m,Math.max(y1,y2)+m,c,o,(x,y)=>{const t=clamp(((x-x1)*dx+(y-y1)*dy)/L,0,1),r=r1+(r2-r1)*t,u=(x-x1-dx*t)/r,v=(y-y1-dy*t)/r;return u*u+v*v>1?null:[u,v]});return this}
  /* courbe épaisse passant par une liste de points [x,y,r] */
  tube(p,c,o={}){const q=[];for(let i=0;i<p.length-1;i++){const a=p[Math.max(0,i-1)],b=p[i],d=p[i+1],e=p[Math.min(p.length-1,i+2)];for(let j=0;j<20;j++){const t=j/20,t2=t*t,t3=t2*t;q.push([0,1,2].map(n=>.5*(2*b[n]+(d[n]-a[n])*t+(2*a[n]-5*b[n]+4*d[n]-e[n])*t2+(3*b[n]-a[n]-3*d[n]+e[n])*t3)))}}q.push(p[p.length-1]);
    let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[x,y,r]of q){x0=Math.min(x0,x-r);y0=Math.min(y0,y-r);x1=Math.max(x1,x+r);y1=Math.max(y1,y+r)}
    this._go(x0,y0,x1,y1,c,o,(x,y)=>{let bs=1,b=null;for(const[px,py,r]of q){const u=(x-px)/r,v=(y-py)/r,d=u*u+v*v;if(d<bs){bs=d;b=[u,v]}}return b});return this}
  poly(p,c,o={}){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[x,y]of p){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}
    const mx=(x0+x1)/2,my=(y0+y1)/2,hw=(x1-x0)/2||1,hh=(y1-y0)/2||1;
    this._go(x0,y0,x1,y1,c,o,(x,y)=>{let s=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[d,e]=p[j];if((b>y)!==(e>y)&&x<(d-a)*(y-b)/(e-b)+a)s=!s}return s?[(x-mx)/hw*.72,(y-my)/hh*.72]:null});return this}
  /* aplat de couleur pure posé sur le dessin (yeux, reflets) */
  dot(cx,cy,rx,ry,c,o={}){this._go2(cx,cy,rx,ry,c,o);if(o.m)this._go2(this.cx*2-cx,cy,rx,ry,c,o);return this}
  _go2(cx,cy,rx,ry,c,o){const k=this.k;cx=(cx+this.dx)*k;cy=(cy+this.dy)*k;rx=Math.max(.5,rx*k);ry=Math.max(.5,ry*k);
    for(let y=Math.max(0,Math.floor(cy-ry));y<=Math.min(this.h-1,Math.ceil(cy+ry));y++)for(let x=Math.max(0,Math.floor(cx-rx));x<=Math.min(this.w-1,Math.ceil(cx+rx));x++){const u=(x+.5-cx)/rx,v=(y+.5-cy)/ry;if(u*u+v*v<=1.02){const i=y*this.w+x;if(!this.id[i]){if(o.free)this.id[i]=++this.n;else continue}this.raw[i]=c}}}
  arc(cx,cy,rx,ry,a0,a1,c,w=.55,o={}){const n=Math.ceil(Math.max(rx,ry)*this.k*4);for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;this.dot(cx+Math.cos(a)*rx,cy+Math.sin(a)*ry,w,w,c,o)}return this}
  bake(o={}){const{w,h}=this,[c,g]=mkCanvas(w,h),im=g.createImageData(w,h),d=im.data,id=this.id;
    const put=(i,col)=>{const a=typeof col==='string'?rgb(col):col;d[i*4]=a[0];d[i*4+1]=a[1];d[i*4+2]=a[2];d[i*4+3]=255};
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;
      if(id[i]){if(this.raw[i]!==undefined){put(i,this.raw[i]);continue}
        let t=this.tn[i];const a=id[i];
        for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=w||Y>=h)continue;const b=id[Y*w+X];if(b>a){t=this.soft===2?t:this.soft?Math.max(1,t-1):0;break}}
        put(i,this.cols[this.rp[i]][t]);continue}
      if(o.line===false)continue;
      for(const[dx,dy]of[[0,1],[1,0],[-1,0],[0,-1]]){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=w||Y>=h)continue;const j=Y*w+X;if(id[j]){put(i,this.cols[this.rp[j]]?this.cols[this.rp[j]][0]:'#1d1430');break}}}
    g.putImageData(im,0,0);return c}
}
function tinted(c,col,a=1){const[o,g]=mkCanvas(c.width,c.height);g.drawImage(c,0,0);g.globalCompositeOperation='source-atop';g.globalAlpha=a;g.fillStyle=col;g.fillRect(0,0,o.width,o.height);return o}
