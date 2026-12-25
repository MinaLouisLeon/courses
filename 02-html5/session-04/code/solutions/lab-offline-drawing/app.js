// ShopLite Sketch: canvas drawing + localStorage + service worker
const canvas = document.getElementById("pad");
const ctx = canvas.getContext("2d");
const status = document.getElementById("status");
const STORAGE_KEY = "shoplite.sketch";
let drawing = false;
const history = [];                         // snapshots for undo

// ---------- 1. Drawing with pointer events (mouse, pen and touch) ----------
ctx.lineCap = "round";
ctx.lineJoin = "round";

// The canvas may be shown smaller than its 900x520 pixels; convert screen position to canvas pixels.
function point(event) {
  const rect = canvas.getBoundingClientRect();
  return { x: ((event.clientX - rect.left) * canvas.width) / rect.width, y: ((event.clientY - rect.top) * canvas.height) / rect.height };
}

canvas.addEventListener("pointerdown", (event) => {
  drawing = true;
  canvas.setPointerCapture(event.pointerId);
  history.push(canvas.toDataURL());          // remember the drawing before this stroke
  if (history.length > 20) history.shift();
  const { x, y } = point(event);
  ctx.strokeStyle = document.getElementById("color").value;
  ctx.lineWidth = Number(document.getElementById("size").value);
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x, y);                          // a click makes a dot
  ctx.stroke();
});

canvas.addEventListener("pointermove", (event) => {
  if (!drawing) return;
  const { x, y } = point(event);
  ctx.lineTo(x, y);
  ctx.stroke();
});

const stop = () => {
  if (!drawing) return;
  drawing = false;
  save();
};
canvas.addEventListener("pointerup", stop);
canvas.addEventListener("pointercancel", stop);

// ---------- 2. Saving and restoring with localStorage ----------
function save() {
  try {
    localStorage.setItem(STORAGE_KEY, canvas.toDataURL("image/png"));   // the drawing as a text "data URL"
    status.textContent = "Saved";
  } catch {
    status.textContent = "Couldn't save (storage full or blocked)";
  }
}

function drawImageFromUrl(url) {
  const img = new Image();
  img.onload = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0);
  };
  img.src = url;
}

const saved = localStorage.getItem(STORAGE_KEY);
if (saved) {
  drawImageFromUrl(saved);
  status.textContent = "Restored your last drawing";
}

// ---------- 3. Toolbar ----------
document.getElementById("undo").addEventListener("click", () => {
  const previous = history.pop();
  if (!previous) return;
  drawImageFromUrl(previous);
  localStorage.setItem(STORAGE_KEY, previous);
  status.textContent = "Undone";
});

document.getElementById("clear").addEventListener("click", () => {
  history.push(canvas.toDataURL());
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  localStorage.removeItem(STORAGE_KEY);
  status.textContent = "Cleared";
});

document.getElementById("download").addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "sketch.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
});

// ---------- 4. Offline: register the service worker ----------
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => (status.textContent = "Offline mode unavailable"));
}
