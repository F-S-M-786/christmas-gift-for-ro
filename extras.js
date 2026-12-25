/* Load AFTER script.js */
(() => {
  const colors = ["#ffd76a", "#ff5c70", "#77d9ff", "#8dff9a", "#e39bff"];
  const pick = () => colors[Math.floor(Math.random() * colors.length)];

  // Sparkles wherever she taps
  document.addEventListener("pointerdown", e => {
    for (let i = 0; i < 7; i++) {
      const s = document.createElement("span");
      s.className = "spark";
      s.textContent = "✦";
      s.style.left = e.clientX + (Math.random() * 60 - 30) + "px";
      s.style.top = e.clientY + (Math.random() * 60 - 30) + "px";
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 800);
    }
  });

  // Tap the outdoor tree to decorate it
  const tree = document.querySelector(".outdoor-tree");
  tree.addEventListener("click", () => {
    const o = document.createElement("span");
    const y = 60 + Math.random() * 200;
    const half = (y - 20) * 0.3;
    o.className = "ornament";
    o.style.cssText = `top:${y}px;left:${99 + (Math.random() * 2 - 1) * half}px;color:${pick()}`;
    tree.appendChild(o);
  });

  // Tap the hanging lights to recolour them
  document.getElementById("lightCeiling").addEventListener("click", () => {
    document.querySelectorAll(".hanging-bulb").forEach(b => b.style.setProperty("--c", pick()));
  });

  // Stoke the fire
  const fire = document.querySelector(".fireplace");
  fire.addEventListener("click", () => fire.classList.toggle("roar"));

  // Tap a photo to enlarge it
  document.querySelectorAll(".memory-image").forEach(img =>
    img.addEventListener("click", () => img.classList.toggle("big")));

  // Shake the gift three times to unwrap it
  let taps = 0;
  const gift = document.getElementById("giftButton");
  document.getElementById("santaGift").addEventListener("click", e => {
    if (++taps >= 3) { taps = 0; return; }
    e.stopPropagation();
    gift.classList.remove("shake");
    void gift.offsetWidth;
    gift.classList.add("shake");
    document.getElementById("santaMessage").textContent =
      taps === 1 ? "Hmm, something rattles… tap again!" : "Almost open… one more!";
  }, true);

  // Fallback if the Santa GIF is missing
  const img = document.querySelector("#santa img");
  const fallback = () => img.replaceWith("🎅");
  if (img.complete && !img.naturalWidth) fallback(); else img.addEventListener("error", fallback);
})();

/* One click on, one click off */
musicToggle.textContent = "♫ Play music";

document.addEventListener("click", event => {
  if (!event.target.closest("#musicToggle")) return;
  event.stopPropagation(); // skip the old button code

  musicEnabled = currentAudio.paused;
  if (musicEnabled) {
    currentAudio.play().then(updateMusicButton);
  } else {
    currentAudio.pause();
    updateMusicButton();
  }
}, true);

christmasMusic.addEventListener("playing", () => {
  christmasMusic.volume = 0.7;
  updateMusicButton();
});
