import {GUARDIAN_PIN} from "./data.js";
import {tone,successSound,errorSound,playSymbol} from "./audio.js";
import {normalize,wait,vibrate} from "./effects.js";

function setModal(html){
  const card=document.getElementById("modal-card");
  card.innerHTML=html;
  const modal=document.getElementById("modal");
  const backdrop=modal.querySelector("[data-close-modal]");
  backdrop.style.pointerEvents="none";
  backdrop.onclick=null;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
  return card;
}
export function closeChallenge(){
  document.getElementById("modal").classList.remove("open");
  document.getElementById("modal").setAttribute("aria-hidden","true");
}
function message(text,ok=false){
  const node=document.getElementById("challenge-message");
  if(node){node.textContent=text;node.style.color=ok?"var(--green)":"var(--red)"}
}
function complete(resolve,payload={}){
  successSound();vibrate([70,35,100]);
  setTimeout(()=>{closeChallenge();resolve(payload)},650);
}
function phaseShell(icon,title,body){return `<div class="modal-icon">${icon}</div><h2>${title}</h2><div id="phase">${body}</div>`}
export function runChallenge(chapterId,state){
  return new Promise(resolve=>{
    const runners={academy,alchemy,forest,archive,mirrors,temple,echoes,fortress};
    runners[chapterId](resolve,state);
  });
}

/* 1. ACADEMIA */
function academy(resolve){
  let phase=0;
  const order=["La Niebla cruza la frontera","La reina divide la corona","La heredera atraviesa el portal","Los guardianes ocultan las estrellas","Sofi regresa al cumplir veintiún años"];
  let chosen=[];
  const render=()=>{
    if(phase===0){
      const card=setModal(phaseShell("🏰","El examen de la heredera",`
        <p class="copy">El códice usa un desplazamiento de tres letras hacia delante. Retrocede cada letra tres posiciones:</p>
        <div class="scroll"><p style="text-align:center;font-size:24px;font-weight:bold">WH TXLHUR</p></div>
        <input id="cipher-answer" class="input code-input" placeholder="MENSAJE DESCIFRADO">
        <button class="btn" id="cipher-check">COMPROBAR EL CÓDICE</button>
        <p class="message" id="challenge-message"></p>`));
      card.querySelector("#cipher-check").onclick=()=>{
        if(normalize(card.querySelector("#cipher-answer").value)==="TE QUIERO"){phase=1;render()}
        else{errorSound();message("La piedra no reconoce esa traducción. Retrocede tres letras.")}
      };
    }else if(phase===1){
      const remaining=order.filter(x=>!chosen.includes(x));
      const card=setModal(phaseShell("📜","Reconstruye la noche del portal",`
        <p class="copy">Toca los acontecimientos en el orden en que debieron ocurrir.</p>
        <div class="sequence-box">${chosen.length?chosen.map((x,i)=>`<span class="sequence-chip">${i+1}</span>`).join(""):`<span class="copy">La cronología está vacía</span>`}</div>
        <div class="options">${remaining.map(x=>`<button class="option" data-event="${x}">${x}</button>`).join("")}</div>
        <button class="btn-secondary" id="undo-order">DESHACER ÚLTIMO</button>
        <p class="message" id="challenge-message"></p>`));
      card.querySelectorAll("[data-event]").forEach(btn=>btn.onclick=()=>{
        chosen.push(btn.dataset.event);
        if(chosen.length===order.length){
          if(chosen.every((x,i)=>x===order[i])){phase=2;render()}
          else{chosen=[];errorSound();message("La cronología se ha derrumbado. Revisa causa y consecuencia.");setTimeout(render,900)}
        }else render();
      });
      card.querySelector("#undo-order").onclick=()=>{chosen.pop();render()};
    }else{
      const card=setModal(phaseShell("🗿","El testimonio imposible",`
        <p class="copy">Según la cronología recuperada, ¿qué declaración contradice los hechos?</p>
        <div class="options">
          <button class="option">La corona fue dividida antes de que la heredera atravesara el portal.</button>
          <button class="option" data-correct="1">Los guardianes ocultaron las estrellas antes de que la reina dividiera la corona.</button>
          <button class="option">Sofi regresó después de que las estrellas fueran ocultadas.</button>
        </div><p class="message" id="challenge-message"></p>`));
      card.querySelectorAll(".option").forEach(btn=>btn.onclick=()=>{
        if(btn.dataset.correct){btn.classList.add("correct");complete(resolve)}
        else{btn.classList.add("wrong");errorSound();message("Ese testimonio encaja con la cronología.");setTimeout(()=>btn.classList.remove("wrong"),550)}
      });
    }
  };
  render();
}

/* 2. ALQUIMIA */
function alchemy(resolve){
  const order=["Rocío lunar","Brasa azul","Romero de memoria","Tinta de cuervo","Sal de corona"];
  const weights={"Rocío lunar":3,"Brasa azul":7,"Romero de memoria":5,"Tinta de cuervo":2,"Sal de corona":9};
  let chosen=[],phase=0;
  const render=()=>{
    if(phase===0){
      const available=order.filter(x=>!chosen.includes(x));
      const card=setModal(phaseShell("🫖","La fórmula de Eira",`
        <p class="copy">Deduce el orden con estas restricciones:</p>
        <div class="scroll"><p>1. La Brasa azul va inmediatamente después del Rocío lunar.</p><p>2. El Romero no puede abrir ni cerrar la fórmula.</p><p>3. La Tinta aparece después del Romero.</p><p>4. La Sal de corona cierra la mezcla.</p></div>
        <div class="sequence-box">${chosen.length?chosen.map((x,i)=>`<span class="sequence-chip">${i+1}. ${x}</span>`).join(""):`<span class="copy">Caldero vacío</span>`}</div>
        <div class="options">${available.map(x=>`<button class="option" data-ing="${x}">${x}</button>`).join("")}</div>
        <button class="btn-secondary" id="undo">RETIRAR ÚLTIMO</button>
        <p class="message" id="challenge-message"></p>`));
      card.querySelectorAll("[data-ing]").forEach(btn=>btn.onclick=()=>{
        chosen.push(btn.dataset.ing);
        if(chosen.length===order.length){
          if(chosen.every((x,i)=>x===order[i])){phase=1;render()}
          else{chosen=[];errorSound();message("El caldero se vuelve negro. Alguna restricción no se cumple.");setTimeout(render,900)}
        }else render();
      });
      card.querySelector("#undo").onclick=()=>{chosen.pop();render()};
    }else{
      const total=order.reduce((sum,item,index)=>sum+(index+1)*weights[item],0);
      const card=setModal(phaseShell("⚗️","Código de estabilidad",`
        <p class="copy">Multiplica la posición de cada ingrediente por su peso y suma los cinco resultados.</p>
        <div class="scroll"><p>Rocío = 3 · Brasa = 7 · Romero = 5 · Tinta = 2 · Sal = 9</p><p>Fórmula: posición × peso</p></div>
        <input id="alchemy-code" class="input code-input" inputmode="numeric" placeholder="CÓDIGO">
        <button class="btn" id="alchemy-check">ESTABILIZAR LA POCIÓN</button>
        <p class="message" id="challenge-message"></p>`));
      card.querySelector("#alchemy-check").onclick=()=>{
        if(Number(card.querySelector("#alchemy-code").value)===total)complete(resolve);
        else{errorSound();message("La fórmula sigue inestable. Calcula cada posición por separado.")}
      };
    }
  };render();
}

/* 3. BOSQUE */
function forest(resolve){
  let phase=0,observations=["","",""],photoReady=false;
  const patterns=[[0,4,8,2],[6,3,4,1,7],[0,8,4,2,6,3]];
  let round=0,input=[],locked=false;
  const render=()=>{
    if(phase===0){
      const card=setModal(phaseShell("🌳","El bosque observa a quien lo observa",`
        <p class="copy">Explora el lugar y describe tres detalles reales. No valen respuestas de una sola palabra.</p>
        <div class="observation"><input class="input" id="obs1" placeholder="Un sonido que escuchéis"><input class="input" id="obs2" placeholder="Una forma o símbolo visible"><input class="input" id="obs3" placeholder="Algo que podría pertenecer a Lumeria"></div>
        <button class="btn" id="obs-check">SELLAR LAS OBSERVACIONES</button><p class="message" id="challenge-message"></p>`));
      card.querySelector("#obs-check").onclick=()=>{
        observations=[1,2,3].map(i=>card.querySelector("#obs"+i).value.trim());
        if(observations.every(x=>x.length>=5)){phase=1;render()}
        else{errorSound();message("Cada observación debe ser concreta y tener al menos cinco caracteres.")}
      };
    }else if(phase===1){
      const card=setModal(phaseShell("📸","La prueba de las dos leyendas",`
        <p class="copy">Haced una fotografía conjunta imitando a Cristiano y Messi. Debéis decir en voz alta: «Losh dosh somosh guaposh».</p>
        <input id="forest-photo" class="input" type="file" accept="image/*" capture="user">
        <img id="photo-preview" class="photo-preview hidden" alt="Vista previa de la fotografía">
        <input id="guardian-code" class="input code-input" inputmode="numeric" placeholder="CÓDIGO DEL GUARDIÁN">
        <button class="btn" id="photo-check">VALIDAR LA PRUEBA</button><p class="message" id="challenge-message"></p>`));
      const inputPhoto=card.querySelector("#forest-photo");
      inputPhoto.onchange=()=>{
        const file=inputPhoto.files?.[0];
        if(file){photoReady=true;const img=card.querySelector("#photo-preview");img.src=URL.createObjectURL(file);img.classList.remove("hidden")}
      };
      card.querySelector("#photo-check").onclick=()=>{
        if(!photoReady){message("Primero hace falta una fotografía.");return}
        if(card.querySelector("#guardian-code").value.trim()!==GUARDIAN_PIN){errorSound();message("El código del Guardián no es correcto.");return}
        phase=2;render();
      };
    }else{
      const card=setModal(phaseShell("✨",`Mapa de luz · ronda ${round+1} de ${patterns.length}`,`
        <p class="copy">Memoriza la ruta luminosa y repítela. Cada ronda es más larga.</p>
        <div class="spatial-grid">${Array.from({length:9},(_,i)=>`<button class="spatial-cell" data-cell="${i}" disabled></button>`).join("")}</div>
        <button class="btn" id="show-pattern">MOSTRAR LA RUTA</button><p class="message" id="challenge-message"></p>`));
      const cells=[...card.querySelectorAll(".spatial-cell")];
      card.querySelector("#show-pattern").onclick=async()=>{
        card.querySelector("#show-pattern").disabled=true;locked=true;input=[];
        for(const index of patterns[round]){cells[index].classList.add("lit");tone(420+index*28,.16,"sine",.05);await wait(430);cells[index].classList.remove("lit");await wait(120)}
        locked=false;cells.forEach(c=>c.disabled=false);message("Ahora repite la ruta.",true);
      };
      cells.forEach(cell=>cell.onclick=()=>{
        if(locked)return;
        const value=Number(cell.dataset.cell);input.push(value);cell.classList.add("lit");setTimeout(()=>cell.classList.remove("lit"),170);
        const expected=patterns[round][input.length-1];
        if(value!==expected){errorSound();round=0;phase=2;message("La ruta se ha roto. El bosque reinicia las tres rondas.");setTimeout(render,900);return}
        if(input.length===patterns[round].length){round++;if(round===patterns.length)complete(resolve,{observations});else setTimeout(render,650)}
      });
    }
  };render();
}

/* 4. ARCHIVO */
function archive(resolve){
  const target=["ALBA","MAREA","ORIGEN","NEXO","OCASO"];
  const pool=["ALBA","FARO","MAREA","ORIGEN","NIEBLA","NEXO","OCASO","CORONA","RÍO","TORRE"];
  let phase=0,selected=[];
  const render=()=>{
    if(phase===0){
      const card=setModal(phaseShell("📚","La página que desaparece",`
        <p class="copy">Tendrás doce segundos para memorizar las cinco palabras doradas y su orden.</p>
        <button class="btn" id="memory-start">ABRIR LA PÁGINA</button>
        <div id="memory-words" class="runes hidden">${target.map(x=>`<span class="rune" style="width:auto;padding:0 10px">${x}</span>`).join("")}</div>
        <p class="message" id="challenge-message"></p>`));
      card.querySelector("#memory-start").onclick=async()=>{
        card.querySelector("#memory-start").classList.add("hidden");card.querySelector("#memory-words").classList.remove("hidden");
        for(let n=12;n>0;n--){message(`La página se cerrará en ${n} segundos.`,true);await wait(1000)}
        phase=1;render();
      };
    }else if(phase===1){
      const remaining=pool.filter(x=>!selected.includes(x));
      const card=setModal(phaseShell("🧠","Reconstruye la página",`
        <p class="copy">Selecciona las cinco palabras doradas en el orden en que aparecieron.</p>
        <div class="sequence-box">${selected.map(x=>`<span class="sequence-chip">${x}</span>`).join("")||`<span class="copy">Página vacía</span>`}</div>
        <div class="puzzle-row">${remaining.map(x=>`<button class="tile" data-word="${x}">${x}</button>`).join("")}</div>
        <button class="btn-secondary" id="memory-undo">DESHACER</button><p class="message" id="challenge-message"></p>`));
      card.querySelectorAll("[data-word]").forEach(btn=>btn.onclick=()=>{
        selected.push(btn.dataset.word);
        if(selected.length===target.length){
          if(selected.every((x,i)=>x===target[i])){phase=2;render()}
          else{selected=[];errorSound();message("Las palabras no reconstruyen la página original.");setTimeout(render,900)}
        }else render();
      });
      card.querySelector("#memory-undo").onclick=()=>{selected.pop();render()};
    }else{
      const card=setModal(phaseShell("🖋️","El acróstico del bibliotecario",`
        <p class="copy">Las iniciales de las palabras recuperadas forman una clave. Escríbela sin espacios.</p>
        <input id="archive-key" class="input code-input" placeholder="CLAVE">
        <p class="copy">Después detecta la frase imposible:</p>
        <div class="options"><button class="option">La reina dividió la corona antes del regreso de Sofi.</button><button class="option" data-impossible="1">Sofi recordó Lumeria muchos años antes de nacer.</button><button class="option">El Archivo empezó a perder páginas cuando volvió la Niebla.</button></div>
        <button class="btn" id="archive-check">CERRAR EL EXPEDIENTE</button><p class="message" id="challenge-message"></p>`));
      let impossible=false;
      card.querySelectorAll(".option").forEach(btn=>btn.onclick=()=>{card.querySelectorAll(".option").forEach(x=>x.classList.remove("selected"));btn.classList.add("selected");impossible=!!btn.dataset.impossible});
      card.querySelector("#archive-check").onclick=()=>{
        if(normalize(card.querySelector("#archive-key").value)==="AMONO"&&impossible)complete(resolve);
        else{errorSound();message("La clave o la contradicción todavía no son correctas.")}
      };
    }
  };render();
}


/* 5. ESPEJOS */
function mirrors(resolve){
  const icons=["🦁","🗝️","🌙","🎨","🕯️","📚","👑","🎸"];
  const deck=[...icons,...icons].sort(()=>Math.random()-.5);
  let first=null,lock=false,matches=0,moves=0;
  const renderMemory=()=>{
    const card=setModal(phaseShell("🪞","La galería de vidas posibles",`
      <p class="copy">Encuentra ocho parejas en un máximo de 26 movimientos.</p>
      <p class="copy"><strong id="move-count">Movimientos: ${moves} / 26</strong></p>
      <div class="grid-4" id="mirror-grid"></div><p class="message" id="challenge-message"></p>`));
    const grid=card.querySelector("#mirror-grid");
    deck.forEach((icon,index)=>{
      const btn=document.createElement("button");
      btn.className="memory-card";btn.textContent=icon;btn.dataset.icon=icon;btn.dataset.index=index;
      btn.onclick=()=>{
        if(lock||btn.classList.contains("matched")||btn===first)return;
        btn.classList.add("flipped");
        if(!first){first=btn;return}
        moves++;card.querySelector("#move-count").textContent=`Movimientos: ${moves} / 26`;
        if(first.dataset.icon===btn.dataset.icon){
          first.classList.add("matched");btn.classList.add("matched");first=null;matches+=2;tone(620,.15);
          if(matches===deck.length)setTimeout(renderDifferences,650);
        }else{
          lock=true;const old=first;first=null;
          setTimeout(()=>{old.classList.remove("flipped");btn.classList.remove("flipped");lock=false},620);
        }
        if(moves>=26&&matches<deck.length){errorSound();message("La Niebla ha cerrado los espejos. La galería se reorganiza.");setTimeout(()=>mirrors(resolve),1000)}
      };
      grid.appendChild(btn);
    });
  };
  const renderDifferences=()=>{
    const card=setModal(phaseShell("🔎","El reflejo falsificado",`
      <p class="copy">Cinco sellos respetan la simetría. Uno ha sido alterado por Mórvath. Tócalo.</p>
      <div class="grid-3">
        <button class="tile" style="font-size:28px">◈✦◈</button><button class="tile" style="font-size:28px">☾◆☽</button><button class="tile" style="font-size:28px">♜●♜</button>
        <button class="tile" data-fake="1" style="font-size:28px">✧▲✦</button><button class="tile" style="font-size:28px">◇♛◇</button><button class="tile" style="font-size:28px">☼■☼</button>
      </div><p class="message" id="challenge-message"></p>`));
    card.querySelectorAll(".tile").forEach(btn=>btn.onclick=()=>{
      if(btn.dataset.fake){btn.classList.add("correct");complete(resolve)}
      else{btn.classList.add("wrong");errorSound();message("Ese sello conserva su simetría.");setTimeout(()=>btn.classList.remove("wrong"),500)}
    });
  };
  renderMemory();
}

/* 6. TEMPLO */
function temple(resolve,state){
  let holdStart=0,raf=null,left=false,right=false;
  const questions=[
    {q:"¿Qué salvaríais primero de un día que empieza a borrarse?",a:["Una fotografía","Una conversación","Una canción"]},
    {q:"¿Qué hace que un lugar se convierta en vuestro?",a:["La historia","La persona","La sorpresa"]},
    {q:"¿Qué necesita más una reina?",a:["Valor","Humor","Confianza"]},
    {q:"¿Qué preferís para la siguiente aventura?",a:["Improvisar","Planificar","Mezclar ambas"]},
    {q:"Cuando algo sale mal, ¿qué os devuelve al camino?",a:["Hablar","Reír","Abrazarnos"]}
  ];
  let qIndex=0,sofiAnswer=null,matches=0;
  const renderHold=()=>{
    const card=setModal(phaseShell("🕯️","El juramento simultáneo",`
      <p class="copy">Colocad un dedo en cada sello y mantened ambos durante cuatro segundos.</p>
      <div class="dual-hold"><button class="hold-pad" id="left-pad">SELLO<br>DE SOFI</button><button class="hold-pad" id="right-pad">SELLO<br>DEL GUARDIÁN</button></div>
      <div class="hold-progress"><span id="hold-bar"></span></div>
      <button class="btn-secondary" id="hold-fallback">MI MÓVIL NO RECONOCE DOS DEDOS</button><p class="message" id="challenge-message"></p>`));
    const l=card.querySelector("#left-pad"),r=card.querySelector("#right-pad"),bar=card.querySelector("#hold-bar");
    const update=now=>{
      if(!(left&&right)){holdStart=0;bar.style.setProperty("--p","0%");return}
      if(!holdStart)holdStart=now;
      const p=Math.min(100,(now-holdStart)/40);bar.style.setProperty("--p",p+"%");
      if(p>=100){cancelAnimationFrame(raf);renderQuestion()}else raf=requestAnimationFrame(update);
    };
    const activate=(side,value,el)=>{
      if(side==="l")left=value;else right=value;
      el.classList.toggle("active",value);cancelAnimationFrame(raf);raf=requestAnimationFrame(update);
    };
    l.onpointerdown=e=>{e.preventDefault();activate("l",true,l)};
    r.onpointerdown=e=>{e.preventDefault();activate("r",true,r)};
    ["pointerup","pointercancel","pointerleave"].forEach(ev=>{
      l.addEventListener(ev,()=>activate("l",false,l));
      r.addEventListener(ev,()=>activate("r",false,r));
    });
    card.querySelector("#hold-fallback").onclick=()=>{
      const pin=prompt("Código del Guardián:");
      if(pin===GUARDIAN_PIN)renderQuestion();else message("Código incorrecto.");
    };
  };
  const renderQuestion=()=>{
    if(qIndex>=questions.length){renderPromise();return}
    const item=questions[qIndex];
    const card=setModal(phaseShell("🤝",`Sincronía ${qIndex+1} de ${questions.length}`,`
      <p class="copy">${item.q}</p><p class="copy"><strong>Primero responde Sofi.</strong></p>
      <div class="options">${item.a.map((x,i)=>`<button class="option" data-answer="${i}">${x}</button>`).join("")}</div>
      <div id="private-area"></div><p class="message" id="challenge-message"></p>`));
    card.querySelectorAll("[data-answer]").forEach(btn=>btn.onclick=()=>{
      sofiAnswer=Number(btn.dataset.answer);card.querySelector(".options").classList.add("hidden");
      card.querySelector("#private-area").innerHTML=`<div class="private-cover"><div><p>Entrega el teléfono al Guardián.</p><button class="btn" id="guardian-ready">YA NO MIRA SOFI</button></div></div>`;
      card.querySelector("#guardian-ready").onclick=()=>{
        card.querySelector("#private-area").innerHTML=`<p class="copy"><strong>Ahora responde el Guardián.</strong></p><div class="options">${item.a.map((x,i)=>`<button class="option" data-guard="${i}">${x}</button>`).join("")}</div>`;
        card.querySelectorAll("[data-guard]").forEach(g=>g.onclick=()=>{
          if(Number(g.dataset.guard)===sofiAnswer)matches++;
          qIndex++;renderQuestion();
        });
      };
    });
  };
  const renderPromise=()=>{
    const card=setModal(phaseShell("🔥","La promesa que sobrevivirá a la Niebla",`
      <p class="copy">Habéis coincidido en ${matches} de ${questions.length} decisiones. La confianza no consiste en pensar siempre igual, sino en seguir eligiendo el mismo camino.</p>
      <textarea id="promise" class="input" placeholder="Escribid una promesa concreta para vuestro futuro..."></textarea>
      <button class="btn" id="promise-check">SELLAR LA PROMESA</button><p class="message" id="challenge-message"></p>`));
    card.querySelector("#promise-check").onclick=()=>{
      const text=card.querySelector("#promise").value.trim();
      if(text.length>=20)complete(resolve,{promiseText:text});
      else{errorSound();message("La promesa necesita al menos veinte caracteres.")}
    };
  };
  renderHold();
}

/* 7. ECOS */
function echoes(resolve){
  const symbols=["sun","moon","heart","star"],emoji={sun:"☀️",moon:"🌙",heart:"❤️",star:"⭐"};
  const frequencies={sun:523.25,moon:392,heart:659.25,star:783.99};
  const rounds=[
    {seq:["moon","sun","heart","star"],mode:"direct",text:"Repite exactamente el eco."},
    {seq:["heart","moon","star","sun","heart"],mode:"reverse",text:"Reproduce la secuencia en orden inverso."},
    {seq:["sun","moon","heart","star","moon","sun"],mode:"transform",text:"Transforma: Sol ↔ Luna. Corazón y Estrella permanecen."}
  ];
  let round=0,input=[],locked=true;
  const expectedFor=r=>{
    if(r.mode==="direct")return r.seq;
    if(r.mode==="reverse")return [...r.seq].reverse();
    const map={sun:"moon",moon:"sun",heart:"heart",star:"star"};
    return r.seq.map(x=>map[x]);
  };
  const render=()=>{
    if(round>=rounds.length){renderMeaning();return}
    const r=rounds[round];
    const card=setModal(phaseShell("🎸",`Eco ${round+1} de ${rounds.length}`,`
      <p class="copy">${r.text}</p>
      <div class="music-stage">${symbols.map(s=>`<button class="music-key" data-symbol="${s}" disabled>${emoji[s]}</button>`).join("")}</div>
      <div class="sequence-box" id="echo-input"><span class="copy">El escenario espera</span></div>
      <button class="btn" id="play-echo">ESCUCHAR EL ECO</button><p class="message" id="challenge-message"></p>`));
    const keys=[...card.querySelectorAll(".music-key")];
    card.querySelector("#play-echo").onclick=async()=>{
      card.querySelector("#play-echo").disabled=true;locked=true;input=[];
      for(const s of r.seq){const key=keys.find(k=>k.dataset.symbol===s);await playSymbol(s,key);await wait(100)}
      locked=false;keys.forEach(k=>k.disabled=false);message("Tu turno.",true);
    };
    keys.forEach(key=>key.onclick=()=>{
      if(locked)return;
      const s=key.dataset.symbol;input.push(s);tone(frequencies[s],.18,"sine",.07);
      const expected=expectedFor(r);
      if(s!==expected[input.length-1]){errorSound();message("El eco se ha roto. Esta ronda vuelve a empezar.");setTimeout(render,850);return}
      document.getElementById("echo-input").innerHTML=input.map(x=>`<span class="sequence-chip">${emoji[x]}</span>`).join("");
      if(input.length===expected.length){round++;setTimeout(render,650)}
    });
  };
  const renderMeaning=()=>{
    const card=setModal(phaseShell("🎶","La canción del mundo humano",`
      <p class="copy">Escribe qué significa para vosotros “Si te vas”. Esta respuesta aparecerá al final de la aventura.</p>
      <textarea id="song-meaning" class="input" placeholder="Para nosotros esta canción significa..."></textarea>
      <button class="btn" id="song-check">GUARDAR EL ECO</button><p class="message" id="challenge-message"></p>`));
    card.querySelector("#song-check").onclick=()=>{
      const text=card.querySelector("#song-meaning").value.trim();
      if(text.length>=15)complete(resolve,{songMeaning:text});
      else{errorSound();message("Escribe una respuesta un poco más completa.")}
    };
  };
  render();
}

/* 8. FORTALEZA */
function fortress(resolve,state){
  const evidence=[
    {t:"La Memoria demostró que comprender el pasado exige ordenar causas y consecuencias.",true:true},
    {t:"La Alegría solo puede existir si todos los días son perfectos.",true:false},
    {t:"Los Espejos demostraron que una copia puede parecer real y aun así contener una diferencia.",true:true},
    {t:"La Confianza significa responder siempre exactamente lo mismo.",true:false},
    {t:"La Esperanza permite transformar un lenguaje sin perder su sentido.",true:true}
  ];
  let phase=0,selectedFalse=new Set();
  const runePool=["R","E","T","O","I","Q","E","U"].map((letter,i)=>({id:i,letter}));
  let built=[];
  const render=()=>{
    if(phase===0){
      const card=setModal(phaseShell("🍦","El juicio de Mórvath",`
        <p class="copy">Selecciona exactamente las dos conclusiones falsas.</p>
        <div class="evidence">${evidence.map((e,i)=>`<button class="option" data-evidence="${i}">${e.t}</button>`).join("")}</div>
        <button class="btn" id="evidence-check">PRESENTAR LAS PRUEBAS</button><p class="message" id="challenge-message"></p>`));
      card.querySelectorAll("[data-evidence]").forEach(btn=>btn.onclick=()=>{
        const i=Number(btn.dataset.evidence);if(selectedFalse.has(i))selectedFalse.delete(i);else selectedFalse.add(i);btn.classList.toggle("selected");
      });
      card.querySelector("#evidence-check").onclick=()=>{
        const correct=[1,3];
        if(selectedFalse.size===2&&correct.every(i=>selectedFalse.has(i))){phase=1;render()}
        else{errorSound();message("El expediente no respalda esa selección.")}
      };
    }else if(phase===1){
      const remaining=runePool.filter(r=>!built.some(b=>b.id===r.id));
      const card=setModal(phaseShell("👑","Reconstruye el mensaje de la corona",`
        <p class="copy">Ordena las ocho runas según el mensaje que ha protegido vuestro viaje.</p>
        <div class="sequence-box">${built.map(x=>`<span class="rune">${x.letter}</span>`).join("")||`<span class="copy">La corona está vacía</span>`}</div>
        <div class="puzzle-row">${remaining.map(x=>`<button class="tile" data-rune="${x.id}">${x.letter}</button>`).join("")}</div>
        <button class="btn-secondary" id="rune-undo">DESHACER</button><p class="message" id="challenge-message"></p>`));
      card.querySelectorAll("[data-rune]").forEach(btn=>btn.onclick=()=>{
        built.push(runePool.find(x=>x.id===Number(btn.dataset.rune)));
        if(built.length===8){
          if(built.map(x=>x.letter).join("")==="TEQUIERO"){phase=2;render()}
          else{built=[];errorSound();message("La corona rechaza ese mensaje.");setTimeout(render,850)}
        }else render();
      });
      card.querySelector("#rune-undo").onclick=()=>{built.pop();render()};
    }else if(phase===2){
      const card=setModal(phaseShell("🌫️","La oferta de la Niebla",`
        <div class="scroll"><p>«Puedo conservar este cumpleaños para siempre. Nadie cambiará. Nadie se marchará. Nada podrá salir mal.»</p></div>
        <p class="copy">¿Qué elige la reina?</p>
        <div class="options"><button class="option">Conservar el día perfecto para siempre.</button><button class="option" data-future="1">Aceptar que la vida cambie y descubrir los días que todavía no existen.</button></div>
        <p class="message" id="challenge-message"></p>`));
      card.querySelectorAll(".option").forEach(btn=>btn.onclick=()=>{
        if(btn.dataset.future){phase=3;render()}
        else{btn.classList.add("wrong");errorSound();message("Un día que nunca cambia también es una historia que nunca continúa.")}
      });
    }else{
      const card=setModal(phaseShell("🚪","La última palabra",`
        <p class="copy">Cuando los dos viajeros terminan una aventura y deciden comenzar la siguiente, ¿qué palabra abre el camino?</p>
        <input id="final-word" class="input code-input" placeholder="PALABRA FINAL">
        <button class="btn" id="final-check">ABRIR EL PORTAL</button><p class="message" id="challenge-message"></p>`));
      card.querySelector("#final-check").onclick=()=>{
        if(normalize(card.querySelector("#final-word").value)==="AMONO")complete(resolve);
        else{errorSound();message("La puerta no reconoce esa palabra.")}
      };
    }
  };
  render();
}
