(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const p of i.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&s(p)}).observe(document,{childList:!0,subtree:!0});function t(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(a){if(a.ep)return;a.ep=!0;const i=t(a);fetch(a.href,i)}})();const K=[{id:"sso",title:"S.S.O",artist:"OHBK",producer:"(prod. recklessboise)",src:"/ohbk/audio/ohbk-sso.mp3",duration:186,releaseDate:"Janvier",album:"C3RPLAY · Exclus"},{id:"zalea",title:"ZALÉA",artist:"OHBK",producer:"(prod. recklessboise)",src:"/ohbk/audio/ohbk-zalea.mp3",duration:144,releaseDate:"24 décembre",album:"C3RPLAY · Exclus"}],F=[{id:"jigsaw",title:"JIGSAW",artist:"OHBK",producer:"(prod. recklessboise)",src:"/ohbk/audio/ohbk-jigsaw.wav",duration:117,downloadable:!0,downloadFilename:"OHBK - JIGSAW (prod. recklessboise).wav",album:"C3RPLAY · Archives"}],P=[...K,...F],j=Object.fromEntries(P.map(e=>[e.id,e])),U=Object.fromEntries(P.map(e=>[e.id,e.duration])),Y="OHBK (prod. recklessboise)",Z=[{src:new URL("cover.png?v=2",document.baseURI).href,sizes:"1024x1024",type:"image/png"}];let c=null;function k(e){if(!Number.isFinite(e)||e<0)return"0:00";const n=Math.floor(e),t=Math.floor(n/60),s=n%60;return`${t}:${String(s).padStart(2,"0")}`}function h(e,n,t){return Math.min(t,Math.max(n,e))}function l(e){return String(e).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function z(e){const n=l(e.artist),t=e.producer?l(e.producer):"";return t?`${n} <span class="track-producer">${t}</span>`:n}function J(e){if(!e.downloadable)return"";const n=l(e.title),t=l(e.src),s=l(e.downloadFilename||`${e.artist} - ${e.title}.wav`);return`
          <a
            class="track-download"
            href="${t}"
            download="${s}"
            aria-label="Télécharger ${n}"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 4v10.2" />
              <path d="m8.2 10.8 3.8 3.8 3.8-3.8" />
              <path d="M5 18.5h14" />
            </svg>
          </a>`}function W(e){const n=l(e.title),s=`${l(e.artist)} - ${n}`,a=Number(e.duration)||0,i=k(a),p=e.releaseDate?l(e.releaseDate):"",A=p?`<p class="track-release">${p}</p>`:"",L=J(e);return`
    <article class="track" data-track="${l(e.id)}" data-duration="${a}">
      <div class="track-head">
        <div class="track-meta">
          <h3 class="track-title">${n}</h3>
          <p class="track-artist">${z(e)}</p>
        </div>
        <div class="track-head-aside">
          <div class="eq" aria-hidden="true">
            <span></span><span></span><span></span><span></span>
          </div>
          ${A}${L}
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
            <span class="time-total">${i}</span>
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
        src="${l(e.src)}"
      ></audio>
    </article>
  `}function G(){return`
    <div class="archive-empty">
      <p>Bientôt disponible</p>
    </div>
  `}function H(e,n){if(e){if(!n.length){e.innerHTML=G();return}e.innerHTML=n.map(W).join("")}}function S(e,n){if("mediaSession"in navigator)try{navigator.mediaSession.setActionHandler(e,n)}catch{}}function E(e){if("mediaSession"in navigator)try{navigator.mediaSession.playbackState=e}catch{}}function X(e){if(!(!e||!("mediaSession"in navigator)||typeof MediaMetadata>"u"))try{navigator.mediaSession.metadata=new MediaMetadata({title:e.title,artist:Y,album:e.album,artwork:Z})}catch{}}function V(){try{S("play",()=>{c==null||c.play()}),S("pause",()=>{c==null||c.pause()}),S("seekbackward",e=>{const n=(e==null?void 0:e.seekOffset)||10;c==null||c.seekBy(-n)}),S("seekforward",e=>{const n=(e==null?void 0:e.seekOffset)||10;c==null||c.seekBy(n)})}catch{}}function Q(e){const n=t=>{t.preventDefault()};e.querySelectorAll(".track, .player, .seek, audio").forEach(t=>{t.addEventListener("contextmenu",n),t.addEventListener("dragstart",n)}),e.querySelectorAll(".track-download").forEach(t=>{t.addEventListener("click",s=>{s.stopPropagation()}),t.addEventListener("pointerdown",s=>{s.stopPropagation()})}),e.querySelectorAll("audio").forEach(t=>{t.controls=!1,t.setAttribute("controlsList","nodownload noplaybackrate noremoteplayback"),t.disableRemotePlayback=!0})}function ee(e,n){const t=e.querySelector("audio"),s=e.querySelector(".play"),a=e.querySelector(".seek"),i=e.querySelector(".seek-fill"),p=e.querySelector(".seek-thumb"),A=e.querySelector(".time-current"),L=e.querySelector(".time-total"),w=e.querySelector(".track-error"),v=e.dataset.track,N=j[v],$=e.querySelector(".track-title").textContent.trim();let f=!1,y=0,d=Number(e.dataset.duration)||U[v]||0;const M=r=>{if(Number.isFinite(r)&&r>0){d=r;const o=v==="jigsaw"?Math.round(d):d;L.textContent=k(o),a.setAttribute("aria-valuemax",String(Math.round(d)))}},u=r=>{const o=d||0,I=`${((o?h(r/o,0,1):0)*100).toFixed(3)}%`;i.style.width=I,p.style.left=I,A.textContent=k(r),a.setAttribute("aria-valuenow",String(Math.round(r))),a.setAttribute("aria-valuetext",k(r))},q=()=>{f||u(t.currentTime||0),!t.paused&&!t.ended&&(y=requestAnimationFrame(q))},T=()=>{y&&cancelAnimationFrame(y),y=0},g=r=>{e.classList.toggle("is-playing",r),s.setAttribute("aria-pressed",r?"true":"false"),s.setAttribute("aria-label",r?`Mettre en pause ${$}`:`Lire ${$}`)},x=()=>{n.forEach(r=>{r!==b&&r.pause()})},O=async()=>{x();try{await t.play(),w.hidden=!0}catch(r){r&&r.name!=="AbortError"&&(w.hidden=!1)}},C=()=>{t.pause()},_=r=>{const o=h((t.currentTime||0)+r,0,d||0);t.currentTime=o,u(o)},D=(r,o)=>{const m=h(r,0,1)*(d||0);if(u(m),Number.isFinite(m))if(typeof t.fastSeek=="function")try{t.fastSeek(m)}catch{t.currentTime=m}else t.currentTime=m},R=r=>{const o=a.getBoundingClientRect();return o.width?h((r.clientX-o.left)/o.width,0,1):0};s.addEventListener("click",()=>{t.paused?O():C()}),a.addEventListener("pointerdown",r=>{f=!0,a.classList.add("is-dragging"),a.setPointerCapture(r.pointerId),D(R(r))}),a.addEventListener("pointermove",r=>{f&&D(R(r))});const B=r=>{f&&(f=!1,a.classList.remove("is-dragging"),r&&r.pointerId!=null&&a.hasPointerCapture(r.pointerId)&&a.releasePointerCapture(r.pointerId),u(t.currentTime||0))};a.addEventListener("pointerup",B),a.addEventListener("pointercancel",B),a.addEventListener("keydown",r=>{const o=r.shiftKey?10:5;r.key==="ArrowRight"||r.key==="ArrowUp"?(r.preventDefault(),t.currentTime=h((t.currentTime||0)+o,0,d)):r.key==="ArrowLeft"||r.key==="ArrowDown"?(r.preventDefault(),t.currentTime=h((t.currentTime||0)-o,0,d)):r.key==="Home"?(r.preventDefault(),t.currentTime=0):r.key==="End"&&(r.preventDefault(),t.currentTime=d),u(t.currentTime||0)}),t.addEventListener("loadedmetadata",()=>M(t.duration)),t.addEventListener("durationchange",()=>M(t.duration)),t.addEventListener("play",()=>{x(),c=b,X(N),E("playing"),g(!0),T(),y=requestAnimationFrame(q)}),t.addEventListener("pause",()=>{g(!1),T(),u(t.currentTime||0),c===b&&E("paused")}),t.addEventListener("ended",()=>{g(!1),T(),u(d),c===b&&E("paused")}),t.addEventListener("timeupdate",()=>{!f&&t.paused&&u(t.currentTime||0)}),t.addEventListener("error",()=>{w.hidden=!1,g(!1)}),M(d),u(0);const b={pause:C,play:O,audio:t,seekBy:_,trackId:v};return b}function te(){H(document.querySelector("#exclus-tracks"),K),H(document.querySelector("#archives-tracks"),F),Q(document),V();const e=[...document.querySelectorAll(".track")],n=[];e.forEach(t=>{n.push(ee(t,n))})}te();
