(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const d of i.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function t(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(a){if(a.ep)return;a.ep=!0;const i=t(a);fetch(a.href,i)}})();const D=e=>`/ohbk/${e}`,j=[{id:"sso",title:"S.S.O",artist:"OHBK",producer:"(prod. recklessboise)",src:D("audio/ohbk-sso.mp3"),duration:186,releaseDate:"Janvier",album:"C3RPLAY · Exclus"},{id:"zalea",title:"ZALÉA",artist:"OHBK",producer:"(prod. recklessboise)",src:D("audio/ohbk-zalea.mp3"),duration:144,releaseDate:"24 décembre",album:"C3RPLAY · Exclus"}],z=[{id:"trop-fucked-up",title:"TROP FUCKED UP",artist:"OHBK",producer:"(prod. YouTube)",src:D("audio/ohbk-trop-fucked-up.wav"),duration:132,downloadable:!0,downloadFilename:"OHBK - TROP FUCKED UP (prod. YouTube).wav",album:"C3RPLAY · Archives"}],X=[...j,...z],J=Object.fromEntries(X.map(e=>[e.id,e])),W=Object.fromEntries(X.map(e=>[e.id,e.duration])),O="/ohbk/",S=document.body.dataset.page==="prive",G=[{src:new URL("cover.png?v=2",new URL(O,window.location.origin)).href,sizes:"1024x1024",type:"image/png"}];let o=null;function R(e,n){var t;try{typeof window<"u"&&typeof((t=window.umami)==null?void 0:t.track)=="function"&&window.umami.track(e,n)}catch{}}function A(e){if(!Number.isFinite(e)||e<0)return"0:00";const n=Math.floor(e),t=Math.floor(n/60),s=n%60;return`${t}:${String(s).padStart(2,"0")}`}function h(e,n,t){return Math.min(t,Math.max(n,e))}function u(e){return String(e).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Q(e){const n=u(e.artist),t=e.producer?u(e.producer):"";return t?`${n} <span class="track-producer">${t}</span>`:n}function ee(e){if(!e.downloadable)return"";const n=u(e.title),t=u(e.src),s=u(e.downloadFilename||`${e.artist} - ${e.title}.wav`);return`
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
          </a>`}function te(e){const n=u(e.title),s=`${u(e.artist)} - ${n}`,a=Number(e.duration)||0,i=A(a),d=e.releaseDate?u(e.releaseDate):"",f=d?`<p class="track-release">${d}</p>`:"",T=ee(e);return`
    <article class="track" data-track="${u(e.id)}" data-duration="${a}">
      <div class="track-head">
        <div class="track-meta">
          <h3 class="track-title">${n}</h3>
          <p class="track-artist">${Q(e)}</p>
        </div>
        <div class="track-head-aside">
          <div class="eq" aria-hidden="true">
            <span></span><span></span><span></span><span></span>
          </div>
          ${f}${T}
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
        src="${u(e.src)}"
      ></audio>
    </article>
  `}function re(){return`
    <div class="archive-empty">
      <p>Bientôt disponible</p>
    </div>
  `}function Z(e,n){if(e){if(!n.length){e.innerHTML=re();return}e.innerHTML=n.map(te).join("")}}function L(e,n){if("mediaSession"in navigator)try{navigator.mediaSession.setActionHandler(e,n)}catch{}}function C(e){if("mediaSession"in navigator)try{navigator.mediaSession.playbackState=e}catch{}}function ae(e){return e.producer?`${e.artist} ${e.producer}`:e.artist}function ne(e){if(!(!e||!("mediaSession"in navigator)||typeof MediaMetadata>"u"))try{navigator.mediaSession.metadata=new MediaMetadata({title:e.title,artist:ae(e),album:e.album,artwork:G})}catch{}}function ie(){try{L("play",()=>{o==null||o.play()}),L("pause",()=>{o==null||o.pause()}),L("seekbackward",e=>{const n=(e==null?void 0:e.seekOffset)||10;o==null||o.seekBy(-n)}),L("seekforward",e=>{const n=(e==null?void 0:e.seekOffset)||10;o==null||o.seekBy(n)})}catch{}}function se(e){const n=t=>{t.preventDefault()};e.querySelectorAll(".track, .player, .seek, audio").forEach(t=>{t.addEventListener("contextmenu",n),t.addEventListener("dragstart",n)}),e.querySelectorAll(".track-download").forEach(t=>{t.addEventListener("click",s=>{var f;s.stopPropagation();const a=t.closest(".track"),i=J[a==null?void 0:a.dataset.track],d=(i==null?void 0:i.title)||((f=a==null?void 0:a.querySelector(".track-title"))==null?void 0:f.textContent.trim());d&&R("download",{track:d})}),t.addEventListener("pointerdown",s=>{s.stopPropagation()})}),e.querySelectorAll("audio").forEach(t=>{t.controls=!1,t.setAttribute("controlsList","nodownload noplaybackrate noremoteplayback"),t.disableRemotePlayback=!0})}function oe(e,n){const t=e.querySelector("audio"),s=e.querySelector(".play"),a=e.querySelector(".seek"),i=e.querySelector(".seek-fill"),d=e.querySelector(".seek-thumb"),f=e.querySelector(".time-current"),T=e.querySelector(".time-total"),$=e.querySelector(".track-error"),M=e.dataset.track,g=J[M],E=e.querySelector(".track-title").textContent.trim();let m=!1,v=0,w=!1,l=Number(e.dataset.duration)||W[M]||0;const B=(g==null?void 0:g.title)||E,P=S?"prive":"main",q=r=>{Number.isFinite(r)&&r>0&&(l=r,T.textContent=A(l),a.setAttribute("aria-valuemax",String(Math.round(l))))},p=r=>{const c=l||0,Y=`${((c?h(r/c,0,1):0)*100).toFixed(3)}%`;i.style.width=Y,d.style.left=Y,f.textContent=A(r),a.setAttribute("aria-valuenow",String(Math.round(r))),a.setAttribute("aria-valuetext",A(r))},F=()=>{m||p(t.currentTime||0),!t.paused&&!t.ended&&(v=requestAnimationFrame(F))},x=()=>{v&&cancelAnimationFrame(v),v=0},k=r=>{e.classList.toggle("is-playing",r),s.setAttribute("aria-pressed",r?"true":"false"),s.setAttribute("aria-label",r?`Mettre en pause ${E}`:`Lire ${E}`)},H=()=>{n.forEach(r=>{r!==b&&r.pause()})},K=async()=>{H();try{await t.play(),$.hidden=!0}catch(r){r&&r.name!=="AbortError"&&($.hidden=!1)}},I=()=>{t.pause()},V=r=>{const c=h((t.currentTime||0)+r,0,l||0);t.currentTime=c,p(c)},U=(r,c)=>{const y=h(r,0,1)*(l||0);if(p(y),Number.isFinite(y))if(typeof t.fastSeek=="function")try{t.fastSeek(y)}catch{t.currentTime=y}else t.currentTime=y},N=r=>{const c=a.getBoundingClientRect();return c.width?h((r.clientX-c.left)/c.width,0,1):0};s.addEventListener("click",()=>{t.paused?K():I()}),a.addEventListener("pointerdown",r=>{m=!0,a.classList.add("is-dragging"),a.setPointerCapture(r.pointerId),U(N(r))}),a.addEventListener("pointermove",r=>{m&&U(N(r))});const _=r=>{m&&(m=!1,a.classList.remove("is-dragging"),r&&r.pointerId!=null&&a.hasPointerCapture(r.pointerId)&&a.releasePointerCapture(r.pointerId),p(t.currentTime||0))};a.addEventListener("pointerup",_),a.addEventListener("pointercancel",_),a.addEventListener("keydown",r=>{const c=r.shiftKey?10:5;r.key==="ArrowRight"||r.key==="ArrowUp"?(r.preventDefault(),t.currentTime=h((t.currentTime||0)+c,0,l)):r.key==="ArrowLeft"||r.key==="ArrowDown"?(r.preventDefault(),t.currentTime=h((t.currentTime||0)-c,0,l)):r.key==="Home"?(r.preventDefault(),t.currentTime=0):r.key==="End"&&(r.preventDefault(),t.currentTime=l),p(t.currentTime||0)}),t.addEventListener("loadedmetadata",()=>q(t.duration)),t.addEventListener("durationchange",()=>q(t.duration)),t.addEventListener("play",()=>{H(),o=b,ne(g),C("playing"),k(!0),x(),v=requestAnimationFrame(F),w||(w=!0,R("play",{track:B,page:P}))}),t.addEventListener("pause",()=>{k(!1),x(),p(t.currentTime||0),o===b&&C("paused")}),t.addEventListener("ended",()=>{k(!1),x(),p(l),o===b&&C("paused"),R("complete",{track:B,page:P}),w=!1}),t.addEventListener("seeked",()=>{(t.currentTime||0)<=.05&&(w=!1)}),t.addEventListener("timeupdate",()=>{!m&&t.paused&&p(t.currentTime||0)}),t.addEventListener("error",()=>{$.hidden=!1,k(!1)}),q(l),p(0);const b={pause:I,play:K,audio:t,seekBy:V,trackId:M};return b}function ce(){const e=document.querySelector(".artist-mark img"),n=document.querySelector(".label-logo");e&&(e.src=`${O}logos/ohbk-white.png`),n&&(n.src=`${O}logos/c3rplay-white.png`)}function de(e,n){return n?e.map(t=>({...t,releaseDate:void 0,downloadable:!1})):e}function le(){ce(),Z(document.querySelector(S?"#prive-tracks":"#exclus-tracks"),de(j,S)),S||Z(document.querySelector("#archives-tracks"),z),se(document),ie();const e=[...document.querySelectorAll(".track")],n=[];e.forEach(t=>{n.push(oe(t,n))})}le();
