const catCorner = document.createElement('button');
const cat = document.createElement('span');

catCorner.className = 'cat-corner';
catCorner.type = 'button';
catCorner.setAttribute('aria-label', 'Pause cat animation');
catCorner.setAttribute('aria-pressed', 'false');

cat.className = 'cat';
cat.setAttribute('aria-hidden', 'true');
cat.textContent = '🐈';

catCorner.append(cat);
document.body.append(catCorner);

catCorner.addEventListener('click', () => {
  const paused = catCorner.getAttribute('aria-pressed') === 'true';
  catCorner.setAttribute('aria-pressed', String(!paused));
});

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
