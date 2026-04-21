(function () {
  const STEP_CLEAR_MS = 2000;
  const state = {
    step: 0,
    solved: [false, false, false],
    tangent: -20,
    left: 130,
    right: 230,
    chordMidY: 360,
    chordMidX: 300,
    chordAngle: 0,
    introVisible: true,
    introTypingIndex: 0,
    introAccelerated: false,
    transitioning: false
  };

  const q = (id) => document.getElementById(id);
  let typingTimer = null;
  let stepTimer = null;
  let hintTimer = null;

  function pointOn(circle, deg) {
    const r = (deg * Math.PI) / 180;
    return { x: circle.cx + circle.r * Math.cos(r), y: circle.cy + circle.r * Math.sin(r) };
  }

  function smallestGap(a, b) {
    const diff = Math.abs(a - b) % 360;
    return diff > 180 ? 360 - diff : diff;
  }

  function chordByControls(circle, posX, posY, angleDeg) {
    const theta = (angleDeg * Math.PI) / 180;
    const dir = { x: Math.cos(theta), y: Math.sin(theta) };
    const normal = { x: -dir.y, y: dir.x };
    const anchor = { x: posX, y: posY };
    const signedDist = (circle.cx - anchor.x) * normal.x + (circle.cy - anchor.y) * normal.y;
    const clampedDist = Math.max(Math.min(signedDist, circle.r - 2), -circle.r + 2);
    const shift = signedDist - clampedDist;
    const linePoint = {
      x: anchor.x + normal.x * shift,
      y: anchor.y + normal.y * shift
    };
    const tClosest = (circle.cx - linePoint.x) * dir.x + (circle.cy - linePoint.y) * dir.y;
    const mid = {
      x: linePoint.x + dir.x * tClosest,
      y: linePoint.y + dir.y * tClosest
    };
    const half = Math.sqrt(Math.max(0, circle.r * circle.r - clampedDist * clampedDist));
    return {
      p1: { x: mid.x - dir.x * half, y: mid.y - dir.y * half },
      p2: { x: mid.x + dir.x * half, y: mid.y + dir.y * half },
      mid,
      bisectorDir: normal,
      dist: Math.abs(clampedDist)
    };
  }

  function guide(type, idx) {
    const map = (AppShell.copy && AppShell.copy.guideByStep) || {};
    const list = map[type] || [];
    return list[idx] || "";
  }

  function setGuideText(text, speakNow = false) {
    AppShell.setInfo(text);
    if (q("speechText")) q("speechText").textContent = text;
    if (speakNow) AppShell.autoSpeak(text);
  }

  function setNeutralPrompt(speakNow = false) {
    setGuideText((AppShell.copy && AppShell.copy.speech) || "", speakNow);
  }

  function showCurrentHint() {
    if (state.solved.every(Boolean)) {
      setGuideText(guide("success", 2), true);
      return;
    }
    setGuideText(guide("start", state.step), true);
  }

  function updateProgress() {
    const done = state.solved.filter(Boolean).length;
    const total = state.solved.length;
    const fill = q("progressFill");
    const text = q("progressText");
    if (fill) fill.style.width = `${(done / total) * 100}%`;
    if (text) text.textContent = `${done}/${total}`;
  }

  function setControlsEnabled(enabled) {
    const ids = [
      "tangentRange",
      "leftRange",
      "rightRange",
      "chordYRange",
      "chordXRange",
      "chordAngleRange",
      "verifyBtn",
      "finishBtn",
      "hintBtn"
    ];
    ids.forEach((id) => {
      if (q(id)) q(id).disabled = !enabled;
    });
  }

  function positionEqualMarks(pL, pR) {
    const leftX = 300 + (pL.x - 300) * 0.5 - 14;
    const leftY = 300 + (pL.y - 300) * 0.5 + 10;
    const rightX = 300 + (pR.x - 300) * 0.5 - 14;
    const rightY = 300 + (pR.y - 300) * 0.5 + 10;
    q("equalMarkA").setAttribute("x", leftX);
    q("equalMarkA").setAttribute("y", leftY);
    q("equalMarkB").setAttribute("x", rightX);
    q("equalMarkB").setAttribute("y", rightY);
  }

  function renderScene() {
    const circle = { cx: 300, cy: 300, r: 292 };
    const tangentPoint = { x: circle.cx, y: circle.cy - circle.r };
    const tangentRad = (state.tangent * Math.PI) / 180;
    const tangentDx = Math.cos(tangentRad);
    const tangentDy = Math.sin(tangentRad);
    const pL = pointOn(circle, state.left);
    const pR = pointOn(circle, state.right);
    const step3 = chordByControls(circle, state.chordMidX, state.chordMidY, state.chordAngle);
    const nearRightAngle = Math.abs(state.tangent) <= 7;

    q("lineTangent").setAttribute("x1", tangentPoint.x - tangentDx * 320);
    q("lineTangent").setAttribute("y1", tangentPoint.y - tangentDy * 320);
    q("lineTangent").setAttribute("x2", tangentPoint.x + tangentDx * 320);
    q("lineTangent").setAttribute("y2", tangentPoint.y + tangentDy * 320);
    q("rightAngleHint").setAttribute("transform", `rotate(${state.tangent} 300 8)`);

    q("lineL").setAttribute("x1", 300);
    q("lineL").setAttribute("y1", 300);
    q("lineR").setAttribute("x1", 300);
    q("lineR").setAttribute("y1", 300);
    q("lineL").setAttribute("x2", pL.x);
    q("lineL").setAttribute("y2", pL.y);
    q("lineR").setAttribute("x2", pR.x);
    q("lineR").setAttribute("y2", pR.y);
    q("step2Chord").setAttribute("x1", pL.x);
    q("step2Chord").setAttribute("y1", pL.y);
    q("step2Chord").setAttribute("x2", pR.x);
    q("step2Chord").setAttribute("y2", pR.y);
    positionEqualMarks(pL, pR);

    q("step3Chord").setAttribute("x1", step3.p1.x);
    q("step3Chord").setAttribute("y1", step3.p1.y);
    q("step3Chord").setAttribute("x2", step3.p2.x);
    q("step3Chord").setAttribute("y2", step3.p2.y);
    q("step3Bisector").setAttribute("x1", step3.mid.x - step3.bisectorDir.x * 280);
    q("step3Bisector").setAttribute("y1", step3.mid.y - step3.bisectorDir.y * 280);
    q("step3Bisector").setAttribute("x2", step3.mid.x + step3.bisectorDir.x * 280);
    q("step3Bisector").setAttribute("y2", step3.mid.y + step3.bisectorDir.y * 280);
    q("step3Mid").setAttribute("cx", step3.mid.x);
    q("step3Mid").setAttribute("cy", step3.mid.y);

    const showStep1 = state.step === 0;
    const showStep2 = state.step === 1;
    const showStep3 = state.step === 2;

    q("lineTangent").classList.toggle("hidden", !showStep1);
    q("radiusGuide").classList.toggle("hidden", !showStep1);
    q("rightAngleHint").classList.toggle("hidden", !(showStep1 && nearRightAngle));
    q("radiusMark").classList.toggle("hidden", !(showStep1 && state.solved[0]));
    q("centerPoint").classList.toggle("hidden", !(showStep2 || showStep3));
    q("lineL").classList.toggle("hidden", !showStep2);
    q("lineR").classList.toggle("hidden", !showStep2);
    q("step2Chord").classList.toggle("hidden", !showStep2);
    q("equalMark").classList.toggle("hidden", !(showStep2 && state.solved[1]));
    q("chordGroup").classList.toggle("hidden", !showStep3);

    q("ctrlStep1").classList.toggle("hidden", !showStep1);
    q("ctrlStep2").classList.toggle("hidden", !showStep2);
    q("ctrlStep3").classList.toggle("hidden", !showStep3);
    q("finishBtn").disabled = state.introVisible || state.transitioning;
    q("verifyBtn").disabled = state.introVisible || state.transitioning;
    updateProgress();
  }

  function setProgressGuide(speakNow = false) {
    if (state.solved.every(Boolean)) {
      setGuideText(guide("success", 2), speakNow);
      return;
    }
    setNeutralPrompt(speakNow);
  }

  function clearCelebration() {
    clearTimeout(stepTimer);
    stepTimer = null;
    q("lockHoleStage")?.classList.remove("step-cleared");
  }

  function playStepCelebration(nextStep) {
    const hole = q("lockHoleStage");
    clearCelebration();
    state.transitioning = true;
    setControlsEnabled(false);
    hole?.classList.remove("step-cleared");
    if (hole) {
      void hole.offsetWidth;
      hole.classList.add("step-cleared");
    }
    stepTimer = setTimeout(() => {
      hole?.classList.remove("step-cleared");
      state.transitioning = false;
      if (typeof nextStep === "number") {
        state.step = nextStep;
        setProgressGuide(true);
        renderScene();
        setControlsEnabled(true);
      } else {
        setGuideText(guide("success", 2), true);
        renderScene();
        setControlsEnabled(true);
        AppShell.showDoneModal();
      }
    }, STEP_CLEAR_MS);
  }

  function verifyCurrent() {
    if (state.introVisible || state.transitioning) return;

    if (state.step === 0) {
      if (Math.abs(state.tangent) <= 4) {
        state.solved[0] = true;
        setGuideText(guide("success", 0));
        renderScene();
        playStepCelebration(1);
      } else {
        setGuideText(guide("fail", 0));
        renderScene();
      }
      return;
    }

    if (state.step === 1) {
      const gap = smallestGap(state.left, state.right);
      if (gap >= 28) {
        state.solved[1] = true;
        setGuideText(guide("success", 1));
        renderScene();
        playStepCelebration(2);
      } else {
        setGuideText(guide("fail", 1));
        renderScene();
      }
      return;
    }

    const movedEnough =
      Math.abs(state.chordMidY - 360) >= 20 &&
      Math.abs(state.chordMidX - 300) >= 20 &&
      Math.abs(state.chordAngle) >= 8;

    if (movedEnough) {
      state.solved[2] = true;
      setGuideText(guide("success", 2));
      renderScene();
      playStepCelebration();
    } else {
      setGuideText(guide("fail", 2));
      renderScene();
    }
  }

  function resetLevel() {
    AppShell.resetRunStats();
    clearCelebration();
    state.step = 0;
    state.solved = [false, false, false];
    state.tangent = -20;
    state.left = 130;
    state.right = 230;
    state.chordMidY = 360;
    state.chordMidX = 300;
    state.chordAngle = 0;
    state.transitioning = false;
    q("tangentRange").value = state.tangent;
    q("leftRange").value = state.left;
    q("rightRange").value = state.right;
    q("chordYRange").value = state.chordMidY;
    q("chordXRange").value = state.chordMidX;
    q("chordAngleRange").value = state.chordAngle;
    setProgressGuide();
    renderScene();
  }

  function syncLockHoleToImage() {
    const bg = q("lockBg");
    const hole = q("lockHoleStage");
    if (!bg || !hole || !bg.naturalWidth || !bg.naturalHeight) return;
    const boxW = bg.clientWidth;
    const boxH = bg.clientHeight;
    const scale = Math.min(boxW / bg.naturalWidth, boxH / bg.naturalHeight);
    const drawW = bg.naturalWidth * scale;
    const drawH = bg.naturalHeight * scale;
    const offsetX = (boxW - drawW) / 2;
    const offsetY = (boxH - drawH) / 2;
    const cx = offsetX + drawW * 0.484;
    const cy = offsetY + drawH * 0.368;
    const r = drawW * 0.184;
    hole.style.left = `${cx}px`;
    hole.style.top = `${cy}px`;
    hole.style.width = `${r * 2}px`;
    hole.style.height = `${r * 2}px`;
  }

  function renderLabels() {
    const labels = (AppShell.copy && AppShell.copy.controlLabels) || {};
    q("lblTangentAngle") && (q("lblTangentAngle").textContent = labels.tangentAngle || "Tangent angle");
    q("lblLeftArm") && (q("lblLeftArm").textContent = labels.leftArm || "Radius A angle");
    q("lblRightArm") && (q("lblRightArm").textContent = labels.rightArm || "Radius B angle");
    q("lblChordY") && (q("lblChordY").textContent = labels.chordY || "Chord Y");
    q("lblChordX") && (q("lblChordX").textContent = labels.chordX || "Chord X");
    q("lblChordAngle") && (q("lblChordAngle").textContent = labels.chordAngle || "Chord angle");
    q("progressLabel") && (q("progressLabel").textContent = AppShell.lang === "zh" ? "当前进度" : "Progress");
    q("introTitle") && (q("introTitle").textContent = AppShell.copy.introTitle || "");
    q("introOkBtn") && (q("introOkBtn").textContent = AppShell.copy.introOk || "OK");
    q("verifyBtn") && (q("verifyBtn").textContent = AppShell.copy.hint || "Hint");
    q("finishBtn") && (q("finishBtn").textContent = AppShell.copy.finish || "Finish");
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
    setProgressGuide(false);
    renderScene();
  }

  document.addEventListener("DOMContentLoaded", () => {
    q("tangentRange").addEventListener("input", (e) => {
      state.tangent = Number(e.target.value);
      renderScene();
    });
    q("leftRange").addEventListener("input", (e) => {
      state.left = Number(e.target.value);
      renderScene();
    });
    q("rightRange").addEventListener("input", (e) => {
      state.right = Number(e.target.value);
      renderScene();
    });
    q("chordYRange").addEventListener("input", (e) => {
      state.chordMidY = Number(e.target.value);
      renderScene();
    });
    q("chordXRange").addEventListener("input", (e) => {
      state.chordMidX = Number(e.target.value);
      renderScene();
    });
    q("chordAngleRange").addEventListener("input", (e) => {
      state.chordAngle = Number(e.target.value);
      renderScene();
    });
    q("verifyBtn").addEventListener("click", () => {
      if (!state.introVisible && !state.transitioning && !state.solved.every(Boolean)) {
        AppShell.noteHintUse();
      }
      showCurrentHint();
    });
    q("finishBtn").addEventListener("click", () => {
      if (state.solved.every(Boolean)) AppShell.showDoneModal();
      else verifyCurrent();
    });
    q("introCard").addEventListener("click", accelerateIntro);
    q("introOkBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      closeIntro();
    });
    document.addEventListener("app:lang", () => {
      renderLabels();
      if (state.introVisible) startTyping();
      else setProgressGuide();
      renderScene();
    });
    if (q("lockBg")) q("lockBg").addEventListener("load", syncLockHoleToImage);
    window.addEventListener("resize", syncLockHoleToImage);
    renderLabels();
    resetLevel();
    showIntro();
    syncLockHoleToImage();
  });
})();
