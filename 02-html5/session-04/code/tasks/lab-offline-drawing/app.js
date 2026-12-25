// ShopLite Sketch: complete the TODOs. The HTML, CSS, manifest and icons are done.
const canvas = document.getElementById("pad");
const ctx = canvas.getContext("2d");
const status = document.getElementById("status");
const STORAGE_KEY = "shoplite.sketch";
let drawing = false;

ctx.lineCap = "round";
ctx.lineJoin = "round";

// Converts a pointer event to canvas pixels (the canvas can be shown smaller than 900x520). Done for you.
function point(event) {
  const rect = canvas.getBoundingClientRect();
  return { x: ((event.clientX - rect.left) * canvas.width) / rect.width, y: ((event.clientY - rect.top) * canvas.height) / rect.height };
}

// ---------- TODO 1: drawing ----------
// On "pointerdown": set drawing = true, read the colour and size inputs into ctx.strokeStyle and ctx.lineWidth,
//   then ctx.beginPath() and ctx.moveTo(x, y) at point(event).
// On "pointermove": if drawing, ctx.lineTo(x, y) and ctx.stroke().
// On "pointerup" and "pointercancel": set drawing = false and call save().


// ---------- TODO 2: save and restore ----------
// save(): store canvas.toDataURL("image/png") in localStorage under STORAGE_KEY (wrap it in try/catch),
//   and show "Saved" in the status.
// On page load: if localStorage has a saved drawing, create an Image, set its src to the saved data URL,
//   and draw it with ctx.drawImage(img, 0, 0) once it has loaded. Show "Restored your last drawing".
function save() {
  // TODO
}


// ---------- TODO 3: toolbar ----------
// Clear: ctx.clearRect(0, 0, canvas.width, canvas.height) and remove the saved drawing.
// Download: create an <a>, set download = "sketch.png" and href = canvas.toDataURL("image/png"), then click() it.
// Stretch: Undo (keep an array of canvas.toDataURL() snapshots, taken on each pointerdown).


// ---------- TODO 4: offline ----------
// Register sw.js as a service worker (only if "serviceWorker" in navigator), then complete sw.js.
