// Load the silent demo only when needed. Keep the user's pause choice across scrolls.
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const film = document.querySelector('.lens video');
const control = document.querySelector('.player');
let inView = false;
let preference = 'auto';

function playDemo() {
  if (!film.hasAttribute('src')) film.src = film.dataset.file;
  film.play().catch(() => {
    if (film.error) {
      film.classList.remove('ready');
      control.hidden = true;
    }
  });
}

function syncPlayback() {
  const allowed = preference === 'play' || (preference === 'auto' && !reduced.matches);
  if (allowed && inView && !document.hidden) playDemo();
  else film.pause();
}

control.hidden = false;
control.addEventListener('click', () => {
  preference = film.paused ? 'play' : 'pause';
  if (film.paused) playDemo();
  else film.pause();
});
film.addEventListener('playing', () => {
  film.classList.add('ready');
  control.setAttribute('data-playing', '');
  control.setAttribute('aria-label', 'Pause Beacon demo');
});
film.addEventListener('pause', () => {
  control.removeAttribute('data-playing');
  control.setAttribute('aria-label', 'Play Beacon demo');
});
document.addEventListener('visibilitychange', syncPlayback);
reduced.addEventListener('change', () => {
  if (reduced.matches) {
    if (preference === 'play') preference = 'auto';
    film.classList.remove('ready');
    document.getAnimations().forEach(animation => animation.finish());
  }
  syncPlayback();
});

if ('IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= .35;
    syncPlayback();
  }, { threshold: [0, .35] }).observe(film.parentElement);

  // The first frame and every heading are visible before JavaScript runs.
  const settle = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      settle.unobserve(target);
      if (!reduced.matches && target.animate) {
        target.animate([{ transform: 'translateY(15px)' }, { transform: 'none' }],
          { duration: 540, easing: 'cubic-bezier(.2,.8,.2,1)' });
      }
    }
  }, { threshold: .11 });
  document.querySelectorAll('.media, .product-media').forEach(media => settle.observe(media));
}
