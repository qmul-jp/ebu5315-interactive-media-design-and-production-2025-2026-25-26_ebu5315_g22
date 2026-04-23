(function () {
  function playAudioThenNavigate(audioPath, targetHref, fallbackDelay) {
    var navigated = false;
    var audio = new Audio(audioPath);

    function go() {
      if (navigated) return;
      navigated = true;
      window.location.href = targetHref;
    }

    audio.preload = 'auto';
    audio.addEventListener('ended', go, { once: true });
    audio.addEventListener('error', go, { once: true });

    window.setTimeout(go, fallbackDelay || 1200);

    audio.play().catch(go);
  }

  function textOf(node) {
    return (node && node.textContent ? node.textContent : '').replace(/\s+/g, ' ').trim();
  }

  function wireButton(matchText, targetHref, marker, options) {
    var buttons = Array.prototype.slice.call(document.querySelectorAll('button'));
    var targetButton = buttons.find(function (button) {
      return textOf(button).indexOf(matchText) !== -1;
    });

    if (!targetButton || targetButton.dataset[marker] === '1') {
      return;
    }

    targetButton.dataset[marker] = '1';
    targetButton.addEventListener('click', function () {
      if (options && options.audioPath) {
        playAudioThenNavigate(options.audioPath, targetHref, options.fallbackDelay);
        return;
      }
      window.location.href = targetHref;
    });
  }

  function wireHomeButtons() {
    wireButton('Enter Game Hub', '../b/lobby.html', 'gameBridgeBound', {
      audioPath: '../b/进入game页面.mp3',
      fallbackDelay: 1500
    });
    wireButton('Take Quiz', '../c/index.html', 'quizBridgeBound');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wireHomeButtons);
  } else {
    wireHomeButtons();
  }
})();
