const { sin, cos, PI, floor, round } = Math;
const clamp = x => Math.min(1, Math.max(0, x));
export function mix(a, b, t) {
  const x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16);
  return '#' + [16,8,0].map(k => round(((x >> k) & 255) * (1-clamp(t)) +
    ((y >> k) & 255) * clamp(t)).toString(16).padStart(2,'0')).join('');
}

// Static paint layers are cached between moving objects. All coordinates refer to a 640×360 view.
export function compose(screen, env, id, scene) {
  const width = screen.canvas.width, offset = round((width - 640) / 2);
  const left = -offset, right = width - offset;
  const { season, weather, hour } = env;
  const rain = weather === 'rain' || weather === 'storm';
  const cloudy = weather !== 'clear';
  const night = clamp(Math.max(6.8-hour, hour-17.5) / 2.3);
  const dusk = clamp(1 - Math.min(Math.abs(hour-6), Math.abs(hour-17.65)) / 2.5);
  const winter = season === 'winter';
  const layers = [], staticLayers = [];
  let seed = 19317;
  const random = () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296;
  const pick = colors => colors[floor(random() * colors.length)];
  function layer() {
    const c = document.createElement('canvas');
    c.width = width;
    c.height = 360;
    const brush = c.getContext('2d');
    brush.translate(offset, 0);
    brush.imageSmoothingEnabled = false;
    staticLayers.push(c);
    layers.push(() => screen.drawImage(c, -offset, 0));
    return brush;
  }
  let ctx = layer();
  function motion(fn) {
    layers.push(fn);
    ctx = layer();
  }
  function rect(x,y,w,h,c) {
    ctx.fillStyle = c;
    ctx.fillRect(round(x),round(y),round(w),round(h));
  }
  function oval(x,y,w,h,c) {
    ctx.beginPath();
    ctx.ellipse(x,y,w,h,0,0,2*PI);
    ctx.fillStyle = c;
    ctx.fill();
  }
  function poly(c,...v) {
    ctx.beginPath();
    for (let i=0; i<v.length; i+=2) ctx.lineTo(v[i],v[i+1]);
    ctx.closePath();
    ctx.fillStyle = c;
    ctx.fill();
  }
  function line(c,size,...v) {
    ctx.beginPath();
    for (let i=0; i<v.length; i+=2) ctx.lineTo(v[i],v[i+1]);
    ctx.lineWidth = size;
    ctx.strokeStyle = c;
    ctx.stroke();
  }
  function wire(x,y,X,Y,sag,c,size=1) {
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.quadraticCurveTo((x+X)/2,(y+Y)/2+sag*2,X,Y);
    ctx.lineWidth = size;
    ctx.strokeStyle = c;
    ctx.stroke();
  }
  function glow(x,y,r,c,opacity=0.4) {
    const g = ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,c);
    g.addColorStop(1,c+'00');
    ctx.save();
    ctx.globalAlpha *= opacity;
    ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = g;
    ctx.fillRect(x-r,y-r,r*2,r*2);
    ctx.restore();
  }
  function grad(y,h,...colors) {
    const g = ctx.createLinearGradient(0,y,0,y+h);
    colors.forEach((c,i) => g.addColorStop(i/(colors.length-1),c));
    return g;
  }
  function text(x,y,str,size,c,font='sans-serif') {
    ctx.fillStyle=c;
    ctx.font='bold '+size+'px '+font;
    ctx.textAlign='center';
    ctx.fillText(str,x,y);
  }
  const shade = (day, evening, dark) => mix(mix(day,evening,dusk),dark,night);
  const tint = (day, dark) => mix(day,dark,Math.max(night,0.3*dusk,rain?0.42:0));
  const sky = [
    shade('#287cce','#514485','#09122f'),shade('#70c6f0','#ed7883','#243b72'),
    shade('#fff3d7','#ffce82','#86678c'),
  ].map((c,i) => cloudy ? mix(c,['#263951','#73849f','#b3c4cc'][i], (rain?0.82:0.49)*(1-night*0.8)) : c);
  const lamp = tint('#ffe7ab','#ffbb67');
  const green = tint(({spring:'#75ae61',summer:'#468c58',autumn:'#bc6736',winter:'#becfe1'})[season],winter?'#728db2':'#234053');
  const ink = tint('#283751','#131b35');
  const sunX = hour < 11 ? 427 : 166;
  function cloud(x,y,w,h,dark,bright) {
    // Overlap broken ridgelines. Warm crests catch the light above the shadow bands.
    const colors=[0.04,0.23,0.46,0.74,0.96].map(v=>mix(dark,bright,v));
    for(let j=0;j<4;j++) {
      const p=random()*185, spread=w*(0.79+0.08*j);
      const dx=(random()-0.5)*w*0.37;
      for(let i=-Math.floor(spread);i<=spread;i++){
        const u=i/spread;
        const f=(1-u*u)*(0.7+0.18*sin(8*u+p)+0.09*sin(15*u+p)+0.046*sin(29*u)+0.028*sin(54*u+p));
        const depth=h*Math.max(f,0)**0.68*(1-j*0.19);
        const b=y+j*0.04*h+sin(i*0.047+p)*1.6;
        const top=Math.round(b-depth+sin(i*0.39+p)*1.7+random()*1.6);
        const c=x+i+dx;
        const edge=Math.max(1,depth*(0.29+0.17*cos(u*16+p)));
        rect(c,top,1,b-top+1,colors[Math.max(0,2-j)]);
        rect(c,top,1,edge+depth*0.14,colors[Math.max(1,3-j)]);
        rect(c,top,1,edge,colors[Math.max(2,4-j)]);
      }
    }
    for(let j=0;j<66;j++) {
      const u=random()*2-1;
      rect(x+w*u,y+random()*h*0.32-h*0.17,2+random()*w*0.25,1+random()*1.4,pick(colors)+'99');
    }
  }
  function atmosphere(horizon, orbX=sunX, orbY=0.42*horizon) {
    rect(left,0,width,horizon+1,grad(0,horizon,...sky));
    const skySeed=seed;
    if (!cloudy && night>0.1) {
      for(let i=0;i<260;i++) {
        const a=left+random()*width,b=random()*horizon;
        rect(a,b,1,1,pick(['#f8fafacf','#c2deff65','#ffe6b479']));
        if (i%25===0) glow(a,b,4,'#fff8cf');
      }
    }
    if(!cloudy) {
      const y=orbY+(night>0.5?0:0.19*horizon*dusk);
      glow(orbX,y,113,night>0.5?'#bddfff':'#ffe8a1',0.55);
      oval(orbX,y,night>0.5?15:22,night>0.5?15:22,night>0.5?'#f4f5e5':'#fff7cf');
      glow(orbX,y,42,'#fff6ca',0.59);
    }
    seed=skySeed;
    const edge=shade('#fffcf1','#ffcf9d','#485484');
    const base=shade('#acd5f0','#b76d8c','#232f56');
    for(let i=0;i<8;i++) {
      cloud(left+random()*width,horizon*(0.38+random()*0.55),20+random()*80,6+random()*15,
        mix(sky[1],base,0.68),mix(sky[1],edge,0.62));
    }
    for (const [x,y,w,h] of [[34,0.79,103,48],[484,0.73,130,73],[612,0.84,147,41]]) {
      cloud(x,y*horizon,w,h,base,cloudy?mix(base,edge,0.42):edge);
    }
  }
  function ridge(y,h,c,phase=0) {
    for(let x=left;x<right;x++) {
      const v=sin(x*0.019+phase)*0.38+cos(x*0.039+phase)*0.12+sin(x*0.086)*0.07+sin(x*0.009+phase*3)*0.41;
      const top=y+h*v-random()*2;
      rect(x,top,1,360-top,c);
    }
  }
  function grass(x,y,w,h,c,count=650) {
    const palette = [mix(c,ink,0.6),c,mix(c,'#fbdb8e',0.32),mix(c,ink,0.32)];
    for(let i=0;i<count;i++) {
      const a=x+random()*w,b=y+random()*h, s=1+random()*6;
      poly(pick(palette),a,b,a+1.6,b,a+random()*6-3,b-s);
    }
  }
  function birds(y) {
    motion(t=>{
      for(let i=0;i<4;i++) {
        const x=left-25+((t*9+width*0.39)%(width*1.7))-i*12;
        const b=y+sin(t*0.7+i)*4+i*3, flap=sin(t*3+i)*2;
        line(ink,1,x-4,b+flap,x,b+1,x+4,b+flap);
      }
    });
  }
  function smoke(x,y,c) {
    motion(t=>{
      for(let i=0;i<22;i++){
        const f=(i/22+t*0.095)%1;
        ctx.globalAlpha=Math.sin(f*PI)*0.26;
        oval(x+24*f*f+sin(f*13-t)*4*f,y-f*48,1+f*6,1+f*5,c);
      }
      ctx.globalAlpha=1;
    });
  }
  function weatherLayer() {
    if(!rain && !winter && weather!=='snow' && season!=='summer') {
      const petals=season==='spring';
      motion(t=>{
        for(let i=0;i<24;i++) {
          const y=(i*73+t*(petals?12:17))%370-5;
          const x=left+(i*137+sin(i+t)*7+t*13)%width;
          oval(x,y,1.3+sin(t*2+i),1,petals?'#ffcfdfc2':'#ee9044bb');
        }
      });
    }
    motion((t,e)=>{
      const snow = e.snowIntensity>0, intensity=snow?e.snowIntensity:e.rainIntensity;
      const n = (snow?125:230)*intensity*width/640;
      for(let i=0;i<n;i++) {
        const speed=0.57+(i%11)/17;
        const y=(i*197.6+t*(snow?23:270)*speed)%384-12;
        const x=left+((i*91.213+(snow?sin(t+i)*5+y*0.21:-y*0.16)+width)%width);
        if(snow) rect(x,y, i%3?1:2, i%3?1:2,'#fffdfacc');
        else line('#c2e2ff55',0.68,x,y,x-1.6*speed,y+10*speed);
      }
    });
  }
  function snapshot() {
    const c=document.createElement('canvas');
    c.width=width;c.height=360;
    const dest=c.getContext('2d');
    for(const canvas of staticLayers)dest.drawImage(canvas,0,0);
    return c;
  }
  scene({snapshot,get ctx(){return ctx;},motion,rect,line,wire,oval,poly,glow,grad,text,random,pick,shade,tint,mix,
    width,left,right,ink,green,lamp,sky,night,dusk,winter,rain,season,cloudy,cloud,atmosphere,ridge,grass,birds,smoke,weatherLayer});
  if(id!=='room') weatherLayer();
  const edge=ctx.createRadialGradient(320,156,95,320,160,415);
  edge.addColorStop(0,'#1a153000');
  edge.addColorStop(1,'#10142e50');
  rect(left,0,width,360,edge);
  for(let i=0;i<width*22;i++) rect(left+random()*width,random()*360,1,1,random()>0.5?'#ffffff0d':'#130a270c');

  return (time,realEnv) => {
    ctx = screen;
    ctx.save();
    ctx.translate(offset,0);
    const audio = {};
    for(const draw of layers) draw(time,realEnv,audio);
    if (realEnv.lightningTriggered) rect(left,0,width,360,'#d4e6ff48');
    ctx.restore();
    return audio;
  };
}
