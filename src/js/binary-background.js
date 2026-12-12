const binaryBackground = document.querySelector(".binary-background");

const MOBILE_COLUMNS = [
  { left: 6, top: 24, length: 12 },
  { left: 26, top: 140, length: 10 },
  { left: 74, top: 120, length: 10 },
  { left: 92, top: 32, length: 12 },
];

const TABLET_COLUMNS = [
  { left: 5, top: 24, length: 18 },
  { left: 16, top: 210, length: 16 },
  { left: 28, top: 48, length: 14 },
  { left: 72, top: 56, length: 14 },
  { left: 84, top: 190, length: 16 },
  { left: 95, top: 28, length: 18 },
];

const DESKTOP_COLUMNS = [
  { left: 4, top: 24, length: 24 },
  { left: 12, top: 220, length: 20 },
  { left: 20, top: 64, length: 22 },
  { left: 29, top: 300, length: 16 },
  { left: 71, top: 280, length: 16 },
  { left: 80, top: 56, length: 22 },
  { left: 88, top: 210, length: 20 },
  { left: 96, top: 24, length: 24 },
];

function getViewportConfig(width) {
  if (width >= 1200) return { tier: "desktop", columns: DESKTOP_COLUMNS };
  if (width >= 768) return { tier: "tablet", columns: TABLET_COLUMNS };
  return { tier: "mobile", columns: MOBILE_COLUMNS };
}

function createBinaryColumn(left, top, length) {
  const column = document.createElement("div");
  column.classList.add("binary-background__column");
  column.style.left = `${left}%`;
  column.style.top = `${top}px`;

  for (let i = 0; i < length; i++) {
    const digit = document.createElement("span");
    digit.textContent = Math.random() < 0.5 ? "0" : "1";
    column.appendChild(digit);
  }

  binaryBackground.appendChild(column);
}

let currentTier = null;

function renderBinaryBackground() {
  if (!binaryBackground) return;

  const { tier, columns } = getViewportConfig(window.innerWidth);
  if (tier === currentTier) return;

  currentTier = tier;
  binaryBackground.replaceChildren();

  columns.forEach((column) => {
    createBinaryColumn(column.left, column.top, column.length);
  });
}

renderBinaryBackground();

let resizeTimeout;
window.addEventListener("resize", () => {
  window.clearTimeout(resizeTimeout);
  resizeTimeout = window.setTimeout(renderBinaryBackground, 150);
});
