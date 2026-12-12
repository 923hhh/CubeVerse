import { paintTree } from '../engine/paintTree.js';

export function forest(a) {
  const {rect,line,oval,poly,glow,grad,random,pick,mix,tint,shade,green,ink,night,winter,season,
    left,right,width,motion}=a;
  const moss=tint(winter?'#cedee7':season==='autumn'?'#c28743':'#79943e',winter?'#768aaa':'#326056');
  const fir=tint('#214c40','#102139'), mist=shade('#e5f1c0','#fab482','#617da3');
  a.atmosphere(200,241,62);
  a.ridge(112,51,mix(fir,mist,0.8),2);
  // Vary the silhouette and fade distant boughs into the mist.
  for(let k=0;k<3;k++){
    const palette=[0,0.14,0.26,0.45,0.66].map(v=>mix(mix(fir,green,v),mist,[0.58,0.32,0.04][k]));
    const trees=Array.from({length:4},(_,i)=>{
      const c=document.createElement('canvas');
      c.width=128;c.height=144;
      paintTree(c.getContext('2d'),true,i+51,palette);
      return c;
    });
    for(let x=left-45;x<right+50;x+=14+random()*12+k*10){
      const y=185+k*31+random()*15;
      const h=47+k*36+random()*95+(k===2?Math.abs(x-294)*0.53:0);
      if(k===2 && x>182 && x<449) continue;
      a.ctx.drawImage(pick(trees),x-h*0.29,y-h,h*0.58,h);
    }
    rect(left,92+k*40,width,150,grad(92+k*40,150,mist+'00',mist+(k===2?'48':'b8')));
  }
  if(!a.cloudy){
    glow(239,71,144,night>0.5?'#93cbff':'#fff6aa',0.85);
    for(const x of [228,256,263,296,367]){
      poly('#ffefae18',x,0,x+random()*18,0,x-102,251,x-140,251);
    }
  }
  for(let j=0;j<2;j++){
    a.ridge(207+j*15,11,mix(fir,mist,0.38-j*0.22),j*3);
    a.grass(left,212+j*14,width,14,mix(fir,green,0.26),950);
  }
  rect(left,228,width,132,grad(228,110,moss,fir,ink));
  a.grass(left,231,width,34,moss,2100);
  const timber=tint('#814a32','#402438'), shadow=tint('#422635','#211933');
  // Log walls and deep gable.
  rect(251,162,179,76,shadow);
  for(let j=0;j<12;j++){
    rect(254,164+j*6,171,5,mix(timber,shadow,random()*0.37));
    rect(256,164+j*6,164,1,'#fec87644');
  }
  poly(timber,249,170,310,103,369,170,369,239,249,239);
  for(let i=0;i<20;i++){
    const y=120+i*6,span=Math.min(59,(y-106)*0.88);
    rect(310-span,y,span*2,1,shadow);
    rect(310-span,y+1,span*2,1,'#fec8764a');
  }
  rect(393,69,20,78,shadow);
  for(let i=0;i<11;i++)rect(394,72+6*i,16,5,timber);
  rect(389,66,27,7,shadow);
  a.smoke(403,67,'#f3eee1');
  poly(shadow,309,95,401,95,448,175,365,175);
  for(let i=0;i<14;i++){
    const x=312+i*4,y=97+i*5.2;
    rect(x,y,86-i*0.7,4.6,winter?tint('#d6e1ea','#819abb'):pick(['#65403f','#58323a','#734843']));
    for(let j=0;j<8;j++)rect(x+random()*72,y,random()*7,1,'#ffac803d');
  }
  for(const d of [-1,1]){
    line(shadow,14,310,98,310+d*76,181);
    line(winter?mist:'#c37b47',4,310,94,310+d*76,177);
    rect(307+d*55,178,6,60,shadow);
  }
  function window(x,y,w,h){
    rect(x-4,y-4,w+8,h+9,shadow);
    rect(x,y,w,h,grad(y,h,'#ffffb4','#ffba50','#e46b33'));
    rect(x+w*0.5-1,y,2,h,shadow);rect(x,y+h*0.42,w,2,shadow);
    rect(x-6,y+h+2,w+12,3,'#aa693c');
    glow(x+w/2,y+h/2,w*1.76,'#ff982e',0.48);
  }
  window(299,141,22,21);window(267,189,26,29);window(386,187,25,26);
  rect(312,181,34,57,shadow);rect(316,184,26,53,timber);
  window(322,190,14,15);
  oval(337,217,1.7,1.7,'#f9bc51');
  for(let i=0;i<3;i++){
    rect(297-i*5,237+i*4,62+i*10,4,shadow);
    rect(297-i*5,237+i*4,62+i*10,1,'#c88358');
  }
  for(const x of [232,442]){
    for(let k=0;k<290;k++){
      const u=random()*68-34, v=242-random()*(32-Math.abs(u)*0.75);
      rect(x+u,v,random()*5,2+random()*4,mix(fir,moss,(242-v)*0.025+random()*0.25));
    }
  }
  motion(t=>glow(281,206,61,'#ff8526',0.18+0.05*Math.sin(t*3)));
  for(let i=0;i<34;i++){
    const x=330-i*3+Math.sin(i*0.2)*20;
    oval(x,250+i,10+random()*15,1.7,pick([timber,'#c59766',shadow]));
  }
  // Brook narrowing behind a mossy bank.
  rect(left,273,width,90,grad(273,88,fir,tint('#8bb3aa','#3a6580'),ink));
  const ripples=Array.from({length:310},()=>[left+random()*width,random()*82,random()*21]);
  motion(t=>{
    for(const [x,y,w] of ripples){
      const u=x+Math.sin(t*1.7+w)*5;
      rect(u,275+y,w,1,Math.abs(x-311)<w*3?'#ffc176a0':'#b9edf340');
    }
  });
  for(const d of [-1,1]){
    const bank=d<0?left:right;
    for(let y=265;y<360;y++){
      const x=314+Math.sin(y*0.087)*34+d*(84+(y-265)*1.37);
      rect(Math.min(x,bank),y,Math.abs(bank-x)+1,1,mix(fir,ink,(y-265)/97));
      if(y%2===0) {
        oval(x,y,6+random()*9,4,ink);
        oval(x,y-2,5+random()*8,2,mix(moss,fir,0.57));
      }
      a.grass(Math.min(x,bank),y,Math.abs(bank-x),5,mix(moss,fir,0.42),26);
    }
    const x=320+239*d;
    poly('#151f2a',x-19,-2,x+23,-2,x+15,250,x+60,323,x-56,323,x-12,240);
    for(let i=0;i<44;i++){
      const u=x+random()*35-18,y=random()*284;
      line(pick(['#63493966','#100f2377','#b77c473c']),random()*4,u,y,u+random()*4,y+random()*62);
    }
    for(let i=0;i<14;i++){
      const y=random()*(d===1?116:137),w=random()*(d===1?103:132);
      line('#17242b',8,x,y+40,x-d*w*0.64,y,x-d*w,y-51);
      for(let j=0;j<230;j++){
        const dx=random()*87-43;
        const u=x-d*w+dx,v=y-52+random()*47-Math.abs(dx)*0.31;
        const f=0.1+random()*0.36+(v<y-48?0.22:0);
        rect(u,v,2+random()*5,1+random()*4,mix('#12212c',green,f));
      }
    }
    a.grass(x-88,302,183,68,mix(fir,moss,0.45),2200);
    for(let i=0;i<58;i++){
      const u=x+random()*188-94,v=307+random()*58;
      line(fir,2,u,v,u+3,v-13);
      oval(u+3,v-13,2,1.5,winter?mist:pick(['#efa670','#f3d788','#d36951']));
    }
  }
  if(!winter&&!a.rain)motion(t=>{
    for(let i=0;i<36;i++){
      const x=left+(i*137)%width+Math.sin(t*0.56+i)*13;
      const y=249+46*Math.sin(i*3.67)+Math.sin(t*0.72+i)*9;
      const f=0.5+0.5*Math.sin(t*1.4+i*13);
      glow(x,y,10,'#f6f675',0.76*f);
      if(f>0.5)rect(x,y,1.6,1.6,'#fffda1');
    }
  });
}
