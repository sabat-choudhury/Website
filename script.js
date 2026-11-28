const email = document.querySelector('#email');
const copyButton = document.querySelector('#copy');
const status = document.querySelector('#status');

if (navigator.clipboard?.writeText) {
  copyButton.hidden = false;

  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email.textContent.trim());
      status.textContent = 'Email address copied.';
    } catch {
      status.textContent = 'Copy unavailable. You can select the address or use the email link.';
    }
  });
}
