(function () {
  const state = {
    step: 0,
    solved: [false, false, false, false, false, false],
    dropped: [],
    used: [],
    introVisible: true,
    introTypingIndex: 0,
    introAccelerated: false,
    celebrating: false,
    brewing: false
  };

  const q = (id) => document.getElementById(id);
  let typingTimer = null;
  let draggedFormulaId = null;
  let celebrationTimer = null;
  let brewingTimer = null;

  const formulas = [
    { id: "area", label: { en: "&pi;r<sup>2</sup>", zh: "&pi;r<sup>2</sup>" } },
    { id: "circumference-diameter", label: { en: "&pi;D", zh: "&pi;D" } },
    { id: "circumference-radius", label: { en: "2&pi;r", zh: "2&pi;r" } },
    {
      id: "sector",
      label: {
        en: '<span class="formula-frac"><span class="formula-frac-top">x</span><span class="formula-frac-bottom">360</span></span><span class="formula-term">&pi;r<sup>2</sup></span>',
        zh: '<span class="formula-frac"><span class="formula-frac-top">x</span><span class="formula-frac-bottom">360</span></span><span class="formula-term">&pi;r<sup>2</sup></span>'
      }
    },
    {
      id: "arc",
      label: {
        en: '<span class="formula-frac"><span class="formula-frac-top">x</span><span class="formula-frac-bottom">360</span></span><span class="formula-term">2&pi;r</span>',
        zh: '<span class="formula-frac"><span class="formula-frac-top">x</span><span class="formula-frac-bottom">360</span></span><span class="formula-term">2&pi;r</span>'
      }
    },
    {
      id: "triangle",
      label: {
        en: '<span class="formula-frac"><span class="formula-frac-top">1</span><span class="formula-frac-bottom">2</span></span> r<sup>2</sup> sin x',
        zh: '<span class="formula-frac"><span class="formula-frac-top">1</span><span class="formula-frac-bottom">2</span></span> r<sup>2</sup> sin x'
      }
    },
    {
      id: "segment",
      label: {
        en: '<span class="formula-frac"><span class="formula-frac-top">x</span><span class="formula-frac-bottom">360</span></span><span class="formula-term">&pi;r<sup>2</sup></span> - <span class="formula-frac"><span class="formula-frac-top">1</span><span class="formula-frac-bottom">2</span></span><span class="formula-term">r<sup>2</sup> sin x</span>',
        zh: '<span class="formula-frac"><span class="formula-frac-top">x</span><span class="formula-frac-bottom">360</span></span><span class="formula-term">&pi;r<sup>2</sup></span> - <span class="formula-frac"><span class="formula-frac-top">1</span><span class="formula-frac-bottom">2</span></span><span class="formula-term">r<sup>2</sup> sin x</span>'
      }
    }
  ];

  const bubbleSlots = [
    { left: "25%", top: "28%", size: "120px" },
    { left: "27%", top: "3%", size: "102px" },
    { left: "63%", top: "8%", size: "138px" },
    { left: "79%", top: "25%", size: "108px" },
    { left: "71%", top: "60%", size: "124px" },
    { left: "15%", top: "60%", size: "112px" },
    { left: "4%", top: "36%", size: "148px" }
  ];

  const formulaMap = Object.fromEntries(formulas.map((item) => [item.id, item]));

  const prompts = [
    {
      key: "area",
      required: ["area"],
      title: { en: "Quantity 1: Area", zh: "第 1 题：面积" },
      done: { en: "Area confirmed. The potion brightened.", zh: "面积配方确认完成，药水亮起来了。" },
      hint: { en: "This quantity needs the area formula.", zh: "这一题需要面积公式。" }
    },
    {
      key: "circumference",
      required: ["circumference-diameter", "circumference-radius"],
      title: { en: "Quantity 2: Circumference", zh: "第 2 题：周长" },
      done: { en: "Both circumference formulas are in. Order complete.", zh: "两种周长公式都放进去了，这一题完成。" },
      hint: { en: "Circumference needs both kinds of circumference formulas.", zh: "这一题需要两种周长公式都加入。" }
    },
    {
      key: "sector",
      required: ["sector"],
      title: { en: "Quantity 3: Sector Area", zh: "第 3 题：扇形面积" },
      done: { en: "Sector area formula accepted.", zh: "扇形面积公式已确认。" },
      hint: { en: "This quantity needs the sector area formula.", zh: "这一题需要扇形面积公式。" }
    },
    {
      key: "arc",
      required: ["arc"],
      title: { en: "Quantity 4: Arc Length", zh: "第 4 题：弧长" },
      done: { en: "Arc length formula accepted.", zh: "弧长公式已确认。" },
      hint: { en: "This quantity needs the arc length formula.", zh: "这一题需要弧长公式。" }
    },
    {
      key: "triangle",
      required: ["triangle"],
      title: { en: "Quantity 5: Triangle Area", zh: "第 5 题：三角形面积" },
      done: { en: "Triangle area formula accepted.", zh: "三角形面积公式已确认。" },
      hint: { en: "This quantity needs the triangle area formula.", zh: "这一题需要三角形面积公式。" }
    },
    {
      key: "segment",
      required: ["segment"],
      title: { en: "Quantity 6: Segment Area", zh: "第 6 题：弓形面积" },
      done: { en: "Segment area formula accepted. The set is complete.", zh: "弓形面积公式已确认，整套药水完成。" },
      hint: { en: "This quantity needs the segment area formula.", zh: "这一题需要弓形面积公式。" }
    }
  ];

  function textByLang(copy) {
    return AppShell.lang === "zh" ? copy.zh : copy.en;
  }

  function formulaLabel(formulaId) {
    const formula = formulaMap[formulaId];
    return formula ? textByLang(formula.label) : formulaId;
  }

  function formulaText(formulaId) {
    const markup = formulaLabel(formulaId);
    const temp = document.createElement("div");
    temp.innerHTML = markup;
    return temp.textContent || temp.innerText || "";
  }

  function currentPrompt() {
    return prompts[state.step] || null;
  }

  function currentPromptName() {
    const prompt = currentPrompt();
    if (!prompt) return "";
    return textByLang(prompt.title).replace(/^第\s*\d+\s*题：/, "").replace(/^Quantity\s+\d+:\s*/, "");
  }

  function setGuideText(zhText, enText) {
    const text = AppShell.lang === "zh" ? zhText : enText;
    AppShell.setInfo(text);
    q("speechText") && (q("speechText").textContent = text);
  }

  function updateProgress() {
    const done = state.solved.filter(Boolean).length;
    const total = state.solved.length;
    q("progressFill") && (q("progressFill").style.width = `${(done / total) * 100}%`);
    q("progressText") && (q("progressText").textContent = `${done}/${total}`);
  }

  function setControlsEnabled(enabled) {
    if (q("verifyBtn")) q("verifyBtn").disabled = !enabled || state.celebrating || state.brewing;
    if (q("finishBtn")) q("finishBtn").disabled = !enabled || state.celebrating || state.brewing;
    [...document.querySelectorAll(".formula-chip")].forEach((chip) => {
      chip.setAttribute("draggable", enabled && !state.celebrating && !state.brewing ? "true" : "false");
      chip.disabled = !enabled || state.celebrating || state.brewing;
    });
  }

  function bottleImageIndex() {
    return Math.min(state.solved.filter(Boolean).length, 6);
  }

  function renderBottle() {
    const img = q("potionBottleImage");
    if (img) img.src = `image/game3-${bottleImageIndex()}.jpeg`;
    q("potionDropZone")?.classList.toggle("is-celebrating", state.celebrating);
    q("potionDropZone")?.classList.toggle("is-brewing", state.brewing);
    q("dropList")?.classList.toggle("is-fading", state.brewing);
  }

  function renderDropList() {
    const list = q("dropList");
    if (!list) return;
    if (!state.dropped.length) {
      list.innerHTML = "";
      return;
    }

    list.innerHTML = state.dropped.map((id) => (
      `<button class="potion-drop-chip" data-remove-id="${id}" type="button">${formulaLabel(id)}</button>`
    )).join("");

    [...list.querySelectorAll("[data-remove-id]")].forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.introVisible) return;
        state.dropped = state.dropped.filter((id) => id !== btn.dataset.removeId);
        renderFormulas();
        renderDropList();
      });
    });
  }

  function renderFormulas() {
    const box = q("formulaShelf");
    if (!box) return;

    box.innerHTML = formulas.map((formula, index) => {
      const inPot = state.dropped.includes(formula.id) || state.used.includes(formula.id);
      const slot = bubbleSlots[index % bubbleSlots.length];
      return `
        <button
          class="formula-chip${inPot ? " in-pot" : ""}"
          data-formula-id="${formula.id}"
          data-float-index="${index % 5}"
          style="left:${slot.left}; top:${slot.top}; --bubble-size:${slot.size};"
          type="button"
          draggable="${!state.introVisible}">
          <span class="formula-chip-label">${textByLang(formula.label)}</span>
        </button>`;
    }).join("");

    [...box.querySelectorAll(".formula-chip")].forEach((chip) => {
      const formulaId = chip.dataset.formulaId;
      chip.disabled = state.introVisible;
      chip.setAttribute("draggable", state.introVisible ? "false" : "true");
      chip.addEventListener("dragstart", (e) => {
        if (state.introVisible) {
          e.preventDefault();
          return;
        }
        draggedFormulaId = formulaId;
        chip.classList.add("dragging");
        e.dataTransfer.effectAllowed = "copy";
        e.dataTransfer.setData("text/plain", formulaId);
      });
      chip.addEventListener("dragend", () => {
        draggedFormulaId = null;
        chip.classList.remove("dragging");
      });
      chip.addEventListener("click", () => {
        if (state.introVisible || !currentPrompt()) return;
        if (!state.dropped.includes(formulaId)) state.dropped.push(formulaId);
        renderFormulas();
        renderDropList();
      });
    });
  }

  function exactMatch(required, dropped) {
    if (required.length !== dropped.length) return false;
    return required.every((id) => dropped.includes(id));
  }

  function missingFormulas(required, dropped) {
    return required.filter((id) => !dropped.includes(id));
  }

  function extraFormulas(required, dropped) {
    return dropped.filter((id) => !required.includes(id));
  }

  function render() {
    const prompt = currentPrompt();
    q("finishBtn").disabled = state.introVisible || state.celebrating || state.brewing;
    q("verifyBtn").disabled = state.introVisible || state.celebrating || state.brewing;
    renderBottle();
    renderDropList();
    updateProgress();

    if (state.introVisible) return;

    if (!prompt) {
      setGuideText("全部 6 个配方都完成了，点击完成按钮吧。", "All 6 quantities are done. Click Finish.");
      return;
    }

    if (!state.dropped.length) {
      setGuideText(
        `把“${currentPromptName()}”对应的公式拖进药水瓶里。`,
        `Drag the formula for "${currentPromptName()}" into the bottle.`
      );
    }
  }

  function startCelebration() {
    const zone = q("potionDropZone");
    const img = q("potionBottleImage");
    if (celebrationTimer) {
      clearTimeout(celebrationTimer);
      celebrationTimer = null;
    }
    state.celebrating = true;
    if (img) img.src = `image/game3-${bottleImageIndex()}.jpeg`;
    if (zone) {
      zone.classList.remove("is-celebrating");
      void zone.offsetWidth;
      zone.classList.add("is-celebrating");
    }
    render();
    celebrationTimer = window.setTimeout(() => {
      state.celebrating = false;
      zone?.classList.remove("is-celebrating");
      render();
      celebrationTimer = null;
    }, 2500);
  }

  function startSuccessSequence() {
    const zone = q("potionDropZone");
    if (brewingTimer) {
      clearTimeout(brewingTimer);
      brewingTimer = null;
    }
    state.brewing = true;
    render();
    if (zone) {
      zone.classList.remove("is-brewing");
      void zone.offsetWidth;
      zone.classList.add("is-brewing");
    }

    brewingTimer = window.setTimeout(() => {
      state.brewing = false;
      state.solved[state.step] = true;
      state.used = [...new Set([...state.used, ...state.dropped])];
      state.step += 1;
      state.dropped = [];
      renderFormulas();
      startCelebration();
      brewingTimer = null;
    }, 1100);
  }

  function showHint() {
    if (state.introVisible) return;
    const prompt = currentPrompt();
    if (!prompt) return;
    setGuideText(prompt.hint.zh, prompt.hint.en);
  }

  function confirmCurrentStep() {
    if (state.introVisible) return;
    const prompt = currentPrompt();
    if (!prompt) {
      if (state.solved.every(Boolean)) AppShell.showDoneModal();
      return;
    }

    const required = prompt.required;
    const dropped = [...state.dropped];

    if (exactMatch(required, dropped)) {
      setGuideText(prompt.done.zh, prompt.done.en);
      startSuccessSequence();
      return;
    }

    const missing = missingFormulas(required, dropped);
    const extra = extraFormulas(required, dropped);
    if (!dropped.length) {
      setGuideText("请先把泡泡拖进药水瓶，再点击完成。", "Drag bubbles into the bottle first, then click Finish.");
    } else if (missing.length && !extra.length) {
      setGuideText(`还缺少：${missing.map(formulaText).join("、")}`, `Still missing: ${missing.map(formulaText).join(", ")}`);
    } else if (!missing.length && extra.length) {
      setGuideText(`这一题不需要：${extra.map(formulaText).join("、")}`, `This quantity does not need: ${extra.map(formulaText).join(", ")}`);
    } else {
      setGuideText(prompt.hint.zh, prompt.hint.en);
    }
  }

  function resetLevel() {
    state.step = 0;
    state.solved = [false, false, false, false, false, false];
    state.dropped = [];
    state.used = [];
    state.celebrating = false;
    state.brewing = false;
    renderFormulas();
    render();
  }

  function fullIntroText() {
    return ((AppShell.copy && AppShell.copy.introStory) || []).join("\n");
  }

  function stopTyping() {
    if (!typingTimer) return;
    clearInterval(typingTimer);
    typingTimer = null;
  }

  function startTyping() {
    stopTyping();
    const text = fullIntroText();
    const box = q("introText");
    if (!box) return;
    box.textContent = "";
    state.introTypingIndex = 0;
    state.introAccelerated = false;
    typingTimer = setInterval(() => {
      state.introTypingIndex += 1;
      box.textContent = text.slice(0, state.introTypingIndex);
      if (state.introTypingIndex >= text.length) stopTyping();
    }, 22);
  }

  function accelerateIntro() {
    const box = q("introText");
    if (!box || state.introAccelerated) return;
    state.introAccelerated = true;
    stopTyping();
    box.textContent = fullIntroText();
  }

  function showIntro() {
    state.introVisible = true;
    q("introOverlay")?.classList.add("show");
    setControlsEnabled(false);
    startTyping();
  }

  function closeIntro() {
    state.introVisible = false;
    q("introOverlay")?.classList.remove("show");
    stopTyping();
    setControlsEnabled(true);
    renderFormulas();
    render();
  }

  function initDropZone() {
    const zone = q("potionDropZone");
    if (!zone) return;

    zone.addEventListener("dragover", (e) => {
      if (state.introVisible || !currentPrompt()) return;
      e.preventDefault();
      zone.classList.add("is-over");
      if (e.dataTransfer) e.dataTransfer.dropEffect = "copy";
    });

    zone.addEventListener("dragenter", (e) => {
      if (state.introVisible || !currentPrompt()) return;
      e.preventDefault();
      zone.classList.add("is-over");
    });

    zone.addEventListener("dragleave", (e) => {
      if (!zone.contains(e.relatedTarget)) zone.classList.remove("is-over");
    });

    zone.addEventListener("drop", (e) => {
      if (state.introVisible || !currentPrompt()) return;
      e.preventDefault();
      zone.classList.remove("is-over");
      const formulaId = e.dataTransfer.getData("text/plain") || draggedFormulaId;
      if (!formulaId || !formulaMap[formulaId]) return;
      if (!state.dropped.includes(formulaId)) state.dropped.push(formulaId);
      renderFormulas();
      renderDropList();
    });
  }

  function applyLanguage() {
    q("progressLabel") && (q("progressLabel").textContent = AppShell.lang === "zh" ? "当前进度" : "Progress");
    q("introTitle") && (q("introTitle").textContent = AppShell.copy.introTitle || "");
    q("introOkBtn") && (q("introOkBtn").textContent = AppShell.copy.introOk || "OK");
    q("verifyBtn") && (q("verifyBtn").textContent = AppShell.copy.verify || (AppShell.lang === "zh" ? "提示" : "Hint"));
    q("finishBtn") && (q("finishBtn").textContent = AppShell.copy.finish || (AppShell.lang === "zh" ? "完成" : "Finish"));
  }

  document.addEventListener("DOMContentLoaded", () => {
    q("verifyBtn").addEventListener("click", showHint);
    q("finishBtn").addEventListener("click", confirmCurrentStep);
    q("introCard").addEventListener("click", accelerateIntro);
    q("introOkBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      closeIntro();
    });

    initDropZone();

    document.addEventListener("app:lang", () => {
      applyLanguage();
      renderFormulas();
      renderDropList();
      if (state.introVisible) startTyping();
      else render();
    });

    applyLanguage();
    resetLevel();
    showIntro();
  });
})();
