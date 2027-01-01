// ---------- the tunes ----------
// A note is pitch + length: w h q e s (whole, half, quarter, eighth, sixteenth), "." dotted, "~" tied to the next.
// "," after a note is a place to breathe. "(" and ")" are slurs. "r" is a rest. Bars are split by "|".
// v: [simple, the real tune, the full version]. Chords sit under the bars one for one; "-" is the pick-up bar.
const UNITS=[
 {name:'Easy air',sub:'Five friendly notes, G up to D'},
 {name:'Going low',sub:'F sharp, E and low D join in'},
 {name:'Over the bridge',sub:'The C to D crossing, made smooth'},
 {name:'Up top',sub:'Into the second octave'},
 {name:'Showtime',sub:'Ragtime, Bach with a swing, and a blues'}];
const TUNES=[
{id:'ode',u:0,t:'Ode to Joy',by:'Beethoven',yr:'1824',kind:'Classical',hook:'The finale of his Ninth Symphony. He was almost completely deaf when it was first performed.',key:'G',m:[4,4],bpm:104,style:'march',v:[
 ['(B4h D5h) | (D5h B4h) | (G4h B4h) | A4w , | (B4h D5h) | (D5h B4h) | (G4h A4h) | G4w','G|G|G|D7|G|G|G D7|G'],
 ['B4q (B4q C5q D5q) | (D5q C5q B4q A4q) | G4q (G4q A4q B4q) | B4q. A4e A4h , | B4q (B4q C5q D5q) | (D5q C5q B4q A4q) | G4q (G4q A4q B4q) | A4q. G4e G4h','G|G D7|G|G D7|G|G D7|G|D7 G'],
 ['B4q (B4q C5q D5q) | (D5q C5q B4q A4q) | G4q (G4q A4q B4q) | A4q. G4e G4h , | A4q (A4q B4q G4q) | A4q (B4e C5e B4q G4q) | A4q (B4e C5e B4q A4q) | (G4q A4q) D4h , | B4q (B4q C5q D5q) | (D5q C5q B4q A4q) | G4q (G4q A4q B4q) | A4q. G4e G4h','G|G D7|G|D7 G|D7|D7 G|D7 B7|C D7|G|G D7|G|D7 G']]},
{id:'saints',u:0,t:'When the Saints Go Marching In',by:'New Orleans traditional',yr:'',kind:'Jazz',hook:'The tune every New Orleans band knows. Let the quarters bounce.',key:'G',m:[4,4],bpm:132,swing:1,style:'swing',v:[
 ['(G4h B4h) | D5w , | (G4h B4h) | D5w , | (D5h B4h) | (G4h B4h) | A4w , | G4w','G|G|G|G|G|G|D7|G'],
 ['rq (G4q B4q C5q) | D5w , | rq (G4q B4q C5q) | D5w , | rq (G4q B4q C5q) | (D5h B4h) | (G4h B4h) | A4w , | rq B4q (B4q A4q) | G4h. G4q | B4h D5q D5q | C5w , | rh (B4q C5q) | (D5h B4h) | (G4h A4h) | G4w','G|G|G|G|G|G|G|D7|D7|G|G7|C|C|G|G D7|G'],
 ['rq (G4q B4q C5q) | (D5q. E5e D5h) , | rq (G4e A4e B4q C5q) | (D5q. E5e D5q) , rq | rq (G4q B4q C5q) | (D5q E5e D5e B4q A4q) | (G4q A4e Bb4e B4q G4q) | A4h. , rq | rq (B4q Bb4q A4q) | G4h. G4q | (B4q D5q E5e D5q.) | C5h. , rq | rh (B4q C5q) | (D5q E5e D5e B4q G4q) | (G4q Bb4q A4q F#4q) | G4w','G|G|G|G|G|G|G|D7|D7|G|G7|C|C|G|G D7|G']]},
{id:'largo',u:0,t:'Largo, New World Symphony',by:'Dvořák',yr:'1893',kind:'Classical',hook:'Written while he was living in New York. It later became the song “Goin’ Home”.',key:'G',m:[4,4],bpm:76,style:'strings',v:[
 ['(B4h D5h) | (B4h G4h) , | (A4h B4h) | A4w , | (B4h D5h) | (B4h G4h) , | (A4h B4h) | G4w','G|Em|Am D7|D7|G|Em|D7 G|G'],
 ['(B4q. D5e) D5h | (B4q. A4e G4h) , | (A4q. B4e D5q. B4e) | A4w , | (B4q. D5e) D5h | (B4q. A4e G4h) , | (A4q. B4e A4q. G4e) | G4w','G|Em|Am D7|D7|G|Em|Am D7|G'],
 ['(B4q. D5e) D5h | (B4q. A4e G4h) , | (A4q. B4e D5q. B4e) | A4w , | (E5q G5q) G5h | (F#5q D5q E5h) , | (E5q G5q F#5q D5q) | E5w , | (B4q. D5e) D5h | (B4q. A4e G4h) , | (A4q. B4e A4q. G4e) | G4w','G|Em|Am D7|D7|Em|Bm Em|C Bm|Em D7|G|Em|Am D7|G']]},
{id:'kettle',u:0,t:'Kettle’s On Blues',by:'Made for this app',yr:'',kind:'Jazz',hook:'A 12-bar blues: one little riff that keeps coming back. Lazy is good.',key:'G',m:[4,4],bpm:112,swing:1,style:'swing',v:[
 ['(G4h B4h) | G4h , rh | (G4h B4h) | G4h , rh | (G4h C5h) | G4h , rh | (G4h B4h) | G4h , rh | (A4h C5h) | (G4h C5h) , | (G4h B4h) | G4w','G7|G7|G7|G7|C7|C7|G7|G7|D7|C7|G7 D7|G7'],
 ['(G4q A4q B4q. A4e) | G4h , rh | (G4q A4q B4q. A4e) | G4h , rh | (G4q A4q C5q. A4e) | G4h , rh | (G4q A4q B4q. A4e) | G4h , rh | A4q (A4q C5q. A4e) | G4q (G4q C5q. A4e) , | (G4q A4q B4q A4q) | G4w','G7|G7|G7|G7|C7|C7|G7|G7|D7|C7|G7 D7|G7'],
 ['(G4e A4e Bb4e B4e D5q B4q) | G4h , rh | (G4e A4e Bb4e B4e D5q B4q) | G4h , rh | (G4e A4e Bb4q C5q A4q) | G4h , rh | (G4e A4e Bb4e B4e D5q B4q) | G4h , rh | (D5q C5e A4e F#4q A4q) | (C5q A4e G4e E4q G4q) , | (G4e A4e Bb4e B4e D5q B4q) | G4w','G7|G7|G7|G7|C7|C7|G7|G7|D7|C7|G7|G7']]},
{id:'canon',u:1,t:'Canon',by:'Pachelbel',yr:'about 1690',kind:'Classical',hook:'Eight notes walking downstairs. The band loops under you, so just float.',key:'G',m:[4,4],bpm:80,style:'canon',v:[
 ['(B4h A4h) | (G4h F#4h) , | (E4h D4h) | (E4h F#4h) | G4w','G D|Em Bm|C G|C D7|G'],
 ['(B4h A4h) | (G4h F#4h) , | (E4h D4h) | (E4h F#4h) , | (B4q. C5e A4q. B4e) | (G4q. A4e F#4q. G4e) , | (E4q. F#4e D4q. E4e) | (E4q G4q F#4q A4q) | G4w','G D|Em Bm|C G|C D7|G D|Em Bm|C G|C D7|G'],
 ['(B4h A4h) | (G4h F#4h) , | (E4h D4h) | (E4h F#4h) , | (G5h F#5h) | (E5h D5h) , | (C5h B4h) | (C5h A4h) , | (B4q. C5e A4q. B4e) | (G4q. A4e F#4q. G4e) , | (E4q. F#4e D4q. E4e) | (E4q G4q F#4q A4q) | G4w','G D|Em Bm|C G|C D7|G D|Em Bm|C G|C D7|G D|Em Bm|C G|C D7|G']]},
{id:'grace',u:1,t:'Amazing Grace',by:'hymn tune New Britain',yr:'1829',kind:'Gospel',hook:'John Newton’s hymn with its American tune, over a slow gospel band.',key:'G',m:[3,4],bpm:84,style:'gospel3',v:[
 ['D4q | (G4h B4q) | (B4h A4q) | (G4h E4q) | D4h , D4q | (G4h B4q) | (B4h A4q) | D5h. | G4h','-|G|G|C|G|G|Em|D7|G'],
 ['D4q | (G4h B4e G4e) | (B4h A4q) | (G4h E4q) | D4h , D4q | (G4h B4e G4e) | (B4h A4q) | D5h. ~ | D5h , B4q | (D5h B4e G4e) | (B4h A4q) | (G4h E4q) | D4h , D4q | (G4h B4e G4e) | (B4h A4q) | G4h. ~ | G4h','-|G|G|C|G|G|Em|D7|D7|G|G7|C|G|G|G D7|G|G'],
 ['(D4e E4e) | (G4h B4e G4e) | (B4h A4e G4e) | (E4q G4q E4q) | D4h , (D4e E4e) | (G4h B4e G4e) | (B4h A4e B4e) | D5h. ~ | D5q , (B4q D5q) | (E5q D5q B4e G4e) | (B4h A4e G4e) | (E4q G4q E4q) | D4h , (D4e E4e) | (G4h B4e G4e) | (B4h A4q) | G4h. ~ | G4h','-|G|G|C|G|G|Em|D7|D7|G|G7|C|G|G|G D7|G|G']]},
{id:'night',u:1,t:'Eine kleine Nachtmusik',by:'Mozart',yr:'1787',kind:'Classical',hook:'“A little night music”. This one is crisp: short, bouncy notes.',key:'G',m:[4,4],bpm:116,style:'march',crisp:1,v:[
 ['G4h D4h | G4q B4q D5h , | C5h A4h | C5q A4q D4h , | G4w','G|G|D7|D7|G'],
 ['G4q re D4e G4q re D4e | G4e D4e G4e B4e D5q , rq | C5q re A4e C5q re A4e | C5e A4e F#4e A4e D4q , rq | G4w','G|G|D7|D7|G'],
 ['G4q re D4e G4q re D4e | G4e D4e G4e B4e D5q , rq | C5q re A4e C5q re A4e | C5e A4e F#4e A4e D4q , rq | G4e re G4q. (B4e A4e) G4e | (G4e F#4e) F#4q. (A4e C5e) F#4e | (A4e G4e) G4q. (B4e A4e) G4e | (G4e F#4e) F#4q. (A4e C5e) F#4e | G4q G4q G4q rq','G|G|D7|D7|G|D7|G|D7|G']]},
{id:'window',u:1,t:'Window Seat',by:'Made for this app',yr:'',kind:'Bossa nova',hook:'A soft bossa nova. Long, warm notes over a nylon guitar.',key:'G',m:[4,4],bpm:120,style:'bossa',v:[
 ['C5w | A4w , | B4w | G4w , | C5w | A4w , | (B4h A4h) | G4w','Am7|D7|Gmaj7|Em7|Am7|D7|Gmaj7 D7|Gmaj7'],
 ['(C5q. B4e A4h) | (F#4q. G4e A4h) , | (B4q. A4e G4h) | (E4q. F#4e G4h) , | (A4q. G4e E4h) | (F#4q. E4e D4h) , | (G4q. A4e B4q. A4e) | G4w','Am7|D7|Gmaj7|Em7|Am7|D7|Gmaj7|Gmaj7'],
 ['(E4e G4e C5q. B4e A4q) | (F#4e A4e C5q. B4e A4q) , | (D4e G4e B4q. A4e G4q) | (E4e G4e B4q. A4e G4q) , | (A4e C5e E5q. D5e C5q) | (F#4e A4e D5q. C5e A4q) , | (B4q. D5e B4q. A4e) | G4w','Am7|D7|Gmaj7|Em7|Am7|D7|Gmaj7|Gmaj7']]},
{id:'morning',u:2,t:'Morning Mood',by:'Grieg',yr:'1875',kind:'Classical',hook:'A sunrise, and Grieg gave the opening tune to the flute.',key:'G',m:[6,8],bpm:52,style:'six',v:[
 ['(D5q. G4q.) | (D5q. G4q.) , | (D5q. E5q.) | (D5q. G4q.)','G|G|G Em|G'],
 ['(D5e B4e A4e G4e A4e B4e) | (D5e B4e A4e G4e A4s B4s A4s B4s) , | (D5e B4e D5e E5e B4e E5e) | (D5e B4e A4e G4q.)','G|G|G Em|G'],
 ['(D5e B4e A4e G4e A4e B4e) | (D5e B4e A4e G4e A4s B4s A4s B4s) , | (D5e B4e D5e E5e B4e E5e) | (F#5e D5e B4e A4q.) , | (D5e B4e A4e G4e A4e B4e) | (D5e B4e A4e G4e A4s B4s A4s B4s) , | (D5e B4e D5e E5e B4e E5e) | (D5e B4e A4e G4q.)','G|G|G Em|D|G|G|G Em|G']]},
{id:'swan',u:2,t:'Swan Lake',by:'Tchaikovsky',yr:'1876',kind:'Classical',hook:'The famous swan theme. The harp ripples while you glide.',key:'C',m:[4,4],bpm:84,style:'swan',v:[
 ['E5w | (E5h C5h) , | (E5h C5h) | A4w','Am|Am|Am F|Am'],
 ['E5h (A4e B4e C5e D5e) | (E5q. C5e) (E5q. C5e) , | (E5q. A4e C5e A4e F4e C5e) | A4h. rq','Am|Am|Am F|Am'],
 ['E5h (A4e B4e C5e D5e) | (E5q. C5e) (E5q. C5e) , | (E5q. A4e C5e A4e F4e C5e) | A4h. , rq | E5h (A4e B4e C5e D5e) | (E5q. C5e) (E5q. C5e) , | (E5q. A4e C5e A4e F4e C5e) | A4w','Am|Am|Am F|Am|Am|Am|Am F|Am']]},
{id:'danube',u:2,t:'The Blue Danube',by:'Johann Strauss II',yr:'1866',kind:'Classical',hook:'You ask, the orchestra answers. Listen for its reply in your rests.',key:'G',m:[3,4],bpm:138,style:'waltz',v:[
 ['G4h. | B4h. | D5h. ~ | D5h. , | F#4h. | A4h. | E5h. ~ | E5h. , | D5h. | B4h. | G4h. ~ | G4h.','G|G|G|G|D7|D7|D7|D7|G|G|G|G'],
 ['G4q | G4q (B4q D5q) | D5h , rq | rh. | rh G4q | G4q (B4q D5q) | D5h , rq | rh. | rh F#4q | F#4q (A4q E5q) | E5h , rq | rh. | rh F#4q | F#4q (A4q E5q) | E5h , rq | rh. | rh. | G4h','-|G|G|G|G|G|G|D7|D7|D7|D7|D7|D7|D7|D7|G|G|G',[[2,2,'D6'],[3,0,'D6'],[3,2,'B5'],[4,0,'B5'],[6,2,'D6'],[7,0,'D6'],[7,2,'C6'],[8,0,'C6'],[10,2,'E6'],[11,0,'E6'],[11,2,'C6'],[12,0,'C6'],[14,2,'E6'],[15,0,'E6'],[15,2,'B5'],[16,0,'B5']]],
 ['G4q | G4q (B4q D5q) | D5h , rq | rh. | rh G4q | G4q (B4q D5q) | D5h , rq | rh. | rh F#4q | F#4q (A4q E5q) | E5h , rq | rh. | rh F#4q | F#4q (A4q E5q) | E5h , rq | rh. | rh G4q | G4q (B4q D5q) | G5h , rq | rh. | rh. | G5h','-|G|G|G|G|G|G|D7|D7|D7|D7|D7|D7|D7|D7|G|G|G|G|G|G|G',[[2,2,'D6'],[3,0,'D6'],[3,2,'B5'],[4,0,'B5'],[6,2,'D6'],[7,0,'D6'],[7,2,'C6'],[8,0,'C6'],[10,2,'E6'],[11,0,'E6'],[11,2,'C6'],[12,0,'C6'],[14,2,'E6'],[15,0,'E6'],[15,2,'B5'],[16,0,'B5'],[18,2,'G6'],[19,0,'G6'],[19,2,'D6'],[20,0,'D6']]]]},
{id:'sunday',u:2,t:'Sunday Groove',by:'Made for this app',yr:'',kind:'Gospel',hook:'Organ, bass and a backbeat. Sing it through the flute.',key:'G',m:[4,4],bpm:92,style:'gospel',v:[
 ['(D5h B4h) | (A4h G4h) , | (E4h G4h) | A4w , | (D5h B4h) | (A4h E5h) , | (D5h A4h) | G4w','G|Em7|C|D7|G|Am7 C|G D7|G'],
 ['(D5q. E5e D5e B4e G4q) | (A4q B4e A4e G4h) , | (E4e G4e A4q B4e A4e G4q) | A4h. , rq | (D5q. E5e D5e B4e G4q) | (A4q B4e D5e E5h) , | (D5e B4e A4q G4e E4e G4q) | G4w','G|Em7|C|D7|G|Am7 C|G C|G'],
 ['(D5e E5e G5e E5e D5e B4e G4q) | (A4e B4e Bb4e A4e G4h) , | (E4e G4e A4e B4e D5e B4e A4q) | A4h. , rq | (D5e E5e G5e E5e D5e B4e G4q) | (A4e B4e D5e E5e G5h) , | (E5e D5e B4e A4e G4e E4e G4q) | G4w','G|Em7|C|D7|G|Am7 C|G C|G']]},
{id:'minuet',u:3,t:'Minuet in G',by:'Petzold, from Bach’s notebook',yr:'about 1725',kind:'Classical',hook:'Long credited to Bach. His wife Anna Magdalena kept it in her music notebook.',key:'G',m:[3,4],bpm:116,style:'waltz',v:[
 ['(D5h G4q) | (D5h G4q) , | (E5h C5q) | (G5h G4q) , | (C5h A4q) | (B4h G4q) , | (A4h F#4q) | G4h.','G|G|C|G|C|G|D7|G'],
 ['D5q (G4e A4e B4e C5e) | D5q G4q G4q , | E5q (C5e D5e E5e F#5e) | G5q G4q G4q , | C5q (D5e C5e B4e A4e) | B4q (C5e B4e A4e G4e) , | A4q (B4e A4e G4e F#4e) | G4h.','G|G|C|G|C|G|D7|G'],
 ['D5q (G4e A4e B4e C5e) | D5q G4q G4q , | E5q (C5e D5e E5e F#5e) | G5q G4q G4q , | C5q (D5e C5e B4e A4e) | B4q (C5e B4e A4e G4e) , | F#4q (G4e A4e B4e G4e) | A4h. , | D5q (G4e A4e B4e C5e) | D5q G4q G4q , | E5q (C5e D5e E5e F#5e) | G5q G4q G4q , | C5q (D5e C5e B4e A4e) | B4q (C5e B4e A4e G4e) , | A4q (B4e A4e G4e F#4e) | G4h.','G|G|C|G|C|G|D7|D7|G|G|C|G|C|G|D7|G']]},
{id:'lullaby',u:3,t:'Lullaby',by:'Brahms',yr:'1868',kind:'Classical',hook:'Written for a friend’s new baby. As soft as you like.',key:'G',m:[3,4],bpm:80,style:'lullaby',v:[
 ['B4q | (D5h B4q) | D5h , D5q | (G5h E5q) | D5h , A4q | (C5h A4q) | C5h , A4q | (D5h F#5q) | G5h','-|G|G|G|D7|D7|D7|D7|G'],
 ['B4e B4e | (D5q. B4e) B4q | D5h , (B4e D5e) | (G5q F#5q. E5e) | (E5q D5q) , (A4e B4e) | (C5q A4q) (A4e B4e) | C5h , (A4e C5e) | (F#5e E5e D5q F#5q) | G5h','-|G|G|G|D7|D7|D7|D7|G'],
 ['B4e B4e | (D5q. B4e) B4q | D5h , (B4e D5e) | (G5q F#5q. E5e) | (E5q D5q) , (A4e B4e) | (C5q A4q) (A4e B4e) | C5h , (A4e C5e) | (F#5e E5e D5q F#5q) | G5h , G4e G4e | (G5h E5e C5e) | D5h , (B4e G4e) | (C5q D5q E5q) | (B4e D5q.) , G4e G4e | (G5h E5e C5e) | D5h , (B4e G4e) | (C5e D5s C5s B4q A4q) | G4h','-|G|G|G|D7|D7|D7|D7|G|C|G|Am D7|G|C|G|D7|G']]},
{id:'surprise',u:3,t:'Surprise Symphony',by:'Haydn',yr:'1791',kind:'Classical',hook:'Tiptoe, tiptoe… then the orchestra jumps out at you. Keep a straight face.',key:'G',m:[2,4],bpm:76,style:'tiptoe',crisp:1,bang:1,v:[
 ['G4q B4q | D5q B4q , | C5q A4q | F#4q D4q , | G4q B4q | D5q B4q , | G5q C#5q | D5q rq','G|G|D7|D7|G|G|A7|D7'],
 ['G4e G4e B4e B4e | D5e D5e B4q , | C5e C5e A4e A4e | F#4e F#4e D4q , | G4e G4e B4e B4e | D5e D5e B4q , | G5e G5e C#5e C#5e | D5q rq','G|G|D7|D7|G|G|A7|D7'],
 ['G4e G4e B4e B4e | D5e D5e B4q , | C5e C5e A4e A4e | F#4e F#4e D4q , | G4e G4e B4e B4e | D5e D5e B4q , | G5e G5e C#5e C#5e | D5q , rq | G4e G4e B4e B4e | D5e D5e B4q , | C5e C5e A4e A4e | F#4e F#4e D4q , | G4e G4e B4e B4e | D5e D5e B4q , | G5e G5e C#5e C#5e | D5q rq','G|G|D7|D7|G|G|A7|D7|G|G|D7|D7|G|G|A7|D7']]},
{id:'greens',u:3,t:'Greensleeves',by:'English traditional',yr:'1580s',kind:'Folk',hook:'You may know it at Christmas as “What Child Is This?”',key:'C',m:[6,8],bpm:54,style:'six',v:[
 ['A4e | (C5q. E5q.) | (D5q. G4q.) , | (C5q. A4q.) | (B4q. E4q) , A4e | (C5q. E5q.) | (D5q. G4q.) , | (A4q. G#4q.) | A4h re','-|Am|G|Am|E7|Am|G|Am E7|Am'],
 ['A4e | (C5q D5e) (E5e. F5s E5e) | (D5q B4e) (G4e. A4s B4e) , | (C5q A4e) (A4e. G#4s A4e) | (B4q G#4e) E4q , A4e | (C5q D5e) (E5e. F5s E5e) | (D5q B4e) (G4e. A4s B4e) , | (C5e. B4s A4e) (G#4e. F#4s G#4e) | A4h re','-|Am|G|Am|E7|Am|G|Am E7|Am'],
 ['A4e | (C5q D5e) (E5e. F5s E5e) | (D5q B4e) (G4e. A4s B4e) , | (C5q A4e) (A4e. G#4s A4e) | (B4q G#4e) E4q , A4e | (C5q D5e) (E5e. F5s E5e) | (D5q B4e) (G4e. A4s B4e) , | (C5e. B4s A4e) (G#4e. F#4s G#4e) | A4h. , | G5q. (G5e. F#5s E5e) | (D5q B4e) (G4e. A4s B4e) , | (C5q A4e) (A4e. G#4s A4e) | (B4q G#4e) E4q. , | G5q. (G5e. F#5s E5e) | (D5q B4e) (G4e. A4s B4e) , | (C5e. B4s A4e) (G#4e. F#4s G#4e) | A4h.','-|Am|G|Am|E7|Am|G|Am E7|Am|C|G|Am|E7|C|G|Am E7|Am']]},
{id:'bourree',u:4,t:'Bourrée with a Swing',by:'Bach',yr:'about 1710',kind:'Jazz',hook:'Bach wrote it for lute. Jazz flautists love to swing it, and now it’s your turn.',key:'G',m:[4,4],bpm:112,swing:1,style:'swing',v:[
 ['rh E5h | (G5h D#5h) | (B4h E5h) , | (B4h F#4h) | (G4h E4h)','-|Em B7|B7 Em|Em B7|B7 Em'],
 ['(E5e F#5e) | (G5q F#5e E5e) (D#5q E5e F#5e) | (B4q C#5e D#5e) (E5q D5e C5e) , | (B4q A4e G4e) (F#4q G4e A4e) | (B4e A4e G4e F#4e) E4q','-|Em B7|B7 Em|Em B7|B7 Em'],
 ['(E5e F#5e) | (G5q F#5e E5e) (D#5q E5e F#5e) | (B4q C#5e D#5e) (E5q D5e C5e) , | (B4q A4e G4e) (F#4q G4e A4e) | (B4e A4e G4e F#4e) E4q , (E5e F#5e) | (G5q F#5e E5e) (D#5q E5e F#5e) | (B4q C#5e D#5e) (E5q D5e C5e) , | (B4q A4e G4e) (F#4q G4e A4e) | (B4e A4e G4e F#4e) E4q','-|Em B7|B7 Em|Em B7|B7 Em|Em B7|B7 Em|Em B7|B7 Em']]},
{id:'rag',u:4,t:'The Entertainer',by:'Scott Joplin',yr:'1902',kind:'Ragtime',hook:'The King of Ragtime marked it “Not fast”. Cheeky, never rushed.',key:'D',m:[4,4],bpm:132,style:'rag',v:[
 ['F#4q D5q F#4q D5q | D5h. , rq | F#5q D5q E5q C#5q | D5w','D|D|D A7|D'],
 ['(E4e F4e) | F#4e D5q F#4e D5q F#4e D5e ~ | D5h ~ D5e , (D5e E5e F5e) | (F#5e D5e E5e) F#5e ~ F#5e C#5e E5q | D5h.','-|D|D|D A7|D'],
 ['(E4e F4e) | F#4e D5q F#4e D5q F#4e D5e ~ | D5h ~ D5e , (D5e E5e F5e) | (F#5e D5e E5e) F#5e ~ F#5e C#5e E5q | D5h. , (E4e F4e) | F#4e D5q F#4e D5q F#4e D5e ~ | D5h. , (B4e A4e) | (G#4e B4e D5e) F#5e ~ F#5e (E5e D5e B4e) | E5h. , (E4e F4e) | F#4e D5q F#4e D5q F#4e D5e ~ | D5h ~ D5e , (D5e E5e F5e) | (F#5e D5e E5e) F#5e ~ F#5e C#5e E5q | D5h.','-|D|D|D A7|D|D|D|E7|A7|D|D|D A7|D']]},
{id:'jesu',u:4,t:'Jesu, Joy of Man’s Desiring',by:'Bach',yr:'1723',kind:'Classical',hook:'One long ribbon of notes from Cantata 147. This is what smooth is for.',key:'G',m:[9,8],bpm:66,style:'six',v:[
 ['rq. (B4q. C5q.) | (D5q. B4q. G4q.) , | (C5q. D5q. A4q.) | (F#4q. D4q. C5q.) | B4h. ~ B4q.','G G C|G Em G|C G D7|D7|G'],
 ['re (G4e A4e B4e D5e C5e C5e E5e D5e) | (D5e G5e F#5e G5e D5e B4e) (G4e A4e B4e) , | (C5e D5e E5e D5e C5e B4e A4e B4e G4e) | (F#4e G4e A4e D4e F#4e A4e C5e B4e A4e) | B4h. ~ B4q.','G G C|G Em G|C G Am|D7|G'],
 ['re (G4e A4e B4e D5e C5e C5e E5e D5e) | (D5e G5e F#5e G5e D5e B4e) (G4e A4e B4e) , | (C5e D5e E5e D5e C5e B4e A4e B4e G4e) | (F#4e G4e A4e D4e F#4e A4e C5e B4e A4e) , | (B4e G4e A4e B4e D5e C5e C5e E5e D5e) | (D5e G5e F#5e G5e D5e B4e) (G4e A4e B4e) , | (E4e D5e C5e B4e A4e G4e D4e G4e F#4e) | G4h. ~ G4q.','G G C|G Em G|C G Am|D7|G G C|G Em G|C G D7|G']]},
{id:'nightbus',u:4,t:'Night Bus',by:'Made for this app',yr:'',kind:'Jazz',hook:'A minor blues for late in the evening. Cool, dark and unhurried.',key:'G',m:[4,4],bpm:120,swing:1,style:'swing',v:[
 ['(E4h B4h) | E4h , rh | (E4h B4h) | E4h , rh | (A4h C5h) | A4h , rh | (E4h B4h) | E4h , rh | (E5h C5h) | (B4h F#4h) , | (G4h B4h) | E4w','Em7|Em7|Em7|Em7|Am7|Am7|Em7|Em7|C7|B7|Em7|Em7'],
 ['(E4e G4e A4q B4e A4e G4q) | E4h , rh | (E4e G4e A4q B4e A4e G4q) | E4h , rh | (A4e C5e D5q E5e D5e C5q) | A4h , rh | (E4e G4e A4q B4e A4e G4q) | E4h , rh | (E5q D5e C5e Bb4q G4q) | (B4q A4e F#4e D#4q F#4q) , | (E4e G4e A4q B4e A4e G4q) | E4w','Em7|Em7|Em7|Em7|Am7|Am7|Em7|Em7|C7|B7|Em7|Em7'],
 ['(E5e D5e B4q. A4e G4q) | (E4e G4e E4q) , rh | (E5e D5e B4q. A4e Bb4q) | (B4e G4e E4q) , rh | (A4e C5e D5e D#5e E5e D5e C5q) | (A4e C5e A4q) , rh | (E5e D5e B4q. A4e G4q) | (E4e G4e E4q) , rh | (G5e E5e D5e C5e Bb4q G4q) | (A4e B4e A4e F#4e D#4q F#4q) , | (E4e G4e A4e Bb4e B4e A4e G4q) | E4w','Em7|Em7|Em7|Em7|Am7|Am7|Em7|Em7|C7|B7|Em7|Em7']]}
];
// ---------- reading the notation ----------
const LEN={w:4,h:2,q:1,e:.5,s:.25},STEP={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const midiOf=n=>{const m=/^([A-G])([#b]?)(\d)$/.exec(n);return STEP[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+12*(+m[3]+1)};
const pretty=n=>n.replace(/\d/,'').replace('#','♯').replace('b','♭');
const SHARP=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'],nameOf=m=>{const n=SHARP[((m%12)+12)%12];return (n==='A#'?'Bb':n==='D#'?'Eb':n)+(Math.floor(m/12)-1)};
// → {bars:[[note]], notes:[flat], targets:[played notes, ties joined], phrases:[[first,last]], beats}
function readTune(tune,vi){const [src,chs,echo]=tune.v[vi],barLen=tune.m[0]*4/tune.m[1],notes=[],bars=[],slurs=[];let beat=0,open=null;
 src.split('|').forEach((b,bi)=>{const bar=[];const t0=beat;b.trim().split(/\s+/).forEach(tok=>{
   if(tok===','){notes[notes.length-1].breath=true;return}if(tok==='~'){notes[notes.length-1].tie=true;return}
   const m=/^(\(?)(r|[A-G][#b]?\d)([whqes])(\.?)(\)?)$/.exec(tok);if(!m)throw Error(tune.id+' bad token '+tok);
   const d=LEN[m[3]]*(m[4]?1.5:1),n={i:notes.length,bar:bi,p:m[2]==='r'?null:m[2],midi:m[2]==='r'?null:midiOf(m[2]),len:m[3],dot:!!m[4],b:beat,d};
   if(m[1])open=n.i;if(open!=null)n.slur=slurs.length;if(m[5]){slurs.push([open,n.i]);open=null}
   notes.push(n);bar.push(n);beat+=d});
  bars.push({notes:bar,b:t0,len:beat-t0})});
 const pick=bars[0].len<barLen-1e-6?barLen-bars[0].len:0;
 const chords=[];chs.split('|').forEach((c,i)=>{const cs=c.trim().split(/\s+/),B=bars[i];if(c.trim()==='-'||!B)return;const unit=tune.m[1]===8?1.5:1,nb=Math.round(barLen/unit);
   cs.forEach((x,k)=>{const at=cs.length===1?0:cs.length===nb?k:cs.length===2?(nb===3?k*2:k*nb/2):k;const nx=k+1<cs.length?(cs.length===nb?k+1:cs.length===2?(nb===3?2:nb/2):k+1):nb;chords.push({c:x,b:B.b+at*unit,d:(nx-at)*unit,bar:i})})});
 const targets=[];notes.forEach((n,i)=>{if(n.midi==null)return;const pr=targets[targets.length-1];if(i&&notes[i-1].tie&&pr){pr.d+=n.d;pr.ids.push(i);pr.breath=n.breath;n.tg=targets.length-1;return}
   n.tg=targets.length;targets.push({k:targets.length,b:n.b,d:n.d,midi:n.midi,p:n.p,ids:[i],breath:!!n.breath,slur:n.slur})});
 targets.forEach((t,i)=>{const nx=targets[i+1];t.link=!!(nx&&!t.breath&&Math.abs(nx.b-t.b-t.d)<1e-6&&nx.midi!==t.midi&&(!tune.crisp||t.slur!=null&&t.slur===nx.slur))});
 const phrases=[];let s=0;targets.forEach((t,i)=>{if(t.breath||i===targets.length-1){phrases.push([s,i]);s=i+1}});
 return{tune,vi,bars,notes,slurs,chords,targets,phrases,beats:beat,pick,barLen,unit:tune.m[1]===8?1.5:1,echo:(echo||[]).map(([b,q,p])=>({b:bars[b].b+q,midi:midiOf(p),d:.8}))}}
// swing: the second half of each beat arrives late
const swingMap=b=>{const f=b-Math.floor(b+1e-6),i=b-f;return f<.5?i+f*4/3:i+2/3+(f-.5)*2/3};
// difficulty ladder: every step changes the notes or the speed
const LADDER=[[0,.7],[0,1],[1,.6],[1,.8],[1,1],[2,.75],[2,1]],VNAME=['Simple version','The real tune','Full version'];
const rungInfo=(tune,r)=>{const [vi,sp]=LADDER[r];return{vi,bpm:Math.round(tune.bpm*sp/2)*2,name:VNAME[vi]}};
if(typeof module!=='undefined')module.exports={UNITS,TUNES,readTune,midiOf,nameOf,pretty,swingMap,LADDER,rungInfo};
