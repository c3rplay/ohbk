(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const p of s.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&i(p)}).observe(document,{childList:!0,subtree:!0});function t(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=t(n);fetch(n.href,s)}})();const E=e=>`/ohbk/${e}`,I=[{id:"sso",title:"S.S.O",artist:"OHBK",producer:"(prod. recklessboise)",src:E("audio/ohbk-sso.mp3"),duration:186,releaseDate:"Janvier",album:"C3RPLAY · Exclus"},{id:"zalea",title:"ZALÉA",artist:"OHBK",producer:"(prod. recklessboise)",src:E("audio/ohbk-zalea.mp3"),duration:144,releaseDate:"24 décembre",album:"C3RPLAY · Exclus"}],U=[{id:"trop-fucked-up",title:"TROP FUCKED UP",artist:"OHBK",producer:"(prod. YouTube)",src:E("audio/ohbk-trop-fucked-up.wav"),duration:132,downloadable:!0,downloadFilename:"OHBK - TROP FUCKED UP (prod. YouTube).wav",album:"C3RPLAY · Archives"}],N=[...I,...U],Z=Object.fromEntries(N.map(e=>[e.id,e])),j=Object.fromEntries(N.map(e=>[e.id,e.duration])),q="/ohbk/",z=[{src:new URL("cover.png?v=2",new URL(q,window.location.origin)).href,sizes:"1024x1024",type:"image/png"}];let o=null;function L(e){if(!Number.isFinite(e)||e<0)return"0:00";const a=Math.floor(e),t=Math.floor(a/60),i=a%60;return`${t}:${String(i).padStart(2,"0")}`}function y(e,a,t){return Math.min(t,Math.max(a,e))}function l(e){return String(e).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function X(e){const a=l(e.artist),t=e.producer?l(e.producer):"";return t?`${a} <span class="track-producer">${t}</span>`:a}function J(e){if(!e.downloadable)return"";const a=l(e.title),t=l(e.src),i=l(e.downloadFilename||`${e.artist} - ${e.title}.wav`);return`
          <a
            class="track-download"
            href="${t}"
            download="${i}"
            aria-label="Télécharger ${a}"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 4v10.2" />
              <path d="m8.2 10.8 3.8 3.8 3.8-3.8" />
              <path d="M5 18.5h14" />
            </svg>
          </a>`}function V(e){const a=l(e.title),i=`${l(e.artist)} - ${a}`,n=Number(e.duration)||0,s=L(n),p=e.releaseDate?l(e.releaseDate):"",S=p?`<p class="track-release">${p}</p>`:"",w=J(e);return`
    <article class="track" data-track="${l(e.id)}" data-duration="${n}">
      <div class="track-head">
        <div class="track-meta">
          <h3 class="track-title">${a}</h3>
          <p class="track-artist">${X(e)}</p>
        </div>
        <div class="track-head-aside">
          <div class="eq" aria-hidden="true">
            <span></span><span></span><span></span><span></span>
          </div>
          ${S}${w}
        </div>
      </div>

      <div class="player">
        <button
          class="play"
          type="button"
          aria-label="Lire ${i}"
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
            aria-label="Position de lecture, ${i}"
            aria-valuemin="0"
            aria-valuemax="${Math.round(n)}"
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
            <span class="time-total">${s}</span>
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
  `}function W(){return`
    <div class="archive-empty">
      <p>Bientôt disponible</p>
    </div>
  `}function K(e,a){if(e){if(!a.length){e.innerHTML=W();return}e.innerHTML=a.map(V).join("")}}function g(e,a){if("mediaSession"in navigator)try{navigator.mediaSession.setActionHandler(e,a)}catch{}}function M(e){if("mediaSession"in navigator)try{navigator.mediaSession.playbackState=e}catch{}}function G(e){return e.producer?`${e.artist} ${e.producer}`:e.artist}function Q(e){if(!(!e||!("mediaSession"in navigator)||typeof MediaMetadata>"u"))try{navigator.mediaSession.metadata=new MediaMetadata({title:e.title,artist:G(e),album:e.album,artwork:z})}catch{}}function ee(){try{g("play",()=>{o==null||o.play()}),g("pause",()=>{o==null||o.pause()}),g("seekbackward",e=>{const a=(e==null?void 0:e.seekOffset)||10;o==null||o.seekBy(-a)}),g("seekforward",e=>{const a=(e==null?void 0:e.seekOffset)||10;o==null||o.seekBy(a)})}catch{}}function te(e){const a=t=>{t.preventDefault()};e.querySelectorAll(".track, .player, .seek, audio").forEach(t=>{t.addEventListener("contextmenu",a),t.addEventListener("dragstart",a)}),e.querySelectorAll(".track-download").forEach(t=>{t.addEventListener("click",i=>{i.stopPropagation()}),t.addEventListener("pointerdown",i=>{i.stopPropagation()})}),e.querySelectorAll("audio").forEach(t=>{t.controls=!1,t.setAttribute("controlsList","nodownload noplaybackrate noremoteplayback"),t.disableRemotePlayback=!0})}function re(e,a){const t=e.querySelector("audio"),i=e.querySelector(".play"),n=e.querySelector(".seek"),s=e.querySelector(".seek-fill"),p=e.querySelector(".seek-thumb"),S=e.querySelector(".time-current"),w=e.querySelector(".time-total"),A=e.querySelector(".track-error"),k=e.dataset.track,_=Z[k],x=e.querySelector(".track-title").textContent.trim();let f=!1,h=0,d=Number(e.dataset.duration)||j[k]||0;const $=r=>{Number.isFinite(r)&&r>0&&(d=r,w.textContent=L(d),n.setAttribute("aria-valuemax",String(Math.round(d))))},u=r=>{const c=d||0,H=`${((c?y(r/c,0,1):0)*100).toFixed(3)}%`;s.style.width=H,p.style.left=H,S.textContent=L(r),n.setAttribute("aria-valuenow",String(Math.round(r))),n.setAttribute("aria-valuetext",L(r))},C=()=>{f||u(t.currentTime||0),!t.paused&&!t.ended&&(h=requestAnimationFrame(C))},T=()=>{h&&cancelAnimationFrame(h),h=0},v=r=>{e.classList.toggle("is-playing",r),i.setAttribute("aria-pressed",r?"true":"false"),i.setAttribute("aria-label",r?`Mettre en pause ${x}`:`Lire ${x}`)},D=()=>{a.forEach(r=>{r!==b&&r.pause()})},O=async()=>{D();try{await t.play(),A.hidden=!0}catch(r){r&&r.name!=="AbortError"&&(A.hidden=!1)}},R=()=>{t.pause()},Y=r=>{const c=y((t.currentTime||0)+r,0,d||0);t.currentTime=c,u(c)},B=(r,c)=>{const m=y(r,0,1)*(d||0);if(u(m),Number.isFinite(m))if(typeof t.fastSeek=="function")try{t.fastSeek(m)}catch{t.currentTime=m}else t.currentTime=m},P=r=>{const c=n.getBoundingClientRect();return c.width?y((r.clientX-c.left)/c.width,0,1):0};i.addEventListener("click",()=>{t.paused?O():R()}),n.addEventListener("pointerdown",r=>{f=!0,n.classList.add("is-dragging"),n.setPointerCapture(r.pointerId),B(P(r))}),n.addEventListener("pointermove",r=>{f&&B(P(r))});const F=r=>{f&&(f=!1,n.classList.remove("is-dragging"),r&&r.pointerId!=null&&n.hasPointerCapture(r.pointerId)&&n.releasePointerCapture(r.pointerId),u(t.currentTime||0))};n.addEventListener("pointerup",F),n.addEventListener("pointercancel",F),n.addEventListener("keydown",r=>{const c=r.shiftKey?10:5;r.key==="ArrowRight"||r.key==="ArrowUp"?(r.preventDefault(),t.currentTime=y((t.currentTime||0)+c,0,d)):r.key==="ArrowLeft"||r.key==="ArrowDown"?(r.preventDefault(),t.currentTime=y((t.currentTime||0)-c,0,d)):r.key==="Home"?(r.preventDefault(),t.currentTime=0):r.key==="End"&&(r.preventDefault(),t.currentTime=d),u(t.currentTime||0)}),t.addEventListener("loadedmetadata",()=>$(t.duration)),t.addEventListener("durationchange",()=>$(t.duration)),t.addEventListener("play",()=>{D(),o=b,Q(_),M("playing"),v(!0),T(),h=requestAnimationFrame(C)}),t.addEventListener("pause",()=>{v(!1),T(),u(t.currentTime||0),o===b&&M("paused")}),t.addEventListener("ended",()=>{v(!1),T(),u(d),o===b&&M("paused")}),t.addEventListener("timeupdate",()=>{!f&&t.paused&&u(t.currentTime||0)}),t.addEventListener("error",()=>{A.hidden=!1,v(!1)}),$(d),u(0);const b={pause:R,play:O,audio:t,seekBy:Y,trackId:k};return b}function ae(){const e=document.querySelector(".artist-mark img"),a=document.querySelector(".label-logo");e&&(e.src=`${q}logos/ohbk-white.png`),a&&(a.src=`${q}logos/c3rplay-white.png`)}function ne(e,a){return a?e.map(t=>({...t,releaseDate:void 0,downloadable:!1})):e}function ie(){const e=document.body.dataset.page==="prive";ae(),K(document.querySelector(e?"#prive-tracks":"#exclus-tracks"),ne(I,e)),e||K(document.querySelector("#archives-tracks"),U),te(document),ee();const a=[...document.querySelectorAll(".track")],t=[];a.forEach(i=>{t.push(re(i,t))})}ie();
