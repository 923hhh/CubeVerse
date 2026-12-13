const g=document.querySelector('canvas').getContext('2d',{alpha:false});
g.imageSmoothingEnabled=false;
const scenes={
  dome:{title:'穹顶来信',painter:dome,level:278,tour:[
    ['winter',16.65,'clear'],['spring',9,'clear'],['summer',21,'clear'],['autumn',15,'rain']]},
  market:{title:'水街慢日',painter:market,level:281,tour:[
    ['autumn',13,'clear'],['winter',20,'snow'],['spring',7,'clear'],['summer',19.7,'rain']]},
  road:{title:'落日公路',painter:road,level:225,tour:[
    ['summer',18.93,'clear'],['autumn',22,'clear'],['winter',14,'snow'],['spring',8.3,'clear']]}
};
const pictures={dome:'dome.webp',meadow:'meadow.webp',market:'market.webp',road:'road.webp'};
const pinned=document.documentElement.dataset.scene;
const names=Object.keys(scenes), frames=new Map(), art={};
function schedule(season){
  const {sunrise,sunset}=daylight(season);
  return [sunrise+0.32,9,13,sunset-0.32,sunset+0.81,22];
}
const home=pinned||location.hash.slice(1);
let active=names.includes(home)?home:'dome';
let nowSec=0,lastTick,current,previous,changeAt;
let seasonIndex=-1,timeIndex=-1,weatherIndex=0;
const seasonAt=d=>seasons[floor((d.getMonth()+10)/3)%4];
function settings(){
  const date=new Date();
  const season=seasons[seasonIndex]||seasonAt(date);
  const hour=timeIndex<0 ? date.getHours()+date.getMinutes()/60 : schedule(season)[timeIndex];
  return [season,hour,weathers[weatherIndex]];
}
function layer(id,spec){
  const key=id+'-'+spec.join('-');
  if(frames.has(key))return frames.get(key);
  const scene=scenes[id], env=climate(...spec);
  const src=id==='dome' && spec[0]!=='winter'?'meadow':id;
  const pic=illuminate(art[src],scene.painter,env);
  const result={pic,env,scene,spec};
  if(frames.size>=5)frames.delete(frames.keys().next().value);
  frames.set(key,result);
  return result;
}
const blendFrame=surface(1280,720);
function paint(target,f,s,fall=1) {
  target.drawImage(f.pic,0,0);
  target.save();
  target.scale(2,2);
  target.imageSmoothingEnabled=false;
  f.scene.painter.motion(target,s,f.env);
  atmosphere(target,s,f.env,f.scene.level,fall);
  target.restore();
}
function drawPair(a,b,amount,s){
  // Let the sky close first when a shower starts, and clear it only after the last drops.
  const starting=a.env.clear && (b?.env.rain||b?.env.snow);
  const ending=b?.env.clear && (a.env.rain||a.env.snow);
  paint(g,a,s,ending?clip(1-amount*4):1);
  if(amount>0 && b){
    paint(blendFrame,b,s,starting?clip(amount*4-3):1);
    g.globalAlpha=starting?clip(amount/0.75):ending?clip((amount-0.25)/0.75):amount;
    g.drawImage(blendFrame.canvas,0,0);
    g.globalAlpha=1;
  }
}
function drawTour(id,s){
  const tour=scenes[id].tour, i=floor(s/6)%4;
  const f=ease((s%6-4.25)/1.75);
  const a=layer(id,tour[i]), b=f?layer(id,tour[(i+1)%4]):null;
  drawPair(a,b,f,s);
}
function display(){
  const s=nowSec%24;
  const next=layer(active,settings());
  if(current!==next){
    previous=current;
    changeAt=performance.now();
    current=next;
  }
  const amt=ease((performance.now()-changeAt)/850);
  if(previous && amt<1)drawPair(previous,current,amt,s);
  else{paint(g,current,s);previous=null;}
}
function tick(ms){
  if(!document.hidden && (lastTick===undefined || ms-lastTick>=32)){
    if(lastTick!==undefined)nowSec+=min((ms-lastTick)/1000,0.15);
    lastTick=ms;
    display();
  }
  requestAnimationFrame(tick);
}
function selectScene(id){
  active=id;
  document.title=scenes[active].title;
  frames.clear();
  current=previous=null;
  nowSec=0;
  display();
}
window.addEventListener('keydown',ev=>{
  if(ev.ctrlKey||ev.metaKey||ev.altKey||ev.repeat||!current)return;
  const key=ev.key.toLowerCase();
  if(key==='w')weatherIndex=(weatherIndex+1)%weathers.length;
  else if(key==='t')timeIndex=timeIndex===5?-1:timeIndex+1;
  else if(key==='s')seasonIndex=seasonIndex===seasons.length-1?-1:seasonIndex+1;
  else if(!pinned && ['1','2','3'].includes(key))return selectScene(names[Number(key)-1]);
  else if(!pinned && (key==='arrowright'||key==='arrowleft')){
    return selectScene(names[(names.indexOf(active)+(key==='arrowright'?1:2))%3]);
  }else return;
  display();
});
const ready=Promise.all(Object.entries(pictures).map(async([k,url])=>{
  if(!url)return;
  const img=new Image();img.src=url;await img.decode();art[k]=img;
})).then(()=>{
  selectScene(active);
  requestAnimationFrame(tick);
});
