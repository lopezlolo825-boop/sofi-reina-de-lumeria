import {chapters,relicCountByStage,GUARDIAN_PIN} from "./data.js";
import {loadState,saveState,resetState,exportState,importState} from "./state.js";
import {setSound,magicSound} from "./audio.js";
import {createStars,confetti,toast,vibrate} from "./effects.js";
import {coverTemplate,prologueTemplate,chapterTemplate,rewardTemplate,finalTemplate} from "./ui.js";
import {runChallenge} from "./challenges.js";
import {setupPWA,promptInstall} from "./pwa.js";

const app=document.getElementById("app"),modal=document.getElementById("modal");
const guardianModal=document.getElementById("guardian-modal"),guardianCard=document.getElementById("guardian-card");
let state=loadState(),installable=false,guardianTaps=0,guardianTimer=null;
setSound(state.settings.sound);createStars(document.getElementById("stars"));
setupPWA(value=>{installable=value;if(document.querySelector("#cover-action"))renderCover()});

function renderCover(){
  app.innerHTML=coverTemplate(state,installable);
  document.getElementById("cover-action").onclick=()=>{
    if(!state.started)openPortal();else if(state.stage>=chapters.length)renderFinal();else renderChapter();
  };
  document.getElementById("install-action")?.addEventListener("click",async()=>{
    const ok=await promptInstall();toast(ok?"Aplicación instalada.":"Puedes instalarla desde el menú del navegador.");
  });
  document.getElementById("guardian-trigger").onclick=()=>{
    guardianTaps++;clearTimeout(guardianTimer);guardianTimer=setTimeout(()=>guardianTaps=0,1800);
    if(guardianTaps>=7){guardianTaps=0;unlockGuardian()}
  };
}
function openPortal(){
  openModal(`<div class="modal-icon">🦁</div><h2>El portal de Lumeria está abierto</h2>
    <p class="copy">A partir de este momento, el teléfono conservará el progreso de la reina.</p>
    <button class="btn" id="enter-portal">ÁMONO</button>`);
  document.getElementById("enter-portal").onclick=()=>{closeModal();renderPrologue();magicSound()};
}
function renderPrologue(){
  app.innerHTML=prologueTemplate();
  document.getElementById("accept-quest").onclick=()=>{
    state.started=true;saveState(state);renderChapter();magicSound();vibrate([60,35,90]);
  };
}
function renderChapter(revealed=false){
  if(state.stage>=chapters.length){renderFinal();return}
  app.innerHTML=chapterTemplate(state,revealed);
  document.getElementById("reveal-destination")?.addEventListener("click",()=>{
    document.getElementById("reveal-destination").classList.add("hidden");
    document.getElementById("destination").classList.remove("hidden");
    document.getElementById("destination-actions").classList.remove("hidden");vibrate(35);
  });
  document.getElementById("start-challenge")?.addEventListener("click",async()=>{
    const chapter=chapters[state.stage],payload=await runChallenge(chapter.id,state);
    Object.assign(state,payload||{});openReward();
  });
  document.getElementById("back-cover").onclick=renderCover;
}
function openReward(){
  const chapter=chapters[state.stage],nextCount=relicCountByStage[state.stage+1];
  openModal(rewardTemplate(chapter,nextCount),false);
  document.getElementById("claim-reward").onclick=()=>{
    if(!state.completed.includes(chapter.id))state.completed.push(chapter.id);
    if(!state.runes.includes(chapter.rune))state.runes.push(chapter.rune);
    state.stage++;saveState(state);closeModal();confetti(nextCount===10?140:80);
    state.stage>=chapters.length?renderFinal():renderChapter();
  };
}
function renderFinal(){
  app.innerHTML=finalTemplate(state);
  document.getElementById("celebrate").onclick=()=>{confetti(150);vibrate([80,40,100,40,160])};
  document.getElementById("back-cover").onclick=renderCover;confetti(110);
}
function openModal(html,closable=true){
  document.getElementById("modal-card").innerHTML=html;modal.classList.add("open");modal.setAttribute("aria-hidden","false");
  const backdrop=modal.querySelector("[data-close-modal]");backdrop.style.pointerEvents=closable?"auto":"none";backdrop.onclick=closable?closeModal:null;
}
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true")}
function unlockGuardian(){
  const pin=prompt("Código secreto del Guardián:");
  if(pin!==GUARDIAN_PIN){toast("El sello no reconoce ese código.");return}
  renderGuardian();
}
function renderGuardian(){
  guardianCard.innerHTML=`<div class="modal-icon">🗝️</div><h2>Modo del Guardián</h2>
    <p class="copy">Este panel permite rescatar la partida sin que Sofi tenga que repetir una prueba.</p>
    <div class="guardian-grid">
      <label class="copy">Capítulo actual: <strong>${state.stage} de ${chapters.length}</strong></label>
      <input id="guardian-stage" class="input code-input" inputmode="numeric" min="0" max="8" value="${state.stage}">
      <button class="btn" id="guardian-jump">CAMBIAR CAPÍTULO</button>
      <button class="btn-secondary" id="guardian-sound">${state.settings.sound?"DESACTIVAR":"ACTIVAR"} SONIDO</button>
      <button class="btn-secondary" id="guardian-export">COPIAR COPIA DE SEGURIDAD</button>
      <button class="btn-secondary" id="guardian-import">RESTAURAR COPIA DE SEGURIDAD</button>
      <button class="btn-secondary" id="guardian-reset">BORRAR TODA LA PARTIDA</button>
      <button class="btn-secondary" id="guardian-close">CERRAR PANEL</button>
    </div>`;
  guardianModal.classList.add("open");guardianModal.setAttribute("aria-hidden","false");
  document.getElementById("guardian-jump").onclick=()=>{
    const stage=Number(document.getElementById("guardian-stage").value);
    if(Number.isInteger(stage)&&stage>=0&&stage<=8){
      state.started=true;state.stage=stage;state.completed=chapters.slice(0,stage).map(c=>c.id);state.runes=chapters.slice(0,stage).map(c=>c.rune);
      saveState(state);closeGuardian();stage>=8?renderFinal():renderChapter();toast("Capítulo actualizado.");
    }
  };
  document.getElementById("guardian-sound").onclick=()=>{state.settings.sound=!state.settings.sound;setSound(state.settings.sound);saveState(state);renderGuardian()};
  document.getElementById("guardian-export").onclick=async()=>{
    const text=exportState(state);try{await navigator.clipboard.writeText(text);toast("Copia de seguridad copiada.")}catch{prompt("Copia este texto:",text)}
  };
  document.getElementById("guardian-import").onclick=()=>{
    const text=prompt("Pega la copia de seguridad:");if(!text)return;
    try{state=importState(text);saveState(state);closeGuardian();renderCover();toast("Partida restaurada.")}catch{toast("La copia no tiene un formato válido.")}
  };
  document.getElementById("guardian-reset").onclick=()=>{if(confirm("¿Borrar definitivamente todo el progreso?")){state=resetState();closeGuardian();renderCover()}};
  document.getElementById("guardian-close").onclick=closeGuardian;
}
function closeGuardian(){guardianModal.classList.remove("open");guardianModal.setAttribute("aria-hidden","true")}
guardianModal.querySelector("[data-close-guardian]").onclick=closeGuardian;
renderCover();
