/**
 * MLV Agency — Application (interface)
 * Dépend de : catalog.js, utils.js, store.js, i18n.js, scenes.js
 */
(function () {
  'use strict';

  const { catalog, utils, store, i18n, scenes } = window.MLV;
  const { esc, eur, $, $$, toast, localDate, addDays, frDate, isEmail } = utils;
  const S = () => store.state; // état courant (même après réinitialisation)

  /* ---- Traduction ---- */
  const CONTENT = window.MLV.content;
  const L = () => i18n.current;
  const T = (k, ...args) => i18n.t(k, ...args);
  // Texte du catalogue traduit (le français reste la référence dans catalog.js)
  const tx = (kind, obj, field) => (L() === 'fr' || !obj) ? (obj ? obj[field] : '') : CONTENT.get(L(), kind, obj.id, field, obj[field]);
  const place = s => (L() === 'fr' ? s : CONTENT.place(L(), s));
  const ERRORS = {
    en: [[/^Nombre de voyageurs invalide/, 'Invalid number of travellers (1 to 25).'], [/^Dates invalides/, 'Invalid dates: departure must be after arrival.'],
      [/^Séjour limité/, 'Online stays are limited to 60 nights. Contact us on WhatsApp.'], [/^La date d’arrivée/, 'The arrival date has already passed.'],
      [/^Conflit calendrier/, 'Calendar conflict: this property is already booked on some of these dates.'], [/^Capacité dépassée : (.*) accueille (\d+)/, 'Too many guests: $1 sleeps $2 maximum.']],
    es: [[/^Nombre de voyageurs invalide/, 'Número de viajeros inválido (1 a 25).'], [/^Dates invalides/, 'Fechas inválidas: la salida debe ser posterior a la llegada.'],
      [/^Séjour limité/, 'Estadías en línea limitadas a 60 noches. Contáctenos por WhatsApp.'], [/^La date d’arrivée/, 'La fecha de llegada ya pasó.'],
      [/^Conflit calendrier/, 'Conflicto de calendario: este alojamiento ya está reservado en parte de esas fechas.'], [/^Capacité dépassée : (.*) accueille (\d+)/, 'Capacidad superada: $1 recibe $2 viajeros como máximo.']]
  };
  const trErr = msg => {
    const list = ERRORS[L()];
    if (!list) return msg;
    const hit = list.find(([re]) => re.test(msg));
    return hit ? msg.replace(new RegExp(hit[0].source + '[\\s\\S]*$'), hit[1]) : msg;
  };

  const ui = {
    selectedActIds: [],
    activePromo: null,
    currentCat: 'ALL',
    showAllActs: false,
    lightbox: { id: null, index: 0 },
    cal: { id: null, y: 0, m: 0 }
  };

  const CAT_COLORS = {
    'Carthagène': '#c2410c',
    'Moto Adventures': '#b45309',
    'Santa Marta': '#047857',
    'Medellín & Guatapé': '#4338ca'
  };

  const ICONS = {
    chat: '<path d="M4 5h11a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3H9l-4 3v-3a3 3 0 0 1-1-2V8a3 3 0 0 1 3-3z"/><path d="M20 9a2 2 0 0 1 1 2v4a2 2 0 0 1-2 2v2l-3-2"/>',
    car: '<path d="M5 16V11l2-5h10l2 5v5"/><path d="M3 16h18v2H3z"/><circle cx="7.5" cy="13" r="1.2"/><circle cx="16.5" cy="13" r="1.2"/>',
    plane: '<path d="M2 13l8-1 5-7h2l-2 7 5 1v2l-5-1-3 6h-2l1-6-8-1z"/>',
    home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    scissors: '<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M8 15L18 4M16 15L6 4"/>',
    pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>'
  };
  const isPack = a => a.cat === catalog.PACK_CATEGORY;
  const catalogActs = () => S().activities.filter(a => !isPack(a));
  const unitLabel = a => { const k = a.unit || (a.perGroup ? 'groupe' : 'pers'); return '/ ' + (T('units')[k] || k); };
  const priceTxt = a => (a.from ? T('from') : '') + eur(a.price);
  const icon = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k] || ICONS.chat}</svg>`;

  // Espaces désactivés tant qu'il n'y a pas de base de données : passer à true pour les réactiver
  const SPACES_ON = false;
  const ROUTES = SPACES_ON ? { 'espace-client': 'client', 'proprietaires': 'partner', 'admin': 'admin' } : {};

  const today = () => localDate();
  const findLodging = id => S().lodgings.find(l => l.id === id) || null;
  const findActivity = id => S().activities.find(a => a.id === id) || null;
  const destScene = dest => (catalog.DEST_INFO[dest] && catalog.DEST_INFO[dest].scene) || 'colonial';

  function avgRating(l) {
    if (!l.reviews.length) return null;
    return (l.reviews.reduce((s, r) => s + r.stars, 0) / l.reviews.length).toFixed(1).replace('.', ',');
  }

  function waUrl(text) {
    return `https://wa.me/${catalog.WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  }

  const FALLBACK = { 'https://images.unsplash.com/photo-1580670418997-46950c4877df?auto=format&fit=crop&w=1200&q=80': 'images/svc-excursions.jpg' };
  [...catalog.ACTIVITIES, ...catalog.LODGINGS, ...catalog.SERVICES, ...catalog.DEST_CARDS].forEach(x => { if (x.photo && x.photoFb) FALLBACK[x.photo] = x.photoFb; });
  document.addEventListener('error', e => {
    const img = e.target;
    if (!img || img.tagName !== 'IMG') return;
    const fb = FALLBACK[img.getAttribute('src')];
    if (fb) img.src = fb;
  }, true);

  /* Diaporama animé de l'accueil */
  const HERO_FB = ['images/lieu-colonial.jpg', 'images/act-6.jpg', 'images/lieu-guatape.jpg', 'images/act-17.jpg', 'images/lieu-medellin.jpg'];
  function renderHeroSlides() {
    const box = document.getElementById('hero-slides');
    if (!box || !catalog.HERO_SLIDES) return;
    box.innerHTML = catalog.HERO_SLIDES.map((u, i) => `<div class="hero-slide" style="background-image:url('${esc(u)}'),url('${HERO_FB[i % HERO_FB.length]}');animation-delay:${i * 6}s,${i * 6}s"></div>`).join('');
  }
  renderHeroSlides();

  function lodgingVisual(l) {
    if (l.photo) return `<img src="${esc(l.photo)}" alt="${esc(l.title)}" loading="lazy" /><span class="photo-note">${T('photoNote')}</span>`;
    return scenes.scene(l.scene || destScene(l.dest), esc(l.title));
  }

  /* ================== NAVIGATION ================== */
  function closeMenus() {
    $('#menu').classList.remove('open');
    $('#menu-toggle').setAttribute('aria-expanded', 'false');
    $('.menu-drop').classList.remove('open');
    $('.drop-toggle').setAttribute('aria-expanded', 'false');
  }

  function route() {
    const hash = decodeURIComponent(location.hash.slice(1));
    const view = ROUTES[hash] || 'catalog';
    $$('.view').forEach(el => el.classList.toggle('active', el.id === 'view-' + view));
    $('#accueil').hidden = view !== 'catalog';

    $$('.menu-link[href]').forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + hash && !!ROUTES[hash]));
    $('.drop-toggle').classList.toggle('is-active', !!ROUTES[hash]);

    if (view !== 'catalog' || !hash || hash === 'accueil') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      const target = document.getElementById(hash);
      if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: 'smooth' }));
    }
  }

  function go(hash) {
    closeMenus();
    if (location.hash === '#' + hash) route();
    else location.hash = hash;
  }

  // Surligne la section visible dans le menu (page d'accueil)
  function setupScrollSpy() {
    if (!('IntersectionObserver' in window)) return;
    const ids = ['destinations', 'experiences', 'packs', 'prestations', 'hebergements', 'devis', 'apropos', 'faq', 'contact'];
    const spy = new IntersectionObserver(entries => {
      if (!$('#view-catalog').classList.contains('active')) return;
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        $$('.menu > .menu-link').forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ids.forEach(id => { const el = document.getElementById(id); if (el) spy.observe(el); });

    // Masque le bouton WhatsApp flottant sur le devis (qui a déjà son bouton WhatsApp)
    const devis = document.getElementById('devis');
    const waSpy = new IntersectionObserver(([e]) => {
      $('.wa-float').classList.toggle('is-hidden', e.isIntersecting && $('#view-catalog').classList.contains('active'));
    }, { threshold: 0.05 });
    if (devis) waSpy.observe(devis);
  }

  function openModal(id) {
    document.getElementById(id).classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal(id) {
    document.getElementById(id).classList.remove('open');
    if (!$('.modal.open')) document.body.style.overflow = '';
  }

  /* ================== SÉLECTEURS ================== */
  function fillStaticSelects() {
    const destOpts = catalog.DESTINATIONS.map(d => `<option value="${esc(d)}">${esc(place(d))}</option>`).join('');
    const sd = $('#s-dest'), prevDest = sd.value || 'ALL';
    sd.innerHTML = `<option value="ALL">${esc(T('all'))}</option>` + destOpts;
    sd.value = prevDest;
    $('#p-dest').innerHTML = destOpts;
    $('#adm-act-cat').innerHTML = Object.keys(catalog.CATEGORIES).map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
    const checked = $$('.vip-cb:checked').map(cb => cb.value);
    $('#vip-grid').innerHTML = catalog.SERVICES.map(v => `
      <label class="vip-item"><input type="checkbox" class="vip-cb" value="${esc(v.id)}" ${checked.includes(v.id) ? 'checked' : ''} /><span>${esc(tx('svcs', v, 'label'))}</span><span class="vip-price">${typeof v.price === 'number' ? '+' + eur(v.price) : T('svcOnQuote')}</span></label>
    `).join('');
  }

  function refreshSelects() {
    const opt = l => `<option value="${esc(l.id)}">${esc(tx('lods', l, 'title'))} · ${esc(place(l.dest))} · ${l.price} ${T('perNight')}</option>`;
    const opts = S().lodgings.map(opt).join('');

    const sel = $('#c-lodging');
    const prev = sel.value;
    sel.innerHTML = `<option value="">${esc(T('noLodging'))}</option>` + opts;
    sel.value = findLodging(prev) ? prev : ''; // par défaut : activités seules

    const booked = new Set(S().bookings.map(b => b.lodgingId).filter(Boolean));
    const reviewable = S().lodgings.filter(l => booked.has(l.id));
    $('#rev-lodging').innerHTML = reviewable.length ? reviewable.map(opt).join('') : '<option value="">Aucune réservation à noter</option>';
    $('#rev-submit').disabled = !reviewable.length;

    const blk = $('#adm-block-lodg');
    const prevBlk = blk.value;
    blk.innerHTML = opts;
    if (findLodging(prevBlk)) blk.value = prevBlk;
  }

  /* ================== DESTINATIONS ================== */
  function renderDestinations() {
    $('#dest-grid').innerHTML = catalog.DEST_CARDS.map((d, di) => {
      const dName = L() === 'fr' ? d.name : CONTENT.dest(L(), di, 'name', d.name);
      const dLine = L() === 'fr' ? d.line : CONTENT.dest(L(), di, 'line', d.line);
      const n = d.cat ? catalogActs().filter(a => a.cat === d.cat || (d.cat === 'Carthagène' && a.cat === 'Moto Adventures')).length : 0;
      return `
        <button class="dest-card" data-action="dest" data-cat="${esc(d.cat || '')}">
          <div class="media">${d.photo ? `<img src="${esc(d.photo)}" alt="${esc(dName)}" loading="lazy" />` : scenes.scene(d.scene, esc(dName))}</div>
          <div class="dest-body">
            <h3>${esc(dName)}</h3>
            <p>${esc(dLine)}</p>
            <span class="dest-meta">${n ? T('nActs', n) : T('onRequest')}</span>
          </div>
        </button>`;
    }).join('');
  }

  /* ================== PACKS SÉJOUR ================== */
  function renderPacks() {
    const packs = S().activities.filter(isPack);
    $('#packs-season').textContent = place(catalog.PACK_SEASON);
    $('#packs-grid').innerHTML = packs.map(a => {
      const sel = ui.selectedActIds.includes(a.id);
      return `
        <article class="pack pack-${esc(a.pack || 'teal')} ${sel ? 'selected' : ''}">
          <div class="pack-media">${a.photo ? `<img src="${esc(a.photo)}" alt="${esc(tx('acts', a, 'title'))}" loading="lazy" />` : scenes.scene(a.scene || 'colonial', esc(tx('acts', a, 'title')))}</div>
          <div class="pack-body">
            <h3>${esc(tx('acts', a, 'title'))}</h3>
            <p class="pack-tag">${esc(tx('acts', a, 'tagline') || '')}</p>
            <p class="pack-price"><strong>${eur(a.price)}</strong> ${T('perPerson')}</p>
            <ul>${(tx('acts', a, 'includes') || []).map(i => `<li>${esc(i)}</li>`).join('')}</ul>
            <p class="pack-note">${esc(tx('acts', a, 'note') || '')}</p>
            <button class="btn ${sel ? 'btn-light' : 'btn-primary'} full-w" data-action="toggle-act" data-id="${a.id}" aria-pressed="${sel}">${sel ? T('inQuote') : T('choosePack')}</button>
          </div>
        </article>`;
    }).join('');
  }

  /* ================== PRESTATIONS ================== */
  function renderServices() {
    const chosen = $$('.vip-cb:checked').map(cb => cb.value);
    const cards = catalog.SERVICES.map(v => {
      const on = chosen.includes(v.id);
      return `
        <article class="svc ${on ? 'on' : ''}">
          ${v.photo ? `<img class="svc-photo" src="${esc(v.photo)}" alt="${esc(tx('svcs', v, 'label'))}" loading="lazy" />` : ''}
          <span class="svc-ico">${icon(v.icon)}</span>
          <h3>${esc(tx('svcs', v, 'label'))}</h3>
          <p>${esc(tx('svcs', v, 'desc'))}</p>
          <button class="chip-btn ${on ? 'on' : ''}" data-action="toggle-svc" data-id="${esc(v.id)}" aria-pressed="${on}">${on ? T('inRequest') : T('addRequest')}</button>
        </article>`;
    }).join('');
    const excursions = `
      <article class="svc">
        <img class="svc-photo" src="https://images.unsplash.com/photo-1580670418997-46950c4877df?auto=format&fit=crop&w=1200&q=80" alt="${esc(T('excTitle'))}" loading="lazy" />
        <span class="svc-ico">${icon('camera')}</span>
        <h3>${esc(T('excTitle'))}</h3>
        <p>${esc(T('excText', catalogActs().length))}</p>
        <a class="chip-btn" href="#experiences">${esc(T('excLink'))}</a>
      </article>`;
    $('#services-grid').innerHTML = cards + excursions;
  }

  function toggleService(id) {
    const cb = $$('.vip-cb').find(x => x.value === id);
    if (!cb) return;
    cb.checked = !cb.checked;
    renderServices();
    recalc();
    if (cb.checked) toast(T('svcAdded'));
  }

  function renderContacts() {
    const c = catalog.CONTACT;
    const ig = h => `https://www.instagram.com/${encodeURIComponent(h)}/`;
    $('#contact-list').innerHTML = c.instagram.map(i => `
      <li><span>Instagram ${esc(place(i.label))}</span><a href="${ig(i.handle)}" target="_blank" rel="noopener">@${esc(i.handle)}</a></li>`).join('') +
      (c.tiktok ? `<li><span>TikTok</span><a href="https://www.tiktok.com/@${encodeURIComponent(c.tiktok)}" target="_blank" rel="noopener">@${esc(c.tiktok)}</a></li>` : '') +
      `<li><span>E-mail</span><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></li>`;
    $('#footer-social').innerHTML = c.instagram.map(i => `<a href="${ig(i.handle)}" target="_blank" rel="noopener">@${esc(i.handle)}</a>`).join('') +
      (c.tiktok ? `<a href="https://www.tiktok.com/@${encodeURIComponent(c.tiktok)}" target="_blank" rel="noopener">TikTok @${esc(c.tiktok)}</a>` : '') +
      `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>`;
  }

  /* ================== COUP DE CŒUR (accueil) ================== */
  function renderFeature() {
    const a = findActivity(5) || S().activities[0];
    const box = $('#hero-feature');
    if (!a) { box.hidden = true; return; }
    const sel = ui.selectedActIds.includes(a.id);
    box.innerHTML = `
      <div class="media">${a.photo ? `<img src="${esc(a.photo)}" alt="${esc(tx('acts', a, 'title'))}" />` : scenes.scene(a.scene || 'island', esc(tx('acts', a, 'title')))}<span class="tag">${T('favorite')}</span></div>
      <div class="body">
        <h2>${esc(tx('acts', a, 'title'))}</h2>
        <p>${esc(tx('acts', a, 'desc'))}</p>
        <div class="row">
          <span class="price-badge">${priceTxt(a)}<small> ${unitLabel(a)}</small></span>
          <button class="btn btn-primary" data-action="toggle-act" data-id="${a.id}">${sel ? T('added') : T('add')}</button>
        </div>
      </div>`;
  }

  /* ================== HÉBERGEMENTS ================== */
  function renderLodgings() {
    const dest = $('#s-dest').value;
    const sIn = $('#s-in').value, sOut = $('#s-out').value;
    const minG = parseInt($('#s-guests').value || '1', 10);
    const maxP = parseInt($('#s-budget').value || '99999', 10);
    const onlyFree = $('#s-only-free').checked;
    const nights = catalog.nightsList(sIn, sOut).length;

    const list = S().lodgings
      .map(l => ({ l, avail: !nights || catalog.isRangeAvailable(l.bookedRanges, sIn, sOut) }))
      .filter(({ l, avail }) => (dest === 'ALL' || l.dest === dest) && l.capacity >= minG && l.price <= maxP && (!onlyFree || avail));

    $('#search-result-count').textContent = T('lodgCount', list.length, dest !== 'ALL' ? place(dest) : '', nights ? frDate(sIn) : '', frDate(sOut));

    const grid = $('#lodgings-grid');
    if (!list.length) {
      grid.innerHTML = `<p class="empty">${esc(T('noLodgingMatch'))}</p>`;
      return;
    }

    grid.innerHTML = list.map(({ l, avail }) => {
      const avg = avgRating(l);
      return `
        <article class="l-card">
          <div class="l-media">
            ${lodgingVisual(l)}
            <div class="l-tags">
              <span class="tag">${esc(place(l.dest))}</span>
              ${nights ? `<span class="tag ${avail ? 'ok' : 'busy'}">${avail ? T('available') : T('fullOnDates')}</span>` : ''}
            </div>
          </div>
          <div class="l-body">
            <div class="l-head">
              <h3>${esc(tx('lods', l, 'title'))}</h3>
              <span class="rating">${avg ? `★ ${avg}` : T('isNew')}</span>
            </div>
            <div class="l-specs">${l.capacity} ${T('travellers')} · ${esc(tx('lods', l, 'specs'))}${l.rnt ? ` · RNT ${esc(l.rnt)}` : ''}</div>
            <p class="l-desc">${esc(tx('lods', l, 'desc'))}</p>
            <div class="l-actions">
              <button class="chip-btn" data-action="gallery" data-id="${esc(l.id)}">${T('photos')} (${l.photos.length})</button>
              <button class="chip-btn" data-action="video" data-id="${esc(l.id)}">${T('video')}</button>
              <button class="chip-btn" data-action="calendar" data-id="${esc(l.id)}">${T('availability')}</button>
              ${l.reviews.length ? `<button class="chip-btn" data-action="reviews" data-id="${esc(l.id)}">${T('reviews')} (${l.reviews.length})</button>` : ''}
            </div>
            <div class="l-foot">
              <div class="price"><strong>${eur(l.price)}</strong> <span>${T('perNightShort')}</span></div>
              <button class="btn btn-primary" data-action="choose" data-id="${esc(l.id)}">${T('choose')}</button>
            </div>
          </div>
        </article>`;
    }).join('');
  }

  /* ================== MODALES ================== */
  function openGallery(id) {
    if (!findLodging(id)) return;
    ui.lightbox = { id, index: 0 };
    renderLightbox();
    openModal('media-modal');
  }

  function renderLightbox() {
    const l = findLodging(ui.lightbox.id);
    const photos = l.photos;
    const i = ui.lightbox.index;
    const p = photos[i];
    const src = p.src || (i === 0 ? l.photo : '');
    const cap = (tx('lods', l, 'photos') || [])[i];
    const pTitle = typeof cap === 'string' ? cap : p.title;
    const visual = src ? `<img src="${esc(src)}" alt="${esc(pTitle)}" />` : scenes.scene(l.scene || destScene(l.dest), esc(pTitle));
    $('#media-modal-content').innerHTML = `
      <h3 class="modal-title">${esc(tx('lods', l, 'title'))}</h3>
      <figure class="stage">${visual}<figcaption>${esc(pTitle)}</figcaption></figure>
      <div class="stage-nav">
        <button class="btn btn-light" data-action="lb-step" data-dir="-1" aria-label="${esc(T('prevPhoto'))}">←</button>
        <div class="stage-dots">${photos.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div>
        <button class="btn btn-light" data-action="lb-step" data-dir="1" aria-label="${esc(T('nextPhoto'))}">→</button>
      </div>
      <p class="hint" style="text-align:center;margin-top:.8rem;">${esc(T('galleryNote'))}</p>`;
  }

  function stepLightbox(dir) {
    const l = findLodging(ui.lightbox.id);
    if (!l) return;
    const len = l.photos.length;
    ui.lightbox.index = (ui.lightbox.index + dir + len) % len;
    renderLightbox();
  }

  function openVideo(id) {
    const l = findLodging(id);
    if (!l) return;
    $('#media-modal-content').innerHTML = `
      <h3 class="modal-title">${esc(T('videoTitle'))} · ${esc(tx('lods', l, 'title'))}</h3>
      <div class="video-box">
        <div class="play" aria-hidden="true">▶</div>
        <strong>${esc(T('videoSoon'))}</strong>
        <p class="hint" style="max-width:420px;">${esc(T('videoHint'))}</p>
        <a class="btn btn-wa" href="${waUrl(T('videoMsg', tx('lods', l, 'title')))}" target="_blank" rel="noopener">${esc(T('videoAsk'))}</a>
      </div>`;
    openModal('media-modal');
  }

  function openCalendar(id) {
    if (!findLodging(id)) return;
    const ref = new Date(($('#c-in').value || today()) + 'T00:00:00');
    ui.cal = { id, y: ref.getFullYear(), m: ref.getMonth() };
    renderCalendar();
    openModal('media-modal');
  }

  function stepCalendar(dir) {
    ui.cal.m += dir;
    if (ui.cal.m < 0) { ui.cal.m = 11; ui.cal.y--; }
    if (ui.cal.m > 11) { ui.cal.m = 0; ui.cal.y++; }
    renderCalendar();
  }

  function renderCalendar() {
    const l = findLodging(ui.cal.id);
    if (!l) return;
    const { y, m } = ui.cal;
    const pad = utils.pad;
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const offset = (new Date(y, m, 1).getDay() + 6) % 7;
    const t = today();
    const label = new Date(y, m, 1).toLocaleDateString(T('locale'), { month: 'long', year: 'numeric' });

    let days = '<div class="cal-day empty"></div>'.repeat(offset);
    for (let d = 1; d <= daysInMonth; d++) {
      const ds = `${y}-${pad(m + 1)}-${pad(d)}`;
      const busy = l.bookedRanges.some(r => ds >= r.start && ds < r.end);
      days += `<div class="cal-day ${busy ? 'booked' : ''} ${ds < t ? 'past' : ''}">${d}</div>`;
    }

    $('#media-modal-content').innerHTML = `
      <h3 class="modal-title">${esc(T('availability'))} · ${esc(tx('lods', l, 'title'))}</h3>
      <div class="cal-nav">
        <button class="btn btn-light" data-action="cal-step" data-dir="-1" aria-label="${esc(T('prevMonth'))}">←</button>
        <strong>${label}</strong>
        <button class="btn btn-light" data-action="cal-step" data-dir="1" aria-label="${esc(T('nextMonth'))}">→</button>
      </div>
      <div class="cal-grid">${T('days').map(d => `<div class="cal-head">${d}</div>`).join('')}${days}</div>
      <div class="legend"><span><i style="background:var(--green-soft)"></i>${esc(T('free'))}</span><span><i style="background:var(--red-soft)"></i>${esc(T('booked'))}</span></div>`;
  }

  function openReviews(id) {
    const l = findLodging(id);
    if (!l) return;
    const avg = avgRating(l);
    $('#media-modal-content').innerHTML = `
      <h3 class="modal-title">${esc(T('reviews'))} · ${esc(tx('lods', l, 'title'))}${avg ? ` <span class="stars">★ ${avg}</span>` : ''}</h3>
      ${l.reviews.length ? l.reviews.map(r => `
        <div class="review">
          <div class="review-head">
            <span><strong>${esc(r.author)}</strong>${r.verified ? `<span class="badge">${esc(T('verified'))}</span>` : r.sample ? '<span class="badge sample">Exemple</span>' : ''}</span>
            <span class="stars">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</span>
          </div>
          <p class="hint" style="margin:0;">${esc(r.text)}</p>
        </div>`).join('') : `<p class="empty">${esc(T('noReviews'))}</p>`}`;
    openModal('media-modal');
  }

  /* ================== EXPÉRIENCES ================== */
  function renderChips() {
    const acts = catalogActs();
    const chip = (val, label, n) =>
      `<button class="chip ${ui.currentCat === val ? 'active' : ''}" role="tab" aria-selected="${ui.currentCat === val}" data-action="filter-cat" data-cat="${esc(val)}">${esc(label)} · ${n}</button>`;
    $('#act-chips').innerHTML = chip('ALL', T('all'), acts.length) +
      Object.entries(catalog.CATEGORIES).map(([c, label]) => chip(c, place(label), acts.filter(a => a.cat === c).length)).join('');
  }

  function renderActivities() {
    renderChips();
    const full = ui.currentCat === 'ALL' ? catalogActs() : catalogActs().filter(a => a.cat === ui.currentCat);
    const LIMIT = 6;
    const list = ui.showAllActs || full.length <= LIMIT + 2 ? full : full.slice(0, LIMIT);
    const more = full.length - list.length;
    $('#acts-more').innerHTML = more > 0
      ? `<button class="btn btn-light btn-lg" data-action="more-acts">${esc(T('moreActs', more))}</button>` : '';
    $('#activities-grid').innerHTML = list.map(a => {
      const sel = ui.selectedActIds.includes(a.id);
      return `
        <article class="a-card ${sel ? 'selected' : ''}" style="--c:${CAT_COLORS[a.cat] || '#0284c7'}">
          <div class="a-media">
            ${a.photo ? `<img src="${esc(a.photo)}" alt="${esc(tx('acts', a, 'title'))}" loading="lazy" />` : scenes.scene(a.scene || 'island', esc(tx('acts', a, 'title')))}
            <span class="price-badge">${priceTxt(a)}<small> ${unitLabel(a)}</small></span>
          </div>
          <div class="a-body">
            <div class="a-top">
              <span class="a-cat">${esc(place(catalog.CATEGORIES[a.cat] || a.cat))}</span>
              <span class="a-dest">${esc(place(a.dest))}</span>
            </div>
            <h3>${esc(tx('acts', a, 'title'))}</h3>
            <p>${esc(tx('acts', a, 'desc'))}</p>
            ${a.cop ? `<p class="a-cop">${esc(a.cop)}${a.unit === 'moto' ? esc(T('motoIncl')) : ''}</p>` : ''}
            <div class="a-foot">
              <button class="btn ${sel ? 'btn-light' : 'btn-primary'} full-w" data-action="toggle-act" data-id="${a.id}" aria-pressed="${sel}">${sel ? T('inQuote') : T('addQuote')}</button>
            </div>
          </div>
        </article>`;
    }).join('');
  }

  function toggleAct(id) {
    const i = ui.selectedActIds.indexOf(id);
    if (i === -1) {
      ui.selectedActIds.push(id);
      const a = findActivity(id);
      toast(T('actAdded', a ? tx('acts', a, 'title') : ''));
    } else {
      ui.selectedActIds.splice(i, 1);
    }
    renderActivities();
    renderPacks();
    renderFeature();
    recalc();
  }

  /* ================== DEVIS ================== */
  function quoteInput() {
    const promoPct = ui.activePromo && S().promos[ui.activePromo] ? S().promos[ui.activePromo] : 0;
    return {
      lodging: findLodging($('#c-lodging').value),
      checkIn: $('#c-in').value,
      checkOut: $('#c-out').value,
      guests: $('#c-guests').value,
      activities: ui.selectedActIds.map(findActivity).filter(Boolean),
      vipIds: $$('.vip-cb:checked').map(cb => cb.value),
      promoPct,
      today: today()
    };
  }

  function recalc() {
    const input = quoteInput();
    const q = catalog.computeQuote(input);

    $('#s-nights').textContent = q.nights ? T('nights', q.nights) : '—';
    $('#s-lodg-price').textContent = eur(q.lodgingTotal);
    $('#r-season').hidden = !(q.seasonExtra > 0);
    $('#s-season').textContent = '+' + eur(q.seasonExtra);

    const sb = q.seasonBreakdown;
    const names = T('seasonNames');
    const parts = ['high', 'mid', 'low'].filter(k => sb[k]).map(k => `${T('nights', sb[k])} ${names[k]}`);
    $('#c-season-info').textContent = parts.length ? parts.join(' · ') : T('seasonAuto');

    $('#s-act-count').textContent = input.activities.length;
    $('#s-act-list').innerHTML = input.activities.length
      ? input.activities.map(a => `
          <div class="sel-pill"><span title="${esc(tx('acts', a, 'title'))}">${esc(tx('acts', a, 'title'))}${a.perGroup ? ` (1 ${esc(T('units')[a.unit || 'groupe'] || a.unit)})` : ` ×${q.guests}`}</span>
          <span>${eur(a.perGroup ? a.price : a.price * q.guests)}<button class="sel-remove" data-action="toggle-act" data-id="${a.id}" aria-label="${esc(T('remove'))}">×</button></span></div>`).join('')
      : `<p class="empty">${T('noActs')}</p>`;

    $('#s-acts-price').textContent = eur(q.actsTotal);
    $('#r-services').hidden = !q.servicesOnQuote;
    $('#s-services').textContent = q.servicesOnQuote ? T('onQuoteN', q.servicesOnQuote) : '0';
    $('#r-longstay').hidden = !(q.longStay > 0);
    $('#s-longstay-pct').textContent = `(−${q.longStayPct} %)`;
    $('#s-longstay').textContent = '−' + eur(q.longStay);
    $('#r-promo').hidden = !(q.promoDisc > 0);
    $('#s-promo-code').textContent = `${ui.activePromo || ''} (−${q.promoPct} %)`;
    $('#s-promo-val').textContent = '−' + eur(q.promoDisc);
    $('#s-total').textContent = eur(q.total);

    const shown = input.lodging || input.activities.length ? q.errors : [];
    const alertEl = $('#conflict-alert');
    alertEl.hidden = !shown.length;
    alertEl.innerHTML = shown.map(m => esc(trErr(m))).join('<br />');
    $('#btn-pay').disabled = q.errors.length > 0;

    return { q, input };
  }

  function applyPromo() {
    const code = $('#c-promo').value.trim().toUpperCase();
    if (!code) { ui.activePromo = null; recalc(); return; }
    if (S().promos[code]) {
      ui.activePromo = code;
      toast(T('promoOk', code, S().promos[code]));
    } else {
      ui.activePromo = null;
      toast(T('promoBad'));
    }
    recalc();
  }

  function chooseLodging(id) {
    const sel = $('#c-lodging');
    sel.value = id;
    sel.dataset.touched = '1';
    recalc();
    go('devis');
    toast(T('lodgAdded'));
  }

  function syncDates(from) {
    [['s-in', 'c-in'], ['s-out', 'c-out'], ['s-guests', 'c-guests']].forEach(([s, c]) => {
      if (from === 'search') $('#' + c).value = $('#' + s).value;
      else $('#' + s).value = $('#' + c).value;
    });
    renderLodgings();
    recalc();
  }

  /* ================== PAIEMENT ================== */
  function onlinePayable(input) {
    const lodgOk = !input.lodging || catalog.LODGINGS.some(l => l.id === input.lodging.id);
    const actsOk = input.activities.every(a => catalog.ACTIVITIES.some(x => x.id === a.id));
    const promoOk = !ui.activePromo || catalog.PROMOS[ui.activePromo] !== undefined;
    return lodgOk && actsOk && promoOk;
  }

  // Mode démo : fichier ouvert en local, ou aperçu sans serveur (window.MLV_DEMO = true)
  const isDemo = () => location.protocol === 'file:' || window.MLV_DEMO === true;

  function openCheckout() {
    const { q, input } = recalc();
    if (q.errors.length) { toast(q.errors[0]); return; }

    const line = (k, v) => `<div class="s-line"><dt>${k}</dt><dd>${v}</dd></div>`;
    $('#checkout-summary').innerHTML =
      line('Hébergement', input.lodging ? esc(input.lodging.title) : 'Activités seules') +
      (input.lodging ? line('Dates', `${frDate(input.checkIn)} → ${frDate(input.checkOut)}`) : '') +
      line('Voyageurs', q.guests) +
      line('Activités', input.activities.length) +
      (q.servicesOnQuote ? line('Prestations sur devis', q.servicesOnQuote) : '') +
      `<div class="s-total"><span>Total</span><strong>${eur(q.total)}</strong></div>`;

    const note = $('#checkout-mode');
    const submit = $('#st-submit');
    note.className = 'note';
    if (!onlinePayable(input)) {
      note.textContent = 'Ce devis contient un élément ajouté en mode démo : le paiement en ligne n’est pas disponible. Envoyez-le sur WhatsApp.';
      submit.disabled = true;
    } else if (isDemo()) {
      note.textContent = 'Mode démo : la réservation est simulée, aucun paiement n’est effectué.';
      submit.disabled = false;
    } else {
      note.className = 'note ok';
      note.textContent = 'Vous allez être redirigé vers la page de paiement sécurisée. Vos données bancaires ne transitent jamais par notre site.';
      submit.disabled = false;
    }
    openModal('checkout-modal');
  }

  function newRef() {
    let ref;
    do { ref = `MLV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`; }
    while (S().bookings.some(b => b.id === ref));
    return ref;
  }

  async function submitCheckout(e) {
    e.preventDefault();
    const name = $('#st-name').value.trim();
    const email = $('#st-email').value.trim();
    if (name.length < 2) { toast('Indiquez votre nom complet.'); return; }
    if (!isEmail(email)) { toast('Adresse e-mail invalide.'); return; }

    const { q, input } = recalc();
    if (q.errors.length) { closeModal('checkout-modal'); toast(q.errors[0]); return; }

    const draft = {
      id: newRef(),
      client: name,
      email,
      lodgingId: input.lodging ? input.lodging.id : '',
      lodging: input.lodging ? `${input.lodging.title} (${input.lodging.dest})` : 'Activités seules',
      checkIn: input.lodging ? input.checkIn : '',
      checkOut: input.lodging ? input.checkOut : '',
      nights: input.lodging ? q.nights : 0,
      acts: input.activities.map(a => a.title).join(', ') || 'Aucune',
      total: q.total
    };

    if (isDemo()) { finalizeBooking(draft, 'Réservé (démo)'); return; }

    const btn = $('#st-submit');
    btn.disabled = true;
    btn.textContent = 'Redirection…';
    try {
      const res = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ref: draft.id, lodgingId: draft.lodgingId, checkIn: input.checkIn, checkOut: input.checkOut,
          guests: q.guests, activityIds: input.activities.map(a => a.id), vipIds: input.vipIds,
          promo: ui.activePromo || '', name, email, lang: i18n.current
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.url) throw new Error(data.error || 'Paiement en ligne indisponible pour le moment.');
      if (typeof data.total === 'number') draft.total = data.total; // le serveur fait foi
      store.setPending(draft);
      window.location.href = data.url;
    } catch (err) {
      toast(err.message + ' Vous pouvez aussi réserver sur WhatsApp.');
      btn.disabled = false;
      btn.textContent = 'Continuer vers le paiement';
    }
  }

  function finalizeBooking(draft, status) {
    const l = findLodging(draft.lodgingId);
    if (l) {
      if (!catalog.isRangeAvailable(l.bookedRanges, draft.checkIn, draft.checkOut)) toast('Attention : ces dates étaient déjà occupées. Contactez la conciergerie.');
      else l.bookedRanges.push({ start: draft.checkIn, end: draft.checkOut });
    }
    S().bookings.unshift({ ...draft, status });
    store.save();

    ui.selectedActIds = [];
    ui.activePromo = null;
    $('#c-promo').value = '';
    $$('.vip-cb').forEach(cb => (cb.checked = false));
    $('#form-checkout').reset();
    closeModal('checkout-modal');

    renderAll();
    go('espace-client');
    toast(`Réservation ${draft.id} confirmée. Les dates sont bloquées.`);
  }

  function handlePaymentReturn() {
    const params = new URLSearchParams(location.search);
    const status = params.get('paiement');
    if (!status) return;
    history.replaceState(null, '', location.pathname + location.hash);
    if (status === 'ok') {
      const pending = store.takePending();
      if (pending) finalizeBooking(pending, 'Payé');
      else toast('Paiement reçu, merci ! Un e-mail de confirmation vous a été envoyé.');
    } else if (status === 'annule') {
      store.takePending();
      toast('Paiement annulé. Votre devis est toujours là.');
    }
  }

  // Lien externe via une vraie balise <a> (fonctionne là où window.open est bloqué)
  function openExternal(url) {
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function sendWhatsApp() {
    const { q, input } = recalc();
    const w = T('wa');
    const lines = [
      w.intro,
      `• ${w.lodging} : ${input.lodging ? `${tx('lods', input.lodging, 'title')} (${place(input.lodging.dest)})` : w.none}`,
      input.lodging ? `• ${w.datesL} : ${w.dates(frDate(input.checkIn), frDate(input.checkOut), q.nights)}` : '',
      `• ${w.guests} : ${q.guests}`,
      `• ${w.acts} : ${input.activities.map(a => `${tx('acts', a, 'title')} (${priceTxt(a)} ${unitLabel(a)})`).join(' | ') || w.noneF}`,
      `• ${w.svcs} : ${catalog.SERVICES.filter(v => input.vipIds.includes(v.id)).map(v => tx('svcs', v, 'label')).join(', ') || w.noneF}`,
      ui.activePromo ? `• ${w.promo} : ${ui.activePromo}` : '',
      `• ${w.estimate} : ${eur(q.total)}`,
      q.errors.length ? `• ${w.check} : ${q.errors.map(trErr).join(' ')}` : ''
    ].filter(Boolean);
    openExternal(waUrl(lines.join('\n')));
  }

  /* ================== FORMULAIRES ================== */
  function submitReview(e) {
    e.preventDefault();
    const id = $('#rev-lodging').value;
    const l = findLodging(id);
    if (!l || !S().bookings.some(b => b.lodgingId === id)) { toast('Seul un hébergement réservé peut recevoir un avis.'); return; }
    const author = $('#rev-author').value.trim();
    const text = $('#rev-text').value.trim();
    if (!author || !text) return;
    l.reviews.unshift({ author, stars: parseInt($('#rev-stars').value, 10), text, verified: true, date: today() });
    store.save();
    e.target.reset();
    renderAll();
    toast(`Merci ! Votre avis est publié sur ${l.title}.`);
  }

  function submitProperty(e) {
    e.preventDefault();
    const dest = $('#p-dest').value;
    const l = {
      id: 'L' + Date.now().toString(36),
      scene: destScene(dest),
      title: $('#p-title').value.trim(),
      dest,
      price: parseInt($('#p-price').value, 10),
      capacity: parseInt($('#p-cap').value, 10),
      specs: $('#p-specs').value.trim(),
      desc: $('#p-desc').value.trim(),
      rnt: $('#p-rnt').value.trim().replace(/[^\d]/g, ''),
      photos: [{ title: 'Vue principale' }],
      bookedRanges: [],
      reviews: [],
      custom: true
    };
    if (!l.title || !(l.price >= 60) || !(l.capacity >= 1)) { toast('Vérifiez le nom, le tarif et la capacité.'); return; }
    S().lodgings.unshift(l);
    store.save();
    e.target.reset();
    renderAll();
    toast(`« ${l.title} » est en ligne dans le catalogue.`);
  }

  function submitPromo(e) {
    e.preventDefault();
    const code = $('#adm-promo-code').value.trim().toUpperCase();
    const pct = parseInt($('#adm-promo-pct').value, 10);
    if (!/^[A-Z0-9_-]{3,20}$/.test(code)) { toast('Code invalide : 3 à 20 caractères (lettres, chiffres, - ou _).'); return; }
    if (!(pct >= 5 && pct <= 80)) { toast('La remise doit être entre 5 et 80 %.'); return; }
    S().promos[code] = pct;
    store.save();
    e.target.reset();
    renderDashboards();
    toast(`Code ${code} (−${pct} %) créé.`);
  }

  function deletePromo(code) {
    delete S().promos[code];
    if (ui.activePromo === code) ui.activePromo = null;
    store.save();
    renderDashboards();
    recalc();
    toast(`Code ${code} supprimé.`);
  }

  function submitBlock(e) {
    e.preventDefault();
    const l = findLodging($('#adm-block-lodg').value);
    const start = $('#adm-block-in').value, end = $('#adm-block-out').value;
    if (!l || !catalog.nightsList(start, end).length) { toast('Période invalide : la date de fin doit suivre la date de début.'); return; }
    l.bookedRanges.push({ start, end });
    store.save();
    e.target.reset();
    renderAll();
    toast(`Dates bloquées sur ${l.title} (${frDate(start)} → ${frDate(end)}).`);
  }

  function submitActivity(e) {
    e.preventDefault();
    const a = {
      id: S().activities.reduce((m, x) => Math.max(m, x.id), 0) + 1,
      title: $('#adm-act-title').value.trim(),
      cat: $('#adm-act-cat').value,
      dest: $('#adm-act-dest').value.trim(),
      price: parseInt($('#adm-act-price').value, 10),
      cop: '',
      desc: $('#adm-act-desc').value.trim(),
      custom: true
    };
    if (!a.title || !(a.price >= 5)) { toast('Vérifiez l’intitulé et le tarif.'); return; }
    S().activities.push(a);
    store.save();
    e.target.reset();
    renderAll();
    toast(`Expérience « ${a.title} » ajoutée.`);
  }

  /* ================== TABLEAUX DE BORD ================== */
  function renderDashboards() {
    const { bookings, lodgings, activities, promos } = S();
    const dates = b => (b.checkIn ? `${frDate(b.checkIn)} → ${frDate(b.checkOut)}` : '—');
    const badge = s => `<span class="badge ${/démo|Exemple/i.test(s) ? 'sample' : ''}">${esc(s)}</span>`;
    const empty = n => `<tr><td colspan="${n}" class="empty">Aucune réservation pour le moment.</td></tr>`;

    $('#client-table').innerHTML = bookings.map(b => `
      <tr>
        <td data-l="Réf."><strong>${esc(b.id)}</strong></td>
        <td data-l="Hébergement">${esc(b.lodging)}</td>
        <td data-l="Dates">${dates(b)}</td>
        <td data-l="Expériences">${esc(b.acts)}</td>
        <td data-l="Total" class="num"><strong>${eur(b.total)}</strong></td>
        <td data-l="Statut">${badge(b.status)}</td>
      </tr>`).join('') || empty(6);

    $('#admin-bookings-table').innerHTML = bookings.map(b => `
      <tr>
        <td data-l="Dossier"><strong>${esc(b.id)}</strong></td>
        <td data-l="Client">${esc(b.client)}<br /><small>${esc(b.email || '')}</small></td>
        <td data-l="Prestation">${esc(b.lodging)}</td>
        <td data-l="Dates">${dates(b)}</td>
        <td data-l="Total" class="num"><strong>${eur(b.total)}</strong></td>
        <td data-l="Statut">${badge(b.status)}</td>
      </tr>`).join('') || empty(6);

    $('#admin-promo-table').innerHTML = Object.entries(promos).map(([code, pct]) => `
      <tr>
        <td><strong>${esc(code)}</strong>${catalog.PROMOS[code] === undefined ? ' <span class="badge sample">démo</span>' : ''}</td>
        <td class="num">−${pct} %</td>
        <td class="num"><button class="chip-btn danger" data-action="delete-promo" data-code="${esc(code)}">Supprimer</button></td>
      </tr>`).join('') || '<tr><td colspan="3" class="empty">Aucun code actif.</td></tr>';
    const ph = $('#active-promos-hint');
    if (ph) ph.textContent = Object.keys(promos).join(', ') || 'aucun';

    const total = bookings.reduce((s, b) => s + b.total, 0);
    const lodgB = bookings.filter(b => b.lodgingId);
    $('#kpi-client-count').textContent = bookings.length;
    $('#kpi-client-total').textContent = eur(total);
    $('#kpi-client-points').textContent = Math.floor(total / 10).toLocaleString('fr-FR');
    $('#kpi-partner-count').textContent = lodgings.length;
    $('#kpi-partner-nights').textContent = lodgB.reduce((s, b) => s + (b.nights || 0), 0);
    $('#kpi-partner-rev').textContent = eur(lodgB.reduce((s, b) => s + b.total, 0));
    $('#kpi-admin-rev').textContent = eur(total);
    $('#kpi-admin-book').textContent = bookings.length;
    $('#kpi-admin-acts').textContent = activities.length;
    $('#kpi-admin-lodg').textContent = lodgings.length;
    $('#kpi-admin-promos').textContent = Object.keys(promos).length;

    const all = lodgings.flatMap(l => l.reviews);
    const hr = $('#hero-rating');
    if (hr) hr.textContent = all.length ? (all.reduce((s, r) => s + r.stars, 0) / all.length).toFixed(1).replace('.', ',') + '/5' : '—';
    $('#hero-acts').textContent = activities.filter(a => !isPack(a)).length;
  }

  function renderAll() {
    refreshSelects();
    renderDestinations();
    renderServices();
    renderPacks();
    renderFeature();
    renderLodgings();
    renderActivities();
    recalc();
    renderDashboards();
  }

  function setLang(lang) {
    i18n.apply(lang);
    fillStaticSelects();
    renderContacts();
    $$('.js-wa-link').forEach(a => (a.href = waUrl(T('waHello'))));
    renderAll();
  }

  /* ================== ÉVÉNEMENTS ================== */
  function onClick(e) {
    // Liens internes (#section) : navigation gérée ici
    const link = e.target.closest('a[href^="#"]');
    if (link && link.getAttribute('href').length > 1) {
      e.preventDefault();
      go(link.getAttribute('href').slice(1));
      return;
    }

    if (!e.target.closest('.menu-drop')) {
      $('.menu-drop').classList.remove('open');
      $('.drop-toggle').setAttribute('aria-expanded', 'false');
    }

    const el = e.target.closest('[data-action], .drop-toggle, #menu-toggle');
    if (!el) return;

    if (el.id === 'menu-toggle') {
      const open = !$('#menu').classList.contains('open');
      $('#menu').classList.toggle('open', open);
      el.setAttribute('aria-expanded', String(open));
      return;
    }
    if (el.classList.contains('drop-toggle')) {
      const drop = el.closest('.menu-drop');
      const open = !drop.classList.contains('open');
      drop.classList.toggle('open', open);
      el.setAttribute('aria-expanded', String(open));
      return;
    }

    const { action, id } = el.dataset;
    switch (action) {
      case 'lang': setLang(el.dataset.lang); break;
      case 'search': renderLodgings(); go('hebergements'); break;
      case 'dest':
        if (el.dataset.cat) { ui.currentCat = el.dataset.cat; ui.showAllActs = true; renderActivities(); go('experiences'); }
        else go('prestations');
        break;
      case 'toggle-svc': toggleService(el.dataset.id); break;
      case 'gallery': openGallery(id); break;
      case 'video': openVideo(id); break;
      case 'calendar': openCalendar(id); break;
      case 'reviews': openReviews(id); break;
      case 'choose': chooseLodging(id); break;
      case 'toggle-act': toggleAct(Number(id)); break;
      case 'filter-cat': ui.currentCat = el.dataset.cat; ui.showAllActs = false; renderActivities(); break;
      case 'more-acts': ui.showAllActs = true; renderActivities(); break;
      case 'lb-step': stepLightbox(Number(el.dataset.dir)); break;
      case 'cal-step': stepCalendar(Number(el.dataset.dir)); break;
      case 'close-modal': closeModal(el.dataset.modal); break;
      case 'delete-promo': deletePromo(el.dataset.code); break;
      case 'apply-promo': applyPromo(); break;
      case 'pay': openCheckout(); break;
      case 'whatsapp': sendWhatsApp(); break;
      case 'privacy': $('#media-modal-content').innerHTML = T('privacyHtml'); openModal('media-modal'); break;
      case 'legal': $('#media-modal-content').innerHTML = T('legalHtml'); openModal('media-modal'); break;
      case 'terms': $('#media-modal-content').innerHTML = T('termsHtml'); openModal('media-modal'); break;
      case 'reset':
        // Confirmation en deux clics (confirm() est bloqué dans certains navigateurs intégrés)
        if (el.dataset.armed !== '1') {
          el.dataset.armed = '1';
          el.dataset.label = el.textContent;
          el.textContent = 'Cliquer encore pour confirmer';
          setTimeout(() => { if (el.dataset.armed === '1') { el.dataset.armed = ''; el.textContent = el.dataset.label; } }, 4000);
          break;
        }
        el.dataset.armed = '';
        el.textContent = el.dataset.label;
        store.reset();
        ui.selectedActIds = [];
        ui.activePromo = null;
        renderAll();
        toast('Données de démo réinitialisées.');
        break;
    }
  }

  function bindEvents() {
    document.addEventListener('click', onClick);
    window.addEventListener('hashchange', route);
    window.addEventListener('scroll', () => $('#topbar').classList.toggle('scrolled', window.scrollY > 8), { passive: true });
    window.addEventListener('resize', () => { if (window.innerWidth > 1180) closeMenus(); });

    $$('.modal').forEach(m => m.addEventListener('click', e => { if (e.target === m) closeModal(m.id); }));
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      $$('.modal.open').forEach(m => closeModal(m.id));
      closeMenus();
    });

    ['s-dest', 's-budget'].forEach(id => $('#' + id).addEventListener('change', renderLodgings));
    $('#s-only-free').addEventListener('change', renderLodgings);
    ['s-in', 's-out', 's-guests'].forEach(id => $('#' + id).addEventListener('change', () => syncDates('search')));
    ['c-in', 'c-out', 'c-guests'].forEach(id => $('#' + id).addEventListener('change', () => syncDates('calc')));
    $('#c-lodging').addEventListener('change', e => { e.target.dataset.touched = '1'; recalc(); });
    $('#vip-grid').addEventListener('change', () => { renderServices(); recalc(); });
    $('#c-promo').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); applyPromo(); } });

    $('#form-checkout').addEventListener('submit', submitCheckout);
    $('#form-review').addEventListener('submit', submitReview);
    $('#form-property').addEventListener('submit', submitProperty);
    $('#form-promo').addEventListener('submit', submitPromo);
    $('#form-block').addEventListener('submit', submitBlock);
    $('#form-activity').addEventListener('submit', submitActivity);
  }

  /* ================== DÉMARRAGE ================== */
  function init() {
    $('#hero-scene').innerHTML = scenes.hero();
    $$('.js-logo').forEach(el => (el.innerHTML = scenes.logo()));
    renderContacts();
    $('#year').textContent = new Date().getFullYear();

    const d1 = localDate(addDays(new Date(), 10));
    const d2 = localDate(addDays(new Date(), 14));
    ['s-in', 'c-in'].forEach(id => { $('#' + id).value = d1; $('#' + id).min = today(); });
    ['s-out', 'c-out'].forEach(id => { $('#' + id).value = d2; $('#' + id).min = today(); });

    bindEvents();
    i18n.apply(i18n.saved());
    fillStaticSelects();
    $$('.js-wa-link').forEach(a => (a.href = waUrl(T('waHello'))));
    renderContacts();
    renderAll();
    setupScrollSpy();
    route();
    handlePaymentReturn();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

