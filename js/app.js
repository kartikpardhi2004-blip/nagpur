// Travel.com – Nagpur (JS)
// Search, filter, render cards, booking dialog, reviews with localStorage, theme toggle.

(function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const byId = (id) => document.getElementById(id);

  // Demo data
  const places = [
  { id: 'futala', name: 'Futala Lake', category: 'lake', rating: 4.6, emoji: '🌅', tag: 'Popular', desc: 'Picturesque lake famous for its sunset views and fountains.', img: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/05/0d/9c/46/sunset.jpg?w=1400&h=800&s=1' },
  { id: 'ambazari', name: 'Ambazari Lake & Garden', category: 'park', rating: 4.4, emoji: '🛶', tag: 'Lake', desc: 'Green lakefront with boating and a children’s park.', img: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/09/6c/19/56/img-20151031-170004-hdr.jpg?w=1100&h=-1&s=1' },
  { id: 'deekshabhoomi', name: 'Deekshabhoomi', category: 'temple', rating: 4.7, emoji: '🕍', tag: 'Monument', desc: 'Sacred monument and a major Buddhist pilgrimage site.', img: 'https://nagpurtourism.co.in/images/places-to-visit/header/deeksha-bhoomi-nagpur-tourism-entry-fee-timings-holidays-reviews-header.jpg' },
  { id: 'sitabuldi', name: 'Sitabuldi Fort', category: 'fort', rating: 4.2, emoji: '🏰', tag: 'Heritage', desc: 'Historic hilltop fort offering city views on open days.', img: 'https://nagpurtourism.co.in/images/places-to-visit/header/sitabuldi-fort-nagpur-tourism-entry-fee-timings-holidays-reviews-header.jpg' },
  { id: 'semmozhi', name: 'Krazy Castle Aqua Park', category: 'park', rating: 4.1, emoji: '🎢', tag: 'Family', desc: 'Water rides and fun for families; check schedules.', img: 'https://dabanjansland.wordpress.com/wp-content/uploads/2015/04/krazy-castle-aqua-park-nagpur.jpg' },
  { id: 'narrowgauge', name: 'Narrow Gauge Rail Museum', category: 'museum', rating: 4.5, emoji: '🚂', tag: 'Museum', desc: 'Locomotives, carriages and railway heritage displays.', img: 'https://lh3.googleusercontent.com/gps-cs-s/AG0ilSxeVfjaxarab5HyFNMNTrN3eHNGfecli6Jyl-FpUIfTC4Ois9ehLbHQNeHr2E5yo3iu0Ij4uw2zZaoNjT1OhcAdnnO8ELTWwr3thAEaSTg2VePWOk_WFFdCqki81zAV4joB9TJqB1xeP90V=s1360-w1360-h1020-rw' },
  { id: 'science', name: 'Raman Science Centre', category: 'science', rating: 4.4, emoji: '🔬', tag: 'Science', desc: 'Interactive exhibits, planetarium shows and science demos.', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Raman_Science_Centre_Nagpur.jpg/1200px-Raman_Science_Centre_Nagpur.jpg' },
  { id: 'dragon', name: 'Dragon Palace Temple, Kamptee', category: 'temple', rating: 4.6, emoji: '🐉', tag: 'Temple', desc: 'Peaceful temple complex with striking architecture.', img: 'https://lh3.googleusercontent.com/gps-cs-s/AG0ilSyijSug_O1O54e-UiR_KNKssu9t6LV4yO1YjcNRk-SyI6yYcbF88QD8Ga4KM8NKQnSXR8qb_qzSKzaycpJ_nrxEaJ_qQ3Hesgz316Vu6ebqtMgPxpNs5b7j_7mTphNQonGPmgtO=s1360-w1360-h1020-rw' },
  ];

  const hotels = [
    { id: 'h1', name: 'Radisson Blu Hotel Nagpur', price: 5200, rating: 4.5, location: 'Wardha Rd', amenities: ['Pool', 'Wi‑Fi', 'Gym'], img: 'https://images.unsplash.com/photo-1560448075-bb4caa6cfcf0?q=80&w=1200&auto=format&fit=crop' },
    { id: 'h2', name: 'Le Méridien Nagpur', price: 4800, rating: 4.4, location: 'Wardha Rd', amenities: ['Wi‑Fi', 'Spa', 'Breakfast'], img: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=1200&auto=format&fit=crop' },
    { id: 'h3', name: 'Tuli Imperial', price: 3500, rating: 4.2, location: 'Ramdas Peth', amenities: ['Wi‑Fi', 'Gym'], img: 'https://images.unsplash.com/photo-1551776235-dde6d4829808?q=80&w=1200&auto=format&fit=crop' },
    { id: 'h4', name: 'The Pride Hotel Nagpur', price: 4100, rating: 4.1, location: 'Wardha Rd', amenities: ['Pool', 'Wi‑Fi'], img: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1200&auto=format&fit=crop' },
    { id: 'h5', name: 'Hotel Centre Point', price: 3000, rating: 4.0, location: 'Ramdaspeth', amenities: ['Wi‑Fi', 'Breakfast'], img: 'https://images.unsplash.com/photo-1496412705862-e0088f16f791?q=80&w=1200&auto=format&fit=crop' },
  ];

  // State
  let theme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  document.documentElement.setAttribute('data-theme', theme);

  // Nav toggle
  const navToggle = byId('navToggle');
  const primaryNav = byId('primaryNav');
  navToggle?.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    primaryNav?.classList.toggle('show');
  });

  // Theme toggle
  byId('themeToggle')?.addEventListener('click', () => {
    theme = theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  });

  // Search and chips
  const placesGrid = byId('placesGrid');
  const hotelsGrid = byId('hotelsGrid');

  function placeCard(p) {
    const el = document.createElement('article');
    el.className = 'card';
    el.innerHTML = `
      <div class="thumb">
        <img loading="lazy" decoding="async" referrerpolicy="no-referrer" src="${p.img}" alt="${p.name} in Nagpur" />
        <span class="label">${p.tag}</span>
        <span class="emoji">${p.emoji}</span>
      </div>
      <div class="content">
        <div class="title">${p.name}</div>
        <div class="muted">${p.desc}</div>
        <div class="badge" title="Rating">⭐ ${p.rating.toFixed(1)}</div>
      </div>`;
    el.dataset.category = p.category;
    el.dataset.name = p.name.toLowerCase();
    el.dataset.rating = String(p.rating);
    return el;
  }

  function hotelCard(h) {
    const el = document.createElement('article');
    el.className = 'card';
    el.innerHTML = `
      <div class="thumb">
        <img loading="lazy" decoding="async" referrerpolicy="no-referrer" src="${h.img}" alt="${h.name} hotel" />
        <span class="label">₹${h.price}/night</span>
        <span class="emoji">🏨</span>
      </div>
      <div class="content">
        <div class="title">${h.name}</div>
        <div class="muted">${h.location} · ${h.amenities.join(' · ')}</div>
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
          <span class="badge">⭐ ${h.rating.toFixed(1)}</span>
          <button class="btn" data-book="${h.id}">Book</button>
        </div>
      </div>`;
    el.dataset.name = h.name.toLowerCase();
    el.dataset.rating = String(h.rating);
    el.dataset.price = String(h.price);
    return el;
  }

  function renderPlaces(list) {
    placesGrid.innerHTML = '';
    list.forEach(p => placesGrid.appendChild(placeCard(p)));
  }

  function renderHotels(list) {
    hotelsGrid.innerHTML = '';
    list.forEach(h => hotelsGrid.appendChild(hotelCard(h)));
  }

  // Initial render
  renderPlaces(places.sort((a,b) => b.rating - a.rating));
  renderHotels(hotels.sort((a,b) => b.rating - a.rating));

  // Removed User Reviews feature
  function saveReviews(list) {
    localStorage.setItem('reviews', JSON.stringify(list));
  }
  function initials(name) {
    return name.split(/\s+/).slice(0,2).map(s => s[0]?.toUpperCase() || '').join('');
  }
  function filteredSortedReviews() {
    const q = (reviewSearch?.value || '').toLowerCase().trim();
    const min = Number(reviewRatingFilter?.value || 0);
    const mode = reviewSort?.value || 'most-recent';
    let list = getReviews();
    if (q) list = list.filter(r => r.name.toLowerCase().includes(q) || r.comment.toLowerCase().includes(q));
    list = list.filter(r => r.rating >= min);
    if (filterPhotos?.checked) list = list.filter(r => Array.isArray(r.photos) && r.photos.length > 0);
    if (filterVerified?.checked) list = list.filter(r => !!r.verified);
    if (mode === 'most-recent') list.sort((a,b) => b.ts - a.ts);
    if (mode === 'highest-rated') list.sort((a,b) => b.rating - a.rating || b.ts - a.ts);
    return list;
  }
  function renderReviews() {
    const list = filteredSortedReviews();
    reviewsList.innerHTML = '';
    const all = getReviews();
    const avg = all.length ? (all.reduce((s, r) => s + Number(r.rating), 0) / all.length) : 0;
    avgRatingEl.textContent = '★★★★★'.slice(0, Math.round(avg)).padEnd(5, '☆');
    avgRatingText.textContent = `${avg.toFixed(1)} / 5 (${all.length} review${all.length===1?'':'s'})`;

    list.forEach(r => {
      const article = document.createElement('article');
      article.className = 'card review-card';
      const id = r.id || r.ts; // legacy entries may not have id
      const clamped = (r.comment || '').length > 220;
      const avatar = r.avatarUrl ? `<img class="avatar" src="${escapeAttr(r.avatarUrl)}" alt="${escapeAttr(r.name)}" />` : `<div class="avatar" aria-hidden="true">${initials(escapeHtml(r.name)) || 'U'}</div>`;
      const verified = r.verified ? `<span class="badge-verified" title="Verified traveler">✔ Verified</span>` : '';
      const dest = r.destination ? `<span class="muted">· ${escapeHtml(r.destination)}</span>` : '';
      const carousel = Array.isArray(r.photos) && r.photos.length ? renderCarousel(r.photos, id) : '';
      article.innerHTML = `
        ${avatar}
        <div class="content">
          <div class="review-header">
            <strong>${escapeHtml(r.name)}</strong>
            <span class="stars" aria-label="Rating">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</span>
          </div>
          <div class="review-meta">${new Date(r.ts).toLocaleString()} ${dest} ${verified}</div>
          <div class="comment ${clamped ? 'clamp' : ''}" data-full="${escapeAttr(r.comment)}">${escapeHtml(r.comment)}</div>
          ${carousel}
          <div class="review-actions">
            <button class="btn-ghost" data-helpful="${id}">👍 Helpful <span class="count">${r.helpful || 0}</span></button>
            ${clamped ? '<button class="read-more" data-expand>Read more</button>' : ''}
          </div>
        </div>`;
      reviewsList.appendChild(article);
    });
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"]+/g, (m) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
  }
  function escapeAttr(str) {
    return String(str).replace(/["<>]/g, (m) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m] || m));
  }

  reviewForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(reviewForm);
    if (fd.get('website')) return; // honeypot
  const name = (fd.get('name') || '').toString().trim().slice(0, 50);
  const rating = Number(fd.get('rating'));
  const comment = (fd.get('comment') || '').toString().trim().slice(0, 500);
  const destination = (fd.get('destination') || '').toString().trim().slice(0, 60);
  const photos = (fd.get('photos') || '').toString().split(',').map(s => s.trim()).filter(Boolean).slice(0, 6);
  const avatarUrl = (fd.get('avatarUrl') || '').toString().trim();
  const verified = !!fd.get('verified');
    if (!name || !comment || !(rating >= 1 && rating <= 5)) return;
    const list = getReviews();
  list.unshift({ id: cryptoRandom(), name, rating, comment, destination, photos, avatarUrl, verified, ts: Date.now(), helpful: 0 });
    saveReviews(list);
    reviewForm.reset();
    renderReviews();
  });

  byId('clearReviews')?.addEventListener('click', () => {
    if (confirm('Clear all your saved reviews?')) { localStorage.removeItem('reviews'); renderReviews(); }
  });

  // Interactions: helpful + expand
  document.addEventListener('click', (e) => {
    const helpfulBtn = e.target.closest('[data-helpful]');
    if (helpfulBtn) {
      const id = helpfulBtn.getAttribute('data-helpful');
      const list = getReviews();
      const idx = list.findIndex(r => String(r.id || r.ts) === String(id));
      if (idx > -1) {
        list[idx].helpful = (list[idx].helpful || 0) + 1;
        saveReviews(list);
        helpfulBtn.querySelector('.count').textContent = list[idx].helpful;
      }
    }
    if (e.target.matches('[data-expand]')) {
      const card = e.target.closest('.card');
      const comment = card?.querySelector('.comment');
      if (comment?.classList.contains('clamp')) {
        comment.classList.remove('clamp');
        e.target.remove();
      }
    }
  });

  // Controls
  reviewSearch?.addEventListener('input', renderReviews);
  reviewRatingFilter?.addEventListener('change', renderReviews);
  reviewSort?.addEventListener('change', renderReviews);
  filterPhotos?.addEventListener('change', renderReviews);
  filterVerified?.addEventListener('change', renderReviews);

  function cryptoRandom() {
    try { return crypto.getRandomValues(new Uint32Array(1))[0].toString(16) + Date.now().toString(16); } catch { return String(Date.now()); }
  }

  function renderCarousel(images, id) {
    const safe = images.map(u => `<img loading="lazy" decoding="async" src="${escapeAttr(u)}" alt="Review photo" />`);
    // Simple single-image view with next/prev controls
    return `
      <div class="carousel" data-carousel="${id}">
        <div class="slide">${safe[0] || ''}</div>
        <div class="nav"><button data-prev="${id}">‹</button><button data-next="${id}">›</button></div>
      </div>`;
  }

  // Carousel controls (basic)
  document.addEventListener('click', (e) => {
    const next = e.target.closest('[data-next]');
    const prev = e.target.closest('[data-prev]');
    if (!next && !prev) return;
    const id = (next || prev).getAttribute('data-next') || (next || prev).getAttribute('data-prev');
    const list = filteredSortedReviews();
    const rev = list.find(r => String(r.id || r.ts) === String(id));
    if (!rev || !Array.isArray(rev.photos) || rev.photos.length === 0) return;
    const wrap = document.querySelector(`.carousel[data-carousel="${id}"] .slide`);
    if (!wrap) return;
    rev._idx = rev._idx || 0;
    rev._idx = next ? (rev._idx + 1) % rev.photos.length : (rev._idx - 1 + rev.photos.length) % rev.photos.length;
    wrap.innerHTML = `<img loading="lazy" decoding="async" src="${escapeAttr(rev.photos[rev._idx])}" alt="Review photo" />`;
  });

  renderReviews();

  // Footer year
  byId('year').textContent = new Date().getFullYear();
})();
