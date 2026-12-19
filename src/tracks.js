export const EXCLUS_TRACKS = [
  {
    id: "sso",
    title: "S.S.O",
    artist: "OHBK",
    producer: "(prod. recklessboise)",
    src: "/ohbk/audio/ohbk-sso.mp3",
    duration: 186,
    releaseDate: "Janvier",
    album: "C3RPLAY · Exclus",
  },
  {
    id: "zalea",
    title: "ZALÉA",
    artist: "OHBK",
    producer: "(prod. recklessboise)",
    src: "/ohbk/audio/ohbk-zalea.mp3",
    duration: 144,
    releaseDate: "24 décembre",
    album: "C3RPLAY · Exclus",
  },
];

// Add archive tracks here. Each entry uses the same player as EXCLUS_TRACKS.
// releaseDate is optional and renders as a top-right card label when present.
// downloadable archives render a direct download button.
export const ARCHIVE_TRACKS = [
  {
    id: "jigsaw",
    title: "JIGSAW",
    artist: "OHBK",
    producer: "(prod. recklessboise)",
    src: "/ohbk/audio/ohbk-jigsaw.wav",
    duration: 117,
    downloadable: true,
    downloadFilename: "OHBK - JIGSAW (prod. recklessboise).wav",
    album: "C3RPLAY · Archives",
  },
];
