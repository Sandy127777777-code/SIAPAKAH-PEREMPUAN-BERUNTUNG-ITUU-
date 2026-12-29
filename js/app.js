(() => {
  "use strict";

  // Exact timestamp of "You're the sun to the moon" verified from assets/music/you-lany.mp3
  const LYRIC_START_TIME = 4.8;

  const PERSONAL_MESSAGE =
    "Bahkan, jika dirimu meluangkan sedikit waktu untuk menceritakan duniamu, aku akan meluangkan segalanya untuk selalu mendengarkan duniaku bercerita.";

  const openingScreen = document.getElementById("opening-screen");
  const answerScreen = document.getElementById("answer-screen");
  const surpriseScreen = document.getElementById("surprise-screen");

  const riddleQuestion = document.getElementById("riddle-question");
  const clue1 = document.getElementById("clue-1");
  const clue2 = document.getElementById("clue-2");
  const clue3 = document.getElementById("clue-3");
  const openBtn = document.getElementById("open-surprise-btn");
  const replayBtn = document.getElementById("replay-btn");

  const biuCharacter = document.getElementById("biu-character");
  const biuBadge = document.getElementById("biu-badge");
  const heartPhotoFrame = document.getElementById("heart-photo-frame");
  const princessTitle = document.getElementById("princess-title");
  const personalMessageEl = document.getElementById("personal-message");

  const bgMusic = document.getElementById("bg-music");
  const musicToggle = document.getElementById("music-toggle");
  const musicLabel = document.getElementById("music-label");

  const floatingCanvas = document.getElementById("floating-hearts-canvas");

  personalMessageEl.textContent = PERSONAL_MESSAGE;

  // Initialize Flower + Love garden background
  new window.RomanticAnimations.FloatingHeartsBackground(floatingCanvas);

  let isMusicPlaying = false;
  let hasStartedMusicOnce = false;
  let sequenceTimers = [];

  function clearSequenceTimers() {
    sequenceTimers.forEach((id) => clearTimeout(id));
    sequenceTimers = [];
  }

  function updateMusicUI(playing) {
    isMusicPlaying = playing;
    if (playing) {
      musicToggle.classList.remove("is-paused");
      musicLabel.textContent = "Musik: Nyala";
    } else {
      musicToggle.classList.add("is-paused");
      musicLabel.textContent = "Musik: Jeda";
    }
  }

  // Start music at LYRIC_START_TIME ("You're the sun to the moon") without resetting on transitions
  function startMusicFromLyric() {
    bgMusic.volume = 0.72;

    const seekToLyric = () => {
      try {
        if (!hasStartedMusicOnce && bgMusic.currentTime < LYRIC_START_TIME - 0.3) {
          bgMusic.currentTime = LYRIC_START_TIME;
        }
      } catch (_) {
        // Ignore seek errors before metadata; handled on loadedmetadata
      }
    };

    if (!hasStartedMusicOnce) {
      if (bgMusic.readyState >= 1) {
        seekToLyric();
      } else {
        bgMusic.addEventListener("loadedmetadata", seekToLyric, { once: true });
      }
      bgMusic.addEventListener(
        "playing",
        () => {
          if (!hasStartedMusicOnce) {
            seekToLyric();
            hasStartedMusicOnce = true;
          }
        },
        { once: true }
      );
    }

    const playPromise = bgMusic.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          hasStartedMusicOnce = true;
          updateMusicUI(true);
        })
        .catch(() => updateMusicUI(false));
    } else {
      hasStartedMusicOnce = true;
      updateMusicUI(true);
    }
  }

  // Opening Riddle Staggered Reveal
  function runOpeningRiddle() {
    setTimeout(() => riddleQuestion.classList.add("is-shown"), 300);
    setTimeout(() => clue1.classList.add("is-shown"), 1450);
    setTimeout(() => clue2.classList.add("is-shown"), 2850);
    setTimeout(() => clue3.classList.add("is-shown"), 4300);
    setTimeout(() => openBtn.classList.add("is-shown"), 5500);
  }

  // Main Surprise Sequence (Heart Photo -> MY PRINCESS -> Romantic Message)
  function runSurpriseSequence() {
    clearSequenceTimers();
    heartPhotoFrame.classList.remove("is-revealed");
    biuCharacter.classList.remove("is-active");
    biuBadge.classList.remove("is-shot");
    princessTitle.classList.remove("is-visible");
    personalMessageEl.classList.remove("is-visible");
    replayBtn.classList.remove("is-visible");

    // Cute character enters & points
    sequenceTimers.push(
      setTimeout(() => {
        biuCharacter.classList.add("is-active");
      }, 220)
    );

    // "biu" pink heart pops out
    sequenceTimers.push(
      setTimeout(() => {
        biuBadge.classList.add("is-shot");
      }, 900)
    );

    // Single heart-masked photo zooms in & floats gently
    sequenceTimers.push(
      setTimeout(() => {
        heartPhotoFrame.classList.add("is-revealed");
      }, 1280)
    );

    // "MY PRINCESS" appears
    sequenceTimers.push(
      setTimeout(() => {
        princessTitle.classList.add("is-visible");
      }, 2250)
    );

    // Romantic personal message fades in slowly
    sequenceTimers.push(
      setTimeout(() => {
        personalMessageEl.classList.add("is-visible");
      }, 3200)
    );

    // Replay button appears gently last
    sequenceTimers.push(
      setTimeout(() => {
        replayBtn.classList.add("is-visible");
      }, 4200)
    );
  }

  openBtn.addEventListener("click", () => {
    // 1. Start LANY "you!" right at "You're the sun to the moon" on direct user gesture
    startMusicFromLyric();
    musicToggle.classList.remove("hidden");

    // 2. Fade out riddle -> Show "IYA, KAMU." -> Transition to Heart Photo + MY PRINCESS
    openingScreen.classList.add("fade-out");
    setTimeout(() => {
      openingScreen.classList.add("hidden");
      answerScreen.classList.remove("hidden");

      requestAnimationFrame(() => {
        answerScreen.classList.add("is-visible");
      });

      // Hold "IYA, KAMU." briefly, then transition smoothly to the photo stage
      setTimeout(() => {
        answerScreen.classList.add("fade-out");
        setTimeout(() => {
          answerScreen.classList.add("hidden");
          surpriseScreen.classList.remove("hidden");

          requestAnimationFrame(() => {
            surpriseScreen.classList.add("is-visible");
            runSurpriseSequence();
          });
        }, 620);
      }, 2100);
    }, 550);
  });

  musicToggle.addEventListener("click", () => {
    if (isMusicPlaying) {
      bgMusic.pause();
      updateMusicUI(false);
    } else {
      startMusicFromLyric();
    }
  });

  replayBtn.addEventListener("click", () => {
    // Replay animation only; music keeps playing uninterrupted
    runSurpriseSequence();
  });

  runOpeningRiddle();
})();

