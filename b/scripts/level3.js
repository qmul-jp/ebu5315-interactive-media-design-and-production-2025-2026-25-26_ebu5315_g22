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
  let hintTimer = null;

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
      hint: {
        en: "Choose the expression that measures the entire space enclosed by a circle. It tells you how much surface is covered inside the boundary.",
        zh: "找那个用来表示整个圆内部面积的表达式。它描述的是圆边界以内一共覆盖了多少空间。"
      }
    },
    {
      key: "circumference",
      required: ["circumference-diameter", "circumference-radius"],
      title: { en: "Quantity 2: Circumference", zh: "第 2 题：周长" },
      done: { en: "Both circumference formulas are in. Order complete.", zh: "两种周长公式都放进去了，这一题完成。" },
      hint: {
        en: "This step needs the pair that describes the full distance around the edge of a circle. They are two equivalent ways to express the same perimeter.",
        zh: "这一题要找那一对表示圆周总长度的表达式。它们是在用两种等价的方法写同一个周长。"
      }
    },
    {
      key: "sector",
      required: ["sector"],
      title: { en: "Quantity 3: Sector Area", zh: "第 3 题：扇形面积" },
      done: { en: "Sector area formula accepted.", zh: "扇形面积公式已确认。" },
      hint: {
        en: "Pick the one that gives the area of a sector. It tells you how much of the circle's area belongs to a slice set by a central angle.",
        zh: "找那个表示扇形面积的表达式。它计算的是由圆心角切出来的那一片区域占了多大面积。"
      }
    },
    {
      key: "arc",
      required: ["arc"],
      title: { en: "Quantity 4: Arc Length", zh: "第 4 题：弧长" },
      done: { en: "Arc length formula accepted.", zh: "弧长公式已确认。" },
      hint: {
        en: "Choose the one that measures only part of the circle's boundary. It gives the curved distance cut out by a central angle.",
        zh: "找那个只计算圆周其中一段长度的表达式。它描述的是由圆心角截出来的那段弧到底有多长。"
      }
    },
    {
      key: "triangle",
      required: ["triangle"],
      title: { en: "Quantity 5: Triangle Area", zh: "第 5 题：三角形面积" },
      done: { en: "Triangle area formula accepted.", zh: "三角形面积公式已确认。" },
      hint: {
        en: "Pick the expression used for the area of the triangle formed by two radii and the angle between them. It measures the flat region under those two sides.",
        zh: "找那个用于计算两条半径和它们夹角所形成三角形面积的表达式。它表示的是这两条边围出来的平面区域大小。"
      }
    },
    {
      key: "segment",
      required: ["segment"],
      title: { en: "Quantity 6: Segment Area", zh: "第 6 题：弓形面积" },
      done: { en: "Segment area formula accepted. The set is complete.", zh: "弓形面积公式已确认，整套药水完成。" },
      hint: {
        en: "Choose the one for the area of a segment. It gives the space between a chord and the arc above it, after removing the triangular part from the larger slice.",
        zh: "找那个表示弓形面积的表达式。它计算的是弦和上方弧线之间那一片区域，也就是从较大的扇形部分里去掉三角形后剩下的面积。"
      }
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
      const hinted = q("formulaShelf")?.classList.contains("hinting") && currentPrompt()?.required.includes(formula.id) && !inPot;
      const slot = bubbleSlots[index % bubbleSlots.length];
      return `
        <button
          class="formula-chip${inPot ? " in-pot" : ""}${hinted ? " hint-active" : ""}"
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
    AppShell.noteHintUse();
    const shelf = q("formulaShelf");
    if (hintTimer) {
      clearTimeout(hintTimer);
      hintTimer = null;
    }
    shelf?.classList.remove("hinting");
    void shelf?.offsetWidth;
    shelf?.classList.add("hinting");
    renderFormulas();
    hintTimer = window.setTimeout(() => {
      shelf?.classList.remove("hinting");
      renderFormulas();
      hintTimer = null;
    }, 2200);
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
    AppShell.resetRunStats();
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
