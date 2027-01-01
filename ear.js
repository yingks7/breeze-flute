// ---------- the ear: what note is she playing, and how well did it go? ----------
const HOP_S=.0107;                       // about 94 looks a second
// One frame of sound → {f: pitch in Hz or 0, c: how clear, r: loudness}. YIN method, tuned to the flute's range.
function makeDetector(sr){
 const W=Math.round(sr*.0215),maxL=Math.ceil(sr/236),minL=Math.floor(sr/2150),need=W+maxL+1,d=new Float32Array(maxL+2);
 const det=(x,o=0)=>{let e=0,mean=0;for(let i=0;i<W;i++)mean+=x[o+i];mean/=W;for(let i=0;i<W;i++){const v=x[o+i]-mean;e+=v*v}
  const r=Math.sqrt(e/W);if(r<.0006)return{f:0,c:0,r};
  let run=0;d[0]=1;for(let l=1;l<=maxL;l++){let s=0;for(let i=0;i<W;i++){const v=x[o+i]-x[o+i+l];s+=v*v}run+=s;d[l]=run?s*l/run:1}
  let best=-1;for(let l=minL;l<maxL;l++)if(d[l]<.16){while(l+1<maxL&&d[l+1]<d[l])l++;best=l;break}
  if(best<0){let m=1;for(let l=minL;l<maxL;l++)if(d[l]<m){m=d[l];best=l}if(m>.42)return{f:0,c:1-m,r};
   for(const q of[2,3]){const s=Math.round(best/q);if(s>minL){let b=s;for(let k=-2;k<=2;k++)if(d[s+k]<d[b])b=s+k;if(d[b]<m+.1){best=b;break}}}}
  const a=d[best-1],b=d[best],c=d[best+1],den=a-2*b+c,sh=den?Math.max(-.5,Math.min(.5,(a-c)/(2*den))):0;
  return{f:sr/(best+sh),c:1-b,r}};
 det.need=need;det.hop=Math.round(sr*HOP_S);return det}
// ---- takes the app's own sound back out of the microphone. It knows exactly what it is playing, so it learns how that
// sounds by the time it reaches the mic (delay, speaker, room) and subtracts it. Partitioned frequency-domain Kalman filter,
// which keeps its learning steady while she plays over the top.
class FFT{constructor(n){this.n=n;this.c=new Float64Array(n/2);this.s=new Float64Array(n/2);for(let i=0;i<n/2;i++){this.c[i]=Math.cos(2*Math.PI*i/n);this.s[i]=Math.sin(2*Math.PI*i/n)}this.r=new Uint32Array(n);const b=Math.log2(n);for(let i=0;i<n;i++){let x=i,y=0;for(let k=0;k<b;k++){y=y<<1|x&1;x>>=1}this.r[i]=y}}
 run(re,im,inv){const n=this.n,R=this.r,C=this.c,S=this.s;for(let i=0;i<n;i++){const j=R[i];if(j>i){let t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t}}
  for(let h=1;h<n;h<<=1){const st=n/(h<<1);for(let i=0;i<n;i+=h<<1)for(let k=0,w=0;k<h;k++,w+=st){const a=i+k,b=a+h,c=C[w],s=inv?S[w]:-S[w],xr=re[b]*c-im[b]*s,xi=re[b]*s+im[b]*c;re[b]=re[a]-xr;im[b]=im[a]-xi;re[a]+=xr;im[a]+=xi}}
  if(inv)for(let i=0;i<n;i++){re[i]/=n;im[i]/=n}}}
class Echo{constructor(N=1024,P=12){const B=N+1,mk=()=>Array.from({length:P},()=>new Float64Array(B));Object.assign(this,{N,P,B,f:new FFT(2*N),Xr:mk(),Xi:mk(),Wr:mk(),Wi:mk(),C:mk(),old:new Float64Array(N),S:new Float64Array(B).fill(1e-3),re:new Float64Array(2*N),im:new Float64Array(2*N),h:0,k:0,level:0,quiet:99});this.C.forEach(c=>c.fill(.05))}
 process(y,x){const {N,P,B,f,re,im,Xr,Xi,Wr,Wi,C,S}=this,out=new Float32Array(N);let px=0;for(let i=0;i<N;i++)px+=x[i]*x[i];this.quiet=px/N<1e-9?this.quiet+1:0;if(this.quiet>P){this.level=0;this.old.fill(0);return y}
  this.h=(this.h+P-1)%P;const H=this.h;for(let i=0;i<N;i++){re[i]=this.old[i];re[N+i]=x[i];this.old[i]=x[i]}im.fill(0);f.run(re,im);for(let b=0;b<B;b++){Xr[H][b]=re[b];Xi[H][b]=im[b]}
  const yr=new Float64Array(B),yi=new Float64Array(B),pw=new Float64Array(B);for(let p=0;p<P;p++){const j=(H+p)%P,a=Xr[j],c=Xi[j],u=Wr[p],v=Wi[p],q=C[p];for(let b=0;b<B;b++){yr[b]+=a[b]*u[b]-c[b]*v[b];yi[b]+=a[b]*v[b]+c[b]*u[b];pw[b]+=(a[b]*a[b]+c[b]*c[b])*q[b]}}
  const inv=(r,i)=>{for(let b=0;b<B;b++){re[b]=r[b];im[b]=i[b]}for(let b=1;b<N;b++){re[2*N-b]=r[b];im[2*N-b]=-i[b]}f.run(re,im,true)};
  inv(yr,yi);let e=0;for(let i=0;i<N;i++){const s=re[N+i];e+=s*s;out[i]=y[i]-s}this.level=Math.sqrt(e/N);
  for(let i=0;i<N;i++){re[i]=0;re[N+i]=out[i]}im.fill(0);f.run(re,im);const er=re.slice(0,B),ei=im.slice(0,B);
  for(let b=0;b<B;b++)S[b]=S[b]*.8+(er[b]*er[b]+ei[b]*ei[b])*.2;
  const A=.9995;for(let p=0;p<P;p++){const j=(H+p)%P,a=Xr[j],c=Xi[j],u=Wr[p],v=Wi[p],q=C[p];for(let b=0;b<B;b++){const g=q[b]/(.5*pw[b]+S[b]+1e-6),kr=a[b]*g,ki=-c[b]*g;u[b]+=kr*er[b]-ki*ei[b];v[b]+=kr*ei[b]+ki*er[b];q[b]=Math.min(1,A*Math.max(0,1-.5*g*(a[b]*a[b]+c[b]*c[b]))*q[b]+(1-A)*(u[b]*u[b]+v[b]*v[b]))+1e-9}}
  // keep each part of the filter causal, two parts at a time
  for(let n=0;n<2;n++){const p=this.k=(this.k+1)%P;inv(Wr[p],Wi[p]);for(let i=0;i<N;i++)re[N+i]=0;im.fill(0);f.run(re,im);for(let b=0;b<B;b++){Wr[p][b]=re[b];Wi[p][b]=im[b]}}
  return out}}
// Chops a live stream of samples into frames.
class Stream{constructor(sr){this.sr=sr;this.det=makeDetector(sr);this.buf=new Float32Array(this.det.need*4);this.n=0;this.pos=0;this.gate=.004}
 push(x,cb){let off=0;while(off<x.length){const k=Math.min(x.length-off,this.buf.length-this.n);this.buf.set(x.subarray(off,off+k),this.n);this.n+=k;off+=k;
   let o=0;while(this.n-o>=this.det.need){const q=this.det(this.buf,o),on=q.f&&q.r>Math.max(this.gate,(this.floor||0));cb({t:(this.pos+o+this.det.need*.4)/this.sr,m:on?69+12*Math.log2(q.f/440):null,r:q.r,c:q.c});o+=this.det.hop}
   if(o){this.buf.copyWithin(0,o,this.n);this.n-=o;this.pos+=o}}}}
const med=a=>{if(!a.length)return 0;const s=[...a].sort((x,y)=>x-y);return s[s.length>>1]};
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
// A flute warms up and sits a little sharp or flat. Find that, and judge notes against her own flute.
function tuningOf(fr){let s=0,c=0,n=0;for(const f of fr)if(f.m!=null){const a=(f.m-Math.round(f.m))*2*Math.PI;s+=Math.sin(a);c+=Math.cos(a);n++}return n<20?0:clamp(Math.atan2(s,c)/(2*Math.PI),-.45,.45)}
// ---- how cleanly did she get from one note to the next? lastA/firstB are times of the last and first good frames
function linkOf(fr,a,b,t0,t1,off){let la=null,fb=null;for(const f of fr){if(f.t<t0)continue;if(f.t>t1)break;if(f.m==null)continue;const m=f.m-off;
   if(fb==null&&Math.abs(m-a)<.55)la=f.t;else if(Math.abs(m-b)<.55){if(la!=null&&fb==null)fb=f.t}}
 if(la==null||fb==null)return null;
 // the last A before the first lasting B
 let run=0,start=null;for(const f of fr){if(f.t<=la||f.t>t1)continue;if(f.m!=null&&Math.abs(f.m-off-b)<.55){if(!run)start=f.t;if(++run>=4)break}else run=0}
 if(run>=4)fb=start;let st=0,sl=0;for(const f of fr)if(f.t>la&&f.t<fb){if(f.m==null)sl++;else st++}
 return{gap:Math.max(0,fb-la-HOP_S),stray:st*HOP_S,silent:sl*HOP_S}}
const linkScore=l=>clamp(1-(l.gap-.07)/.22);
// ---- graded performance in time. targets: {s,e,midi,link,k}
function gradeTimed(fr,tg,beat){const off=tuningOf(fr),voiced=fr.filter(f=>f.m!=null);
 if(voiced.length<Math.max(12,fr.length*.04))return{silent:true,score:0,stars:0,per:tg.map(()=>({st:'miss'})),parts:{notes:0,time:0,flow:null},links:[],off:0,lag:0};
 const near=(m,t)=>Math.abs(m-off-t)<.55;
 // phone and player delay: one shift for the whole take
 let bd=0,bs=-1;for(let d=-.08;d<=.32;d+=.02){let s=0,j=0;for(const f of voiced){const t=f.t-d;while(j<tg.length-1&&t>=tg[j+1].s)j++;const g=tg[j];if(t>=g.s&&t<g.e&&near(f.m,g.midi))s++}s*=1-Math.abs(d-.06)*.25;if(s>bs){bs=s;bd=d}}
 const per=tg.map(g=>{const s=g.s+bd,e=g.e+bd,D=e-s,a=s+Math.min(.1,D*.28),z=e-Math.min(.08,D*.22);let n=0,h=0,lo=0,hi=0,ot={},un=0;
   for(const f of fr){if(f.t<a)continue;if(f.t>z)break;n++;if(f.m==null){un++;continue}const m=f.m-off;if(near(f.m,g.midi))h++;else if(near(f.m,g.midi-12))lo++;else if(near(f.m,g.midi+12)||near(f.m,g.midi+19))hi++;else{const q=Math.round(m);ot[q]=(ot[q]||0)+1}}
   n=n||1;const q={hit:h/n,rest:un/n};q.st=h/n>=.5?'good':h/n>=.22?'rough':lo/n>.35?'low':hi/n>.35?'high':un/n>.6?'quiet':'miss';const w=Object.entries(ot).sort((x,y)=>y[1]-x[1])[0];if(q.st==='miss'&&w&&w[1]/n>.3)q.got=+w[0];
   let run=0,on=null;for(const f of fr){if(f.t<s-Math.min(.35,D*.6))continue;if(f.t>e)break;if(f.m!=null&&near(f.m,g.midi)){if(!run)on=f.t;if(++run>=3)break}else run=0}
   q.on=run>=3?on:null;q.dev=q.on==null?null:q.on-s;return q});
 tg.forEach((g,i)=>{if(i&&tg[i-1].midi===g.midi)per[i].dev=null});
 const links=[];tg.forEach((g,i)=>{const h=tg[i+1];if(!g.link||!h)return;const A=per[i],B=per[i+1];if(!/good|rough/.test(A.st)||!/good|rough/.test(B.st))return;const l=linkOf(fr,g.midi,h.midi,g.s+bd+(g.e-g.s)*.3,h.s+bd+Math.min(.5,(h.e-h.s)*.8),off);if(l){l.a=g.midi;l.b=h.midi;l.k=i;l.q=linkScore(l);links.push(l);if(l.q<.4)B.bump=true}});
 const val={good:1,rough:.6,low:.45,high:.45,quiet:0,miss:0},notes=per.reduce((s,p)=>s+val[p.st],0)/per.length;
 const dv=per.filter(p=>p.dev!=null&&val[p.st]>=.6).map(p=>p.dev),c=med(dv),tol=Math.max(.06,Math.min(.11,beat*.14));
 const time=dv.length>2?dv.reduce((s,d)=>s+clamp(1-(Math.abs(d-c)-tol)/(tol*1.7)),0)/dv.length:null,drift=dv.length>5?med(dv.slice(-Math.ceil(dv.length/3)))-med(dv.slice(0,Math.ceil(dv.length/3))):0;
 per.forEach(p=>{if(p.dev!=null&&Math.abs(p.dev-c)>tol*2)p.late=p.dev>c?1:-1});
 const flow=links.length>1?links.reduce((s,l)=>s+l.q,0)/links.length:null;
 return finish({per,links,off,lag:bd,drift,parts:{notes,time,flow}})}
// ---- graded at her own pace, from what the follower collected
function gradeFree(fr,tg,hits){const off=tuningOf(fr),links=[],per=tg.map((g,i)=>{const h=hits[i];return{st:!h||h.skip?'miss':h.wrong>1?'rough':'good',got:h&&h.got}});
 tg.forEach((g,i)=>{const h=tg[i+1],A=hits[i],B=hits[i+1];if(!g.link||!h||!A||!B||A.skip||B.skip)return;const l=linkOf(fr,g.midi,h.midi,A.t-.05,B.t+.08,off);if(l){l.a=g.midi;l.b=h.midi;l.k=i;l.q=linkScore(l);links.push(l);if(l.q<.4)per[i+1].bump=true}});
 const notes=per.reduce((s,p)=>s+(p.st==='good'?1:p.st==='rough'?.6:0),0)/per.length,flow=links.length>1?links.reduce((s,l)=>s+l.q,0)/links.length:null;
 return finish({per,links,off,lag:0,drift:0,parts:{notes,time:null,flow}})}
function finish(r){const {notes,time,flow}=r.parts;let w=.55,s=notes*.55;if(time!=null){s+=time*.2;w+=.2}if(flow!=null){s+=flow*.25;w+=.25}s/=w;s=Math.min(s,notes+.03);r.score=s;r.stars=s>=.86?3:s>=.7?2:s>=.45?1:0;
 const by={};r.links.forEach(l=>{const k=l.a+'-'+l.b,o=by[k]=by[k]||{a:l.a,b:l.b,q:0,n:0};o.q+=l.q;o.n++});r.worst=Object.values(by).map(o=>({...o,q:o.q/o.n})).filter(o=>o.q<.6).sort((x,y)=>x.q-y.q)[0]||null;return r}
// ---- follows her through a phrase at any speed
class Follower{constructor(tg,ev={}){this.tg=tg;this.ev=ev;this.i=0;this.run=0;this.hits=[];this.fr=[];this.wr=0;this.wn=null;this.wrongs=0;this.got=null;this.re=true;this.peak=0;this.t0=null;this.lastT=0}
 get done(){return this.i>=this.tg.length}
 push(f){if(this.done)return;this.fr.push(f);this.lastT=f.t;const g=this.tg[this.i],off=this.fr.length>200&&this.fr.length%50===0?(this.off=tuningOf(this.fr)):(this.off||0);
  // a repeated note needs a fresh start: a gap, or a dip then a rise in loudness
  if(!this.re){if(f.m==null)this.gapN=(this.gapN||0)+1;else{if(this.gapN>=2)this.re=true;this.gapN=0}
   if(f.m!=null){this.peak=Math.max(this.peak*.995,f.r);if(f.r<this.peak*.62)this.dip=true;if(this.dip&&f.r>this.peak*.75){this.re=true;this.dip=false}}
   if(f.t-this.hits[this.i-1].t>Math.max(.5,(this.hold||.6)*1.35))this.re=true;   // soft tonguing: trust her
   if(!this.re)return}
  if(f.m==null){this.run=0;this.wr=Math.max(0,this.wr-1);return}
  const m=f.m-off;
  if(Math.abs(m-g.midi)<.55){if(!this.run)this.at=f.t;if(++this.run>=(g.sec<.2?3:4))this.hit({t:this.at,wrong:this.wrongs,got:this.got})}
  else{this.run=0;const q=Math.round(m);if(this.i&&(q===this.tg[this.i-1].midi||this.hits[this.i-1].oct&&g.midi!==this.tg[this.i-1].midi&&q===this.hits[this.i-1].got)){this.wr=0;return}
   if(q===this.wn)this.wr++;else{this.wn=q;this.wr=1;this.wst=f.t}
   const nx=this.tg[this.i+1];
   if(this.wr===9){if(nx&&q===nx.midi&&this.segs){this.hit({t:this.wst,skip:true,wrong:2,got:this.segs});this.hit({t:this.wst,wrong:0});return}this.segs=q}   // she played a different note and carried on: go with her
   if(this.wr===20){this.wrongs++;this.got=q;this.ev.wrong&&this.ev.wrong(this.i,q,g.midi)}
   if(this.wr===110&&Math.abs(q-g.midi)===12)this.hit({t:this.wst,wrong:2,got:q,oct:q<g.midi?-1:1})}}
 hit(h){this.hits[this.i]=h;const g=this.tg[this.i];this.i++;const nx=this.tg[this.i];this.re=!(nx&&nx.midi===g.midi);this.peak=0;this.dip=false;this.gapN=0;this.hold=g.sec;this.run=0;this.wr=0;this.wn=null;this.wrongs=0;this.got=null;this.segs=null;this.ev.hit&&this.ev.hit(this.i-1,h);if(this.done&&this.ev.done)this.ev.done()}
 skip(){if(!this.done)this.hit({t:this.lastT,skip:true,wrong:9})}}
// ---- to and fro between two notes
class Linker{constructor(a,b,ev){Object.assign(this,{a,b,ev,cur:null,run:0,cand:null,last:null,fr:[],log:[]})}
 push(f){this.fr.push(f);if(this.fr.length>400)this.fr.splice(0,200);if(f.m==null){if(this.last&&f.t-this.last>.7){this.cur=null}this.run=0;return}
  const w=Math.abs(f.m-this.a)<.6?this.a:Math.abs(f.m-this.b)<.6?this.b:null;if(w==null){this.run=0;if(Math.abs(f.m-this.a+12)<.6||Math.abs(f.m-this.b+12)<.6)this.low=(this.low||0)+1;return}
  if(w===this.cur){this.last=f.t;this.run=0;return}
  if(this.cand!==w){this.cand=w;this.run=0}if(!this.run)this.st=f.t;
  if(++this.run>=6){if(this.cur!=null){const gap=Math.max(0,this.st-this.last-HOP_S),l={a:this.cur,b:w,gap,q:linkScore({gap})};this.log.push(l);this.ev(l)}else this.ev(null);this.cur=w;this.last=f.t;this.run=0}}}
// ---- holding one note still
class Holder{constructor(midi){this.midi=midi;this.best=0;this.t=null;this.ms=[];this.bad=0;this.len=0;this.slips=0}
 push(f){const ok=f.m!=null&&Math.abs(f.m-this.midi)<.6;if(ok){if(this.t==null){this.t=f.t;this.ms=[]}this.ms.push(f.m);this.bad=0;this.len=f.t-this.t;this.best=Math.max(this.best,this.len)}
  else if(this.t!=null&&++this.bad>9){this.t=null;this.len=0;this.slips++}}
 get wobble(){const a=this.ms.slice(-90);if(a.length<20)return 0;const c=med(a);return Math.sqrt(a.reduce((s,x)=>s+(x-c)**2,0)/a.length)*100}}
// ---- what did she just make up? frames → [{m, t, e}], splitting re-tongued notes. lo..hi keeps the band out
function notesOf(fr,lo,hi,off=0){const v=fr.filter(f=>f.m!=null&&f.m-off>lo-.6&&f.m-off<hi+.6).map(f=>f.r).sort((a,b)=>a-b);if(v.length<8)return[];const floor=v[v.length*.9|0]*.22,out=[];let n=null,cand=null,c=0,un=0,pk=0,dip=false;
 const end=()=>{if(n&&n.e-n.t>.05)out.push(n);n=null};
 for(const f of fr){const m=f.m==null?null:f.m-off,ok=m!=null&&m>lo-.6&&m<hi+.6&&f.r>floor,q=ok?Math.round(m):null;
  if(!ok){if(++un>=3)end();cand=null;c=0;continue}un=0;
  if(n&&q===n.m){n.e=f.t;cand=null;c=0;if(f.r<pk*.5)dip=true;pk=Math.max(pk*.992,f.r);if(dip&&f.r>pk*.8){const t=f.t;end();n={m:q,t,e:t};dip=false}continue}
  if(cand!==q){cand=q;c=1;n||(pk=0)}else c++;
  if(c>=4){const t=f.t-3*HOP_S;end();n={m:q,t,e:f.t};pk=f.r;dip=false;cand=null;c=0}}
 end();return out}
// her copy of a lick against the original: right note, started at the right moment
function matchLick(ns,tg,beat){let best={score:0,lag:.08,hits:0};if(!ns.length)return best;for(let d=-.1;d<=.36;d+=.02){const used=new Set;let h=0;for(const g of tg){let bi=-1,bd=beat*.36;ns.forEach((n,i)=>{const x=Math.abs(n.t-d-g.s);if(!used.has(i)&&n.m===g.midi&&x<bd){bd=x;bi=i}});if(bi>=0){used.add(bi);h+=1-bd/beat*.3}}h-=Math.abs(d-.08)*.3;const sc=h/Math.max(tg.length,ns.length*.8);if(sc>best.score)best={score:sc,lag:d,hits:used.size}}return best}
if(typeof module!=='undefined')module.exports={Echo,makeDetector,Stream,gradeTimed,gradeFree,Follower,Linker,Holder,linkOf,tuningOf,HOP_S,notesOf,matchLick};
