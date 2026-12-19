(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const p of s.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&i(p)}).observe(document,{childList:!0,subtree:!0});function t(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(a){if(a.ep)return;a.ep=!0;const s=t(a);fetch(a.href,s)}})();const H=[{id:"sso",title:"S.S.O",artist:"OHBK",producer:"(prod. recklessboise)",src:"/ohbk/audio/ohbk-sso.mp3",duration:186,releaseDate:"Janvier",album:"C3RPLAY · Exclus"},{id:"zalea",title:"ZALÉA",artist:"OHBK",producer:"(prod. recklessboise)",src:"/ohbk/audio/ohbk-zalea.mp3",duration:144,releaseDate:"24 décembre",album:"C3RPLAY · Exclus"}],K=[{id:"trop-fucked-up",title:"TROP FUCKED UP",artist:"OHBK",producer:"(prod. YouTube)",src:"/ohbk/audio/ohbk-trop-fucked-up.wav",duration:132,downloadable:!0,downloadFilename:"OHBK - TROP FUCKED UP (prod. YouTube).wav",album:"C3RPLAY · Archives"}],I=[...H,...K],_=Object.fromEntries(I.map(e=>[e.id,e])),Y=Object.fromEntries(I.map(e=>[e.id,e.duration])),Z=[{src:new URL("cover.png?v=2",document.baseURI).href,sizes:"1024x1024",type:"image/png"}];let o=null;function L(e){if(!Number.isFinite(e)||e<0)return"0:00";const n=Math.floor(e),t=Math.floor(n/60),i=n%60;return`${t}:${String(i).padStart(2,"0")}`}function h(e,n,t){return Math.min(t,Math.max(n,e))}function l(e){return String(e).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function j(e){const n=l(e.artist),t=e.producer?l(e.producer):"";return t?`${n} <span class="track-producer">${t}</span>`:n}function z(e){if(!e.downloadable)return"";const n=l(e.title),t=l(e.src),i=l(e.downloadFilename||`${e.artist} - ${e.title}.wav`);return`
          <a
            class="track-download"
            href="${t}"
            download="${i}"
            aria-label="Télécharger ${n}"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 4v10.2" />
              <path d="m8.2 10.8 3.8 3.8 3.8-3.8" />
              <path d="M5 18.5h14" />
            </svg>
          </a>`}function X(e){const n=l(e.title),i=`${l(e.artist)} - ${n}`,a=Number(e.duration)||0,s=L(a),p=e.releaseDate?l(e.releaseDate):"",S=p?`<p class="track-release">${p}</p>`:"",A=z(e);return`
    <article class="track" data-track="${l(e.id)}" data-duration="${a}">
      <div class="track-head">
        <div class="track-meta">
          <h3 class="track-title">${n}</h3>
          <p class="track-artist">${j(e)}</p>
        </div>
        <div class="track-head-aside">
          <div class="eq" aria-hidden="true">
            <span></span><span></span><span></span><span></span>
          </div>
          ${S}${A}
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
  `}function J(){return`
    <div class="archive-empty">
      <p>Bientôt disponible</p>
    </div>
  `}function F(e,n){if(e){if(!n.length){e.innerHTML=J();return}e.innerHTML=n.map(X).join("")}}function g(e,n){if("mediaSession"in navigator)try{navigator.mediaSession.setActionHandler(e,n)}catch{}}function $(e){if("mediaSession"in navigator)try{navigator.mediaSession.playbackState=e}catch{}}function V(e){return e.producer?`${e.artist} ${e.producer}`:e.artist}function W(e){if(!(!e||!("mediaSession"in navigator)||typeof MediaMetadata>"u"))try{navigator.mediaSession.metadata=new MediaMetadata({title:e.title,artist:V(e),album:e.album,artwork:Z})}catch{}}function G(){try{g("play",()=>{o==null||o.play()}),g("pause",()=>{o==null||o.pause()}),g("seekbackward",e=>{const n=(e==null?void 0:e.seekOffset)||10;o==null||o.seekBy(-n)}),g("seekforward",e=>{const n=(e==null?void 0:e.seekOffset)||10;o==null||o.seekBy(n)})}catch{}}function Q(e){const n=t=>{t.preventDefault()};e.querySelectorAll(".track, .player, .seek, audio").forEach(t=>{t.addEventListener("contextmenu",n),t.addEventListener("dragstart",n)}),e.querySelectorAll(".track-download").forEach(t=>{t.addEventListener("click",i=>{i.stopPropagation()}),t.addEventListener("pointerdown",i=>{i.stopPropagation()})}),e.querySelectorAll("audio").forEach(t=>{t.controls=!1,t.setAttribute("controlsList","nodownload noplaybackrate noremoteplayback"),t.disableRemotePlayback=!0})}function ee(e,n){const t=e.querySelector("audio"),i=e.querySelector(".play"),a=e.querySelector(".seek"),s=e.querySelector(".seek-fill"),p=e.querySelector(".seek-thumb"),S=e.querySelector(".time-current"),A=e.querySelector(".time-total"),k=e.querySelector(".track-error"),w=e.dataset.track,U=_[w],E=e.querySelector(".track-title").textContent.trim();let f=!1,y=0,d=Number(e.dataset.duration)||Y[w]||0;const T=r=>{Number.isFinite(r)&&r>0&&(d=r,A.textContent=L(d),a.setAttribute("aria-valuemax",String(Math.round(d))))},u=r=>{const c=d||0,P=`${((c?h(r/c,0,1):0)*100).toFixed(3)}%`;s.style.width=P,p.style.left=P,S.textContent=L(r),a.setAttribute("aria-valuenow",String(Math.round(r))),a.setAttribute("aria-valuetext",L(r))},q=()=>{f||u(t.currentTime||0),!t.paused&&!t.ended&&(y=requestAnimationFrame(q))},M=()=>{y&&cancelAnimationFrame(y),y=0},v=r=>{e.classList.toggle("is-playing",r),i.setAttribute("aria-pressed",r?"true":"false"),i.setAttribute("aria-label",r?`Mettre en pause ${E}`:`Lire ${E}`)},x=()=>{n.forEach(r=>{r!==b&&r.pause()})},C=async()=>{x();try{await t.play(),k.hidden=!0}catch(r){r&&r.name!=="AbortError"&&(k.hidden=!1)}},O=()=>{t.pause()},N=r=>{const c=h((t.currentTime||0)+r,0,d||0);t.currentTime=c,u(c)},D=(r,c)=>{const m=h(r,0,1)*(d||0);if(u(m),Number.isFinite(m))if(typeof t.fastSeek=="function")try{t.fastSeek(m)}catch{t.currentTime=m}else t.currentTime=m},R=r=>{const c=a.getBoundingClientRect();return c.width?h((r.clientX-c.left)/c.width,0,1):0};i.addEventListener("click",()=>{t.paused?C():O()}),a.addEventListener("pointerdown",r=>{f=!0,a.classList.add("is-dragging"),a.setPointerCapture(r.pointerId),D(R(r))}),a.addEventListener("pointermove",r=>{f&&D(R(r))});const B=r=>{f&&(f=!1,a.classList.remove("is-dragging"),r&&r.pointerId!=null&&a.hasPointerCapture(r.pointerId)&&a.releasePointerCapture(r.pointerId),u(t.currentTime||0))};a.addEventListener("pointerup",B),a.addEventListener("pointercancel",B),a.addEventListener("keydown",r=>{const c=r.shiftKey?10:5;r.key==="ArrowRight"||r.key==="ArrowUp"?(r.preventDefault(),t.currentTime=h((t.currentTime||0)+c,0,d)):r.key==="ArrowLeft"||r.key==="ArrowDown"?(r.preventDefault(),t.currentTime=h((t.currentTime||0)-c,0,d)):r.key==="Home"?(r.preventDefault(),t.currentTime=0):r.key==="End"&&(r.preventDefault(),t.currentTime=d),u(t.currentTime||0)}),t.addEventListener("loadedmetadata",()=>T(t.duration)),t.addEventListener("durationchange",()=>T(t.duration)),t.addEventListener("play",()=>{x(),o=b,W(U),$("playing"),v(!0),M(),y=requestAnimationFrame(q)}),t.addEventListener("pause",()=>{v(!1),M(),u(t.currentTime||0),o===b&&$("paused")}),t.addEventListener("ended",()=>{v(!1),M(),u(d),o===b&&$("paused")}),t.addEventListener("timeupdate",()=>{!f&&t.paused&&u(t.currentTime||0)}),t.addEventListener("error",()=>{k.hidden=!1,v(!1)}),T(d),u(0);const b={pause:O,play:C,audio:t,seekBy:N,trackId:w};return b}function te(){F(document.querySelector("#exclus-tracks"),H),F(document.querySelector("#archives-tracks"),K),Q(document),G();const e=[...document.querySelectorAll(".track")],n=[];e.forEach(t=>{n.push(ee(t,n))})}te();
