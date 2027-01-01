// ---------- sound: sampled flute, a small backing band, and the microphone ----------
const SAMP={fl:[60,63,66,69,72,75,78,81,84,87,90],ab:[28,33,38,43,48],eb:[28,33,38,43],pn:[36,43,48,53,58,63,68,73,78],ep:[48,53,58,63,68],st:[36,43,48,53,58,63,68],gt:[40,45,50,55,60,65,70],hp:[48,53,58,63,68,73],og:[48,55,60]};
const USES={march:['ab','pn','st'],swing:['ab','pn'],strings:['st','hp','ab'],canon:['st','hp','ab'],gospel:['eb','og','ep'],gospel3:['eb','og','ep'],bossa:['ab','gt'],six:['hp','st','ab'],swan:['hp','st','ab'],waltz:['ab','st','pn','hp'],lullaby:['gt','st','ab'],tiptoe:['ab','st','pn'],rag:['ab','pn'],gymno:['ab','ep','st'],jwaltz:['ab','pn']};
const CH={'':[0,4,7],m:[0,3,7],7:[0,4,7,10],m7:[0,3,7,10],maj7:[0,4,7,11]},PC={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const chordOf=c=>{const m=/^([A-G])([#b]?)(.*)$/.exec(c);return{r:(PC[m[1]]+(m[2]==='#'?1:m[2]==='b'?11:0))%12,iv:CH[m[3]]||CH['']}};
const into=(pc,lo)=>lo+((pc-lo)%12+12)%12;             // the first note of that name at or above lo
// The band stays at or under middle C's octave, so it never covers the flute or confuses the listening.
function voicing(c,lo=50){const {r,iv}=chordOf(c);const v=iv.length>3?iv.slice(1):iv;return v.map(i=>into(r+i,lo)).sort((a,b)=>a-b)}
const rootOf=(c,lo=31)=>into(chordOf(c).r,lo),fifth=(c,lo=31)=>{const k=rootOf(c,lo)+7;return k>lo+13?k-12:k};
// Each style turns chords into events [beat, instrument, midi, length, loudness]; drums use names in place of midi.
function arrange(r,style){const ev=[],P=(b,i,m,d,v)=>ev.push([b,i,m,d,v]),end=r.beats;
 const bars=r.bars.filter((_,i)=>!(i===0&&r.pick)),chAt=b=>{let c=r.chords[0];for(const x of r.chords)if(x.b<=b+1e-6)c=x;return c.c},nxt=b=>{for(const x of r.chords)if(x.b>b+1e-6)return x.c;return r.chords[0].c};
 const pad=(i,v,lo=50)=>r.chords.forEach(c=>voicing(c.c,lo).forEach(m=>P(c.b,i,m,c.d,v)));
 bars.forEach((B,k)=>{const o=B.b,L=r.barLen,last=k===bars.length-1,c=chAt(o);
  const arp=(i,v,step,lo=48)=>{for(let b=0;b<L-1e-6;b+=step){const q=voicing(chAt(o+b),lo),rt=into(chordOf(chAt(o+b)).r,lo-5),s=[rt,...q.filter(x=>x!==rt),rt+12].slice(0,4).sort((a,b)=>a-b),p=[0,1,2,3,2,1],n=Math.round(b/step);P(o+b,i,s[p[n%p.length]%s.length],step*2.2,v*(n%3===0?1:.8))}};
  if(typeof arrangeMore!=='undefined'&&arrangeMore(style,o,L,c,last,k,chAt,P))return;
  if(last&&!/rag|swing|march|tiptoe/.test(style)){P(o,/^gospel/.test(style)?'eb':'ab',rootOf(c),L*.95,.6)}
  if(style==='march'){for(let b=0;b<L;b+=2){P(o+b,'ab',b?fifth(chAt(o+b)):rootOf(chAt(o+b)),.9,.75);if(last&&b)continue;voicing(chAt(o+b)).forEach(m=>{P(o+b+1,'pn',m,.45,.38)})}}
  else if(style==='tiptoe'){P(o,'ab',rootOf(c),.35,.5);if(!last)voicing(c).forEach(m=>P(o+1,'pn',m,.3,.22));}
  else if(style==='strings'||style==='canon'){for(let b=0;b<L;b+=L===3?3:2)if(!last||!b)P(o+b,'ab',rootOf(chAt(o+b)),last||L===3?L*.9:1.9,.6);if(!last)arp('hp',style==='canon'?.42:.34,style==='canon'?.5:1)}
  else if(style==='swan'){if(!last)arp('hp',.45,.5);P(o,'ab',rootOf(c),L*.95,.55)}
  else if(style==='six'){if(!last)arp('hp',.4,.5);for(let b=0;b<L-1e-6;b+=1.5)if(!last)P(o+b,'ab',rootOf(chAt(o+b)),1.4,.5)}
  else if(style==='lullaby'){if(!last)arp('gt',.5,.5);P(o,'ab',rootOf(c),L*.9,.5)}
  else if(style==='waltz'){P(o,'ab',k%2?fifth(c):rootOf(c),.9,.75);if(!last)[1,2].forEach(b=>voicing(chAt(o+b)).forEach(m=>P(o+b,'pn',m,.45,.32)))}
  else if(style==='gospel3'){P(o,'eb',rootOf(c),1.9,.8);if(!last)P(o+2,'eb',fifth(chAt(o+2)),.9,.6);voicing(c).forEach(m=>P(o,'ep',m,2.6,.42));if(!last){P(o,'kick',0,0,.5);P(o+1,'hat',0,0,.3);P(o+2,'hat',0,0,.3);P(o+2,'rim',0,0,.35);P(o+1.5,'hat',0,0,.14);P(o+2.5,'hat',0,0,.14)}}
  else if(style==='gospel'){P(o,'eb',rootOf(c),1.4,.85);if(!last){P(o+1.5,'eb',rootOf(chAt(o+1.5)),.45,.6);P(o+2,'eb',fifth(chAt(o+2)),.9,.7);P(o+3.5,'eb',rootOf(nxt(o+3.5))-1,.4,.5);
     [0,1.5,2.5].forEach(b=>voicing(chAt(o+b)).forEach(m=>P(o+b,'ep',m,b?0.7:1.3,.36)));[0,2.5].forEach(b=>P(o+b,'kick',0,0,.8));[1,3].forEach(b=>P(o+b,'snare',0,0,.5));for(let b=0;b<4;b+=.5)P(o+b,'hat',0,0,b%1?.16:.28)}}
  else if(style==='bossa'){const rt=rootOf(c),f=fifth(c);P(o,'ab',rt,1.4,.75);if(!last){P(o+1.5,'ab',f,.45,.5);P(o+2,'ab',f,1.4,.7);P(o+3.5,'ab',rootOf(nxt(o+3.5)),.45,.45);
     (k%2?[.5,1.5,3]:[0,1,2.5,3.5]).forEach(b=>voicing(chAt(o+b)).forEach((m,j)=>P(o+b+j*.012,'gt',m,.6,.42)));for(let b=0;b<4;b+=.5)P(o+b,'shk',0,0,b%1?.2:.11);(k%2?[1,2.5]:[0,1.5,3]).forEach(b=>P(o+b,'rim',0,0,.24))}else voicing(c).forEach((m,j)=>P(o+j*.06,'gt',m,3.5,.45))}
  else if(style==='swing'){if(last){P(o,'ab',rootOf(c),3,.8);voicing(c).forEach(m=>P(o,'pn',m,3,.4));P(o,'ride',0,0,.35);return}
     const {iv}=chordOf(c),rt=rootOf(c),nr=rootOf(nxt(o+3.9)),split=chAt(o+2)!==c,t2=split?rootOf(chAt(o+2)):rt+iv[2],ap=nr+(nr>rt?-1:1);[rt,split?rt+iv[1]:rt+iv[1],t2,ap].forEach((m,b)=>P(o+b,'ab',m>45?m-12:m,.92,.78));
     (k%2?[.5,2.5]:[1.5,3]).forEach(b=>voicing(chAt(o+b)).forEach(m=>P(o+b,'pn',m,.4,.32)));
     [0,1,1.5,2,3,3.5].forEach(b=>P(o+b,'ride',0,0,b%1?.16:.3));[1,3].forEach(b=>P(o+b,'hat',0,0,.34));[0,1,2,3].forEach(b=>P(o+b,'kick',0,0,.16))}
  else if(style==='rag'){if(last){P(o,'ab',rootOf(c),.9,.8);voicing(c).forEach(m=>P(o,'pn',m,1,.45));return}for(let b=0;b<4;b+=2){P(o+b,'ab',b&&chAt(o+b)===c?fifth(c):rootOf(chAt(o+b)),.8,.85);voicing(chAt(o+b+1)).forEach(m=>P(o+b+1,'pn',m,.4,.44))}}
 });
 if(/strings|canon|swan|six|lullaby/.test(style))pad('st',style==='six'||style==='lullaby'?.2:.3);
 if(/^gospel/.test(style))pad('og',.15);
 if(style==='march')pad('st',.13);
 if(r.tune&&r.tune.bang){const b=bars[bars.length-1].b+1;[38,45,50,54,57,60,62].forEach(m=>{P(b,'pn',m,.9,1);P(b,'st',Math.min(m,66),.9,.9)});P(b,'kick',0,0,1);P(b,'snare',0,0,.9)}
 r.echo&&r.echo.forEach(e=>P(e.b,'hp',e.midi,.9,.55)&&0);
 return ev.sort((a,b)=>a[0]-b[0])}

const Snd={ctx:null,buf:{},on:false,
 // call from a tap
 wake(){if(!this.ctx){const A=window.AudioContext||window.webkitAudioContext,c=this.ctx=new A({latencyHint:'interactive'});
   // everything → compressor → tone for the chosen speaker → soft limiter → out
   const out=this.out=c.createDynamicsCompressor(),F=(t,f,g,q)=>{const x=c.createBiquadFilter();x.type=t;x.frequency.value=f;x.gain.value=g||0;if(q)x.Q.value=q;return x};
   this.hp1=F('highpass',20,0,.7);this.hp2=F('highpass',20,0,.7);this.body=F('peaking',650,0,.8);this.pres=F('peaking',2700,0,.9);this.mk=c.createGain();
   const sh=c.createWaveShaper(),cv=new Float32Array(2049);for(let i=0;i<2049;i++){const x=(i/1024-1)*1.6;cv[i]=Math.tanh(x)*.97}sh.curve=cv;sh.oversample='2x';this.final=sh;
   [out,this.hp1,this.hp2,this.body,this.pres,this.mk,sh,c.destination].reduce((x,y)=>(x.connect(y),y));
   this.band=c.createGain();this.band.connect(out);this.solo=c.createGain();this.solo.connect(out);this.fx=c.createGain();this.fx.connect(out);
   // Bass for a small speaker. An iPhone can't move enough air for the lowest notes, but the ear fills a bass note in from its overtones, so make those louder.
   this.low=c.createGain();this.lowDry=c.createGain();const dr=c.createWaveShaper(),dv=new Float32Array(1025);for(let i=0;i<1025;i++){const x=i/512-1;dv[i]=Math.tanh(x*5+.35)-Math.tanh(.35)}dr.curve=dv;dr.oversample='2x';this.lowWet=c.createGain();
   const h1=F('highpass',230,0,.8),h2=F('lowpass',1500,0,.6);this.low.connect(this.lowDry);this.lowDry.connect(this.band);[this.low,dr,h1,h2,this.lowWet,this.band].reduce((x,y)=>(x.connect(y),y));this.tone();
   // a little room around everything
   const n=c.sampleRate*1.3|0,ir=c.createBuffer(2,n,c.sampleRate);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**3.2}const cv2=c.createConvolver(),wet=c.createGain();cv2.buffer=ir;wet.gain.value=.16;this.solo.connect(cv2);this.band.connect(cv2);cv2.connect(wet);wet.connect(out);
   const b=this.noise=c.createBuffer(1,c.sampleRate*.6|0,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  this.session();if(this.ctx.state!=='running')this.ctx.resume().catch(()=>{});
  if(!navigator.audioSession){if(!this.el){const a=this.el=document.createElement('audio');a.src=quietClip();a.loop=true;a.setAttribute('playsinline','');a.disableRemotePlayback=true}const p=this.el.play();p&&p.catch(()=>{})}},
 // S.out: 'phone' (the iPhone's own speaker) or 'big' (headphones, a speaker, a TV)
 tone(){if(!this.out)return;const p=S.out!=='big',set=(n,v)=>n.setTargetAtTime(v,this.ctx.currentTime,.03),loud=p&&Mic.on?1.18:1;
  this.out.threshold.value=p?-22:-16;this.out.ratio.value=p?5:3.5;this.out.attack.value=.004;this.out.release.value=.18;set(this.hp1.frequency,p?170:20);set(this.hp2.frequency,p?170:20);set(this.body.gain,p?2.5:0);set(this.pres.gain,p?4:0);set(this.mk.gain,(p?.72:.62)*loud);
  set(this.lowDry.gain,p?.55:1);set(this.lowWet.gain,p?.7:0);set(this.solo.gain,p?.95:.85);set(this.fx.gain,p?.7:.5)},
 session(){this.tone();try{navigator.audioSession.type=Mic.on?'play-and-record':'playback'}catch(e){}},
 // every instrument sample, as MP3 text in one file
 pack(){return this.pk||(this.pk=fetch('sounds.json').then(r=>{if(!r.ok)throw Error('sounds');return r.json()}).catch(e=>{this.pk=null;throw e}))},
 load(ks){return Promise.all(ks.map(k=>this.buf[k]||(this.buf[k]=Promise.all(SAMP[k].map(async m=>{const a=Uint8Array.from(atob((await this.pack())[k+m]),c=>c.charCodeAt(0)).buffer;const b=await new Promise((y,n)=>{const p=this.ctx.decodeAudioData(a,y,n);p&&p.catch&&p.catch(n)});return[m,b]})).then(x=>this.buf[k]=Object.assign(Object.fromEntries(x),{ready:true})).catch(e=>{delete this.buf[k];throw e}))))},
 play(k,midi,t,d,v,to){const B=this.buf[k];if(!B||!B.ready)return;const c=this.ctx,near=SAMP[k].reduce((a,b)=>Math.abs(b-midi)<Math.abs(a-midi)?b:a),s=c.createBufferSource(),g=c.createGain();s.buffer=B[near];s.playbackRate.value=2**((midi-near)/12);
  const soft=k==='fl'||k==='st'||k==='og',a=k==='st'?.09:k==='fl'?.025:.004,r=k==='fl'?.05:k==='st'?.25:k==='hp'||k==='gt'?.5:.12;
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setValueAtTime(v,Math.max(t+a,t+d));g.gain.setTargetAtTime(.0001,Math.max(t+a,t+d),r/3);s.connect(g);g.connect(to||(k==='ab'||k==='eb'?this.low:this.band));s.start(t,.027);s.stop(t+d+r*2+.1);(this.live=this.live||new Set).add(s);s.onended=()=>this.live.delete(s)},
 hit(n,t,v){const c=this.ctx,g=c.createGain(),env=(p,d)=>{g.gain.setValueAtTime(Math.max(.0002,p),t);g.gain.exponentialRampToValueAtTime(.0001,t+d)};
  if(n==='kick'||n==='tick'||n==='tock'){const o=c.createOscillator();if(n==='kick'){const p=S.out!=='big';o.frequency.setValueAtTime(p?330:140,t);o.frequency.exponentialRampToValueAtTime(p?105:46,t+(p?.07:.09));env(v*(p?1.1:.9),p?.16:.22)}else{o.type='triangle';o.frequency.value=n==='tick'?190:150;env(v,.07);const q=c.createBufferSource(),f=c.createBiquadFilter(),h=c.createGain();q.buffer=this.noise;f.type='bandpass';f.frequency.value=n==='tick'?3200:2300;f.Q.value=3;h.gain.setValueAtTime(v*.9,t);h.gain.exponentialRampToValueAtTime(.0001,t+.04);q.connect(f);f.connect(h);h.connect(this.fx);q.start(t);q.stop(t+.06)}
   o.connect(g);g.connect(n==='kick'?this.band:this.fx);o.start(t);o.stop(t+.3);return}
  const s=c.createBufferSource(),f=c.createBiquadFilter(),[ty,fq,Q,p,d]={snare:['bandpass',2600,.5,.8,.15],hat:['highpass',7800,.6,.5,.045],ride:['bandpass',6800,.8,.55,.26],shk:['highpass',6200,.5,.6,.06],rim:['bandpass',2100,5,1.5,.05]}[n];s.buffer=this.noise;f.type=ty;f.frequency.value=fq;f.Q.value=Q;env(v*p,d);s.connect(f);f.connect(g);g.connect(this.band);s.start(t,Math.random()*.2);s.stop(t+d+.05)},
 chime(stars){const t=this.ctx.currentTime+.05;[67,71,74,79].slice(0,stars+1).forEach((m,i)=>this.play(this.buf.hp&&this.buf.hp.ready?'hp':'pn',m,t+i*.13,.8,.6,this.fx))},
 // o:{r,bpm,band,flute,clicks,from,to,loop,style,onBeat,onNote,onEnd,onCount}
 start(o){this.stop();this.wake();this.band.gain.value=o.vol??.8;this.o=o;this.on=true;const r=o.r,sw=r.tune.swing?swingMap:x=>x,q=60/o.bpm/r.unit;this.q=q;this.sw=sw;
  const t0=o.from||0,t1=o.to??r.beats;let ev=[];
  if(o.band)arrange(r,r.tune.style).forEach(e=>{if(e[0]>=t0-1e-6&&e[0]<t1-1e-6)ev.push([e[0],e[1],e[2],e[3],e[4]])});
  if(o.flute)r.targets.forEach(t=>{if(t.b>=t0-1e-6&&t.b<t1-1e-6)ev.push([t.b,'fl',t.midi,t.d-(t.breath?.12:t.link?0:.06)/q*.6,.75])});
  if(o.onNote)r.notes.forEach(n=>{if(n.b>=t0-1e-6&&n.b<t1-1e-6)ev.push([n.b,'@',n.i])});
  if(o.clicks)for(let b=Math.ceil(t0/r.unit-1e-6)*r.unit;b<t1-1e-6;b+=r.unit)ev.push([b,(b-r.pick+1e-6)%r.barLen<.01?'tick':'tock',0,0,.35]);
  this.ev=ev.sort((a,b)=>a[0]-b[0]);this.i=0;this.vis=[];this.len=t1-t0;
  // count-in: one whole bar (two if the bar is short), plus the start of a pick-up bar
  const nb=Math.round(r.barLen/r.unit),pre=o.count===0?0:(nb<3?nb*2:nb)+(t0===0&&r.pick?Math.round((r.barLen-r.bars[0].len)/r.unit*2)/2:0),lead=.18+(o.lead||0),st=this.ctx.currentTime+lead;
  const off=pre%1,np=Math.ceil(pre-1e-6);for(let k=0;k<np;k++){const t=st+k*r.unit*q;if(t<st+pre*r.unit*q-.01){this.hit(k%nb===0?'tick':'tock',t,k%nb===0?.8:.5);this.vis.push([t,()=>o.onCount&&o.onCount(np-k,np)])}}
  this.t0=st+pre*r.unit*q-sw(t0)*q;this.end=this.t0+sw(t1)*q;this.tm=setInterval(()=>this.tick(),25);this.tick();this.raf()},
 at(b){return this.t0+this.sw(b)*this.q},
 tick(){if(!this.on)return;const c=this.ctx,now=c.currentTime,o=this.o;
  for(;;){if(this.i>=this.ev.length){if(o.loop){this.i=0;const k=this.sw(o.to??o.r.beats)*this.q-this.sw(o.from||0)*this.q;this.t0+=k;this.end+=k;this.loops=(this.loops||0)+1;continue}break}
   const e=this.ev[this.i],t=this.at(e[0]);if(t>now+.16)break;this.i++;if(t<now-.1&&e[1]!=='@')continue;const T=Math.max(t,now);
   if(e[1]==='@')this.vis.push([t,()=>o.onNote(e[2])]);else if(SAMP[e[1]])this.play(e[1],e[2],T,Math.max(.05,this.at(e[0]+e[3])-t),e[4],e[1]==='fl'?this.solo:undefined);else this.hit(e[1],T,e[4])}
  if(!o.loop&&now>this.end+(o.tail??.5)){const f=o.onEnd;this.stop(true);f&&f()}},
 raf(){if(!this.on)return;const lag=this.ctx.outputLatency||0,n=this.ctx.currentTime-lag;this.vis=this.vis.filter(v=>{if(v[0]<=n){v[1]();return false}return true});requestAnimationFrame(()=>this.raf())},
 tempo(bpm){if(!this.on)return;const n=this.ctx.currentTime+.16,r=this.o.r,k=60/bpm/r.unit/this.q,b0=(n-this.t0)*k;this.q*=k;this.t0=n-b0;this.end=this.at(this.o.to??r.beats);this.vis=this.vis.filter(v=>v[0]<n)},
 stop(ring){if(!this.on)return;this.on=false;this.loops=0;clearInterval(this.tm);this.vis=[];if(!ring){const t=this.ctx.currentTime;this.live&&this.live.forEach(s=>{try{s.stop(t+.06)}catch(e){}});}
  Awake.last=Date.now()},
 one(midi,d=.9){this.wake();this.load(['fl']).then(()=>this.play('fl',midi,this.ctx.currentTime+.03,d,.75,this.solo)).catch(()=>{})},
 clip(pcm,sr,done){this.wake();const b=this.ctx.createBuffer(1,pcm.length,sr);b.copyToChannel(pcm,0);const s=this.ctx.createBufferSource(),g=this.ctx.createGain();let p=0;for(let i=0;i<pcm.length;i+=7)p=Math.max(p,Math.abs(pcm[i]));g.gain.value=Math.min(12,.8/(p||1));s.buffer=b;s.connect(g);g.connect(this.out);s.start();s.onended=done;return()=>{s.onended=null;try{s.stop()}catch(e){}}}
};
function quietClip(){const n=16000,b=new ArrayBuffer(44+n),v=new DataView(b),w=(o,s)=>[...s].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));
 w(0,'RIFF');v.setUint32(4,36+n,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,'data');v.setUint32(40,n,true);for(let i=0;i<n;i++)v.setUint8(44+i,128);return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))}

// ---------- the microphone ----------
const Mic={on:false,cb:null,rec:null,why:'',
 async open(){Snd.wake();if(this.on&&this.track&&this.track.readyState==='live'&&!this.track.muted)return true;
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){this.why='none';return false}
  try{navigator.audioSession.type='play-and-record'}catch(e){}
  const want={echoCancellation:false,noiseSuppression:false,autoGainControl:false,channelCount:1};
  try{if(this.src)try{this.src.disconnect()}catch(e){}const s=this.stream=await navigator.mediaDevices.getUserMedia({audio:want});this.track=s.getAudioTracks()[0];this.on=true;this.why='';Snd.session();if(Snd.ctx.state!=='running')await Snd.ctx.resume();await this.wire();return true}
  catch(e){this.on=false;this.why=e&&e.name==='NotAllowedError'?'denied':e&&e.name==='NotFoundError'?'none':'error';Snd.session();return false}},
 async wire(){const c=Snd.ctx;this.src=c.createMediaStreamSource(this.stream);const sink=c.createGain();sink.gain.value=0;sink.connect(c.destination);
  this.st=new Stream(c.sampleRate);this.pos=0;this.t0=null;
  if(!this.echo||this.echoSr!==c.sampleRate){this.echo=new Echo();this.echoSr=c.sampleRate}
  const take=(x,t,ref)=>{if(ref&&x.length===1024&&!this.raw){x=this.echo.process(x,ref);this.st.floor=this.echo.level*.16}                                // t: when this block ended, on the audio clock
   const end=(this.pos+x.length)/c.sampleRate,o=t-end;this.t0=this.t0==null||Math.abs(o-this.t0)>.25?o:this.t0+(o-this.t0)*.02;this.pos+=x.length;
   if(this.rec&&this.rec.n<c.sampleRate*180){this.rec.a.push(x.slice());this.rec.n+=x.length}
   this.st.push(x,f=>{f.t+=this.t0;this.last=f;this.room&&this.hearRoom(f);this.cb&&this.cb(f)})};
  try{if(!this.mod){await c.audioWorklet.addModule('mic-worklet.js');this.mod=true}const n=this.node=new AudioWorkletNode(c,'mic-tap',{numberOfInputs:2,numberOfOutputs:1,channelCount:1,channelCountMode:'explicit'});n.port.onmessage=e=>take(e.data.x,e.data.t,e.data.y);this.src.connect(n,0,0);Snd.final.connect(n,0,1);n.connect(sink)}
  catch(e){const n=this.node=c.createScriptProcessor(1024,2,1),mg=c.createChannelMerger(2);n.onaudioprocess=e=>take(new Float32Array(e.inputBuffer.getChannelData(0)),e.playbackTime||c.currentTime,new Float32Array(e.inputBuffer.getChannelData(1)));this.src.connect(mg,0,0);Snd.final.connect(mg,0,1);mg.connect(n);n.connect(sink)}},
 // learn how loud the room is, so breath and traffic are not taken for notes
 // Only counts moments when the app itself is silent.
 listenRoom(){this.room=[];this.st.gate=.004},
 hearRoom(f){const c=Snd.ctx.currentTime;if(Snd.on||Snd.live&&Snd.live.size){this.busy=c;return}if(!this.room||c-(this.busy||0)<.6||f.m!=null)return;this.room.push(f.r);if(this.room.length>=40){const a=this.room.sort((x,y)=>x-y);this.st.gate=Math.min(.01,Math.max(.0025,a[a.length*.6|0]*2.2));this.room=null}},
 record(){this.rec={a:[],n:0,t:Snd.ctx.currentTime}},
 take(){const r=this.rec;this.rec=null;if(!r||!r.n)return null;const o=new Float32Array(r.n);let k=0;for(const x of r.a){o.set(x,k);k+=x.length}return{pcm:o,sr:Snd.ctx.sampleRate}},
 close(){if(this.stream)this.stream.getTracks().forEach(t=>t.stop());this.on=false;this.stream=this.track=null;try{this.src&&this.src.disconnect();this.node&&this.node.disconnect()}catch(e){}this.src=this.node=null;this.cb=null;Snd.ctx&&Snd.session()}};
if(typeof module!=='undefined')module.exports={arrange,voicing};
