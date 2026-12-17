/**
 * Изчиства съдържанието на canvas елемент.
 * @param {HTMLCanvasElement | null} canvas
 */
export function clearCanvas(canvas) {
  const ctx = canvas?.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

/**
 * Чертае рамка около лицето и 68-те лицеви точки.
 * @param {HTMLCanvasElement} canvas
 * @param {*} resizedDetection резултат от resizeResults()
 */
export function drawFaceOverlay(canvas, resizedDetection) {
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return;
  }

  const box = resizedDetection.detection.box;
  ctx.strokeStyle = "#2563eb";
  ctx.lineWidth = Math.max(2, Math.round(canvas.width / 220));
  ctx.strokeRect(box.x, box.y, box.width, box.height);

  const landmarks = resizedDetection.landmarks?.positions || [];
  const pointRadius = Math.max(1.5, canvas.width / 320);
  ctx.fillStyle = "rgba(37, 99, 235, 0.75)";
  for (const point of landmarks) {
    ctx.beginPath();
    ctx.arc(point.x, point.y, pointRadius, 0, Math.PI * 2);
    ctx.fill();
  }
}
