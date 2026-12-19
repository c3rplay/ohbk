(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const n of a)if(n.type==="childList")for(const p of n.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&s(p)}).observe(document,{childList:!0,subtree:!0});function e(a){const n={};return a.integrity&&(n.integrity=a.integrity),a.referrerPolicy&&(n.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?n.credentials="include":a.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function s(a){if(a.ep)return;a.ep=!0;const n=e(a);fetch(a.href,n)}})();const O=[{id:"sso",title:"S.S.O",artist:"OHBK",src:"/ohbk/audio/ohbk-sso.mp3",duration:186},{id:"zalea",title:"ZALÉA",artist:"OHBK",src:"/ohbk/audio/ohbk-zalea.mp3",duration:144}],P=[],H=Object.fromEntries([...O,...P].map(r=>[r.id,r.duration]));function v(r){if(!Number.isFinite(r)||r<0)return"0:00";const i=Math.floor(r),e=Math.floor(i/60),s=i%60;return`${e}:${String(s).padStart(2,"0")}`}function m(r,i,e){return Math.min(e,Math.max(i,r))}function h(r){return String(r).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function N(r){const i=h(r.title),e=h(r.artist),s=`${e} - ${i}`,a=Number(r.duration)||0,n=v(a);return`
    <article class="track" data-track="${h(r.id)}" data-duration="${a}">
      <div class="track-head">
        <div class="track-meta">
          <h3 class="track-title">${i}</h3>
          <p class="track-artist">${e}</p>
        </div>
        <div class="eq" aria-hidden="true">
          <span></span><span></span><span></span><span></span>
        </div>
      </div>

      <div class="player">
        <button
          class="play"
          type="button"
          aria-label="Lire ${s}"
          aria-pressed="false"
        >
          <svg class="icon-play" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8.2 5.6v12.8L19 12 8.2 5.6Z" />
          </svg>
          <svg class="icon-pause" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 5.5h3.4v13H7v-13Zm6.6 0H17v13h-3.4v-13Z" />
          </svg>
        </button>

        <div class="player-main">
          <div
            class="seek"
            role="slider"
            tabindex="0"
            aria-label="Position de lecture, ${s}"
            aria-valuemin="0"
            aria-valuemax="${Math.round(a)}"
            aria-valuenow="0"
            aria-valuetext="0:00"
          >
            <div class="seek-rail">
              <div class="seek-fill"></div>
              <div class="seek-thumb"></div>
            </div>
          </div>
          <div class="times">
            <span class="time-current">0:00</span>
            <span class="time-total">${n}</span>
          </div>
        </div>
      </div>

      <p class="track-error" hidden>Impossible de charger ce titre.</p>

      <audio
        preload="metadata"
        playsinline
        webkit-playsinline
        controlslist="nodownload noplaybackrate noremoteplayback"
        disablepictureinpicture
        disableremoteplayback
        src="${h(r.src)}"
      ></audio>
    </article>
  `}function R(){return`
    <div class="archive-empty">
      <p>Bientôt disponible</p>
    </div>
  `}function C(r,i){if(r){if(!i.length){r.innerHTML=R();return}r.innerHTML=i.map(N).join("")}}function B(r){const i=e=>{e.preventDefault()};r.querySelectorAll(".track, .player, .seek, audio").forEach(e=>{e.addEventListener("contextmenu",i),e.addEventListener("dragstart",i)}),r.querySelectorAll("audio").forEach(e=>{e.controls=!1,e.setAttribute("controlsList","nodownload noplaybackrate noremoteplayback"),e.disableRemotePlayback=!0})}function K(r,i){const e=r.querySelector("audio"),s=r.querySelector(".play"),a=r.querySelector(".seek"),n=r.querySelector(".seek-fill"),p=r.querySelector(".seek-thumb"),D=r.querySelector(".time-current"),F=r.querySelector(".time-total"),b=r.querySelector(".track-error"),I=r.dataset.track,k=r.querySelector(".track-title").textContent.trim();let d=!1,f=0,o=Number(r.dataset.duration)||H[I]||0;const g=t=>{Number.isFinite(t)&&t>0&&(o=t,F.textContent=v(o),a.setAttribute("aria-valuemax",String(Math.round(o))))},l=t=>{const c=o||0,M=`${((c?m(t/c,0,1):0)*100).toFixed(3)}%`;n.style.width=M,p.style.left=M,D.textContent=v(t),a.setAttribute("aria-valuenow",String(Math.round(t))),a.setAttribute("aria-valuetext",v(t))},A=()=>{d||l(e.currentTime||0),!e.paused&&!e.ended&&(f=requestAnimationFrame(A))},L=()=>{f&&cancelAnimationFrame(f),f=0},y=t=>{r.classList.toggle("is-playing",t),s.setAttribute("aria-pressed",t?"true":"false"),s.setAttribute("aria-label",t?`Mettre en pause ${k}`:`Lire ${k}`)},S=()=>{i.forEach(t=>{t!==$&&t.pause()})},T=async()=>{S();try{await e.play(),b.hidden=!0}catch(t){t&&t.name!=="AbortError"&&(b.hidden=!1)}},q=()=>{e.pause()},w=(t,c)=>{const u=m(t,0,1)*(o||0);if(l(u),Number.isFinite(u))if(typeof e.fastSeek=="function")try{e.fastSeek(u)}catch{e.currentTime=u}else e.currentTime=u},E=t=>{const c=a.getBoundingClientRect();return c.width?m((t.clientX-c.left)/c.width,0,1):0};s.addEventListener("click",()=>{e.paused?T():q()}),a.addEventListener("pointerdown",t=>{d=!0,a.classList.add("is-dragging"),a.setPointerCapture(t.pointerId),w(E(t))}),a.addEventListener("pointermove",t=>{d&&w(E(t))});const x=t=>{d&&(d=!1,a.classList.remove("is-dragging"),t&&t.pointerId!=null&&a.hasPointerCapture(t.pointerId)&&a.releasePointerCapture(t.pointerId),l(e.currentTime||0))};a.addEventListener("pointerup",x),a.addEventListener("pointercancel",x),a.addEventListener("keydown",t=>{const c=t.shiftKey?10:5;t.key==="ArrowRight"||t.key==="ArrowUp"?(t.preventDefault(),e.currentTime=m((e.currentTime||0)+c,0,o)):t.key==="ArrowLeft"||t.key==="ArrowDown"?(t.preventDefault(),e.currentTime=m((e.currentTime||0)-c,0,o)):t.key==="Home"?(t.preventDefault(),e.currentTime=0):t.key==="End"&&(t.preventDefault(),e.currentTime=o),l(e.currentTime||0)}),e.addEventListener("loadedmetadata",()=>g(e.duration)),e.addEventListener("durationchange",()=>g(e.duration)),e.addEventListener("play",()=>{S(),y(!0),L(),f=requestAnimationFrame(A)}),e.addEventListener("pause",()=>{y(!1),L(),l(e.currentTime||0)}),e.addEventListener("ended",()=>{y(!1),L(),l(o)}),e.addEventListener("timeupdate",()=>{!d&&e.paused&&l(e.currentTime||0)}),e.addEventListener("error",()=>{b.hidden=!1,y(!1)}),g(o),l(0);const $={pause:q,play:T,audio:e};return $}function U(){const r=document.querySelector("#exclus-tracks");r&&!r.querySelector(".track")&&C(r,O),C(document.querySelector("#archives-tracks"),P),B(document);const i=[...document.querySelectorAll(".track")],e=[];i.forEach(s=>{e.push(K(s,e))})}U();
