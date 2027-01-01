// ---------- the rest of the songbook, and the practice runs ----------
// Same notation as tunes.js. diff: 1 (easy) to 5. These sit in the songbook rather than on the path.
const K=(id,diff,t,by,yr,kind,hook,key,m,bpm,style,v,x={})=>({id,diff,t,by,yr,kind,hook,key,m,bpm,style,v,...x});
TUNES.forEach(t=>t.diff=t.u+1);
TUNES.push(
K('friend',1,'What a Friend We Have in Jesus','Charles Converse','1868','Gospel','A hymn with a slow gospel band. Let each phrase breathe.','G',[4,4],80,'gospel',[
 ['(D5h B4h) | (G4h E4h) , | (D4h B4h) | A4w , | (D5h B4h) | (G4h E4h) , | (D4h A4h) | G4w','G|C|G|D7|G|C|G D7|G'],
 ['D5q. D5e (E5e D5e B4e G4e) | (G4h E4h) , | (D4q. G4e) (B4e G4e D5e B4e) | A4h. , rq | D5q. D5e (E5e D5e B4e G4e) | (G4h E4h) , | (D4q. G4e) (B4e A4e G4e F#4e) | G4h. rq','G|C|G|D7|G|C|G D7|G'],
 ['D5q. D5e (E5e D5e B4e G4e) | (G4e A4e G4e E4e) E4h , | (D4e E4e G4q) (B4e G4e D5e B4e) | (A4e B4e A4q) A4q , rq | (D5e E5e G5e E5e) (D5e B4e Bb4e G4e) | (G4e A4e G4e E4e) E4h , | (D4q. G4e) (B4e A4e G4e F#4e) | G4h. rq','G|C|G|D7|G|C|G D7|G']]),
K('auld',1,'Auld Lang Syne','Scottish traditional','1700s','Folk','The New Year song. Lovely slow, and everyone will hum along.','G',[4,4],92,'strings',[
 ['(G4h B4h) | (A4h B4h) , | (G4h D5h) | E5w , | (D5h G4h) | (A4h B4h) , | (G4h D4h) | G4w','G|D7 G|G|C|G|D7 G|G D7|G'],
 ['D4q | G4q. G4e (G4q B4q) | (A4q. G4e A4q) , B4q | G4q. G4e (B4q D5q) | E5h. , E5q | (D5q. B4e) (B4q G4q) | (A4q. G4e A4q) , B4q | (G4q. E4e) (E4q D4q) | G4h.','-|G|D7|G|C|G|D7|C D7|G'],
 ['D4q | G4q. G4e (G4q B4q) | (A4q. G4e A4q) , B4q | G4q. G4e (B4q D5q) | E5h. , E5q | (D5q. B4e) (B4q G4q) | (A4q. G4e A4q) , B4q | (G4q. E4e) (E4q D4q) | G4h. , E5q | (D5q. B4e) (B4q G4q) | (A4q. G4e A4q) , E5q | (D5q. B4e) (B4q D5q) | E5h. , G5q | (D5q. B4e) (B4q G4q) | (A4q. G4e A4q) , B4q | (G4q. E4e) (E4q D4q) | G4h.','-|G|D7|G|C|G|D7|C D7|G|G|D7|G|C|G|D7|C D7|G']]),
K('puddle',1,'Puddle Jump','Made for this app','','Jazz','Light, bouncy swing. Hop off each note as if the ground were wet.','G',[4,4],116,'swing',[
 ['G4q rq B4q rq | D5h. , rq | A4q rq C5q rq | D5h. , rq | G4q rq B4q rq | E5h. , rq | A4q rq F#4q rq | G4w','G|G|Am7|D7|G|Em7|D7|G'],
 ['G4e B4e rq D5e B4e rq | G4e B4e D5q E5h , | C5e A4e rq E5e C5e rq | A4e C5e D5q A4h , | G4e B4e rq D5e B4e rq | E5e D5e B4q G4h , | A4e B4e C5q A4e G4e F#4q | G4q D5q G4q rq','G|G|Am7|D7|G|Em7|Am7 D7|G'],
 ['G4e B4e D5e E5e rq D5e B4e | G4e A4e Bb4e B4e D5h , | C5e E5e D5e C5e rq A4e C5e | D5e C5e A4e F#4e D4h , | G4e B4e D5e E5e rq D5e B4e | E5e G5e E5e D5e B4h , | C5e B4e A4e G4e F#4e G4e A4q | G4q D5q G4q rq','G|G|Am7|D7|G|Em7|Am7 D7|G']],{swing:1,crisp:1}),
K('fairest',2,'Fairest Lord Jesus','Silesian folk hymn','1842','Hymn','Broad and calm. Think of one bow stroke for each line.','G',[4,4],88,'strings',[
 ['G4h G4h | (A4h G4h) , | B4h B4h | (C5h B4h) , | (D5h G5h) | (D5h B4h) , | (C5h B4h) | A4w , | (D5h B4h) | C5w , | (B4h A4h) | G4w','G|D7 G|G|D7 G|G|G|D7 G|D7|G|C|G D7|G'],
 ['G4h G4q G4q | (A4q F#4q) G4h , | B4q. B4e B4q B4q | (C5q A4q) B4h , | D5h (G5q E5q) | D5h , (C5q B4q) | (C5h B4h) | A4w , | D5h (E5q D5q) | (D5q B4q) C5h , | C5h (D5q C5q) | (C5q A4q) B4q , B4q | (B4q B4q D5q C5q) | (B4h A4h) | G4w','G|D7 G|G|D7 G|G C|G|D7 G|D7|G|G C|C|D7 G|G|G D7|G'],
 ['G4h G4q G4q | (A4q F#4q) G4h , | B4q. B4e B4q B4q | (C5q A4q) B4h , | (D5q E5e F#5e) (G5q E5q) | D5h , (C5q B4q) | (C5e D5e C5q B4h) | A4w , | (D5q F#5e G5e) (E5q D5q) | (D5q B4q) C5h , | (C5q D5e E5e) (D5q C5q) | (C5q A4q) B4q , B4q | (B4e C5e D5e E5e) (D5q C5q) | (B4q. A4e A4q. G4e) | G4w','G|D7 G|G|D7 G|G C|G|D7 G|D7|G|G C|C|D7 G|G|G D7|G']]),
K('bunessan',2,'Morning Has Broken','Gaelic tune Bunessan','before 1900','Hymn','A climb and a slow fall, like breathing in and out.','D',[3,4],116,'lullaby',[
 ['D4h. | D5h. | E5h. , | A4h. | B4h. | A4h. , | F#4h. | A4h. | B4h. , | E4h. | D4h. ~ | D4h.','D|D|A7|A7|G|D|D|D|G|A7|D|D'],
 ['(D4q F#4q A4q) | D5h. | E5h. , | (C#5q B4q A4q) | (B4q. C#5e B4q) | A4h. , | (D4q E4q F#4q) | A4h. | B4h. , | (A4q F#4q D4q) | E4h. ~ | E4h. , | (A4q F#4q A4q) | D5h. | B4h. , | (A4q F#4q D4q) | D4h. | E4h. , | (F#4q E4q F#4q) | A4h. | B4h. , | (E4q F#4q E4q) | D4h. ~ | D4h.','D|D|Em|A|G|D|D|F#m|G|D|A|A7|D|G|G|D|Bm|A|D|F#m|G|A|D|D'],
 ['(D4e E4e F#4e G4e A4q) | D5h. | E5h. , | (D5e C#5e B4e C#5e A4q) | (B4q. C#5e D5e B4e) | A4h. , | (D4e F#4e E4e G4e F#4q) | A4h. | B4h. , | (A4e G4e F#4e E4e D4q) | E4h. ~ | E4h. , | (A4e G4e F#4e G4e A4q) | D5h. | (B4e C#5e D5e C#5e B4q) , | (A4e G4e F#4e E4e D4q) | D4h. | E4h. , | (F#4e G4e E4e G4e F#4q) | A4h. | (B4e C#5e D5e C#5e B4q) , | (E4e F#4e G4e F#4e E4q) | D4h. ~ | D4h.','D|D|Em|A|G|D|D|F#m|G|D|A|A7|D|G|G|D|Bm|A|D|F#m|G|A|D|D']]),
K('skye',2,'Skye Boat Song','Scottish traditional','1800s','Folk','Rock it like a small boat: long, short, short.','G',[6,8],50,'six',[
 ['(D4q. G4q.) | (A4q. D5q.) , | (B4q. E4q.) | D4h. , | (D4q. G4q.) | (A4q. D5q.) , | (B4q. E4q.) | G4h.','G|D|G C|D|G|D|G C|G'],
 ['(D4e. E4s D4e G4q) G4e | (A4e. B4s A4e D5q.) , | (B4e. A4s B4e E4q) E4e | D4h. , | (D4e. E4s D4e G4q) G4e | (A4e. B4s A4e D5q.) , | (B4e. A4s B4e E4q) E4e | (E4e. D4s E4e G4q.)','G|D|G C|D|G|D|G C|C G'],
 ['(D4e. E4s D4e G4q) G4e | (A4e. B4s A4e D5q.) , | (B4e. A4s B4e E4q) E4e | D4h. , | (D4e. E4s D4e G4q) G4e | (A4e. B4s A4e D5q.) , | (B4e. A4s B4e E4q) E4e | (E4e. D4s E4e G4q.) , | (B4e. G4s B4e) B4q. | (A4e. E4s A4e) A4q. , | (G4e. E4s G4e) G4q. | E4h. , | (D4e. E4s D4e G4q) G4e | (A4e. B4s A4e D5q.) , | (B4e. A4s B4e E4q) E4e | (E4e. D4s E4e G4q.)','G|D|G C|D|G|D|G C|C G|Em|Am|Em|Em|G|D|G C|C G']]),
K('lomond',2,'Loch Lomond','Scottish traditional','1800s','Folk','A walking song. Step along with the guitar.','G',[4,4],96,'lullaby',[
 ['(G4h B4h) | (A4h E4h) , | (G4h B4h) | (E5h D5h) , | (E5h B4h) | (A4h E4h) , | (G4h D5h) | G4w','G|D Em|G|C G|C G|Am Em|G|G'],
 ['(D4e E4e) | G4q (G4e A4e) B4q (A4e G4e) | A4q (A4e G4e) E4q , (D4e E4e) | G4q G4q G4q (B4e D5e) | (E5h D5q) , D5q | E5q (E5e D5e) B4q (B4e D5e) | (C5e B4e A4e G4e) E4q , (D4e E4e) | G4e G4e (B4e D5e) E5q (D5e B4e) | (A4h G4q)','-|G|D Em|G|C G|C G|Am Em|G|D7 G'],
 ['(D4e E4e) | (G4e F#4e G4e A4e) B4q (A4e G4e) | (A4e B4e A4e G4e) E4q , (D4e E4e) | G4q (G4e A4e) (G4e A4e B4e D5e) | (E5q F#5e E5e D5q) , D5q | (E5e F#5e E5e D5e) B4q (B4e D5e) | (C5e B4e A4e G4e) E4q , (D4e E4e) | G4e G4e (B4e D5e) (E5e F#5e D5e B4e) | (A4h G4q)','-|G|D Em|G|C G|C G|Am Em|G|D7 G']]),
K('wayfaring',2,'Wayfaring Stranger','American spiritual','1800s','Gospel','Dark and bluesy. Hold the long notes and let the band walk.','G',[4,4],104,'swing',[
 ['(E4h B4h) | B4w , | (A4h G4h) | E4w , | (E4h B4h) | A4w , | (G4h A4h) | B4w , | (E4h B4h) | A4w , | (G4h D4h) | E4w','Em7|Em7|Am7|Em7|Em7|Am7|Em7|Em7|Em7|Am7|Em7 D7|Em7'],
 ['rq (E4q E4q B4q) | B4w ~ | B4q (G4q A4q G4q) | E4w , | rq (E4q E4q B4q) | A4w ~ | A4q (E4q G4q A4q) | B4w , | rq (E4q E4q B4q) | B4w ~ | B4q (G4q A4q G4q) | E4w , | rq (E4q E4q B4q) | A4w ~ | A4q (G4q E4q D4q) | E4w','Em7|Em7|Em7|Em7|Em7|Am7|Am7|Em7|Em7|Em7|Em7|Em7|Em7|Am7|D7|Em7'],
 ['rq (E4e G4e E4q B4q) | B4w ~ | B4q (A4e G4e Bb4e A4e G4q) | E4h. , rq | rq (E4e G4e A4e B4e D5e B4e) | A4w ~ | A4q (E4e G4e A4e Bb4e A4q) | B4h. , rq | rq (E4e G4e B4q E5q) | (D5e B4e) B4h. ~ | B4q (A4e G4e Bb4e A4e G4q) | E4h. , rq | rq (E4e G4e E4q B4q) | A4w ~ | A4q (G4e E4e G4e E4e D4q) | E4w','Em7|Em7|Em7|Em7|Em7|Am7|Am7|Em7|Em7|Em7|Em7|Em7|Em7|Am7|D7|Em7']],{swing:1}),
K('elise',2,'Für Elise','Beethoven','1810','Classical','The little see-saw everyone knows. The harp fills in where the piano’s left hand would be.','C',[3,4],116,'lullaby',[
 ['(E5q D#5q E5q) | (B4q D5q C5q) | A4h. , | B4h. | C5h. , | (E5q D#5q E5q) | (B4q D5q C5q) | A4h.','Am|Am|Am|E7|Am|Am|Am|Am'],
 ['(E5e D#5e) | (E5e D#5e E5e B4e D5e C5e) | A4q , rq re A4e | B4q re (E4e G#4e B4e) | C5q , re E4e (E5e D#5e) | (E5e D#5e E5e B4e D5e C5e) | A4q , rq re A4e | B4q re (E4e C5e B4e) | A4h','-|Am|Am|E7|Am|Am|Am|E7|Am',[[2,1.5,'C4'],[2,2,'E4'],[6,1.5,'C4'],[6,2,'E4']]],
 ['(E5e D#5e) | (E5e D#5e E5e B4e D5e C5e) | A4q , rq re A4e | B4q re (E4e G#4e B4e) | C5q , re E4e (E5e D#5e) | (E5e D#5e E5e B4e D5e C5e) | A4q , rq re A4e | B4q re (E4e C5e B4e) | A4q , re (B4e C5e D5e) | (E5q. G4e F5e E5e) | (D5q. F4e E5e D5e) | (C5q. E4e D5e C5e) | B4h , (E5e D#5e) | (E5e D#5e E5e B4e D5e C5e) | A4q , rq re A4e | B4q re (E4e C5e B4e) | A4h','-|Am|Am|E7|Am|Am|Am|E7|Am|C|G7|Am|E7|Am|Am|E7|Am',[[2,1.5,'C4'],[2,2,'E4'],[6,1.5,'C4'],[6,2,'E4'],[14,1.5,'C4'],[14,2,'E4']]]]),
K('gifts',3,'Simple Gifts','Joseph Brackett','1848','Folk','A Shaker dance tune. Copland later built Appalachian Spring around it.','G',[4,4],112,'march',[
 ['D4q | (G4h B4h) | (D5h B4h) , | A4h A4h | D4h. , D4q | (G4h B4h) | (D5h B4h) , | (A4h F#4h) | G4h.','-|G|G|D7|D7|G|G|D7|G'],
 ['D4q | G4q (G4e A4e) (B4e G4e B4e C5e) | D5q (D5e C5e) B4q , (A4e G4e) | A4q (A4e G4e) A4q (A4e G4e) | (A4e B4e A4e F#4e) D4q , D4q | (G4e F#4e G4e A4e) (B4e G4e B4e C5e) | D5q (D5e C5e) B4q , (A4e G4e) | A4q (A4e G4e) (A4e B4q A4e) | G4q (E4e D4e) G4q','-|G|G|D7|D7|G|G|D7|G'],
 ['D4q | G4q (G4e A4e) (B4e G4e B4e C5e) | D5q (D5e C5e) B4q , (A4e G4e) | A4q (A4e G4e) A4q (A4e G4e) | (A4e B4e A4e F#4e) D4q , D4q | (G4e F#4e G4e A4e) (B4e G4e B4e C5e) | D5q (D5e C5e) B4q , (A4e G4e) | A4q (A4e G4e) (A4e B4q A4e) | G4q (E4e D4e) G4h , | D5h B4q (B4e A4e) | (B4e C5e B4e A4e) G4q , (G4e A4e) | (B4e G4e B4e C5e) D5q (C5e B4e) | A4q (A4e B4e) A4q , D4q | (G4e F#4e G4e A4e) (B4e G4e B4e C5e) | D5q (D5e C5e) B4q , (A4e G4e) | A4q (A4e G4e) (A4e B4q A4e) | G4q (E4e D4e) G4q','-|G|G|D7|D7|G|G|D7|G|G|G|G|D7|G|G|D7|G']]),
K('jupiter',3,'Jupiter’s Hymn, The Planets','Holst','1916','Classical','The grand tune from the middle of Jupiter. Save some air for the climb.','C',[3,4],84,'strings',[
 ['(A4h B4q) | (C5h B4q) , | (A4h G4q) | E4h. , | (A4h B4q) | E5h. , | D5h. | C5h.','F G|C|F C|Am|F G|C|G|C'],
 ['(E4e G4e) | (A4q. C5e B4e. G4s) | (C5e D5e C5q B4q) | (A4e B4e A4q G4q) | E4h , (E4e G4e) | (A4q. C5e B4e. G4s) | (C5e D5e) E5q E5q | (E5e D5e C5q D5q) | C5h','-|F Dm|C|F G|Am|F Dm|C|C G|C'],
 ['(E4e G4e) | (A4q. C5e B4e. G4s) | (C5e D5e C5q B4q) | (A4e B4e A4q G4q) | E4h , (E4e G4e) | (A4q. C5e B4e. G4s) | (C5e D5e) E5q E5q | (E5e D5e C5q D5q) | C5h , (E4e G4e) | (A4e B4e C5e D5e B4e. G4s) | (C5e D5e E5e D5e C5e B4e) | (A4e B4e C5e A4e G4q) | E4h , (E4e G4e) | (A4e C5e D5e C5e B4e. G4s) | (C5e D5e E5q G5q) | (E5e D5e C5q D5q) | C5h','-|F Dm|C|F G|Am|F Dm|C|C G|C|F Dm|C|F G|Am|F Dm|C|C G|C']]),
K('silent',3,'Silent Night','Gruber','1818','Hymn','First sung with guitar in a small Austrian church. Hush.','D',[6,8],46,'lullaby',[
 ['(A4q. F#4q.) | (A4q. F#4q.) , | (E5q. C#5q.) | (D5q. A4q.) , | (B4q. D5q.) | (A4q. F#4q.) , | (E5q. C#5q.) | D5h.','D|D|A7|D|G|D|A7|D'],
 ['(A4e. B4s A4e F#4q.) | (A4e. B4s A4e F#4q.) , | E5q (E5e C#5q.) | D5q (D5e A4q.) , | B4q B4e (D5e. C#5s B4e) | (A4e. B4s A4e F#4q.) , | B4q B4e (D5e. C#5s B4e) | (A4e. B4s A4e F#4q.) , | E5q E5e (G5e. E5s C#5e) | (D5q. F#5q.) , | (D5e. A4s F#4e A4e. G4s E4e) | D4h.','D|D|A7|D|G|D|G|D|A7|D|D A7|D'],
 ['(A4e. B4s A4e F#4e G4e A4e) | (A4e. B4s A4e F#4q.) , | (E5e F#5e E5e C#5q.) | (D5e E5e D5e A4q.) , | (B4e C#5e D5e) (D5e. C#5s B4e) | (A4e. B4s A4e F#4e G4e A4e) , | (B4e C#5e D5e) (D5e. C#5s B4e) | (A4e. B4s A4e F#4q.) , | (E5e F#5e E5e G5e. E5s C#5e) | (D5q. F#5q.) , | (D5e. A4s F#4e A4e. G4s E4e) | D4h.','D|D|A7|D|G|D|G|D|A7|D|D A7|D']]),
K('joy',3,'Joy to the World','Lowell Mason, after Handel','1839','Hymn','It opens by running straight down the scale, so it’s secretly a finger exercise.','D',[2,4],92,'march',[
 ['D5h | A4h | (F#4q E4q) | D4h , | B4h | C#5h | D5h ~ | D5h','D|D|D A7|D|G|A7|D|D'],
 ['(D5q C#5e. B4s) | (A4q. G4e) | (F#4q E4q) | D4q. , A4e | B4q. B4e | C#5q. C#5e | D5q. , D5e | (D5e C#5e B4e A4e) | (A4e. G4s F#4e) D5e | (D5e C#5e B4e A4e) | (A4e. G4s F#4e) , F#4e | F#4e F#4e F#4e (F#4s G4s) | A4q. , (G4s F#4s) | E4e E4e E4e (E4s F#4s) | G4q. , (F#4s E4s) | (D4e D5q B4e) | (A4e. G4s F#4e G4e) | (F#4q E4q) | D4h','D|D|D A7|D|G|A7|D|D|D|D|D|D|D|A7|A7|D|D|D A7|D'],
 ['(D5q C#5e. B4s) | (A4e B4e A4e G4e) | (F#4e G4e F#4e E4e) | D4q. , A4e | (B4e C#5e B4e) B4e | (C#5e D5e C#5e) C#5e | (D5e E5e D5e) , D5e | (D5e C#5e B4e A4e) | (A4e. G4s F#4e) D5e | (D5e C#5e B4e A4e) | (A4e. G4s F#4e) , F#4e | F#4e F#4e F#4e (F#4s G4s) | A4q. , (G4s F#4s) | E4e E4e E4e (E4s F#4s) | G4q. , (F#4s E4s) | (D4e D5q B4e) | (A4e. G4s F#4e G4e) | (F#4q E4q) | D4h','D|D|D A7|D|G|A7|D|D|D|D|D|D|D|A7|A7|D|D|D A7|D']]),
K('lamp',3,'Lamplight Waltz','Made for this app','','Jazz','A jazz waltz. Lean on the first beat, float over the rest.','G',[3,4],126,'jwaltz',[
 ['D5h. | B4h. , | C5h. | A4h. , | D5h. | B4h. , | A4h. | G4h.','Gmaj7|Em7|Am7|D7|Bm7|Em7|D7|Gmaj7'],
 ['(B4h D5q) | (B4q A4q G4q) , | (C5h E5q) | (C5q B4q A4q) , | (D5h F#5q) | (E5q D5q B4q) , | (C5q A4q F#4q) | G4h.','Gmaj7|Em7|Am7|D7|Bm7|Em7|D7|Gmaj7'],
 ['(B4e C5e D5q E5q) | (D5q. B4e G4q) , | (C5e D5e E5q G5q) | (E5q. C5e A4q) , | (D5e E5e F#5q E5q) | (D5q. B4e G4q) , | (C5e B4e A4e G4e F#4q) | (G4q B4q D5q) , | (E5q. D5e B4q) | (G4e A4e B4q G4q) , | (C5e B4e A4e G4e F#4q) | G4h.','Gmaj7|Em7|Am7|D7|Bm7|Em7|D7|Gmaj7|Em7|Em7|D7|Gmaj7']],{swing:1}),
K('seaglass',3,'Sea Glass','Made for this app','','Bossa nova','A minor bossa, a little wistful. Every phrase washes up on a long note.','C',[4,4],116,'bossa',[
 ['C5w | D5w , | B4w | E5w , | A4w | D5w , | (B4h G#4h) | A4w','Am7|Dm7|G7|Cmaj7|Fmaj7|Dm7|E7|Am7'],
 ['(E5q. D5e C5h) | (A4q. C5e D5h) , | (D5q. C5e B4h) | (G4q. B4e E5h) , | (C5q. B4e A4h) | (F4q. A4e D5h) , | (B4q C5q B4q G#4q) | A4w','Am7|Dm7|G7|Cmaj7|Fmaj7|Dm7|E7|Am7'],
 ['(E5e F5e E5e D5e C5h) | (A4e B4e C5e E5e D5h) , | (D5e E5e D5e C5e B4h) | (G4e A4e B4e D5e E5h) , | (C5e D5e C5e B4e A4h) | (F4e G4e A4e C5e D5h) , | (B4e C5e D5e C5e B4q G#4q) | (A4q E4q) A4h','Am7|Dm7|G7|Cmaj7|Fmaj7|Dm7|E7|Am7']]),
K('danny',4,'Danny Boy','Irish traditional, Londonderry Air','1800s','Folk','One of the great flute tunes. The full version climbs to a top B, so save that for later.','G',[4,4],66,'strings',[
 ['(B4h D5h) | (A4h E4h) , | (D5h B4h) | A4w , | (B4h D5h) | (A4h E4h) , | (B4h A4h) | G4w','G|C|G|D7|G|C|G D7|G'],
 ['(F#4e G4e A4e) | (B4q. A4e B4e E5e D5e B4e) | (A4e G4e E4q.) , (G4e B4e C5e) | (D5q. E5e D5e B4e G4e B4e) | A4h , re (F#4e G4e A4e) | (B4q. A4e B4e E5e D5e B4e) | (A4e G4e E4q.) , (F#4e G4e A4e) | (B4q. C5e B4e A4e G4e F#4e) | G4h re','-|G|C|G|D7|G|C|G D7|G'],
 ['(F#4e G4e A4e) | (B4q. A4e B4e E5e D5e B4e) | (A4e G4e E4q.) , (G4e B4e C5e) | (D5q. E5e D5e B4e G4e B4e) | A4h , re (F#4e G4e A4e) | (B4q. A4e B4e E5e D5e B4e) | (A4e G4e E4q.) , (F#4e G4e A4e) | (B4q. C5e B4e A4e G4e F#4e) | G4h , re (D5e E5e F#5e) | (G5q. F#5e F#5e E5e D5e E5e) | (D5e B4e G4q.) , (D5e E5e F#5e) | (G5q. F#5e F#5e E5e D5e B4e) | A4h , re D5e D5e D5e | (B5q. A5e A5e G5e E5e G5e) | (D5e B4e G4q.) , (F#4e G4e A4e) | (B4e E5e D5e B4e A4q F#4q) | G4h re','-|G|C|G|D7|G|C|G D7|G|C|G|C|D7|G|G|G D7|G']]),
K('sally',4,'Down by the Salley Gardens','Irish traditional','1800s','Folk','Gentle and sad. The notes lean into each other.','D',[4,4],76,'lullaby',[
 ['(F#4h E4h) | (A4h B4h) , | (B4h E4h) | D4w , | (F#4h E4h) | (A4h B4h) , | (B4h E4h) | D4w','D A|D G|G A7|D|D A|D G|G A7|D'],
 ['(D4e E4e) | F#4q (E4e D4e) (E4e D4e E4e F#4e) | (A4h B4q) , (D5e A4e) | B4q (A4e F#4e) (E4q. D4e) | D4h. , (D4e E4e) | F#4q (E4e D4e) (E4e D4e E4e F#4e) | (A4h B4q) , (D5e A4e) | B4q (A4e F#4e) (E4q. D4e) | D4h.','-|D|D G|G A7|D|D|D G|G A7|D'],
 ['(D4e E4e) | F#4q (E4e D4e) (E4e D4e E4e F#4e) | (A4h B4q) , (D5e A4e) | B4q (A4e F#4e) (E4q. D4e) | D4h. , A4q | (D5q C#5e A4e) (B4q. D5e) | (C#5q. A4e F#4q) , (F#4e A4e) | B4q (A4e F#4e) (A4e B4e D5e E5e) | D5h. , (D4e E4e) | F#4q (E4e D4e) (E4e D4e E4e F#4e) | (A4h B4q) , (D5e A4e) | B4q (A4e F#4e) (E4q. D4e) | D4h.','-|D|D G|G A7|D|D G|A D|G A7|D|D|D G|G A7|D']]),
K('k331',4,'Theme, Piano Sonata in A','Mozart','1783','Classical','A lilting tune that Mozart then dressed up six different ways. The full version adds one more.','G',[6,8],48,'six',[
 ['(B4q. D5q.) | (A4q. C5q.) , | (G4q. A4q.) | (B4q. A4q.) , | (B4q. D5q.) | (A4q. C5q.) , | (G4q. A4q.) | G4h.','G|D7|Em D7|G D7|G|D7|Em D7|G'],
 ['(B4e. C5s B4e D5q) D5e | (A4e. B4s A4e C5q) C5e , | G4q (G4e A4q) A4e | B4q (D5s C5s B4q A4e) , | (B4e. C5s B4e D5q) D5e | (A4e. B4s A4e C5q) C5e , | (G4q A4e B4q C5e) | (B4q A4e G4q) re','G|D7|Em D7|G|G|D7|G|G'],
 ['(B4e. C5s B4e D5q) D5e | (A4e. B4s A4e C5q) C5e , | G4q (G4e A4q) A4e | B4q (D5s C5s B4q A4e) , | (B4e C5e B4e D5e E5e D5e) | (A4e B4e A4e C5e D5e C5e) , | (G4e F#4e G4e A4e G#4e A4e) | B4q (D5s C5s B4q A4e) , | (B4e C5e B4e D5e E5e D5e) | (A4e B4e A4e C5e D5e C5e) , | (G4e F#4e A4e B4e A4e C5e) | (B4q A4e G4q) re','G|D7|Em D7|G|G|D7|Em D7|G|G|D7|G|G']]),
K('brunch',4,'Brunch Street','Made for this app','','Jazz','A soul groove with a gap in the middle. Don’t fill the gap.','G',[4,4],96,'gospel',[
 ['E4h A4h | B4w , | C5h A4h | D5w , | E4h A4h | B4w , | A4h F#4h | G4w','Em7|Gmaj7|Am7|D7|Em7|Gmaj7|D7|G'],
 ['(E4e G4e A4q) re (B4e A4q) | (G4e A4e B4h) , rq | (E5e D5e C5q) re (A4e C5q) | (D5e C5e A4h) , rq | (E4e G4e A4q) re (B4e D5q) | (E5e D5e B4h) , rq | (C5e B4e A4q) re (G4e F#4q) | G4w','Em7|Cmaj7|Am7|D7|Em7|Cmaj7|Am7 D7|G'],
 ['(E4e G4e A4e B4e) re (D5e B4q) | (G4e A4e Bb4e B4e) B4q , rq | (E5e G5e E5e D5e) re (C5e A4q) | (D5e E5e D5e C5e) A4q , rq | (E4e G4e A4e B4e) re (D5e E5q) | (G5e E5e D5e B4e) B4q , rq | (C5e D5e C5e A4e) re (G4e F#4q) | G4w','Em7|Cmaj7|Am7|D7|Em7|Cmaj7|Am7 D7|G']]),
K('gymno',5,'Gymnopédie No. 1','Satie','1888','Classical','Slow, still and a little strange. It starts up high, so use small, warm air.','D',[3,4],72,'gymno',[
 ['F#5h. | C#5h. | B4h. | A4h. , | F#4h. ~ | F#4h.','Gmaj7|Dmaj7|Gmaj7|Dmaj7|Gmaj7|Dmaj7'],
 ['rq (F#5q A5q) | (G5q F#5q C#5q) | (B4q C#5q D5q) | A4h. , | F#4h. ~ | F#4h. , | rq (F#5q A5q) | (G5q F#5q C#5q) | (B4q C#5q D5q) | A4h. , | C#5h. | F#5h. , | E4h. ~ | E4h.','Gmaj7|Dmaj7|Gmaj7|Dmaj7|Gmaj7|Dmaj7|Gmaj7|Dmaj7|Gmaj7|Dmaj7|F#m|Bm|Em|Em'],
 ['rq (F#5q A5q) | (G5q F#5q C#5q) | (B4q C#5q D5q) | A4h. , | F#4h. ~ | F#4h. , | rq (F#5q A5q) | (G5q F#5q C#5q) | (B4q C#5q D5q) | A4h. , | C#5h. | F#5h. , | E4h. ~ | E4h. , | (A4q B4q C5q) | (E5q D5q B4q) | (D5q C5q B4q) | D5h. ~ | D5h.','Gmaj7|Dmaj7|Gmaj7|Dmaj7|Gmaj7|Dmaj7|Gmaj7|Dmaj7|Gmaj7|Dmaj7|F#m|Bm|Em|Em|Am7|D7|Am7|D|D']]),
K('pavane',5,'Pavane','Fauré','1887','Classical','Fauré gave this tune to the flute. Stately, with a tiny sigh at the end of each line.','C',[4,4],76,'canon',[
 ['(A4h C5h) | (C5h B4h) , | (B4h A4h) | E4w , | (C5h E5h) | (E5h D5h) , | (C5h B4h) | A4w','Am|F G|Em Am|E7|Am|C G|Am E7|Am'],
 ['(A4q. B4e C5q. D5e) | (C5e B4e C5e A4e B4q. C5e) | (B4e A4e B4e G4e A4q. G#4e) | E4w , | (C5q. D5e E5q. F5e) | (E5e D5e E5e C5e D5q. E5e) | (C5e B4e C5e A4e) (A4q G#4q) | A4h. rq','Am|F G|Em Am|E7|Am|C G|Am E7|Am'],
 ['(A4q. B4e C5q. D5e) | (C5e B4e C5e A4e B4q. C5e) | (B4e A4e B4e G4e A4q. G#4e) | E4w , | (E5q. F5e G5q. A5e) | (G5e F5e G5e E5e F5q. G5e) | (F5e E5e F5e D5e E5q. D#5e) | E5h. , rq | (C5q. D5e E5q. F5e) | (E5e D5e E5e C5e D5q. E5e) | (C5e B4e C5e A4e) (A4q G#4q) | A4h. rq','Am|F G|Em Am|E7|C|C F|Dm E7|E7|Am|C G|Am E7|Am']]),
K('m40',5,'Symphony No. 40','Mozart','1788','Classical','Restless and quick. Short-short-long, all the way through.','G',[4,4],132,'march',[
 ['B4h B4h | (B4h G5h) , | (E5h C5h) | A4w , | A4h A4h | (A4h F#5h) , | (D#5h B4h) | G4w','Em|Em|Em Am|Am|B7|B7|B7|Em'],
 ['(C5e B4e) | B4q (C5e B4e) B4q (C5e B4e) | B4q G5q , rq (G5e F#5e) | E5q (E5e D5e) C5q (C5e B4e) | A4q A4q , rq (B4e A4e) | A4q (B4e A4e) A4q (B4e A4e) | A4q F#5q , rq (F#5e E5e) | D#5q (D#5e C5e) B4q (B4e A4e) | G4q G4q rq','-|Em|Em|Em Am|Am|B7|B7|B7|Em'],
 ['(C5e B4e) | B4q (C5e B4e) B4q (C5e B4e) | B4q G5q , rq (G5e F#5e) | E5q (E5e D5e) C5q (C5e B4e) | A4q A4q , rq (B4e A4e) | A4q (B4e A4e) A4q (B4e A4e) | A4q F#5q , rq (F#5e E5e) | D#5q (D#5e C5e) B4q (B4e A4e) | G4q G4q , rq (C5e B4e) | B4q (C5e B4e) B4q (C5e B4e) | B4q G5q , rq (G5e F#5e) | (E5e F#5e E5e D5e) (C5e D5e C5e B4e) | A4q A4q , rq (B4e A4e) | (D#5e E5e D#5e C5e) (B4e C5e B4e A4e) | G4q E4q E5q','-|Em|Em|Em Am|Am|B7|B7|B7|Em|Em|Em|Em Am|Am|B7|Em']],{crisp:1})
);
// Practice runs: finger work that still sounds like music, with a band behind it.
const RUNS=[
K('x_stair',1,'Staircase','Scales','','Fingers','Up and down the stairs, one step higher each time.','G',[4,4],104,'bossa',[
 ['(G4q A4q B4q C5q) | D5w , | (D5q C5q B4q A4q) | G4w','G|G|D7|G'],
 ['(G4e A4e B4e C5e D5e C5e B4e A4e) | G4w , | (A4e B4e C5e D5e E5e D5e C5e B4e) | A4w , | (B4e C5e D5e E5e F#5e E5e D5e C5e) | B4w , | (D5e C5e B4e A4e G4e A4e B4e A4e) | G4w','G|G|Am7|Am7|Em7|Em7|G D7|G'],
 ['(D4e E4e F#4e G4e A4e B4e C5e D5e) | (E5q D5q) D5h , | (E4e F#4e G4e A4e B4e C5e D5e E5e) | (F#5q E5q) E5h , | (G5e F#5e E5e D5e C5e B4e A4e G4e) | (F#4q A4q) D4h , | (G4e A4e B4e C5e D5e E5e F#5e G5e) | G5w','D7|G|Em7|Em7|G|D7|G|G']]),
K('x_stones',2,'Stepping Stones','Skipping notes','','Fingers','Skip a note each time, like crossing a creek.','G',[4,4],100,'swing',[
 ['(G4q B4q A4q C5q) | B4w , | (B4q D5q C5q A4q) | G4w','G|G|G D7|G'],
 ['(G4e B4e A4e C5e B4e D5e C5e E5e) | D5w , | (E5e C5e D5e B4e C5e A4e B4e G4e) | A4w , | (G4e B4e A4e C5e B4e D5e C5e A4e) | G4w','G|G|C G|D7|G|G'],
 ['(D4e F#4e E4e G4e F#4e A4e G4e B4e) | (A4e C5e B4q) B4h , | (B4e D5e C5e E5e D5e F#5e E5e G5e) | (F#5q D5q) D5h , | (G5e E5e F#5e D5e E5e C5e D5e B4e) | (C5e A4e B4e G4e A4e F#4e G4q) | G4w','D7|G|G|D7|C G|D7|G']],{swing:1}),
K('x_waves',3,'Rolling Waves','Broken chords','','Fingers','Each bar is one wave. Let it swell in the middle.','G',[6,8],46,'six',[
 ['(G4q. B4q.) | (D5q. B4q.) , | (E4q. G4q.) | (B4q. G4q.) , | (A4q. C5q.) | (D5q. A4q.) , | G4h.','G|G|Em|Em|Am|D7|G'],
 ['(G4e B4e D5e D5e B4e G4e) | (E4e G4e B4e B4e G4e E4e) , | (A4e C5e E5e E5e C5e A4e) | (F#4e A4e D5e D5e A4e F#4e) , | (G4e B4e D5e E5e D5e B4e) | G4h.','G|Em|Am|D7|G|G'],
 ['(G4e B4e D5e G5e D5e B4e) | (E4e G4e B4e E5e B4e G4e) , | (E4e A4e C5e E5e C5e A4e) | (D4e F#4e A4e D5e A4e F#4e) , | (G4e B4e D5e G5e F#5e E5e) | (D5e C5e B4e A4e G4e F#4e) | G4h.','G|Em|Am|D7|G|D7|G']]),
K('x_creep',4,'Tiptoe Creep','Half steps','','Fingers','Every key gets used. Sneak up, then sneak back down.','G',[4,4],92,'swing',[
 ['(G4q G#4q A4h) , | (A4q Bb4q B4h) , | (B4q Bb4q A4h) , | (A4q G#4q G4h)','G7|G7|A7|G7'],
 ['(G4e G#4e A4e Bb4e B4q) , rq | (A4e Bb4e B4e C5e C#5q) , rq | (B4e C5e C#5e D5e D#5q) , rq | E5w , | (D5e C#5e C5e B4e Bb4q) , rq | (C5e B4e Bb4e A4e G#4q) , rq | (B4e Bb4e A4e G#4e G4q) , rq | G4w','G7|A7|B7|Em7|G7|E7|G7|G7'],
 ['(D4e D#4e E4e F4e F#4e G4e G#4e A4e) | (Bb4e B4e C5e C#5e D5h) , | (D5e C#5e C5e B4e Bb4e A4e G#4e G4e) | (F#4e F4e E4e D#4e D4h) , | (G4e G#4e A4e Bb4e B4e C5e C#5e D5e) | (D#5e E5e F5e F#5e G5h) , | (G5e F#5e F5e E5e D#5e D5e C#5e C5e) | (B4e Bb4e A4e G#4e G4h)','D7|G7|G7|D7|G7|G7|G7|G7']],{swing:1}),
K('x_low',2,'Down in the Cellar','Low notes','','Tone','Low notes need wide, slow, warm air. Open your throat as if you were yawning.','G',[4,4],76,'canon',[
 ['(G4h F#4h) | E4w , | (F#4h E4h) | D4w , | (D4h G4h) | G4w','G D|Em|D A7|D|G|G'],
 ['(G4q F#4q G4q A4q) | (G4q F#4q) E4h , | (F#4q E4q F#4q G4q) | (F#4q E4q) D4h , | (E4q D4q E4q F#4q) | (E4q G4q) A4h , | (B4q A4q F#4q D4q) | G4w','G|Em|D|D|C|C D|D7|G'],
 ['(G4e F#4e E4e D4e) G4h | (F#4e E4e D4e E4e) F#4h , | (E4e D4e E4e F#4e) G4h | (D4e E4e F#4e G4e) A4h , | (B4e A4e G4e F#4e E4e D4e E4e F#4e) | (G4e D4e E4e D4e) E4h , | (D4e F#4e A4e F#4e D4e E4e F#4e D4e) | G4w','G|D|Em|D|G|C|D7|G']]),
K('x_high',4,'Up on the Roof','High notes','','Tone','High notes want small, fast air, not hard air. Aim at the far edge.','G',[3,4],92,'waltz',[
 ['(D5h E5q) | D5h. , | (E5h F#5q) | G5h. , | (G5h E5q) | D5h. , | (E5q F#5q) G5q | G5h.','G|G|C D|G|C|G|D7|G'],
 ['(D5q E5q F#5q) | G5h. , | (G5q F#5q E5q) | D5h. , | (E5q F#5q G5q) | A5h. , | (G5q F#5q E5q) | (D5q F#5q) G5q , | G5h.','G|G|C|G|C|D7|C|D7|G'],
 ['(D5e E5e F#5e G5e A5q) | (G5q F#5q) E5q , | (E5e F#5e G5e A5e B5q) | (A5q G5q) F#5q , | (G5e A5e B5e A5e G5q) | (E5e F#5e G5e F#5e E5q) , | (D5e F#5e A5e G5e F#5q) | G5h.','G|C|Em|D7|G|C|D7|G']]),
K('x_wood',2,'Woodpecker','Tonguing','','Tongue','Tap-tap-tap. Keep the air steady and let only your tongue tap it.','G',[4,4],100,'rag',[
 ['G4q G4q G4h , | A4q A4q A4h , | B4q B4q A4q A4q | G4w','G|D7|G D7|G'],
 ['G4e G4e G4q A4e A4e A4q | B4e B4e B4q A4h , | B4e B4e B4q C5e C5e C5q | D5e D5e D5q B4h , | E5e E5e D5q C5e C5e B4q | A4e A4e G4q F#4h , | G4e G4e B4e B4e A4e A4e F#4e F#4e | G4q G4q G4q rq','G D7|G D7|G C|G|C G|D7|G D7|G'],
 ['G4s G4s G4e G4q B4s B4s B4e B4q | D5e D5e B4e B4e G4h , | A4s A4s A4e A4q C5s C5s C5e C5q | E5e E5e C5e C5e A4h , | D5s D5s D5e B4e B4e C5s C5s C5e A4e A4e | B4s B4s B4e G4e G4e A4s A4s A4e F#4e F#4e | G4s G4s G4e B4e D5e G4q rq','G|G|Am|Am|G D7|G D7|G']],{crisp:1}),
K('x_late',3,'Always Late','Off the beat','','Rhythm','Come in just after the beat. The band holds the floor, so you can lean.','G',[4,4],88,'gospel',[
 ['rq G4q rq G4q | rq A4q G4h , | rq B4q rq B4q | rq A4q G4h','G|C G|G|D7 G'],
 ['re G4q G4q G4q G4e | re A4q A4q G4q. , | re B4q B4q B4q B4e | re A4q B4q A4q. , | re D5q B4q A4q G4e | re A4q G4q. rq | G4w','G|D7 G|G|D7|G|D7 G|G'],
 ['re G4e B4q re A4e G4q | re E5q D5q B4q. , | re C5e E5q re D5e C5q | re B4q A4q F#4q. , | re G4e B4q re D5e E5q | re D5q B4q A4q. , | re G4e A4e B4e re A4e F#4q | G4w','G|Em7|C|D7|G|G D7|G D7|G']])];
// extra backing styles
function arrangeMore(style,o,L,c,last,k,chAt,P){
 if(style==='gymno'){P(o,'ab',rootOf(c),L*.95,.6);if(!last||true)voicing(c,52).forEach(m=>{P(o+1,'ep',m,1.9,.4);P(o+1,'st',m,1.9,.18)});return true}
 if(style==='jwaltz'){if(last){P(o,'ab',rootOf(c),2.8,.8);voicing(c).forEach(m=>P(o,'pn',m,2.8,.4));P(o,'ride',0,0,.3);return true}
  P(o,'ab',rootOf(c),k%2?1.8:.95,.8);if(!(k%2))P(o+1,'ab',fifth(c),.9,.6);P(o+2,'ab',k%2?fifth(c):rootOf(c)+12>50?rootOf(c):rootOf(c)+12,.9,.6);(k%2?[1,2.5]:[1.5]).forEach(b=>voicing(chAt(o+b)).forEach(m=>P(o+b,'pn',m,.5,.32)));[0,1,1.5,2].forEach(b=>P(o+b,'ride',0,0,b%1?.16:.28));P(o+1,'hat',0,0,.3);P(o+2,'hat',0,0,.2);P(o,'kick',0,0,.3);return true}
 return false}
if(typeof module!=='undefined')module.exports={RUNS};
