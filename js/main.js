"use strict";

/* 1. Typing headline (index.html) ------------------------------------------ */
const typed = document.getElementById("typed");
if (typed) {
  const text = typed.dataset.text;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typed.textContent = text;
  } else {
    let i = 0;
    const timer = setInterval(() => {
      typed.textContent = text.slice(0, ++i);
      if (i >= text.length) clearInterval(timer);
    }, 60);
  }
}

/* 2. "Listening" line: random artist on load, a new one every 30 seconds ---- */
const artist = document.getElementById("artist");
if (artist) {
  const ARTISTS = [
    "Chappell Roan", "Charli xcx", "Lady Gaga", "Metric", "Lorde",
    "Komsomolsk", "Krasnoznamyonnaya Divizia Imeni Moei Babushki",
  ];
  let current = artist.textContent;

  const pickArtist = (animate) => {
    let next;
    do { next = ARTISTS[Math.floor(Math.random() * ARTISTS.length)]; } while (next === current);
    current = next;
    if (!animate) { artist.textContent = next; return; }
    artist.style.opacity = 0;
    setTimeout(() => { artist.textContent = next; artist.style.opacity = 1; }, 250);
  };

  pickArtist(false);
  setInterval(() => pickArtist(true), 30000);
}

/* 3. articles.html: show the first case study when no case is in the URL --- */
if (document.querySelector(".articles") && !document.querySelector(".article:target")) {
  location.replace("#influence");
}
