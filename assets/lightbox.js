// Left and right arrow keys move between photos shown full screen.
(() => {
  const boxes = [...document.querySelectorAll('.lightbox')];

  document.addEventListener('keydown', (e) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!step || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const i = boxes.findIndex((box) => box.matches(':popover-open'));
    const next = boxes[i + step];
    if (i < 0 || !next) return;
    e.preventDefault();

    // Swap at once: fading one out while the next fades in would let the page show through.
    const root = document.documentElement;
    root.classList.add('switching');
    next.showPopover(); // opening one closes the other
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('switching')));

    // Keep the page behind on the photo being shown, so closing it lands there.
    const thumb = document.querySelector(`[popovertarget="${next.id}"]:not(.lightbox)`);
    thumb.scrollIntoView({ block: 'center' });
    thumb.focus({ preventScroll: true });
  });
})();
