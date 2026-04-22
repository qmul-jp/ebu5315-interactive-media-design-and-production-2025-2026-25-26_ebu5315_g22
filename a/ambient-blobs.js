(function () {
  const prefersReducedMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion) return;

  const roots = [];

  const aHomeStage = document.querySelector(".home-stage-shell");
  if (aHomeStage) {
    roots.push({
      element: aHomeStage,
      blobs: [
        { key: "a", x: 14, y: 16, vx: 3.2, vy: 2.6 },
        { key: "b", x: 82, y: 18, vx: -2.9, vy: 2.2 },
        { key: "c", x: 22, y: 78, vx: 2.5, vy: -2.1 },
        { key: "d", x: 76, y: 74, vx: -2.7, vy: -2.4 }
      ]
    });
  }

  const aGameArea = document.querySelector("#game-overlay");
  if (aGameArea) {
    roots.push({
      element: aGameArea,
      blobs: [
        { key: "a", x: 26, y: 34, vx: 8.2, vy: 6.6 },
        { key: "b", x: 72, y: 62, vx: -7.4, vy: -6.1 }
      ]
    });
  }

  document.querySelectorAll('body[data-page] .screen').forEach((element) => {
    roots.push({
      element,
      blobs: [
        { key: "a", x: 26, y: 34, vx: 8.0, vy: 6.4 },
        { key: "b", x: 72, y: 62, vx: -7.2, vy: -5.8 }
      ]
    });
  });

  document
    .querySelectorAll("#quizEntryPage, #topicPage, #quizPage, #completePage, #errorPage, #retryPage")
    .forEach((element) => {
      roots.push({
        element,
        blobs: [
          { key: "a", x: 26, y: 34, vx: 8.1, vy: 6.5 },
          { key: "b", x: 72, y: 62, vx: -7.3, vy: -5.9 }
        ]
      });
    });

  if (!roots.length) return;

  function isVisible(element) {
    return !!(element.offsetWidth || element.offsetHeight || element.getClientRects().length);
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  let lastTime = performance.now();

  function tick(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    roots.forEach(({ element, blobs }) => {
      if (!isVisible(element)) return;

      blobs.forEach((blob) => {
        blob.x += blob.vx * dt;
        blob.y += blob.vy * dt;

        if (blob.x <= 10 || blob.x >= 90) {
          blob.vx *= -1;
          blob.x = clamp(blob.x, 10, 90);
        }

        if (blob.y <= 12 || blob.y >= 88) {
          blob.vy *= -1;
          blob.y = clamp(blob.y, 12, 88);
        }

        element.style.setProperty(`--ambient-${blob.key}-x`, `${blob.x}%`);
        element.style.setProperty(`--ambient-${blob.key}-y`, `${blob.y}%`);
      });
    });

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
})();
