// Starts the site. Loaded last, because it uses all the other files.

window.addEventListener("resize", resize);
try {
  if (!ctx) throw new Error("no canvas");
  resize();
  requestAnimationFrame(frame);
} catch (err) {
  listEl.hidden = false;  // 3D not available on this device: show the plain list instead
}
