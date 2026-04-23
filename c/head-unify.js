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

  function authLang() {
    if (document.body.classList.contains('lang-cn')) return 'zh';
    return localStorage.getItem(storage.lang) === 'zh' ? 'zh' : 'en';
  }

  function authCopy() {
    var lang = authLang();
    return lang === 'zh'
      ? {
          title: '创建你的账号',
          subtitle: '注册或登录后可保存你的学习进度。',
          username: '用户名',
          usernamePlaceholder: '请输入用户名',
          phone: '电话',
          country: '国家/地区',
          phonePlaceholder: '请输入电话号码',
          code: '验证码',
          codePlaceholder: '请输入验证码',
          getCode: '获取验证码',
          sent: '已发送',
          password: '密码',
          passwordPlaceholder: '请输入密码',
          usePassword: '切换为密码登录',
          useCode: '切换为验证码登录',
          register: '注册',
          login: '登录',
          agreePrefix: '我已阅读并同意',
          privacyLink: '《隐私条款》',
          agreeSuffix: '',
          privacyTitle: '隐私条款',
          privacyBody: '我们仅会使用你的注册信息进行账号验证、登录支持与学习进度保护，未经允许不会将信息分享至教学服务范围之外。',
          countries: [
            { value: '+86', label: '中国 +86' },
            { value: '+44', label: '英国 +44' },
            { value: '+1', label: '美国 +1' }
          ],
          openLabel: '打开注册与登录弹窗',
          closeLabel: '关闭'
        }
      : {
          title: 'Create Your Account',
          subtitle: 'Register or log in to save your learning progress.',
          username: 'Username',
          usernamePlaceholder: 'Enter your username',
          phone: 'Phone',
          country: 'Country',
          phonePlaceholder: 'Enter your phone number',
          code: 'Verification Code',
          codePlaceholder: 'Enter the code',
          getCode: 'Get Code',
          sent: 'Sent',
          password: 'Password',
          passwordPlaceholder: 'Enter your password',
          usePassword: 'Use password login',
          useCode: 'Use verification code',
          register: 'Register',
          login: 'Log In',
          agreePrefix: 'I have read and agree to the ',
          privacyLink: 'Privacy Policy',
          agreeSuffix: '.',
          privacyTitle: 'Privacy Policy',
          privacyBody: 'We only use your registration details to verify your account, support sign-in, and protect your learning progress. Your information will not be shared outside the learning service without permission.',
          countries: [
            { value: '+86', label: 'China +86' },
            { value: '+44', label: 'UK +44' },
            { value: '+1', label: 'USA +1' }
          ],
          openLabel: 'Open registration and login dialog',
          closeLabel: 'Close'
        };
  }

  var authState = {
    usePassword: false
  };

  function authFieldMarkup(copy) {
    if (authState.usePassword) {
      return [
        '<label class="unified-auth-field">',
        '  <span class="unified-auth-label">' + copy.password + '</span>',
        '  <input id="unifiedAuthSecretInput" class="unified-auth-input" type="password" placeholder="' + copy.passwordPlaceholder + '">',
        '</label>'
      ].join('');
    }

    return [
      '<label class="unified-auth-field">',
      '  <span class="unified-auth-label">' + copy.code + '</span>',
      '  <div class="unified-auth-inline">',
      '    <input id="unifiedAuthSecretInput" class="unified-auth-input" type="text" inputmode="numeric" placeholder="' + copy.codePlaceholder + '">',
      '    <button type="button" class="unified-auth-secondary" id="unifiedAuthSendCodeBtn">' + copy.getCode + '</button>',
      '  </div>',
      '</label>'
    ].join('');
  }

  function countryOptionsMarkup(countries, selectedValue) {
    return countries.map(function (country) {
      return '<option value="' + country.value + '"' + (country.value === selectedValue ? ' selected' : '') + '>' + country.label + '</option>';
    }).join('');
  }

  function bindAuthModalControls() {
    var copy = authCopy();
    var closeBtn = qs('#unifiedAuthCloseBtn');
    var modeBtn = qs('#unifiedAuthModeBtn');
    var privacyBtn = qs('#unifiedAuthPrivacyBtn');
    var sendBtn = qs('#unifiedAuthSendCodeBtn');

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        setAuthModalOpen(false);
      });
    }

    if (modeBtn) {
      modeBtn.addEventListener('click', function () {
        authState.usePassword = !authState.usePassword;
        renderAuthModal();
      });
    }

    if (privacyBtn) {
      privacyBtn.addEventListener('click', function () {
        var panel = qs('#unifiedAuthPrivacyPanel');
        if (!panel) return;
        panel.hidden = !panel.hidden;
      });
    }

    if (sendBtn) {
      sendBtn.addEventListener('click', function () {
        sendBtn.classList.add('sent');
        sendBtn.textContent = copy.sent;
      });
    }
  }

  function renderAuthModal() {
    var panel = qs('#unifiedAuthModalPanel');
    if (!panel) return;

    var copy = authCopy();
    var currentCountry = qs('#unifiedAuthCountry') ? qs('#unifiedAuthCountry').value : (copy.countries[0] && copy.countries[0].value) || '+86';

    panel.innerHTML = [
      '<button type="button" class="unified-auth-close" id="unifiedAuthCloseBtn" aria-label="' + copy.closeLabel + '">×</button>',
      '<div class="unified-auth-header">',
      '  <h2 id="unifiedAuthTitle">' + copy.title + '</h2>',
      '  <p>' + copy.subtitle + '</p>',
      '</div>',
      '<div class="unified-auth-body">',
      '  <label class="unified-auth-field">',
      '    <span class="unified-auth-label">' + copy.username + '</span>',
      '    <input class="unified-auth-input" type="text" placeholder="' + copy.usernamePlaceholder + '">',
      '  </label>',
      '  <label class="unified-auth-field">',
      '    <span class="unified-auth-label">' + copy.phone + '</span>',
      '    <div class="unified-auth-inline unified-auth-phone-row">',
      '      <select id="unifiedAuthCountry" class="unified-auth-select" aria-label="' + copy.country + '">' + countryOptionsMarkup(copy.countries, currentCountry) + '</select>',
      '      <input class="unified-auth-input" type="tel" inputmode="tel" placeholder="' + copy.phonePlaceholder + '">',
      '    </div>',
      '  </label>',
         authFieldMarkup(copy),
      '  <button type="button" class="unified-auth-switch" id="unifiedAuthModeBtn">' + (authState.usePassword ? copy.useCode : copy.usePassword) + '</button>',
      '  <div class="unified-auth-actions">',
      '    <button type="button" class="unified-auth-primary unified-auth-register">' + copy.register + '</button>',
      '    <button type="button" class="unified-auth-primary unified-auth-login">' + copy.login + '</button>',
      '  </div>',
      '  <label class="unified-auth-consent">',
      '    <input type="checkbox">',
      '    <span>' + copy.agreePrefix + '<button type="button" class="unified-auth-privacy-link" id="unifiedAuthPrivacyBtn">' + copy.privacyLink + '</button>' + copy.agreeSuffix + '</span>',
      '  </label>',
      '  <div class="unified-auth-privacy-panel" id="unifiedAuthPrivacyPanel" hidden>',
      '    <h3>' + copy.privacyTitle + '</h3>',
      '    <p>' + copy.privacyBody + '</p>',
      '  </div>',
      '</div>'
    ].join('');

    bindAuthModalControls();
  }

  function setAuthModalOpen(isOpen) {
    var overlay = qs('#unifiedAuthModal');
    if (!overlay) return;
    overlay.classList.toggle('show', isOpen);
    overlay.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    document.body.classList.toggle('unified-auth-open', isOpen);
    if (isOpen) {
      renderAuthModal();
      window.setTimeout(function () {
        var firstInput = qs('.unified-auth-input', overlay);
        if (firstInput) firstInput.focus();
      }, 0);
    }
  }

  function ensureAuthModal() {
    if (qs('#unifiedAuthModal')) return;
    var overlay = createEl('div', 'unified-auth-overlay');
    overlay.id = 'unifiedAuthModal';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = '<div class="unified-auth-card" id="unifiedAuthModalPanel" role="dialog" aria-modal="true" aria-labelledby="unifiedAuthTitle"></div>';

    overlay.addEventListener('click', function (event) {
      if (event.target === overlay) setAuthModalOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setAuthModalOpen(false);
    });

    document.body.appendChild(overlay);
  }

  function bindProfileAuthTriggers(selector) {
    var copy = authCopy();
    qsa(selector).forEach(function (profile) {
      if (!profile || profile.dataset.authBound === '1') return;
      profile.dataset.authBound = '1';
      profile.removeAttribute('aria-hidden');
      profile.setAttribute('role', 'button');
      profile.setAttribute('tabindex', '0');
      profile.setAttribute('aria-haspopup', 'dialog');
      profile.setAttribute('aria-label', copy.openLabel);
      profile.classList.add('unified-auth-trigger');

      var openModal = function () {
        setAuthModalOpen(true);
      };

      profile.addEventListener('click', openModal);
      profile.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openModal();
        }
      });
    });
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
      if (qs('#unifiedAuthModal') && qs('#unifiedAuthModal').classList.contains('show')) {
        window.setTimeout(renderAuthModal, 0);
      }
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
    bindProfileAuthTriggers('.avatar-icon, .profile-icon');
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
    bindProfileAuthTriggers('.top-actions .profile-icon');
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

    bindProfileAuthTriggers('.right-actions .profile-icon, .error-right .profile-icon, .profile-icon');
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

    ensureAuthModal();
    applyThemeState(context);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
