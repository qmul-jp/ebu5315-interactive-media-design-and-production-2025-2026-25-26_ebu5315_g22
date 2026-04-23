(function () {
  let chatMounted = false;
  let intelligencePromise = null;

  function getSharedAssetPath(fileName) {
    return new URL(`../shared/${fileName}`, window.location.href).toString();
  }

  function getVendorAssetPath(fileName) {
    return new URL(`../vendor/${fileName}`, window.location.href).toString();
  }

  function loadScriptOnce(src) {
    const existing = document.querySelector(`script[data-chat-shared-src="${src}"]`);
    if (existing) {
      return existing.dataset.loaded === "true"
        ? Promise.resolve()
        : new Promise((resolve, reject) => {
            existing.addEventListener("load", resolve, { once: true });
            existing.addEventListener("error", reject, { once: true });
          });
    }

    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.dataset.chatSharedSrc = src;
      script.addEventListener("load", () => {
        script.dataset.loaded = "true";
        resolve();
      }, { once: true });
      script.addEventListener("error", reject, { once: true });
      document.head.appendChild(script);
    });
  }

  function getIntelligence() {
    if (!intelligencePromise) {
      intelligencePromise = loadScriptOnce(getSharedAssetPath("chat-intelligence.js"))
        .then(() => {
          if (!window.CircleChatIntelligence) {
            throw new Error("Shared chat intelligence module is unavailable.");
          }

          const assistant = window.CircleChatIntelligence.createAssistant({
            ml5Src: getVendorAssetPath("ml5.min.js")
          });
          assistant.startWarmup();
          return assistant;
        })
        .catch((error) => {
          console.warn("Falling back to basic local chat replies.", error);
          return null;
        });
    }

    return intelligencePromise;
  }

  function getInitialChatBodyMarkup() {
    return `
      <div class="chat-message ai-message">
        <div class="chat-avatar">🤖</div>
        <div class="chat-content">
          <div class="chat-text">Welcome! How can I help you with circle theorems today?</div>
          <div class="chat-options">
            <p>You can ask me to:</p>
            <ul>
              <li>Explain any circle rule</li>
              <li>Show step-by-step proofs</li>
              <li>Answer exam-style questions</li>
              <li>Help with homework problems</li>
            </ul>
            <p>Just type your questions below!</p>
          </div>
        </div>
      </div>
    `;
  }

  function getChatMarkup() {
    return `
      <div class="chat-widget" id="globalChatWidget">
        <button type="button" class="chat-icon" id="chatToggleBtn" aria-label="Open chat">🤖</button>

        <div class="chatbox" id="chatbox" aria-hidden="true">
          <div class="chat-header" id="chatDragHandle">
            <span class="chat-title">Chat</span>
            <button type="button" class="chat-close" id="chatCloseBtn" aria-label="Close chat">✖</button>
          </div>

          <div class="chat-body" id="chatBody">
            ${getInitialChatBodyMarkup()}
          </div>

          <div class="chat-input">
            <div class="input-with-voice">
              <input id="chatInput" type="text" placeholder="Type your question here...">
              <button type="button" class="voice-input-btn" id="chatVoiceBtn" title="Voice input">🎤 Voice</button>
            </div>
            <div class="chat-buttons">
              <button type="button" class="chat-send" id="chatSendBtn">Send</button>
              <button type="button" class="chat-clear" id="chatClearBtn">Clear</button>
            </div>
          </div>

          <div class="chat-footer">
            <p class="chat-disclaimer">This chat does not store your personal data. Questions are used only to help you learn.</p>
          </div>
        </div>
      </div>
    `;
  }

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function clampChatWidgetToViewport(widget) {
    if (!widget) return;

    const rect = widget.getBoundingClientRect();
    const maxLeft = window.innerWidth - widget.offsetWidth - 8;
    const maxTop = window.innerHeight - widget.offsetHeight - 8;

    widget.style.left = `${clamp(rect.left, 8, Math.max(8, maxLeft))}px`;
    widget.style.top = `${clamp(rect.top, 8, Math.max(8, maxTop))}px`;
    widget.style.right = "auto";
    widget.style.bottom = "auto";
  }

  function setupDragging(widget) {
    const dragHandle = document.getElementById("chatDragHandle");
    const toggleBtn = document.getElementById("chatToggleBtn");
    if (!widget || !dragHandle || !toggleBtn) return;

    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let startLeft = 0;
    let startTop = 0;
    let moved = false;

    function getRect() {
      return widget.getBoundingClientRect();
    }

    function startDrag(clientX, clientY) {
      const rect = getRect();
      isDragging = true;
      moved = false;
      startX = clientX;
      startY = clientY;
      startLeft = rect.left;
      startTop = rect.top;

      widget.style.left = `${rect.left}px`;
      widget.style.top = `${rect.top}px`;
      widget.style.right = "auto";
      widget.style.bottom = "auto";
    }

    function moveDrag(clientX, clientY) {
      if (!isDragging) return;

      const dx = clientX - startX;
      const dy = clientY - startY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;

      const widgetWidth = widget.offsetWidth;
      const widgetHeight = widget.offsetHeight;
      const maxLeft = window.innerWidth - widgetWidth - 8;
      const maxTop = window.innerHeight - widgetHeight - 8;

      const nextLeft = clamp(startLeft + dx, 8, Math.max(8, maxLeft));
      const nextTop = clamp(startTop + dy, 8, Math.max(8, maxTop));

      widget.style.left = `${nextLeft}px`;
      widget.style.top = `${nextTop}px`;
    }

    function endDrag() {
      isDragging = false;
    }

    function bindPointerStart(el) {
      el.addEventListener("mousedown", (e) => {
        if (e.target.closest(".chat-close")) return;
        startDrag(e.clientX, e.clientY);
      });

      el.addEventListener("touchstart", (e) => {
        if (e.target.closest(".chat-close")) return;
        const touch = e.touches[0];
        startDrag(touch.clientX, touch.clientY);
      }, { passive: true });
    }

    bindPointerStart(dragHandle);
    bindPointerStart(toggleBtn);

    document.addEventListener("mousemove", (e) => moveDrag(e.clientX, e.clientY));
    document.addEventListener("mouseup", endDrag);

    document.addEventListener("touchmove", (e) => {
      if (!isDragging) return;
      const touch = e.touches[0];
      moveDrag(touch.clientX, touch.clientY);
    }, { passive: false });

    document.addEventListener("touchend", endDrag);

    toggleBtn.addEventListener("click", (e) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    }, true);

  }

  function setupLoadingVisibility(widget) {
    if (!widget) return;

    const shouldHideOnLoading = document.body.dataset.hideChatOnLoading === "true";
    if (!shouldHideOnLoading) return;

    const loadingOverlay = document.getElementById("loading-overlay");
    if (!loadingOverlay) return;

    function updateVisibility() {
      const hidden =
        loadingOverlay.classList.contains("hidden") ||
        loadingOverlay.style.display === "none" ||
        getComputedStyle(loadingOverlay).display === "none" ||
        getComputedStyle(loadingOverlay).opacity === "0" ||
        getComputedStyle(loadingOverlay).visibility === "hidden";

      widget.classList.toggle("hidden-by-loading", !hidden);
    }

    updateVisibility();

    const observer = new MutationObserver(updateVisibility);
    observer.observe(loadingOverlay, {
      attributes: true,
      attributeFilter: ["class", "style"]
    });

    window.addEventListener("load", () => {
      setTimeout(updateVisibility, 100);
      setTimeout(updateVisibility, 800);
      setTimeout(updateVisibility, 1800);
    });
  }

  function bindChatEvents() {
    const widget = document.getElementById("globalChatWidget");
    const chatbox = document.getElementById("chatbox");
    const toggleBtn = document.getElementById("chatToggleBtn");
    const closeBtn = document.getElementById("chatCloseBtn");
    const sendBtn = document.getElementById("chatSendBtn");
    const clearBtn = document.getElementById("chatClearBtn");
    const input = document.getElementById("chatInput");
    const body = document.getElementById("chatBody");
    const voiceBtn = document.getElementById("chatVoiceBtn");

    if (!widget || !chatbox || !toggleBtn || !closeBtn || !sendBtn || !clearBtn || !input || !body) {
      return;
    }

    function positionChatbox() {
      const gap = 12;
      const iconRect = toggleBtn.getBoundingClientRect();
      const widgetRect = widget.getBoundingClientRect();

      const wasHidden = !chatbox.classList.contains("show");
      if (wasHidden) {
        chatbox.style.visibility = "hidden";
        chatbox.classList.add("show");
      }

      const boxWidth = chatbox.offsetWidth;
      const boxHeight = chatbox.offsetHeight;

      if (wasHidden) {
        chatbox.classList.remove("show");
        chatbox.style.visibility = "";
      }

      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const iconCenterX = iconRect.left + iconRect.width / 2;
      const iconCenterY = iconRect.top + iconRect.height / 2;
      const spaceRight = viewportWidth - iconRect.right;
      const spaceLeft = iconRect.left;
      const spaceTop = iconRect.top;
      const spaceBottom = viewportHeight - iconRect.bottom;

      let left;
      let top;

      if (spaceTop >= boxHeight + gap) {
        top = iconRect.top - widgetRect.top - boxHeight - gap;
        left = iconCenterX - widgetRect.left - boxWidth / 2;
      } else if (spaceBottom >= boxHeight + gap) {
        top = iconRect.bottom - widgetRect.top + gap;
        left = iconCenterX - widgetRect.left - boxWidth / 2;
      } else if (spaceLeft >= boxWidth + gap) {
        top = iconCenterY - widgetRect.top - boxHeight / 2;
        left = iconRect.left - widgetRect.left - boxWidth - gap;
      } else if (spaceRight >= boxWidth + gap) {
        top = iconCenterY - widgetRect.top - boxHeight / 2;
        left = iconRect.right - widgetRect.left + gap;
      } else {
        left = iconCenterX - widgetRect.left - boxWidth / 2;
        top = iconCenterY - widgetRect.top - boxHeight / 2;
      }

      const minLeft = 8 - widgetRect.left;
      const minTop = 8 - widgetRect.top;
      const maxLeft = viewportWidth - widgetRect.left - boxWidth - 8;
      const maxTop = viewportHeight - widgetRect.top - boxHeight - 8;

      chatbox.style.left = `${Math.min(Math.max(left, minLeft), maxLeft)}px`;
      chatbox.style.top = `${Math.min(Math.max(top, minTop), maxTop)}px`;
    }

function toggleChat(forceOpen) {
  const shouldOpen =
    typeof forceOpen === "boolean" ? forceOpen : !chatbox.classList.contains("show");

  if (shouldOpen) {
    positionChatbox();
  }

  chatbox.classList.toggle("show", shouldOpen);
  chatbox.setAttribute("aria-hidden", shouldOpen ? "false" : "true");

  if (shouldOpen) {
    setTimeout(() => {
      positionChatbox();
      input.focus();
    }, 0);
  }
}

    function appendUserMessage(text) {
      const userMessage = document.createElement("div");
      userMessage.className = "chat-message user-message";
      userMessage.innerHTML = `
        <div class="chat-content">
          <div class="chat-text"></div>
        </div>
        <div class="chat-avatar">👤</div>
      `;
      userMessage.querySelector(".chat-text").textContent = text;
      body.appendChild(userMessage);
      body.scrollTop = body.scrollHeight;
    }

    function appendAiMessage(text) {
      const aiMessage = document.createElement("div");
      aiMessage.className = "chat-message ai-message";
      aiMessage.innerHTML = `
        <div class="chat-avatar">🤖</div>
        <div class="chat-content">
          <div class="chat-text"></div>
        </div>
      `;
      aiMessage.querySelector(".chat-text").textContent = text;
      body.appendChild(aiMessage);
      body.scrollTop = body.scrollHeight;
    }

    async function sendMsg() {
      const value = input.value.trim();
      if (!value) return;

      appendUserMessage(value);
      input.value = "";

      const assistant = await getIntelligence();
      if (assistant && typeof assistant.respond === "function") {
        const result = await assistant.respond(value);
        setTimeout(() => appendAiMessage(result.reply), 180);
        return;
      }

      setTimeout(() => {
        appendAiMessage("I can explain circle rules, suggest practice questions, and guide homework step by step. Try asking about a specific theorem.");
      }, 180);
    }

    function clearChatInput() {
      const resetChat = () => {
        body.innerHTML = getInitialChatBodyMarkup();
        input.value = "";
        body.scrollTop = 0;
        input.focus();
      };

      if (typeof window.showDangerConfirm === "function") {
        window.showDangerConfirm({
          titleKey: "confirmChatClearTitle",
          descriptionKey: "confirmChatClearDesc",
          actionLabelKey: "confirmChatClearAction",
          onConfirm: resetChat
        });
        return;
      }

      if (typeof window.dispatchEvent === "function") {
        window.dispatchEvent(new CustomEvent("gc:request-danger-confirm", {
          detail: {
            titleKey: "confirmChatClearTitle",
            descriptionKey: "confirmChatClearDesc",
            actionLabelKey: "confirmChatClearAction",
            onConfirm: resetChat
          }
        }));
        return;
      }

      const confirmed = window.confirm("Clear the current chat? This action cannot be undone.");
      if (confirmed) resetChat();
    }

    toggleBtn.addEventListener("click", () => toggleChat());
    closeBtn.addEventListener("click", () => toggleChat(false));
    sendBtn.addEventListener("click", sendMsg);
    clearBtn.addEventListener("click", clearChatInput);

    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        sendMsg();
      }
    });

    if (voiceBtn) {
      voiceBtn.addEventListener("click", () => {
        if (typeof window.startListening === "function") {
          window.startListening(input);
        }
      });
    }

    setupDragging(widget);
    setupLoadingVisibility(widget);
    getIntelligence();

    if (typeof ResizeObserver === "function") {
      const resizeObserver = new ResizeObserver(() => {
        clampChatWidgetToViewport(widget);
      });
      resizeObserver.observe(chatbox);
    }

    window.addEventListener("resize", () => {
      clampChatWidgetToViewport(widget);
      if (chatbox.classList.contains("show")) {
        positionChatbox();
      }
    });

    window.toggleChat = toggleChat;
    window.sendMsg = sendMsg;
    window.clearChatInput = clearChatInput;
  }

  function mountChatWidget() {
    if (chatMounted) return;
    chatMounted = true;

    if (!document.getElementById("globalChatWidget")) {
      document.body.insertAdjacentHTML("beforeend", getChatMarkup());
    }

    const widget = document.getElementById("globalChatWidget");
    if (widget) {
      widget.style.left = "";
      widget.style.top = "";
      widget.style.right = "";
      widget.style.bottom = "";
    }

    bindChatEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountChatWidget);
  } else {
    mountChatWidget();
  }
})();
