/* =========================================================
   tithe-popup.js — the tithe reminder pop-up (not the tithe page)
   Wellsprings of Umoja

   Shows every 7 days, counted from the last time it was shown.
   The first one comes 7 days after someone's first visit
   (or on their next visit after that).

   Loaded on every page by main.js. Its styles live in tithe-popup.css,
   which this file adds to the page by itself.

   Testing: add ?show-tithe to any page address to see it right away.
   ========================================================= */

(() => {
  const DAYS = 7;                              // days between pop-ups
  const DELAY_SECONDS = 3;                     // wait after the page opens
  const KEY = 'wellu-tithe-clock';             // when the 7-day count last started
  const GIVE_LINK = '/support.html';           // where "Give" goes (your Support page)

  // Bring in this pop-up's own styles
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = '/tithe-popup.css';
  document.head.appendChild(css);

  function initTithePopup() {
    const force = new URLSearchParams(location.search).has('show-tithe');

    let clock;
    try {
      clock = Number(localStorage.getItem(KEY));
      if (!clock) {                            // first visit: start counting
        clock = Date.now();
        localStorage.setItem(KEY, String(clock));
      }
    } catch (err) {
      if (!force) return;                      // browser storage is blocked (e.g. private mode)
    }

    const daysSince = (Date.now() - clock) / 86400000;
    // Never on the Support page itself (its <body> has data-support-page)
    const onSupportPage = document.body.hasAttribute('data-support-page');
    if (!force && (daysSince < DAYS || onSupportPage)) return;

    const popup = document.createElement('dialog');
    popup.className = 'tithe-popup';
    popup.setAttribute('aria-labelledby', 'tithe-popup-title');
    popup.innerHTML = `
      <button type="button" class="tithe-popup-close" aria-label="Close">×</button>
      <span class="eyebrow">A gentle reminder</span>
      <h2 id="tithe-popup-title">This work lives through your support</h2>
      <p>Tithes and offerings are what keep faith-based work alive. Giving is always voluntary, and it’s highly requested, so that we can keep being supported to grow this work.</p>
      <div class="btn-row">
        <a class="btn btn--primary" href="${GIVE_LINK}">Give a tithe or offering</a>
        <button type="button" class="btn btn--ghost tithe-popup-later">Maybe later</button>
      </div>`;
    document.body.appendChild(popup);

    const close = () => popup.close();
    popup.querySelector('.tithe-popup-close').addEventListener('click', close);
    popup.querySelector('.tithe-popup-later').addEventListener('click', close);
    popup.addEventListener('click', (e) => { if (e.target === popup) close(); });   // click outside

    setTimeout(() => {
      popup.showModal();
      // Restart the 7-day count from right now
      try { localStorage.setItem(KEY, String(Date.now())); } catch (err) { /* ignore */ }
    }, DELAY_SECONDS * 1000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTithePopup);
  } else {
    initTithePopup();
  }
})();
