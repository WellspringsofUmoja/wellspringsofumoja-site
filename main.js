// Wellsprings of Umoja — main.js
// Small, dependency-free behaviors. Add new features as their own functions below.

/* ---- Shared <head> tags (favicons, etc.) — edit here, applies to every page ---- */
(function addHeadTags() {
  const tags = [
    { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
    { rel: 'icon', href: '/images/favicon.png', type: 'image/png' },
    { rel: 'apple-touch-icon', href: '/images/apple-touch-icon.png' },
  ];
  tags.forEach((attrs) => {
    if (document.head.querySelector(`link[rel="${attrs.rel}"][href="${attrs.href}"]`)) return;
    const link = document.createElement('link');
    Object.entries(attrs).forEach(([k, v]) => link.setAttribute(k, v));
    document.head.appendChild(link);
  });
})();

document.addEventListener('DOMContentLoaded', async () => {
  // 1. Pull in the shared header + footer first...
  await Promise.all([
    loadPartial('#site-header', '/partials/header.html'),
    loadPartial('#site-footer', '/partials/footer.html'),
  ]);

  // 2. ...then wire up everything that lives inside them.
  markCurrentPage();
  initMobileNav();
  initDropdowns();
  initHeaderShadow();
  setFooterYear();
});

/* ---- Shared partials: replaces a placeholder with the file's HTML ---- */
async function loadPartial(selector, url) {
  const slot = document.querySelector(selector);
  if (!slot) return;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(res.status);
    slot.outerHTML = await res.text();
  } catch (err) {
    console.warn(`Couldn't load ${url}:`, err);
  }
}

/* ---- Highlight the menu item for the page you're on ---- */
function markCurrentPage() {
  const here = location.pathname.replace(/index\.html$/, '').replace(/\/$/, '') || '/';
  document.querySelectorAll('.site-nav a').forEach((link) => {
    const path = new URL(link.href).pathname.replace(/\/$/, '') || '/';
    if (path === here && !new URL(link.href).hash) {
      link.setAttribute('aria-current', 'page');
      // Also highlight a parent dropdown button (e.g. About)
      link.closest('.has-dropdown')?.querySelector(':scope > .nav-link')?.setAttribute('aria-current', 'page');
    }
  });
  // About's sub-links all point to about.html#…, so highlight About on that page
  if (here.endsWith('/about.html') || here.endsWith('/about')) {
    document.querySelector('.has-dropdown > .nav-link')?.setAttribute('aria-current', 'page');
  }
}

/* ---- Mobile menu (hamburger) ---- */
function initMobileNav() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    document.body.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  // Close the menu after choosing a link (handy for #anchors on the same page)
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) setOpen(false);
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });

  // Reset when resizing up to desktop
  window.matchMedia('(min-width: 1001px)').addEventListener('change', (mq) => {
    if (mq.matches) setOpen(false);
  });
}

/* ---- Dropdowns (About) — click/tap + keyboard ---- */
function initDropdowns() {
  const items = document.querySelectorAll('.has-dropdown');

  const closeAll = (except) => {
    items.forEach((item) => {
      if (item === except) return;
      item.classList.remove('is-open');
      item.querySelector(':scope > button')?.setAttribute('aria-expanded', 'false');
    });
  };

  items.forEach((item) => {
    const btn = item.querySelector(':scope > button');
    if (!btn) return;

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = !item.classList.contains('is-open');
      closeAll(item);
      item.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    });

    // Close when keyboard focus leaves the dropdown
    item.addEventListener('focusout', (e) => {
      if (!item.contains(e.relatedTarget)) {
        item.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  });

  document.addEventListener('click', () => closeAll());
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });
}

/* ---- Add a soft shadow to the sticky header once the page scrolls ---- */
function initHeaderShadow() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const update = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  update();
  window.addEventListener('scroll', update, { passive: true });
}

/* ---- Keep the footer year current ---- */
function setFooterYear() {
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
}
