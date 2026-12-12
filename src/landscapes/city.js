const {sin,cos,PI}=Math;

function skyline(a,base) {
  const {rect,grad,line,glow,random,left,right,width,pick,mix,sky,ink,night,shade}=a;
  rect(left,base-10,width,370-base,ink);
  for(let layer=0;layer<3;layer++){
    for(let x=left-6;x<right;){
      const w=8+random()*(20+layer*11), y=base-12-random()*(111-layer*19)+layer*14;
      const side=mix(sky[1],ink,0.26+layer*0.28+random()*0.15);
      rect(x,y,w+1,base-y+51,side);
      rect(x,y,3,base-y+48,'#10173535');
      rect(x+4,y-5,w*0.49,5,side);
      if(random()<0.43) {
        rect(x+w/2,y-17,1,14,side);
        rect(x+w/2,y-18,1,2,'#ffa283');
      }
      const step=5+layer*2;
      const warm = pick(['#ffbd7f','#f0e0a3','#a8effa','#ffd0a5']);
      for(let j=y+4;j<base+36;j+=step) {
        for(let i=x+4;i<x+w-4;i+=step){
          if (random()<0.2) continue;
          rect(i,j,step*0.59,step*0.4,random()<0.14+night*0.38?warm+'a8':'#0e254435');
        }
      }
      x+=w;
    }
  }
  const x=286,y=base-175;
  const tower=shade('#a44a43','#813b53','#321f40');
  for (const d of [-1,1]){
    line(tower,2,x,y,x+3*d,y+49,x+9*d,y+88,x+29*d,y+151);
    for(let i=1;i<11;i++)line(tower,1,x+(2+i*i*0.17)*d,y+19+i*11,x-(2+i*i*0.17)*d,y+30+i*11);
  }
  for(const [dy,w] of [[42,12],[80,26]]){
    rect(x-w/2,y+dy,w,7,tower);
    rect(x-w/2,y+dy+1,w,2,'#ffb46d');
    glow(x,y+dy,15,'#ff9554',0.6);
  }
  rect(x-1,y,2,3,'#ff7652');
  glow(x,y,7,'#ff613b',0.7);
  rect(left,base-72,width,117,grad(base-72,117,'#12183400','#1a1937b8'));
}

function bicycle(a,x,y) {
  const {oval,line,rect,ink}=a;
  for(const u of [-19,19]){
    oval(x+u,y,15,15,'#17193450');
    for(let i=0;i<9;i++)line('#b6b7b58a',0.65,x+u,y,x+u+14*cos(i*0.7),y+14*sin(i*0.7));
    a.ctx.strokeStyle=ink;a.ctx.lineWidth=2;
    a.ctx.beginPath();a.ctx.arc(x+u,y,15,0,PI*2);a.ctx.stroke();
  }
  line('#6da2a5',2,x-19,y,x-9,y-18,x-3,y,x+12,y-19,x-9,y-18);
  line(ink,2,x-19,y,x-3,y,x-10,y-25);
  line(ink,2,x+19,y,x+10,y-30,x+5,y-31);
  rect(x-15,y-26,11,3,ink);
  rect(x+13,y-28,14,9,'#453541');
}

export function shop(a) {
  const {rect,oval,poly,line,grad,glow,text,wire,random,pick,motion,ink,tint,left,right,width,night,winter}=a;
  const wall=tint('#695970','#302841'), trim='#202338';
  a.atmosphere(190);
  skyline(a,206);
  rect(left,239,width,121,grad(239,121,'#423a58','#161e3d','#413358'));
  for(const x of [left-5,515]){
    rect(x,42,151,205,wall);
    for(let j=0;j<5;j++){
      rect(x,44+j*38,150,3,trim);
      for(let i=0;i<4;i++){
        const u=x+i*34+9,v=55+j*38;
        rect(u,v,24,19,trim);
        rect(u+2,v+2,20,15,pick(['#ffba8275','#416887','#283650','#504660']));
        rect(u+11,v,2,18,trim);
      }
    }
    rect(x,213,169,48,trim);
    rect(x,208,164,5,'#a34d65');
  }
  // Roof equipment and wiring frame the little pool of shop light.
  rect(212,65,270,48,wall);
  for(let x=218;x<470;x+=42){
    rect(x,73,34,24,trim);
    for(let i=0;i<6;i++)rect(x+3,76+3*i,27,1,'#586273');
  }
  for(let k=0;k<3;k++){
    wire(left,8+k*6,167,57+3*k,20+3*k,trim,1.4);
    wire(167,57+k*3,581,16+7*k,36+k*2,trim,1.2);
  }
  rect(165,14,7,247,trim);
  rect(144,44,47,3,trim);
  rect(156,57,24,33,ink);
  rect(186,102,343,165,wall);
  poly(trim,174,103,204,89,507,89,543,103);
  rect(179,102,359,46,trim);
  rect(180,104,357,35,'#ffefd0');
  for(const y of [106,132]) {
    rect(181,y,355,5,'#218882');
    rect(181,y+4,355,2,'#ed7362');
  }
  rect(295,105,128,33,'#ffedc7');
  text(359,126,'小   夜   商   店',16,'#125055');
  rect(184,141,351,6,ink);
  for(let i=0;i<6;i++)rect(198+i*56,142,34,2,'#ffdfaa');
  rect(200,149,315,102,grad(149,102,'#ffefb6','#ffc383','#965672'));
  for (let i=0;i<6;i++) {
    const x=208+51*i;
    rect(x,154,36,3,'#fff8dc');
    rect(x+9,163,14,17,pick(['#e76353','#64adb0','#e5a042']));
    rect(x+12,167,8,2,'#fffabd');
    rect(x+12,171,5,1,'#fffabd');
    glow(x+13,155,21,'#ffef9e',0.62);
  }
  for(const x of [204,255,307,422,461]){
    const w=x>=422?40:49;
    rect(x,185,w,57,'#674854');
    for(let row=0;row<4;row++){
      const y=187+row*13;
      for(let k=0;k<7;k++){
        const h=4+random()*6;
        rect(x+2+k*(w-3)/7,y+9-h,w/7-2,h,pick(['#f48361','#c4dbab','#e9c05d','#86b89e','#f9df92','#cb6462']));
      }
      rect(x,y+10,w,2,'#ffc983');
    }
  }
  // The worker disappears behind the counter as the shop gets quiet.
  motion(t=>{
    const x=263+sin(t*0.24)*44;
    oval(x,195,6,7,'#62404a');
    rect(x-8,201,16,21,'#3e716b');
    rect(x+1,196,5,5,'#dc9973');
  });
  rect(221,205,24,10,trim);rect(223,207,20,6,'#60b6b1');
  rect(226,208,10,2,'#bafde8');
  rect(202,214,134,33,'#774859');
  rect(221,205,24,10,trim);rect(223,207,20,6,'#60b6b1');
  rect(226,208,10,2,'#bafde8');
  rect(202,214,134,3,'#f7ae7f');
  rect(201,149,316,103,'#ffcd7728');
  for(const x of [199,249,302,350,381,413,461,512])rect(x,148,4,111,trim);
  for(const y of [181,242,251])rect(198,y,316,3,trim);
  rect(355,186,57,56,'#76585e91');
  rect(355,209,57,4,'#29918c');
  rect(379,183,4,69,trim);
  for(const x of [237,337,448,483])poly('#fff4b643',x,182,x+9,182,x-27,239,x-36,239);
  for(const x of [374,386])rect(x,215,2,12,'#fce3a3');
  rect(390,194,14,12,'#f6e6bd');
  rect(392,196,10,4,'#bf644e');
  rect(392,202,6,1,trim);
  rect(178,256,367,10,ink);rect(180,256,361,2,'#ffbd8b');
  // Vending machine, projecting sign, and hanging lamp.
  rect(115,171,51,94,'#903852');
  rect(117,173,46,45,'#cfedf1');
  for(let i=0;i<3;i++){
    for(let j=0;j<7;j++)rect(119+6*j,178+13*i,4,8,pick(['#6394a3','#dc694b','#fab652']));
    rect(118,187+13*i,44,1,ink);
  }
  rect(123,242,30,8,trim);
  rect(149,223,9,10,trim);
  glow(138,197,57,'#66dffe',0.42);
  rect(535,74,26,83,trim);rect(537,76,22,79,'#ff735f');
  for(const [i,ch] of [...'夜間営業'].entries())text(548,93+18*i,ch,13,'#fff7ce');
  glow(545,117,47,'#ff545c',0.47);
  for(const x of [73,588]){
    rect(x,98,4,165,trim);
    wire(x,107,x+31,101,-6,trim,3);
    rect(x+23,99,19,4,'#fff8cc');glow(x+32,103,42,'#ffa15c',0.74);
  }
  for(const x of [92,561]){
    for(let j=0;j<100;j++){
      const dx=random()*39-20,y=254-random()*(36-Math.abs(dx));
      rect(x+dx,y,3+random()*5,random()*7,pick([a.green,a.mix(a.green,ink,0.5),a.mix(a.green,ink,0.75)]));
    }
    rect(x-17,249,36,15,'#50394a');rect(x-19,249,40,3,'#ab6861');
  }
  bicycle(a,486,251);
  if(winter)rect(180,101,356,4,'#cdd9ef');
  for(const x of [193,328,418,527]){
    rect(x,237,5,33,ink);
    rect(x,238,5,7,'#ffd79b');
  }
  glow(343,167,158,'#ffae54',0.14+0.12*night);
  // Reflect the painted street in thin, broken horizontal strips.
  const street=a.snapshot();
  const strips=Array.from({length:86},()=>[random()*5,random()*9]);
  motion(t=>{
    a.ctx.globalAlpha=a.rain?0.54:0.21;
    strips.forEach(([v,k],i)=>{
      const dx=sin(t*1.4+v+i)*k;
      a.ctx.drawImage(street,0,254-i*1.38,width,1,left+dx,274+i,width,1);
    });
    a.ctx.globalAlpha=1;
    if(a.rain)for(let i=0;i<65;i++){
      const u=(i*0.712+t*1.33)%1;
      if(u<0.53)oval(left+(i*163)%width,277+i*73%83,10*u,0.65,'#c6e2ff48');
    }
    const x=(t*87+410)%(width*4)+left-160;
    if (x<right+40){
      glow(x+137,294,65,'#ffce9c',0.76);
      poly('#16192d',x,310,x,285,x+25,282,x+48,259,x+87,259,x+110,282,x+136,287,x+140,310);
      poly('#515269',x+34,281,x+51,262,x+85,262,x+101,281);
      rect(x+70,261,4,22,ink);
      for(const u of [26,111]){oval(x+u,309,12,12,'#121524');oval(x+u,309,6,6,'#48516a');}
      rect(x+128,288,10,4,'#fff5b5');rect(x+2,290,7,4,'#ef5757');
    }
  });
  for(let i=0;i<540;i++) rect(left+random()*width,273+random()*92,random()*16+1,1,pick(['#1215328c','#ffcc961c','#0d1c4455']));
  for(let x=left;x<right;x+=91)poly('#c6c3b580',x,341,x+67,341,x+59,347,x-10,347);
}

export function room(a) {
  const {rect,line,oval,poly,glow,grad,text,wire,tint,pick,random,night,ink,left,right,width,motion}=a;
  a.atmosphere(210,377,64);
  skyline(a,224);
  for(let i=0;i<3;i++)wire(102,35+i*8,497,103+i*7,17+i*6,'#20263e',0.9);
  rect(142,198,340,9,ink);
  for(let x=155;x<496;x+=56)rect(x,199,8,53,ink);
  motion(t=>{
    const x=610-(t*23+164)%760;
    for(let i=0;i<4;i++) {
      const u=x+i*52;
      rect(u,181,50,17,'#73475a');rect(u,182,50,9,'#d1b99b');
      for(let j=0;j<7;j++)rect(u+2+j*7,184,5,6,'#ffca67');
    }
  });
  a.weatherLayer();
  // Deep window recess and sash.
  const plaster=tint('#79626b','#302846'), wood=tint('#744638','#48273e'), black='#19182e';
  rect(left,0,155-left,360,plaster);rect(484,0,right-484,360,plaster);
  rect(152,0,334,26,wood);rect(145,208,350,152,wood);
  for(const x of [145,253,365,480]){
    rect(x,23,8,191,black);rect(x+6,23,2,191,'#a46a53');
  }
  for(const y of [21,61,208])rect(145,y,343,7,black);
  rect(136,214,360,6,'#ba7755');
  poly('#ffe5c61c',278,27,314,27,234,205,205,205);
  // Pleated curtains opening onto the evening skyline.
  for (const side of [-1,1]){
    const x=side<0?150:483;
    for(let i=0;i<10;i++){
      const u=x+(i-6)*side*8;
      const v=u+side*19;
      poly(i%2?tint('#795867','#483450'):tint('#ae7472','#5e425d'),
        u,18,u+side*10,18,v+side*12,174,v,232,v-side*13,231,v-side*2,176);
    }
  }
  const bookColors=['#c7885c','#714766','#475070','#a44e47','#5b8378','#c2a585'];
  function books(x,y,n){
    for(let i=0;i<n;i++){
      const w=4+random()*7,h=17+random()*26;
      rect(x,y-h,w,h,pick(bookColors));rect(x+1,y-h+5,w-2,2,'#ffe2b372');
      rect(x+1,y-6,w-2,1,'#ffe2b382');x+=w+1;
    }
  }
  function plant(x,y,s){
    for(let i=0;i<19;i++){
      const u=x+(random()-0.5)*s*2.5,v=y-random()*s-15;
      line('#355358',1,x,y,u,v);
      oval(u,v,3+random()*4,2+random()*3,pick(['#29454b','#427266','#639463']));
    }
    poly('#be724e',x-12,y-1,x+12,y-1,x+9,y+18,x-9,y+18);
    rect(x-13,y-3,26,5,'#e89360');
  }
  if(a.season==='spring') {
    for(let j=0;j<15;j++)oval(484+random()*34,191+random()*15,2,2,'#ffaabb');
  }
  rect(519,0,right-519,284,black);
  for(let i=0;i<4;i++){
    const y=i*56+54;
    if(i!==2)books(527,y,13);else plant(566,y-21,23);
    rect(513,y,145,6,wood);rect(513,y,138,1,'#b57253');
  }
  rect(left,0,111-left,247,'#34233b');
  rect(27,39,77,100,'#ae7359');rect(31,43,69,92,'#e0b897');
  rect(36,48,59,68,grad(48,68,'#47517d',a.winter?'#b1d6eb':a.season==='spring'?'#ee95b9':a.season==='summer'?'#63b1b1':'#eda382'));
  oval(60,74,13,13,'#ffdb89');
  poly('#363954',36,98,60,83,74,101,85,87,95,93,95,116,36,116);
  rect(24,212,84,5,wood);rect(24,212,84,1,'#ce8656');
  rect(31,217,5,13,black);rect(93,217,5,13,black);
  books(32,212,4);
  plant(83,195,35);
  wire(80,10,537,16,34,black);
  for(let i=0;i<17;i++){
    const u=i/16,x=80+457*u,y=13+6*u+136*u*(1-u);
    rect(x-1,y-3,2,6,black);oval(x,y+4,2,3,'#ffe4a4');
    glow(x,y+4,15,'#ff8e47',0.54+night*0.32);
  }
  rect(67,242,467,14,wood);rect(61,241,478,4,'#ec975c');
  rect(87,255,424,105,black);
  books(104,241,6);
  // Desk lamp, sketchbook, clock and small sleeping companion.
  oval(186,239,15,3,black);
  line(black,5,185,240,170,188,199,161);
  oval(199,162,6,6,black);
  poly('#366467',192,172,204,159,230,173,208,190);
  line('#ffe4a4',3,208,189,229,173);
  poly('#ffc56230',209,189,229,173,290,239,202,239);
  glow(220,187,70,'#ffaf50',0.64);
  poly('#ffe7b1',204,239,215,227,245,230,278,226,287,239);
  line('#956a58',1,245,229,246,239);
  for(let k=0;k<4;k++)line('#75453698',1,217,230+k*2,239,232+k*2);
  rect(284,225,44,16,black);
  motion(()=>{
    text(306,237,new Date().toTimeString().slice(0,5),11,'#ffb168','monospace');
  });
  rect(410,170,80,58,black);rect(441,227,12,14,black);rect(426,238,44,3,black);
  rect(414,174,72,50,'#2b3653');
  for(let i=0;i<12;i++)rect(418+(i%3)*4,178+i*3,14+random()*36,1,pick(['#88c7c1','#fabd86','#d2a2db']));
  glow(450,210,55,'#70aaff',0.28);
  plant(504,222,16);
  motion(t=>{
    oval(368,232,29,8+sin(t*2)*0.8,'#b56a48');
    oval(348,230,12,9,'#d68d5c');
    poly('#d68d5c',338,228,338,217,345,223,354,223,360,217,358,231);
    line(ink,1,341,230,345,231,347,230);
    line(ink,1,350,230,353,231,356,230);
    wire(389,233,354,237,sin(t)*2+3,'#edaf76',5);
  });
  rect(left,265,201-left,95,'#553448');
  oval(89,289,99,33,'#ac7577');oval(159,305,82,29,'#d19883');
  poly('#4d5472',left,293,91,290,191,301,254,328,321,360,left,360);
  for(let i=0;i<6;i++)wire(left,300+i*11,242+i*4,333+i*9, -17,'#b68c9a57',3);
  rect(310,271,81,93,'#312238');oval(350,271,41,11,'#312238');
  for(let i=0;i<6;i++)rect(319+i*12,291,5,69,black);
  rect(311,281,79,6,'#623c4a');
  rect(529,247,right-529,113,wood);books(541,298,13);
  rect(524,299,right-524,61,black);
  glow(208,227,135,'#ff9249',0.34);
}
