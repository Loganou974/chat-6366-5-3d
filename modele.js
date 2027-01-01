// Couches relevées sur la notice. "rang@colonne lettres" : rang 5 = arrière, 15 = avant ; colonne 9 = milieu.
// Majuscule = plot, minuscule = pièce lisse, point = vide. O orange, M marron, C crème, W blanc, R rouge, K noir, G vert, P rose.
// x : pièces spéciales [rang, colonne, couleur, côté extérieur, hautInt, hautExt, basInt, basExt, plot, décalage d'étage]
const wedge=(r,c,k,d,dy=0)=>[r,c,k,d,2,1,0,0,0,dy];
const inv=(r,c,k,d)=>[r,c,k,d,1,1,0,.85,1,0];
// plaques 2x2 debout de la rotule : épaisseur d'un étage, pas d'un plot
const jt=(r,c,h,b)=>Object.assign([r,c,'O','f',h,h,b,b,0,0],{w:.72,px:c==8?-1.14:-.42});
const mir=a=>a.flatMap(e=>[e,[e[0],18-e[1],e[2],e[3]=='r'?'l':e[3]=='l'?'r':e[3],...e.slice(4)]]);
const STEPS=[
{n:'1, couche du bas',p:'b',i:1,t:"Commence par cette plaque pleine : deux pattes blanches devant, départ de la queue à l'arrière. Compte bien les plots.",
 m:"5@10 OOOOC|6@7 OOOOOOOC|7@6 OOOOOOO|8@5 OOOOOOOOO|9@5 COOOOOOOC|10@5 COOOOOOOC|11@5 WOOOOOOOW|12@6 OOOOOOO|13@6 OOO.OOO|14@6 OWW.WWO|15@7 WW.WW",x:[wedge(12,5,'W','f'),wedge(12,13,'W','f'),inv(5,15,'C','r'),inv(6,15,'C','r')]},
{n:'1, couche du haut',p:'b',i:1,t:"Elle se pose sur la précédente. Le centre reste vide : c'est normal. La queue avance d'un plot.",
 m:"5@11 OOOOC|6@7 OOOOOOOOC|7@6 OOOOOOO|8@5 OOO...OOO|9@5 OOO...OOO|10@5 COO...OOC|11@6 OO...OO|12@6 OOCCCOO|13@6 OOCCCOO|14@6 OOW.WOO|15@7 WW.WW",x:[wedge(5,10,'O','l'),wedge(11,5,'C','f'),wedge(11,13,'C','f'),inv(5,16,'C','r'),inv(6,16,'C','r')]},
{n:'2',p:'b',i:2,t:"Le trou est recouvert. Pièces lisses sur la queue, puis deux petites pentes orange et les deux pièces crème qui montent.",
 m:"5@11 oooo.C|6@7 MMMMoooo.C|7@6 MOOOOOM|8@6 OOOOOOO|9@5 OOOOOOOOO|10@5 OOOOOOOOO|11@6 OOOOOOO|12@6 OOOOOOO|13@6 OCCWCCO|14@6 MOCWCOM",x:[wedge(5,15,'O','l'),wedge(6,15,'O','l'),[5,17,'C','r',2,2,0,.9,1,0],[6,17,'C','r',2,2,0,.9,1,0]]},
{n:'3',p:'b',i:3,t:"Le corps rétrécit. Laisse le petit trou de 2 x 2 : il recevra la rotule de la tête. Une pièce orange complète la queue.",
 m:"5@16 O|6@16 O|7@7 OOOOO|8@6 OOOOOOO|9@6 OOOOOOO|10@6 OOOOOOO|11@6 OO..OMO|12@6 MO..OMM|13@6 OCWWWCO|14@8 WWW"},
{n:'4',p:'b',i:4,t:"Garde le trou ouvert. Le premier plot rouge du foulard se place devant, à droite quand le chat te regarde.",
 m:"5@16 OC|6@16 OC|8@7 MMMMM|9@6 MMMMMMM|10@6 OOOOOOO|11@6 OO..OOO|12@6 OO..OOO|13@6 MWWWWWM|14@8 WWR"},
{n:'5',p:'b',i:5,t:"Même principe, avec un trou élargi à trois plots. Le pan rouge du foulard continue au-dessus du précédent.",
 m:"8@8 OOO|9@7 OOOOO|10@6 OOOOOOO|11@6 O...OOO|12@6 O...OOO|13@7 WWWWW|14@8 WWR"},
{n:'6, la rotule',p:'b',i:6,t:"Assemble à part les pièces de l'encadré rouge de ta notice papier, les 2x2 couchées sur le côté, puis enfonce le bloc dans le trou, coupelle vers le haut. Ses deux plots arrivent au même niveau que ceux du corps.",
 m:"11@7 O|12@7 O",x:[8,9].flatMap(c=>[11,12].map(r=>jt(r,c,1,-2))),ball:'cup',same:1},
{n:'7, foulard et bout de queue',p:'b',i:7,t:"Pose l'anneau rouge autour de la rotule. Sur la queue : quatre pentes blanches, puis deux pièces blanches lisses par-dessus.",
 m:"9@8 RRR|10@7 RRRRR|11@7 R..RR|12@7 R..RR|13@7 RRRRR|14@8 RRR",x:[5,6].flatMap(r=>[[r,15,'W','l',2,1,0,0,0,-1],[r,18,'W','r',2,1,0,0,0,-1],[r,16,'W','l',1,1,0,0,1,-1],[r,17,'W','l',1,1,0,0,1,-1],[r,16,'W','l',1,1,0,0,0,0],[r,17,'W','l',1,1,0,0,0,0]])},
{n:'8, couche du bas',p:'h',i:8,t:"Mets le corps de côté, on passe à la tête. C'est le dessous du menton : blanc devant, avec un trou de 2 x 2.",
 m:"7@6 OOOOOOO|8@5 OOOOOOOOO|9@4 OOOO..OOOOO|10@4 OOOO..OOOOO|11@4 OOOWWWWWOOO|12@4 CCWWWWWWWCC|13@5 WWWWWWWWW|14@6 WWWWWWW"},
{n:'8, couche du haut',p:'h',i:8,t:"Plus large d'un plot tout autour. Elle dépasse donc de la couche du bas, le trou fait trois plots de large, et une case reste vide à droite : c'est normal.",
 m:"6@6 OOOOOOO|7@5 OOOOOOOOO|8@4 OOOOOOOOOOO|9@3 OOOO...OOOOOO|10@3 OOOO...OOOOOO|11@3 OCOOOOOOOO.CO|12@3 CCWOOOOOOOWCC|13@4 WWOOOOOOOWW|14@5 WWWWWWWWW|15@6 WWWWWWW"},
{n:'9, la boule',p:'h',i:9,t:"Assemble les pièces de l'encadré de ta notice papier, les 2x2 couchées sur le côté. Enfonce le bloc dans le trou, boule vers le bas. Passe sous le modèle pour la voir.",
 m:"9@7 O|10@7 O",x:[8,9].flatMap(c=>[9,10].map(r=>jt(r,c,2,-1))),ball:'ball',same:1},
{n:'10, la bouche',p:'h',i:10,t:"Deux bandes rouges de trois plots pour la bouche. Les bords avant sont lisses.",
 m:"5@7 OOOOO|6@5 OOOOOOOOO|7@4 OOOOOOOOOOO|8@3 OOOOOOOOOOOOO|9@3 OOOOO..OOOOOO|10@3 OOOOO..OOOOOO|11@3 OCCCOOOOOCCCO|12@3 cCCCOOOOOCCCc|13@4 wWWWRWRWWWw|14@5 wWWRWRWWw|15@6 wwRWRww"},
{n:'11, joues, yeux et nez',p:'h',i:11,t:"L'intérieur devient creux. Une joue rose de chaque côté, le bas des yeux noirs, et le nez marron entre deux pièces blanches lisses.",
 m:"5@6 OOOOOOO|6@5 OOOOOOOOO|7@4 OO......OOO|8@3 OOO......OOOO|9@3 OOO.......OOO|10@3 OOO.......OOO|11@3 OOO.......OOO|12@4 CCCC...CCCC|13@5 CCKWWWKCC|14@6 PKWWWKP|15@8 wmw"},
{n:'12, le haut des yeux',p:'h',i:12,t:"Les yeux gagnent un deuxième étage noir, exactement au-dessus du premier.",
 m:"5@6 OOOOOOO|6@5 OOOOOOOOO|7@4 OO.......OO|8@4 OO.......OO|9@3 OOO.......OOO|10@3 OOO.......OOO|11@4 OO.......OO|12@4 OCC.....CCO|13@5 CWKWWWKWC|14@6 WKWWWKW"},
{n:'13, les paupières vertes',p:'h',i:13,t:"Une pièce verte en angle au-dessus de chaque œil, trois plots chacune, avec des taches marron sur les côtés.",
 m:"5@6 OOOOOOO|6@5 OOOOOOOOO|7@4 OO.......OO|8@4 OO.......OO|9@4 OO.......OO|10@4 OO.......OO|11@4 OO.......OO|12@4 OOM.....MOO|13@5 MMGGWGGMM|14@6 OGWWWGO"},
{n:'14, le front',p:'h',i:14,t:"Un anneau presque tout orange. Seule reste la bande blanche au milieu du front, deux plots de profondeur.",
 m:"5@6 OOOOOOO|6@5 OOOOOOOOO|7@4 OO.......OO|8@4 OO.......OO|9@4 OO.......OO|10@4 OO.......OO|11@4 OO.......OO|12@4 MO.......OM|13@5 OOOOWOOOO|14@6 OOOWOOO"},
{n:'15, base des oreilles',p:'h',i:15,t:"Le crâne commence à se refermer. De chaque côté, une pente inversée dépasse d'un plot : l'oreille s'appuiera dessus.",
 m:"5@7 OOOOO|6@5 OOOOOOOOO|7@5 OOOOOOOOO|8@4 OO.......OO|9@4 OO.......OO|10@4 OO.......OO|11@4 OO.......OO|12@5 OO.....OO|13@5 OOOWWWOOO|14@6 OOOWOOO",x:mir([inv(9,3,'O','l')])},
{n:'16',p:'h',i:16,t:"L'arrière est plein, l'avant reste creux. Deux plots blancs de chaque côté : l'intérieur des oreilles.",
 m:"5@8 OOO|6@6 OOOOOOO|7@5 OOOOOOOOO|8@4 OOOOOOOOOOO|9@3 OOO.......OOO|10@4 WW.......WW|11@5 OO.....OO|12@5 OO.....OO|13@6 OOOMOOO|14@7 OOMOO"},
{n:'17, le crâne se ferme',p:'h',i:17,t:"Tout est recouvert. Une rayure marron suit le milieu du crâne ; devant, marron et orange alternent.",
 m:"6@7 OOOOO|7@6 OOOOOOO|8@4 OOOOOMOOOOO|9@3 OOWOOOMOOOWOO|10@4 WWOOOMOOOWW|11@5 OOOOMOOOO|12@6 OOOMOOO|13@7 MOMOM"},
{n:'18, le sommet',p:'h',i:18,t:"Une forme en croix : le dessus du crâne au centre, une longue barre pour les oreilles, quatre plots blancs de chaque côté. Devant, marron et orange alternent.",
 m:"7@8 OOO|8@4 OOOOOOOOOOO|9@3 OOOOOOOOOOOOO|10@4 WWWWOMOWWWW|11@8 OMO|12@7 MOMOM"},
{n:'19, oreilles',p:'h',i:19,t:"Les deux oreilles sont symétriques. Les pentes descendent vers le milieu de la tête.",
 m:"8@4 OO.......OO|9@3 OOOO.....OOOO|10@4 WWO.....OWW",x:mir([wedge(8,12,'O','l'),wedge(9,11,'O','l'),wedge(10,11,'O','l')])},
{n:'20, oreilles',p:'h',i:20,t:"Même chose, décalé d'un plot vers l'extérieur. Une pente ferme aussi l'arrière de chaque oreille.",
 m:"9@3 OOO.......OOO|10@4 WO.......OW",x:mir([wedge(8,13,'O','l'),wedge(8,14,'O','b'),wedge(9,12,'O','l'),wedge(10,12,'O','l')])},
{n:'21, pointe des oreilles',p:'h',i:21,t:"Une grande pente double par oreille, puis la pièce lisse tout en haut.",
 m:"9@3 O...........O|10@3 O...........O",x:mir([9,10].flatMap(r=>[[r,13,'O','l',1.5,1,0,0,0,0],[r,14,'O','l',2,1.5,0,0,0,0],[r,15,'O','l',1,1,0,0,0,1]]))},
{n:'finale, la tête sur le corps',p:'f',i:22,t:"Emboîte la boule de la tête dans la coupelle du corps en soutenant bien le corps par-dessous. La tête peut ensuite pivoter. Bravo, il est fini !",m:""}
];
const COL={O:[.88,.5,.1],M:[.52,.25,.12],C:[.95,.82,.55],W:[.98,.97,.94],R:[.82,.1,.1],K:[.1,.1,.11],G:[.12,.5,.2],P:[.98,.6,.66]};
const NOM={O:'orange',M:'marron',C:'crème',W:'blanc',R:'rouge',K:'noir',G:'vert',P:'rose'};
// cellules de chaque étape + étage
{let b=0,h=0;for(const s of STEPS){s.c=[];
 for(const q of s.m?s.m.split('|'):[]){const [a,z]=q.split(' '),[r,c]=a.split('@').map(Number);[...z].forEach((k,j)=>{if(k!='.'){const u=k.toUpperCase();s.c.push([r,c+j,u,'f',1,1,0,0,k==u?1:0,0])}})}
 s.c.push(...(s.x||[]));
 // chaque case reçoit le numéro de sa pièce, puis une nuance différente de ses voisines
 {const id={},gr=PIECES[STEPS.indexOf(s)]||[];gr.forEach((g,i)=>g.split(' ').forEach(q=>id[q]=i+1));s.g=gr.map(()=>[]);
 for(const e of s.c){e[10]=id[e[0]+'.'+e[1]+(e[9]?':'+e[9]:'')]||0;if(e[10])s.g[e[10]-1].push(e)}
 const at=new Map(s.c.map(e=>[e[0]+'.'+e[1]+':'+e[9],e])),sh=[];s.g.forEach((g,i)=>{const n=new Set();for(const e of g)for(const[a,b]of[[0,1],[1,0],[0,-1],[-1,0]]){const o=at.get((e[0]+a)+'.'+(e[1]+b)+':'+e[9]);if(o&&o[10]&&o[10]!=i+1&&sh[o[10]-1]!==undefined)n.add(sh[o[10]-1])}let k=0;while(n.has(k))k++;sh[i]=k});
 s.c.forEach(e=>e[11]=e[10]?sh[e[10]-1]:0)}
 if(s.p=='b')s.y=s.same?b-1:b++;else if(s.p=='h'){if(s.same)s.y=1;else s.y=h++}}}
