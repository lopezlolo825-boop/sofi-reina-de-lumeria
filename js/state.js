const KEY = "sofi_lumeria_v2";
const initial = {
  started:false,stage:0,completed:[],runes:[],promiseText:"",
  songMeaning:"",observations:[],settings:{sound:true,reduced:false}
};
export function loadState(){
  try{
    const saved=JSON.parse(localStorage.getItem(KEY));
    if(saved&&typeof saved==="object")return {...structuredClone(initial),...saved,settings:{...initial.settings,...(saved.settings||{})}};
  }catch(error){console.warn("No se pudo leer el progreso",error)}
  return structuredClone(initial);
}
export function saveState(state){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(error){console.warn("No se pudo guardar",error)}}
export function resetState(){localStorage.removeItem(KEY);return structuredClone(initial)}
export function exportState(state){return JSON.stringify(state,null,2)}
export function importState(text){
  const parsed=JSON.parse(text);
  if(!parsed||typeof parsed.stage!=="number")throw new Error("Formato no válido");
  return {...structuredClone(initial),...parsed,settings:{...initial.settings,...(parsed.settings||{})}};
}
