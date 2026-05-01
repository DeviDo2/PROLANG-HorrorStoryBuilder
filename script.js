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
        { speaker: "narrator", line: "A cold chill fills the room. You stand together with your group. The air smells of coffee, markers, and fear." }
      ],
      image: "assets/narrator.jpg",
      next: "scene_panel"
    },
    scene_panel: {
      id: "scene_panel",
      text: [
        { speaker: "narrator", line: "Three panelists wait behind a long table, faces half-lost in the projector glare." }
      ],
      image: "assets/narrator2.jpg",
      next: "scene_prepare"
    },
    scene_prepare: {
      id: "scene_prepare",
      text: [
        { speaker: "narrator", line: "You stand before the panel, your voice trembling as you present your findings." }
      ],
      image: "assets/student.jpg",
      next: "scene_presentation"
    },
    scene_presentation: {
      id: "scene_presentation",
      text: [
        { speaker: "you", line: "(Pauses, exhales) Good morning. We're Team Quicksort. Our thesis, “Adaptive Greedy Routing in Dynamic Graphs,” presents a novel heuristic for low-latency network reconfiguration." }
      ],
      image: "assets/student.jpg",
      next: "scene_panel_interruption"
    },
    scene_panel_interruption: {
      id: "scene_panel_interruption",
      text: [
        { speaker: "cold panelist", line: "Skip the abstract. Show me a failure case." }
      ],
      image: "assets/panelist.jpg",
      next: "scene_tension"
    },
    scene_tension: {
      id: "scene_tension",
      text: [
        { speaker: "narrator", line: "The room tensens. One of your members' eye twitches." }
      ],
      image: "assets/panelist.jpg",
      next: "scene_tension2"
    },
    scene_tension2: {
      id: "scene_tension2",
      text: [
        { speaker: "you", line: "We'll get to limitations in Slide 12, sir." }
      ],
      image: "assets/panelist.jpg",
      next: "scene_tension3"
    },
    scene_tension3: {
      id: "scene_tension3",
      text: [
        { speaker: "cold panelist", line: "Skip now." }
      ],
      image: "assets/panelist.jpg",
      next: "scene_tension4"
    },
    scene_tension4: {
      id: "scene_tension4",
      text: [
        { speaker: "narrator", line: "You glance at your team. One looks ready to cry and the other gives a tiny nod." }
      ],
      image: "assets/student.jpg",
      next: "your_choice"
    },
    your_choice: {
      id: "your_choice",
      text: [
        { speaker: "narrator", line: "Should they stick to their original slide order or pivot immediately to satisfy the panel's demand?" }
      ],
      image: "assets/choice.jpg",
      choices: [
        { label: "Follow the original plan.", outcome: "bad", next: "original_plan" },
        { label: "Skip to the failure case.", outcome: "good", next: "failure_case" }
      ]
    },
    original_plan: {
      id: "original_plan",
      text: [
        { speaker: "you", line: "With all due respect sir - context matters. Let me show you the performance baseline first." }
      ],
      image: "assets/student.jpg", 
      next: "original_plan2"
    },
    original_plan2: {
      id: "original_plan2",
      text: [
        { speaker: "narrator", line: "You proceed to continue through the planned slides. The data is solid. Your group member runs a live demo - the algorithm gracefully reroutes around a simulated node failure." }
      ],
      image: "assets/narrator2.jpg",
      next: "original_plan3"
    },
    original_plan3: {
      id: "original_plan3",
      text: [
        { speaker: "chill panelist", line: "Impressive response time." }
      ],
      image: "assets/narrator2.jpg",
      next: "original_plan4"
    },
    original_plan4: {
      id: "original_plan4",
      text: [
        { speaker: "narrator", line: "But the cold panelist leans back. He hasn't blinked." }
      ],
      image: "assets/panelist.jpg",
      next: "original_plan5"
    },
    original_plan5: {
      id: "original_plan5",
      text: [
        { speaker: "cold panelist", line: "You avoided my question. So I'll ask again: What is the worst-case scenario?" }
      ],
      image: "assets/panelist.jpg",
      next: "original_plan6"
    },
    original_plan6: {
      id: "original_plan6",
      text: [
        { speaker: "narrator", line: "You finally show the failure case. A single pathological graph pattern makes their heuristic fall back to O(n²)." }
      ],
      image: "assets/narrator.jpg",
      next: "original_plan7"
    },
    original_plan7: {
      id: "original_plan7",
      text: [
        { speaker: "nervous member", line: "(Whispers) He's going to fail us." }
      ],
      image: "assets/narrator.jpg",
      next: "original_plan8"
    },
    original_plan8: {
      id: "original_plan8",
      text: [
        { speaker: "cold panelist", line: "So you hid this." }
      ],
      image: "assets/panelist.jpg",
      next: "original_plan9"
    },
    original_plan9: {
      id: "original_plan9",
      text: [
        { speaker: "you", line: "We disclosed it at Slide 12." }
      ],
      image: "assets/panelist.jpg",
      next: "original_plan10"
    },
    original_plan10: {
      id: "original_plan10",
      text: [
        { speaker: "cold panelist", line: "After I had to drag it out of you." }
      ],
      image: "assets/panelist.jpg",
      next: "original_plan11"
    },
    original_plan11: {
      id: "original_plan11",
      text: [
        { speaker: "narrator", line: "Silence. One of the panelists writes something on a piece of paper." }
      ],
      image: "assets/panelist.jpg",
      next: "original_plan12"
    },
    original_plan12: {
      id: "original_plan12",
      text: [
        { speaker: "defensive member", line: "(Quickly interrupts) We'd add a fallback to Dijkstra when the graph density exceeds threshold. That's in the future work section." }
      ],
      image: "assets/panelist.jpg",
      next: "original_plan13"
    },
    original_plan13: {
      id: "original_plan13",
      text: [
        { speaker: "cold panelist", line: "“Future work” doesn't pass a thesis defense. I move for revision. Major revisions. Resubmit next semester." }
      ],
      image: "assets/panelist.jpg",
      next: "original_plan14"
    },
    original_plan14: {
      id: "original_plan14",
      text: [
        { speaker: "quiet panelist", line: "Seconded." }
      ],
      image: "assets/panelist.jpg",
      next: "ending_trauma"
    },
    ending_trauma: {
      id: "ending_trauma",
      text: [
        { speaker: "narrator", line: "Three months later, the four of them meet in a library. One of them has switched majors. The other took a job coding CRUD apps. You and your last remaining teammate finish the revisions alone, but the team never speaks again after graduation." }
      ],
      image: "assets/trauma.jpg",
      ending: "bad"
    },
    failure_case: {
      id: "failure_case",
      text: [
        { speaker: "narrator", line: "The failure case appears full screen. Pathological graph. O(n²) blowup. No buffer." }
      ],
      image: "assets/student.jpg",
      next: "failure_case2"
    },
    failure_case2: {
      id: "failure_case2",
      text: [
        { speaker: "cold panelist", line: "(Pauses) You just… went there." }
      ],
      image: "assets/narrator.jpg",
      next: "failure_case3"
    },
    failure_case3: {
      id: "failure_case3",
      text: [
        { speaker: "you", line: "You asked. We don't hide our flaws. We bound them." }
      ],
      image: "assets/narrator.jpg",
      next: "failure_case4"
    },
    failure_case4: {
      id: "failure_case4",
      text: [
        { speaker: "narrator", line: "Your teammate moves forward - unplanned. She walks to the whiteboard." }
      ],
      image: "assets/student.jpg",
      next: "failure_case5"
    },
    failure_case5: {
      id: "failure_case5",
      text: [
        { speaker: "defensive member", line: "May I?" }
      ],
      image: "assets/panelist.jpg",
      next: "failure_case6"
    },
    failure_case6: {
      id: "failure_case6",
      text: [
        { speaker: "narrator", line: "The cold panelist nods, intrigued." }
      ],
      image: "assets/panelist.jpg",
      next: "failure_case7"
    },
    failure_case7: {
      id: "failure_case7",
      text: [
        { speaker: "narrator", line: "Your teammate draws the worst-case graph. Then with a red marker, she overlays a fix - a simple preprocessing step that detects the pathological pattern in O(n) and switches algorithms." }
      ],
      image: "assets/narrator2.jpg",
      next: "failure_case8"
    },
    failure_case8: {
      id: "failure_case8",
      text: [
        { speaker: "defensive member", line: "We didn't put this in the paper because we finished coding it last night. But it works." }
      ],
      image: "assets/student.jpg",
      next: "failure_case9"
    },
    failure_case9: {
      id: "failure_case9",
      text: [
        { speaker: "chill panelist", line: "(Leaning forward) Could you show us?" }
      ],
      image: "assets/narrator2.jpg",
      next: "failure_case10"
    },
    failure_case10: {
      id: "failure_case10",
      text: [
        { speaker: "narrator", line: "Your programmer runs the new script live. The bad case resolves in near-linear time. Your presenter projects the comparison graph. The room is silent." }
      ],
      image: "assets/narrator.jpg",
      next: "failure_case11"
    },
    failure_case11: {
      id: "failure_case11",
      text: [
        { speaker: "quiet panelist", line: "That's… elegant." }
      ],
      image: "assets/panelist.jpg",
      next: "failure_case12"
    },
    failure_case12: {
      id: "failure_case12",
      text: [
        { speaker: "cold panelist", line: "(Long pause) Why wasn't this in your original submission?" }
      ],
      image: "assets/panelist.jpg",
      next: "failure_case13"
    },
    failure_case13: {
      id: "failure_case13",
      text: [
        { speaker: "you", line: "Because we found it two days ago. But a thesis isn't just what you knew on day one. It's what you can defend today." }
      ],
      image: "assets/panelist.jpg",
      next: "failure_case14"
    },
    failure_case14: {
      id: "failure_case14",
      text: [
        { speaker: "narrator", line: "The cold panelist looks at the panel. The chill one nods and the quiet panelist closes their notebook." }
      ],
      image: "assets/panelist.jpg",
      next: "failure_case15"
    },
    failure_case15: {
      id: "failure_case15",
      text: [
        { speaker: "cold panelist", line: "I move to pass with minor revisions. Just add the new algorithm to the paper." }
      ],
      image: "assets/panelist.jpg",
      next: "failure_case16"
    },
    failure_case16: {
      id: "failure_case16",
      text: [
        { speaker: "quiet panelist", line: "Seconded." } 
      ],
      image: "assets/panelist.jpg",
      next: "failure_case17"
    },
    failure_case17: {
      id: "failure_case17",
      text: [
        { speaker: "narrator", line: "One of the members starts crying and the others laughs in disbelief." }
      ],
      image: "assets/panelist.jpg",
      next: "ending_victory"
    },
    ending_victory: {
      id: "ending_victory",
      text: [
        { speaker: "narrator", line: "You graduate together. Your team's thesis becomes a workshop paper. The nervous one goes to a PhD program. The member that defended the solution starts a networking startup. The presenter writes technical documentation that people actually read. You become a professor - that always tells your students: “The worst-case isn't your enemy. Hiding it is.”" }
      ],
      image: "assets/victory.jpg",
      ending: "good"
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
      note.innerText = "Meanwhile in another reality...";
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

    sceneImage.classList.remove("hidden");
    dialogueBox.classList.remove("hidden");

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

    if (choiceObj.outcome === "good") {
      bg_audio.pause();
      goodEndingAudio.currentTime = 0;
      goodEndingAudio.play();
    }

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
    goodEndingAudio.pause();
    goodEndingAudio.currentTime = 0;
    bg_audio.play();
    bg_audio.currentTime = 0;
  }

  function startGame() {
    playButtonSound();
    playMusic();
    document.querySelector('.app-header').classList.add('hidden');
    showScene("start");
  }

  const bg_audio = new Audio("assets/bg_music.mp3");
  bg_audio.loop = true;
  bg_audio.volume = 0.2;

  const goodEndingAudio = new Audio("assets/triumph.mp3");
  goodEndingAudio.volume = 0.2;

  function playButtonSound(){
    const buttonSoundEffect = new Audio("assets/paper.mp3");
    buttonSoundEffect.volume = 1;
    buttonSoundEffect.play()
  }

  function playMusic(){
      bg_audio.play();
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