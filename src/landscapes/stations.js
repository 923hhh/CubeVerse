const {sin,cos,PI,floor} = Math;

function train(a, flying=false) {
  const {rect,line,poly,oval,glow,grad,night,motion,ink,tint,left,right}=a;
  const c=document.createElement('canvas');
  c.width=384;c.height=96;
  const g=c.getContext('2d');
  const body=flying?'#783b51':'#196068';
  for(let i=0;i<2;i++) {
    const x=i*188+3;
    const box=(u,v,w,h,color)=>{g.fillStyle=color;g.fillRect(x+u,v,w,h);};
    box(0,31,186,50,ink);
    box(1,28,184,47,tint('#fff0ce','#c3b399'));
    box(5,25,176,3,'#a8a7a3');
    box(1,28,184,2,'#f1e5ce');
    box(1,57,184,19,body);
    box(1,58,184,2,'#ecb563');
    box(3,73,180,2,'#2a434e');
    box(18,20,34,5,'#818794');
    box(132,20,34,5,'#818794');
    for(let j=0;j<9;j++){
      const u=6+j*20;
      if(j===1||j===7) {
        box(u-1,31,18,44,'#132e3c');
        for (let d=0;d<2;d++) {
          box(u+d*8,32,7,42,body);
          box(u+d*8+1,35,5,19,'#ffc885');
        }
      }else{
        box(u,34,16,21,'#263a4b');
        box(u+1,35,14,18,tint('#688f9f','#ffc886'));
        box(u+1,35,14,2,'#ffeda7');
        box(u+1,42,14,1,'#344c5a');
        if(j%3===0){
          box(u+4,49,8,5,ink);
          box(u+6,45,5,5,ink);
        }
      }
    }
    for(const u of [21,38,146,163]){
      g.fillStyle='#172433';g.beginPath();g.arc(x+u,82,6,0,PI*2);g.fill();
      box(u-2,80,4,4,'#6a6b78');
    }
    box(185,64,2,4,i?'#fff6b3':'#e78d46');
    box(52,23,74,2,ink);
  }
  g.strokeStyle=ink;
  g.lineWidth=2;
  g.beginPath();g.moveTo(130,23);g.lineTo(116,13);g.lineTo(132,3);g.stroke();
  g.fillStyle=ink;g.fillRect(118,2,30,2);
  motion((t,env,audio)=>{
    const scale=flying?0.53:0.89;
    const u=((t+(flying?10:8))%40)/21;
    const x=left-390*scale+u*(right-left+400*scale);
    if(x>right) return;
    const y=flying?245:276;
    a.ctx.drawImage(c,Math.round(x),Math.round(y-88*scale),Math.round(c.width*scale),Math.round(c.height*scale));
    glow(x+375*scale,y-20*scale,15,'#ffbb64',0.24+night*0.54);
    audio.trainPresence=Math.max(0,1-Math.abs(x+185*scale-320)/480)*0.76;
    audio.crossingActive=!flying&&x<147&&x+375*scale>44;
  });
}

function station(a,x,y,name) {
  const {rect,line,wire,poly,oval,glow,text,night,lamp,tint,ink,winter}=a;
  const shadow=tint('#30475a','#18203c'), wood=tint('#885b43','#57394a');
  for (const off of [6,132]) {
    rect(x+off,y-104,9,104,shadow);
    rect(x+off,y-104,2,104,wood);
    line(shadow,4,x+off+5,y-68,x+off+(off===6?34:-23),y-97);
    rect(x+off-2,y-10,13,10,ink);
  }
  poly(ink,x-30,y-99,x-9,y-122,x+171,y-122,x+184,y-99);
  poly(tint('#436375','#2b3359'),x-28,y-103,x-8,y-122,x+170,y-122,x+181,y-103);
  for(let i=-7;i<169;i+=8) line('#14193488',1,x+i,y-121,x+i-5,y-104);
  rect(x-31,y-104,216,2,winter?'#f3e9d7':'#9b8e79');
  rect(x-31,y-100,216,5,shadow);
  rect(x-16,y-95,181,3,wood);
  rect(x+19,y-93,100,1,lamp);
  for(const k of [36,104]) rect(x+k,y-92,1,11,ink);
  rect(x+28,y-83,85,28,ink);
  rect(x+30,y-81,81,24,'#f2e6c7');
  rect(x+30,y-65,81,5,'#187d77');
  text(x+70,y-68,name,11,'#22384b');
  text(x+70,y-60,'←                       →',6,'#fff6e8');
  for(const k of [35,91]) rect(x+k,y-30,3,30,ink);
  for(let i=0;i<3;i++){
    rect(x+26,y-29+5*i,78,4,wood);
    rect(x+26,y-29+5*i,78,1,'#cb9265');
  }
  rect(x+24,y-14,82,4,'#b77550');
  rect(x+25,y-10,80,2,ink);
  // Glazed station clock with a brass rim.
  line(ink,3,x+7,y-81,x-22,y-81,x-22,y-73);
  oval(x-22,y-62,14,14,ink);
  oval(x-22,y-62,11.8,11.8,'#ffefbf');
  for(let i=0;i<12;i++)rect(x-22+9*cos(i*PI/6),y-62+9*sin(i*PI/6),1,1,ink);
  a.motion(()=>{
    const d=new Date(), m=d.getMinutes()*PI/30, h=d.getHours()*PI/6+m/12;
    for (const [rad,r] of [[m,8],[h,5]]) line(ink,1.2,x-22,y-62,x-22+r*sin(rad),y-62-r*cos(rad));
  });
  for(const k of [6,138]) {
    wire(x+k,y-94,x+k+8,y-83,1,ink);
    rect(x+k+3,y-84,10,14,'#ffc574');
    rect(x+k+2,y-85,12,2,ink);
    rect(x+k+2,y-71,12,2,ink);
    glow(x+k+8,y-78,37,'#ffad4c',0.23+night*0.61);
  }
  glow(x+75,y-75,92,'#ffab52',night*0.39);
}

export function coast(a) {
  const {lamp,atmosphere,rect,poly,oval,grad,line,wire,glow,ridge,birds,grass,motion,tint,shade,mix,random,pick,ink,green,season,winter,night,left,right,width}=a;
  atmosphere(158,187,57);
  ridge(151,23,mix(a.sky[1],ink,0.32),1.2);
  const wave=shade('#27799c','#b35a73','#192f56');
  rect(left,156,width,132,grad(156,120,wave,shade('#38afc6','#ec916e','#26486a'),tint('#9adecf','#213957')));
  rect(left,156,width,1,'#ffefbb98');
  for(let i=0;i<1300;i++) {
    const x=left+random()*width, y=157+random()*88;
    rect(x,y,1+random()*19,1,pick(['#b7fbff44','#ffffff25','#0f597836','#2248823b']));
  }
  for(let i=0;i<4;i++){
    const x=462+i*12,y=155-i%2*2;
    rect(x,y,7,3,ink);
    rect(x+1,y-2,4,2,lamp);
  }
  const ripples=Array.from({length:140},()=>[random(),random()]);
  motion(t=>{
    for(const [u,v] of ripples) {
      const y=157+v*80, x=187+(u-0.5)*(29+v*106);
      if(sin(t*2+u*42+v*13)>-0.21) rect(x+sin(t+v*22)*3,y,1+v*9,1,'#ffeab699');
    }
    const x=289+sin(t*0.044)*75, y=179+sin(t*1.4);
    poly('#e8e3cd',x,y,x,y-25,x-13,y);
    poly('#ffebc9',x+2,y,x+2,y-20,x+11,y);
    poly(ink,x-16,y+1,x+13,y+1,x+8,y+5,x-11,y+5);
  });
  birds(62);
  // Horizon-side houses and the sea wall.
  for(let i=0;i<23;i++) {
    const x=left+i*6,h=5+random()*20,y=163-h+i*0.45;
    rect(x,y,11,h,tint(pick(['#d5c7a5','#fff0c7','#ceb5a5']),'#324155'));
    rect(x-1,y,13,2,ink);
    rect(x+3,y+4,4,3,night? '#ffd97a':wave);
  }
  for(let x=left;x<right;x+=26) rect(x,227,2,34,ink);
  rect(left,226,width,2,ink);rect(left,235,width,1,ink);
  rect(left,253,width,107,grad(253,107,tint('#859598','#343749'),ink));
  for (const y of [269,277,301]) {
    rect(left,y,width,4,ink);rect(left,y,width,1,'#edc19a');
  }
  for(let x=left;x<right;x+=12)poly('#1e202cbb',x,272,x+6,272,x-5,292,x-11,292);
  for(let i=0;i<6;i++) wire(Math.min(-75,left),42+i*5,354,82+i*3,23-i*3.5,ink,0.8);
  for(let i=0;i<3;i++) wire(354,82+i*4,Math.max(720,right),36+i*3,19,ink);
  rect(351,27,6,231,ink);rect(351,29,2,228,'#776d68');
  for(const y of [47,63,81,111]) {
    rect(332,y,45,3,ink);
    for(const x of [335,345,365,372]) rect(x,y-5,3,5,ink);
  }
  rect(360,104,11,26,ink);
  wire(left,190,right,190,10,ink);
  train(a);
  rect(left,284,width,76,grad(284,76,tint('#b99b7a','#584665'),ink));
  rect(left,283,width,3,'#e8c89c');
  for(let x=left;x<right;x+=14) rect(x,289,12,3,'#e6ad51');
  for(let i=0;i<800;i++)rect(left+random()*width,294+random()*69,1+random()*12,1,'#13162c30');
  station(a,407,295,'海    風');
  // Striped railway crossing and signal lamps.
  const pole=106;
  rect(pole,120,7,185,ink);
  for(let i=0;i<13;i++)rect(pole,129+13*i,7,7,'#e5ac4b');
  for(const dir of [-1,1]) {
    line(ink,10,pole-16,130-16*dir,pole+22,130+22*dir);
    for(let j=-14;j<23;j+=12)line('#ffbc42',8,pole+j,130+j*dir,pole+j+6,130+(j+6)*dir);
  }
  for(const x of [96,124])oval(x,165,11,11,ink);
  rect(pole-7,197,21,24,ink);
  motion((t,e,audio)=>{
    for(const x of [96,124]) {
      const on=audio.crossingActive && (sin(t*5)>0)===(x===96);
      oval(x,165,6,6,on?'#ff6545':'#5b2e3d');
      if(on)glow(x,165,20,'#ff4d32',0.8);
    }
  });
  for(const x of [left,right-171]){
    poly(ink,x,326,x+95,311,x+171,339,x+171,360,x,360);
    grass(x,318,171,48,green,1300);
    for(let i=0;i<85;i++){
      const v=x+random()*171,y=327+random()*37;
      line(green,1,v,y,v+3,y-13);
      oval(v+3,y-13,2.5,2,winter?'#ebefff':season==='spring'?'#f7bbce':pick(['#ffda8b','#fff8bd','#f9a85b']));
    }
  }
}

export function skyrail(a) {
  const {rect,poly,line,oval,wire,glow,cloud,atmosphere,shade,tint,random,grass,green,ink,left,right,width,night,motion}=a;
  atmosphere(339,216,65);
  const shadow=shade('#8c98da','#86577f','#292959'), light=shade('#fff7ee','#ffc493','#7369af');
  function island(x,y,s){
    const rock=tint('#58496b','#29203c');
    poly(rock,x-68*s,y,x+67*s,y,x+52*s,y+22*s,x+27*s,y+32*s,x+14*s,y+68*s,x-9*s,y+55*s,x-23*s,y+44*s,x-39*s,y+19*s);
    for(let i=0;i<55;i++){
      const dx=(random()-0.5)*120;
      rect(x+dx*s,y,1+5*s,random()*s*(54-Math.abs(dx)*0.8)+5,random()<0.5?'#34254b99':'#82739155');
    }
    oval(x,y,69*s,7*s,green);
    for(let i=0;i<24;i++){
      const dx=(random()-0.5)*110;
      line(green,1,x+dx*s,y,x+dx*s-3,y+random()*27*s);
    }
    grass(x-63*s,y-3,128*s,4,green,160);
  }
  for(const [x,y,s] of [[109,134,0.79],[535,79,0.48]]) {
    island(x,y,s);
    const wall=tint('#efc08d','#65597a');
    if (x===109) {
      poly(ink,x-16,y,x-8,y-41,x+8,y-41,x+17,y);
      poly(wall,x-14,y,x-7,y-40,x+6,y-40,x+11,y);
      poly('#84445a',x-12,y-39,x,y-52,x+12,y-39);
      rect(x-4,y-13,8,13,ink);
      rect(x-2,y-24,4,5,'#ffdf8d');
      for(const d of [-1,1]){
        const u=x+29*d;
        rect(u-7,y-10,15,10,wall);
        poly(ink,u-9,y-10,u,y-18,u+10,y-10);
        rect(u-3,y-7,4,5,'#ffe473');
      }
      motion(t=>{
        a.ctx.save();
        a.ctx.translate(x,y-37);
        a.ctx.rotate(t*0.19+0.25);
        for(let i=0;i<4;i++){
          a.ctx.rotate(PI/2);
          rect(-0.5,-35,1.5,35,ink);
          poly(tint('#fff1c3','#b09bb3'),1,-35,7,-35,4,-9,1,-9);
          for(let j=0;j<6;j++)rect(0,-34+j*4,6-j*0.43,1,'#74405c8f');
        }
        oval(0,0,3,3,ink);
        a.ctx.restore();
      });
    }else{
      poly(wall,x-7,y,x-3,y-31,x+4,y-31,x+8,y);
      rect(x-5,y-19,11,6,'#914458');
      rect(x-6,y-34,13,5,ink);
      rect(x-3,y-40,7,7,'#ffe487');
      poly(ink,x-6,y-40,x,y-48,x+7,y-40);
      motion(t=>glow(x,y-36,26,'#ffc774',0.5+0.38*sin(t*1.1)));
    }
    motion(t=>{
      for(let j=0;j<6;j++)rect(x+33*s+j,y,1,s*(70+sin(t*2+j)*17),j%2?'#c1edff77':'#87dafa8a');
    });
  }
  for(let i=0;i<10;i++)cloud(left+random()*width,231+random()*51,100,29+random()*51,shadow,light);
  for(let x=left-90;x<right;x+=110){
    rect(x,250,14,100,ink);
    wire(x+6,302,x+118,302,-43,ink,6);
    wire(x+6,305,x+118,305,-43,'#da925a',1);
    for(let j=1;j<8;j++){
      const u=j/8;
      rect(x+6+j*14,254,2,48-172*u*(1-u),ink);
    }
  }
  rect(left,245,width,9,ink);
  rect(left,243,width,2,'#ffd396');
  train(a,true);
  island(409,260,1.8);
  rect(292,251,236,10,ink);
  rect(292,251,236,2,'#edac6c');
  station(a,349,251,'星    渡');
  for(const x of [291,535]){
    line(ink,3,x,174,x,253);
    oval(x,169,5,8,'#ffda7b');glow(x,169,22,'#ffd798',0.7);
    const end=x===291?left-12:right+12;
    wire(x,183,end,96,53,ink);
    const n=Math.ceil(Math.abs(end-x)/17);
    for(let j=1;j<n;j++){
      const u=j/n, px=x+(end-x)*u,py=184-87*u+212*u*(1-u);
      rect(px,py,2,4,'#ffdf9a');
      glow(px,py,7,'#ffad5b',0.23+0.37*night);
    }
  }
  // Rounded banks at different speeds conceal the bases of the viaduct.
  for(let k=0;k<3;k++){
    const bank=document.createElement('canvas');
    bank.width=width+80;bank.height=130;
    const g=bank.getContext('2d');
    const base=a.mix(shadow,light,0.12*k);
    const edge=a.mix(light,shadow,0.12*k);
    const shade=a.mix(base,edge,0.44);
    const puffs=[];
    for(let x=0;x<bank.width+42;x+=4+random()*10) {
      const y=69+15*sin(x*0.019+k*2)+sin(x*0.075)*4;
      for(let j=0;j<5;j++)puffs.push([x+random()*17,y+random()*14,4+random()*21]);
    }
    for(const [dx,dy,c] of [[0,0,edge],[4,5,shade],[12,12,base]]){
      g.fillStyle=c;
      for(const [x,y,r] of puffs){
        g.beginPath();
        g.ellipse(x+dx,y+dy,r*1.43,r,0,0,2*PI);
        g.fill();
        g.fillRect(x+dx-r,y+dy,2*r,100);
      }
    }
    motion(t=>a.ctx.drawImage(bank,left-40+Math.round(33*sin(t*(0.029+k*0.012)+k)),231+k*26));
  }
  motion(t=>{
    for(let i=0;i<37;i++){
      const x=left+(i*73+t*3)%width,y=284+sin(i*315+t*0.7)*43;
      glow(x,y,5,'#ffce74',0.57);
      rect(x,y,1,1,'#ffdf92');
    }
    const q=(t+0.25)%33;
    if(q<1.6)line('#fff4d9bc',1,365-125*q,10+65*q,395-125*q,65*q-6);
  });
}
