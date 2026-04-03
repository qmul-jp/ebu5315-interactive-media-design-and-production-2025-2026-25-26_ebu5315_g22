(function () {
  var storage = {
    lang: 'gc_lang',
    mode: 'gc_mode',
    fontPercent: 'gc_unified_font_percent',
    accessibility: 'gc_unified_accessibility_mode'
  };

  function ready(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  }

  function q(id) {
    return document.getElementById(id);
  }

  function getUnifiedPercent() {
    var value = Number(localStorage.getItem(storage.fontPercent));
    if (!Number.isNaN(value) && value >= 85 && value <= 130) return value;
    return 100;
  }

  function applyUnifiedState() {
    var lang = localStorage.getItem(storage.lang) || 'en';
    var mode = localStorage.getItem(storage.mode) || '0';
    var access = localStorage.getItem(storage.accessibility) === '1';

    var langBtn = q('settingsLangBtn');
    var darkToggle = q('darkModeToggle');
    var eyeToggle = q('eyeModeToggle');
    var accessToggle = q('accessibilityToggle');
    var slider = q('fontSizeSlider');
    var value = q('fontSizeValue');

    if (slider) slider.value = String(getUnifiedPercent());
    if (value) value.textContent = getUnifiedPercent() + '%';
    if (darkToggle) darkToggle.checked = mode === '1';
    if (eyeToggle) eyeToggle.checked = mode === '2';
    if (accessToggle) accessToggle.checked = access;

    document.body.classList.toggle('dark-mode', mode === '1');
    document.body.classList.toggle('eye-mode', mode === '2');
    document.body.classList.toggle('accessibility-mode', access);
    document.documentElement.style.setProperty('--font-scale', (getUnifiedPercent() / 100).toFixed(2));

    if (langBtn) {
      langBtn.textContent = lang === 'zh' ? 'EN' : '中文';
    }
  }

  function bindSync() {
    var langBtn = q('settingsLangBtn');
    var darkToggle = q('darkModeToggle');
    var eyeToggle = q('eyeModeToggle');
    var accessToggle = q('accessibilityToggle');
    var slider = q('fontSizeSlider');

    if (langBtn && !langBtn.dataset.unifiedSyncBound) {
      langBtn.dataset.unifiedSyncBound = '1';
      langBtn.addEventListener('click', function () {
        setTimeout(function () {
          localStorage.setItem(storage.lang, document.documentElement.lang === 'zh' ? 'zh' : ((langBtn.textContent || '').indexOf('EN') !== -1 ? 'zh' : 'en'));
          applyUnifiedState();
        }, 0);
      });
    }

    if (darkToggle && !darkToggle.dataset.unifiedSyncBound) {
      darkToggle.dataset.unifiedSyncBound = '1';
      darkToggle.addEventListener('change', function () {
        if (darkToggle.checked) {
          localStorage.setItem(storage.mode, '1');
        } else if (eyeToggle && eyeToggle.checked) {
          localStorage.setItem(storage.mode, '2');
        } else {
          localStorage.setItem(storage.mode, '0');
        }
      });
    }

    if (eyeToggle && !eyeToggle.dataset.unifiedSyncBound) {
      eyeToggle.dataset.unifiedSyncBound = '1';
      eyeToggle.addEventListener('change', function () {
        if (eyeToggle.checked) {
          localStorage.setItem(storage.mode, '2');
        } else if (darkToggle && darkToggle.checked) {
          localStorage.setItem(storage.mode, '1');
        } else {
          localStorage.setItem(storage.mode, '0');
        }
      });
    }

    if (accessToggle && !accessToggle.dataset.unifiedSyncBound) {
      accessToggle.dataset.unifiedSyncBound = '1';
      accessToggle.addEventListener('change', function () {
        localStorage.setItem(storage.accessibility, accessToggle.checked ? '1' : '0');
      });
    }

    if (slider && !slider.dataset.unifiedSyncBound) {
      slider.dataset.unifiedSyncBound = '1';
      slider.addEventListener('input', function () {
        localStorage.setItem(storage.fontPercent, String(slider.value));
      });
    }

    window.addEventListener('storage', applyUnifiedState);
  }

  ready(function () {
    applyUnifiedState();
    bindSync();
  });
})();
