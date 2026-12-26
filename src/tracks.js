const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

const SSO_TRACK = {
  id: "sso",
  title: "S.S.O",
  artist: "OHBK",
  producer: "(prod. recklessboise)",
  src: asset("audio/ohbk-sso.mp3"),
  duration: 186,
  releaseDate: "Janvier",
  album: "C3RPLAY · Exclus",
};

const HOUSE_PARTY_TRACK = {
  id: "house-party",
  title: "HOUSE PARTY",
  artist: "OHBK",
  producer: "(prod. recklessboise)",
  src: asset("audio/ohbk-house-party.mp3"),
  duration: 180,
  album: "C3RPLAY · Exclus",
};

export const EXCLUS_TRACKS = [SSO_TRACK];

// Private /prive/ listening page: S.S.O plus private-only inédits.
// No release dates and no Archives on that page.
export const PRIVE_TRACKS = [SSO_TRACK, HOUSE_PARTY_TRACK];

// Dedicated /house-party/ listening page: HOUSE PARTY only.
export const HOUSE_PARTY_TRACKS = [HOUSE_PARTY_TRACK];

// Add archive tracks here. Each entry uses the same player as EXCLUS_TRACKS.
// releaseDate is optional and renders as a top-right card label when present.
// downloadable archives render a direct download button.
export const ARCHIVE_TRACKS = [
  {
    id: "trop-fucked-up",
    title: "TROP FUCKED UP",
    artist: "OHBK",
    producer: "(prod. YouTube)",
    src: asset("audio/ohbk-trop-fucked-up.wav"),
    duration: 132,
    downloadable: true,
    downloadFilename: "OHBK - TROP FUCKED UP (prod. YouTube).wav",
    album: "C3RPLAY · Archives",
  },
];
