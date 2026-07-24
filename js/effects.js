export function createStars(container,count=58){
  for(let i=0;i<count;i++){
    const star=document.createElement("span");star.className="star";
    const size=1+Math.random()*3;star.style.width=star.style.height=size+"px";
    star.style.left=Math.random()*100+"%";star.style.top=Math.random()*100+"%";
    star.style.setProperty("--t",1.6+Math.random()*3.8+"s");star.style.setProperty("--d",Math.random()*4+"s");
    container.appendChild(star);
  }
}
export function confetti(amount=85){
  const colors=["#f2c864","#fff0b3","#9f76ff","#79e4b0","#7edcff","#ffffff"];
  for(let i=0;i<amount;i++){
    const p=document.createElement("span");p.className="confetti";p.style.left=Math.random()*100+"vw";
    p.style.background=colors[Math.floor(Math.random()*colors.length)];
    p.style.setProperty("--fall",2.3+Math.random()*2.5+"s");p.style.setProperty("--drift",-90+Math.random()*180+"px");
    document.body.appendChild(p);setTimeout(()=>p.remove(),5200);
  }
}
export function vibrate(pattern=40){if("vibrate"in navigator)navigator.vibrate(pattern)}
let timer;
export function toast(message){
  const node=document.getElementById("toast");node.textContent=message;node.classList.add("show");
  clearTimeout(timer);timer=setTimeout(()=>node.classList.remove("show"),2600);
}
export function normalize(text=""){return text.normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim().toUpperCase()}
export function wait(ms){return new Promise(resolve=>setTimeout(resolve,ms))}
