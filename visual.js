const container = document.getElementById("visual-container");

function createSVG() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", 300);
  svg.setAttribute("height", 300);
  svg.style.margin = "20px";
  return svg;
}

/* 1. 切线 ⟂ 半径 */
function tangentRadius() {
  const svg = createSVG();

  svg.innerHTML = `
    <circle cx="150" cy="150" r="80" stroke="black" fill="none"/>
    <line x1="150" y1="150" x2="230" y2="150" stroke="blue"/>
    <line x1="230" y1="150" x2="230" y2="50" stroke="red"/>
  `;

  container.appendChild(svg);
}

/* 2. 半径等腰三角形 */
function isosceles() {
  const svg = createSVG();

  svg.innerHTML = `
    <circle cx="150" cy="150" r="80" stroke="black" fill="none"/>
    <polygon points="150,150 230,150 200,80" stroke="blue" fill="none"/>
  `;

  container.appendChild(svg);
}

/* 3. 弦的垂直平分线过圆心 */
function bisector() {
  const svg = createSVG();

  svg.innerHTML = `
    <circle cx="150" cy="150" r="80" stroke="black" fill="none"/>
    <line x1="100" y1="180" x2="200" y2="180" stroke="blue"/>
    <line x1="150" y1="50" x2="150" y2="250" stroke="red"/>
  `;

  container.appendChild(svg);
}

/* 4. 圆心角 = 2×圆周角（动画） */
function centerAngle() {
  const svg = createSVG();

  let angle = 0;
  setInterval(() => {
    angle += 0.05;
    const x = 150 + 80 * Math.cos(angle);
    const y = 150 + 80 * Math.sin(angle);

    svg.innerHTML = `
      <circle cx="150" cy="150" r="80" stroke="black" fill="none"/>
      <line x1="150" y1="150" x2="${x}" y2="${y}" stroke="blue"/>
      <line x1="150" y1="150" x2="230" y2="150" stroke="blue"/>
      <line x1="230" y1="150" x2="${x}" y2="${y}" stroke="red"/>
    `;
  }, 50);

  container.appendChild(svg);
}

/* 5. 半圆角90° */
function semicircle() {
  const svg = createSVG();

  svg.innerHTML = `
    <circle cx="150" cy="150" r="80" stroke="black" fill="none"/>
    <line x1="70" y1="150" x2="230" y2="150" stroke="blue"/>
    <polygon points="70,150 150,70 230,150" stroke="red" fill="none"/>
  `;

  container.appendChild(svg);
}

/* 6. 同弧角相等 */
function sameSegment() {
  const svg = createSVG();

  svg.innerHTML = `
    <circle cx="150" cy="150" r="80" stroke="black" fill="none"/>
    <polygon points="80,150 220,150 150,80" stroke="blue" fill="none"/>
    <polygon points="80,150 220,150 150,220" stroke="red" fill="none"/>
  `;

  container.appendChild(svg);
}

/* 7. 圆内接四边形对角180° */
function cyclicQuad() {
  const svg = createSVG();

  svg.innerHTML = `
    <circle cx="150" cy="150" r="80" stroke="black" fill="none"/>
    <polygon points="150,70 220,150 150,230 80,150"
      stroke="blue" fill="none"/>
  `;

  container.appendChild(svg);
}

/* 8. 同一点引两条切线相等 */
function tangentEqual() {
  const svg = createSVG();

  svg.innerHTML = `
    <circle cx="150" cy="150" r="80" stroke="black" fill="none"/>
    <line x1="50" y1="200" x2="120" y2="100" stroke="blue"/>
    <line x1="50" y1="200" x2="200" y2="100" stroke="blue"/>
  `;

  container.appendChild(svg);
}

/* 9. 交错弦定理 */
function alternateSegment() {
  const svg = createSVG();

  svg.innerHTML = `
    <circle cx="150" cy="150" r="80" stroke="black" fill="none"/>
    <line x1="100" y1="80" x2="220" y2="180" stroke="blue"/>
    <line x1="220" y1="180" x2="260" y2="100" stroke="red"/>
  `;

  container.appendChild(svg);
}

/* 10. 面积和周长（动画） */
function areaCircumference() {
  const svg = createSVG();

  let r = 50;
  setInterval(() => {
    r = 50 + Math.sin(Date.now()/500)*20;

    svg.innerHTML = `
      <circle cx="150" cy="150" r="${r}" stroke="black" fill="none"/>
    `;
  }, 50);

  container.appendChild(svg);
}

/* 11. 扇形与弓形 */
function sectorSegment() {
  const svg = createSVG();

  svg.innerHTML = `
    <circle cx="150" cy="150" r="80" stroke="black" fill="none"/>
    <path d="M150 150 L230 150 A80 80 0 0 1 150 70 Z"
      fill="rgba(0,0,255,0.3)"/>
  `;

  container.appendChild(svg);
}

/* ===== 一键生成全部 ===== */
tangentRadius();
isosceles();
bisector();
centerAngle();
semicircle();
sameSegment();
cyclicQuad();
tangentEqual();
alternateSegment();
areaCircumference();
sectorSegment();