// ---------- the ear: hears drum hits and works out which drum each one was ----------
// 1) spot each hit from sudden jumps in the sound, 2) take a 40 ms snapshot, 3) find the smallest set of drums whose "sound prints" add up to it.
function fft(re,im){const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t}}
 for(let l=2;l<=n;l<<=1){const a=-2*Math.PI/l,wr=Math.cos(a),wi=Math.sin(a);for(let i=0;i<n;i+=l){let cr=1,ci=0;for(let k=0;k<l/2;k++){const p=i+k,q=p+l/2,xr=re[q]*cr-im[q]*ci,xi=re[q]*ci+im[q]*cr;re[q]=re[p]-xr;im[q]=im[p]-xi;re[p]+=xr;im[p]+=xi;const t=cr*wr-ci*wi;ci=cr*wi+ci*wr;cr=t}}}}
const NB=34,F0=35,F1=15000;
function bandMap(sr,n){const m=new Int16Array(n/2).fill(-1);for(let k=1;k<n/2;k++){const f=k*sr/n;if(f<F0||f>F1)continue;m[k]=Math.min(NB-1,Math.floor(NB*Math.log(f/F0)/Math.log(F1/F0)))}return m}
if(typeof EARNET==='undefined'&&typeof require!=='undefined')globalThis.EARNET=require('./earnet.js');
const NV=['K','S','H','T1','T3','R','C'];
// three small convolution layers over the last 15 frames; answers for the frame four back
class Spotter{constructor(){this.L=[['c1',1],['c2',2],['c3',4]].map(([k,d])=>({w:Float32Array.from(EARNET[k+'.weight'].d),b:EARNET[k+'.bias'].d,o:EARNET[k+'.weight'].s[0],i:EARNET[k+'.weight'].s[1],d,h:[]}));this.w=EARNET['o.weight'].d;this.b=EARNET['o.bias'].d;this.p=[]}
 step(x){const p=this.p;let v=new Float32Array(NB*2);const q=p.length>1?p[p.length-2]:null;for(let b=0;b<NB;b++){v[b]=x[b]*.25;v[NB+b]=q?Math.max(0,x[b]-q[b])*.7:0}p.push(x);if(p.length>3)p.shift();
  for(const l of this.L){const h=l.h;h.push(v);const n=l.d*2+1;if(h.length>n)h.shift();if(h.length<n)return null;const o=new Float32Array(l.o),c=[h[0],h[l.d],h[2*l.d]];for(let a=0;a<l.o;a++){let s=l.b[a],z=a*l.i*3;for(let i=0;i<l.i;i++,z+=3)s+=l.w[z]*c[0][i]+l.w[z+1]*c[1][i]+l.w[z+2]*c[2][i];o[a]=s>0?s:0}v=o}
  const r=new Float32Array(8),m=v.length;for(let a=0;a<8;a++){let s=this.b[a];for(let i=0;i<m;i++)s+=this.w[a*m+i]*v[i];r[a]=s}return r}}
class Ear{
 constructor(sr){this.sr=sr;this.prints={};this.N=1<<Math.round(Math.log2(.023*sr));this.hop=this.N>>2;this.M=this.N*2;
  this.w=Float32Array.from({length:this.N},(_,i)=>.5-.5*Math.cos(2*Math.PI*(i+.5)/this.N));
  const at=Math.round(.0015*sr);this.w2=Float32Array.from({length:this.M},(_,i)=>i<at?i/at:.5+.5*Math.cos(Math.PI*(i-at)/(this.M-at)));
  this.b1=bandMap(sr,this.N);this.b2=bandMap(sr,this.M);this.re=new Float32Array(this.M);this.im=new Float32Array(this.M);this.r1=new Float32Array(this.N);this.i1=new Float32Array(this.N);this.reset()}
 reset(){this.L=this.sr*4;this.L=1<<Math.ceil(Math.log2(this.L));this.buf=new Float32Array(this.L);this.pos=0;this.fr=0;this.hist=[];this.flux=[];this.pend=[];this.last=-1;this.fx={};this.prev=-1e9;this.ref=this.ref||1e-3;this.pk=0;this.floor=1e-7;this.auto=!this.keys||!this.keys.length;this.spot=new Spotter();this.R=[];this.env=0}
 at(i){return i<0?0:this.buf[i&(this.L-1)]}
 bands(start,pow){const M=this.M,re=this.re,im=this.im,w=this.w2;for(let i=0;i<M;i++){re[i]=this.at(start+i)*w[i];im[i]=0}fft(re,im);const o=new Float32Array(NB);for(let k=1;k<M/2;k++){const b=this.b2[k];if(b>=0)o[b]+=re[k]*re[k]+im[k]*im[k]}for(let b=0;b<NB;b++)o[b]/=M;return o}
 // feed sound in; returns finished hits [{t, v:{S:level,...}}], t in seconds since the stream began
 push(x){for(let i=0;i<x.length;i++)this.buf[(this.pos+i)&(this.L-1)]=x[i];this.pos+=x.length;const out=[];
  while(this.fr*this.hop+this.N<=this.pos){this.frame(this.fr*this.hop);this.fr++}
  while(this.pend.length&&this.pos>=this.pend[0]+this.M){const o=this.pend.shift(),h=this.print(o);if(h){const v=this.name(h);if(v)out.push({t:o/this.sr,v,lv:h.e,x:h})}}
  return out}
 frame(s){const N=this.N,re=this.r1,im=this.i1;let e=0;for(let i=0;i<N;i++){const v=this.at(s+i);e+=v*v;re[i]=v*this.w[i];im[i]=0}this.env=Math.sqrt(e/N);fft(re,im);const o=new Float32Array(NB);for(let k=1;k<N/2;k++){const b=this.b1[k];if(b>=0)o[b]+=re[k]*re[k]+im[k]*im[k]}
  if(this.auto){let q=0;for(let b=0;b<NB;b++)q+=o[b];q/=N*NB;this.pk=Math.max(this.pk*.9995,q);this.ref=Math.max(this.pk*.3,this.floor)}
  const g=300/(N*this.ref);for(let b=0;b<NB;b++)o[b]=Math.log1p(o[b]*g);
  const r=this.spot.step(o),R=this.R;R.push(r);if(R.length>3)R.shift();if(R.length<3||!R[0]||!R[1]||!R[2])return;
  const v=R[1][7];if(v<this.sens||R[0][7]>v||R[2][7]>=v)return;
  const at=(this.fr-1-4)*this.hop+(N>>1),on=this.sharp(at-2*this.hop,at+Math.round(1.6*this.hop));if(on-this.last<.03*this.sr){if(v>this.lastv&&this.pend.length&&this.pend[this.pend.length-1]===this.last){this.pend.pop();delete this.fx[this.last]}else return}
  const V={};NV.forEach((k,i)=>V[k]=Math.max(R[0][i],R[1][i],R[2][i]));this.last=on;this.lastv=v;this.pend.push(on);this.fx[on]={v,V}}
 // exact start: where a fast energy follower jumps the most
 sharp(a,b){const q=Math.max(8,Math.round(.0012*this.sr));let best=0,at=a;const E=[];for(let i=a-4*q;i<b;i+=q>>1){let e=0;for(let j=0;j<q;j++){const d=this.at(i+j)-.7*this.at(i+j-1);e+=d*d}E.push(Math.log(e/q+this.ref*2e-4))}
  for(let i=6;i<E.length;i++){const d=E[i]-Math.min(E[i-2],E[i-4],E[i-6]);if(d>best){best=d;at=a-4*q+i*(q>>1)}}return Math.round(at)}
 print(o){const fx=this.fx[o];delete this.fx[o];const s=o-Math.round(.002*this.sr),f=this.bands(s),p=this.bands(s-this.M-Math.round(.001*this.sr)+Math.round(this.M*this.ov));let e=0;const a=new Float32Array(NB);for(let b=0;b<NB;b++){a[b]=Math.max(0,f[b]-p[b]*.5);e+=a[b]}return{f,p,a,e,fx,o}}
 // learn: hits = [{f,a,e}] for one drum
 static learn(h){const s=[...h].sort((x,y)=>x.e-y.e),k=s.length>=5?3:s.length>=2?2:1,t=[];for(let c=0;c<k;c++){const g=s.slice(Math.floor(c*s.length/k),Math.floor((c+1)*s.length/k)),o=new Array(NB).fill(0);for(const x of g)for(let b=0;b<NB;b++)o[b]+=x.a[b]/x.e/g.length;t.push(o.map(v=>+(v+1e-6).toFixed(7)))}
  return{t,mid:s[s.length>>1].e,min:s[0].e,max:s[s.length-1].e}}
 setPrints(P){this.prints=P;this.keys=Object.keys(P).filter(k=>k!=='x');const m=this.keys.map(k=>P[k].mid).sort((a,b)=>a-b);if(m.length)this.ref=m[m.length>>1]/NB;this.auto=!m.length;this.sets=[];const hands=this.keys.filter(k=>k!=='K'&&k!=='x'),H=[[]];hands.forEach((a,i)=>{H.push([a]);hands.slice(i+1).forEach(b=>H.push([a,b]))});for(const h of H){if(h.length)this.sets.push(h);if(P.K)this.sets.push(['K',...h])}}
 fit(x,ks,it){const T=[];for(const k of ks)for(const t of this.prints[k].t)T.push({k,t,g:x.e/ks.length/this.prints[k].t.length});const f=x.f,p=x.p,m=new Float32Array(NB),fl=x.fl;
  for(let n=0;n<=it;n++){for(let b=0;b<NB;b++){let s=p[b]*this.tail+fl;for(const q of T)s+=q.g*q.t[b];m[b]=s}if(n===it)break;for(const q of T){let u=0,d=0;for(let b=0;b<NB;b++){const r=1/m[b],z=Math.sqrt(r);u+=q.t[b]*f[b]*r*z;d+=q.t[b]*z}q.g*=Math.pow(u/d,.8)}}
  let D=0;for(let b=0;b<NB;b++){const r=(f[b]+fl)/m[b],l=Math.log(r);D+=l*l}D/=NB;const v={};for(const q of T)v[q.k]=(v[q.k]||0)+q.g;return{D,v}}
 name(x){if(!this.keys||!this.keys.length){const V=x.fx&&x.fx.V;if(!V)return{};const o={};let top='S';for(const k of NV){if(V[k]>V[top])top=k;if(V[k]>.3)o[k]=1}if(!Object.keys(o).length)o[top]=1;const g=Object.keys(o).filter(k=>k!=='K').sort((a,b)=>V[b]-V[a]);for(const k of g.slice(2))delete o[k];for(const k in o)o[k]=x.e/(this.ref*NB);return o}x.fl=Math.max(x.e*2e-5,this.ref*2e-4);let best=null;
  if(x.e<this.gate*this.ref*NB)return null;
  for(const ks of this.sets){const r=this.fit(x,ks,10);let c=r.D+this.pen*ks.length;if(x.fx&&this.prior)for(const k of this.keys){const l=x.fx.V[k==='T2'?'T1':k];if(l!==undefined)c+=this.prior*Math.log1p(Math.exp(ks.includes(k)?-l:l))}for(const k of ks){const P=this.prints[k],rel=r.v[k]/P.mid,sh=r.v[k]/x.e;if(rel<(P.min/P.mid)*.12||sh<.002)c+=3}if(!best||c<best.c)best={c,ks,r}}
  // leave the click out
  if(this.prints.x){const r=this.fit(x,['x'],10);if(r.D+this.pen*.5<best.c)return null}
  this.why=best.c;const o={};for(const k of best.ks)o[k]=best.r.v[k]/this.prints[k].mid;return o}
}
Object.assign(Ear.prototype,{ov:0,sens:-.3,pen:.12,gate:.004,tail:.35,prior:.25});
if(typeof module!=='undefined')module.exports={Ear,NB,fft};
