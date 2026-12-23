const eyes = document.querySelectorAll("[data-eye]");

window.addEventListener("mousemove", (e) => {
  eyes.forEach((eye) => {
    const pupil = eye.querySelector(".pupil");
    const rect = eye.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const dx = e.clientX - centerX;
    const dy = e.clientY - centerY;

    // Max travel inside the eye box (leave room for the pupil's own radius)
    const maxX = rect.width * 0.28;
    const maxY = rect.height * 0.25;

    const angle = Math.atan2(dy, dx);
    const distance = Math.hypot(dx, dy);

    // Soft falloff so it tracks smoothly even when the cursor is far away
    const clampedDist = Math.min(distance * 0.15, Math.hypot(maxX, maxY));
    const offsetX = Math.max(-maxX, Math.min(maxX, Math.cos(angle) * clampedDist));
    const offsetY = Math.max(-maxY, Math.min(maxY, Math.sin(angle) * clampedDist));

    pupil.style.transform = `translate(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px))`;
  });
});