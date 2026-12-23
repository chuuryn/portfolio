const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

document.querySelectorAll("#album, #jar, #jar2").forEach((decoration) => {
  let offsetX = 0;
  let offsetY = 0;
  let drag = null;

  const applyOffset = () => {
    decoration.style.setProperty("--drag-x", `${offsetX}vw`);
    decoration.style.setProperty("--drag-y", `${offsetY}vh`);
  };

  const endDrag = (event) => {
    if (!drag || drag.pointerId !== event.pointerId) return;
    drag = null;
    decoration.classList.remove("is-dragging");
  };

  const keepWithinViewport = () => {
    const bounds = decoration.getBoundingClientRect();
    const correctionX = clamp(0, -bounds.left, window.innerWidth - bounds.right);
    const correctionY = clamp(0, -bounds.top, window.innerHeight - bounds.bottom);
    if (correctionX === 0 && correctionY === 0) return;

    offsetX += (correctionX / window.innerWidth) * 100;
    offsetY += (correctionY / window.innerHeight) * 100;
    applyOffset();
  };

  decoration.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;

    const bounds = decoration.getBoundingClientRect();
    drag = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startOffsetX: offsetX,
      startOffsetY: offsetY,
      minX: Math.min(0, -bounds.left),
      maxX: Math.max(0, window.innerWidth - bounds.right),
      minY: Math.min(0, -bounds.top),
      maxY: Math.max(0, window.innerHeight - bounds.bottom),
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
    };

    decoration.setPointerCapture(event.pointerId);
    decoration.classList.add("is-dragging");
    event.preventDefault();
  });

  decoration.addEventListener("pointermove", (event) => {
    if (!drag || drag.pointerId !== event.pointerId) return;

    const deltaX = clamp(event.clientX - drag.startX, drag.minX, drag.maxX);
    const deltaY = clamp(event.clientY - drag.startY, drag.minY, drag.maxY);
    offsetX = drag.startOffsetX + (deltaX / drag.viewportWidth) * 100;
    offsetY = drag.startOffsetY + (deltaY / drag.viewportHeight) * 100;
    applyOffset();
  });

  decoration.addEventListener("pointerup", endDrag);
  decoration.addEventListener("pointercancel", endDrag);
  decoration.addEventListener("lostpointercapture", endDrag);
  window.addEventListener("resize", keepWithinViewport);
});
