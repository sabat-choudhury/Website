const gingerCat = document.createElement('div');
gingerCat.className = 'ginger-cat';
gingerCat.setAttribute('aria-hidden', 'true');

gingerCat.innerHTML = `
  <svg viewBox="0 0 64 56" fill="none">
    <path d="M12 29 10 7Q10 3 14 5L27 17
             Q32 15 37 17L50 5Q54 3 54 7L52 29
             Q60 48 44 53Q32 57 20 53Q4 48 12 29Z"
          fill="#ffad57" stroke="#783d26" stroke-width="2"/>
    <path d="m14 11 2 14 8-7Zm36 0-2 14-8-7Z" fill="#f58488"/>
    <path d="m25 18 3 7m4-8v8m7-7-3 7M12 32l6 2m34-2-6 2"
          stroke="#c56224" stroke-width="2.5" stroke-linecap="round"/>
    <ellipse cx="32" cy="44" rx="13" ry="8" fill="#fff0d5"/>
    <ellipse cx="16" cy="42" rx="4" ry="2" fill="#e77272"/>
    <ellipse cx="48" cy="42" rx="4" ry="2" fill="#e77272"/>
    <g class="ginger-cat-eyes" fill="#39231b">
      <circle cx="22" cy="35" r="2.5"/>
      <circle cx="42" cy="35" r="2.5"/>
    </g>
    <path d="M29 40Q32 38 35 40L32 43Z" fill="#b95262"/>
    <path d="M32 43Q30 47 27 45M32 43Q34 47 37 45"
          stroke="#783d26" stroke-width="1.4" stroke-linecap="round"/>
  </svg>
`;

document.body.append(gingerCat);

const catMotion = matchMedia(
  '(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)'
);
let catX = 0;
let catY = 0;
let targetX = 0;
let targetY = 0;
let catFrame = 0;

function moveGingerCat() {
  catX += (targetX - catX) * 0.14;
  catY += (targetY - catY) * 0.14;

  const arrived = Math.hypot(targetX - catX, targetY - catY) < 0.5;
  if (arrived) {
    catX = targetX;
    catY = targetY;
  }

  gingerCat.style.transform = `translate3d(${catX}px, ${catY}px, 0)`;
  catFrame = arrived ? 0 : requestAnimationFrame(moveGingerCat);
}

window.addEventListener('pointermove', (event) => {
  if (!catMotion.matches || event.pointerType === 'touch') return;

  if (!gingerCat.classList.contains('is-following')) {
    const start = gingerCat.getBoundingClientRect();
    catX = start.left;
    catY = start.top;
    gingerCat.classList.add('is-following');
  }

  const maxX = window.innerWidth - gingerCat.offsetWidth - 6;
  const maxY = window.innerHeight - gingerCat.offsetHeight - 6;
  const nextX = event.clientX + 22 <= maxX
    ? event.clientX + 22
    : event.clientX - gingerCat.offsetWidth - 12;

  targetX = Math.max(6, Math.min(nextX, maxX));
  targetY = Math.max(6, Math.min(event.clientY + 18, maxY));

  if (!catFrame) catFrame = requestAnimationFrame(moveGingerCat);
}, { passive: true });

function parkGingerCat() {
  cancelAnimationFrame(catFrame);
  catFrame = 0;
  gingerCat.classList.remove('is-following');
  gingerCat.style.removeProperty('transform');
}

document.documentElement.addEventListener('pointerleave', parkGingerCat);
window.addEventListener('blur', parkGingerCat);
window.addEventListener('resize', parkGingerCat);
catMotion.addEventListener('change', parkGingerCat);

const email = document.querySelector('#email');
const copy = document.querySelector('#copy');
const status = document.querySelector('#status');

if (email && copy && status && navigator.clipboard?.writeText) {
  copy.hidden = false;

  copy.addEventListener('click', async () => {
    try {
      const address = email.getAttribute('href').slice('mailto:'.length);
      await navigator.clipboard.writeText(address);
      status.textContent = 'Email address copied.';
    } catch {
      status.textContent = 'You can select and copy the address above.';
    }
  });
}
