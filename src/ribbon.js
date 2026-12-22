// Only the ribbon uses absolute M/C coordinates. Bend each control point by
// the same smooth field, including the light's path, with both ends pinned.
function bendable(path) {
  const original = path.getAttribute('d');
  const points = [...original.matchAll(/(\d+) (-?\d+)/g)].map(([, x, y]) => {
    const t = Math.max(0, Math.min(1, (x - 979) / (2031 - 979)));
    return { y: Number(y), weight: Math.sin(Math.PI * t), phase: 2 * Math.PI * t };
  });
  return (phase, lift, strength) => {
    if (!strength) return path.setAttribute('d', original);
    let index = 0;
    path.setAttribute('d', original.replace(/(\d+) (-?\d+)/g, (_, x) => {
      const point = points[index++];
      const wave = 12 * Math.sin(point.phase - phase) + lift;
      return x + ' ' + (point.y + point.weight * strength * wave).toFixed(2);
    }));
  };
}

function connectRibbon(mark) {
  const button = mark.querySelector('.wordmark-replay');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const curves = Array.from(mark.querySelectorAll('.ae-ribbon path, .ae-sweep path'), bendable);
  let phase = 0, lift = 0, strength = 0;
  let targetPhase = 0, targetLift = 0, targetStrength = 0;
  let frame = 0, lastTime = 0;

  // Stop requesting frames as soon as the ribbon has settled.
  function update(now) {
    const blend = 1 - Math.exp(-Math.min(32, now - lastTime) / 88);
    lastTime = now;
    const approach = (a, b) => Math.abs(a - b) < .004 ? b : a + blend * (b - a);
    phase = approach(phase, targetPhase);
    lift = approach(lift, targetLift);
    strength = approach(strength, targetStrength);
    for (const bend of curves) bend(phase, lift, strength);
    frame = phase === targetPhase && lift === targetLift && strength === targetStrength
      ? 0 : requestAnimationFrame(update);
  }

  function move(event) {
    if (motion.matches || event.pointerType === 'touch') return;
    const box = button.getBoundingClientRect();
    targetPhase = 2 * Math.PI * (event.clientX - box.left) / box.width;
    targetLift = 14 * ((event.clientY - box.top) / box.height - .5);
    targetStrength = 1;
    if (!frame) frame = requestAnimationFrame(update);
  }

  function trace() {
    if (!motion.matches && !mark.classList.contains('is-forming')) mark.classList.add('is-tracing');
  }

  function reset() {
    cancelAnimationFrame(frame);
    frame = strength = targetStrength = 0;
    for (const bend of curves) bend(0, 0, 0);
    mark.classList.remove('is-forming', 'is-tracing', 'is-replaying');
  }

  function leave() {
    mark.classList.remove('is-engaged');
    targetStrength = 0;
    if (strength && !frame) frame = requestAnimationFrame(update);
  }

  mark.addEventListener('animationend', event => {
    if (event.animationName === 'ae-pulse') mark.classList.remove('is-forming', 'is-tracing', 'is-replaying');
  });
  button.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch') return;
    mark.classList.add('is-engaged');
    move(event);
    trace();
  });
  button.addEventListener('pointermove', move);
  button.addEventListener('pointerleave', leave);
  button.addEventListener('pointercancel', leave);
  button.addEventListener('focus', () => {
    if (button.matches(':focus-visible')) trace();
  });
  button.addEventListener('click', () => {
    if (motion.matches) return;
    mark.classList.remove('is-forming', 'is-tracing', 'is-replaying');
    // Flush the previous run, including a click partway through the reveal.
    void mark.offsetWidth;
    mark.classList.add('is-forming', 'is-replaying');
  });
  motion.addEventListener('change', reset);
  if (motion.matches || !mark.getAnimations({ subtree: true }).length) reset();
  button.hidden = false;
}

document.querySelectorAll('[data-wordmark]').forEach(connectRibbon);
