(function () {
  const storage = { lang: "gc_lang", mode: "gc_mode", voice: "gc_voice", fontSize: "gc_font_size" };
  const doneKey = (page) => `gc_done_${page}`;
  const fontScales = [0.9, 1, 1.12];
  const state = {
    lang: localStorage.getItem(storage.lang) || "en",
    mode: Number(localStorage.getItem(storage.mode) || 0),
    voice: localStorage.getItem(storage.voice) !== "off",
    fontSize: Number(localStorage.getItem(storage.fontSize) || 1),
    page: document.body.dataset.page || "lobby"
  };

  const q = (id) => document.getElementById(id);
  const t = () => window.GAME_CONTENT.languages[state.lang];
  const pageData = () => t()[state.page];

  function plainText(html) {
    const temp = document.createElement("div");
    temp.innerHTML = html;
    return temp.textContent || temp.innerText || "";
  }

  function attachRuleCards(list) {
    if (!list || list.dataset.ruleCardsBound === "1") return;
    list.dataset.ruleCardsBound = "1";
  }

  function applyFontSize() {
    const scale = fontScales[state.fontSize] || fontScales[1];
    document.documentElement.style.setProperty("--font-scale", String(scale));
  }

  function speak(text) {
    if (!state.voice || !window.speechSynthesis || !text) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = state.lang === "zh" ? "zh-CN" : "en-US";
    window.speechSynthesis.speak(u);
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

  function renderCommonPage() {
    const p = pageData();
    q("speechText") && (q("speechText").textContent = p.speech || "");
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
              <span class="rule-card-body">${r}</span>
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
      const title = /[\u4e00-\u9fff]/.test(c.title) ? c.title.replace(/\\n/g, "") : c.title.replace(/\\n/g, " ");
      return `
      <article class="lobby-card" data-href="${hrefMap[c.id]}" data-card-index="${index}">
        <div class="lobby-card-shell">
          <div class="lobby-orbit-card">
            <div class="lobby-orbit-halo"></div>
            <div class="stars ${done ? "done" : "pending"}">${c.stars}</div>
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
        if (href) location.href = href;
      });
    });

    requestAnimationFrame(drawLobbyArrows);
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
    document.body.dataset.mode = String(state.mode);
    renderShell();
    renderCommonPage();
    renderLobby();
    initSettings();
    initModalButtons();
    window.addEventListener("resize", drawLobbyArrows);
    document.addEventListener("app:font-size", () => requestAnimationFrame(drawLobbyArrows));
    document.addEventListener("app:lang", () => requestAnimationFrame(drawLobbyArrows));
  });

  window.AppShell = {
    get lang() { return state.lang; },
    get page() { return state.page; },
    get copy() { return pageData(); },
    speak,
    showDoneModal() {
      if (state.page === "tangent" || state.page === "engine" || state.page === "potion") {
        localStorage.setItem(doneKey(state.page), "1");
      }
      q("doneModal")?.classList.add("show");
    },
    setInfo(msg) { q("stageInfo") && (q("stageInfo").textContent = msg); }
  };
})();






