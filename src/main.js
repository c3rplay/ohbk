import {
  ARCHIVE_TRACKS,
  EXCLUS_TRACKS,
  HOUSE_PARTY_TRACKS,
  PRIVE_TRACKS,
} from "./tracks.js";

const ALL_TRACKS = [
  ...EXCLUS_TRACKS,
  ...PRIVE_TRACKS,
  ...HOUSE_PARTY_TRACKS,
  ...ARCHIVE_TRACKS,
];
const TRACKS_BY_ID = Object.fromEntries(ALL_TRACKS.map((track) => [track.id, track]));
const FALLBACK_DURATION = Object.fromEntries(
  ALL_TRACKS.map((track) => [track.id, track.duration]),
);
const BASE_URL = import.meta.env.BASE_URL;
const page = document.body.dataset.page;
const isPrive = page === "prive";
const isHouseParty = page === "house-party";
const isPrivateListening = isPrive || isHouseParty;
const MEDIA_ARTWORK = [
  {
    src: new URL("cover.png?v=2", new URL(BASE_URL, window.location.origin)).href,
    sizes: "1024x1024",
    type: "image/png",
  },
];

let activePlayer = null;

function trackEvent(name, data) {
  try {
    if (typeof window !== "undefined" && typeof window.umami?.track === "function") {
      window.umami.track(name, data);
    }
  } catch {
    // Analytics must never interrupt playback or downloads.
  }
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const total = Math.floor(seconds);
  const minutes = Math.floor(total / 60);
  const rest = total % 60;
  return `${minutes}:${String(rest).padStart(2, "0")}`;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function artistMarkup(track) {
  const artist = escapeHtml(track.artist);
  const producer = track.producer ? escapeHtml(track.producer) : "";
  if (!producer) return artist;
  return `${artist} <span class="track-producer">${producer}</span>`;
}

function downloadMarkup(track) {
  if (!track.downloadable) return "";
  const title = escapeHtml(track.title);
  const href = escapeHtml(track.src);
  const filename = escapeHtml(
    track.downloadFilename || `${track.artist} - ${track.title}.wav`,
  );
  return `
          <a
            class="track-download"
            href="${href}"
            download="${filename}"
            aria-label="Télécharger ${title}"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 4v10.2" />
              <path d="m8.2 10.8 3.8 3.8 3.8-3.8" />
              <path d="M5 18.5h14" />
            </svg>
          </a>`;
}

function trackMarkup(track) {
  const title = escapeHtml(track.title);
  const artist = escapeHtml(track.artist);
  const label = `${artist} - ${title}`;
  const duration = Number(track.duration) || 0;
  const durationLabel = formatTime(duration);
  const releaseDate = track.releaseDate ? escapeHtml(track.releaseDate) : "";
  const releaseMarkup = releaseDate
    ? `<p class="track-release">${releaseDate}</p>`
    : "";
  const downloadButton = downloadMarkup(track);

  return `
    <article class="track" data-track="${escapeHtml(track.id)}" data-duration="${duration}">
      <div class="track-head">
        <div class="track-meta">
          <h3 class="track-title">${title}</h3>
          <p class="track-artist">${artistMarkup(track)}</p>
        </div>
        <div class="track-head-aside">
          <div class="eq" aria-hidden="true">
            <span></span><span></span><span></span><span></span>
          </div>
          ${releaseMarkup}${downloadButton}
        </div>
      </div>

      <div class="player">
        <button
          class="play"
          type="button"
          aria-label="Lire ${label}"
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
            aria-label="Position de lecture, ${label}"
            aria-valuemin="0"
            aria-valuemax="${Math.round(duration)}"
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
            <span class="time-total">${durationLabel}</span>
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
        src="${escapeHtml(track.src)}"
      ></audio>
    </article>
  `;
}

function emptyStateMarkup() {
  return `
    <div class="archive-empty">
      <p>Bientôt disponible</p>
    </div>
  `;
}

function renderSection(container, tracks) {
  if (!container) return;
  if (!tracks.length) {
    container.innerHTML = emptyStateMarkup();
    return;
  }
  container.innerHTML = tracks.map(trackMarkup).join("");
}

function setMediaSessionHandler(action, handler) {
  if (!("mediaSession" in navigator)) return;
  try {
    navigator.mediaSession.setActionHandler(action, handler);
  } catch {
    // Some browsers reject unsupported actions.
  }
}

function setPlaybackState(state) {
  if (!("mediaSession" in navigator)) return;
  try {
    navigator.mediaSession.playbackState = state;
  } catch {
    // Ignore browsers that expose Media Session without playbackState.
  }
}

function mediaArtist(track) {
  return track.producer ? `${track.artist} ${track.producer}` : track.artist;
}

function updateMediaSession(track) {
  if (!track || !("mediaSession" in navigator) || typeof MediaMetadata === "undefined") {
    return;
  }
  try {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: track.title,
      artist: mediaArtist(track),
      album: track.album,
      artwork: MEDIA_ARTWORK,
    });
  } catch {
    // Media Session metadata is best-effort across browsers.
  }
}

function registerMediaSessionHandlers() {
  try {
    setMediaSessionHandler("play", () => {
      activePlayer?.play();
    });
    setMediaSessionHandler("pause", () => {
      activePlayer?.pause();
    });
    setMediaSessionHandler("seekbackward", (details) => {
      const offset = details?.seekOffset || 10;
      activePlayer?.seekBy(-offset);
    });
    setMediaSessionHandler("seekforward", (details) => {
      const offset = details?.seekOffset || 10;
      activePlayer?.seekBy(offset);
    });
  } catch {
    // Media Session action handlers are optional.
  }
}

function lockPlayerChrome(root) {
  const block = (event) => {
    event.preventDefault();
  };

  root.querySelectorAll(".track, .player, .seek, audio").forEach((node) => {
    node.addEventListener("contextmenu", block);
    node.addEventListener("dragstart", block);
  });

  root.querySelectorAll(".track-download").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.stopPropagation();
      const trackEl = link.closest(".track");
      const track = TRACKS_BY_ID[trackEl?.dataset.track];
      const trackTitle =
        track?.title || trackEl?.querySelector(".track-title")?.textContent.trim();
      if (trackTitle) trackEvent("download", { track: trackTitle });
    });
    link.addEventListener("pointerdown", (event) => {
      event.stopPropagation();
    });
  });

  root.querySelectorAll("audio").forEach((audio) => {
    audio.controls = false;
    audio.setAttribute("controlsList", "nodownload noplaybackrate noremoteplayback");
    audio.disableRemotePlayback = true;
  });
}

function createPlayer(trackEl, others) {
  const audio = trackEl.querySelector("audio");
  const playBtn = trackEl.querySelector(".play");
  const seek = trackEl.querySelector(".seek");
  const fill = trackEl.querySelector(".seek-fill");
  const thumb = trackEl.querySelector(".seek-thumb");
  const currentEl = trackEl.querySelector(".time-current");
  const totalEl = trackEl.querySelector(".time-total");
  const errorEl = trackEl.querySelector(".track-error");
  const trackId = trackEl.dataset.track;
  const track = TRACKS_BY_ID[trackId];
  const title = trackEl.querySelector(".track-title").textContent.trim();

  let dragging = false;
  let rafId = 0;
  let playTracked = false;
  let duration =
    Number(trackEl.dataset.duration) || FALLBACK_DURATION[trackId] || 0;
  const trackTitle = track?.title || title;
  const pageName = isHouseParty ? "house-party" : isPrive ? "prive" : "main";

  const setDuration = (value) => {
    if (Number.isFinite(value) && value > 0) {
      duration = value;
      totalEl.textContent = formatTime(duration);
      seek.setAttribute("aria-valuemax", String(Math.round(duration)));
    }
  };

  const render = (time) => {
    const safeDuration = duration || 0;
    const ratio = safeDuration ? clamp(time / safeDuration, 0, 1) : 0;
    const percent = `${(ratio * 100).toFixed(3)}%`;
    fill.style.width = percent;
    thumb.style.left = percent;
    currentEl.textContent = formatTime(time);
    seek.setAttribute("aria-valuenow", String(Math.round(time)));
    seek.setAttribute("aria-valuetext", formatTime(time));
  };

  const tick = () => {
    if (!dragging) render(audio.currentTime || 0);
    if (!audio.paused && !audio.ended) {
      rafId = requestAnimationFrame(tick);
    }
  };

  const stopTick = () => {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
  };

  const setPlayingUi = (playing) => {
    trackEl.classList.toggle("is-playing", playing);
    playBtn.setAttribute("aria-pressed", playing ? "true" : "false");
    playBtn.setAttribute(
      "aria-label",
      playing ? `Mettre en pause ${title}` : `Lire ${title}`,
    );
  };

  const pauseOthers = () => {
    others.forEach((other) => {
      if (other !== api) other.pause();
    });
  };

  const play = async () => {
    pauseOthers();
    try {
      await audio.play();
      errorEl.hidden = true;
    } catch (error) {
      if (error && error.name !== "AbortError") {
        errorEl.hidden = false;
      }
    }
  };

  const pause = () => {
    audio.pause();
  };

  const seekBy = (delta) => {
    const next = clamp((audio.currentTime || 0) + delta, 0, duration || 0);
    audio.currentTime = next;
    render(next);
  };

  const seekToRatio = (ratio, commit) => {
    const next = clamp(ratio, 0, 1) * (duration || 0);
    render(next);
    if (commit && Number.isFinite(next)) {
      if (typeof audio.fastSeek === "function") {
        try {
          audio.fastSeek(next);
        } catch {
          audio.currentTime = next;
        }
      } else {
        audio.currentTime = next;
      }
    }
  };

  const ratioFromEvent = (event) => {
    const rect = seek.getBoundingClientRect();
    if (!rect.width) return 0;
    return clamp((event.clientX - rect.left) / rect.width, 0, 1);
  };

  playBtn.addEventListener("click", () => {
    if (audio.paused) play();
    else pause();
  });

  seek.addEventListener("pointerdown", (event) => {
    dragging = true;
    seek.classList.add("is-dragging");
    seek.setPointerCapture(event.pointerId);
    seekToRatio(ratioFromEvent(event), true);
  });

  seek.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    seekToRatio(ratioFromEvent(event), true);
  });

  const endDrag = (event) => {
    if (!dragging) return;
    dragging = false;
    seek.classList.remove("is-dragging");
    if (event && event.pointerId != null && seek.hasPointerCapture(event.pointerId)) {
      seek.releasePointerCapture(event.pointerId);
    }
    render(audio.currentTime || 0);
  };

  seek.addEventListener("pointerup", endDrag);
  seek.addEventListener("pointercancel", endDrag);

  seek.addEventListener("keydown", (event) => {
    const step = event.shiftKey ? 10 : 5;
    if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault();
      audio.currentTime = clamp((audio.currentTime || 0) + step, 0, duration);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault();
      audio.currentTime = clamp((audio.currentTime || 0) - step, 0, duration);
    } else if (event.key === "Home") {
      event.preventDefault();
      audio.currentTime = 0;
    } else if (event.key === "End") {
      event.preventDefault();
      audio.currentTime = duration;
    }
    render(audio.currentTime || 0);
  });

  audio.addEventListener("loadedmetadata", () => setDuration(audio.duration));
  audio.addEventListener("durationchange", () => setDuration(audio.duration));
  audio.addEventListener("play", () => {
    pauseOthers();
    activePlayer = api;
    updateMediaSession(track);
    setPlaybackState("playing");
    setPlayingUi(true);
    stopTick();
    rafId = requestAnimationFrame(tick);
    if (!playTracked) {
      playTracked = true;
      trackEvent("play", { track: trackTitle, page: pageName });
    }
  });
  audio.addEventListener("pause", () => {
    setPlayingUi(false);
    stopTick();
    render(audio.currentTime || 0);
    if (activePlayer === api) setPlaybackState("paused");
  });
  audio.addEventListener("ended", () => {
    setPlayingUi(false);
    stopTick();
    render(duration);
    if (activePlayer === api) setPlaybackState("paused");
    trackEvent("complete", { track: trackTitle, page: pageName });
    playTracked = false;
  });
  audio.addEventListener("seeked", () => {
    if ((audio.currentTime || 0) <= 0.05) playTracked = false;
  });
  audio.addEventListener("timeupdate", () => {
    if (!dragging && audio.paused) render(audio.currentTime || 0);
  });
  audio.addEventListener("error", () => {
    errorEl.hidden = false;
    setPlayingUi(false);
  });

  setDuration(duration);
  render(0);

  const api = { pause, play, audio, seekBy, trackId };
  return api;
}

function applyBrandAssets() {
  const artistMark = document.querySelector(".artist-mark img");
  const labelLogo = document.querySelector(".label-logo");
  if (artistMark) artistMark.src = `${BASE_URL}logos/ohbk-white.png`;
  if (labelLogo) labelLogo.src = `${BASE_URL}logos/c3rplay-white.png`;
}

function tracksForPage(tracks, privateListening) {
  if (!privateListening) return tracks;
  return tracks.map((track) => ({
    ...track,
    releaseDate: undefined,
    downloadable: false,
  }));
}

function pageTracks() {
  if (isHouseParty) return HOUSE_PARTY_TRACKS;
  if (isPrive) return PRIVE_TRACKS;
  return EXCLUS_TRACKS;
}

function pageTracksSelector() {
  if (isHouseParty) return "#house-party-tracks";
  if (isPrive) return "#prive-tracks";
  return "#exclus-tracks";
}

function boot() {
  applyBrandAssets();
  renderSection(
    document.querySelector(pageTracksSelector()),
    tracksForPage(pageTracks(), isPrivateListening),
  );
  if (!isPrivateListening) {
    renderSection(document.querySelector("#archives-tracks"), ARCHIVE_TRACKS);
  }
  lockPlayerChrome(document);
  registerMediaSessionHandlers();
  const tracks = [...document.querySelectorAll(".track")];
  const players = [];
  tracks.forEach((track) => {
    players.push(createPlayer(track, players));
  });
}

boot();
