import {APP_DATE,chapters,prologue,relicCountByStage,finalLetter} from "./data.js";

export function mapUrl(query){
  return "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(query);
}
export function coverTemplate(state,installable){
  const count=relicCountByStage[state.stage]||0,started=state.started,complete=state.stage>=chapters.length;
  const button=complete?"VOLVER AL REINO":started?"CONTINUAR LA AVENTURA":"✦ ROMPER EL SELLO ✦";
  const status=complete?"La corona de las Diez Estrellas está completa":started?`Próximo capítulo: ${chapters[state.stage]?.fantasy||"El final"}`:"Lumeria espera a su reina";
  return `<section class="screen screen--center"><div class="card cover">
    <div class="date-pill">${APP_DATE}</div>
    <button class="crest" id="guardian-trigger" aria-label="Sello real de Sofi"><img src="./assets/images/crest.svg" alt=""></button>
    <p class="cover__eyebrow">La última heredera de</p>
    <h1>SOFI<span>y el Reino de las Diez Estrellas</span></h1>
    <p class="copy cover__copy">La Niebla Eterna ha regresado. Ocho puertas separan a la reina de su corona y del reino que olvidó.</p>
    <div class="progress"><div class="gem ${count?"gem--gold":""}"></div><div class="progress__copy"><strong>${count} de 10 estrellas</strong><small>${status}</small></div></div>
    <button class="btn" id="cover-action">${button}</button>
    ${installable?`<div class="install-box"><p>Puedes instalar esta aventura como una aplicación.</p><button class="btn-secondary" id="install-action">INSTALAR EN EL TELÉFONO</button></div>`:""}
    <p class="footer-note">Toca el sello real siete veces para abrir el modo del Guardián.</p>
  </div></section>`;
}
export function prologueTemplate(){
  return `<section class="screen"><div class="shell">
    <div class="topbar"><span class="top-brand">CRÓNICAS DE LUMERIA</span><span class="progress-pill">PRÓLOGO</span></div>
    <article class="card panel"><div class="hero-icon">🦁</div><h2>La reina que olvidó su corona</h2>
      <div class="scroll">${prologue.map(p=>`<p>${p}</p>`).join("")}</div>
      <p class="copy">No recorrerás este camino sola. A tu lado viaja el Guardián del Umbral, elegido para recordarte quién eres cuando la Niebla consiga hacerte dudar.</p>
      <button class="btn" id="accept-quest">ACEPTAR LA CORONA</button>
    </article>
  </div></section>`;
}
export function chapterTemplate(state,revealed=false){
  const chapter=chapters[state.stage],count=relicCountByStage[state.stage]||0;
  const gifts=chapter.gifts.length===1?`Regalo ${chapter.gifts[0]}`:`Regalos ${chapter.gifts.join(" y ")}`;
  return `<section class="screen"><div class="shell">
    <div class="topbar"><span class="top-brand">REINO DE LUMERIA</span><span class="progress-pill">${count} / 10</span></div>
    <article class="card panel">
      <div class="chapter-head"><div class="chapter-icon">${chapter.icon}</div><div><span class="label">CAPÍTULO ${state.stage+1} DE ${chapters.length}</span><h2>${chapter.title}</h2></div></div>
      ${chapter.opening.map(p=>`<p class="copy">${p}</p>`).join("")}
      <div class="clue"><span class="label">Pista del portal</span><p>${chapter.clue}</p></div>
      <button class="btn-secondary ${revealed?"hidden":""}" id="reveal-destination">REVELAR EL REINO</button>
      <div class="destination ${revealed?"":"hidden"}" id="destination"><small>PUERTA LOCALIZADA</small><strong>${chapter.fantasy}</strong></div>
      <div class="${revealed?"":"hidden"}" id="destination-actions">
        <a class="btn-secondary" href="${mapUrl(chapter.mapQuery)}" target="_blank" rel="noopener">🧭 SEGUIR EL SENDERO MÁGICO</a>
        <button class="btn" id="start-challenge">HE LLEGADO A LA PUERTA</button>
      </div>
      <div class="reward-preview"><small>RECOMPENSA DEL CAPÍTULO</small><strong>${chapter.relic} · ${gifts}</strong></div>
    </article>
    ${historyTemplate(state)}
    <button class="btn-ghost" id="back-cover">Volver a la portada</button>
  </div></section>`;
}
export function historyTemplate(state){
  const done=chapters.slice(0,state.stage);
  return `<article class="card panel"><span class="label">Crónica recuperada</span>
    ${done.length?`<div class="timeline">${done.map(ch=>`<div class="timeline__item"><span>✓</span><div><strong>${ch.relic}</strong>${ch.fantasy}</div></div>`).join("")}</div>`:`<p class="copy">La primera página todavía está en blanco.</p>`}
    ${state.runes.length?`<div class="runes">${state.runes.map(r=>`<span class="rune">${r}</span>`).join("")}</div>`:""}
  </article>`;
}
export function rewardTemplate(chapter,nextCount){
  const gifts=chapter.gifts.length===1?`Regalo número ${chapter.gifts[0]}`:`Regalos número ${chapter.gifts.join(" y ")}`;
  return `<div class="hero-icon">💎</div><span class="label">ESTRELLA RECUPERADA</span><h2>${chapter.relic}</h2>
    <p class="copy">${chapter.ending}</p><div class="runes"><span class="rune">${chapter.rune}</span></div>
    <div class="reward-preview"><small>EL GUARDIÁN DEBE ENTREGAR</small><strong>${gifts}</strong></div>
    <div class="progress"><div class="gem gem--gold"></div><div class="progress__copy"><strong>${nextCount} de 10 estrellas</strong><small>La corona vuelve a despertar</small></div></div>
    <button class="btn" id="claim-reward">${nextCount===10?"RECONSTRUIR LA CORONA":"GUARDAR Y CONTINUAR"}</button>`;
}
export function finalTemplate(state){
  const letter=finalLetter(state);
  return `<section class="screen"><div class="shell">
    <div class="topbar"><span class="top-brand">PALACIO DE LAS DIEZ TORRES</span><span class="progress-pill">10 / 10</span></div>
    <article class="card panel"><div class="hero-icon">👑</div><span class="label">CORONACIÓN</span><h2>Sofía, Reina de las Diez Estrellas</h2>
      <p class="copy">Los bosques recuperan su luz. Los libros vuelven a tener palabras. Las canciones recuerdan sus silencios. Lumeria pronuncia el nombre de su reina.</p>
      <div class="runes">${["T","E","Q","U","I","E","R","O"].map(r=>`<span class="rune">${r}</span>`).join("")}</div>
      <div class="final-letter">${letter.map(p=>`<p>${p}</p>`).join("")}</div>
      <a class="btn-secondary" href="https://www.youtube.com/results?search_query=Si+te+vas+Extremoduro+Robe" target="_blank" rel="noopener">🎵 ABRIR “SI TE VAS”</a>
      <button class="btn" id="celebrate">CELEBRAR LA CORONACIÓN</button>
    </article>${historyTemplate(state)}<button class="btn-ghost" id="back-cover">Volver a la portada</button>
  </div></section>`;
}
