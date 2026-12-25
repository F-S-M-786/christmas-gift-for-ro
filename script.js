
/* =========================================
   MERRY CHRISTMAS, RO ❤️
   Complete interactive website controller
========================================= */

const scenes = document.querySelectorAll(".scene");
const modals = document.querySelectorAll(".modal");

const christmasMusic = document.getElementById("christmasMusic");
const specialSong = document.getElementById("specialSong");
const musicToggle = document.getElementById("musicToggle");

const santa = document.getElementById("santa");
const giftButton = document.getElementById("giftButton");

let currentAudio = christmasMusic;
let musicEnabled = true;
let santaTimer = null;
let santaStarted = false;


/* =========================================
   SCENE NAVIGATION
========================================= */

function showScene(sceneId) {

  // Close all open popups
  modals.forEach(modal => {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
  });

  // Hide all scenes
  scenes.forEach(scene => {
    scene.classList.remove("active");
  });

  // Display requested scene
  const nextScene = document.getElementById(sceneId);

  if (nextScene) {
    nextScene.classList.add("active");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  // Start Santa's entrance when his scene appears
  if (sceneId === "santaScene") {
    startSanta();
  }
}


/* =========================================
   MODAL CONTROLS
========================================= */

function openModal(modalId) {

  const modal = document.getElementById(modalId);

  if (!modal) return;

  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal(modalId) {

  const modal = document.getElementById(modalId);

  if (!modal) return;

  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}


/* =========================================
   BACKGROUND CHRISTMAS MUSIC
========================================= */

function updateMusicButton() {

  if (!musicEnabled) {
    musicToggle.textContent = "♫ Music: Off";
  }

  else if (currentAudio && !currentAudio.paused) {
    musicToggle.textContent = "♫ Music: On";
  }

  else {
    musicToggle.textContent = "♫ Play music";
  }
}

async function playChristmasMusic() {

  if (!musicEnabled) return;

  currentAudio = christmasMusic;

  christmasMusic.volume = 0.15;

  try {

    await christmasMusic.play();

    updateMusicButton();

  } catch (error) {

    musicToggle.textContent = "♫ Tap for music";

  }
}

// Start journey
document.getElementById("startButton").addEventListener("click", () => {

  showScene("treeScene");

  playChristmasMusic();

});


/* =========================================
   MUSIC ON / OFF
========================================= */

musicToggle.addEventListener("click", async () => {

  musicEnabled = !musicEnabled;

  if (!musicEnabled) {

    christmasMusic.pause();
    specialSong.pause();

    updateMusicButton();

    return;
  }

  if (!currentAudio) {
    currentAudio = christmasMusic;
  }

  try {

    await currentAudio.play();

  } catch (error) {

    console.log("Audio could not be played.");

  }

  updateMusicButton();

});


/* =========================================
   GENERATE CHRISTMAS SNOW
========================================= */

const snowContainer = document.getElementById("snow");

if (snowContainer) {

  for (let i = 0; i < 65; i++) {

    const snowflake = document.createElement("span");

    snowflake.className = "snowflake";

    snowflake.style.left = Math.random() * 100 + "%";

    snowflake.style.animationDuration =
      (7 + Math.random() * 12) + "s";

    snowflake.style.animationDelay =
      (Math.random() * 10) + "s";

    snowflake.style.opacity =
      0.3 + Math.random() * 0.7;

    snowflake.style.fontSize =
      (3 + Math.random() * 6) + "px";

    snowflake.textContent = "●";

    snowContainer.appendChild(snowflake);

  }

}


/* =========================================
   CHRISTMAS HALL: 120 HANGING LIGHTS
========================================= */

const lightCeiling = document.getElementById("lightCeiling");

if (lightCeiling) {

  for (let i = 0; i < 120; i++) {

    const bulb = document.createElement("span");

    bulb.className = "hanging-bulb";

    bulb.style.setProperty(
      "--drop",
      (15 + Math.random() * 120) + "px"
    );

    bulb.style.setProperty(
      "--wire",
      (20 + Math.random() * 100) + "px"
    );

    bulb.style.setProperty(
      "--speed",
      (1.2 + Math.random() * 3) + "s"
    );

    bulb.style.setProperty(
      "--delay",
      (Math.random() * 4) + "s"
    );

    lightCeiling.appendChild(bulb);

  }

}


/* =========================================
   LETTER UNDER CHRISTMAS TREE
========================================= */

document.getElementById("letterButton").addEventListener("click", () => {

  openModal("letterModal");

});


/* =========================================
   RED HEART LIGHT
========================================= */

document.getElementById("heartButton").addEventListener("click", () => {

  openModal("heartModal");

});


/* =========================================
   THEATRE CURTAINS
========================================= */

const curtainButton = document.getElementById("curtainButton");

const theatreStage = document.querySelector(".stage");

let curtainsOpened = false;

curtainButton.addEventListener("click", () => {

  if (curtainsOpened) return;

  curtainsOpened = true;

  // Open both curtains
  theatreStage.classList.add("open");

  curtainButton.textContent = "Revealing our memories...";

  curtainButton.disabled = true;

  // Reveal photographs and memories
  setTimeout(() => {

    openModal("memoryModal");

    curtainButton.textContent = "Curtains opened ❤️";

  }, 2600);

});


/* =========================================
   SANTA WALKING ANIMATION
========================================= */

function startSanta() {

  if (santaStarted) return;

  santaStarted = true;

  const santaScene = document.getElementById("santaScene");

  const santaMessage = document.getElementById("santaMessage");

  const santaGift = document.getElementById("santaGift");

  // Reset gift
  giftButton.disabled = true;

  santaMessage.textContent =
    "Look! Santa is coming with something special...";

  // Start walking
  santa.classList.remove("arrived");

  santa.classList.add("walking");

  santaGift.classList.remove("gift-visible");

  // Santa reaches Ro
  santaTimer = setTimeout(() => {

    santa.classList.remove("walking");

    santa.classList.add("arrived");

    santaGift.classList.add("gift-visible");

    santaMessage.textContent =
      "Ho Ho Ho! Merry Christmas, Ro! This is just for you! ❤️";

    // Allow the gift to be opened
    giftButton.disabled = false;

  }, 7500);

}


/* =========================================
   SANTA'S GIFT
========================================= */

function openGift() {

  if (giftButton.disabled) return;

  openModal("giftModal");

}

giftButton.addEventListener("click", openGift);


/* =========================================
   HEADPHONES AND SPECIAL SONG
========================================= */

const headphoneButton = document.getElementById("headphoneButton");

const songStatus = document.getElementById("songStatus");

let specialSongStarted = false;

headphoneButton.addEventListener("click", async () => {

  // Stop background instrumental
  christmasMusic.pause();

  currentAudio = specialSong;

  specialSong.volume = 0.65;

  specialSong.currentTime = 0;

  if (!musicEnabled) {

    musicEnabled = true;

  }

  try {

    await specialSong.play();

    specialSongStarted = true;

    songStatus.textContent =
      "Now playing our special song... ❤️";

    headphoneButton.classList.add("playing");

    updateMusicButton();

  } catch (error) {

    songStatus.textContent =
      "Please check that our-song.mp3 is uploaded correctly.";

  }

});


/* =========================================
   FINAL MESSAGE
========================================= */

document.getElementById("finalButton").addEventListener("click", () => {

  closeModal("giftModal");

  showScene("finalScene");

});


/* When the special song finishes */

specialSong.addEventListener("ended", () => {

  if (specialSongStarted) {

    showScene("finalScene");

    songStatus.textContent = "Our song has finished. ❤️";

  }

});


/* =========================================
   NEXT SCENE BUTTONS
========================================= */

document.querySelectorAll("[data-next]").forEach(button => {

  button.addEventListener("click", () => {

    const nextScene = button.dataset.next;

    showScene(nextScene);

  });

});


/* =========================================
   CLOSE MODAL BUTTONS
========================================= */

document.querySelectorAll("[data-close]").forEach(button => {

  button.addEventListener("click", () => {

    closeModal(button.dataset.close);

  });

});


/* =========================================
   CLICK OUTSIDE MODAL TO CLOSE
========================================= */

modals.forEach(modal => {

  modal.addEventListener("click", event => {

    if (event.target === modal) {

      modal.classList.remove("show");

      modal.setAttribute("aria-hidden", "true");

    }

  });

});


/* =========================================
   ESCAPE KEY CLOSES MODAL
========================================= */

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {

    modals.forEach(modal => {

      closeModal(modal.id);

    });

  }

});


/* =========================================
   REPLAY CHRISTMAS JOURNEY
========================================= */

document.getElementById("replayButton").addEventListener("click", async () => {

  // Stop both songs
  christmasMusic.pause();

  specialSong.pause();

  christmasMusic.currentTime = 0;

  specialSong.currentTime = 0;

  // Reset music
  currentAudio = christmasMusic;

  specialSongStarted = false;

  // Reset theatre
  theatreStage.classList.remove("open");

  curtainsOpened = false;

  curtainButton.disabled = false;

  curtainButton.textContent = "Open the curtains ✨";

  // Reset Santa
  clearTimeout(santaTimer);

  santaStarted = false;

  santa.classList.remove("walking", "arrived");

  document.getElementById("santaGift").classList.remove("gift-visible");

  giftButton.disabled = true;

  document.getElementById("santaMessage").textContent =
    "Santa is bringing something special for you...";

  headphoneButton.classList.remove("playing");

  // Return to opening
  showScene("opening");

  // Start background music again if enabled
  if (musicEnabled) {

    try {

      await christmasMusic.play();

    } catch (error) {

      console.log("Click the music button to start playback.");

    }

  }

  updateMusicButton();

});


/* =========================================
   INITIAL SETTINGS
========================================= */

updateMusicButton();

console.log("Merry Christmas, Ro! Website loaded successfully ❤️");
