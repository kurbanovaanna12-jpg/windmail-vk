'use strict';
let adActive=false,platformHidden=false,lastAd=-Infinity,completed=0,attempted=false;
function syncPause(){
 paused=adActive||platformHidden||document.hidden;
 document.body.classList.toggle('paused',paused);
 document.body.inert=paused;modal.inert=paused;
 if(paused){pointer=null;audio?.suspend().catch(()=>{});storage.flush()}
 else if(audio)beginSound();
}
function setHidden(value){
 platformHidden=value;syncPause();
 if(!value)badges();
}
document.addEventListener('visibilitychange',()=>{
 if(!document.getElementById('loading'))syncPause();
});
async function available(ad_format){
 try{
  return platform.ready&&await platform.supports('VKWebAppCheckNativeAds')&&
   await platform.supports('VKWebAppShowNativeAds')&&
   (await platform.send('VKWebAppCheckNativeAds',{ad_format})).result===true;
 }catch{return false}
}
async function showAd(ad_format){
 if(paused||adActive)return false;
 adActive=true;syncPause();
 try{
  if(platformHidden||document.hidden)return false;
  lastAd=performance.now();
  const reply=await platform.send('VKWebAppShowNativeAds',{ad_format},120000);
  return reply.result===true;
 }catch{return false}
 finally{adActive=false;syncPause()}
}
async function offerReward(){
 const anchor=modal.firstChild,island=level;
 if(!prize||prefs.bonuses?.includes(island)||attempted||!await available('reward'))return;
 if(!modal.open||modal.firstChild!==anchor||!won||level!==island)return;
 const button=document.createElement('button');
 button.textContent='Смотреть рекламу · +50 Юки';
 button.id='reward';
 button.onclick=async()=>{
  if(adActive||paused||attempted||level!==island||!won||prefs.bonuses?.includes(island))return;
  attempted=true;button.disabled=true;
  const success=await showAd('reward');
  if(success){
   prefs.bonuses??=[];
   if(!prefs.bonuses.includes(island)){
    prefs.bonuses.push(island);prize+=50;save();
   }
   victory();
  }else button.textContent='Просмотр не подтверждён';
 };
 modal.querySelector('button.primary').after(button);
}
async function nextIsland(){
 if(adActive||paused||!won||level>=99)return;
 const id=level,next=id+1;
 menu('Загружаем остров '+(next+1),'<progress aria-label="Загрузка острова"></progress>',[['Главное меню',home]]);
 const anchor=modal.firstChild,active=()=>modal.open&&anchor===modal.firstChild&&level===id&&won;
 const eligible=completed>=3&&!attempted&&performance.now()-lastAd>=180000;
 const canShow=eligible&&await available('interstitial');
 if(!active())return;
 if(canShow)await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
 if(!active())return;
 let timeout;
 try{
  const image=new Image();
  image.src='assets/sea'+Math.ceil(Math.floor(next/10)/3)+'.png';
  const loaded=image.decode().catch(()=>false);
  if(canShow&&!paused){completed=0;await showAd('interstitial')}
  const ok=await Promise.race([loaded,new Promise(resolve=>{timeout=setTimeout(()=>resolve(false),10000)})]);
  if(!active())return;
  if(ok===false)return menu('Нет связи','<p>Не удалось загрузить остров.</p>',[['Повторить',nextIsland,'primary'],['Главное меню',home]]);
  start(next);
 }finally{clearTimeout(timeout)}
}
