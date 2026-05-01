(function () {
  function deepFreeze(value) {
    Object.freeze(value);
    Object.getOwnPropertyNames(value).forEach(function (key) {
      var nested = value[key];
      if (
        nested !== null &&
        (typeof nested === "object" || typeof nested === "function") &&
        !Object.isFrozen(nested)
      ) {
        deepFreeze(nested);
      }
    });
    return value;
  }

  const story = deepFreeze({
    start: {
      id: "start",
      text: [
        { speaker: "narrator", line: "The corridor outside the defense room smells like dust, formal wear, and panic." }
      ],
      image: "https://dummyimage.com/800x200/222/fff&text=Start",
      next: "scene_panel"
    },
    scene_panel: {
      id: "scene_panel",
      text: [
        { speaker: "narrator", line: "Three silhouettes wait behind a long table, faces half-lost in the projector glare." }
      ],
      image: "https://dummyimage.com/800x200/222/fff&text=Panel",
      next: "scene_pressure"
    },
    scene_pressure: {
      id: "scene_pressure",
      text: [
        { speaker: "student", line: "Every heartbeat lands harder than the clicker in my hand." }
      ],
      image: "https://dummyimage.com/800x200/222/fff&text=Pressure",
      next: "choice_1"
    },
    choice_1: {
      id: "choice_1",
      text: [
        { speaker: "professor", line: "Your results are weak on first reading. What will you defend first?" }
      ],
      image: "https://dummyimage.com/800x200/222/fff&text=Choice",
      choices: [
        { label: "Explain the methodology and defend the data trail.", outcome: "good", next: "ending_triumph" },
        { label: "Blame the schedule, your groupmates, and bad luck.", outcome: "bad", next: "ending_despair" }
      ]
    },
    ending_triumph: {
      id: "ending_triumph",
      text: [
        { speaker: "student", line: "The method held because every decision was documented and reproducible." }
      ],
      image: "https://dummyimage.com/800x200/222/fff&text=Triumph",
      ending: "good"
    },
    ending_despair: {
      id: "ending_despair",
      text: [
        { speaker: "professor", line: "Excuses are not a defense. Neither is panic dressed as explanation." }
      ],
      image: "https://dummyimage.com/800x200/222/fff&text=Despair",
      ending: "bad"
    }
  });

  let currentSceneId = null;
  let currentOutcome = null;

  let dialogueBox;
  let choicesContainer;
  let sceneStatus;
  let startButton;
  let nextButton;
  let retryButton;
  let gamePanel;
  let sceneImage;

  function validateStory(storyData) {
    const sceneIds = Object.keys(storyData);
    sceneIds.forEach(function (sceneId) {
      const scene = storyData[sceneId];
      if (scene.id !== sceneId) {
        throw new Error("Scene id mismatch for " + sceneId);
      }
      if (!Array.isArray(scene.text) || scene.text.length === 0) {
        throw new Error("Scene text must be a non-empty array for " + sceneId);
      }
      scene.text.forEach(function (entry) {
        if (!entry || typeof entry.speaker !== "string" || typeof entry.line !== "string") {
          throw new Error("Invalid text entry in " + sceneId);
        }
      });
      if (scene.next && !storyData[scene.next]) {
        throw new Error("Missing next scene for " + sceneId);
      }
      if (scene.choices) {
        if (!Array.isArray(scene.choices) || scene.choices.length < 2) {
          throw new Error("Choices must have at least two options for " + sceneId);
        }
        scene.choices.forEach(function (choice) {
          if (!storyData[choice.next]) {
            throw new Error("Missing choice destination for " + sceneId);
          }
          if (choice.outcome !== "good" && choice.outcome !== "bad") {
            throw new Error("Choice outcome must be good or bad for " + sceneId);
          }
        });
      }
    });
  }

  function clearElement(element) {
    element.replaceChildren();
  }

  function setButtonState(button, visible, disabled) {
    button.hidden = !visible;
    button.disabled = disabled;
  }

  function clearEffects() {
    gamePanel.classList.remove("good-ending", "bad-ending", "flash-good", "flash-bad");
  }

  function renderText(textEntries, isEnding) {
    clearElement(dialogueBox);
    textEntries.forEach(function (entry) {
      const line = document.createElement("p");
      line.className = "line";

      const speaker = document.createElement("span");
      speaker.className = "speaker speaker-" + entry.speaker;
      speaker.innerText = entry.speaker;

      const content = document.createElement("span");
      content.innerText = entry.line;

      line.append(speaker, content);
      dialogueBox.appendChild(line);
    });

    if (isEnding) {
      const note = document.createElement("p");
      note.className = "ending-note";
      note.innerText = "The room waits for your next attempt.";
      dialogueBox.appendChild(note);
    }
  }

  function bindNext(scene) {
    setButtonState(nextButton, true, false);
    nextButton.addEventListener(
      "click",
      function () {
          playButtonSound();
        showScene(scene.next);
      },
      { once: true }
    );
  }

  function bindChoices(scene) {
    clearElement(choicesContainer);
    scene.choices.forEach(function (choice) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "choice-button";
      button.innerText = choice.label;
      button.dataset.outcome = choice.outcome;
      button.addEventListener(
        "click",
        function () {
          playButtonSound()
          handleChoice(choice);
        },
        { once: true }
      );
      choicesContainer.appendChild(button);
    });
  }

  function showScene(sceneId) {
    const scene = story[sceneId];
    if (!scene) {
      throw new Error("Unknown scene id: " + sceneId);
    }

    currentSceneId = sceneId;
    clearEffects();
    clearElement(choicesContainer);
    setButtonState(startButton, false, true);
    setButtonState(nextButton, false, true);
    setButtonState(retryButton, false, true);

    // Reveal image and dialogue box if they were hidden
    sceneImage.classList.remove("hidden");
    dialogueBox.classList.remove("hidden");

    // Update scene image
    if (scene.image) {
      sceneImage.src = scene.image;
      sceneImage.alt = "Scene " + scene.id;
    } else {
      sceneImage.src = "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";
      sceneImage.alt = "";
    }

    renderText(scene.text, Boolean(scene.ending));

    if (scene.choices) {
      sceneStatus.innerText = "Decision point.";
      bindChoices(scene);
      return;
    }

    if (scene.ending) {
      currentOutcome = scene.ending;
      gamePanel.classList.add(scene.ending === "good" ? "good-ending" : "bad-ending");
      sceneStatus.innerText = scene.ending === "good" ? "You survived the panel." : "The defense went under.";
      setButtonState(retryButton, true, false);
      retryButton.addEventListener("click", resetGame, { once: true });
      return;
    }

    sceneStatus.innerText = "Scene in progress.";
    bindNext(scene);
  }

  function handleChoice(choiceObj) {
    currentOutcome = choiceObj.outcome;
    clearElement(choicesContainer);
    setButtonState(nextButton, false, true);

    const flashClass = choiceObj.outcome === "good" ? "flash-good" : "flash-bad";
    gamePanel.classList.add(flashClass);

    window.setTimeout(function () {
      showScene(choiceObj.next);
    }, 180);
  }

  function resetGame() {
    playButtonSound();
    currentOutcome = null;
    clearEffects();
    showScene("start");
  }

  function startGame() {
    playButtonSound();
    playMusic();
    document.querySelector('.app-header').classList.add('hidden'); // hide header
    showScene("start");
  }

  const audio = new Audio("assets/bg_music.mp3");
  audio.loop = true;
  audio.volume = 0.2;

  function playButtonSound(){
    const buttonSoundEffect = new Audio("assets/paper.mp3");
    buttonSoundEffect.volume = 1;
    buttonSoundEffect.play()
  }

  function playMusic(){
      audio.play();
  }

  function init() {
    validateStory(story);

    dialogueBox = document.getElementById("dialogue-box");
    choicesContainer = document.getElementById("choices-container");
    sceneStatus = document.getElementById("scene-status");
    startButton = document.getElementById("start-button");
    nextButton = document.getElementById("next-button");
    retryButton = document.getElementById("retry-button");
    gamePanel = document.querySelector(".game-panel");
    sceneImage = document.getElementById("scene-image");

    startButton.addEventListener("click", startGame, { once: true });
  }

  document.addEventListener("DOMContentLoaded", init);

  window.__game__ = {
    getCurrentSceneId: function () {
      return currentSceneId;
    },
    getCurrentOutcome: function () {
      return currentOutcome;
    },
    showScene: showScene,
    handleChoice: handleChoice,
    resetGame: resetGame,
    story: story
  };
})();