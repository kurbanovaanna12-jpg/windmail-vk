'use strict';
const platform=(()=>{
 const bridge=window.vkBridge;
 const params=new URLSearchParams(location.search);
 const app=params.get('vk_app_id');
 const vk=app==='54976467'||app==='54975984';
 const user=vk&&params.get('vk_user_id');
 const profile=/^[1-9]\d*$/.test(user)?(app==='54976467'?'54976467_'+user:user):'guest';
 let ready=false,initializing;
 async function timeout(p,ms){
  let timer;
  try{return await Promise.race([p,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('timeout')),ms)})])}
  finally{clearTimeout(timer)}
 }
 function send(method,options,ms=3500){
  return timeout(bridge.send(method,options),ms);
 }
 async function supports(method){
  try{return ready&&await timeout(bridge.supportsAsync(method),2000)}catch{return false}
 }
 async function init(){
  if(!vk||!bridge||ready)return;
  if(!initializing)initializing=(async()=>{
   try{
    await send('VKWebAppInit');
    ready=true;
    bridge.subscribe(({detail})=>{
     if(detail?.type==='VKWebAppViewHide')setHidden(true);
     if(detail?.type==='VKWebAppViewRestore')setHidden(false);
    });
   }catch{}finally{initializing=null}
  })();
  return initializing;
 }
 return {init,send,supports,profile,get ready(){return ready}};
})();
