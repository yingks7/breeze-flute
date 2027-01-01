// ---------- learning to improvise, one idea at a time ----------
// Every lick is two bars. Lessons go: hear the idea → copy licks over the band → make up your own, with a job to do.
// A turn of "make" is {call: a lick the app plays first, you: [{do: her job, use: a lick to borrow, check: what to listen for}]}.
const JAM=[
{id:'j1',t:'One note is plenty',sub:'Rhythm first',style:'swing',bpm:92,set:['G4'],home:'G4',
 idea:'You don’t need clever notes to improvise. One note with a good rhythm already sounds like jazz.',
 ex:[['Plain','G4q G4q G4q G4q | G4w'],['With a rhythm','G4e G4e rq G4q. G4e | rq G4q G4h']],
 copy:{tip:'Whisper “too” into the flute to start each note. Copy my rhythm.',licks:['G4q G4q G4h | rw','G4e G4e G4q rq G4q | G4h rh','rq G4q G4e G4e G4q | G4h rh','G4q. G4e rq G4q | G4q G4q G4h']},
 make:{tip:'I play a rhythm on G. You answer with a different one, still only on G.',turns:[
  {call:'G4q G4q G4h | rw',you:[{do:'Your own rhythm on G',use:'G4e G4e G4q G4h | rw',check:'rhythm'}]},
  {call:'G4e G4e G4q rq G4q | G4h rh',you:[{do:'Start after a little wait',use:'rq G4e G4e G4h | G4h rh',check:'rhythm'}]},
  {call:'rq G4q G4q. G4e | G4h rh',you:[{do:'Long, short, short',use:'G4h G4e G4e G4q | G4h rh',check:'rhythm'}]},
  {call:'G4q. G4e G4h | rw',you:[{do:'Any rhythm you fancy',use:'G4q G4e G4e rq G4q | G4h rh',check:'rhythm'}]}]}},
{id:'j2',t:'Three friends',sub:'G, A and B',style:'swing',bpm:92,set:['G4','A4','B4'],home:'G4',
 idea:'Add A and B. Move to the note next door, and let the rhythm do the work.',
 ex:[['Plain','G4q A4q B4q A4q | G4w'],['With a rhythm','B4e A4e G4q rq A4q | G4q. A4e G4h']],
 copy:{tip:'Listen for the shape: does it go up, or come down?',licks:['G4q A4q B4h | rw','B4e A4e G4q rq A4q | G4h rh','G4e A4e B4q. A4e G4q | A4h rh','rq B4q A4e B4e A4q | G4h rh']},
 make:{tip:'I play three notes one way. You play them another way.',turns:[
  {call:'G4q A4q B4h | rw',you:[{do:'Start high and come down',use:'B4q A4q G4h | rw',check:'down'}]},
  {call:'B4e A4e G4q rq A4q | G4h rh',you:[{do:'Use all three, any order',use:'G4e A4e B4q A4q G4q | rw',check:'mix'}]},
  {call:'G4q B4q A4h | rw',you:[{do:'Repeat one of the notes',use:'B4e B4e B4q A4h | G4h rh',check:'mix'}]},
  {call:'G4e A4e B4q. A4e G4q | rw',you:[{do:'Your own tune on three notes',use:'A4q. B4e A4q G4q | G4h rh',check:'mix'}]}]}},
{id:'j3',t:'Say it, say it again',sub:'The secret of every good solo',style:'swing',bpm:92,set:['G4','A4','B4','D5','E5'],home:'G4',
 idea:'A little idea played three times is a solo. Play it, play it again, then change the ending.',
 ex:[['Wandering','G4q D5q A4q E5q | B4q D5q G4h'],['Saying it again','D5e B4e A4q D5e B4e A4q | D5e B4e A4q G4h']],
 copy:{tip:'Same riff, different endings. Notice which part changes.',licks:['D5e B4e A4q G4h | rw','D5e B4e A4q B4h | rw','D5e B4e A4q E5h | rw','D5e B4e A4e B4e G4h | rw']},
 make:{tip:'This time you get three goes in a row: a riff, the same again, then a new ending.',turns:[
  {call:'G4e A4e B4q D5h | rw',you:[{do:'Play a short riff',use:'G4e A4e B4q D5h | rw',check:'riff'},{do:'The same riff again',use:'G4e A4e B4q D5h | rw',check:'same'},{do:'Same start, new ending',use:'G4e A4e B4q G4h | rw',check:'ending'}]},
  {call:'E5q D5e B4e D5h | rw',you:[{do:'A new riff of your own',use:'E5q D5e B4e D5h | rw',check:'riff'},{do:'The same riff again',use:'E5q D5e B4e D5h | rw',check:'same'},{do:'Same start, new ending',use:'E5q D5e B4e G4h | rw',check:'ending'}]}]}},
{id:'j4',t:'Question and answer',sub:'Coming home to G',style:'swing',bpm:92,set:['G4','A4','B4','D5','E5'],home:'G4',
 idea:'G is home. End somewhere else and it sounds like a question. End on G and it sounds finished.',
 ex:[['A question','G4q A4q B4q A4e D5e | D5h rh'],['Its answer','D5q B4q A4q B4e A4e | G4h rh']],
 copy:{tip:'These are all answers. Feel each one land on G.',licks:['D5q B4q A4h | G4h rh','B4e D5e B4q A4q G4q | G4h rh','E5q D5e B4e A4q B4q | G4h rh','A4e B4e A4q B4h | G4h rh']},
 make:{tip:'I ask. You answer any way you like, as long as your last note is G.',ch:['G7|D7','G7|G7'],turns:[
  {call:'G4q B4q D5h | A4h rh',you:[{do:'Answer me, and end on G',use:'D5q B4q A4h | G4h rh',check:'home'}]},
  {call:'B4e D5e B4q A4h | D5h rh',you:[{do:'Start on the note I stopped on, end on G',use:'D5e B4e D5q B4q A4q | G4h rh',check:'home'}]},
  {call:'D5q E5q D5q B4q | A4h rh',you:[{do:'A short answer: three or four notes',use:'B4q A4q G4h | rw',check:'home'}]},
  {call:'G4e A4e B4q A4e B4e D5q | E5h rh',you:[{do:'A longer answer, then home',use:'E5q D5e B4e A4e B4e A4q | G4h rh',check:'home'}]}]}},
{id:'j5',t:'Leave a gap',sub:'Silence is part of the tune',style:'swing',bpm:92,set:['G4','A4','B4','D5','E5'],home:'G4',
 idea:'Good players stop often. A gap gives you time to breathe and think, and it makes the next idea sound important.',
 ex:[['No gaps','G4e A4e B4e A4e D5e B4e A4e B4e | D5e B4e A4e B4e A4e G4e A4e G4e'],['With a gap','D5e B4e A4q G4q rq | rh D5e B4e G4q']],
 copy:{tip:'Count the rests as carefully as the notes.',licks:['D5q B4q rh | G4h rh','rh G4e A4e B4q | rw','D5e B4e G4q rh | rh G4q G4q','rq B4e A4e G4q rq | rw']},
 make:{tip:'Play something short, then really stop. Let the band fill the space.',turns:[
  {call:'G4e A4e B4q rh | rw',you:[{do:'Play for one bar, then rest for one',use:'D5e B4e A4q G4h | rw',check:'gap'}]},
  {call:'D5q B4q G4q rq | rw',you:[{do:'Only three notes, then silence',use:'B4q A4q G4h | rw',check:'gap'}]},
  {call:'rh D5e B4e A4q | G4h rh',you:[{do:'Wait first, then come in',use:'rh A4e B4e G4q | G4h rh',check:'gap'}]},
  {call:'E5q D5q rh | rw',you:[{do:'Your own idea, with a gap',use:'E5e D5e B4q rh | rh A4q G4q',check:'gap'}]}]}},
{id:'j6',t:'Follow the chords',sub:'Landing on the right note',style:'swing',bpm:88,set:['G4','A4','B4','C5','D5'],home:'G4',
 idea:'When the chord changes, land on a note inside it. It sounds as if you knew what was coming, because you did.',
 ex:[['Ignoring the change','B4q A4q B4q B4q | B4h rh','G7|C7'],['Landing on C','B4q A4q B4q B4q | C5h rh','G7|C7']],
 copy:{tip:'The chord changes on the second bar, and my first note there fits it.',ch:['G7|C7','G7|C7','C7|G7','C7|G7','D7|G7','D7|G7','G7|D7','G7|D7'],licks:['B4q A4q B4q B4q | C5h rh','C5q A4q C5q C5q | B4h rh','A4q B4q C5q A4q | G4h rh','B4q D5q B4q G4q | A4h rh']},
 make:{tip:'Play what you like in the first bar. Be on the landing note when the second bar starts.',turns:[
  {ch:['G7|C7','G7|C7'],call:'B4q A4q B4q B4q | C5h rh',you:[{do:'Anything, then land on C',use:'G4q A4q B4q B4q | C5h rh',check:'land',on:'C5'}]},
  {ch:['C7|G7','C7|G7'],call:'C5q A4q C5q C5q | B4h rh',you:[{do:'Anything, then land on B',use:'G4q A4q C5q C5q | B4h rh',check:'land',on:'B4'}]},
  {ch:['G7|D7','G7|D7'],call:'B4q D5q B4q G4q | A4h rh',you:[{do:'Anything, then land on A',use:'G4q B4q D5q B4q | A4h rh',check:'land',on:'A4'}]},
  {ch:['D7|G7','D7|G7'],call:'A4q B4q C5q A4q | G4h rh',you:[{do:'Anything, then land on G',use:'D5q C5q A4q A4q | G4h rh',check:'land',on:'G4'}]}]}},
{id:'j7',t:'The blue note',sub:'B flat sliding into B',style:'swing',bpm:88,set:['G4','A4','Bb4','B4','D5'],home:'G4',
 idea:'B flat leans against the chord, then B puts it right. That little squeeze is the sound of the blues.',
 ex:[['Without it','B4q B4q G4h | rw'],['With the squeeze','Bb4e B4e G4q Bb4e B4e G4q | G4h rh']],
 copy:{tip:'Keep the B flat short. It wants to fall into the B.',licks:['Bb4e B4e G4h. | rw','G4q Bb4e B4e D5h | rw','D5q Bb4e B4e G4h | rw','G4e A4e Bb4e B4e G4h | rw']},
 make:{tip:'Put B flat then B somewhere in every answer.',ch:['G7|G7','G7|G7'],turns:[
  {call:'Bb4e B4e G4q rh | rw',you:[{do:'Start with the squeeze',use:'Bb4e B4e D5h. | rw',check:'blue'}]},
  {call:'G4q Bb4e B4e D5h | rw',you:[{do:'Hide it in the middle',use:'D5q Bb4e B4e G4h | rw',check:'blue'}]},
  {call:'D5q Bb4e B4e G4h | rw',you:[{do:'Play it twice',use:'Bb4e B4e G4q Bb4e B4e G4q | G4h rh',check:'blue'}]},
  {call:'G4e A4e Bb4e B4e G4h | rw',you:[{do:'Your own bluesy answer',use:'G4e Bb4e B4e G4e A4q G4q | G4h rh',check:'blue'}]}]}},
{id:'j8',t:'Your first solo',sub:'A whole 12-bar blues, planned',style:'swing',bpm:92,set:['G4','A4','B4','D5','E5'],home:'G4',
 idea:'A solo is a plan, not magic. This one uses everything so far: a riff, a repeat, a gap, a climb, and home.',
 ch:'G7|G7|G7|G7|C7|C7|G7|G7|D7|C7|G7|G7',map:[
  {do:'Play a short riff',use:'G4e A4e B4q D5h | rw',check:'riff'},{do:'Play it again',use:'G4e A4e B4q D5h | rw',check:'same'},{do:'A new idea, then a gap',use:'E5q D5q E5h | rw',check:'gap'},{do:'Come home to G',use:'D5e B4e A4q G4h | rw',check:'home'},{do:'Climb up to D or E',use:'A4q D5q A4q D5q | E5h D5h',check:'climb'},{do:'Slow down and finish on G',use:'B4e A4e G4q B4q A4q | G4w',check:'home'}]}];
const SOLOS=[
{id:'s1',t:'Bossa solo',sub:'Long, warm notes',style:'bossa',bpm:112,set:['E4','G4','A4','B4','D5'],home:'G4',idea:'In a bossa, hold on longer than feels natural. The guitar is busy so that you don’t have to be.',ch:'Gmaj7|Gmaj7|Am7|D7|Gmaj7|Em7|Am7|Gmaj7',map:[
  {do:'One long, warm note, then move',use:'B4h. A4q | B4h rh',check:'long'},{do:'The same idea, a step lower',use:'A4h. G4q | A4h rh',check:'long'},{do:'A few quicker notes, then a gap',use:'B4q. A4e G4q E4q | G4h rh',check:'gap'},{do:'Wind down to G',use:'A4q. B4e A4q E4q | G4w',check:'home'}]},
{id:'s2',t:'Gospel solo',sub:'Sing it out',style:'gospel',bpm:84,set:['E4','G4','A4','B4','D5','E5'],home:'G4',idea:'Think of a singer. Start with a call, lift it higher, then bring everyone home.',ch:'G|G7|C|G|Em7|Am7|D7|G',map:[
  {do:'Call out, up on D',use:'D5q. E5e D5q B4q | D5h rh',check:'riff'},{do:'Lift it up to E',use:'E5q. D5e E5h | D5h rh',check:'climb'},{do:'Answer down low',use:'B4q. A4e G4q E4q | A4h rh',check:'low'},{do:'Bring it home to G',use:'A4q. B4e A4q A4q | G4w',check:'home'}]},
{id:'s3',t:'Minor blues solo',sub:'Night Bus, home is E',style:'swing',bpm:100,set:['E4','G4','A4','B4','D5','E5'],home:'E4',idea:'Home is E this time, and the mood is darker. Play less and let each idea hang in the air.',ch:'Em7|Em7|Em7|Em7|Am7|Am7|Em7|Em7|C7|B7|Em7|Em7',map:[
  {do:'A cool, short riff',use:'E4e G4e A4q B4h | rw',check:'riff'},{do:'Play it again',use:'E4e G4e A4q B4h | rw',check:'same'},{do:'Go higher, then leave a gap',use:'A4e B4e D5q E5h | rw',check:'gap'},{do:'Come home to E',use:'B4q A4q G4q E4q | E4h rh',check:'home'},{do:'Climb to the top',use:'G4q B4q E5q D5q | B4h A4h',check:'climb'},{do:'Sink down and finish on E',use:'B4e A4e G4q A4q G4q | E4w',check:'home'}]}];
const lc=x=>x[0].toLowerCase()+x.slice(1),jamById=id=>JAM.concat(SOLOS).find(j=>j.id===id),nextJam=()=>JAM.concat(SOLOS).find(j=>!S.jam[j.id])||[...JAM,...SOLOS].sort((a,b)=>(S.jam[a.id]||0)-(S.jam[b.id]||0))[0];
const jamTune=(L,src,ch)=>readTune({id:L.id,t:L.t,key:'G',m:[4,4],bpm:L.bpm,swing:L.style==='swing',style:L.style,v:[[src,ch]]},0);

// ---- what to listen for in each job. n: notes [{m, b: beat in her two bars, d: beats}], c: {home, set, prev, on}
const pcs=m=>((m%12)+12)%12,heard=n=>n.slice(0,9).map(x=>nm(x.m)).join(' ');
const alike=(a,b)=>{const A=a.map(x=>x.m),B=b.map(x=>x.m),T=A.map(()=>Array(B.length+1).fill(0)).concat([Array(B.length+1).fill(0)]);for(let i=A.length-1;i>=0;i--)for(let j=B.length-1;j>=0;j--)T[i][j]=A[i]===B[j]?1+T[i+1][j+1]:Math.max(T[i+1][j],T[i][j+1]);return T[0][0]/Math.max(1,A.length,B.length)};
const longestGap=n=>{let g=n.length?n[0].b:8,e=0;n.forEach((x,i)=>{e=x.b+x.d;g=Math.max(g,(n[i+1]?n[i+1].b:8)-e)});return g};
const JOB={
 rhythm:n=>n.length>=3?[1,`A rhythm of ${n.length} notes. That works.`]:n.length&&n.some(x=>x.d>2.4)?[0,'That sounded like one long note. Whisper “too” to start each new one.']:[0,'Try at least three short notes.'],
 mix:n=>new Set(n.map(x=>x.m)).size>=2&&n.length>=3?[1,'Good shape.']:[0,'Use at least two different notes.'],
 down:n=>n.length>=3&&n[0].m>n[n.length-1].m?[1,'Down it came.']:[0,'Start on B and work down to G.'],
 riff:n=>n.length>=3?[1,'That’s your riff. Remember it.']:[0,'Make it three notes or more, so there’s something to repeat.'],
 same:(n,c)=>alike(n,c.prev)>=.6?[1,'The same again. Now it sounds like you meant it.']:[0,'That one was different. Keep your riff shorter, so it’s easy to repeat.'],
 ending:(n,c)=>{const a=c.prev,k=Math.min(2,a.length-1);if(n.length<2||!a.length)return[0,'Play the riff once more, and change only the last note.'];const s=n.slice(0,k).every((x,i)=>x.m===a[i].m),e=n[n.length-1].m!==a[a.length-1].m;return s&&e?[1,'Same start, new ending. That’s how solos are built.']:s?[0,'Good repeat. Now change the last note.']:[0,'Keep the first notes the same and change only the end.']},
 home:(n,c)=>pcs(n[n.length-1].m)===pcs(c.home)?[1,`You landed on ${nm(c.home)}. It sounds finished.`]:[0,`You stopped on ${nm(n[n.length-1].m)}. Finish on ${nm(c.home)} to come home.`],
 gap:n=>longestGap(n)>=1.7?[1,'Lovely space.']:[0,'Stop sooner. Leave at least two beats empty.'],
 land:(n,c)=>{const x=n.filter(x=>x.b>3.4&&x.b<5.1||x.b<=3.4&&x.b+x.d>4.5)[0];return x&&pcs(x.m)===pcs(c.on)?[1,`Right on ${nm(c.on)} as the chord changed.`]:x?[0,`You were on ${nm(x.m)} when the chord changed. Aim for ${nm(c.on)}.`]:[0,`Be playing ${nm(c.on)} when the second bar starts.`]},
 blue:n=>n.some((x,i)=>n[i+1]&&x.m===70&&n[i+1].m===71)?[1,'There’s the blues.']:n.some(x=>x.m===70)?[0,'I heard the B flat. Let it fall straight into B.']:[0,'Play B flat, then B right after it.'],
 climb:(n,c)=>Math.max(...n.map(x=>x.m))>=c.set[c.set.length-2]?[1,`You reached ${nm(Math.max(...n.map(x=>x.m)))}. Nice lift.`]:[0,`Go higher. Aim for ${nm(c.set[c.set.length-1])}.`],
 low:(n,c)=>Math.min(...n.map(x=>x.m))<=c.set[1]?[1,'Good, down in the warm notes.']:[0,`Go lower. Try ${nm(c.set[1])} and ${nm(c.set[0])}.`],
 long:n=>n.some(x=>x.d>=1.8)?[1,'A proper long note.']:[0,'Hold one note for at least two beats.']};
function judge(s,ns,c){if(ns.length<(s.copy?1:2)&&!(/long|rhythm/.test(s.check)&&ns.length))return{ok:0,quiet:!ns.length,say:ns.length?'I only caught one note there. Play a little more.':'I didn’t hear you there. Just borrow my lick.'};
 if(s.copy){const r=matchLick(ns.map(x=>({m:x.m,t:x.b})),s.tg,1);if(r.score>.6||r.hits===s.tg.length)S.lag=S.lag*.7+clamp(S.lag+r.lag*c.q,0,.35)*.3;
   if(r.score>=.8)return{ok:1,say:'Spot on.'};if(r.score>=.52)return{ok:1,say:'You got the shape of it.'};const right=ns.filter(x=>s.tg.some(g=>g.midi===x.m)).length/ns.length;
   return{ok:0,say:ns.length<=s.tg.length*.5?'I heard fewer notes than that. Say “too” to start each one.':right>.7?'Right notes. Listen once more for the rhythm.':'Different notes that time. Follow the page as I play.'}}
 const [ok,say]=JOB[s.check](ns,c);return{ok,say}}

// ---------- screens ----------
function jamHome(){const nx=nextJam(),T=JAM,row=(j,i)=>`<button class="stop ${i%2?'r':''} ${S.jam[j.id]?'done':j===nx?'cur':''}" data-id="${j.id}"><span class="nh">${ic('jam')}</span><span class="lab"><b>${j.t}</b><small>${j.sub}</small>${stars(S.jam[j.id]||0)}</span></button>`;
 app.innerHTML=`<main class="page"><header class="hero" style="padding-bottom:16px"><h1>Learn to jam</h1><p class="sub">Improvising is a handful of small tricks. Learn one at a time: hear it, copy it, then use it with the band.</p></header><section class="set"><h2>${nx.t}</h2><p>${nx.idea}</p>${btn('go',S.jam[nx.id]?'Play it again':'Start','go wide','play')}</section>
 <section class="unit"><h2>The tricks</h2><p>Eight short lessons, about five minutes each</p></section><div class="path">${pathLines(T.length)}${T.map(row).join('')}</div><section class="unit"><h2>Solos in other styles</h2><p>A plan to follow, then your own</p></section><div class="path">${pathLines(SOLOS.length)}${SOLOS.map(row).join('')}</div><div style="height:24px"></div></main>${tabs('jam')}`;
 on('[data-tab]',e=>home(e.dataset.tab));on('[data-id]',e=>run([{type:'jam',id:e.dataset.id}]));on('#go',()=>run([{type:'jam',id:nx.id}]))}

// one lesson: intro, then its rounds
function jam(it){const L=jamById(it.id),rounds=L.map?[{k:'watch'},{k:'with'},{k:'own'}]:[{k:'copy'},{k:'make'}],got=[];
 const go=i=>{leave();if(i<rounds.length)jamRound(L,rounds[i],i/(rounds.length),res=>{if(res)got[i]=res;go(i+1)},()=>go(i));else{const a=got.flat().filter(Boolean),n=!Mic.on||!a.length?1:(x=>x>=.75?3:x>=.45?2:1)(a.reduce((s,r)=>s+r.ok,0)/a.length);S.jam[L.id]=Math.max(S.jam[L.id]||0,n);note('jam',L.id,n);next()}};
 jamIntro(L,()=>go(0))}
function jamIntro(L,start){let cur=null;const bpm=()=>S.bpm[L.id]??L.bpm;
 app.innerHTML=`${bar()}<main class="page"><div class="head"><h1>${L.t}</h1><p style="font-size:17px;margin-top:6px">${L.idea}</p></div><div style="padding:0 16px 20px;display:grid;gap:14px">${L.ex?L.ex.map(([n],i)=>`<section class="card ex"><div class="hd"><h3>${n}</h3>${btn('e'+i,'Listen','sm','play')}</div><div class="score" id="x${i}"></div></section>`).join(''):`<section class="card"><h3>The plan</h3><div class="list">${L.map.map((m,i)=>`<div><b style="width:64px;flex:none">Bars ${i*2+1}–${i*2+2}</b><span>${m.do}</span></div>`).join('')}</div></section>`}
 <section class="card"><h3>Your notes</h3><div class="chips sm" style="padding:0">${chipHTML(L)}</div><div class="fingrow" style="padding:0"></div></section><section class="card"><div id="tp"></div></section></div></main><div class="ctl" style="background:var(--sky)">${btn('go',L.ex?'Copy me':'Watch me first','go')}</div>`;wireBar();chipWire();
 tempo($('#tp'),L.id,L.bpm,L.bpm,v=>Snd.tempo(v));on('#go',start);
 (L.ex||[]).forEach(([,src,ch],i)=>{const r=jamTune(L,src,ch||'G7|G7'),sc=drawScore($('#x'+i),r,{width:$('#x'+i).clientWidth}),b=$('#e'+i),off=()=>{sc.at(-1);b.innerHTML=ic('play')+'Listen';cur=null};b.onclick=()=>{const was=cur===b;if(cur){Snd.stop();cur.off()}if(was)return;cur=b;b.off=off;b.innerHTML=ic('stop')+'Stop';Snd.start({r,bpm:bpm(),band:true,flute:true,vol:S.band*.85,onNote:k=>sc.at(k),onEnd:off})}})}
const chipHTML=L=>L.set.map(p=>`<button data-m="${midiOf(p)}" class="${p===L.home?'home':''}">${midiOf(p)<65?'<small>low</small>':''}${pretty(p)}${p===L.home&&L.set.length>1?'<span class="hm">home</span>':''}</button>`).join('');
function chipWire(){const f=m=>{const e=$('.fingrow');if(e)e.innerHTML=`<b>${nm(m)}</b>${fingerSVG(m)}`};on('.chips button',e=>{f(+e.dataset.m);if(!Snd.on)Snd.one(+e.dataset.m)});const h=$('.chips .home');h&&f(+h.dataset.m)}

// build the two-bar slots for a round
function slots(L,R){const out=[];if(R.k==='copy')L.copy.licks.forEach((l,i)=>{const ch=L.copy.ch||['G7|G7','G7|C7'];out.push({app:1,lick:l,ch:ch[(i*2)%ch.length],do:'Listen'},{lick:l,ch:ch[(i*2+1)%ch.length],copy:1,do:'Copy it back'})});
 else if(R.k==='make')L.make.turns.forEach(t=>{const ch=t.ch||L.make.ch||['G7|C7','G7|C7'];out.push({app:1,lick:t.call,ch:ch[0],do:'Listen to me'});t.you.forEach((y,i)=>out.push({...y,lick:y.use,ch:ch[(i+1)%ch.length]}))});
 else{const c=L.ch.split('|');L.map.forEach((m,i)=>out.push({...m,lick:m.use,ch:c.slice(i*2,i*2+2).join('|'),app:R.k==='watch'}))}return out}
function jamRound(L,R,frac,done,again){const T={copy:['Copy me',L.copy&&L.copy.tip],make:['Now you make it up',L.make&&L.make.tip],watch:['Watch me first','I’ll play a solo that follows the plan. See what each part is for.'],with:['Your turn, with help','Same plan. Play my ideas as written, or bend them.'],own:['Now your own','Same plan, your notes. Tap Peek if you get stuck.']}[R.k],sl=slots(L,R),r=jamTune(L,sl.map(s=>s.app?s.lick:'rw | rw').join(' | '),sl.map(s=>s.ch).join('|')),set=L.set.map(midiOf),home=midiOf(L.home);
 let bpm=S.bpm[L.id]??L.bpm,peek=R.k!=='own',res=[],fr=[],cur=-1,sc=null,view=null,live=true,notes=[];
 app.innerHTML=`${bar()}<div class="head"><h2>${T[0]}</h2><p>${T[1]}</p></div><div class="sheet jam idle"><div class="map">${sl.filter(s=>R.k==='watch'||!s.app).map(()=>'<i></i>').join('')}</div><div class="turn"><b></b><p></p><div class="beats">${'<i></i>'.repeat(8)}</div></div><p class="cap"></p><div class="scorebox" style="min-height:118px"><div class="score"></div></div><div class="verd" aria-live="polite"></div><div class="chips sm">${chipHTML(L)}</div><div class="fingrow"></div><canvas class="lane" style="height:74px" aria-hidden="true"></canvas><div id="tp"></div><div class="ctl"></div></div>`;wireBar();chipWire();
 $('.prog i').style.width=(Q.i+.1+frac*.85)/Q.items.length*100+'%';
 const lane=new Lane($('.lane'),{lo:Math.min(...set),hi:Math.max(...set)+(set.length<3?4:1),want:()=>null}),cap=$('.cap'),turn=(c,a,b)=>{$('.turn').className='turn '+c;$('.turn b').textContent=a;$('.turn p').textContent=b||''},bars=$$('.map i'),mapIx=i=>sl.slice(0,i).filter(s=>R.k==='watch'||!s.app).length;
 const show=s=>{const e=$('.score');e.textContent='';sc=null;if(!s)return;cap.textContent=s.app?'My lick':s.copy?'Play this':peek?'Stuck? Play this':'';if(!s.app&&!s.copy&&!peek)return;view=jamTune(L,s.lick,s.ch);sc=drawScore(e,view,{width:$('.scorebox').clientWidth-16})};
 const idle=()=>{live=false;$('.sheet').classList.add('idle');Mic.cb=null;cur=-1;$('#tp').hidden=false;show(sl[R.k==='own'?sl.length:0]||null);if(R.k==='own')cap.textContent='';turn('',R.k==='watch'?'Ready to listen?':'Ready?',R.k==='watch'?'Just watch and listen':sl[0].app?'I go first':'First job: '+lc(sl[0].do));$('.verd').textContent='';$$('.beats i').forEach(x=>x.classList.remove('on'));
  $('.ctl').innerHTML=btn('p','Start','go','play');on('#p',play)};
 const verdict=i=>{const s=sl[i];if(s.app||res[i]||!Mic.on)return;const q=Snd.q||60/bpm,a=Snd.at(i*8)+S.lag,z=Snd.at(i*8+8)+S.lag,f=fr.filter(x=>x.t>a-.12&&x.t<z+.02),off=tuningOf(fr),ns=notesOf(f,Math.min(...set)-3,Math.max(...set)+8,off).map(n=>({m:n.m,b:(n.t-a)/q,d:(n.e-n.t)/q})).filter(n=>n.b<7.8);
   // ignore the tail of my own lick or a late last note from the slot before
   while(ns.length>1&&ns[0].b*q<-.07&&ns[0].d*q<.3)ns.shift();if(s.copy){const t=jamTune(L,s.lick,s.ch),sw=L.style==='swing'?swingMap:x=>x;s.tg=t.targets.map(g=>({s:sw(g.b),midi:g.midi}))}
   const c={home,set,q,on:s.on&&midiOf(s.on),prev:notes[notes.length-1]||[]};if(s.check==='riff')notes=[];const v=judge(s,ns,c);if(!s.check||s.check!=='same'||v.ok)notes.push(ns);res[i]={...v,do:s.do,heard:heard(ns)};bars[mapIx(i)]&&bars[mapIx(i)].classList.add(v.ok?'ok':'so');const e=$('.verd');if(e){e.textContent=v.say;e.className='verd '+(v.ok?'':'so')}};
 const loop=()=>{if(!live||!Snd.on)return;const lag=Snd.ctx.outputLatency||0,t=Snd.ctx.currentTime-lag,b=(t-Snd.t0)/Snd.q,i=Math.floor(b/8);if(cur>=0&&Snd.ctx.currentTime>Snd.at(cur*8+8)+S.lag+.05)verdict(cur);
   if(b>=0&&i<sl.length){if(i!==cur){if(cur>=0&&!res[cur]&&!sl[cur].app){const k=cur;setTimeout(()=>live&&verdict(k),(S.lag+.06)*1000)}cur=i;const s=sl[i],nx=sl[i+1];show(s);bars.forEach((x,k)=>x.classList.toggle('cur',k===mapIx(i)&&(R.k==='watch'||!s.app)));turn(s.app?'':'you',s.app?(R.k==='watch'?s.do:'Listen'):s.copy?'Copy it':s.do,s.app&&R.k!=='watch'?(nx.copy?'':'Your job: '+lc(nx.do)):nx&&!nx.app&&!s.copy?'Next: '+lc(nx.do):'')}
    const k=b-i*8;$$('.beats i').forEach((x,j)=>x.classList.toggle('on',j<=k));if(sc&&view){const sw=L.style==='swing'?swingMap:x=>x;let n=-1;view.notes.forEach((x,j)=>{if(sw(x.b)<=k+.02)n=j});sc.at(n)}}
   requestAnimationFrame(loop)};
 const play=()=>{live=true;$('.sheet').classList.remove('idle');$('.sheet').scrollTop=0;res=[];fr=[];notes=[];lane.fr=[];cur=-1;bars.forEach(x=>x.className='');$('#tp').hidden=true;$('.ctl').innerHTML=(R.k==='own'?btn('k','Peek',''):'')+btn('p','Stop','','stop');on('#p',()=>{Snd.stop();Mic.rec=null;$('.count')?.remove();idle()});on('#k',()=>{peek=!peek;if(cur>=0)show(sl[cur])});turn('','Get ready','');show(sl[0]);
  Mic.cb=Mic.on?f=>{fr.push(f);lane.add(f);$$('.chips button').forEach(x=>x.classList.toggle('lit',f.m!=null&&Math.abs(f.m-x.dataset.m)<.6))}:null;
  Snd.start({r,bpm,band:true,flute:true,vol:S.band*.85,lead:.2,tail:.45,onCount:n=>{$('.count')?.remove();const c=document.createElement('div');c.className='count';c.textContent=n;$('.sheet').append(c);$('.sheet').style.position='relative';setTimeout(()=>c.remove(),420)},onEnd:()=>{if(Mic.on)sl.forEach((s,i)=>!s.app&&verdict(i));const rec=Mic.take();live=false;Mic.cb=null;if(R.k==='watch')return done(null);jamResult(L,R,res.filter(Boolean),rec,done,again)}});if(Mic.on)Mic.record();loop()};
 cleanup=()=>{live=false;lane.stop()};tempo($('#tp'),L.id,L.bpm,L.bpm,v=>{bpm=v});idle()}
function jamResult(L,R,res,rec,done,again){const ok=res.filter(r=>r.ok).length,none=res.length&&res.every(r=>r.quiet),last=R.k==='make'||R.k==='own';leave();
 app.innerHTML=`${bar()}<main class="res"><div class="top"><h1>${!res.length?'How did that feel?':none?'I couldn’t hear you':ok===res.length?'That was jazz':ok>=res.length/2?'It’s coming':ok?'Good start':'Not quite yet'}</h1><p style="margin-top:6px;font-size:17px">${!res.length?'Turn on the microphone and I can tell you what worked.':none?'Bring the phone a little closer and try again.':`${ok} of ${res.length} ${R.k==='copy'?'licks matched':'jobs done'}.`}</p></div>
 ${res.length&&!none?`<section class="card list">${res.map((r,i)=>`<div class="${r.ok?'':'so'}">${ic(r.ok?'check':'again')}<div><b>${R.k==='copy'?'Lick '+(i+1):r.do}</b><p>${r.say}${r.heard?'<br>I heard '+r.heard:''}</p></div></div>`).join('')}</section>`:''}
 ${rec&&res.length&&!none?btn('hy','Hear yourself','wide','ear'):''}${btn('ag','Again','wide','again')}</main><div class="ctl" style="background:var(--sky)">${btn('nx',R.k==='copy'?'Now make it up':R.k==='with'?'Now your own':'Finish','go')}</div>`;wireBar();
 let stopClip=null;const quiet=()=>{stopClip&&stopClip();stopClip=null};cleanup=quiet;on('#hy',b=>{if(stopClip){quiet();b.innerHTML=ic('ear')+'Hear yourself';return}b.innerHTML=ic('stop')+'Stop';stopClip=Snd.clip(rec.pcm,rec.sr,()=>{stopClip=null;b.innerHTML=ic('ear')+'Hear yourself'})});
 if(last&&ok===res.length&&ok&&Snd.buf.hp&&Snd.buf.hp.ready)Snd.chime(3);on('#ag',()=>{quiet();again()});on('#nx',()=>{quiet();done(res)})}
