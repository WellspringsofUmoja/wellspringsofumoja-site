// Support page — Copy buttons.
// Any <button class="copy-btn" data-copy="text to copy"> copies its data-copy text
// and shows "Copied ✓" for two seconds.

document.querySelectorAll('.copy-btn').forEach((btn) => {
  const label = btn.textContent;

  btn.addEventListener('click', async () => {
    const text = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
    } catch (err) {
      // Fallback for older browsers
      const box = document.createElement('textarea');
      box.value = text;
      document.body.appendChild(box);
      box.select();
      document.execCommand('copy');
      box.remove();
    }
    btn.textContent = 'Copied ✓';
    btn.classList.add('is-copied');
    setTimeout(() => {
      btn.textContent = label;
      btn.classList.remove('is-copied');
    }, 2000);
  });
});
