const gingerCat = document.createElement('div');
gingerCat.className = 'ginger-cat';
gingerCat.setAttribute('aria-hidden', 'true');

gingerCat.innerHTML = `
  <svg viewBox="0 0 88 94" fill="none">
    <!-- Body and paws stay still -->
    <g stroke="#743a2c" stroke-width="2.4" stroke-linejoin="round">
      <path d="M57 81Q76 85 77 66Q77 61 81 63Q89 68 80 82Q73 92 57 88Z"
            fill="#e88435"/>
      <path d="M25 84Q21 61 35 54H52Q66 64 63 84Z" fill="#ffa64e"/>
      <ellipse cx="33" cy="85" rx="10" ry="6" fill="#fff1d8"/>
      <ellipse cx="54" cy="85" rx="10" ry="6" fill="#fff1d8"/>
    </g>

    <g class="ginger-cat-head">
      <path d="M14 33Q7 26 5 14Q19 13 28 23Q44 17 60 23
               Q69 13 83 14Q81 26 74 33Q86 44 81 57
               Q76 73 44 74Q12 73 7 57Q2 44 14 33Z"
            fill="#ffad58" stroke="#743a2c" stroke-width="2.4"/>
      <path d="M10 18Q20 18 25 25L17 29ZM78 18Q68 18 63 25L71 29Z"
            fill="#f78f91"/>
      <path d="M34 23L38 30M44 21V29M54 23L50 30"
            stroke="#c76632" stroke-width="3" stroke-linecap="round"/>

      <path d="M9 54Q20 47 34 52Q44 56 54 52Q68 47 79 54
               Q74 72 44 72Q14 72 9 54Z"
            fill="#fff0d7"/>

      <ellipse cx="25" cy="43" rx="14" ry="12" fill="#8d4934"/>
      <ellipse cx="63" cy="43" rx="14" ry="12" fill="#8d4934"/>
      <g class="ginger-cat-pupils">
        <ellipse cx="25" cy="43" rx="11" ry="9.5" fill="#221923"/>
        <ellipse cx="63" cy="43" rx="11" ry="9.5" fill="#221923"/>
        <circle cx="21" cy="39" r="3.1" fill="#fff"/>
        <circle cx="59" cy="39" r="3.1" fill="#fff"/>
        <circle cx="29" cy="47" r="1.4" fill="#eaa690"/>
        <circle cx="67" cy="47" r="1.4" fill="#eaa690"/>
      </g>

      <path d="M38 54Q44 51 50 54L44 59Z" fill="#a6545d"/>
      <path d="M44 59V62M36 64Q44 59 52 64Q44 71 36 64Z"
            fill="#582d32" stroke="#582d32" stroke-width="1.5"/>
      <path d="M39 65Q44 63 49 65Q49 71 44 71Q39 71 39 65Z"
            fill="#f88e9e"/>
      <path d="M22 56L6 53M22 59L6 62M66 56L82 53M66 59L82 62"
            stroke="#a4664e" stroke-width="1.2" stroke-linecap="round"/>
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
