const FALLBACK_DURATION = {
  sso: 144,
  zalea: 186,
};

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

function lockPlayerChrome(root) {
  const block = (event) => {
    event.preventDefault();
  };

  root.querySelectorAll(".track, .player, .seek, audio").forEach((node) => {
    node.addEventListener("contextmenu", block);
    node.addEventListener("dragstart", block);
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
  const title = trackEl.querySelector("h2").textContent.replace(/^\d+\s·\s/, "");

  let dragging = false;
  let rafId = 0;
  let duration = FALLBACK_DURATION[trackId] || 0;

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
    setPlayingUi(true);
    stopTick();
    rafId = requestAnimationFrame(tick);
  });
  audio.addEventListener("pause", () => {
    setPlayingUi(false);
    stopTick();
    render(audio.currentTime || 0);
  });
  audio.addEventListener("ended", () => {
    setPlayingUi(false);
    stopTick();
    render(duration);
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

  const api = { pause, play, audio };
  return api;
}

function boot() {
  lockPlayerChrome(document);
  const tracks = [...document.querySelectorAll(".track")];
  const players = [];
  tracks.forEach((track) => {
    players.push(createPlayer(track, players));
  });
}

boot();
