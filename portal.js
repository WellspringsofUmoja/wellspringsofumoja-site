// W.i.s.dom Web Portal — map, search, card strip, and accordion list.
// Reads every card from cards.js (window.PORTAL_CARDS). You shouldn't need to edit this file to add cards.
//
// Three ways in, all opening the same accordion:
//   1. click a node on the map
//   2. click a card in the horizontal strip
//   3. scroll the accordion list and open one directly
// Opening a card lights up its connections on the map.

(() => {
  const cards = window.PORTAL_CARDS || [];
  const byId = new Map(cards.map((c) => [c.id, c]));
  const NS = 'http://www.w3.org/2000/svg';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior = reduceMotion ? 'auto' : 'smooth';

  const mapSection = document.getElementById('map');
  const svg = document.getElementById('web-map');
  const viewport = document.getElementById('map-viewport');
  const edgeLayer = document.getElementById('map-edges');
  const nodeLayer = document.getElementById('map-nodes');
  const strip = document.getElementById('card-strip');
  const search = document.getElementById('card-search');
  const status = document.getElementById('search-status');
  const empty = document.getElementById('strip-empty');
  const list = document.getElementById('card-list');
  const listEmpty = document.getElementById('list-empty');
  const baseTitle = document.title;

  // Card types: each gets its own color on the map and a small label.
  // To add another type later, add a line here, e.g.  practice: 'Practice',
  const TYPE_LABELS = {
    alchemy: 'Inner Sense Alchemy',
  };
  /* ---------- Dates ---------- */
  // Cards can have  added: 'YYYY-MM-DD'  and, after an edit,  updated: 'YYYY-MM-DD'
  const parseDate = (str, card) => {
    if (!str) return null;
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str);
    if (!m) { console.warn(`Card "${card.id}" has a date "${str}" — use the form 2026-11-17.`); return null; }
    return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  };
  const longDate = (d) => d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  const shortDate = (d) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  cards.forEach((card) => {
    card._added = parseDate(card.added, card);
    card._updated = parseDate(card.updated, card);
  });

  /* ---------- "What's new" panel at the top of the page ---------- */
  const NEWS_COUNT = 3;   // how many cards to list in each column
  const news = document.getElementById('portal-news');

  // Newest first. Cards with the same date: the one lower in cards.js counts as newer.
  const newestBy = (key) => cards
    .map((card, i) => ({ card, i, date: card[key] }))
    .filter((x) => x.date)
    .sort((a, b) => (b.date - a.date) || (b.i - a.i))
    .slice(0, NEWS_COUNT);

  const fillList = (listId, entries) => {
    const list = document.getElementById(listId);
    list.innerHTML = entries.map(({ card, date }) => `
      <li>
        <a href="#${card.id}">${card.title}</a>
        <span class="news-date">${shortDate(date)}</span>
      </li>`).join('');
    list.closest('.news-col').hidden = entries.length === 0;
  };

  const latestAdded = newestBy('_added');
  const latestUpdated = newestBy('_updated');
  const allDates = cards.flatMap((c) => [c._added, c._updated]).filter(Boolean);

  if (news && allDates.length) {
    // "Last updated" = the newest date on any card
    const newest = new Date(Math.max(...allDates));
    const pageDate = document.getElementById('portal-updated');
    pageDate.textContent = longDate(newest);
    pageDate.setAttribute('datetime',
      `${newest.getFullYear()}-${String(newest.getMonth() + 1).padStart(2, '0')}-${String(newest.getDate()).padStart(2, '0')}`);

    fillList('news-added', latestAdded);
    fillList('news-updated', latestUpdated);
    news.hidden = false;
  }

  const typeClass = (card) => (card.type ? ` type-${card.type}` : '');
  const typeTag = (card) => (TYPE_LABELS[card.type]
    ? `<span class="card-tag">${TYPE_LABELS[card.type]}</span>` : '');

  /* ---------- Links → lines (a link listed on either card draws one line) ---------- */
  const edges = new Map();
  const neighbors = new Map(cards.map((c) => [c.id, new Set()]));
  cards.forEach((card) => {
    (card.links || []).forEach((target) => {
      if (!byId.has(target)) {
        console.warn(`Card "${card.id}" links to "${target}", but no card has that id.`);
        return;
      }
      edges.set([card.id, target].sort().join('|'), [card.id, target]);
      neighbors.get(card.id).add(target);
      neighbors.get(target).add(card.id);
    });
  });

  /* ---------- Draw the map ---------- */
  const edgeEls = [];
  edges.forEach(([a, b]) => {
    const A = byId.get(a), B = byId.get(b);
    const line = document.createElementNS(NS, 'line');
    line.setAttribute('x1', A.x); line.setAttribute('y1', A.y);
    line.setAttribute('x2', B.x); line.setAttribute('y2', B.y);
    line.classList.add('map-edge');
    line.dataset.a = a; line.dataset.b = b;
    edgeLayer.appendChild(line);
    edgeEls.push(line);
  });

  const nodeEls = new Map();
  cards.forEach((card) => {
    const r = card.size || 20;   // every circle is 20 unless the card sets its own size
    const g = document.createElementNS(NS, 'g');
    g.classList.add('map-node');
    if (card.hub) g.classList.add('is-hub');
    if (card.type) g.classList.add(`type-${card.type}`);
    g.setAttribute('transform', `translate(${card.x} ${card.y})`);
    g.setAttribute('tabindex', '0');
    g.setAttribute('role', 'button');
    g.setAttribute('aria-label', `Open ${card.title}`);

    const circle = document.createElementNS(NS, 'circle');
    circle.setAttribute('r', r);
    g.appendChild(circle);

    const text = document.createElementNS(NS, 'text');
    text.setAttribute('y', r + 22);
    text.setAttribute('text-anchor', 'middle');
    wrapWords(card.title, 16).forEach((part, i) => {
      const tspan = document.createElementNS(NS, 'tspan');
      tspan.setAttribute('x', 0);
      tspan.setAttribute('dy', i ? '1.15em' : '0');
      tspan.textContent = part;
      text.appendChild(tspan);
    });
    g.appendChild(text);

    g.addEventListener('click', () => { if (!dragged) goTo(card.id); });
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goTo(card.id); }
    });

    nodeLayer.appendChild(g);
    nodeEls.set(card.id, g);
  });

  function wrapWords(str, max) {
    const lines = [];
    let line = '';
    str.split(' ').forEach((word) => {
      const next = line ? `${line} ${word}` : word;
      if (next.length > max && line) { lines.push(line); line = word; }
      else line = next;
    });
    if (line) lines.push(line);
    return lines;
  }

  /* ---------- Alphabetical order for the strip and the list ---------- */
  // Ignores a leading "The", so "The Great Goddess" sorts under G.
  // (To sort by the full title instead, change sortKey to: (title) => title)
  const sortKey = (title) => title.replace(/^the\s+/i, '');
  const alphabetical = [...cards].sort((a, b) =>
    sortKey(a.title).localeCompare(sortKey(b.title), 'en', { sensitivity: 'base' }));

  /* ---------- Card strip (horizontal) ---------- */
  const stripEls = new Map();
  alphabetical.forEach((card) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'portal-card' + typeClass(card);
    btn.setAttribute('aria-controls', card.id);
    btn.innerHTML = `
      ${typeTag(card)}
      <span class="portal-card-title">${card.title}</span>
      <span class="portal-card-summary">${card.summary}</span>
      ${card._added ? `<span class="portal-card-date">Added ${shortDate(card._added)}</span>` : ''}`;
    btn.addEventListener('click', () => goTo(card.id));
    strip.appendChild(btn);
    stripEls.set(card.id, btn);
  });

  /* ---------- Accordion list (vertical) ---------- */
  // Each card becomes a <details> element whose id is the card's id,
  // so links like portal.html#huestory land right on it.
  const accEls = new Map();
  let active = null;   // the card currently lit on the map

  alphabetical.forEach((card) => {
    const linked = [...neighbors.get(card.id)].map((n) => byId.get(n));
    const acc = document.createElement('details');
    acc.className = 'accordion' + typeClass(card);
    acc.id = card.id;
    acc.innerHTML = `
      <summary>
        <span class="acc-text">
          ${typeTag(card)}
          <span class="acc-title">${card.title}</span>
          <span class="acc-summary">${card.summary}</span>
        </span>
        <span class="acc-icon" aria-hidden="true"></span>
      </summary>
      <div class="acc-body">
        ${card.body || ''}
        ${card._added || card._updated ? `
          <p class="acc-date">${[
            card._added ? `Added ${longDate(card._added)}` : '',
            card._updated ? `Updated ${longDate(card._updated)}` : '',
          ].filter(Boolean).join(' · ')}</p>` : ''}
        ${linked.length ? `
          <nav class="acc-links" aria-label="Cards connected to ${card.title}">
            <h4>Connected</h4>
            <ul>${linked.map((l) => `<li><a href="#${l.id}">${l.title}</a></li>`).join('')}</ul>
          </nav>` : ''}
        <button type="button" class="acc-to-map">↑ See it on the map</button>
      </div>`;

    acc.addEventListener('toggle', () => onToggle(card.id, acc.open));
    acc.querySelector('.acc-to-map').addEventListener('click', () => {
      highlight(card.id);
      active = card.id;
      mapSection.scrollIntoView({ behavior, block: 'start' });
    });

    list.appendChild(acc);
    accEls.set(card.id, acc);
  });

  // Runs whenever an accordion opens or closes, however it was opened
  function onToggle(id, isOpen) {
    stripEls.get(id).classList.toggle('is-open', isOpen);
    stripEls.get(id).setAttribute('aria-expanded', String(isOpen));
    if (isOpen) {
      active = id;
      highlight(id);
      document.title = `${byId.get(id).title} — ${baseTitle}`;
    } else if (active === id) {
      active = null;
      highlight(null);
      document.title = baseTitle;
      if (decodeURIComponent(location.hash.slice(1)) === id) {
        history.replaceState(null, '', location.pathname + location.search);
      }
    }
  }

  /* ---------- Search (filters the map, the strip, and the list) ---------- */
  // Ignores apostrophes and periods, so "huemnity" finds Hue’m’nity and "wisdom" finds W.i.s.dom
  const norm = (s) => s.toLowerCase().replace(/[’‘'.]/g, '');
  const parser = new DOMParser();
  cards.forEach((card) => {
    const bodyText = parser.parseFromString(card.body || '', 'text/html').body.textContent;
    card._search = norm(`${card.title} ${card.summary} ${bodyText}`);
  });

  function runSearch() {
    const q = norm(search.value.trim());
    let count = 0;
    cards.forEach((card) => {
      const match = !q || card._search.includes(q);
      stripEls.get(card.id).hidden = !match;
      accEls.get(card.id).hidden = !match;
      nodeEls.get(card.id).classList.toggle('is-faded', Boolean(q) && !match);
      if (match) count++;
    });
    status.textContent = q ? `${count} card${count === 1 ? '' : 's'} found` : `${cards.length} cards`;
    empty.hidden = count > 0;
    listEmpty.hidden = count > 0;
    strip.scrollLeft = 0;
  }
  search.addEventListener('input', runSearch);
  search.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    const first = alphabetical.find((c) => !accEls.get(c.id).hidden);
    if (first) goTo(first.id);
  });
  runSearch();

  /* ---------- Opening a card ---------- */
  function goTo(id) {
    if (decodeURIComponent(location.hash.slice(1)) !== id) {
      history.pushState(null, '', `#${id}`);   // so the back button and shared links work
    }
    openCard(id);
  }

  function openCard(id, { scroll = behavior } = {}) {
    const acc = accEls.get(id);
    if (!acc) return;
    if (acc.hidden) { search.value = ''; runSearch(); }   // a search was hiding it
    acc.open = true;
    active = id;
    highlight(id);
    acc.scrollIntoView({ behavior: scroll, block: 'start' });
    acc.querySelector('summary').focus({ preventScroll: true });
  }

  // Any link to a card (inside text, or "Connected") opens it in place
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const id = decodeURIComponent(link.getAttribute('href').slice(1));
    if (!byId.has(id)) return;
    e.preventDefault();
    goTo(id);
  });

  // Back/forward buttons, or someone typing #card-id in the address bar
  window.addEventListener('hashchange', () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (byId.has(id)) openCard(id);
  });

  /* ---------- Highlight a card and its connections on the map ---------- */
  function highlight(id) {
    const near = id ? neighbors.get(id) : null;
    nodeEls.forEach((el, nid) => {
      el.classList.toggle('is-active', nid === id);
      el.classList.toggle('is-linked', Boolean(near) && near.has(nid));
      el.classList.toggle('is-dim', Boolean(id) && nid !== id && !near.has(nid));
    });
    edgeEls.forEach((line) => {
      const on = Boolean(id) && (line.dataset.a === id || line.dataset.b === id);
      line.classList.toggle('is-active', on);
      line.classList.toggle('is-dim', Boolean(id) && !on);
    });
  }

  /* ---------- Pan & zoom ---------- */
  const view = { x: 0, y: 0, k: 1 };
  const MIN_ZOOM = 0.5, MAX_ZOOM = 3;
  const pointers = new Map();
  let dragged = false, startX = 0, startY = 0, pinchDist = 0;

  const apply = () => viewport.setAttribute('transform', `translate(${view.x} ${view.y}) scale(${view.k})`);

  function toSvg(clientX, clientY) {
    const p = svg.createSVGPoint();
    p.x = clientX; p.y = clientY;
    return p.matrixTransform(svg.getScreenCTM().inverse());
  }

  function zoomAt(p, factor) {
    const k = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, view.k * factor));
    view.x = p.x - (p.x - view.x) * (k / view.k);
    view.y = p.y - (p.y - view.y) * (k / view.k);
    view.k = k;
    apply();
  }

  function mapCenter() {
    const r = svg.getBoundingClientRect();
    return toSvg(r.left + r.width / 2, r.top + r.height / 2);
  }

  function pinchDistance() {
    const [a, b] = [...pointers.values()];
    return Math.hypot(a.x - b.x, a.y - b.y);
  }

  svg.addEventListener('wheel', (e) => {
    e.preventDefault();
    zoomAt(toSvg(e.clientX, e.clientY), Math.exp(-e.deltaY * 0.0015));
  }, { passive: false });

  svg.addEventListener('pointerdown', (e) => {
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) { dragged = false; startX = e.clientX; startY = e.clientY; }
    if (pointers.size === 2) pinchDist = pinchDistance();
  });

  svg.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    const prev = pointers.get(e.pointerId);
    const cur = { x: e.clientX, y: e.clientY };
    pointers.set(e.pointerId, cur);

    if (pointers.size === 1) {
      if (!dragged && Math.hypot(cur.x - startX, cur.y - startY) < 5) return; // still a tap
      if (!dragged) {
        dragged = true;
        svg.setPointerCapture(e.pointerId);
        svg.classList.add('is-dragging');
      }
      const a = toSvg(prev.x, prev.y), b = toSvg(cur.x, cur.y);
      view.x += b.x - a.x;
      view.y += b.y - a.y;
      apply();
    } else if (pointers.size === 2) {
      dragged = true;
      const d = pinchDistance();
      const [p1, p2] = [...pointers.values()];
      zoomAt(toSvg((p1.x + p2.x) / 2, (p1.y + p2.y) / 2), d / pinchDist);
      pinchDist = d;
    }
  });

  const endPointer = (e) => {
    pointers.delete(e.pointerId);
    if (pointers.size === 0) svg.classList.remove('is-dragging');
  };
  ['pointerup', 'pointercancel', 'pointerleave'].forEach((type) => svg.addEventListener(type, endPointer));

  // Clicking empty map space clears the highlight (open accordions stay open)
  svg.addEventListener('click', (e) => {
    if (!dragged && !e.target.closest('.map-node')) highlight(null);
  });

  document.getElementById('zoom-in').addEventListener('click', () => zoomAt(mapCenter(), 1.3));
  document.getElementById('zoom-out').addEventListener('click', () => zoomAt(mapCenter(), 1 / 1.3));
  document.getElementById('zoom-reset').addEventListener('click', () => {
    Object.assign(view, { x: 0, y: 0, k: 1 });
    apply();
    if (svg.clientWidth < 600) zoomToHub();
  });

  // On phones, start zoomed in on the hub card so labels are readable
  function zoomToHub() {
    const hub = cards.find((c) => c.hub) || cards[0];
    if (hub) zoomAt({ x: hub.x, y: hub.y }, 1.7);
  }
  if (svg.clientWidth < 600) zoomToHub();

  /* ---------- Open a card if the page was loaded with #card-id ---------- */
  const startId = decodeURIComponent(location.hash.slice(1));
  if (byId.has(startId)) openCard(startId, { scroll: 'auto' });
})();
