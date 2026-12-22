'use strict';
const platform=(()=>{
 const bridge=window.vkBridge,params=new URLSearchParams(location.search);
 const vk=[...params.keys()].some(k=>k.startsWith('vk_')||k==='sign');
 let ready=false,verified=false,anchor=0,base=0;
 function now(){return verified?base+performance.now()-anchor:Date.now()}
 async function send(method,options,ms=3500){
  let timer;
  try{return await Promise.race([bridge.send(method,options),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('timeout')),ms)})])}
  finally{clearTimeout(timer)}
 }
 async function supports(method){
  let timer;
  try{return ready&&await Promise.race([bridge.supportsAsync(method),new Promise(resolve=>{timer=setTimeout(()=>resolve(false),1800)})])}
  catch{return false}finally{clearTimeout(timer)}
 }
 async function init(){
  if(!vk||ready)return;
  if(!bridge||params.get('vk_app_id')!=='54976467'||!params.has('sign'))throw Error('signature');
  const initResult=await send('VKWebAppInit');
  if(initResult?.result!==true)throw Error('service');
  const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),6000);
  try{
   const response=await fetch('https://functions.yandexcloud.net/d4e4rvv5jpilf1g8k1ir',{method:'POST',body:location.search.slice(1),credentials:'omit',cache:'no-store',redirect:'error',signal:abort.signal});
   if(!response.ok)throw Error(response.status===403?'signature':'service');
   const data=await response.json();
   if(data.ok!==true||!Number.isSafeInteger(data.now))throw Error('service');
   base=data.now;anchor=performance.now();verified=true;
  }finally{clearTimeout(timer)}
  bridge.subscribe(({detail})=>{
   if(detail?.type==='VKWebAppViewHide')setHidden(true);
   if(detail?.type==='VKWebAppViewRestore')setHidden(false);
  });
  ready=true;
 }
 return {init,send,supports,now,get profile(){return verified?'54976467_'+params.get('vk_user_id'):'guest'},get ready(){return ready}};
})();

