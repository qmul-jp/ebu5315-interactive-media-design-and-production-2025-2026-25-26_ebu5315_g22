(function () {
  const storage = {
    lang: "gc_lang",
    mode: "gc_mode",
    voice: "gc_voice",
    fontSize: "gc_font_size",
    accessibility: "gc_unified_accessibility_mode",
    bgm: "gc_bgm"
  };
  const doneKey = (page) => `gc_done_${page}`;
  const starKey = (page) => `gc_stars_${page}`;
  const fontScales = [0.9, 1, 1.12];
  const state = {
    lang: localStorage.getItem(storage.lang) || "en",
    mode: Number(localStorage.getItem(storage.mode) || 0),
    voice: localStorage.getItem(storage.voice) !== "off",
    fontSize: Number(localStorage.getItem(storage.fontSize) || 1),
    bgm: localStorage.getItem(storage.bgm) !== "off",
    hintsUsed: 0,
    page: document.body.dataset.page || "lobby"
  };
  const lobbyGuideState = {
    advanced: false,
    speechTimer: null
  };
  const authState = {
    usePassword: false
  };

  const bgm = {
    ctx: null,
    master: null,
    compressor: null,
    pulse: null,
    timer: null,
    started: false,
    step: 0,
    loopBars: 4,
    barSeconds: 4.8
  };

  const bgmPalette = {
    chordSteps: [
      [-5, 0, 4],
      [-7, -2, 2],
      [-9, -5, 0],
      [-7, -2, 4]
    ],
    melodySteps: [
      [4, 7, 9, 7, 4, 2],
      [2, 4, 7, 9, 7, 4],
      [0, 4, 7, 9, 7, 4],
      [2, 4, 7, 11, 9, 7]
    ],
    bassSteps: [-17, -19, -21, -19]
  };

  const q = (id) => document.getElementById(id);
  const t = () => window.GAME_CONTENT.languages[state.lang];
  const pageData = () => t()[state.page];

  function plainText(html) {
    const temp = document.createElement("div");
    temp.innerHTML = html;
    return temp.textContent || temp.innerText || "";
  }

  function emphasizeUppercaseTerms(html) {
    return String(html)
      .split(/(<[^>]+>)/g)
      .map((part) => {
        if (!part || part.startsWith("<")) return part;
        return part.replace(/\b([A-Z]{2,})\b/g, '<span class="rule-accent">$1</span>');
      })
      .join("");
  }

  function decorateRuleBody(html) {
    const emphasized = emphasizeUppercaseTerms(html);
    if (state.page !== "potion") return emphasized;

    const lineBreak = emphasized.indexOf("<br>");
    if (lineBreak === -1) return emphasized;

    const label = emphasized.slice(0, lineBreak + 4);
    const formula = emphasized.slice(lineBreak + 4).trim();
    if (!formula) return emphasized;

    return `${label}<span class="rule-formula">${formula}</span>`;
  }

  function launchCelebration(options = {}) {
    const colors = options.colors || ["#3a5795", "#6f88bf", "#b7d3ff", "#ffd166", "#ff7b72"];
    const count = options.count || 30;
    const overlay = document.createElement("div");
    overlay.className = "celebration-overlay";

    for (let i = 0; i < count; i += 1) {
      const piece = document.createElement("span");
      const ribbon = i % 3 === 0;
      piece.className = `celebration-piece ${ribbon ? "ribbon" : "confetti"}`;
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[i % colors.length];
      piece.style.animationDuration = `${2.2 + Math.random() * 1.2}s`;
      piece.style.animationDelay = `${Math.random() * 0.18}s`;
      piece.style.setProperty("--drift-x", `${-140 + Math.random() * 280}px`);
      piece.style.setProperty("--spin", `${320 + Math.random() * 520}deg`);
      overlay.appendChild(piece);
    }

    document.body.appendChild(overlay);
    window.setTimeout(() => overlay.remove(), 3600);
  }

  function attachRuleCards(list) {
    if (!list || list.dataset.ruleCardsBound === "1") return;
    list.dataset.ruleCardsBound = "1";
  }

  function applyFontSize() {
    const scale = fontScales[state.fontSize] || fontScales[1];
    document.documentElement.style.setProperty("--font-scale", String(scale));
  }

  function syncLanguageTypography() {
    document.body.classList.toggle("lang-cn", state.lang === "zh");
    document.body.classList.toggle("lang-en", state.lang !== "zh");
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  }

  function clampStars(value) {
    return Math.max(0, Math.min(5, Number(value) || 0));
  }

  function currentStars() {
    return clampStars(5 - state.hintsUsed);
  }

  function getStoredStars(page) {
    const raw = localStorage.getItem(starKey(page));
    return raw == null ? null : clampStars(raw);
  }

  function renderStars(value) {
    const count = clampStars(value);
    return `${"★".repeat(count)}${"☆".repeat(5 - count)}`;
  }

  function stopBgmLoop() {
    if (bgm.timer) {
      clearTimeout(bgm.timer);
      bgm.timer = null;
    }
    bgm.started = false;
    if (bgm.master && bgm.ctx) {
      bgm.master.gain.cancelScheduledValues(bgm.ctx.currentTime);
      bgm.master.gain.setTargetAtTime(0.0001, bgm.ctx.currentTime, 0.2);
    }
  }

  function noteFrequency(semitonesFromA4) {
    return 440 * Math.pow(2, semitonesFromA4 / 12);
  }

  function playTone(freq, startTime, duration, gainValue, type = "sine", detune = 0) {
    if (!bgm.ctx || !bgm.master) return;
    const osc = bgm.ctx.createOscillator();
    const gain = bgm.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    osc.detune.setValueAtTime(detune, startTime);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(gainValue, startTime + 0.12);
    gain.gain.exponentialRampToValueAtTime(Math.max(gainValue * 0.6, 0.0001), startTime + Math.max(duration - 0.6, 0.45));
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    osc.connect(gain);
    gain.connect(bgm.master);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.05);
  }

  function playPulse(startTime, duration) {
    if (!bgm.ctx || !bgm.pulse) return;
    bgm.pulse.gain.cancelScheduledValues(startTime);
    bgm.pulse.gain.setValueAtTime(0.0001, startTime);
    bgm.pulse.gain.linearRampToValueAtTime(0.04, startTime + 0.03);
    bgm.pulse.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
  }

  function playUnlockChime(startTime) {
    playTone(noteFrequency(7), startTime, 0.16, 0.08, "triangle");
    playTone(noteFrequency(11), startTime + 0.12, 0.2, 0.07, "triangle");
    playTone(noteFrequency(14), startTime + 0.24, 0.3, 0.06, "sine");
  }

  function playAudioThenNavigate(audioFileName, targetHref, fallbackDelay = 1000) {
    let navigated = false;
    const audio = new Audio(new URL(audioFileName, window.location.href).toString());

    const go = () => {
      if (navigated) return;
      navigated = true;
      location.href = targetHref;
    };

    audio.preload = "auto";
    audio.addEventListener("ended", go, { once: true });
    audio.addEventListener("error", go, { once: true });

    window.setTimeout(go, fallbackDelay);
    audio.play().catch(go);
  }

  function scheduleBgmBar() {
    if (!bgm.ctx || !bgm.master || !state.bgm) return;
    const now = bgm.ctx.currentTime + 0.05;
    const barIndex = bgm.step % bgm.loopBars;
    const chord = bgmPalette.chordSteps[barIndex];
    const melody = bgmPalette.melodySteps[barIndex];
    const bass = bgmPalette.bassSteps[barIndex];
    const barStart = now;

    chord.forEach((semi, index) => {
      playTone(noteFrequency(semi - 12), barStart + index * 0.028, 3.9, 0.1, "triangle", index * 2);
    });

    melody.forEach((semi, index) => {
      const beatStart = barStart + 0.42 + (index * 0.56);
      playTone(noteFrequency(semi + 3), beatStart, 0.34, 0.075, "triangle");
      playTone(noteFrequency(semi + 15), beatStart + 0.02, 0.22, 0.018, "sine");
      playPulse(beatStart, 0.24);
    });

    playTone(noteFrequency(bass), barStart, 1.05, 0.085, "sine");
    playTone(noteFrequency(bass + 5), barStart + 1.18, 0.95, 0.07, "sine");
    playTone(noteFrequency(bass), barStart + 2.38, 1.08, 0.08, "sine");
    playTone(noteFrequency(bass + 7), barStart + 3.34, 0.86, 0.062, "sine");

    bgm.step += 1;
    bgm.timer = setTimeout(scheduleBgmBar, bgm.barSeconds * 1000);
  }

  function ensureBgmContext() {
    if (bgm.ctx) return bgm.ctx;
    const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextCtor) return null;

    bgm.ctx = new AudioContextCtor();
    bgm.compressor = bgm.ctx.createDynamicsCompressor();
    bgm.compressor.threshold.value = -22;
    bgm.compressor.knee.value = 24;
    bgm.compressor.ratio.value = 3.6;
    bgm.compressor.attack.value = 0.01;
    bgm.compressor.release.value = 0.18;
    bgm.master = bgm.ctx.createGain();
    bgm.master.gain.value = 0.0001;
    bgm.master.connect(bgm.compressor);
    bgm.compressor.connect(bgm.ctx.destination);

    bgm.pulse = bgm.ctx.createGain();
    bgm.pulse.gain.value = 0.0001;
    const pulseFilter = bgm.ctx.createBiquadFilter();
    pulseFilter.type = "lowpass";
    pulseFilter.frequency.value = 680;
    bgm.pulse.connect(pulseFilter);
    pulseFilter.connect(bgm.master);
    return bgm.ctx;
  }

  function startBgmLoop() {
    if (!state.bgm) return;
    const ctx = ensureBgmContext();
    if (!ctx) return;

    const startPlayback = () => {
      if (!bgm.master || bgm.started) return;
      bgm.master.gain.cancelScheduledValues(ctx.currentTime);
      bgm.master.gain.setValueAtTime(Math.max(bgm.master.gain.value, 0.0001), ctx.currentTime);
      bgm.master.gain.linearRampToValueAtTime(0.34, ctx.currentTime + 0.35);
      playUnlockChime(ctx.currentTime + 0.03);
      bgm.started = true;
      scheduleBgmBar();
    };

    if (ctx.state === "suspended") {
      ctx.resume().then(startPlayback).catch(() => {});
      return;
    }
    startPlayback();
  }

  function initBgm() {
    const unlock = () => {
      if (!state.bgm) return;
      startBgmLoop();
    };

    ["pointerdown", "keydown", "touchstart"].forEach((eventName) => {
      document.addEventListener(eventName, unlock, { passive: true });
    });

    document.addEventListener("visibilitychange", () => {
      if (!bgm.ctx) return;
      if (document.hidden) {
        stopBgmLoop();
        return;
      }
      startBgmLoop();
    });

    window.setTimeout(() => {
      if (state.bgm) startBgmLoop();
    }, 180);
  }

  function isVisualAssistEnabled() {
    return document.body.classList.contains("accessibility-mode") || localStorage.getItem(storage.accessibility) === "1";
  }

  function shouldAutoSpeak() {
    return state.voice && isVisualAssistEnabled();
  }

  function autoSpeak(text) {
    if (!shouldAutoSpeak()) return;
    speak(text);
  }

  function textFromLobbyCard(card) {
    const title = normalizeSpeechText(card.querySelector("h3")?.textContent);
    const desc = normalizeSpeechText(card.querySelector("p")?.textContent);
    return normalizeSpeechText(`${title} ${desc}`);
  }

  function textFromReadoutRow(row) {
    const parts = [...row.querySelectorAll("span")].map((node) => normalizeSpeechText(node.textContent)).filter(Boolean);
    return normalizeSpeechText(parts.join(" "));
  }

  function textFromElement(target) {
    if (!target) return "";
    const selection = normalizeSpeechText(window.getSelection?.().toString());
    if (selection) return selection;

    if (target.matches?.('input[type="range"]')) return textFromRangeInput(target);

    const candidate = target.closest?.(
      '[data-speak-text], .lobby-card, .engine-readout-row, .rule-card-toggle, .formula-chip, .potion-drop-chip, .speech, .info-strip, .settings-item, button, a, label, li, h1, h2, h3, p'
    );
    if (!candidate) return "";

    if (candidate.dataset?.speakText) return normalizeSpeechText(candidate.dataset.speakText);
    if (candidate.matches('.lobby-card')) return textFromLobbyCard(candidate);
    if (candidate.matches('.engine-readout-row')) return textFromReadoutRow(candidate);
    if (candidate.matches('.rule-card-toggle')) {
      return normalizeSpeechText(candidate.querySelector(".rule-card-body")?.textContent || candidate.textContent);
    }
    if (candidate.matches('.speech, .info-strip')) return normalizeSpeechText(candidate.textContent);
    if (candidate.matches('input[type="range"]')) return textFromRangeInput(candidate);

    const aria = normalizeSpeechText(candidate.getAttribute?.("aria-label"));
    if (aria) return aria;

    if (candidate.matches("img")) {
      return normalizeSpeechText(candidate.getAttribute("alt"));
    }

    return normalizeSpeechText(candidate.textContent || candidate.value || "");
  }

  function speakTargetText(target) {
    const text = textFromElement(target);
    if (text) speak(text);
  }

  function normalizeSpeechText(text) {
    return String(text || "")
      .replace(/\s+/g, " ")
      .replace(/[\u2022\u00B7\u25AA\u25AB]/g, " ")
      .trim();
  }

  function preferredVoice(voices, lang) {
    const preferredNames = lang === "zh"
      ? ["xiaoxiao", "xiaoyi", "yunxi", "huihui", "yaoyao", "kangkang"]
      : ["aria", "jenny", "guy", "sara", "libby", "davis"];
    const prefix = lang === "zh" ? "zh" : "en";
    const matching = voices.filter((voice) => voice.lang && voice.lang.toLowerCase().startsWith(prefix));
    if (!matching.length) return null;

    const exact = matching.find((voice) => preferredNames.some((name) => voice.name.toLowerCase().includes(name)));
    return exact || matching.find((voice) => voice.default) || matching[0];
  }

  function speak(text) {
    const spokenText = normalizeSpeechText(text);
    if (!state.voice || !window.speechSynthesis || !spokenText) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(spokenText);
    u.lang = state.lang === "zh" ? "zh-CN" : "en-US";
    const voice = preferredVoice(window.speechSynthesis.getVoices(), state.lang);
    if (voice) u.voice = voice;
    u.rate = state.lang === "zh" ? 1 : 0.98;
    u.pitch = 1;
    window.speechSynthesis.speak(u);
  }

  function textFromRangeInput(input) {
    const label = input.closest("label");
    const labelText = normalizeSpeechText(label ? label.textContent.replace(String(input.value), "") : "");
    const suffix = state.lang === "zh" ? `\u5f53\u524d\u6570\u503c ${input.value}` : `Current value ${input.value}`;
    return normalizeSpeechText(`${labelText} ${suffix}`);
  }

  function initAutoSpeech() {
    document.addEventListener("click", (event) => {
      if (!shouldAutoSpeak()) return;

      const delayedTarget = event.target.closest?.(".gear-action-zone, .lobby-card, #doneBtn1, #doneBtn2, #doneBtn3, #introOkBtn, #verifyBtn, #finishBtn");
      if (delayedTarget) {
        window.setTimeout(() => {
          if (delayedTarget.matches(".gear-action-zone, #verifyBtn, #finishBtn, #introOkBtn")) {
            const liveText = normalizeSpeechText(q("speechText")?.textContent || q("stageInfo")?.textContent);
            if (liveText) {
              speak(liveText);
              return;
            }
          }
          speakTargetText(delayedTarget);
        }, 40);
        return;
      }

      speakTargetText(event.target);
    });

    document.addEventListener("focusin", (event) => {
      if (!shouldAutoSpeak()) return;
      speakTargetText(event.target);
    });
  }

  function renderShell() {
    const s = t().shell;
    const pageName = s.pageNames[state.page];
    document.title = `${pageName} | ${s.site}`;
    q("siteTitle") && (q("siteTitle").textContent = s.site);
    q("crumbGame") && (q("crumbGame").textContent = s.pageNames.lobby);
    q("crumbPage") && (q("crumbPage").textContent = pageName);

    q("settingLabel1") && (q("settingLabel1").textContent = s.settingItems[0]);
    q("settingLabel2") && (q("settingLabel2").textContent = s.settingItems[1]);
    q("settingLabel3") && (q("settingLabel3").textContent = s.settingItems[2]);
    q("settingLabel4") && (q("settingLabel4").textContent = s.settingItems[3]);
    q("settingValue1") && (q("settingValue1").textContent = state.lang === "zh" ? "中文" : "EN");
    q("settingValue2") && (q("settingValue2").textContent = s.deviceModes[state.mode]);
    q("settingValue3") && (q("settingValue3").textContent = state.voice ? s.voiceOn : s.voiceOff);
    q("settingValue4") && (q("settingValue4").textContent = s.fontSizes[state.fontSize]);

    q("askIcon") && (q("askIcon").textContent = s.ask);
  }

  function authCopy() {
    return t().shell.auth;
  }

  function countryOptionsMarkup(countries, selectedValue) {
    return countries.map((country) => `
      <option value="${country.value}" ${country.value === selectedValue ? "selected" : ""}>${country.label}</option>
    `).join("");
  }

  function authFieldMarkup(copy) {
    if (authState.usePassword) {
      return `
        <label class="auth-modal-field">
          <span class="auth-modal-label">${copy.password}</span>
          <input id="authSecretInput" class="auth-modal-input" type="password" placeholder="${copy.passwordPlaceholder}">
        </label>
      `;
    }

    return `
      <label class="auth-modal-field">
        <span class="auth-modal-label">${copy.code}</span>
        <div class="auth-inline-row">
          <input id="authSecretInput" class="auth-modal-input" type="text" inputmode="numeric" placeholder="${copy.codePlaceholder}">
          <button type="button" class="auth-secondary-btn" id="authSendCodeBtn">${copy.getCode}</button>
        </div>
      </label>
    `;
  }

  function bindAuthModalControls() {
    q("authCloseBtn")?.addEventListener("click", () => setAuthModalOpen(false));
    q("authModeSwitchBtn")?.addEventListener("click", () => {
      authState.usePassword = !authState.usePassword;
      renderAuthModal();
    });
    q("authPrivacyToggleBtn")?.addEventListener("click", () => {
      const panel = q("authPrivacyPanel");
      if (!panel) return;
      panel.hidden = !panel.hidden;
      panel.classList.toggle("show", !panel.hidden);
    });
    q("authSendCodeBtn")?.addEventListener("click", () => {
      const btn = q("authSendCodeBtn");
      if (!btn) return;
      btn.classList.add("sent");
      btn.textContent = state.lang === "zh" ? "已发送" : "Sent";
    });
  }

  function renderAuthModal() {
    const overlay = q("authModal");
    const panel = q("authModalPanel");
    if (!overlay || !panel) return;

    const copy = authCopy();
    const selectedCountry = q("authCountrySelect")?.value || copy.countries[0]?.value || "+86";

    panel.innerHTML = `
      <button type="button" class="auth-close-btn" id="authCloseBtn" aria-label="Close">×</button>
      <div class="auth-modal-header">
        <h2 id="authModalTitle">${copy.title}</h2>
        <p>${copy.subtitle}</p>
      </div>
      <div class="auth-modal-body">
        <label class="auth-modal-field">
          <span class="auth-modal-label">${copy.username}</span>
          <input id="authUsernameInput" class="auth-modal-input" type="text" placeholder="${copy.usernamePlaceholder}">
        </label>
        <label class="auth-modal-field">
          <span class="auth-modal-label">${copy.phone}</span>
          <div class="auth-inline-row auth-phone-row">
            <select id="authCountrySelect" class="auth-modal-select" aria-label="${copy.country}">
              ${countryOptionsMarkup(copy.countries, selectedCountry)}
            </select>
            <input id="authPhoneInput" class="auth-modal-input" type="tel" inputmode="tel" placeholder="138 0000 0000">
          </div>
        </label>
        ${authFieldMarkup(copy)}
        <button type="button" class="auth-mode-switch" id="authModeSwitchBtn">${authState.usePassword ? copy.useCode : copy.usePassword}</button>
        <div class="auth-action-row">
          <button type="button" class="auth-primary-btn auth-register-btn">${copy.register}</button>
          <button type="button" class="auth-primary-btn auth-login-btn">${copy.login}</button>
        </div>
        <label class="auth-consent-row">
          <input id="authPrivacyCheck" type="checkbox">
          <span>${copy.agreePrefix}<button type="button" class="auth-privacy-link" id="authPrivacyToggleBtn">${copy.privacyLink}</button>${copy.agreeSuffix}</span>
        </label>
        <div class="auth-privacy-panel" id="authPrivacyPanel" hidden>
          <h3>${copy.privacyTitle}</h3>
          <p>${copy.privacyBody}</p>
        </div>
      </div>
    `;

    bindAuthModalControls();
  }

  function setAuthModalOpen(isOpen) {
    const overlay = q("authModal");
    if (!overlay) return;
    overlay.classList.toggle("show", isOpen);
    overlay.setAttribute("aria-hidden", isOpen ? "false" : "true");
    document.body.classList.toggle("auth-modal-open", isOpen);
    if (isOpen) {
      renderAuthModal();
      q("authUsernameInput")?.focus();
    }
  }

  function ensureAuthModal() {
    if (q("authModal")) return;
    const overlay = document.createElement("div");
    overlay.id = "authModal";
    overlay.className = "auth-modal-overlay";
    overlay.setAttribute("aria-hidden", "true");
    overlay.innerHTML = `
      <div class="auth-modal-card" id="authModalPanel" role="dialog" aria-modal="true" aria-labelledby="authModalTitle"></div>
    `;

    overlay.addEventListener("click", (event) => {
      if (event.target === overlay) setAuthModalOpen(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setAuthModalOpen(false);
    });

    document.body.appendChild(overlay);
    renderAuthModal();
  }

  function bindProfileModalTrigger() {
    const profile = document.querySelector(".top-actions .profile-icon");
    if (!profile || profile.dataset.authBound === "1") return;

    profile.dataset.authBound = "1";
    profile.removeAttribute("aria-hidden");
    profile.setAttribute("role", "button");
    profile.setAttribute("tabindex", "0");
    profile.setAttribute("aria-haspopup", "dialog");
    profile.setAttribute("aria-label", state.lang === "zh" ? "打开注册与登录弹窗" : "Open registration and login dialog");
    profile.classList.add("profile-icon-button");

    const openModal = () => setAuthModalOpen(true);
    profile.addEventListener("click", openModal);
    profile.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openModal();
      }
    });

    document.addEventListener("app:lang", () => {
      profile.setAttribute("aria-label", state.lang === "zh" ? "打开注册与登录弹窗" : "Open registration and login dialog");
      if (q("authModal")?.classList.contains("show")) renderAuthModal();
    });
  }

  function renderCommonPage() {
    const p = pageData();
    if (q("speechText")) {
      const speech = state.page === "lobby" && lobbyGuideState.advanced && p.speechNext ? p.speechNext : (p.speech || "");
      q("speechText").textContent = speech;
    }
    q("hintBtn") && (q("hintBtn").textContent = p.hint || "Hint");
    q("verifyBtn") && (q("verifyBtn").textContent = p.verify || "Verify");
    q("finishBtn") && (q("finishBtn").textContent = p.finish || "Finish");
    q("rulesTitle") && (q("rulesTitle").textContent = p.rulesTitle || t().shell.rulesLabel || "Rules");

    if (q("rulesList") && p.rules) {
      if (state.page === "tangent" || state.page === "engine" || state.page === "potion") {
        q("rulesList").className = "engine-rules-list";
        q("rulesList").innerHTML = p.rules.map((r) => `
          <li class="rule-card">
            <button class="rule-card-toggle" type="button" aria-expanded="false" aria-label="${plainText(r)}">
              <span class="rule-card-body">${decorateRuleBody(r)}</span>
              <span class="rule-card-arrow" aria-hidden="true"></span>
            </button>
          </li>
        `).join("");
        attachRuleCards(q("rulesList"));
      } else {
        q("rulesList").className = "";
        q("rulesList").innerHTML = p.rules.map((r) => `<li>${r}</li>`).join("");
      }
    }

    if (q("doneTitle") && p.doneTitle) q("doneTitle").textContent = p.doneTitle;
    if (q("doneBtn1") && p.doneButtons) {
      q("doneBtn1").textContent = p.doneButtons[0];
      q("doneBtn2").textContent = p.doneButtons[1];
      q("doneBtn3").textContent = p.doneButtons[2];
    }
    const doneStars = q("doneModal")?.querySelector(".stars");
    if (doneStars && state.page !== "lobby") {
      doneStars.textContent = renderStars(getStoredStars(state.page) ?? 5);
    }
  }

  function renderLobby() {
    if (state.page !== "lobby") return;
    const p = pageData();
    const cards = q("lobbyCards");
    if (!cards) return;
    const imgMap = { tangent: "image/game1.jpeg", engine: "image/game2.png", potion: "image/game3.jpeg" };
    const hrefMap = { tangent: "level-1-tangent-lock.html", engine: "level-2-circle-engine.html", potion: "level-3-formula-potion-lab.html" };

    cards.innerHTML = p.cards.map((c, index) => {
      const done = localStorage.getItem(doneKey(c.id)) === "1";
      const stars = getStoredStars(c.id);
      const title = /[\u4e00-\u9fff]/.test(c.title) ? c.title.replace(/\\n/g, "") : c.title.replace(/\\n/g, " ");
      const playHeading = c.id === "potion" ? `<div class="lobby-card-topline">Let's<br>play game!</div>` : "";
      return `
      <article class="lobby-card" data-href="${hrefMap[c.id]}" data-card-index="${index}">
        <div class="lobby-card-shell">
          ${playHeading}
          <div class="lobby-orbit-card">
            <div class="lobby-orbit-halo"></div>
            <div class="stars ${done ? "done" : "pending"}">${stars == null ? "☆☆☆☆☆" : renderStars(stars)}</div>
            <div class="mini"><img src="${imgMap[c.id]}" alt="${c.id}"></div>
          </div>
          <div class="lobby-card-copy">
            <h3>${title}</h3>
            <p>${c.desc}</p>
          </div>
        </div>
      </article>`;
    }).join("");

    [...cards.querySelectorAll(".lobby-card")].forEach((card) => {
      card.addEventListener("click", () => {
        const href = card.dataset.href;
        if (href) playAudioThenNavigate("出现.mp3", href, 900);
      });
    });

    requestAnimationFrame(drawLobbyArrows);
  }

  function triggerLobbySpeechAnimation() {
    const speech = q("speechText");
    if (!speech) return;

    speech.classList.remove("speech-pop");
    void speech.offsetWidth;
    speech.classList.add("speech-pop");

    if (lobbyGuideState.speechTimer) {
      window.clearTimeout(lobbyGuideState.speechTimer);
    }
    lobbyGuideState.speechTimer = window.setTimeout(() => {
      speech.classList.remove("speech-pop");
      lobbyGuideState.speechTimer = null;
    }, 520);
  }

  function bindLobbyMonsterGuide() {
    if (state.page !== "lobby") return;
    const trigger = q("lobbyMonsterTrigger");
    const speech = q("speechText");
    if (!trigger || !speech || trigger.dataset.bound === "1") return;

    trigger.dataset.bound = "1";
    trigger.setAttribute("aria-label", state.lang === "zh" ? "点击小怪兽获取提示" : "Click the monster for a hint");

    const updateMonsterLabel = () => {
      trigger.setAttribute("aria-label", state.lang === "zh" ? "点击小怪兽获取提示" : "Click the monster for a hint");
    };

    trigger.addEventListener("click", () => {
      lobbyGuideState.advanced = true;
      trigger.classList.remove("monster-shake");
      void trigger.offsetWidth;
      trigger.classList.add("monster-shake");
      renderCommonPage();
      triggerLobbySpeechAnimation();
    });

    trigger.addEventListener("animationend", (event) => {
      if (event.animationName === "lobby-monster-bounce-shake") {
        trigger.classList.remove("monster-shake");
      }
    });

    document.addEventListener("app:lang", updateMonsterLabel);
  }

  function cardCircleCenter(boxRect, selector) {
    const circle = document.querySelector(selector)?.querySelector(".lobby-orbit-card");
    if (!circle) return null;
    const rect = circle.getBoundingClientRect();
    return {
      x: rect.left - boxRect.left + rect.width / 2,
      y: rect.top - boxRect.top + rect.height / 2,
      r: rect.width / 2
    };
  }

  function pointOnCircleToward(from, to, radius) {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const dist = Math.hypot(dx, dy) || 1;
    return {
      x: from.x + (dx / dist) * radius,
      y: from.y + (dy / dist) * radius
    };
  }

  function buildCurve(start, end, pullY = 0, pullX = 0) {
    const midX = (start.x + end.x) / 2;
    return `M ${start.x.toFixed(1)} ${start.y.toFixed(1)} C ${(midX + pullX).toFixed(1)} ${(start.y + pullY).toFixed(1)}, ${(midX - pullX).toFixed(1)} ${(end.y - pullY).toFixed(1)}, ${end.x.toFixed(1)} ${end.y.toFixed(1)}`;
  }

  function drawLobbyArrows() {
    if (state.page !== "lobby") return;
    const box = document.querySelector('body[data-page="lobby"] .game-box');
    if (!box || window.innerWidth <= 1180) return;

    const boxRect = box.getBoundingClientRect();
    if (!boxRect.width || !boxRect.height) return;

    const tangent = cardCircleCenter(boxRect, '.lobby-card[data-href="level-1-tangent-lock.html"]');
    const engine = cardCircleCenter(boxRect, '.lobby-card[data-href="level-2-circle-engine.html"]');
    const potion = cardCircleCenter(boxRect, '.lobby-card[data-href="level-3-formula-potion-lab.html"]');
    if (!tangent || !engine || !potion) return;

    let svg = box.querySelector(".lobby-arrow-overlay");
    if (!svg) {
      svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("class", "lobby-arrow-overlay");
      svg.setAttribute("aria-hidden", "true");
      svg.innerHTML = `
        <defs>
          <marker id="lobbyArrowHead" markerWidth="12" markerHeight="12" refX="9" refY="6" orient="auto" markerUnits="userSpaceOnUse">
            <path d="M0,0 L12,6 L0,12" class="lobby-arrow-head"></path>
          </marker>
        </defs>
        <path class="lobby-arrow-path lobby-arrow-path-1"></path>
        <path class="lobby-arrow-path lobby-arrow-path-2"></path>
        <path class="lobby-arrow-path lobby-arrow-path-3"></path>`;
      box.appendChild(svg);
    }

    svg.setAttribute("viewBox", `0 0 ${boxRect.width} ${boxRect.height}`);

    const p1End = pointOnCircleToward(engine, tangent, engine.r);
    const p2Start = pointOnCircleToward(engine, { x: potion.x, y: potion.y - 44 }, engine.r);
    const p2End = pointOnCircleToward(potion, { x: engine.x + 54, y: engine.y + 24 }, potion.r);
    const p3Start = pointOnCircleToward(potion, { x: boxRect.width + 80, y: boxRect.height + 24 }, potion.r);
    const p3End = { x: boxRect.width - 72, y: boxRect.height - 54 };

    svg.querySelector(".lobby-arrow-path-1")?.setAttribute(
      "d",
      `M ${tangent.x.toFixed(1)} ${tangent.y.toFixed(1)} C ${(tangent.x - 86).toFixed(1)} ${(tangent.y + 84).toFixed(1)}, ${(p1End.x - 42).toFixed(1)} ${(p1End.y - 28).toFixed(1)}, ${p1End.x.toFixed(1)} ${p1End.y.toFixed(1)}`
    );
    svg.querySelector(".lobby-arrow-path-2")?.setAttribute(
      "d",
      `M ${p2Start.x.toFixed(1)} ${p2Start.y.toFixed(1)} C ${(p2Start.x + 98).toFixed(1)} ${(p2Start.y + 14).toFixed(1)}, ${(p2End.x - 42).toFixed(1)} ${(p2End.y + 24).toFixed(1)}, ${p2End.x.toFixed(1)} ${p2End.y.toFixed(1)}`
    );
    svg.querySelector(".lobby-arrow-path-3")?.setAttribute(
      "d",
      `M ${p3Start.x.toFixed(1)} ${p3Start.y.toFixed(1)} C ${(p3Start.x + 54).toFixed(1)} ${(p3Start.y + 86).toFixed(1)}, ${(p3End.x - 162).toFixed(1)} ${(p3End.y - 34).toFixed(1)}, ${p3End.x.toFixed(1)} ${p3End.y.toFixed(1)}`
    );
  }

  function initSettings() {
    q("settingsToggle")?.addEventListener("click", () => q("settingsMenu")?.classList.toggle("show"));

    document.addEventListener("click", (e) => {
      const menu = q("settingsMenu");
      const btn = q("settingsToggle");
      if (!menu || !btn) return;
      if (!menu.contains(e.target) && !btn.contains(e.target)) menu.classList.remove("show");
    });

    q("toggleLang")?.addEventListener("click", () => {
      state.lang = state.lang === "en" ? "zh" : "en";
      localStorage.setItem(storage.lang, state.lang);
      syncLanguageTypography();
      renderShell();
      renderCommonPage();
      renderLobby();
      document.dispatchEvent(new CustomEvent("app:lang"));
    });

    q("toggleMode")?.addEventListener("click", () => {
      state.mode = (state.mode + 1) % 3;
      localStorage.setItem(storage.mode, String(state.mode));
      document.body.dataset.mode = String(state.mode);
      renderShell();
    });

    q("toggleVoice")?.addEventListener("click", () => {
      state.voice = !state.voice;
      localStorage.setItem(storage.voice, state.voice ? "on" : "off");
      renderShell();
    });

    q("toggleFontSize")?.addEventListener("click", () => {
      state.fontSize = (state.fontSize + 1) % fontScales.length;
      localStorage.setItem(storage.fontSize, String(state.fontSize));
      applyFontSize();
      renderShell();
      document.dispatchEvent(new CustomEvent("app:font-size"));
    });
  }

  function initModalButtons() {
    q("doneBtn1")?.addEventListener("click", () => location.reload());
    q("doneBtn2")?.addEventListener("click", () => (location.href = "lobby.html"));
    q("doneBtn3")?.addEventListener("click", () => {
      if (state.page === "tangent") location.href = "level-2-circle-engine.html";
      else if (state.page === "engine") location.href = "level-3-formula-potion-lab.html";
      else location.href = "lobby.html";
    });
    q("hintBtn")?.addEventListener("click", () => {
      const dynamic = q("speechText") ? q("speechText").textContent : "";
      speak(dynamic || pageData().speech);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyFontSize();
    syncLanguageTypography();
    document.body.dataset.mode = String(state.mode);
    renderShell();
    renderCommonPage();
    renderLobby();
    ensureAuthModal();
    bindProfileModalTrigger();
    bindLobbyMonsterGuide();
    initSettings();
    initModalButtons();
    initAutoSpeech();
    stopBgmLoop();
    window.addEventListener("resize", drawLobbyArrows);
    document.addEventListener("app:font-size", () => requestAnimationFrame(drawLobbyArrows));
    document.addEventListener("app:lang", () => requestAnimationFrame(drawLobbyArrows));
  });

  window.AppShell = {
    get lang() { return state.lang; },
    get page() { return state.page; },
    get copy() { return pageData(); },
    autoSpeak,
    noteHintUse() {
      state.hintsUsed += 1;
    },
    resetRunStats() {
      state.hintsUsed = 0;
    },
    currentStars,
    stopBgm: stopBgmLoop,
    startBgm: startBgmLoop,
    speak,
    showDoneModal() {
      if (state.page === "tangent" || state.page === "engine" || state.page === "potion") {
        localStorage.setItem(doneKey(state.page), "1");
        localStorage.setItem(starKey(state.page), String(currentStars()));
      }
      const doneStars = q("doneModal")?.querySelector(".stars");
      if (doneStars && state.page !== "lobby") doneStars.textContent = renderStars(currentStars());
      launchCelebration({ count: 40 });
      q("doneModal")?.classList.add("show");
    },
    launchCelebration,
    setInfo(msg) { q("stageInfo") && (q("stageInfo").textContent = msg); }
  };
})();
