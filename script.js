const gingerCat = document.createElement('div');
gingerCat.className = 'ginger-cat';
gingerCat.setAttribute('aria-hidden', 'true');

gingerCat.innerHTML = `
  <svg viewBox="0 0 88 94" fill="none">
    <!-- Stationary body, tail, and paws -->
    <g stroke="#743a2c" stroke-width="2.5" stroke-linejoin="round">
      <path d="M57 81Q76 85 77 66Q77 61 81 63Q89 68 80 82Q73 92 57 88Z"
            fill="#e88435"/>
      <path d="M25 84Q21 61 35 54H52Q66 64 63 84Z" fill="#ffa64e"/>
      <path d="M40 60Q51 57 55 73L54 84H33Q32 66 40 60Z"
            fill="#fff1d8" stroke="none"/>
      <ellipse cx="33" cy="85" rx="10" ry="6" fill="#fff1d8"/>
      <ellipse cx="54" cy="85" rx="10" ry="6" fill="#fff1d8"/>
    </g>

    <!-- Oversized head and expressive eyes -->
    <g class="ginger-cat-head">
      <path d="M15 37L12 11Q12 6 17 8L35 22Q44 19 53 22L71 8Q76 6 76 11
               L73 37Q81 49 72 60Q64 70 44 70Q24 70 16 60Q7 49 15 37Z"
            fill="#ffae58" stroke="#743a2c" stroke-width="2.5"
            stroke-linejoin="round"/>
      <path d="M17 15L20 32L29 25ZM71 15L68 32L59 25Z" fill="#f58b98"/>
      <path d="M36 24L39 31M44 22V30M52 24L49 31M16 39L22 42M72 39L66 42"
            stroke="#c8642b" stroke-width="3" stroke-linecap="round"/>
      <path d="M13 52Q22 56 30 52Q38 48 44 53Q50 48 58 52Q66 56 75 52
               Q70 67 44 68Q18 67 13 52Z" fill="#fff1d8"/>

      <ellipse cx="29" cy="43" rx="9.5" ry="12" fill="#fff9ef"/>
      <ellipse cx="59" cy="43" rx="9.5" ry="12" fill="#fff9ef"/>
      <g class="ginger-cat-pupils">
        <ellipse cx="29" cy="43" rx="6" ry="8.5" fill="#542c32"/>
        <ellipse cx="59" cy="43" rx="6" ry="8.5" fill="#542c32"/>
        <circle cx="27" cy="39.5" r="2.4" fill="white"/>
        <circle cx="57" cy="39.5" r="2.4" fill="white"/>
        <circle cx="31" cy="47" r="1.1" fill="#ffc3a7"/>
        <circle cx="61" cy="47" r="1.1" fill="#ffc3a7"/>
      </g>

      <ellipse cx="19" cy="54" rx="4.6" ry="2.2" fill="#ee8892"/>
      <ellipse cx="69" cy="54" rx="4.6" ry="2.2" fill="#ee8892"/>
      <path d="M40 53Q44 50 48 53L44 57Z" fill="#c66a7a"/>
      <path d="M44 57Q41 62 37 59M44 57Q47 62 51 59"
            stroke="#743a2c" stroke-width="1.6" stroke-linecap="round"/>
    </g>
  </svg>
`;

document.body.append(gingerCat);

const catCanTrack = matchMedia(
  '(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)'
);

window.addEventListener('pointermove', (event) => {
  if (!catCanTrack.matches || event.pointerType === 'touch') return;

  const bounds = gingerCat.getBoundingClientRect();
  const dx = event.clientX - (bounds.left + bounds.width / 2);
  const dy = event.clientY - (bounds.top + bounds.height * 0.45);
  const lookX = Math.max(-1, Math.min(1, dx / 160));
  const lookY = Math.max(-1, Math.min(1, dy / 160));

  gingerCat.style.setProperty('--cat-tilt', `${lookX * 12}deg`);
  gingerCat.style.setProperty('--cat-nod', `${lookY * 3}px`);
  gingerCat.style.setProperty('--cat-eye-x', `${lookX * 2}px`);
  gingerCat.style.setProperty('--cat-eye-y', `${lookY * 2}px`);
}, { passive: true });

function resetGingerCat() {
  gingerCat.style.removeProperty('--cat-tilt');
  gingerCat.style.removeProperty('--cat-nod');
  gingerCat.style.removeProperty('--cat-eye-x');
  gingerCat.style.removeProperty('--cat-eye-y');
}

document.documentElement.addEventListener('pointerleave', resetGingerCat);
window.addEventListener('blur', resetGingerCat);
catCanTrack.addEventListener('change', resetGingerCat);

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
