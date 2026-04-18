(function () {
  const state = {
    step: null,
    solved: [false, false, false, false, false, false],
    celebrating: [false, false, false, false, false, false],
    guideOverride: null,
    ins: 44,
    cen: 88,
    gear1ChordY: 66,
    gear1InscribedPointAngle: 270,
    gear1MovedChord: false,
    gear1MovedInscribed: false,
    semi: 90,
    gear2PointAngle: 300,
    gear2MovedPoint: false,
    sameA: 46,
    sameB: 46,
    gear3ChordLeftAngle: 210,
    gear3ChordRightAngle: 330,
    gear3MovedChord: false,
    a: 108,
    c: 72,
    gear4ChordLeftAngle: 130,
    gear4ChordRightAngle: 310,
    gear4MovedChord: false,
    tanLeft: 52,
    tanRight: 52,
    gear5ExternalX: 176,
    gear5ExternalY: 50,
    gear5MovedPoint: false,
    altTan: 34,
    altOpp: 34,
    gear6ChordAngle: 320,
    gear6OppAngle: 150,
    gear6MovedChord: false,
    gear6MovedOpp: false,
    introVisible: true,
    introTypingIndex: 0,
    introAccelerated: false
  };

  const SCENE_CX = 50;
  const SCENE_CY = 50;
  const SCENE_R = 50;
  const q = (id) => document.getElementById(id);
  const drag = { type: null, pointerId: null };
  let typingTimer = null;
  let hintTimer = null;
  const celebrationTimers = Array(6).fill(null);

  const prompts = [
    {
      zh: "先试着拖动齿轮上的圆点，让水平弦上下移动，再沿圆周移动另一个点，看看圆心角和圆周角之间有什么固定关系。",
      en: "Start by dragging the dots on the gear. Move the horizontal chord up or down, then move the point on the circle and watch for the fixed relationship between the central and inscribed angles."
    },
    {
      zh: "拖动圆点，慢慢把半圆上的圆周角调整到 90°。",
      en: "Drag the dot and gently adjust the angle in the semicircle until it reaches 90 degrees."
    },
    {
      zh: "拖动这两个圆点，观察同弧所对的两个圆周角，并把它们调整到相等。",
      en: "Drag the two dots, compare the same-segment angles, and adjust them until they are equal."
    },
    {
      zh: "拖动圆点，调整圆内接四边形的对角，让它们的和回到 180°。",
      en: "Drag the dots and adjust the opposite angles of the cyclic quadrilateral until their sum returns to 180 degrees."
    },
    {
      zh: "拖动圆外的那个点，比较两条切线的长度，让它们重新保持一致。",
      en: "Drag the outside point, compare the two tangent lengths, and bring them back into balance."
    },
    {
      zh: "拖动圆点，看看弦切角和对侧弓形里的圆周角怎样对应，再把它们调成相等。",
      en: "Drag the dots, see how the tangent-chord angle relates to the angle in the opposite segment, and adjust them until they match."
    },
    {
      zh: "六个齿轮都修好了，点击完成。",
      en: "All six gears are repaired. Click Finish."
    }
  ];

  const idleGuide = {
    zh: "先选一个齿轮，再拖动齿轮上的圆点来调整位置；觉得修好了，就点“完成”看看。",
    en: "Choose a gear first, then drag the dots on it to adjust the positions. When it looks right, click Finish and see how it goes."
  };

  function pointOn(cx, cy, r, deg) {
    const rad = (deg * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  }

  function circlePoint(deg) {
    return pointOn(SCENE_CX, SCENE_CY, SCENE_R, deg);
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function normalizeAngle(value) {
    return ((value % 360) + 360) % 360;
  }

  function unwrapAngleNear(angle, anchor) {
    let value = normalizeAngle(angle);
    while (value < anchor - 180) value += 360;
    while (value > anchor + 180) value -= 360;
    return value;
  }

  function clampToChordMajorArc(angle, leftAngle, rightAngle, padding = 0) {
    const min = leftAngle + padding;
    const max = rightAngle + 360 - padding;
    const mid = (min + max) / 2;
    const candidate = unwrapAngleNear(angle, mid);
    return normalizeAngle(clamp(candidate, min, max));
  }

  function clampToInterval(angle, min, max) {
    const mid = (min + max) / 2;
    const candidate = unwrapAngleNear(angle, mid);
    return normalizeAngle(clamp(candidate, min, max));
  }

  function angleFromPoint(clientX, clientY, element) {
    const rect = element.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;
    return normalizeAngle((Math.atan2(y - SCENE_CY, x - SCENE_CX) * 180) / Math.PI);
  }

  function angleFromScenePoint(x, y) {
    return normalizeAngle((Math.atan2(y - SCENE_CY, x - SCENE_CX) * 180) / Math.PI);
  }

  function fmtAngle(value) {
    return `${value}\u00b0`;
  }

  function fmtLength(value) {
    return Number.isInteger(value) ? String(value) : value.toFixed(1);
  }

  function closeEnough(a, b, gap = 4) {
    return Math.abs(a - b) <= gap;
  }

  function angleBetween(v1, v2) {
    const len1 = Math.hypot(v1.x, v1.y);
    const len2 = Math.hypot(v2.x, v2.y);
    if (!len1 || !len2) return 0;
    const cosine = clamp(((v1.x * v2.x) + (v1.y * v2.y)) / (len1 * len2), -1, 1);
    return (Math.acos(cosine) * 180) / Math.PI;
  }

  function angleAt(vertex, p1, p2) {
    return angleBetween(
      { x: p1.x - vertex.x, y: p1.y - vertex.y },
      { x: p2.x - vertex.x, y: p2.y - vertex.y }
    );
  }

  function unitVector(from, to) {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const len = Math.hypot(dx, dy) || 1;
    return { x: dx / len, y: dy / len };
  }

  function rightAngleMark(vertex, p1, p2, size = 12) {
    const u = unitVector(vertex, p1);
    const v = unitVector(vertex, p2);
    const a = { x: vertex.x + (u.x * size), y: vertex.y + (u.y * size) };
    const b = { x: a.x + (v.x * size), y: a.y + (v.y * size) };
    const c = { x: vertex.x + (v.x * size), y: vertex.y + (v.y * size) };
    return `M ${a.x} ${a.y} L ${b.x} ${b.y} L ${c.x} ${c.y}`;
  }

  function angleArcPath(vertex, p1, p2, radius = 14) {
    const a1 = Math.atan2(p1.y - vertex.y, p1.x - vertex.x);
    let a2 = Math.atan2(p2.y - vertex.y, p2.x - vertex.x);
    let delta = a2 - a1;
    while (delta <= -Math.PI) delta += Math.PI * 2;
    while (delta > Math.PI) delta -= Math.PI * 2;
    a2 = a1 + delta;
    const start = { x: vertex.x + (Math.cos(a1) * radius), y: vertex.y + (Math.sin(a1) * radius) };
    const end = { x: vertex.x + (Math.cos(a2) * radius), y: vertex.y + (Math.sin(a2) * radius) };
    const sweep = delta >= 0 ? 1 : 0;
    return `M ${start.x} ${start.y} A ${radius} ${radius} 0 0 ${sweep} ${end.x} ${end.y}`;
  }

  function majorArcBounds(angleA, angleB, padding = 0) {
    const low = Math.min(normalizeAngle(angleA), normalizeAngle(angleB));
    const high = Math.max(normalizeAngle(angleA), normalizeAngle(angleB));
    return { min: high + padding, max: low + 360 - padding };
  }

  function minorArcBounds(angleA, angleB, padding = 0) {
    const low = Math.min(normalizeAngle(angleA), normalizeAngle(angleB));
    const high = Math.max(normalizeAngle(angleA), normalizeAngle(angleB));
    return { min: low + padding, max: high - padding };
  }

  function clampAwayFromAngles(angle, blockedAngles, padding = 8) {
    let result = normalizeAngle(angle);
    blockedAngles.forEach((blocked) => {
      const diff = ((((result - blocked) + 540) % 360) - 180);
      if (Math.abs(diff) < padding) {
        result = normalizeAngle(blocked + (diff >= 0 ? padding : -padding));
      }
    });
    return result;
  }

  function angleInWrappedInterval(angle, min, max) {
    let value = unwrapAngleNear(angle, min);
    let upper = max;
    while (upper <= min) upper += 360;
    while (value < min) value += 360;
    return value >= min && value <= upper;
  }

  function signedAngleDiff(a, b) {
    let diff = normalizeAngle(a - b);
    if (diff > 180) diff -= 360;
    return diff;
  }

  function enforceAngularGap(angle, otherAngle, minGap = 20) {
    const diff = signedAngleDiff(angle, otherAngle);
    if (Math.abs(diff) >= minGap) return normalizeAngle(angle);
    return normalizeAngle(otherAngle + (diff >= 0 ? minGap : -minGap));
  }

  function tangentGeometry(externalPoint) {
    const dx = externalPoint.x - SCENE_CX;
    const dy = externalPoint.y - SCENE_CY;
    const d = Math.max(Math.hypot(dx, dy), SCENE_R + 0.001);
    const base = Math.atan2(dy, dx);
    const offset = Math.acos(SCENE_R / d);
    const t1 = { x: SCENE_CX + (SCENE_R * Math.cos(base + offset)), y: SCENE_CY + (SCENE_R * Math.sin(base + offset)) };
    const t2 = { x: SCENE_CX + (SCENE_R * Math.cos(base - offset)), y: SCENE_CY + (SCENE_R * Math.sin(base - offset)) };
    const tangentLength = Math.sqrt(Math.max(0, (d * d) - (SCENE_R * SCENE_R)));
    return { t1, t2, tangentLength };
  }

  function angleOnArc(start, end, t) {
    const s = normalizeAngle(start);
    let e = normalizeAngle(end);
    while (e <= s) e += 360;
    return normalizeAngle(s + ((e - s) * t));
  }

  function angleLabelPoint(vertex, p1, p2, radius = 10) {
    const u = unitVector(vertex, p1);
    const v = unitVector(vertex, p2);
    return {
      x: vertex.x + ((u.x + v.x) * radius),
      y: vertex.y + ((u.y + v.y) * radius)
    };
  }

  function setGuideText(zhText, enText) {
    const text = AppShell.lang === "zh" ? zhText : enText;
    AppShell.setInfo(text);
    if (q("speechText")) q("speechText").textContent = text;
  }

  function setGuideOverride(zhText, enText) {
    state.guideOverride = { zh: zhText, en: enText };
    setGuideText(zhText, enText);
  }

  function setCurrentGuide() {
    if (state.guideOverride) {
      setGuideText(state.guideOverride.zh, state.guideOverride.en);
      return;
    }
    if (state.solved.every(Boolean)) {
      setGuideText(prompts[6].zh, prompts[6].en);
      return;
    }
    if (state.step == null) {
      setGuideText(idleGuide.zh, idleGuide.en);
      return;
    }
    setGuideText(prompts[state.step].zh, prompts[state.step].en);
  }

  function updateProgress() {
    const done = state.solved.filter(Boolean).length;
    const total = state.solved.length;
    if (q("progressFill")) q("progressFill").style.width = `${(done / total) * 100}%`;
    if (q("progressText")) q("progressText").textContent = `${done}/${total}`;
  }

  function celebrateSolvedGear(index) {
    state.celebrating[index] = true;
    if (celebrationTimers[index]) clearTimeout(celebrationTimers[index]);
    celebrationTimers[index] = setTimeout(() => {
      state.celebrating[index] = false;
      render();
    }, 2400);
  }

  function markGearSolved(index, zhText, enText) {
    state.solved[index] = true;
    celebrateSolvedGear(index);
    setGuideOverride(zhText, enText);
  }

  function setControlsEnabled(enabled) {
    [
      "verifyBtn", "finishBtn", "semi", "sameA", "sameB",
      "angA", "angC", "tanLeft", "tanRight", "altTan", "altOpp"
    ].forEach((id) => {
      if (q(id)) q(id).disabled = !enabled;
    });
  }

  function sceneSvg(content) {
    return `<svg class="gear-scene-svg" viewBox="0 0 100 100" aria-hidden="true">${content}</svg>`;
  }

  function gear1Geometry() {
    const chordY = clamp(state.gear1ChordY, SCENE_CY + 6, SCENE_CY + SCENE_R - 5);
    const dist = chordY - SCENE_CY;
    const halfChord = Math.sqrt(Math.max(0, (SCENE_R * SCENE_R) - (dist * dist)));
    const a = { x: SCENE_CX - halfChord, y: chordY };
    const b = { x: SCENE_CX + halfChord, y: chordY };
    const cen = Math.round((2 * Math.acos(dist / SCENE_R) * 180) / Math.PI);
    const ins = Math.round(cen / 2);
    return { chordY, a, b, cen, ins, midX: SCENE_CX };
  }

  function gear1ChordBounds() {
    const p = circlePoint(state.gear1InscribedPointAngle);
    const minY = Math.max(SCENE_CY + 6, p.y + 6);
    const maxY = SCENE_CY + SCENE_R - 5;
    return { minY, maxY };
  }

  function buildGear1Scene() {
    const geom = gear1Geometry();
    state.cen = geom.cen;
    state.ins = geom.ins;
    const ok = closeEnough(state.cen, state.ins * 2, 2);
    const p = circlePoint(state.gear1InscribedPointAngle);
    const insLabelX = p.x + (p.x < SCENE_CX ? 8 : -8);
    const insLabelY = p.y + 10;
    return sceneSvg(
      `<line x1="${SCENE_CX}" y1="${SCENE_CY}" x2="${geom.a.x}" y2="${geom.a.y}" class="gear-scene-stroke gear-scene-radius"></line>
      <line x1="${SCENE_CX}" y1="${SCENE_CY}" x2="${geom.b.x}" y2="${geom.b.y}" class="gear-scene-stroke gear-scene-radius"></line>
      <line x1="${p.x}" y1="${p.y}" x2="${geom.a.x}" y2="${geom.a.y}" class="gear-scene-stroke gear-scene-line"></line>
      <line x1="${p.x}" y1="${p.y}" x2="${geom.b.x}" y2="${geom.b.y}" class="gear-scene-stroke gear-scene-line"></line>
      <line x1="${geom.a.x}" y1="${geom.a.y}" x2="${geom.b.x}" y2="${geom.b.y}" class="gear-scene-stroke gear-scene-chord"></line>
      <circle cx="${geom.a.x}" cy="${geom.a.y}" r="2.6" class="gear-scene-point"></circle>
      <circle cx="${geom.b.x}" cy="${geom.b.y}" r="2.6" class="gear-scene-point"></circle>
      <circle cx="${p.x}" cy="${p.y}" r="2.6" class="gear-scene-point"></circle>
      <circle id="gear1ChordHandle" cx="${geom.midX}" cy="${geom.chordY}" r="4.2" class="gear-scene-handle"></circle>
      <circle id="gear1InscribedHandle" cx="${p.x}" cy="${p.y}" r="4.2" class="gear-scene-handle"></circle>
      <text x="50" y="42" class="gear-scene-text ${ok ? "ok" : ""}">${state.cen}\u00b0</text>
      <text x="${insLabelX}" y="${insLabelY}" class="gear-scene-text ${ok ? "ok" : ""}">${state.ins}\u00b0</text>`
    );
  }

  function buildGear2Scene() {
    const left = circlePoint(180);
    const right = circlePoint(0);
    const point = circlePoint(state.gear2PointAngle);
    state.semi = Math.round(angleAt(point, left, right));
    const ok = closeEnough(state.semi, 90, 1);
    const labelX = point.x + (point.x < SCENE_CX ? 8 : -8);
    const labelY = point.y + (point.y < SCENE_CY ? -8 : 10);
    return sceneSvg(
      `<line x1="${left.x}" y1="${left.y}" x2="${right.x}" y2="${right.y}" class="gear-scene-stroke gear-scene-chord"></line>
      <line x1="${point.x}" y1="${point.y}" x2="${left.x}" y2="${left.y}" class="gear-scene-stroke gear-scene-line"></line>
      <line x1="${point.x}" y1="${point.y}" x2="${right.x}" y2="${right.y}" class="gear-scene-stroke gear-scene-line"></line>
      <circle cx="${left.x}" cy="${left.y}" r="2.6" class="gear-scene-point"></circle>
      <circle cx="${right.x}" cy="${right.y}" r="2.6" class="gear-scene-point"></circle>
      <circle cx="${point.x}" cy="${point.y}" r="2.6" class="gear-scene-point"></circle>
      <circle id="gear2PointHandle" cx="${point.x}" cy="${point.y}" r="4.2" class="gear-scene-handle"></circle>
      <path d="${rightAngleMark(point, left, right, 10.4)}" class="gear-scene-mark"></path>
      <text x="${labelX}" y="${labelY}" class="gear-scene-text ${ok ? "ok" : ""}">${state.semi}\u00b0</text>`
    );
  }

  function buildGear3Scene() {
    const c1 = circlePoint(state.gear3ChordLeftAngle);
    const c2 = circlePoint(state.gear3ChordRightAngle);
    const arc = majorArcBounds(state.gear3ChordLeftAngle, state.gear3ChordRightAngle, 8);
    const p1 = circlePoint(angleOnArc(arc.min, arc.max, 0.32));
    const p2 = circlePoint(angleOnArc(arc.min, arc.max, 0.68));
    state.sameA = Math.round(angleAt(p1, c1, c2));
    state.sameB = Math.round(angleAt(p2, c1, c2));
    const ok = closeEnough(state.sameA, state.sameB, 1);
    return sceneSvg(
      `<line x1="${c1.x}" y1="${c1.y}" x2="${c2.x}" y2="${c2.y}" class="gear-scene-stroke gear-scene-chord"></line>
      <line x1="${p1.x}" y1="${p1.y}" x2="${c1.x}" y2="${c1.y}" class="gear-scene-stroke gear-scene-line"></line>
      <line x1="${p1.x}" y1="${p1.y}" x2="${c2.x}" y2="${c2.y}" class="gear-scene-stroke gear-scene-line"></line>
      <line x1="${p2.x}" y1="${p2.y}" x2="${c1.x}" y2="${c1.y}" class="gear-scene-stroke gear-scene-line"></line>
      <line x1="${p2.x}" y1="${p2.y}" x2="${c2.x}" y2="${c2.y}" class="gear-scene-stroke gear-scene-line"></line>
      <circle id="gear3ChordLeftHandle" cx="${c1.x}" cy="${c1.y}" r="4.2" class="gear-scene-handle"></circle>
      <circle id="gear3ChordRightHandle" cx="${c2.x}" cy="${c2.y}" r="4.2" class="gear-scene-handle"></circle>
      <text x="${p1.x}" y="${p1.y - 9}" class="gear-scene-text ${ok ? "ok" : ""}">${state.sameA}\u00b0</text>
      <text x="${p2.x}" y="${p2.y - 9}" class="gear-scene-text ${ok ? "ok" : ""}">${state.sameB}\u00b0</text>`
    );
  }

  function buildGear4Scene() {
    const p1 = circlePoint(225);
    const p2 = circlePoint(state.gear4ChordRightAngle);
    const p3 = circlePoint(35);
    const p4 = circlePoint(state.gear4ChordLeftAngle);
    state.a = Math.round(angleAt(p1, p4, p2));
    state.c = Math.round(angleAt(p3, p2, p4));
    const ok = closeEnough(state.a + state.c, 180, 1);
    return sceneSvg(
      `<polygon points="${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y} ${p4.x},${p4.y}" class="gear-scene-stroke gear-scene-line"></polygon>
      <line x1="${p4.x}" y1="${p4.y}" x2="${p2.x}" y2="${p2.y}" class="gear-scene-stroke gear-scene-chord"></line>
      <circle id="gear4ChordLeftHandle" cx="${p4.x}" cy="${p4.y}" r="4.2" class="gear-scene-handle"></circle>
      <circle id="gear4ChordRightHandle" cx="${p2.x}" cy="${p2.y}" r="4.2" class="gear-scene-handle"></circle>
      <text x="${p1.x + 10}" y="${p1.y}" class="gear-scene-text ${ok ? "ok" : ""}">${state.a}\u00b0</text>
      <text x="${p3.x - 10}" y="${p3.y}" class="gear-scene-text ${ok ? "ok" : ""}">${state.c}\u00b0</text>`
    );
  }

  function buildGear5Scene() {
    const ext = { x: state.gear5ExternalX, y: state.gear5ExternalY };
    const geom = tangentGeometry(ext);
    const top = geom.t1.y <= geom.t2.y ? geom.t1 : geom.t2;
    const bottom = geom.t1.y <= geom.t2.y ? geom.t2 : geom.t1;
    state.tanLeft = Math.round(geom.tangentLength * 10) / 10;
    state.tanRight = Math.round(geom.tangentLength * 10) / 10;
    const ok = closeEnough(state.tanLeft, state.tanRight, 0.2);
    return sceneSvg(
      `<line x1="${ext.x}" y1="${ext.y}" x2="${top.x}" y2="${top.y}" class="gear-scene-stroke gear-scene-tangent"></line>
      <line x1="${ext.x}" y1="${ext.y}" x2="${bottom.x}" y2="${bottom.y}" class="gear-scene-stroke gear-scene-tangent"></line>
      <line x1="${SCENE_CX}" y1="${SCENE_CY}" x2="${top.x}" y2="${top.y}" class="gear-scene-stroke gear-scene-guide"></line>
      <line x1="${SCENE_CX}" y1="${SCENE_CY}" x2="${bottom.x}" y2="${bottom.y}" class="gear-scene-stroke gear-scene-guide"></line>
      <path d="${rightAngleMark(top, { x: SCENE_CX, y: SCENE_CY }, ext, 9.2)}" class="gear-scene-mark"></path>
      <path d="${rightAngleMark(bottom, { x: SCENE_CX, y: SCENE_CY }, ext, 9.2)}" class="gear-scene-mark"></path>
      <circle id="gear5ExternalHandle" cx="${ext.x}" cy="${ext.y}" r="4.2" class="gear-scene-handle"></circle>
      <text x="${((ext.x + top.x) / 2) + 2}" y="${((ext.y + top.y) / 2) - 4}" class="gear-scene-text ${ok ? "ok" : ""}">${fmtLength(state.tanLeft)}</text>
      <text x="${((ext.x + bottom.x) / 2) + 2}" y="${((ext.y + bottom.y) / 2) + 4}" class="gear-scene-text ${ok ? "ok" : ""}">${fmtLength(state.tanRight)}</text>`
    );
  }

  function gear6OppBounds() {
    const touchAngle = 270;
    const min = state.gear6ChordAngle + 8;
    let max = touchAngle - 8;
    while (max <= min) max += 360;
    return { min, max };
  }

  function buildGear6Scene() {
    const touch = circlePoint(270);
    const chordEnd = circlePoint(state.gear6ChordAngle);
    const opp = circlePoint(state.gear6OppAngle);
    const tangentY = touch.y - 1.2;
    const rawTangentAngle = angleBetween({ x: 1, y: 0 }, { x: chordEnd.x - touch.x, y: chordEnd.y - touch.y });
    state.altTan = Math.round(Math.min(rawTangentAngle, 180 - rawTangentAngle));
    state.altOpp = Math.round(angleAt(opp, touch, chordEnd));
    const ok = closeEnough(state.altTan, state.altOpp, 1);
    return sceneSvg(
      `<line x1="10" y1="${tangentY}" x2="90" y2="${tangentY}" class="gear-scene-stroke gear-scene-tangent"></line>
      <line x1="${touch.x}" y1="${touch.y}" x2="${chordEnd.x}" y2="${chordEnd.y}" class="gear-scene-stroke gear-scene-chord"></line>
      <line x1="${opp.x}" y1="${opp.y}" x2="${touch.x}" y2="${touch.y}" class="gear-scene-stroke gear-scene-line"></line>
      <line x1="${opp.x}" y1="${opp.y}" x2="${chordEnd.x}" y2="${chordEnd.y}" class="gear-scene-stroke gear-scene-line"></line>
      <circle id="gear6ChordHandle" cx="${chordEnd.x}" cy="${chordEnd.y}" r="4.2" class="gear-scene-handle"></circle>
      <circle id="gear6OppHandle" cx="${opp.x}" cy="${opp.y}" r="4.2" class="gear-scene-handle"></circle>
      <path d="${angleArcPath(touch, { x: 90, y: tangentY }, chordEnd, 16)}" class="gear-scene-mark ${ok ? "ok" : ""}"></path>
      <path d="${angleArcPath(opp, touch, chordEnd, 16)}" class="gear-scene-mark ${ok ? "ok" : ""}"></path>`
    );
  }

  function renderScenes() {
    const scenes = [buildGear1Scene(), buildGear2Scene(), buildGear3Scene(), buildGear4Scene(), buildGear5Scene(), buildGear6Scene()];
    scenes.forEach((markup, index) => {
      if (q(`gearCore${index + 1}`)) q(`gearCore${index + 1}`).innerHTML = markup;
    });
  }

  function bindGear1Handles() {
    const chordHandle = q("gear1ChordHandle");
    const inscribedHandle = q("gear1InscribedHandle");
    if (!chordHandle || !inscribedHandle || state.solved[0]) return;

    chordHandle.onpointerdown = (e) => {
      e.preventDefault();
      e.stopPropagation();
      selectGear(0);
      drag.type = "gear1-chord-y";
      drag.pointerId = e.pointerId;
      chordHandle.setPointerCapture?.(e.pointerId);
      chordHandle.classList.add("dragging");
    };

    inscribedHandle.onpointerdown = (e) => {
      e.preventDefault();
      e.stopPropagation();
      selectGear(0);
      drag.type = "gear1-inscribed-point";
      drag.pointerId = e.pointerId;
      inscribedHandle.setPointerCapture?.(e.pointerId);
      inscribedHandle.classList.add("dragging");
    };
  }

  function bindHandle(id, type, gearIndex) {
    const handle = q(id);
    if (!handle || state.solved[gearIndex]) return;
    handle.onpointerdown = (e) => {
      e.preventDefault();
      e.stopPropagation();
      selectGear(gearIndex);
      drag.type = type;
      drag.pointerId = e.pointerId;
      handle.setPointerCapture?.(e.pointerId);
      handle.classList.add("dragging");
    };
  }

  function bindSceneHandles() {
    bindGear1Handles();
    bindHandle("gear2PointHandle", "gear2-point", 1);
    bindHandle("gear3ChordLeftHandle", "gear3-chord-left", 2);
    bindHandle("gear3ChordRightHandle", "gear3-chord-right", 2);
    bindHandle("gear4ChordLeftHandle", "gear4-chord-left", 3);
    bindHandle("gear4ChordRightHandle", "gear4-chord-right", 3);
    bindHandle("gear5ExternalHandle", "gear5-external", 4);
    bindHandle("gear6ChordHandle", "gear6-chord", 5);
    bindHandle("gear6OppHandle", "gear6-opp", 5);
  }

  function render() {
    for (let i = 1; i <= 6; i += 1) {
      q(`ctrl${i}`).classList.toggle("hidden", state.step !== i - 1);
      q(`gear${i}`).classList.toggle("online", state.solved[i - 1]);
      q(`gear${i}`).classList.toggle("celebrating", state.celebrating[i - 1]);
      q(`gear${i}`).classList.toggle("current-step", state.step === i - 1 && !state.solved[i - 1]);
      q(`gearCore${i}`).classList.toggle("current-step", state.step === i - 1 && !state.solved[i - 1]);
    }

    q("insVal").textContent = fmtAngle(state.ins);
    q("cenVal").textContent = fmtAngle(state.cen);
    q("semiVal").textContent = fmtAngle(state.semi);
    q("sameAVal").textContent = fmtAngle(state.sameA);
    q("sameBVal").textContent = fmtAngle(state.sameB);
    q("aVal").textContent = fmtAngle(state.a);
    q("cVal").textContent = fmtAngle(state.c);
    q("tanLeftVal").textContent = fmtLength(state.tanLeft);
    q("tanRightVal").textContent = fmtLength(state.tanRight);
    q("altTanVal").textContent = fmtAngle(state.altTan);
    q("altOppVal").textContent = fmtAngle(state.altOpp);
    q("finishBtn").disabled = state.introVisible || (!state.solved.every(Boolean) && state.step == null);
    q("verifyBtn").disabled = state.introVisible;
    if (q("coreGlow")) q("coreGlow").style.opacity = String(0.18 + state.solved.filter(Boolean).length * 0.12);

    updateProgress();
    renderScenes();
    bindSceneHandles();
    if (!state.introVisible) setCurrentGuide();
  }

  function verify() {
    if (state.introVisible || state.step == null) {
      if (!state.introVisible) {
        setGuideText(idleGuide.zh, idleGuide.en);
      }
      return;
    }

    if (state.step === 0) {
      if (state.gear1MovedChord && state.gear1MovedInscribed && closeEnough(state.cen, state.ins * 2, 2)) {
        markGearSolved(0, "这个齿轮已经顺起来了。这里用到的是圆心角定理：同弧所对的圆心角等于圆周角的两倍，所以你看到的关系一直是“圆心角 = 2 × 圆周角”。", "This gear is running smoothly again. It follows the central-angle theorem: for the same arc, the angle at the centre is twice the angle at the circumference, so the pattern stays central angle = 2 x inscribed angle.");
      } else {
        setGuideText("先拖动水平弦，再移动圆周上的那个点，留意两边的角度显示是不是一直保持“圆心角 = 2 × 圆周角”。", "Move the horizontal chord first, then move the point on the circle and watch whether the readings keep the pattern central angle = 2 x inscribed angle.");
      }
    } else if (state.step === 1) {
      if (state.gear2MovedPoint && closeEnough(state.semi, 90, 1)) {
        markGearSolved(1, "这一步调得很稳。半圆上的圆周角已经回到 90°，对应的就是半圆定理：半圆所对的圆周角恒为直角。", "Nice work, this one is nicely aligned. The angle in the semicircle is back at 90 degrees, which is exactly the semicircle theorem: the angle subtended by a diameter is always a right angle.");
      } else {
        setGuideText("继续拖动圆点，把半圆上的圆周角慢慢调到 90°。", "Keep dragging the dot until the angle in the semicircle settles at 90 degrees.");
      }
    } else if (state.step === 2) {
      if (state.gear3MovedChord && closeEnough(state.sameA, state.sameB, 1)) {
        markGearSolved(2, "这对角度已经对齐了。这里体现的是同弧定理：同一条弧所对的圆周角总是相等，所以这两个角会重合到同一个数值。", "These two angles are lined up now. This shows the same-segment theorem: angles standing on the same arc are equal, so both readings settle to the same value.");
      } else {
        setGuideText("继续调整这两个点，直到同弧所对的两个圆周角显示成一样。", "Keep adjusting the two points until the same-segment angles show the same value.");
      }
    } else if (state.step === 3) {
      if (state.gear4MovedChord && closeEnough(state.a + state.c, 180, 1)) {
        markGearSolved(3, "这一组也恢复平衡了。这里对应圆内接四边形性质：对角互补，所以两角相加会回到 180°。", "This set is balanced again too. It uses the cyclic-quadrilateral property: opposite angles are supplementary, so together they return to 180 degrees.");
      } else {
        setGuideText("继续拖动圆点，让这两个对角加起来正好等于 180°。", "Keep dragging the dots until the two opposite angles add up to exactly 180 degrees.");
      }
    } else if (state.step === 4) {
      if (state.gear5MovedPoint && closeEnough(state.tanLeft, state.tanRight, 0.2)) {
        markGearSolved(4, "很好，这个外点已经找回平衡了。从同一个圆外点引出的两条切线长度相等，所以两边的读数应该一致。", "Great, the outside point is back in balance. Tangents drawn from the same external point to a circle are equal in length, so the two readings should match.");
      } else {
        setGuideText("继续移动圆外那个点，把两条切线的长度调整到一致。", "Keep moving the outside point until the two tangent lengths match.");
      }
    } else if ((state.gear6MovedChord || state.gear6MovedOpp) && closeEnough(state.altTan, state.altOpp, 1)) {
      markGearSolved(5, "最后这个齿轮也接上了。这里用的是弦切角定理：切线和弦所夹的角，等于对侧弓形上的圆周角，所以这两个角最终会相等。", "The last gear has clicked into place as well. This uses the tangent-chord theorem: the angle between a tangent and a chord equals the angle in the opposite segment, so the two angles end up equal.");
    } else {
      setGuideText("继续拖动圆点，让弦切角和对侧弓形里的圆周角慢慢对上。", "Keep dragging the dots until the tangent-chord angle lines up with the angle in the opposite segment.");
    }

    if (!state.solved.every(Boolean) && state.step != null && state.solved[state.step]) {
      state.step = null;
    }

    render();
  }

  function selectGear(index) {
    if (state.introVisible || state.solved[index]) return;
    state.guideOverride = null;
    state.step = index;
    render();
  }

  function resetLevel() {
    AppShell.resetRunStats();
    state.step = null;
    state.solved = [false, false, false, false, false, false];
    state.celebrating = [false, false, false, false, false, false];
    state.guideOverride = null;
    celebrationTimers.forEach((timer, index) => {
      if (timer) clearTimeout(timer);
      celebrationTimers[index] = null;
    });
    state.ins = 44;
    state.cen = 88;
    state.gear1ChordY = 66;
    state.gear1InscribedPointAngle = 270;
    state.gear1MovedChord = false;
    state.gear1MovedInscribed = false;
    state.semi = 90;
    state.gear2PointAngle = 300;
    state.gear2MovedPoint = false;
    state.sameA = 46;
    state.sameB = 46;
    state.gear3ChordLeftAngle = 210;
    state.gear3ChordRightAngle = 330;
    state.gear3MovedChord = false;
    state.a = 108;
    state.c = 72;
    state.gear4ChordLeftAngle = 130;
    state.gear4ChordRightAngle = 310;
    state.gear4MovedChord = false;
    state.tanLeft = 52;
    state.tanRight = 52;
    state.gear5ExternalX = 176;
    state.gear5ExternalY = 50;
    state.gear5MovedPoint = false;
    state.altTan = 34;
    state.altOpp = 34;
    state.gear6ChordAngle = 320;
    state.gear6OppAngle = 150;
    state.gear6MovedChord = false;
    state.gear6MovedOpp = false;
    const gear1Bounds = gear1ChordBounds();
    state.gear1ChordY = clamp(state.gear1ChordY, gear1Bounds.minY, gear1Bounds.maxY);

    render();
  }

  function renderLabels() {
    const labels = AppShell.lang === "zh"
      ? {
          inscribed: "圆周角",
          central: "圆心角",
          semiAngle: "半圆角",
          sameA: "同弧角 A",
          sameB: "同弧角 B",
          oppositeA: "对角 A",
          oppositeC: "对角 C",
          tangentLeft: "切线左长",
          tangentRight: "切线右长",
          altTangent: "弦切角",
          altOpp: "对侧圆周角",
          progress: "当前进度",
          verify: "提示",
          finish: "完成"
        }
      : {
          inscribed: "Inscribed",
          central: "Central",
          semiAngle: "Semicircle angle",
          sameA: "Same segment A",
          sameB: "Same segment B",
          oppositeA: "Opposite A",
          oppositeC: "Opposite C",
          tangentLeft: "Tangent left",
          tangentRight: "Tangent right",
          altTangent: "Tangent angle",
          altOpp: "Opposite segment",
          progress: "Progress",
          verify: "Hint",
          finish: "Finish"
        };

    q("lblInscribed").textContent = labels.inscribed;
    q("lblCentral").textContent = labels.central;
    q("lblSemiAngle").textContent = labels.semiAngle;
    q("lblSameA").textContent = labels.sameA;
    q("lblSameB").textContent = labels.sameB;
    q("lblOppositeA").textContent = labels.oppositeA;
    q("lblOppositeC").textContent = labels.oppositeC;
    q("lblTangentLeft").textContent = labels.tangentLeft;
    q("lblTangentRight").textContent = labels.tangentRight;
    q("lblAltTangent").textContent = labels.altTangent;
    q("lblAltOpp").textContent = labels.altOpp;
    q("progressLabel").textContent = labels.progress;
    q("verifyBtn").textContent = labels.verify;
    q("finishBtn").textContent = labels.finish;
    if (q("introTitle")) q("introTitle").textContent = AppShell.copy.introTitle || "";
    if (q("introOkBtn")) q("introOkBtn").textContent = AppShell.copy.introOk || "OK";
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
    render();
  }

  function showHintSafe() {
    if (state.introVisible || state.step == null) {
      if (!state.introVisible) {
        setGuideText(idleGuide.zh, idleGuide.en);
      }
      return;
    }
    AppShell.noteHintUse();
    setGuideText(prompts[state.step].zh, prompts[state.step].en);
  }

  function finishCurrentStep() {
    if (state.introVisible) return;
    if (state.solved.every(Boolean)) {
      AppShell.showDoneModal();
      return;
    }
    verify();
  }

  document.addEventListener("DOMContentLoaded", () => {
    q("verifyBtn").addEventListener("click", showHintSafe);
    q("finishBtn").addEventListener("click", finishCurrentStep);

    for (let i = 1; i <= 6; i += 1) {
      q(`gear${i}`).addEventListener("click", () => selectGear(i - 1));
      q(`gearCore${i}`).addEventListener("click", (e) => {
        e.stopPropagation();
        selectGear(i - 1);
      });
    }

    document.addEventListener("pointermove", (e) => {
      if (drag.type == null || (drag.pointerId != null && e.pointerId !== drag.pointerId)) return;
      if (drag.type === "gear1-chord-y") {
        const gear = q("gearCore1");
        if (!gear || state.solved[0]) return;
        const rect = gear.getBoundingClientRect();
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        const bounds = gear1ChordBounds();
        state.gear1ChordY = clamp(y, bounds.minY, bounds.maxY);
        state.gear1MovedChord = true;
      } else if (drag.type === "gear1-inscribed-point") {
        const gear = q("gearCore1");
        if (!gear || state.solved[0]) return;
        const angle = angleFromPoint(e.clientX, e.clientY, gear);
        const geom = gear1Geometry();
        const leftAngle = normalizeAngle((Math.atan2(geom.a.y - SCENE_CY, geom.a.x - SCENE_CX) * 180) / Math.PI);
        const rightAngle = normalizeAngle((Math.atan2(geom.b.y - SCENE_CY, geom.b.x - SCENE_CX) * 180) / Math.PI);
        const gear1Bounds = majorArcBounds(leftAngle, rightAngle, 7);
        state.gear1InscribedPointAngle = clampToInterval(angle, gear1Bounds.min, gear1Bounds.max);
        const bounds = gear1ChordBounds();
        state.gear1ChordY = clamp(state.gear1ChordY, bounds.minY, bounds.maxY);
        state.gear1MovedInscribed = true;
      } else if (drag.type === "gear2-point") {
        const gear = q("gearCore2");
        if (!gear || state.solved[1]) return;
        state.gear2PointAngle = clampAwayFromAngles(angleFromPoint(e.clientX, e.clientY, gear), [0, 180], 8);
        state.gear2MovedPoint = true;
      } else if (drag.type === "gear3-chord-left" || drag.type === "gear3-chord-right") {
        const gear = q("gearCore3");
        if (!gear || state.solved[2]) return;
        const angle = angleFromPoint(e.clientX, e.clientY, gear);
        if (drag.type === "gear3-chord-left") {
          state.gear3ChordLeftAngle = enforceAngularGap(angle, state.gear3ChordRightAngle, 20);
        } else {
          state.gear3ChordRightAngle = enforceAngularGap(angle, state.gear3ChordLeftAngle, 20);
        }
        state.gear3MovedChord = true;
      } else if (drag.type === "gear4-chord-left" || drag.type === "gear4-chord-right") {
        const gear = q("gearCore4");
        if (!gear || state.solved[3]) return;
        const angle = angleFromPoint(e.clientX, e.clientY, gear);
        if (drag.type === "gear4-chord-left") {
          const bounds = minorArcBounds(35, 225, 12);
          state.gear4ChordLeftAngle = clampToInterval(angle, bounds.min, bounds.max);
        } else {
          const bounds = majorArcBounds(225, 35, 12);
          state.gear4ChordRightAngle = clampToInterval(angle, bounds.min, bounds.max);
        }
        state.gear4MovedChord = true;
      } else if (drag.type === "gear5-external") {
        const gear = q("gearCore5");
        if (!gear || state.solved[4]) return;
        const rect = gear.getBoundingClientRect();
        let x = ((e.clientX - rect.left) / rect.width) * 100;
        let y = ((e.clientY - rect.top) / rect.height) * 100;
        let dx = x - SCENE_CX;
        let dy = y - SCENE_CY;
        let d = Math.hypot(dx, dy);
        if (d < SCENE_R + 10) {
          const scale = (SCENE_R + 10) / (d || 1);
          dx *= scale;
          dy *= scale;
          x = SCENE_CX + dx;
          y = SCENE_CY + dy;
        }
        state.gear5ExternalX = clamp(x, 118, 210);
        state.gear5ExternalY = clamp(y, 8, 92);
        state.gear5MovedPoint = true;
      } else if (drag.type === "gear6-chord" || drag.type === "gear6-opp") {
        const gear = q("gearCore6");
        if (!gear || state.solved[5]) return;
        const angle = angleFromPoint(e.clientX, e.clientY, gear);
        if (drag.type === "gear6-chord") {
          const nextChordAngle = clampAwayFromAngles(angle, [270], 12);
          const currentOppAngle = state.gear6OppAngle;
          state.gear6ChordAngle = nextChordAngle;
          const nextBounds = gear6OppBounds();
          if (!angleInWrappedInterval(currentOppAngle, nextBounds.min, nextBounds.max)) {
            state.gear6OppAngle = clampToInterval(currentOppAngle + 180, nextBounds.min, nextBounds.max);
          }
          state.gear6MovedChord = true;
        } else {
          const bounds = gear6OppBounds();
          state.gear6OppAngle = clampToInterval(angle, bounds.min, bounds.max);
          state.gear6MovedOpp = true;
        }
      }
      render();
    });

    document.addEventListener("pointerup", (e) => {
      if (drag.pointerId != null && e.pointerId !== drag.pointerId) return;
      drag.type = null;
      drag.pointerId = null;
      document.querySelectorAll(".gear-scene-handle.dragging").forEach((el) => el.classList.remove("dragging"));
    });

    q("introCard").addEventListener("click", accelerateIntro);
    q("introOkBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      closeIntro();
    });

    document.addEventListener("app:lang", () => {
      renderLabels();
      if (state.introVisible) startTyping();
      else render();
    });

    renderLabels();
    resetLevel();
    showIntro();
  });
})();
