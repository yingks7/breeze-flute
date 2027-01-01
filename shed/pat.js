// ---------- patterns: a list of beats, each split into n slots; a slot holds hits such as 'S2' (voice + 0 ghost, 1 normal, 2 accent, then optional hand) ----------
const VOICES=['C','H','O','R','B','T1','T2','S','X','T3','K','F'];
const NAMES={K:'kick',S:'snare',X:'cross-stick',H:'hi-hat',O:'open hat',F:'foot hat',R:'ride',B:'ride bell',C:'crash',T1:'high tom',T2:'mid tom',T3:'floor tom'};
const V=h=>h[0]==='T'?h.slice(0,2):h[0],D=h=>+(h[0]==='T'?h[2]:h[1]),ST=h=>(h[0]==='T'?h[3]:h[2])||'';
const isHand=v=>v!=='K'&&v!=='F',isCym=v=>'HORBC'.includes(v)&&v.length===1,isSkin=v=>v==='S'||v==='X'||v[0]==='T';
const clone=p=>JSON.parse(JSON.stringify(p));
function mk(n,lanes,o={}){const L={};let N=0;for(const k in lanes){L[k]=lanes[k].replace(/[\s|]/g,'');N=Math.max(N,L[k].length)}
 const unit=o.unit||1/n,beats=[];for(let i=0;i<N;i+=n){const m=Math.min(n,N-i),s=[];for(let j=0;j<m;j++){const h=[];for(const k in L){const c=L[k][i+j];if(!c||c==='-'||c==='.')continue;h.push((k==='H'&&c==='o'?'O':k)+(c==='X'||c==='o'?2:c==='g'?0:1))}s.push(h)}beats.push({n:m,len:+(m*unit).toFixed(4),s})}
 const len=beats.reduce((a,b)=>a+b.len,0);return{beats,bar:o.bar||(len<=4?len:4),...(o.swing?{swing:o.swing}:{}),...(o.lag?{lag:o.lag}:{}),bpm:o.bpm||100}}
const lenOf=p=>p.beats.reduce((a,b)=>a+b.len,0);
function slots(p){const o=[];let t=0;p.beats.forEach((b,bi)=>{for(let i=0;i<b.n;i++)o.push({t:t+i*b.len/b.n,d:b.len/b.n,h:b.s[i],b:bi,i,n:b.n});t+=b.len});return o}
const count=p=>slots(p).reduce((a,s)=>a+s.h.length,0);
const sig=p=>p.beats.map(b=>b.n+':'+b.s.map(h=>h.map(x=>V(x)+(D(x)===0?0:1)).sort().join('')).join(',')).join('|');
function meterName(p){const q=p.bar;if(Number.isInteger(q))return q+'/4';if(Number.isInteger(q*2))return q*2+'/8';return Math.round(q*4)+'/16'}
// put a run of slots on a grid of n per beat
function grid(list,n,bar=4,o={}){const beats=[];for(let i=0;i<list.length;i+=n){const s=list.slice(i,i+n);beats.push({n:s.length,len:+(s.length/n).toFixed(4),s})}return{beats,bar,...o}}
// every pattern must be possible with two hands and one foot
function tidy(p){for(const b of p.beats)b.s=b.s.map(h=>{const m=new Map;for(const x of h){const v=V(x);if(!m.has(v)||D(m.get(v))<D(x))m.set(v,x)}
  for(const[a,c]of[['H','O'],['R','B'],['S','X']])if(m.has(a)&&m.has(c))m.delete(D(m.get(a))>=D(m.get(c))?c:a);
  let hs=[...m.values()].filter(x=>isHand(V(x)));const rank=x=>D(x)*2+(V(x)==='C'?3:isCym(V(x))?0:1);hs.sort((x,y)=>rank(y)-rank(x));hs=hs.slice(0,2);
  return[...hs,...[...m.values()].filter(x=>!isHand(V(x)))]});
 // no more than two fast kicks in a row
 const S=slots(p);let run=0;S.forEach((s,i)=>{const k=s.h.some(x=>V(x)==='K');run=k&&s.d<=.26?run+1:k?1:0;if(run>2){const j=s.h.findIndex(x=>V(x)==='K');s.h.splice(j,1);if(!s.h.length)s.h.push('S0');run=0}});return p}
// fastest sensible tempo, from how hard each limb has to work
function topBpm(p){const S=slots(p);let m=240;const lim=(pred,rate)=>{let last=null,run=[];for(const s of S){if(s.h.some(pred)){if(last!==null){run.push(s.t-last);if(run.length>3)run.shift();const q=run.reduce((a,b)=>a+b,0)/run.length;if(run.length>1)m=Math.min(m,rate*q*60)}last=s.t}}};
 const both=S.some(s=>s.h.filter(x=>isHand(V(x))).length>1);lim(x=>isHand(V(x)),both?13:16);lim(x=>isCym(V(x)),9);lim(x=>V(x)==='K',11);return Math.floor(m)}

// ---------- styles ----------
const STYLES=[
{id:'praise',name:'Praise break',home:'Gospel',bpm:152,n:4,a:{H:'x-x-x-x-x-x-x-x-',S:'--X---X---X---X-',K:'x---x---x---x---'},b:{H:'x-x-x-x-x-x-x-x-',S:'--X--gX-g-X--gXX',K:'x--xx---x--xx---'},feel:'Kick on every beat, snare on every “and”. It should feel like running downhill without speeding up.',tip:'Keep the kick light. The snare carries the drive.',who:'Calvin Rodgers'},
{id:'six',name:'Gospel 6/8',home:'Gospel',bpm:64,n:3,a:{H:'xxxxxxxxxxxx',S:'---X-----X--',K:'x----xx----x'},b:{H:'xxxxxxxxxxxx',S:'---X-g-g-X-g',K:'x----xx-x--x'},feel:'Slow triplets with a big backbeat on 2 and 4. The space before the snare is where it breathes.',tip:'Play the kick pickup late and round, never sharp.',who:'Dana Davis'},
{id:'pocket',name:'Modern gospel pocket',home:'Gospel',bpm:84,n:4,a:{H:'x-xxx-x-x-xxx-x-',S:'----X--g-g--X---',K:'x-----x---xx---x'},b:{H:'x-xxx-o-x-xxx-xx',S:'----X--g-g--X--g',K:'x--x--x---xx---x'},feel:'Wide, heavy and a bit late, with busy ghost notes under a huge 2 and 4.',tip:'Record it twice, once with half the ghost notes. Which one grooves more?',who:'Aaron Spears'},
{id:'linear',name:'Linear fusion',home:'Fusion',bpm:96,n:4,a:{H:'x-x--x-x--x---x-',S:'----X---g---X---',K:'---x--x----x---x'},b:{H:'x-x--x-x--x---x-',S:'-g--X---g---Xg--',K:'---x--x--x-x---x'},feel:'One limb at a time, so the pattern sounds like a melody passed around the kit.',tip:'Sing it first. If you can sing it, you can move it anywhere.',who:'Steve Gadd'},
{id:'seven',name:'Seven-eight fusion',home:'Fusion',bpm:112,n:4,a:{H:'x-x-x-x-x-x-x-',S:'----X-----X---',K:'x--x--x-x----x'},b:{H:'x-xxx-x-x-xxx-',S:'----X--g--X--g',K:'x--x--x-x----x'},feel:'Count 1 2, 1 2, 1 2 3. It should flow, not trip.',tip:'Nod the long count only: short, short, long.',who:'Vinnie Colaiuta'},
{id:'songo',name:'Songo-style',home:'Cuba',bpm:100,n:4,a:{B:'x---x---x---x---',S:'--X--g-g--X--g-g',K:'---x--x----x--x-'},b:{B:'x---x---x---x---',S:'--X--g-g--X--g--',K:'---x--x----x--x-',T1:'---------------x',T3:'---------x------'},feel:'The kick keeps away from beat 1, and the hands fill the gaps around it.',tip:'Loop bell and kick until they run by themselves, then add the left hand.',who:'Changuito'},
{id:'afro6',name:'Afro-Cuban 6/8',home:'Cuba',bpm:112,n:3,a:{B:'x-x-xx-x-x-x',X:'------x-----',K:'x-------x---'},b:{B:'x-x-xx-x-x-x',X:'------x-----',K:'x-------x---',T1:'---x--------',T3:'----------xx'},feel:'The bell is the boss. Everything else answers it.',tip:'Tap the four main beats with your left foot while the bell plays.',who:'Horacio “El Negro” Hernández'},
{id:'samba',name:'Samba',home:'Brazil',bpm:104,n:4,a:{R:'x-xxx-xxx-xxx-xx',F:'--x---x---x---x-',K:'x--xx--xx--xx--x',X:'x--x--x---x--x--'},b:{F:'--x---x---x---x-',K:'x--xx--xx--xx--x',S:'XggXggXgXggXgXgg'},feel:'The kick rocks like a heartbeat, with beat 2 heavier than beat 1.',tip:'Play the kick softly. Loud samba feet turn into a march.',who:'Airto Moreira'},
{id:'bossa',name:'Bossa nova',home:'Brazil',bpm:72,n:4,a:{H:'xxxxxxxxxxxxxxxx',K:'x--xx--xx--xx--x',X:'x--x--x---x--x--'},b:{R:'xxxxxxxxxxxxxxxx',K:'x--xx--xx--xx--x',X:'--x--x--x--x--x-',F:'--x---x---x---x-'},feel:'Samba at a whisper: smooth, even and very quiet.',tip:'If someone could not talk over it, it is too loud.',who:'Milton Banana'},
{id:'baiao',name:'Baião',home:'Brazil',bpm:108,n:4,a:{H:'x-x-x-x-x-x-x-x-',S:'------X-------X-',K:'x--x----x--x----'},b:{H:'x-xxx-xxx-xxx-xx',S:'-g--g-X--g--g-X-',K:'x--x---xx--x---x'},feel:'A dance from the north-east of Brazil. The kick says long-long and the snare answers.',tip:'Lean on the second kick, not the first.',who:'Airto Moreira'},
{id:'second',name:'Second line',home:'New Orleans',bpm:96,n:4,swing:.35,a:{S:'XggXggXgggXgXggg',K:'x--x--x-----x---',F:'----x-------x---'},b:{S:'XggXggXgXgXgXgXX',K:'x--x--x-----x---',F:'----x-------x---'},feel:'A street parade: a march that learned to dance, somewhere between straight and swung.',tip:'The fourth beat is the big one. Lean into it.',who:'Herlin Riley'},
{id:'swing',name:'Jazz swing',home:'Jazz',bpm:132,n:3,a:{R:'x--x-xx--x-x',F:'---x-----x--',K:'g--g--g--g--'},b:{R:'x--x-xx--x-x',F:'---x-----x--',S:'--g-----X---',K:'-----x------'},feel:'The ride is the time. The snare and kick are a conversation underneath it.',tip:'Let the ride lead at a low volume, then comment with the left hand.',who:'Jimmy Cobb'},
{id:'shuffle',name:'Half-time shuffle',home:'Blues and soul',bpm:88,n:3,a:{H:'x-xx-xx-xx-x',S:'-g--g-Xg--g-',K:'x-------x--x'},b:{H:'x-xx-xx-xx-o',S:'-g--g-Xg--gg',K:'x----x--x--x'},feel:'Ghost notes sit in the middle of every triplet. Whisper, whisper, CRACK.',tip:'Practise ghost and hat alone until they sound like one thing.',who:'Bernard Purdie'},
{id:'afrobeat',name:'Afrobeat',home:'Nigeria',bpm:104,n:4,a:{H:'x-x-x-x-x-x-x-o-',S:'-----g--g---X--g',K:'x--x--x---x-----'},b:{H:'x-xxx-x-x-xxx-o-',S:'--g--g--g--gX--g',K:'x--x--x---x----x'},feel:'Four limbs having four relaxed conversations. Nobody shouts.',tip:'Keep the same volume for ten minutes. That is the real test.',who:'Tony Allen'},
{id:'onedrop',name:'One drop',home:'Jamaica',bpm:74,n:3,a:{H:'x-xx-xx-xx-x',X:'------X-----',K:'------X-----'},b:{H:'x-xx-oxxxx-x',X:'-----gX--g--',K:'------X-----'},feel:'Beat 1 is empty on purpose. Everything drops on 3.',tip:'Do not fill the hole on 1. Enjoy it.',who:'Carlton Barrett'},
{id:'dnb',name:'Drum and bass',home:'London',bpm:168,n:4,a:{H:'x-x-x-x-x-x-x-x-',S:'----X-------X---',K:'x---------x-----'},b:{H:'x-x-x-x-x-x-x-x-',S:'----X--g-g--X--g',K:'x-x-------x-----'},feel:'Fast hands over a slow, heavy backbeat.',tip:'Count it at half speed so your body stays calm.',who:'Jojo Mayer'},
{id:'boombap',name:'Loose hip-hop',home:'Detroit',bpm:88,n:4,swing:.3,lag:{S:-14,K:16},a:{H:'x-x-x-x-x-x-x-x-',S:'----X-------X---',K:'x------x-xx-----'},b:{H:'x-x-x-x-x-x-x-xx',S:'----X--g----X--g',K:'x-x----x-xx----x'},feel:'The snare rushes a hair, the kick drags, and somehow it is perfect.',tip:'Keep the hat steady and let the kick fall late behind it.',who:'Chris Dave'},
{id:'prog',name:'Prog accents',home:'Progressive rock',bpm:120,n:4,a:{C:'x---x---x---x---',S:'--------X-------',K:'x--x--x--x--x-x-'},b:{C:'x---x---x---x---',S:'--------X-------',K:'xx-xx-xx-xx-x-x-'},feel:'The kick runs in threes against a cymbal in fours, then snaps back together on 1.',tip:'Count the cymbal out loud, not the kick.',who:'Gavin Harrison'}];
const styleP=(s,v='a')=>mk(s.n,s[v],{bpm:s.bpm,swing:s.swing,lag:s.lag});

// ---------- chop words: sticking cells ----------
const CELLS={3:['RLK','KRL','RLL'],4:['RLKK','RLRK','RLLK','KRLL'],5:['RLRLK','RLRKK','RLLRK'],6:['RLRLKK','RLLRKK','RLRRLK','RLRRLL'],7:['RLKRLKK','RLRLRKK'],8:['RLRLRLKK']};
const ALLCELLS=Object.values(CELLS).flat();
const DRESS=[
{id:'shout',name:'Ghost and shout',f:(h,i,c)=>h==='K'?'K1':i===c.firstHand?(c.k%2?'T12':'T32')+h:'S0'+h,why:'First note of each word on a tom, the rest whispered'},
{id:'snare',name:'All snare',f:(h,i,c)=>h==='K'?'K1':'S'+(i===c.firstHand?2:0)+h,why:'Learn the shape before you move it'},
{id:'round',name:'Round the toms',f:(h,i,c)=>h==='K'?'K1':['S','T1','T2','T3'][c.k%4]+(i===c.firstHand?2:1)+h,why:'Each word gets its own drum'},
{id:'split',name:'Hands split',f:(h,i,c)=>h==='K'?'K1':h==='R'?'T31R':'S1L',why:'Right hand floor tom, left hand snare'},
{id:'hat',name:'Linear funk',f:(h,i,c)=>h==='K'?'K1':h==='R'?'H1R':(i===c.firstL&&c.k%2?'S2L':'S0L'),why:'Right hand hi-hat, left hand snare, and it becomes a groove'},
{id:'crash',name:'Cymbal stabs',f:(h,i,c)=>h==='K'?'K1':i===c.firstHand?'C2'+h:'S1'+h,why:'A crash starts every word'}];
function buildChop(cells,n,dress){const d=DRESS.find(x=>x.id===dress)||DRESS[0],L=[],mark=[];cells.forEach((c,k)=>{const o={k,firstHand:[...c].findIndex(x=>x!=='K'),firstL:c.indexOf('L')};mark.push(L.length);[...c].forEach((h,i)=>L.push([d.f(h,i,o)]))});return{...grid(L,n),mark,land:true}}
// words that add up to exactly N slots
function fillWords(N,rng,sizes=[3,4,5,6,7]){for(let tr=0;tr<400;tr++){const o=[];let s=0;while(s<N){const c=sizes[Math.floor(rng()*sizes.length)];if(s+c>N)break;o.push(c);s+=c}if(s===N)return o}const o=[];let s=N;while(s>=8){o.push(4);s-=4}const t={3:[3],4:[4],5:[5],6:[6],7:[7]}[s]||[4];return[...o,...t]}
if(typeof module!=='undefined')Object.assign(globalThis,{VOICES,NAMES,V,D,ST,isHand,isCym,isSkin,clone,mk,lenOf,slots,count,sig,meterName,grid,tidy,topBpm,STYLES,styleP,CELLS,ALLCELLS,DRESS,buildChop,fillWords});
