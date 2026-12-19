(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const n of a)if(n.type==="childList")for(const d of n.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function e(a){const n={};return a.integrity&&(n.integrity=a.integrity),a.referrerPolicy&&(n.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?n.credentials="include":a.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function s(a){if(a.ep)return;a.ep=!0;const n=e(a);fetch(a.href,n)}})();const B=[{id:"sso",title:"S.S.O",artist:"OHBK",producer:"(prod. recklessboise)",src:"/ohbk/audio/ohbk-sso.mp3",duration:186,releaseDate:"Janvier"},{id:"zalea",title:"ZALÉA",artist:"OHBK",producer:"(prod. recklessboise)",src:"/ohbk/audio/ohbk-zalea.mp3",duration:144,releaseDate:"24 décembre"}],F=[{id:"jigsaw",title:"JIGSAW",artist:"OHBK",producer:"(prod. recklessboise)",src:"/ohbk/audio/ohbk-jigsaw.wav",duration:117,downloadable:!0,downloadFilename:"OHBK - JIGSAW (prod. recklessboise).wav"}],I=Object.fromEntries([...B,...F].map(t=>[t.id,t.duration]));function v(t){if(!Number.isFinite(t)||t<0)return"0:00";const i=Math.floor(t),e=Math.floor(i/60),s=i%60;return`${e}:${String(s).padStart(2,"0")}`}function h(t,i,e){return Math.min(e,Math.max(i,t))}function c(t){return String(t).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function H(t){const i=c(t.artist),e=t.producer?c(t.producer):"";return e?`${i} <span class="track-producer">${e}</span>`:i}function K(t){if(!t.downloadable)return"";const i=c(t.title),e=c(t.src),s=c(t.downloadFilename||`${t.artist} - ${t.title}.wav`);return`
          <a
            class="track-download"
            href="${e}"
            download="${s}"
            aria-label="Télécharger ${i}"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 4v10.2" />
              <path d="m8.2 10.8 3.8 3.8 3.8-3.8" />
              <path d="M5 18.5h14" />
            </svg>
          </a>`}function N(t){const i=c(t.title),s=`${c(t.artist)} - ${i}`,a=Number(t.duration)||0,n=v(a),d=t.releaseDate?c(t.releaseDate):"",b=d?`<p class="track-release">${d}</p>`:"",g=K(t);return`
    <article class="track" data-track="${c(t.id)}" data-duration="${a}">
      <div class="track-head">
        <div class="track-meta">
          <h3 class="track-title">${i}</h3>
          <p class="track-artist">${H(t)}</p>
        </div>
        <div class="track-head-aside">
          <div class="eq" aria-hidden="true">
            <span></span><span></span><span></span><span></span>
          </div>
          ${b}${g}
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
        src="${c(t.src)}"
      ></audio>
    </article>
  `}function R(){return`
    <div class="archive-empty">
      <p>Bientôt disponible</p>
    </div>
  `}function C(t,i){if(t){if(!i.length){t.innerHTML=R();return}t.innerHTML=i.map(N).join("")}}function j(t){const i=e=>{e.preventDefault()};t.querySelectorAll(".track, .player, .seek, audio").forEach(e=>{e.addEventListener("contextmenu",i),e.addEventListener("dragstart",i)}),t.querySelectorAll(".track-download").forEach(e=>{e.addEventListener("click",s=>{s.stopPropagation()}),e.addEventListener("pointerdown",s=>{s.stopPropagation()})}),t.querySelectorAll("audio").forEach(e=>{e.controls=!1,e.setAttribute("controlsList","nodownload noplaybackrate noremoteplayback"),e.disableRemotePlayback=!0})}function U(t,i){const e=t.querySelector("audio"),s=t.querySelector(".play"),a=t.querySelector(".seek"),n=t.querySelector(".seek-fill"),d=t.querySelector(".seek-thumb"),b=t.querySelector(".time-current"),g=t.querySelector(".time-total"),L=t.querySelector(".track-error"),A=t.dataset.track,S=t.querySelector(".track-title").textContent.trim();let p=!1,m=0,l=Number(t.dataset.duration)||I[A]||0;const w=r=>{if(Number.isFinite(r)&&r>0){l=r;const o=A==="jigsaw"?Math.round(l):l;g.textContent=v(o),a.setAttribute("aria-valuemax",String(Math.round(l)))}},u=r=>{const o=l||0,P=`${((o?h(r/o,0,1):0)*100).toFixed(3)}%`;n.style.width=P,d.style.left=P,b.textContent=v(r),a.setAttribute("aria-valuenow",String(Math.round(r))),a.setAttribute("aria-valuetext",v(r))},$=()=>{p||u(e.currentTime||0),!e.paused&&!e.ended&&(m=requestAnimationFrame($))},k=()=>{m&&cancelAnimationFrame(m),m=0},y=r=>{t.classList.toggle("is-playing",r),s.setAttribute("aria-pressed",r?"true":"false"),s.setAttribute("aria-label",r?`Mettre en pause ${S}`:`Lire ${S}`)},T=()=>{i.forEach(r=>{r!==O&&r.pause()})},E=async()=>{T();try{await e.play(),L.hidden=!0}catch(r){r&&r.name!=="AbortError"&&(L.hidden=!1)}},M=()=>{e.pause()},q=(r,o)=>{const f=h(r,0,1)*(l||0);if(u(f),Number.isFinite(f))if(typeof e.fastSeek=="function")try{e.fastSeek(f)}catch{e.currentTime=f}else e.currentTime=f},x=r=>{const o=a.getBoundingClientRect();return o.width?h((r.clientX-o.left)/o.width,0,1):0};s.addEventListener("click",()=>{e.paused?E():M()}),a.addEventListener("pointerdown",r=>{p=!0,a.classList.add("is-dragging"),a.setPointerCapture(r.pointerId),q(x(r))}),a.addEventListener("pointermove",r=>{p&&q(x(r))});const D=r=>{p&&(p=!1,a.classList.remove("is-dragging"),r&&r.pointerId!=null&&a.hasPointerCapture(r.pointerId)&&a.releasePointerCapture(r.pointerId),u(e.currentTime||0))};a.addEventListener("pointerup",D),a.addEventListener("pointercancel",D),a.addEventListener("keydown",r=>{const o=r.shiftKey?10:5;r.key==="ArrowRight"||r.key==="ArrowUp"?(r.preventDefault(),e.currentTime=h((e.currentTime||0)+o,0,l)):r.key==="ArrowLeft"||r.key==="ArrowDown"?(r.preventDefault(),e.currentTime=h((e.currentTime||0)-o,0,l)):r.key==="Home"?(r.preventDefault(),e.currentTime=0):r.key==="End"&&(r.preventDefault(),e.currentTime=l),u(e.currentTime||0)}),e.addEventListener("loadedmetadata",()=>w(e.duration)),e.addEventListener("durationchange",()=>w(e.duration)),e.addEventListener("play",()=>{T(),y(!0),k(),m=requestAnimationFrame($)}),e.addEventListener("pause",()=>{y(!1),k(),u(e.currentTime||0)}),e.addEventListener("ended",()=>{y(!1),k(),u(l)}),e.addEventListener("timeupdate",()=>{!p&&e.paused&&u(e.currentTime||0)}),e.addEventListener("error",()=>{L.hidden=!1,y(!1)}),w(l),u(0);const O={pause:M,play:E,audio:e};return O}function Z(){C(document.querySelector("#exclus-tracks"),B),C(document.querySelector("#archives-tracks"),F),j(document);const t=[...document.querySelectorAll(".track")],i=[];t.forEach(e=>{i.push(U(e,i))})}Z();
