(() => {
  const book = document.getElementById('book');
  const leaves = [...book.querySelectorAll('.leaf')];
  const prev = document.getElementById('prev');
  const next = document.getElementById('next');
  const count = document.getElementById('count');
  if (!book || !leaves.length) return;

  let turned = 0;
  let drag = null;
  let raf = 0;
  let busy = false;
  const isMobile = () => matchMedia('(max-width:760px)').matches;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const valueOf = leaf => Number(leaf.style.getPropertyValue('--turn') || 0);

  function setLeaf(leaf, value, dragging = false) {
    leaf.style.setProperty('--turn', String(clamp(value, 0, 1)));
    leaf.classList.toggle('turning', dragging);
  }

  function render() {
    book.classList.toggle('opened', turned > 0 || isMobile());
    leaves.forEach((leaf, i) => {
      const isTurned = i < turned;
      leaf.classList.toggle('is-turned', isTurned);
      leaf.classList.toggle('is-active', i === turned || i === turned - 1);
      if (!drag || drag.leaf !== leaf) setLeaf(leaf, isTurned ? 1 : 0);
      leaf.style.zIndex = isTurned ? String(2 + i) : String(20 - i);
    });
    prev.disabled = turned === 0 || busy;
    next.disabled = turned === leaves.length || busy;
    count.textContent = turned === 0 ? 'COVER' : `${turned} / ${leaves.length}`;
  }

  function animate(leaf, from, to, duration, done) {
    cancelAnimationFrame(raf);
    const start = performance.now();
    busy = true;
    prev.disabled = next.disabled = true;
    const frame = now => {
      const t = clamp((now - start) / duration, 0, 1);
      const eased = to > from ? 1 - Math.pow(1 - t, 3) : t * t * (3 - 2 * t);
      setLeaf(leaf, from + (to - from) * eased, t < 1);
      if (t < 1) raf = requestAnimationFrame(frame);
      else {
        done();
        busy = false;
        render();
      }
    };
    raf = requestAnimationFrame(frame);
  }

  function turn(direction) {
    if (busy || drag) return;
    if (direction > 0 && turned < leaves.length) {
      const leaf = leaves[turned];
      const begin = () => animate(leaf, valueOf(leaf), 1, 620, () => { turned++; });
      if (!isMobile() && turned === 0 && !book.classList.contains('opened')) {
        book.classList.add('opened');
        window.setTimeout(begin, 430);
      } else begin();
    } else if (direction < 0 && turned > 0) {
      const leaf = leaves[turned - 1];
      animate(leaf, valueOf(leaf), 0, 580, () => { turned--; });
    }
  }

  function pointerDown(event) {
    if (busy || event.target.closest('a,button')) return;
    if (!isMobile() && turned === 0 && !book.classList.contains('opened')) {
      const rect = book.parentElement.getBoundingClientRect();
      drag = { id: event.pointerId, direction: 1, leaf: leaves[0], startX: event.clientX, startY: event.clientY, rect, progress: 0 };
      book.classList.add('opened');
      book.setPointerCapture(event.pointerId);
      leaves[0].classList.add('turning');
      return;
    }
    const rect = book.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const direction = isMobile() ? (x < rect.width * 0.28 ? -1 : 1) : (x >= rect.width / 2 ? 1 : -1);
    if ((direction > 0 && turned >= leaves.length) || (direction < 0 && turned <= 0)) return;
    const leaf = direction > 0 ? leaves[turned] : leaves[turned - 1];
    drag = { id: event.pointerId, direction, leaf, startX: event.clientX, startY: event.clientY, rect, startValue: direction > 0 ? 0 : 1, progress: 0 };
    cancelAnimationFrame(raf);
    book.setPointerCapture(event.pointerId);
    leaf.classList.add('turning');
  }

  function pointerMove(event) {
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (Math.abs(dy) > Math.abs(dx) * 1.25 && drag.progress === 0) return;
    const travel = isMobile() ? drag.rect.width * 0.82 : drag.rect.width * 0.5;
    const progress = drag.direction > 0 ? -dx / travel : dx / travel;
    drag.progress = clamp(progress, 0, 1);
    setLeaf(drag.leaf, drag.direction > 0 ? drag.progress : 1 - drag.progress, true);
  }

  function pointerUp(event) {
    if (!drag || drag.id !== event.pointerId) return;
    const current = drag;
    drag = null;
    const commit = current.progress >= 0.32;
    const from = valueOf(current.leaf);
    const to = current.direction > 0 ? (commit ? 1 : 0) : (commit ? 0 : 1);
    animate(current.leaf, from, to, 280, () => {
      if (commit) turned += current.direction;
    });
  }

  book.addEventListener('pointerdown', pointerDown);
  book.addEventListener('pointermove', pointerMove);
  book.addEventListener('pointerup', pointerUp);
  book.addEventListener('pointercancel', pointerUp);
  prev.addEventListener('click', () => turn(-1));
  next.addEventListener('click', () => turn(1));
  window.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === ' ') { event.preventDefault(); turn(1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); turn(-1); }
  });
  window.addEventListener('resize', render);
  render();
})();
