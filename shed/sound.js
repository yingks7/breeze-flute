// ---------- sound: the kit, the click, the band, and the microphone ----------
const Snd={on:false,buf:{},ctx:null,live:[],chokes:[],rr:0,
 init(){if(!this.ctx){const C=window.AudioContext||window.webkitAudioContext;this.ctx=new C({latencyHint:'interactive'});const c=this.ctx;this.out=c.createDynamicsCompressor();this.out.threshold.value=-8;this.out.ratio.value=4;this.out.connect(c.destination);this.kit=c.createGain();this.kit.connect(this.out);this.band=c.createGain();this.band.gain.value=.5;this.band.connect(this.out);
   const n=c.createBuffer(1,c.sampleRate*.9,c.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3.2);const r=c.createConvolver();r.buffer=n;const g=c.createGain();g.gain.value=.07;this.kit.connect(r);r.connect(g);g.connect(this.out);
   c.onstatechange=()=>{if(c.state!=='running'&&this.on)c.resume().catch(()=>{})}}
  this.session();return this.ctx},
 // without this an iPad with the silent switch on plays nothing
 wake(){this.init();if(this.ctx.state!=='running')this.ctx.resume().catch(()=>{});if(!navigator.audioSession){if(!this.el){const a=this.el=document.createElement('audio');a.src=quietClip();a.loop=true;a.setAttribute('playsinline','');a.disableRemotePlayback=true}const p=this.el.play();p&&p.catch(()=>{})}},
 session(){try{navigator.audioSession.type=Mic.on?'play-and-record':'playback'}catch(e){}},
 load(){return this.ld||(this.ld=(async()=>{const r=await fetch('sounds.json');if(!r.ok)throw Error('sounds');const j=await r.json();this.init();await Promise.all(Object.keys(j).map(async k=>{const a=Uint8Array.from(atob(j[k]),c=>c.charCodeAt(0)).buffer;const b=await new Promise((y,n)=>{const p=this.ctx.decodeAudioData(a,y,n);p&&p.catch&&p.catch(n)});
   const d=b.getChannelData(0);let m=0;for(let i=0;i<d.length;i++)m=Math.max(m,Math.abs(d[i]));let i=0;while(i<d.length&&Math.abs(d[i])<m*.04)i++;b.at=Math.max(0,i/b.sampleRate-.0008);this.buf[k]=b}));this.ready=true})().catch(e=>{this.ld=null;throw e}))},
 raw(k,t,g,rate=1,to=this.kit,max){const b=this.buf[k];if(!b)return;const c=this.ctx,s=c.createBufferSource(),v=c.createGain();s.buffer=b;s.playbackRate.value=rate;v.gain.value=g;s.connect(v);v.connect(to);t=Math.max(t,c.currentTime);s.start(t,b.at);if(max){v.gain.setValueAtTime(g,t+max);v.gain.exponentialRampToValueAtTime(.0008,t+max+.09);s.stop(t+max+.1)}const o={s,v,t};this.live.push(o);s.onended=()=>{const i=this.live.indexOf(o);if(i>=0)this.live.splice(i,1)};return o},
 drum(x,t,g=1){const v=V(x),d=D(x),r=this.rr++%2;if(v==='H'||v==='F'||v==='O')for(const o of this.chokes.splice(0))if(o.t<t){try{o.v.gain.setTargetAtTime(.0001,t,.018)}catch(e){}}
  let o;switch(v){case'K':o=this.raw(['K0','K1',r?'K2':'K3'][d],t,g*[.8,.95,1][d]);break;case'S':o=this.raw([r?'S0':'S1',r?'S2':'S3',r?'S4':'S5'][d],t,g*[1.25,1,1][d]);break;case'X':o=this.raw('X1',t,g*(d?1.1:.6));break;case'H':o=this.raw(['H0',r?'H1':'H2','H3'][d],t,g*1.15);break;
   case'O':o=this.raw('O1',t,g);o&&this.chokes.push(o);break;case'F':o=this.raw('F1',t,g*.9);break;case'T1':o=this.raw(d===2?'T2':'T1',t,g*(d?1:.45),1.14);break;case'T2':o=this.raw(d===2?'T2':'T1',t,g*(d?1:.45),.9);break;case'T3':o=this.raw(d===2?'L2':'L1',t,g*(d?1:.45));break;
   case'R':o=this.raw(d===2?'R2':'R1',t,g*1.1);break;case'B':o=this.raw('B1',t,g*(d?.9:.5));break;case'C':o=this.raw(d===2?'C2':'C1',t,g*.85);break}return o},
 tick(t,hi,g=1){const c=this.ctx,o=c.createOscillator(),v=c.createGain();o.frequency.value=hi?1900:1420;o.type='triangle';v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(.42*g*(hi?1:.75),t+.002);v.gain.exponentialRampToValueAtTime(.0005,t+.05);o.connect(v);v.connect(this.out);o.start(t);o.stop(t+.06);const q={s:o,v,t};this.live.push(q);o.onended=()=>{const i=this.live.indexOf(q);if(i>=0)this.live.splice(i,1)}},
 tone(k,m,t,d,g){const S=k==='e'?[48,52,56,60,64,68,72,76,80]:[28,32,36,40,44,48,52],n=S.reduce((a,b)=>Math.abs(b-m)<Math.abs(a-m)?b:a);this.raw(k+n,t,g,2**((m-n)/12),this.band,d)},
 hush(){for(const o of this.live.splice(0)){try{o.v.gain.cancelScheduledValues(0);o.v.gain.setTargetAtTime(0,this.ctx.currentTime,.012);o.s.stop(this.ctx.currentTime+.08)}catch(e){}}this.chokes=[]}};
function quietClip(){const n=4000,b=new Uint8Array(44+n),v=new DataView(b.buffer),w=(o,s)=>[...s].forEach((c,i)=>b[o+i]=c.charCodeAt(0));w(0,'RIFF');v.setUint32(4,36+n,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,'data');v.setUint32(40,n,true);b.fill(128,44);let s='';for(const x of b)s+=String.fromCharCode(x);return'data:audio/wav;base64,'+btoa(s)}

// every hit of a pattern with its time in quarters, swing and drag included
function eventsOf(p){const o=[],sp=60/(p.bpm||100);slots(p).forEach((s,i)=>{let t=s.t;if(p.swing&&s.n===4&&s.i%2)t+=s.d*p.swing;for(const x of s.h){const l=p.lag&&p.lag[V(x)]?p.lag[V(x)]/1000/sp:0;o.push({t:Math.max(0,t+(D(x)===0?0:l)),x,i})}});return o}

// ---------- the band: four-bar loops. Chords and bass in quarters. ----------
const CH=(a,b,v=.5)=>a.map(t=>[t,...b]);
const BANDS=[
{id:'church',name:'Church',e:[[0,1.4,56,60,63,67],[1.75,.5,56,60,63,67],[3.5,.4,55,58,62,65],[4,1.4,55,58,64,70],[6.5,.9,55,58,64,70],[8,1.4,56,60,63,67],[9.75,.5,56,60,63,67],[11.5,.4,58,61,65,68],[12,1.8,58,61,65,68],[14.5,.4,58,61,65,68],[15.5,.4,57,60,63,67]],b:[[0,.7,37],[1.5,.4,37],[1.75,.5,44],[3.5,.4,38],[4,.7,36],[5.5,.4,43],[6.5,.9,36],[8,.7,41],[9.5,.4,41],[9.75,.5,36],[11.5,.4,39],[12,.9,39],[13.5,.4,46],[14,.4,39],[15,.4,38],[15.5,.4,36]]},
{id:'fusion',name:'Fusion',e:[[0,.3,55,59,62,66],[1.5,.3,55,59,62,66],[2.75,.9,57,61,64,67],[6.5,.3,55,59,62,66],[7.25,.5,57,61,64,67],[8,.3,55,59,62,66],[9.5,.3,55,59,62,66],[10.75,.9,57,61,64,67],[13,.3,60,64,67,71],[14,.3,59,62,66,69],[15,.5,57,60,64,67]],b:[[0,.4,28],[.75,.2,40],[1.5,.3,38],[2.25,.2,35],[2.75,.7,33],[4,.4,28],[4.75,.2,40],[5.5,.3,35],[6.5,.3,38],[7.25,.5,33],[8,.4,28],[8.75,.2,40],[9.5,.3,38],[10.25,.2,35],[10.75,.7,33],[13,.4,36],[14,.4,35],[15,.6,33]]},
{id:'latin',name:'Latin',e:[[0,.4,55,60,64,67],[1.5,.4,55,60,64,67],[2.5,.9,55,60,64,67],[4.5,.4,54,60,64,69],[5.5,.4,54,60,64,69],[7,.6,54,60,64,69],[8,.4,54,59,62,66],[9.5,.4,54,59,62,66],[10.5,.9,54,59,62,66],[12.5,.4,55,59,64,67],[13.5,.4,55,59,64,67],[15,.6,55,59,63,66]],b:[[0,.9,33],[1.5,.4,40],[2,.9,40],[3.5,.4,33],[4,.9,38],[5.5,.4,45],[6,.9,45],[7.5,.4,38],[8,.9,31],[9.5,.4,38],[10,.9,38],[11.5,.4,31],[12,.9,36],[13.5,.4,43],[14,.9,35],[15.5,.4,40]]},
{id:'slow',name:'Neo soul',e:[[0,2.6,58,62,65,69],[3.75,.5,57,60,63,67],[4,2.6,55,58,62,67],[8,2.6,55,58,62,63],[11.5,.4,57,60,63,67],[12,1.4,54,60,65,69],[14,1.4,54,60,63,68]],b:[[0,.9,31],[1.75,.4,31],[2.5,.9,38],[3.75,.4,41],[4,.9,39],[6.25,.4,39],[6.75,.9,34],[8,.9,36],[9.75,.4,36],[10.5,.9,43],[12,.9,38],[13.5,.4,45],[14,.9,38],[15.5,.4,33]]}];

// plays anything that can say what happens between two moments
const Play={id:0,timer:null,
 // o: {t0, bpm, pat, loop, click, band, from:quarters, end:quarters, onEnd, drums:bool}
 start(o){this.stop();Snd.wake();const c=Snd.ctx,me=++this.id,sp=60/o.bpm,T0=o.t0||c.currentTime+.12;let q=-1e-6;const E=o.pat?eventsOf({...o.pat,bpm:o.bpm}):[],L=o.pat?lenOf(o.pat):4,bar=o.pat?o.pat.bar:4,B=o.band&&BANDS.find(b=>b.id===o.band),end=o.end||(o.loop?1e9:L);Snd.on=true;
  const st={t0:T0,sp,L,o};this.now=st;const win=(lo,hi,ev,len,f)=>{for(let k=Math.max(0,Math.floor(lo/len));k*len<hi;k++)for(const e of ev){const t=(e.t!==undefined?e.t:e[0])+k*len;if(t>lo&&t<=hi&&t<end-1e-4)f(e,t,k)}};
  const beats=[];if(bar%1===0)for(let i=0;i<bar;i++)beats.push({t:i,hi:!i});else for(let i=0;i<bar-.01;i+=.5)beats.push({t:i,hi:!i,soft:i%1!==0});
  const run=()=>{if(this.id!==me)return;const hi=(c.currentTime+.16-T0)/sp;if(hi>q){
    if(o.pat&&o.drums!==false)win(q,hi,E,L,(e,t)=>Snd.drum(e.x,T0+t*sp,o.gain||1));
    if(o.click)win(q,hi,beats,bar,(e,t)=>Snd.tick(T0+t*sp,e.hi,(e.soft?.4:1)*(o.click===true?1:o.click)));
    if(B){const lg=len=>Math.max(.09,len*sp*.95);win(q,hi,B.e,16,(e,t)=>{for(let i=2;i<e.length;i++)Snd.tone('e',e[i],T0+t*sp+i*.003,lg(e[1]),.26)});win(q,hi,B.b,16,(e,t)=>Snd.tone('b',e[2],T0+t*sp,lg(e[1]),.75))}
    if(o.pat&&o.pat.land&&!o.loop&&L>q&&L<=hi){Snd.drum('C2',T0+L*sp);Snd.drum('K2',T0+L*sp)}q=hi}
   if(c.currentTime>T0+end*sp+.05){this.id++;clearInterval(this.timer);Snd.on=false;this.now=null;o.onEnd&&o.onEnd();return}};
  run();this.timer=setInterval(run,30);return st},
 pos(){if(!this.now)return null;return(Snd.ctx.currentTime-this.now.t0-this.lag())/this.now.sp},
 lag(){const c=Snd.ctx;return Math.min(.3,(c.outputLatency||0)+(c.baseLatency||.01))},
 stop(){this.id++;clearInterval(this.timer);if(this.now){this.now=null;Snd.hush()}Snd.on=false}};

// ---------- the microphone ----------
const Mic={on:false,cb:null,why:'',lvl:0,peak:0,
 async start(){Snd.wake();if(this.on)return true;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){this.why='none';return false}
  try{navigator.audioSession.type='play-and-record'}catch(e){}
  try{const s=this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false,channelCount:1}});this.on=true;this.why='';Snd.session();if(Snd.ctx.state!=='running')await Snd.ctx.resume();await this.wire();s.getAudioTracks()[0].onended=()=>{this.on=false;this.say&&this.say()};return true}
  catch(e){this.on=false;this.why=e&&e.name==='NotAllowedError'?'denied':e&&e.name==='NotFoundError'?'none':'error';Snd.session();return false}},
 async wire(){const c=Snd.ctx;this.src=c.createMediaStreamSource(this.stream);const sink=c.createGain();sink.gain.value=0;sink.connect(c.destination);this.ear=new Ear(c.sampleRate);if(this.prints)this.ear.setPrints(this.prints);this.ear.reset();this.pos=0;this.t0=null;
  const take=(x,t)=>{const sr=c.sampleRate,end=(this.pos+x.length)/sr,o=t-end;this.t0=this.t0==null||Math.abs(o-this.t0)>.25?o:this.t0+(o-this.t0)*.02;this.pos+=x.length;let m=0;for(let i=0;i<x.length;i+=2)m=Math.max(m,Math.abs(x[i]));this.lvl=Math.max(m,this.lvl*.82);if(m>.985)this.clip=Date.now();
   if(this.rec&&this.rec.n<sr*120){if(!this.rec.a.length)this.rec.t=t-x.length/sr;this.rec.a.push(x.slice());this.rec.n+=x.length}
   for(const h of this.ear.push(x))this.cb&&this.cb({t:h.t+this.t0,v:h.v,x:h.x,src:'mic'})};
  if(c.audioWorklet&&window.AudioWorkletNode){try{await c.audioWorklet.addModule('mic-worklet.js');const n=this.node=new AudioWorkletNode(c,'mic-tap');n.port.onmessage=e=>take(e.data.x,e.data.t);this.src.connect(n);n.connect(sink);return}catch(e){}}
  const n=this.node=c.createScriptProcessor(1024,1,1);n.onaudioprocess=e=>take(e.inputBuffer.getChannelData(0),c.currentTime);this.src.connect(n);n.connect(sink)},
 learnt(P){this.prints=P;if(this.ear){if(P)this.ear.setPrints(P);else{this.ear=new Ear(Snd.ctx.sampleRate);this.pos=0;this.t0=null}}},
 stop(){if(this.stream)this.stream.getTracks().forEach(t=>t.stop());try{this.src.disconnect();this.node.disconnect()}catch(e){}this.on=false;this.lvl=0;Snd.session()},
 startTape(){this.rec={a:[],n:0,t:0}},
 endTape(){const r=this.rec;this.rec=null;if(!r||!r.n)return null;const b=Snd.ctx.createBuffer(1,r.n,Snd.ctx.sampleRate),d=b.getChannelData(0);let p=0,m=0;for(const x of r.a){d.set(x,p);p+=x.length}for(let i=0;i<d.length;i++)m=Math.max(m,Math.abs(d[i]));return{b,t:r.t,g:Math.min(4,.8/(m||1))}}};

// an electronic kit over USB works where the browser allows it (Chrome on a computer, not Safari)
const GM={35:'K',36:'K',37:'X',38:'S',40:'S',39:'S',41:'T3',43:'T3',58:'T3',45:'T2',47:'T2',48:'T1',50:'T1',42:'H',22:'H',46:'H',26:'H',44:'F',49:'C',55:'C',57:'C',52:'C',51:'R',59:'R',53:'R'};
const Midi={on:false,async start(cb){if(!navigator.requestMIDIAccess)return false;try{const a=await navigator.requestMIDIAccess();const wire=()=>{this.on=false;a.inputs.forEach(i=>{this.on=true;this.name=i.name;i.onmidimessage=e=>{const[s,n,v]=e.data;if((s&240)===144&&v>0&&GM[n]&&GM[n]!=='F')cb({t:Snd.ctx?Snd.ctx.currentTime-Math.max(0,performance.now()-e.timeStamp)/1000:0,v:{[GM[n]]:(v/90)**2},src:'midi'})}})};wire();a.onstatechange=wire;return this.on}catch(e){return false}}};

// ---------- from hits to a written pattern ----------
// hits: [{t (seconds, already moved back by the delay), v}], t0 = first beat, nb = beats
const Write={
 // delay not measured yet: slide everything to where it fits the grid best
 slide(hits,t0,sp){if(!this.free||hits.length<5)return 0;let b=null;const lim=Math.min(.12,sp*.16);for(let o=-.03;o<=lim;o+=.005){let c=(o-.03)**2*.05;for(const h of hits){const q=(h.t-o-t0)/sp,f=n=>Math.abs(q*n-Math.round(q*n))/n*sp;c+=Math.min(f(4),f(6)+.006)**2/hits.length}if(!b||c<b.c)b={c,o}}return b.o},
 take(hits,t0,bpm,nb,kind){const sp=60/bpm,Q=[];t0+=this.slide(hits,t0,sp);for(const h of hits){const q=(h.t-t0)/sp;if(q>-.2&&q<nb-.06)Q.push({q,h})}
  const B=Array.from({length:nb},()=>[]);for(const x of Q){let b=Math.floor(x.q+.1);if(b<0)b=0;if(b<nb)B[b].push({o:x.q-b,h:x.h})}
  const pen={4:0,3:.6,6:.8,8:1},cost=(xs,n)=>{let c=pen[n],u=new Set;for(const x of xs){const s=Math.round(x.o*n),e=(x.o-s/n)*sp/.022;if(s>=n){c+=2;continue}c+=Math.min(6,e*e)*.5/Math.sqrt(xs.length);if(u.has(s))c+=1.6;u.add(s)}return c};
  const ns=B.map(xs=>{if(!xs.length)return 0;const r=[4,3,6,8].filter(n=>n!==8||xs.length>=5).map(n=>[cost(xs,n),n]).sort((a,b)=>a[0]-b[0]);const amb=xs.every(x=>Math.abs(x.o)<.09);return amb?0:r[0][1]});
  // most beats agree? then a lone odd one needs a better reason
  const tl={};ns.forEach(n=>n&&(tl[n]=(tl[n]||0)+1));const mj=+Object.keys(tl).sort((a,b)=>tl[b]-tl[a])[0]||4,sure=Object.values(tl).reduce((a,b)=>a+b,0);if(sure>2&&tl[mj]/sure>=.6)B.forEach((xs,i)=>{if(ns[i]&&ns[i]!==mj&&cost(xs,mj)-pen[mj]<cost(xs,ns[i])-pen[ns[i]]+1.7)ns[i]=mj});
  const tri=ns.filter(n=>n===3||n===6).length,str=ns.filter(n=>n===4||n===8).length,def=tri>str?3:4;ns.forEach((n,i)=>{if(!n)ns[i]=def});
  // one triplet beat on its own among 16ths with two notes is usually just loose 16ths
  ns.forEach((n,i)=>{if(n===3&&def===4&&B[i].length<3)ns[i]=4});
  const lv={};for(const x of Q)for(const k in x.h.v)(lv[k]=lv[k]||[]).push(x.h.v[k]);const ref={};for(const k in lv){const s=lv[k].sort((a,b)=>a-b);ref[k]=s[Math.min(s.length-1,Math.floor(s.length*.88))]}
  const tm={n:0,all:[],by:{}},beats=B.map((xs,b)=>{const n=ns[b],s=Array.from({length:n},()=>({}));for(const x of xs){const i=Math.min(n-1,Math.max(0,Math.round(x.o*n)));const e=(x.o-i/n)*sp*1000;if(Math.abs(e)<60){tm.all.push(e);for(const k in x.h.v)(tm.by[k]=tm.by[k]||[]).push(e)}
    for(const k in x.h.v){const db=10*Math.log10(x.h.v[k]/ref[k]+1e-6),mix=lv[k].length>2&&10*Math.log10(lv[k][Math.floor(lv[k].length*.3)]/ref[k]+1e-6)<-7;const d=k==='K'||k==='C'?(db>-3&&mix||k==='C'?2:1):db<-11?0:mix&&db>-5?2:1;s[i][k]=Math.max(s[i][k]??-1,d)}}
   return{n,len:1,s:s.map(o=>Object.keys(o).map(k=>k+o[k]))}});
  let p=tidy({beats,bar:4,bpm});if(kind==='g'){const S=slots(p),c=v=>S.filter(s=>s.h.some(x=>V(x)===v)).length,r=c('R'),h=c('H'),[lo,hi]=r>h?['H','R']:['R','H'];if(r+h>5&&Math.max(r,h)/(r+h)>=.7)S.forEach(s=>s.h.forEach((x,i)=>{if(V(x)===lo)s.h[i]=hi+D(x)}));p=tidy(p);this.hats(p)}
  const med=a=>{const s=[...a].sort((x,y)=>x-y);return s.length?s[s.length>>1]:0},m=med(tm.all);tm.n=tm.all.length;tm.mid=m;tm.spread=tm.all.length?med(tm.all.map(e=>Math.abs(e-m)))*1.48:0;for(const k in tm.by)tm.by[k]=tm.by[k].length>=3?med(tm.by[k]):undefined;return{p,tm}},
 // a loud snare hides the hi-hat under it. If the hat is steady everywhere else, put it back.
 hats(p){const S=slots(p);for(const v of['H','R'])for(const n of[2,1]){const idx=S.filter(s=>s.n===4&&s.i%n===0);if(idx.length<8)continue;const big=s=>s.h.some(x=>(V(x)==='S'&&D(x)===2)||V(x)==='C'),open=idx.filter(s=>!big(s));if(open.length<5||open.filter(s=>s.h.some(x=>V(x)===v)).length/open.length<.72)continue;for(const s of idx)if(big(s)&&!s.h.some(x=>isCym(V(x)))&&s.h.filter(x=>isHand(V(x))).length<2)s.h.push(v+1);return}}};

// ---------- marking: how close was it? ----------
const kin=(w,got)=>{const g=v=>v in got;if(g(w))return 1;if(w==='O'||w==='F')return g('H')?1:0;if(w==='H')return g('O')?1:g('R')?.45:0;if(w==='B')return g('R')?1:g('H')||g('C')?.45:0;if(w==='R')return g('B')?1:g('H')||g('C')?.45:0;if(w==='C')return g('R')?.6:0;if(w==='X')return g('S')||g('H')?1:0;if(w==='T2')return g('T1')||g('T3')?1:0;if(w==='T1'||w==='T3')return g('T2')?1:g('T1')||g('T3')?.6:0;return 0};
function mark(p,hits,t0,bpm,free){const sp=60/bpm,S=slots(p),T=[];const ev=eventsOf({...p,bpm});S.forEach((s,i)=>{const h=s.h.filter(x=>V(x)!=='F');if(h.length){const e=ev.filter(e=>e.i===i&&V(e.x)!=='F');T.push({i,t:t0+Math.min(...e.map(e=>e.t))*sp,h})}});
 const gap=Math.min(...S.map(s=>s.d))*sp,w=Math.min(.09,Math.max(.045,gap*.48));let off=0;
 const near=o=>T.map(g=>{let b=null;for(const h of hits){const d=h.t-o-g.t;if(Math.abs(d)<w&&(!b||Math.abs(d)<Math.abs(b.d)))b={h,d}}return b});
 if(free){let best=null;for(let o=-.06;o<=.0601;o+=.01){const m=near(o),c=m.reduce((a,b)=>a+(b?1-Math.abs(b.d)/w*.5:0),0);if(!best||c>best.c+1e-6)best={c,o}}off=best.o}
 const M=near(off),used=new Set,marks={},er=[];let got=0,tot=0,vo=0,vt=0;T.forEach((g,j)=>{const m=M[j],quiet=g.h.every(x=>D(x)===0),W=quiet?.5:1;tot+=W;if(!m){marks[g.i]='miss';return}used.add(m.h);got+=W;er.push(m.d*1000);const main=g.h.filter(x=>!isCym(V(x))||g.h.length===1),need=main.length?main:g.h;const q=need.reduce((a,x)=>a+kin(V(x),m.h.v)*(D(x)===0?.5:1),0)/need.reduce((a,x)=>a+(D(x)===0?.5:1),0);const odd=Object.keys(m.h.v).some(k=>(k==='K'||isSkin(k))&&!g.h.some(x=>kin(V(x),{[k]:1})))?.3:0;vt+=W;vo+=W*Math.max(0,q-odd);marks[g.i]=q>=.5?'ok':'other'});
 const end=t0+lenOf(p)*sp,extra=hits.filter(h=>h.t-off>t0-.05&&h.t-off<end-.05&&!used.has(h)).length,s=[...er].sort((a,b)=>a-b),mid=s.length?s[s.length>>1]:0,ad=s.map(e=>Math.abs(e-mid)).sort((a,b)=>a-b),spread=ad.length?ad[ad.length>>1]*1.48:99;
 const notes=tot?got/tot:0,voice=vt?vo/vt:0,neat=Math.max(0,Math.min(1,1.35-spread/28)),score=Math.max(0,Math.min(100,Math.round(100*notes*(.3+.57*voice+.13*neat)+(voice>.93&&notes>.97?2:0)-Math.min(18,extra/Math.max(1,T.length)*40))));
 return{score,notes,voice,spread,mid,extra,marks,n:T.length}}
if(typeof module!=='undefined')Object.assign(globalThis,{Write,mark,eventsOf,BANDS});
