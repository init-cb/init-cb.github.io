(() => {
  const stack = document.querySelector('.portrait-stack');
  if (!stack || stack.children.length < 2) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const label = () => stack.setAttribute('aria-label', stack.firstElementChild.alt + '. Show next portrait');
  stack.disabled = false;
  label();

  function turn(direction = 1) {
    const card = stack.firstElementChild;
    const start = getComputedStyle(card).transform;
    stack.append(card);
    label();
    if (reducedMotion.matches || !card.animate) return;

    // Pass the moving card behind its neighbour when its edge faces the viewer.
    const edge = `translate(${direction * 28}%, -6%) rotate(${direction * 12}deg) rotateY(90deg)`;
    card.animate([
      { transform: start, zIndex: 2 },
      { transform: edge, zIndex: 2, offset: .46 },
      { transform: edge, zIndex: 0, offset: .47 },
      { zIndex: 0 }
    ], { duration: 460, easing: 'ease-in-out' });
  }

  let startX;
  let swiped = false;
  stack.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    swiped = false;
    startX = event.clientX;
    stack.setPointerCapture(event.pointerId);
  });
  stack.addEventListener('pointerup', event => {
    if (!stack.hasPointerCapture(event.pointerId)) return;
    const delta = event.clientX - startX;
    swiped = Math.abs(delta) > 24;
    if (swiped) turn(Math.sign(delta));
  });
  stack.addEventListener('click', event => {
    if (!swiped || event.detail === 0) turn();
  });
  stack.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      turn(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
})();
