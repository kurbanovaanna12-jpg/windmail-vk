'use strict';
const storage=(()=>{
 const key='windmail_v1';
 let localKey,cloud,erasing=false;
 let problem="",current,dirty=false,writing=false,clock,localOK=true,synced=false;
 const integer=(n,max)=>Number.isSafeInteger(n)&&n>=0&&n<=max;
 function pack(s){
  const moves=s.moves.map(d=>directions.indexOf(d)).join('');
  return JSON.stringify({...s,v:1,moves});
 }
 function unpack(raw){
  if(!raw)return null;
  const {v,level,records,sound,prefs:p,moves,time}=JSON.parse(raw);
  if(v!==1||!integer(level,99)||typeof sound!=='boolean'||!Array.isArray(records)||records.length>100||
     !records.every((x,i)=>x===null||integer(x,1e7)&&x>=par[i])||
     typeof moves!=='string'||!/^[0-3]*$/.test(moves)||moves.length>1e6||
     !integer(p.days,100000)||!(p.days?/^\d{4}-\d\d-\d\d$/.test(p.last):p.last==='')||
     !integer(p.music,100)||!integer(p.fx,100)||!Array.isArray(p.owned)||!p.owned.includes(0)||
     !p.owned.includes(p.skin)||!p.owned.every(x=>integer(x,10)&&(x!==10||p.days>=7))||
     !Array.isArray(p.bonuses??[])||!(p.bonuses??[]).every(x=>integer(x,99)&&records[x]))throw Error('save');
  if(p.days&&new Date(p.last).toISOString().slice(0,10)!==p.last)throw Error('save');
  const prefs={owned:[...new Set(p.owned)],bonuses:[...new Set(p.bonuses)],skin:p.skin,days:p.days,
   last:p.last,music:p.music,fx:p.fx,trained:!!p.trained,still:!!p.still};
  const data={level,records,sound,prefs,moves:Array.from(moves,d=>directions[d]),time:integer(time,Number.MAX_SAFE_INTEGER)?time:0};
  if(balance(data.records,prefs)<0)throw Error('funds');
  return data;
 }
 function merge(a,b){
  if(!a||!b)return a||b;
  const [newer,older]=a.time>=b.time?[a,b]:[b,a];
  const p=newer.prefs,q=older.prefs;
  const records=Array.from({length:Math.max(a.records.length,b.records.length)},(_,i)=>{
   const x=a.records[i],y=b.records[i];
   return x&&y?Math.min(x,y):x||y||null;
  });
  const prefs={...p,days:Math.max(p.days,q.days),last:p.last>q.last?p.last:q.last,
   trained:p.trained||q.trained,bonuses:[...new Set([...(p.bonuses||[]),...(q.bonuses||[])])],
   owned:[...new Set([...p.owned,...q.owned])]};
  // Two offline purchases can spend the same coins. Preserve both snapshots on conflict.
  if(balance(records,prefs)<0)throw Error('conflict');
  return {...newer,records,prefs};
 }
 function cacheRemote(remote){
  current=remote;
  cache();
  dirty=false;
  problem='Прогресс найден в VK. Открой игру заново для восстановления.';
 }
 function cache(){
  try{localStorage.setItem(localKey,pack(current));localOK=true}catch{localOK=false}
 }
 async function read(){
  await platform.init();
  if(!platform.ready)throw Error('offline');
  const result=await platform.send('VKWebAppStorageGet',{keys:[key]});
  const item=result.keys.find(x=>x.key===key);
  if(typeof item?.value!=='string')throw Error('read');
  return unpack(item.value);
 }
 async function load(){
  localKey=key+'_'+platform.profile;cloud=platform.ready;
  try{current=unpack(localStorage.getItem(localKey))}catch{localOK=false}
  if(cloud){
   try{
    const remote=await read();
    current=merge(current,remote);
    dirty=!!current&&(!remote||pack(current)!==pack(remote));
    synced=!dirty;
    if(current)cache();
   }catch{dirty=true}
   if(dirty)clock=setTimeout(flush,15000);
  }
  return current;
 }
 function save(data,urgent){
  if(erasing)return;
  current={...data,time:Math.max(Math.floor(platform.now()),(current?.time||0)+1)};
  cache();
  if(!cloud)return;
  dirty=true;
  if(urgent)flush();
  else if(!clock)clock=setTimeout(flush,3000);
 }
 async function flush(){
  if(erasing||!cloud||!dirty||writing)return;
  clearTimeout(clock);clock=null;writing=true;
  let delay=500;
  try{
   const remote=await read();
   if(!current&&remote){
    cacheRemote(remote);
    if(localOK&&!modal.open&&document.body.classList.contains('home'))location.reload();
    return;
   }
   if(!current){dirty=false;synced=true;return}
   const combined=merge(current,remote);
   // Never replace a live round with another device's moves during play.
   if(combined.time>current.time)throw Error('reload');
   current=combined;
   records=current.records;prefs=current.prefs;badges();cache();
   const value=pack(current);
   if(value.length>4000)throw Error('size');
   const snapshot=current;
   const reply=await platform.send('VKWebAppStorageSet',{key,value});
   if(reply.result!==true)throw Error('write');
   if(current===snapshot)dirty=false;
   synced=true;problem='';
  }catch(error){
   synced=false;delay=30000;
   problem=({
    size:'Длинный маршрут хранится на устройстве. После смены острова синхронизация возобновится.',
    conflict:'Покупки на двух устройствах превысили баланс. Обе копии сохранены отдельно.',
    reload:'В VK есть более свежий прогресс. Открой игру заново для синхронизации.',
    save:'Сохранение VK повреждено. Прогресс хранится на устройстве.'
   })[error.message]||'';
  }
  finally{writing=false;if(!erasing&&dirty&&!clock)clock=setTimeout(flush,delay)}
 }
 function status(){
  if(problem)return problem;
  if(cloud&&synced&&!dirty)return 'Прогресс сохранён в VK';
  if(!localOK)return 'Сохранение недоступно. Не закрывай игру.';
  return cloud?'Прогресс на устройстве. Ожидается синхронизация с VK.':'Прогресс сохраняется на этом устройстве';
 }
 window.addEventListener('online',flush);
 window.addEventListener('pagehide',flush);
 async function erase(){
  if(erasing)throw Error('busy');
  erasing=true;clearTimeout(clock);clock=null;
  try{
   while(writing)await new Promise(resolve=>setTimeout(resolve,50));
   localStorage.removeItem(localKey);
   if(cloud){
    const reply=await platform.send('VKWebAppStorageSet',{key,value:''});
    if(reply.result!==true)throw Error('erase');
   }
   dirty=false;current=null;
  }catch(e){
   erasing=false;
   if(current)cache();
   if(dirty)clock=setTimeout(flush,15000);
   throw e;
  }
 }
 return {load,save,flush,status,erase};
})();
