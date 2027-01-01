// ---------- sheet music on screen ----------
// Draws a tune (or some of its bars) into el. Returns mark(i, state) to colour note i, and show(i) to bring it into view.
function drawScore(el,r,o={}){const V=Vex.Flow,W=Math.max(280,o.width||el.clientWidth||340),first=o.bars?o.bars[0]:0,lastB=o.bars?o.bars[1]:r.bars.length-1,key=r.tune.key,six=r.tune.m[1]===8;
 const X={w:'w',h:'h',q:'q',e:'8',s:'16'},map={},line={};el.textContent='';
 // fill each line with as many bars as read comfortably
 const cost=b=>b.notes.reduce((s,n)=>s+(n.len==='w'?46:n.len==='h'?36:n.len==='s'?19:n.len==='e'?22:28)+(n.p&&/[#b]/.test(n.p)?5:0),14),rows=[];let row=[],c=72;
 for(let i=first;i<=lastB;i++){const k=cost(r.bars[i]);if(row.length&&(c+k>W||row.length>=(W>700?5:4))){rows.push(row);row=[];c=56}row.push(i);c+=k}rows.push(row);
 const H=104,rd=new V.Renderer(el,V.Renderer.Backends.SVG);rd.resize(W,rows.length*H+12);const cx=rd.getContext(),svg=el.querySelector('svg');svg.setAttribute('role','img');svg.setAttribute('aria-label','Sheet music: '+r.tune.t);
 cx.setFillStyle('#14264f');cx.setStrokeStyle('#14264f');const beams=[];
 rows.forEach((bs,ri)=>{const y=ri*H-8,head=ri===0&&first===0?(key==='C'?64:82):(key==='C'?42:key==='D'?66:56),ks=bs.map(i=>cost(r.bars[i])),sum=ks.reduce((a,b)=>a+b),full=ri<rows.length-1||sum>(W-head)*.62||rows.length===1&&sum>(W-head)*.45,room=(full?W-4:Math.min(W-4,head+sum*1.35))-head;let x=2;
  bs.forEach((bi,j)=>{const B=r.bars[bi],w=ks[j]/sum*room+(j===0?head:0),st=new V.Stave(x,y,w,{space_above_staff_ln:4});st.setStyle({strokeStyle:'#8da2c4',fillStyle:'#14264f'});
   if(j===0){st.addClef('treble');if(key!=='C')st.addKeySignature(key);if(bi===first&&first===0)st.addTimeSignature(r.tune.m.join('/'))}
   if(bi===r.bars.length-1)st.setEndBarType(V.Barline.type.END);st.setContext(cx).draw();
   const vs=B.notes.map(n=>{const s=new V.StaveNote({keys:[n.p?n.p.replace(/^([A-G])([#b]?)(\d)$/,(_,a,b,c)=>a.toLowerCase()+b+'/'+c):'b/4'],duration:X[n.len]+(n.dot?'d':'')+(n.p?'':'r'),auto_stem:true});if(n.dot)V.Dot.buildAndAttach([s],{all:true});map[n.i]=s;line[n.i]=ri;return s});
   const v=new V.Voice({num_beats:B.len,beat_value:4}).setMode(V.Voice.Mode.SOFT).addTickables(vs);V.Accidental.applyAccidentals([v],key);
   const bm=V.Beam.generateBeams(vs,{groups:six?[new V.Fraction(3,8)]:[new V.Fraction(r.tune.m[0]===4&&B.notes.every(n=>n.len==='e'&&n.p)?2:1,4)],flat_beams:false});
   new V.Formatter().joinVoices([v]).format([v],Math.max(20,st.getNoteEndX()-st.getNoteStartX()-12));v.draw(cx,st);bm.forEach(b=>b.setContext(cx).draw());x+=w});
 });
 const has=i=>map[i],part=(C,a,b,f)=>{if(!has(a)&&!has(b))return;if(has(a)&&has(b)&&line[a]===line[b])f(map[a],map[b]);else{if(has(a))f(map[a],undefined);if(has(b))f(undefined,map[b])}};
 r.notes.forEach(n=>{if(n.tie&&(has(n.i)||has(n.i+1)))part(0,n.i,n.i+1,(a,b)=>new V.StaveTie({first_note:a,last_note:b,first_indices:[0],last_indices:[0]}).setContext(cx).draw())});
 cx.setStrokeStyle('#2f6fb0');cx.setFillStyle('#2f6fb0');
 r.slurs.forEach(([a,b])=>{if(has(a)&&has(b)&&line[a]===line[b]){const na=map[a],nb=map[b],ys=[];for(let i=a;i<=b;i++)if(map[i]&&r.notes[i].p)ys.push(Math.min(map[i].getYs()[0],map[i].hasStem()&&map[i].getStemDirection()===1?map[i].getStemExtents().topY:1e3));
   const x1=na.getAbsoluteX()+6,x2=nb.getAbsoluteX()+6,top=Math.min(...ys)-9,y1=Math.min(ys[0]-7,top+13),y2=Math.min(ys[ys.length-1]-7,top+13),p=document.createElementNS('http://www.w3.org/2000/svg','path'),m=(x2-x1)*.25;
   p.setAttribute('d',`M${x1} ${y1}C${x1+m} ${top-5} ${x2-m} ${top-5} ${x2} ${y2}C${x2-m} ${top-2.6} ${x1+m} ${top-2.6} ${x1} ${y1}Z`);p.setAttribute('class','slur');svg.append(p)}});
 r.notes.forEach(n=>{if(!map[n.i])return;const g=map[n.i].getSVGElement();if(!g)return;g.classList.add('nt');g.dataset.i=n.i;
   if(n.breath){const t=document.createElementNS('http://www.w3.org/2000/svg','text');const nx=map[n.i+1]&&line[n.i+1]===line[n.i]?map[n.i+1].getAbsoluteX()-9:map[n.i].getAbsoluteX()+Math.min(30,18+n.d*6);t.setAttribute('x',Math.min(W-9,nx));t.setAttribute('y',line[n.i]*H+34);t.setAttribute('class','breath');t.textContent='’';svg.append(t)}
   if(n.p){const b=document.createElementNS('http://www.w3.org/2000/svg','rect');b.setAttribute('x',map[n.i].getAbsoluteX()-7);b.setAttribute('y',line[n.i]*H+14);b.setAttribute('width',26);b.setAttribute('height',H-22);b.setAttribute('class','tap');b.dataset.i=n.i;svg.append(b)}});
 const now=document.createElementNS('http://www.w3.org/2000/svg','rect');now.setAttribute('class','now');now.setAttribute('rx',11);now.setAttribute('width',26);now.setAttribute('height',H-22);now.style.display='none';svg.prepend(now);
 let curLine=-1;const api={svg,rows:rows.length,
  mark(i,s){const g=map[i]&&map[i].getSVGElement();if(g){g.classList.remove('good','rough','miss','low','high','quiet');if(s)g.classList.add(s)}},
  clear(){svg.querySelectorAll('.nt').forEach(g=>g.classList.remove('good','rough','miss','low','high','quiet'));svg.querySelectorAll('.bump').forEach(x=>x.remove());api.at(-1)},
  at(i){const n=map[i];if(!n){now.style.display='none';return}now.style.display='';now.setAttribute('x',n.getAbsoluteX()-6);now.setAttribute('y',line[i]*H+12);if(line[i]!==curLine){curLine=line[i];const sc=el.closest('.scorebox');if(sc){const h=sc.clientHeight,top=line[i]*H,end=Math.min(rows.length,line[i]+2)*H+12+el.offsetTop;if(line[i]===0||top<sc.scrollTop||end>sc.scrollTop+h)sc.scrollTo({top:line[i]===0?0:Math.max(0,Math.min(top,end-h+4)),behavior:'smooth'})}}},
  bump(i){const a=map[i-1],b=map[i];if(!a||!b||line[i-1]!==line[i])return;const z=document.createElementNS('http://www.w3.org/2000/svg','path'),x1=a.getAbsoluteX()+10,x2=b.getAbsoluteX()+2,y=line[i]*H+92,k=(x2-x1)/4;z.setAttribute('d',`M${x1} ${y}l${k} -5l${k} 10l${k} -10l${k} 5`);z.setAttribute('class','bump');svg.append(z)}};
 return api}

// ---------- fingerings ----------
// T thumb, 1 2 3 left hand, g the G sharp key, 4 5 6 right hand, e the E flat key, c low C sharp, C low C
const FING={60:'T123456cC',61:'T123456c',62:'T123456',63:'T123456e',64:'T12345e',65:'T1234e',66:'T1236e',67:'T123e',68:'T123ge',69:'T12e',70:'T14e',71:'T1e',72:'1e',73:'e',74:'T23456',75:'T23456e',76:'T12345e',77:'T1234e',78:'T1236e',79:'T123e',80:'T123ge',81:'T12e',82:'T14e',83:'T1e',84:'1e',85:'e',86:'T23e'};
const FNAME={T:'left thumb',1:'left first finger',2:'left middle finger',3:'left ring finger',g:'left little finger',4:'right first finger',5:'right middle finger',6:'right ring finger',e:'right little finger',c:'right little finger',C:'right little finger'};
const moved=(a,b)=>{const A=FING[a]||'',B=FING[b]||'';return[...'T123g456ecC'].filter(k=>A.includes(k)!==B.includes(k))};
function fingerSVG(m,hot=[]){const f=FING[m]||'',K=[['1',62,20],['2',88,20],['3',114,20],['4',160,20],['5',186,20],['6',212,20]],on=k=>f.includes(k),c=k=>`class="k${on(k)?' on':''}${hot.includes(k)?' hot':''}"`;
 return`<svg viewBox="0 0 262 52" class="fing" role="img" aria-label="Fingering for ${nameOf(m)}: ${[...f].map(k=>FNAME[k]).join(', ')||'all open'}"><rect x="2" y="11" width="258" height="18" rx="9" class="tube"/>`+K.map(([k,x,y])=>`<circle cx="${x}" cy="${y}" r="10.5" ${c(k)}/>`).join('')+
 `<rect x="40" y="35" width="26" height="12" rx="6" ${c('T')}/><rect x="126" y="33" width="20" height="9" rx="4.5" ${c('g')}/><rect x="225" y="6" width="11" height="17" rx="5" ${c('e')}/><rect x="238" y="6" width="9" height="13" rx="4" ${c('c')}/><rect x="238" y="21" width="9" height="13" rx="4" ${c('C')}/></svg>`}
if(typeof module!=='undefined')module.exports={FING,moved,FNAME};
