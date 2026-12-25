
const scenes = document.querySelectorAll(".scene");
const modals = document.querySelectorAll(".modal");

const christmasMusic = document.getElementById("christmasMusic");
const specialSong = document.getElementById("specialSong");
const musicToggle = document.getElementById("musicToggle");

let currentAudio = null;
let musicEnabled = true;

function showScene(sceneId) {
  modals.forEach(modal => modal.classList.remove("show"));

  scenes.forEach(scene => scene.classList.remove("active"));

  const nextScene = document.getElementById(sceneId);

  if (nextScene) {
    nextScene.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.add("show");
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove("show");
}

// Start the Christmas music after the first click.
document.getElementById("startButton").addEventListener("click", async () => {
  showScene("treeScene");

  currentAudio = christmasMusic;
  christmasMusic.volume = 0.18;

  if (musicEnabled) {
    try {
      await christmasMusic.play();
      updateMusicButton();
    } catch (error) {
      musicToggle.textContent = "♫ Tap for music";
    }
  }
});

// Music on/off button.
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
    console.log("Music could not play. Check your audio files.");
  }

  updateMusicButton();
});

function updateMusicButton() {
  if (!musicEnabled) {
    musicToggle.textContent = "♫ Music: Off";
  } else if (currentAudio && !currentAudio.paused) {
    musicToggle.textContent = "♫ Music: On";
  } else {
    musicToggle.textContent = "♫ Play music";
  }
}

// Open the letter under the tree.
document.getElementById("letterButton").addEventListener("click", () => {
  openModal("letterModal");
});

// Open the heart light in the living room.
document.getElementById("heartButton").addEventListener("click", () => {
  openModal("heartModal");
});

// Open the theatre curtains and reveal the memories.
document.getElementById("curtainButton").addEventListener("click", () => {
  const stage = document.querySelector(".stage");

  stage.classList.add("open");

  setTimeout(() => {
    openModal("memoryModal");
  }, 1800);
});

// Santa's present.
const giftButton = document.getElementById("giftButton");

function openGift() {
  openModal("giftModal");
}

giftButton.addEventListener("click", openGift);

giftButton.addEventListener("keydown", event => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openGift();
  }
});

// Move between scenes using the buttons.
document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => {
    const nextScene = button.dataset.next;
    showScene(nextScene);
  });
});

// Close buttons on the pop-up letters.
document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", () => {
    closeModal(button.dataset.close);
  });
});

// Close a modal by clicking outside its card.
modals.forEach(modal => {
  modal.addEventListener("click", event => {
    if (event.target === modal) {
      modal.classList.remove("show");
    }
  });
});

// Play the special song when the headphones are clicked.
const headphoneButton = document.getElementById("headphoneButton");
const songStatus = document.getElementById("songStatus");

// Add a continue button for the final scene.
const continueButton = document.createElement("button");
continueButton.className = "main-button";
continueButton.textContent = "Continue to your final message ❤️";
continueButton.style.display = "none";
songStatus.insertAdjacentElement("afterend", continueButton);

function goToFinalMessage() {
  closeModal("giftModal");
  showScene("finalScene");
}

continueButton.addEventListener("click", goToFinalMessage);

headphoneButton.addEventListener("click", async () => {
  christmasMusic.pause();
  currentAudio = specialSong;
  specialSong.volume = 0.55;
  specialSong.currentTime = 0;

  if (musicEnabled) {
    try {
      await specialSong.play();
      songStatus.textContent = "Now playing your special song... ❤️";
      updateMusicButton();
    } catch (error) {
      songStatus.textContent =
        "Please add your song file to the music folder and try again.";
    }
  } else {
    songStatus.textContent =
      "Music is muted. Turn it on to listen to your song.";
  }

  continueButton.style.display = "inline-block";
});

// When the special song finishes, show the final message.
specialSong.addEventListener("ended", () => {
  goToFinalMessage();
});

// Replay the whole Christmas experience.
document.getElementById("replayButton").addEventListener("click", async () => {
  specialSong.pause();
  specialSong.currentTime = 0;

  christmasMusic.currentTime = 0;
  currentAudio = christmasMusic;

  showScene("opening");

  if (musicEnabled) {
    try {
      await christmasMusic.play();
    } catch (error) {
      updateMusicButton();
    }
  }

  updateMusicButton();
});

// Initial music button state.
updateMusicButton();
