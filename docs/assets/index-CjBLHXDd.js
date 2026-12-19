(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const n of a)if(n.type==="childList")for(const l of n.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&s(l)}).observe(document,{childList:!0,subtree:!0});function e(a){const n={};return a.integrity&&(n.integrity=a.integrity),a.referrerPolicy&&(n.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?n.credentials="include":a.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function s(a){if(a.ep)return;a.ep=!0;const n=e(a);fetch(a.href,n)}})();const O=[{id:"sso",title:"S.S.O",artist:"OHBK",src:"/ohbk/audio/ohbk-sso.mp3",duration:186,releaseDate:"Janvier"},{id:"zalea",title:"ZALÉA",artist:"OHBK",src:"/ohbk/audio/ohbk-zalea.mp3",duration:144,releaseDate:"24 décembre"}],P=[],H=Object.fromEntries([...O,...P].map(r=>[r.id,r.duration]));function v(r){if(!Number.isFinite(r)||r<0)return"0:00";const i=Math.floor(r),e=Math.floor(i/60),s=i%60;return`${e}:${String(s).padStart(2,"0")}`}function m(r,i,e){return Math.min(e,Math.max(i,r))}function y(r){return String(r).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function N(r){const i=y(r.title),e=y(r.artist),s=`${e} - ${i}`,a=Number(r.duration)||0,n=v(a),l=r.releaseDate?y(r.releaseDate):"",b=l?`<p class="track-release">${l}</p>`:"";return`
    <article class="track" data-track="${y(r.id)}" data-duration="${a}">
      <div class="track-head">
        <div class="track-meta">
          <h3 class="track-title">${i}</h3>
          <p class="track-artist">${e}</p>
        </div>
        <div class="track-head-aside">
          <div class="eq" aria-hidden="true">
            <span></span><span></span><span></span><span></span>
          </div>
          ${b}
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
        src="${y(r.src)}"
      ></audio>
    </article>
  `}function B(){return`
    <div class="archive-empty">
      <p>Bientôt disponible</p>
    </div>
  `}function C(r,i){if(r){if(!i.length){r.innerHTML=B();return}r.innerHTML=i.map(N).join("")}}function R(r){const i=e=>{e.preventDefault()};r.querySelectorAll(".track, .player, .seek, audio").forEach(e=>{e.addEventListener("contextmenu",i),e.addEventListener("dragstart",i)}),r.querySelectorAll("audio").forEach(e=>{e.controls=!1,e.setAttribute("controlsList","nodownload noplaybackrate noremoteplayback"),e.disableRemotePlayback=!0})}function K(r,i){const e=r.querySelector("audio"),s=r.querySelector(".play"),a=r.querySelector(".seek"),n=r.querySelector(".seek-fill"),l=r.querySelector(".seek-thumb"),b=r.querySelector(".time-current"),F=r.querySelector(".time-total"),g=r.querySelector(".track-error"),I=r.dataset.track,A=r.querySelector(".track-title").textContent.trim();let u=!1,f=0,o=Number(r.dataset.duration)||H[I]||0;const L=t=>{Number.isFinite(t)&&t>0&&(o=t,F.textContent=v(o),a.setAttribute("aria-valuemax",String(Math.round(o))))},d=t=>{const c=o||0,D=`${((c?m(t/c,0,1):0)*100).toFixed(3)}%`;n.style.width=D,l.style.left=D,b.textContent=v(t),a.setAttribute("aria-valuenow",String(Math.round(t))),a.setAttribute("aria-valuetext",v(t))},S=()=>{u||d(e.currentTime||0),!e.paused&&!e.ended&&(f=requestAnimationFrame(S))},k=()=>{f&&cancelAnimationFrame(f),f=0},h=t=>{r.classList.toggle("is-playing",t),s.setAttribute("aria-pressed",t?"true":"false"),s.setAttribute("aria-label",t?`Mettre en pause ${A}`:`Lire ${A}`)},T=()=>{i.forEach(t=>{t!==x&&t.pause()})},q=async()=>{T();try{await e.play(),g.hidden=!0}catch(t){t&&t.name!=="AbortError"&&(g.hidden=!1)}},w=()=>{e.pause()},E=(t,c)=>{const p=m(t,0,1)*(o||0);if(d(p),Number.isFinite(p))if(typeof e.fastSeek=="function")try{e.fastSeek(p)}catch{e.currentTime=p}else e.currentTime=p},$=t=>{const c=a.getBoundingClientRect();return c.width?m((t.clientX-c.left)/c.width,0,1):0};s.addEventListener("click",()=>{e.paused?q():w()}),a.addEventListener("pointerdown",t=>{u=!0,a.classList.add("is-dragging"),a.setPointerCapture(t.pointerId),E($(t))}),a.addEventListener("pointermove",t=>{u&&E($(t))});const M=t=>{u&&(u=!1,a.classList.remove("is-dragging"),t&&t.pointerId!=null&&a.hasPointerCapture(t.pointerId)&&a.releasePointerCapture(t.pointerId),d(e.currentTime||0))};a.addEventListener("pointerup",M),a.addEventListener("pointercancel",M),a.addEventListener("keydown",t=>{const c=t.shiftKey?10:5;t.key==="ArrowRight"||t.key==="ArrowUp"?(t.preventDefault(),e.currentTime=m((e.currentTime||0)+c,0,o)):t.key==="ArrowLeft"||t.key==="ArrowDown"?(t.preventDefault(),e.currentTime=m((e.currentTime||0)-c,0,o)):t.key==="Home"?(t.preventDefault(),e.currentTime=0):t.key==="End"&&(t.preventDefault(),e.currentTime=o),d(e.currentTime||0)}),e.addEventListener("loadedmetadata",()=>L(e.duration)),e.addEventListener("durationchange",()=>L(e.duration)),e.addEventListener("play",()=>{T(),h(!0),k(),f=requestAnimationFrame(S)}),e.addEventListener("pause",()=>{h(!1),k(),d(e.currentTime||0)}),e.addEventListener("ended",()=>{h(!1),k(),d(o)}),e.addEventListener("timeupdate",()=>{!u&&e.paused&&d(e.currentTime||0)}),e.addEventListener("error",()=>{g.hidden=!1,h(!1)}),L(o),d(0);const x={pause:w,play:q,audio:e};return x}function U(){C(document.querySelector("#exclus-tracks"),O),C(document.querySelector("#archives-tracks"),P),R(document);const r=[...document.querySelectorAll(".track")],i=[];r.forEach(e=>{i.push(K(e,i))})}U();
