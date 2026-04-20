(function () {
  var storage = {
    lang: 'gc_lang',
    mode: 'gc_mode',
    fontIndex: 'gc_font_size',
    fontPercent: 'gc_unified_font_percent',
    darkMode: 'gc_unified_dark_mode',
    eyeMode: 'gc_unified_eye_mode',
    accessibility: 'gc_unified_accessibility_mode'
  };

  function qs(selector, root) {
    return (root || document).querySelector(selector);
  }

  function qsa(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  function createEl(tag, className) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    return el;
  }

  function getContext() {
    if (document.body.classList.contains('unified-head-c') && qs('.topbar') && qs('.settings-btn')) return 'c';
    if (qs('.header') && qs('.settings-container')) return 'a';
    if (qs('.topbar') && qs('#settingsToggle')) return 'b';
    return null;
  }

  function getBool(key) {
    return localStorage.getItem(key) === '1';
  }

  function setBool(key, value) {
    localStorage.setItem(key, value ? '1' : '0');
  }

  function getStoredMode() {
    var mode = localStorage.getItem(storage.mode);
    if (mode === '1' || mode === '2' || mode === '0') return mode;
    if (getBool(storage.darkMode)) return '1';
    if (getBool(storage.eyeMode)) return '2';
    return '0';
  }

  function persistMode(mode) {
    localStorage.setItem(storage.mode, mode);
    setBool(storage.darkMode, mode === '1');
    setBool(storage.eyeMode, mode === '2');
  }

  function getFontPercent() {
    var unified = Number(localStorage.getItem(storage.fontPercent));
    if (!Number.isNaN(unified) && unified >= 85 && unified <= 130) {
      return unified;
    }

    var legacyIndex = localStorage.getItem(storage.fontIndex);
    if (legacyIndex === '0') return 90;
    if (legacyIndex === '2') return 112;
    if (legacyIndex === '1') return 100;

    var legacyA = localStorage.getItem('fontSize');
    if (legacyA === 'small') return 90;
    if (legacyA === 'large') return 120;
    if (legacyA === 'xlarge') return 140;
    return 100;
  }

  function syncLegacyFontKeys(percent) {
    localStorage.setItem(storage.fontPercent, String(percent));

    var index = 1;
    if (percent <= 92) index = 0;
    else if (percent >= 108) index = 2;
    localStorage.setItem(storage.fontIndex, String(index));

    var aSize = 'medium';
    if (percent <= 95) aSize = 'small';
    else if (percent >= 130) aSize = 'xlarge';
    else if (percent >= 110) aSize = 'large';
    localStorage.setItem('fontSize', aSize);
  }

  function currentLanguageButtonText(context) {
    if (context === 'a') {
      var aValue = qs('#languageValue');
      return aValue && /中文/i.test(aValue.textContent) ? 'EN' : '中文';
    }

    if (context === 'b') {
      var bValue = qs('#settingValue1');
      return bValue && /中文/i.test(bValue.textContent) ? 'EN' : '中文';
    }

    var cValue = qs('#settingsLangBtn');
    return cValue && /中文/i.test(cValue.textContent) ? 'EN' : '中文';
  }

  function applyFontScale(percent) {
    var scale = (Number(percent) || 100) / 100;
    document.documentElement.style.setProperty('--font-scale', scale.toFixed(2));
    return Math.round(scale * 100);
  }

  function applyThemeState(context) {
    var mode = getStoredMode();
    var accessEnabled = getBool(storage.accessibility);
    var effectivePercent = applyFontScale(getFontPercent());
    var darkEnabled = mode === '1';
    var eyeEnabled = mode === '2';

    document.body.classList.toggle('dark-mode', darkEnabled);
    document.body.classList.toggle('eye-mode', eyeEnabled);
    document.body.classList.toggle('accessibility-mode', accessEnabled);

    if (context === 'a') {
      document.body.classList.remove('device-mode-day', 'device-mode-night', 'device-mode-eye-care');
      document.body.classList.add(darkEnabled ? 'device-mode-night' : (eyeEnabled ? 'device-mode-eye-care' : 'device-mode-day'));
      if (typeof window.deviceMode !== 'undefined') {
        window.deviceMode = darkEnabled ? 'night' : (eyeEnabled ? 'eye-care' : 'day');
      }
      if (typeof window.applyCardColors === 'function') {
        window.applyCardColors();
      }
    }

    if (context === 'b') {
      document.body.dataset.mode = mode;
    }

    var fontValue = qs('.unified-settings-value[data-role="font-value"]');
    if (fontValue) fontValue.textContent = effectivePercent + '%';

    var slider = qs('.unified-font-slider');
    if (slider) slider.value = String(getFontPercent());

    var darkToggle = qs('#unifiedDarkToggle');
    var eyeToggle = qs('#unifiedEyeToggle');
    var accessToggle = qs('#unifiedAccessToggle');
    if (darkToggle) darkToggle.checked = darkEnabled;
    if (eyeToggle) eyeToggle.checked = eyeEnabled;
    if (accessToggle) accessToggle.checked = accessEnabled;

    var langBtn = qs('#unifiedLangBtn');
    if (langBtn) langBtn.textContent = currentLanguageButtonText(context);
  }

  function triggerLanguage(context) {
    if (context === 'a' && typeof window.toggleLanguage === 'function') {
      window.toggleLanguage();
      return;
    }

    var toggleLang = qs('#toggleLang');
    if (toggleLang) {
      toggleLang.click();
      return;
    }

    var legacyLangBtn = qs('#settingsLangBtn');
    if (context === 'c' && legacyLangBtn) {
      legacyLangBtn.click();
      return;
    }

    localStorage.setItem(storage.lang, localStorage.getItem(storage.lang) === 'zh' ? 'en' : 'zh');
  }

  function cloneWithoutListeners(button) {
    var clone = button.cloneNode(true);
    button.parentNode.replaceChild(clone, button);
    return clone;
  }

  function mountPanel(context, settingsButton) {
    var panel = createEl('div', 'unified-settings-panel hidden');
    panel.innerHTML = [
      '<div class="unified-settings-title">Settings</div>',
      '<div class="unified-settings-row">',
      '  <span class="unified-settings-label">Language</span>',
      '  <button type="button" class="unified-settings-lang" id="unifiedLangBtn">中文</button>',
      '</div>',
      '<div class="unified-settings-row column">',
      '  <div class="unified-settings-topline">',
      '    <span class="unified-settings-label">Font Size</span>',
      '    <span class="unified-settings-value" data-role="font-value">100%</span>',
      '  </div>',
      '  <input type="range" min="85" max="130" step="5" value="100" class="unified-font-slider" />',
      '</div>',
      '<div class="unified-settings-row">',
      '  <span class="unified-settings-label">Dark Mode</span>',
      '  <label class="unified-switch"><input type="checkbox" id="unifiedDarkToggle"><span class="unified-slider"></span></label>',
      '</div>',
      '<div class="unified-settings-row">',
      '  <span class="unified-settings-label">Eye Comfort</span>',
      '  <label class="unified-switch"><input type="checkbox" id="unifiedEyeToggle"><span class="unified-slider"></span></label>',
      '</div>',
      '<div class="unified-settings-row">',
      '  <span class="unified-settings-label">Visual Assist</span>',
      '  <label class="unified-switch"><input type="checkbox" id="unifiedAccessToggle"><span class="unified-slider"></span></label>',
      '</div>'
    ].join('');
    document.body.appendChild(panel);

    function positionPanel() {
      var rect = settingsButton.getBoundingClientRect();
      panel.style.top = (rect.bottom + 12) + 'px';
      panel.style.right = (window.innerWidth - rect.right) + 'px';
      panel.style.left = 'auto';
    }

    settingsButton.addEventListener('click', function (event) {
      event.stopPropagation();
      positionPanel();
      panel.classList.toggle('hidden');
    });

    panel.addEventListener('click', function (event) {
      event.stopPropagation();
    });

    document.addEventListener('click', function () {
      panel.classList.add('hidden');
    });

    window.addEventListener('resize', function () {
      if (!panel.classList.contains('hidden')) positionPanel();
    });

    qs('#unifiedLangBtn', panel).addEventListener('click', function () {
      triggerLanguage(context);
      applyThemeState(context);
    });

    qs('.unified-font-slider', panel).addEventListener('input', function (event) {
      syncLegacyFontKeys(Number(event.target.value));
      applyThemeState(context);
    });

    qs('#unifiedDarkToggle', panel).addEventListener('change', function (event) {
      persistMode(event.target.checked ? '1' : '0');
      applyThemeState(context);
    });

    qs('#unifiedEyeToggle', panel).addEventListener('change', function (event) {
      persistMode(event.target.checked ? '2' : '0');
      applyThemeState(context);
    });

    qs('#unifiedAccessToggle', panel).addEventListener('change', function (event) {
      setBool(storage.accessibility, event.target.checked);
      applyThemeState(context);
    });

    return panel;
  }

  function setupA() {
    document.body.classList.add('unified-head-a');
    var settingsButton = qs('.settings-icon');
    if (!settingsButton) return;

    settingsButton.removeAttribute('onclick');
    settingsButton.textContent = '⚙';
    mountPanel('a', cloneWithoutListeners(settingsButton));
  }

  function setupB() {
    document.body.classList.add('unified-head-b');
    var topActions = qs('.top-actions');
    var settingsButton = qs('#settingsToggle');
    if (!topActions || !settingsButton) return;

    if (!qs('.profile-icon', topActions)) {
      var profile = createEl('div', 'profile-icon');
      profile.textContent = '◯';
      topActions.insertBefore(profile, settingsButton);
    }

    var cleanButton = cloneWithoutListeners(settingsButton);
    cleanButton.textContent = '⚙';
    mountPanel('b', cleanButton);
  }

  function setupC() {
    document.body.classList.add('unified-head-c');

    var legacyPanel = qs('#globalSettingsPanel');
    if (legacyPanel && legacyPanel.parentElement) {
      legacyPanel.parentElement.style.display = 'none';
    }

    qsa('.settings-btn').forEach(function (button) {
      var cleanButton = cloneWithoutListeners(button);
      cleanButton.textContent = '⚙';
      mountPanel('c', cleanButton);
    });
  }

  function syncInitialState() {
    syncLegacyFontKeys(getFontPercent());
    persistMode(getStoredMode());
  }

  function init() {
    var context = getContext();
    if (!context) return;

    syncInitialState();

    if (context === 'a') setupA();
    if (context === 'b') setupB();
    if (context === 'c') setupC();

    applyThemeState(context);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();