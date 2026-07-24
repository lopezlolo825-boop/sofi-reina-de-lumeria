let deferredPrompt=null;
export function setupPWA(onReady){
  if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(console.warn));
  window.addEventListener("beforeinstallprompt",event=>{event.preventDefault();deferredPrompt=event;onReady?.(true)});
  window.addEventListener("appinstalled",()=>{deferredPrompt=null;onReady?.(false)});
}
export async function promptInstall(){
  if(!deferredPrompt)return false;
  deferredPrompt.prompt();const result=await deferredPrompt.userChoice;deferredPrompt=null;
  return result.outcome==="accepted";
}
