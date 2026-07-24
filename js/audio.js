let ctx=null,enabled=true;
export function setSound(value){enabled=!!value}
function context(){
  if(!ctx)ctx=new(window.AudioContext||window.webkitAudioContext)();
  if(ctx.state==="suspended")ctx.resume();
  return ctx;
}
export function tone(frequency=440,duration=.22,type="sine",volume=.08,delay=0){
  if(!enabled)return;
  try{
    const c=context(),start=c.currentTime+delay,osc=c.createOscillator(),gain=c.createGain();
    osc.type=type;osc.frequency.setValueAtTime(frequency,start);
    gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(volume,start+.02);gain.gain.exponentialRampToValueAtTime(.0001,start+duration);
    osc.connect(gain);gain.connect(c.destination);osc.start(start);osc.stop(start+duration+.03);
  }catch(error){}
}
export function successSound(){[523.25,659.25,783.99,1046.5].forEach((f,i)=>tone(f,.32,"sine",.07,i*.1))}
export function errorSound(){tone(180,.22,"sawtooth",.055);tone(130,.28,"sawtooth",.045,.12)}
export function magicSound(){[392,523.25,659.25].forEach((f,i)=>tone(f,.35,"triangle",.055,i*.13))}
export async function playSymbol(symbol,element){
  const map={sun:523.25,moon:392,heart:659.25,star:783.99};
  element?.classList.add("playing");tone(map[symbol]||440,.28,"sine",.08);
  await new Promise(r=>setTimeout(r,390));element?.classList.remove("playing");
}
