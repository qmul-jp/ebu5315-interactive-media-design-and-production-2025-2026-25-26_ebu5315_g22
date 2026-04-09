(function () {
  function textOf(node) {
    return (node && node.textContent ? node.textContent : '').replace(/\s+/g, ' ').trim();
  }

  function wireButton(matchText, targetHref, marker) {
    var buttons = Array.prototype.slice.call(document.querySelectorAll('button'));
    var targetButton = buttons.find(function (button) {
      return textOf(button).indexOf(matchText) !== -1;
    });

    if (!targetButton || targetButton.dataset[marker] === '1') {
      return;
    }

    targetButton.dataset[marker] = '1';
    targetButton.addEventListener('click', function () {
      window.location.href = targetHref;
    });
  }

  function wireHomeButtons() {
    wireButton('Enter Game Hub', '../b/lobby.html', 'gameBridgeBound');
    wireButton('Take Quiz', '../c/index.html', 'quizBridgeBound');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wireHomeButtons);
  } else {
    wireHomeButtons();
  }
})();
