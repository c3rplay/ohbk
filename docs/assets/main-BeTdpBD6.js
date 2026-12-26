(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const d of i.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function t(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(a){if(a.ep)return;a.ep=!0;const i=t(a);fetch(a.href,i)}})();const D=e=>`/ohbk/${e}`,X={id:"sso",title:"S.S.O",artist:"OHBK",producer:"(prod. recklessboise)",src:D("audio/ohbk-sso.mp3"),duration:186,releaseDate:"Janvier",album:"C3RPLAY · Exclus"},z={id:"house-party",title:"HOUSE PARTY",artist:"OHBK",producer:"(prod. recklessboise)",src:D("audio/ohbk-house-party.mp3"),duration:180,album:"C3RPLAY · Exclus"},J=[X],W=[X,z],G=[z],Q=[{id:"trop-fucked-up",title:"TROP FUCKED UP",artist:"OHBK",producer:"(prod. YouTube)",src:D("audio/ohbk-trop-fucked-up.wav"),duration:132,downloadable:!0,downloadFilename:"OHBK - TROP FUCKED UP (prod. YouTube).wav",album:"C3RPLAY · Archives"}],ee=[...J,...W,...G,...Q],te=Object.fromEntries(ee.map(e=>[e.id,e])),ne=Object.fromEntries(ee.map(e=>[e.id,e.duration])),P="/ohbk/",re=document.body.dataset.page,L=re==="prive",T=re==="house-party",Z=L||T,ie=[{src:new URL("cover.png?v=2",new URL(P,window.location.origin)).href,sizes:"1024x1024",type:"image/png"}];let o=null;function x(e,n){var t;try{typeof window<"u"&&typeof((t=window.umami)==null?void 0:t.track)=="function"&&window.umami.track(e,n)}catch{}}function A(e){if(!Number.isFinite(e)||e<0)return"0:00";const n=Math.floor(e),t=Math.floor(n/60),s=n%60;return`${t}:${String(s).padStart(2,"0")}`}function h(e,n,t){return Math.min(t,Math.max(n,e))}function u(e){return String(e).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function se(e){const n=u(e.artist),t=e.producer?u(e.producer):"";return t?`${n} <span class="track-producer">${t}</span>`:n}function oe(e){if(!e.downloadable)return"";const n=u(e.title),t=u(e.src),s=u(e.downloadFilename||`${e.artist} - ${e.title}.wav`);return`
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
          </a>`}function ce(e){const n=u(e.title),s=`${u(e.artist)} - ${n}`,a=Number(e.duration)||0,i=A(a),d=e.releaseDate?u(e.releaseDate):"",f=d?`<p class="track-release">${d}</p>`:"",$=oe(e);return`
    <article class="track" data-track="${u(e.id)}" data-duration="${a}">
      <div class="track-head">
        <div class="track-meta">
          <h3 class="track-title">${n}</h3>
          <p class="track-artist">${se(e)}</p>
        </div>
        <div class="track-head-aside">
          <div class="eq" aria-hidden="true">
            <span></span><span></span><span></span><span></span>
          </div>
          ${f}${$}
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
  `}function de(){return`
    <div class="archive-empty">
      <p>Bientôt disponible</p>
    </div>
  `}function V(e,n){if(e){if(!n.length){e.innerHTML=de();return}e.innerHTML=n.map(ce).join("")}}function w(e,n){if("mediaSession"in navigator)try{navigator.mediaSession.setActionHandler(e,n)}catch{}}function q(e){if("mediaSession"in navigator)try{navigator.mediaSession.playbackState=e}catch{}}function le(e){return e.producer?`${e.artist} ${e.producer}`:e.artist}function ue(e){if(!(!e||!("mediaSession"in navigator)||typeof MediaMetadata>"u"))try{navigator.mediaSession.metadata=new MediaMetadata({title:e.title,artist:le(e),album:e.album,artwork:ie})}catch{}}function pe(){try{w("play",()=>{o==null||o.play()}),w("pause",()=>{o==null||o.pause()}),w("seekbackward",e=>{const n=(e==null?void 0:e.seekOffset)||10;o==null||o.seekBy(-n)}),w("seekforward",e=>{const n=(e==null?void 0:e.seekOffset)||10;o==null||o.seekBy(n)})}catch{}}function fe(e){const n=t=>{t.preventDefault()};e.querySelectorAll(".track, .player, .seek, audio").forEach(t=>{t.addEventListener("contextmenu",n),t.addEventListener("dragstart",n)}),e.querySelectorAll(".track-download").forEach(t=>{t.addEventListener("click",s=>{var f;s.stopPropagation();const a=t.closest(".track"),i=te[a==null?void 0:a.dataset.track],d=(i==null?void 0:i.title)||((f=a==null?void 0:a.querySelector(".track-title"))==null?void 0:f.textContent.trim());d&&x("download",{track:d})}),t.addEventListener("pointerdown",s=>{s.stopPropagation()})}),e.querySelectorAll("audio").forEach(t=>{t.controls=!1,t.setAttribute("controlsList","nodownload noplaybackrate noremoteplayback"),t.disableRemotePlayback=!0})}function me(e,n){const t=e.querySelector("audio"),s=e.querySelector(".play"),a=e.querySelector(".seek"),i=e.querySelector(".seek-fill"),d=e.querySelector(".seek-thumb"),f=e.querySelector(".time-current"),$=e.querySelector(".time-total"),E=e.querySelector(".track-error"),M=e.dataset.track,b=te[M],R=e.querySelector(".track-title").textContent.trim();let m=!1,v=0,S=!1,l=Number(e.dataset.duration)||ne[M]||0;const B=(b==null?void 0:b.title)||R,H=T?"house-party":L?"prive":"main",C=r=>{Number.isFinite(r)&&r>0&&(l=r,$.textContent=A(l),a.setAttribute("aria-valuemax",String(Math.round(l))))},p=r=>{const c=l||0,j=`${((c?h(r/c,0,1):0)*100).toFixed(3)}%`;i.style.width=j,d.style.left=j,f.textContent=A(r),a.setAttribute("aria-valuenow",String(Math.round(r))),a.setAttribute("aria-valuetext",A(r))},K=()=>{m||p(t.currentTime||0),!t.paused&&!t.ended&&(v=requestAnimationFrame(K))},O=()=>{v&&cancelAnimationFrame(v),v=0},k=r=>{e.classList.toggle("is-playing",r),s.setAttribute("aria-pressed",r?"true":"false"),s.setAttribute("aria-label",r?`Mettre en pause ${R}`:`Lire ${R}`)},F=()=>{n.forEach(r=>{r!==g&&r.pause()})},U=async()=>{F();try{await t.play(),E.hidden=!0}catch(r){r&&r.name!=="AbortError"&&(E.hidden=!1)}},_=()=>{t.pause()},ae=r=>{const c=h((t.currentTime||0)+r,0,l||0);t.currentTime=c,p(c)},I=(r,c)=>{const y=h(r,0,1)*(l||0);if(p(y),Number.isFinite(y))if(typeof t.fastSeek=="function")try{t.fastSeek(y)}catch{t.currentTime=y}else t.currentTime=y},N=r=>{const c=a.getBoundingClientRect();return c.width?h((r.clientX-c.left)/c.width,0,1):0};s.addEventListener("click",()=>{t.paused?U():_()}),a.addEventListener("pointerdown",r=>{m=!0,a.classList.add("is-dragging"),a.setPointerCapture(r.pointerId),I(N(r))}),a.addEventListener("pointermove",r=>{m&&I(N(r))});const Y=r=>{m&&(m=!1,a.classList.remove("is-dragging"),r&&r.pointerId!=null&&a.hasPointerCapture(r.pointerId)&&a.releasePointerCapture(r.pointerId),p(t.currentTime||0))};a.addEventListener("pointerup",Y),a.addEventListener("pointercancel",Y),a.addEventListener("keydown",r=>{const c=r.shiftKey?10:5;r.key==="ArrowRight"||r.key==="ArrowUp"?(r.preventDefault(),t.currentTime=h((t.currentTime||0)+c,0,l)):r.key==="ArrowLeft"||r.key==="ArrowDown"?(r.preventDefault(),t.currentTime=h((t.currentTime||0)-c,0,l)):r.key==="Home"?(r.preventDefault(),t.currentTime=0):r.key==="End"&&(r.preventDefault(),t.currentTime=l),p(t.currentTime||0)}),t.addEventListener("loadedmetadata",()=>C(t.duration)),t.addEventListener("durationchange",()=>C(t.duration)),t.addEventListener("play",()=>{F(),o=g,ue(b),q("playing"),k(!0),O(),v=requestAnimationFrame(K),S||(S=!0,x("play",{track:B,page:H}))}),t.addEventListener("pause",()=>{k(!1),O(),p(t.currentTime||0),o===g&&q("paused")}),t.addEventListener("ended",()=>{k(!1),O(),p(l),o===g&&q("paused"),x("complete",{track:B,page:H}),S=!1}),t.addEventListener("seeked",()=>{(t.currentTime||0)<=.05&&(S=!1)}),t.addEventListener("timeupdate",()=>{!m&&t.paused&&p(t.currentTime||0)}),t.addEventListener("error",()=>{E.hidden=!1,k(!1)}),C(l),p(0);const g={pause:_,play:U,audio:t,seekBy:ae,trackId:M};return g}function ye(){const e=document.querySelector(".artist-mark img"),n=document.querySelector(".label-logo");e&&(e.src=`${P}logos/ohbk-white.png`),n&&(n.src=`${P}logos/c3rplay-white.png`)}function he(e,n){return n?e.map(t=>({...t,releaseDate:void 0,downloadable:!1})):e}function ve(){return T?G:L?W:J}function ge(){return T?"#house-party-tracks":L?"#prive-tracks":"#exclus-tracks"}function be(){ye(),V(document.querySelector(ge()),he(ve(),Z)),Z||V(document.querySelector("#archives-tracks"),Q),fe(document),pe();const e=[...document.querySelectorAll(".track")],n=[];e.forEach(t=>{n.push(me(t,n))})}be();
