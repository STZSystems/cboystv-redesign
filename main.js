/* CboysTV redesign concept: interactions */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CDN = 'https://cboystv.com/cdn/shop/files/';

  /* ---------------- Products ---------------- */
  const products = [
    { id: 1, name: 'Deadwood Steeze Camo Hoodie', price: 80, cat: 'hoodie', tag: 'Best seller', img: ['Vintage-Hunting-Camo-Hoodie-Back.jpg', 'Special-Steeze-Vintage-Camo-Lifestyle-Pic-2.jpg'], sw: ['#5b5232', '#2b2a1f'] },
    { id: 2, name: 'Bobby Drywall Tee', price: 30, cat: 'tee', tag: 'New', img: ['Bobby-Drywall-T-shirt-Back.jpg', 'Bobby-Drywall-T-shirt-Front.jpg'], sw: ['#f3ede0'] },
    { id: 3, name: 'DECADE Hoodie', price: 80, cat: 'hoodie', tag: 'New', img: ['Decade-LWO-Hoodie-Back.png', 'LifeWideOpenHoodiePortrait.png'], sw: ['#111', '#fc1920'] },
    { id: 4, name: 'DECADE Tee', price: 30, cat: 'tee', img: ['Decade-LWO-T-shirt-Back.png', 'Decade-LWO-T-shirt-Front.png'], sw: ['#111'] },
    { id: 5, name: 'Wide Open Mystery Box', price: 99, was: 150, cat: 'gear', tag: 'Save 34%', img: ['Mystery-Box-New-shipping-container-box.jpg'], sw: ['#fc1920'] },
    { id: 6, name: 'CboysTV Bolt Key Tag', price: 12, cat: 'gear', img: ['CBOYSTVDouble-SidedJetTag-5.png'], sw: ['#fc1920', '#111'] },
    { id: 7, name: 'Duck Camo LWO Hoodie', price: 80, cat: 'hoodie', img: ['DuckCamoBack-384533.jpg', 'DuckCamoLC.jpg'], sw: ['#6b6040'] },
    { id: 8, name: 'LWO Magnetic Fold-Top Cooler Bag', price: 250, cat: 'gear', tag: 'Limited', img: ['GrayCheckeredCoolerBackpackonWhite-4.png', 'UnbrandedBackpackwithRedCarabiner-5.png'], sw: ['#888', '#111'] },
    { id: 9, name: 'Daybreak Yellow Workwear Hoodie', price: 80, cat: 'hoodie', tag: 'Just dropped', img: ['WhatsAppImage2026-12-03at12.29.35_2.jpg', 'WhatsAppImage2026-12-03at12.29.35.jpg'], sw: ['#e8e23a'] },
    { id: 10, name: 'Highland Supply Co Hat', price: 30, cat: 'hat', img: ['Highland-Supply-Co-Hat-2.jpg', 'Highland-Supply-Co-Hat-1.jpg'], sw: ['#3b3b2c', '#c2a169'] },
    { id: 11, name: 'VARSITY Camo Flat Brim Hat', price: 30, cat: 'hat', img: ['CBOYSTVLifeWideOpenCap.png', 'Varsity-Camo-Flat-Brim-Hat-1_1c3bad03-1fd8-41d4-8091-835819ef7452.jpg'], sw: ['#5b5232'] },
    { id: 12, name: 'Daybreak Orange Workwear Hoodie', price: 80, cat: 'hoodie', tag: 'Just dropped', img: ['WhatsAppImage2026-12-03at12.29.35_1.jpg', 'WhatsAppImage2026-12-03at12.29.35_3.jpg'], sw: ['#f26b1d'] },
  ];
  const money = n => '$' + n.toFixed(2);
  const src = (f, w = 900) => `${CDN}${f}?width=${w}`;

  const grid = $('#grid');
  grid.innerHTML = products.map((p, i) => `
    <article class="card reveal-up" data-cat="${p.cat}" style="--d:${i % 4}">
      <div class="card__media">
        ${p.tag ? `<span class="card__tag ${p.was ? '' : i % 3 ? 'cream' : ''}">${p.tag}</span>` : ''}
        ${p.img.map(f => `<img src="${src(f)}" alt="${p.name}" loading="lazy" />`).join('')}
        <button class="card__add" data-id="${p.id}" data-hover>+ Quick add</button>
      </div>
      <div class="card__info">
        <div><h3>${p.name}</h3><div class="card__swatches">${p.sw.map(c => `<i style="background:${c}"></i>`).join('')}</div></div>
        <span class="card__price">${p.was ? `<s>${money(p.was)}</s>` : ''}${money(p.price)}</span>
      </div>
    </article>`).join('');

  /* ---------------- Loader ---------------- */
  $$('.loader__word span').forEach((s, i) => s.style.setProperty('--i', i));
  const bar = $('.loader__bar i'), cnt = $('.loader__count');
  let pct = 0;
  const tick = () => {
    pct = Math.min(100, pct + Math.random() * 9 + 3);
    bar.style.width = pct + '%';
    cnt.textContent = String(Math.floor(pct)).padStart(3, '0');
    if (pct < 100) setTimeout(tick, reduced ? 0 : 60);
    else setTimeout(() => { document.body.classList.add('loaded'); document.body.classList.remove('is-loading'); countStats(); }, 350);
  };
  tick();

  /* ---------------- Cursor ---------------- */
  const cur = $('.cursor');
  let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
  addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; });
  addEventListener('mousedown', () => cur.classList.add('is-down'));
  addEventListener('mouseup', () => cur.classList.remove('is-down'));
  document.addEventListener('mouseover', e => cur.classList.toggle('is-hover', !!e.target.closest('[data-hover], a, button')));

  /* ---------------- Magnetic buttons ---------------- */
  $$('.magnetic').forEach(b => {
    b.addEventListener('mousemove', e => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .3}px, ${(e.clientY - r.top - r.height / 2) * .4}px)`;
    });
    b.addEventListener('mouseleave', () => (b.style.transform = ''));
  });

  /* ---------------- Tilt cards ---------------- */
  $$('.tilt').forEach(c => {
    c.addEventListener('mousemove', e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
      c.style.transform = `perspective(900px) rotateY(${(x - .5) * 10}deg) rotateX(${(.5 - y) * 10}deg) translateY(-6px)`;
    });
    c.addEventListener('mouseleave', () => (c.style.transform = ''));
  });

  /* ---------------- Split text ---------------- */
  $$('.split').forEach(el => {
    let i = 0;
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(w => {
          if (!w) return;
          if (/^\s+$/.test(w)) return frag.append(document.createTextNode(' '));
          const wd = document.createElement('span'); wd.className = 'wd';
          [...w].forEach(ch => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = ch; s.style.transitionDelay = (i++ * 22) + 'ms'; wd.append(s); });
          frag.append(wd);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
    walk(el);
  });

  /* ---------------- Reveal on scroll ---------------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); if (e.target.classList.contains('entries')) fillEntries(); }
  }), { threshold: .15, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal-up, .split').forEach(el => io.observe(el));

  /* ---------------- Stat counters ---------------- */
  function countStats() {
    $$('[data-count]').forEach(el => {
      const end = parseFloat(el.dataset.count), dec = String(end).includes('.') ? 1 : 0, t0 = performance.now();
      const step = t => { const k = Math.min(1, (t - t0) / 1800), e = 1 - Math.pow(1 - k, 4); el.textContent = (end * e).toFixed(dec); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  }
  function fillEntries() {
    const n = $('.entries__n'), target = 68, t0 = performance.now();
    $('.entries__bar i').style.width = target + '%';
    const step = t => { const k = Math.min(1, (t - t0) / 1200); n.textContent = Math.round(target * k); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }

  /* ---------------- Flip countdown ---------------- */
  const end = (() => {
    const d = new Date(); const sunday = new Date(d); sunday.setDate(d.getDate() + ((7 - d.getDay()) % 7 || 7)); sunday.setHours(23, 59, 59, 0);
    return sunday;
  })();
  const flips = {};
  $$('.cd__digits').forEach(box => {
    flips[box.dataset.unit] = [0, 1].map(() => {
      const f = document.createElement('div'); f.className = 'flip';
      f.innerHTML = '<div class="top"><span>0</span></div><div class="bottom"><span>0</span></div><div class="flap-top"><span>0</span></div><div class="flap-bot"><span>0</span></div>';
      box.append(f); f._v = '0'; return f;
    });
  });
  const setFlip = (f, v) => {
    if (f._v === v) return;
    const [top, bot, ft, fb] = f.children;
    ft.firstChild.textContent = f._v; top.firstChild.textContent = v; fb.firstChild.textContent = v;
    f.classList.remove('go'); void f.offsetWidth; f.classList.add('go');
    setTimeout(() => { bot.firstChild.textContent = v; ft.firstChild.textContent = v; f.classList.remove('go'); }, 620);
    f._v = v;
  };
  const tickCd = () => {
    let s = Math.max(0, Math.floor((end - Date.now()) / 1000));
    const vals = { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
    Object.entries(vals).forEach(([k, v]) => String(v).padStart(2, '0').split('').forEach((c, i) => setFlip(flips[k][i], c)));
  };
  tickCd(); setInterval(tickCd, 1000);

  /* ---------------- Filters ---------------- */
  const pill = $('.chip__pill');
  const movePill = chip => { pill.style.width = chip.offsetWidth + 'px'; pill.style.transform = `translateX(${chip.offsetLeft}px)`; };
  const applyFilter = cat => {
    $$('.chip').forEach(c => c.classList.toggle('is-active', c.dataset.filter === cat));
    movePill($(`.chip[data-filter="${cat}"]`));
    $$('.card').forEach(c => {
      const show = cat === 'all' || c.dataset.cat === cat;
      if (show) { c.classList.remove('is-out'); c.animate([{ opacity: 0, transform: 'translateY(30px) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.19,1,.22,1)' }); }
      else c.classList.add('is-out');
    });
  };
  $$('.chip').forEach(c => c.addEventListener('click', () => applyFilter(c.dataset.filter)));
  $$('.cat').forEach(c => c.addEventListener('click', () => setTimeout(() => applyFilter(c.dataset.filter), 400)));
  addEventListener('load', () => movePill($('.chip.is-active')));
  addEventListener('resize', () => movePill($('.chip.is-active')));
  setTimeout(() => movePill($('.chip.is-active')), 300);

  /* ---------------- Cart ---------------- */
  const cart = new Map();
  const cartEl = $('.cart'), cartBtn = $('.cart-btn');
  const openCart = () => cartEl.classList.add('open');
  const closeCart = () => cartEl.classList.remove('open');
  cartBtn.addEventListener('click', openCart);
  $('.cart__close').addEventListener('click', closeCart);
  $('.cart__scrim').addEventListener('click', closeCart);
  addEventListener('keydown', e => e.key === 'Escape' && closeCart());

  const renderCart = () => {
    const items = [...cart.values()];
    const count = items.reduce((a, i) => a + i.q, 0), total = items.reduce((a, i) => a + i.q * i.p.price, 0);
    $('.cart-count').textContent = count;
    $('.cart__total').textContent = money(total);
    $('.cart__entries').textContent = (Math.round(total) * 10).toLocaleString();
    const left = Math.max(0, 100 - total);
    $('.cart__ship-text').textContent = left ? `Add ${money(left)} for free shipping` : '🔥 You unlocked free shipping';
    $('.cart__ship-bar i').style.width = Math.min(100, total) + '%';
    cartEl.classList.toggle('is-empty', !count);
    $('.cart__items').innerHTML = items.map(({ p, q }) => `
      <li class="cart__item">
        <img src="${src(p.img[0], 300)}" alt="" />
        <div><h4>${p.name}</h4><div class="qty"><button data-q="-1" data-id="${p.id}">−</button><span>${q}</span><button data-q="1" data-id="${p.id}">+</button></div></div>
        <span class="price">${money(p.price * q)}</span>
      </li>`).join('');
  };
  $('.cart__items').addEventListener('click', e => {
    const b = e.target.closest('[data-q]'); if (!b) return;
    const it = cart.get(+b.dataset.id); it.q += +b.dataset.q; if (it.q <= 0) cart.delete(+b.dataset.id);
    renderCart();
  });
  const toast = msg => { const t = $('.toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2200); };

  grid.addEventListener('click', e => {
    const b = e.target.closest('.card__add'); if (!b) return;
    const p = products.find(x => x.id === +b.dataset.id);
    const it = cart.get(p.id) || { p, q: 0 }; it.q++; cart.set(p.id, it);
    // fly to cart
    const img = b.closest('.card').querySelector('img'), r = img.getBoundingClientRect(), c = cartBtn.getBoundingClientRect();
    const fly = img.cloneNode(); fly.className = 'fly'; document.body.append(fly);
    const sx = r.left + r.width / 2 - 35, sy = r.top + r.height / 2 - 43, ex = c.left + c.width / 2 - 35, ey = c.top + c.height / 2 - 43;
    fly.animate([
      { transform: `translate(${sx}px, ${sy}px) scale(1.4) rotate(0)`, opacity: 1 },
      { transform: `translate(${(sx + ex) / 2}px, ${Math.min(sy, ey) - 140}px) scale(1) rotate(-12deg)`, opacity: 1, offset: .5 },
      { transform: `translate(${ex}px, ${ey}px) scale(.2) rotate(10deg)`, opacity: .3 },
    ], { duration: reduced ? 1 : 850, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = () => {
      fly.remove(); renderCart();
      cartBtn.classList.remove('bump'); void cartBtn.offsetWidth; cartBtn.classList.add('bump');
    };
    b.classList.add('added'); b.textContent = '✓ Added'; setTimeout(() => { b.classList.remove('added'); b.textContent = '+ Quick add'; }, 1400);
    toast(`${p.name} added · +${p.price * 10} giveaway entries`);
  });
  renderCart();

  /* ---------------- Mobile menu ---------------- */
  $(".burger").addEventListener("click", () => $(".nav").classList.toggle("menu-open"));
  $$(".nav__links a").forEach(a => a.addEventListener("click", () => $(".nav").classList.remove("menu-open")));

  /* ---------------- Nav hide/show + scroll effects ---------------- */
  const nav = $('.nav'), marquee = $('.marquee__track'), brands = $('.brands'), track = $('.brands__track'), prog = $('.brands__progress i');
  const heroMedia = $('.hero__media'), heroTitle = $('.hero__title');
  let lastY = scrollY, mqX = 0, mqVel = 0;
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle('is-scrolled', y > 40);
    nav.classList.toggle('is-hidden', y > 400 && y > lastY && !cartEl.classList.contains('open'));
    mqVel += (y - lastY) * .08;
    lastY = y;
    if (!reduced) {
      heroMedia.style.translate = `0 ${y * .25}px`;
      heroTitle.style.translate = `0 ${y * .12}px`;
    }
    // horizontal brands
    const r = brands.getBoundingClientRect(), total = brands.offsetHeight - innerHeight;
    const k = Math.min(1, Math.max(0, -r.top / total));
    const max = track.scrollWidth - innerWidth;
    track.style.transform = `translateX(${-k * max}px)`;
    prog.style.width = k * 100 + '%';
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- Hero particles (dirt / embers) ---------------- */
  const cv = $('.hero__canvas'), ctx = cv.getContext('2d');
  let W, H, parts = [];
  const dpr = Math.min(2, devicePixelRatio || 1);
  const resize = () => {
    W = cv.offsetWidth; H = cv.offsetHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    parts = Array.from({ length: Math.round(W * H / 9000) }, () => mk(true));
  };
  const mk = rand => ({
    x: Math.random() * W, y: rand ? Math.random() * H : H + 10,
    r: Math.random() * 2.2 + .4, vx: (Math.random() - .5) * .3, vy: -(Math.random() * .6 + .15),
    a: Math.random() * .6 + .2, red: Math.random() < .22, life: Math.random() * Math.PI * 2,
  });
  resize(); addEventListener('resize', resize);
  let mx = -999, my = -999;
  cv.parentElement.addEventListener('mousemove', e => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
  cv.parentElement.addEventListener('mouseleave', () => (mx = my = -999));

  // Speed lines
  const lines = Array.from({ length: 14 }, () => ({ y: Math.random(), x: Math.random(), w: Math.random() * 180 + 60, s: Math.random() * 6 + 4 }));

  /* ---------------- Main loop ---------------- */
  const loop = () => {
    // cursor
    cx += (tx - cx) * .2; cy += (ty - cy) * .2; cur.style.transform = `translate(${cx}px, ${cy}px)`;
    // marquee with scroll velocity
    mqVel *= .9; mqX -= 1.2 + Math.abs(mqVel); const half = marquee.scrollWidth / 2; if (-mqX > half) mqX += half;
    marquee.style.transform = `translateX(${mqX}px) skewX(${Math.max(-12, Math.min(12, -mqVel))}deg)`;
    // particles
    if (scrollY < innerHeight * 1.2) {
      ctx.clearRect(0, 0, W, H);
      const g = ctx.createRadialGradient(W * .7, H * .5, 0, W * .7, H * .5, Math.max(W, H) * .7);
      g.addColorStop(0, 'rgba(252,25,32,.14)'); g.addColorStop(1, 'rgba(10,10,10,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(243,237,224,.06)'; ctx.lineWidth = 1;
      lines.forEach(l => { l.x -= l.s / W; if (l.x < -.3) { l.x = 1.1; l.y = Math.random(); } ctx.beginPath(); ctx.moveTo(l.x * W, l.y * H); ctx.lineTo(l.x * W + l.w, l.y * H); ctx.stroke(); });
      parts.forEach((p, i) => {
        p.life += .02;
        const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
        if (d2 < 14000) { const f = (14000 - d2) / 14000; p.vx += dx * f * .004; p.vy += dy * f * .004; }
        p.vx *= .98; p.vy = p.vy * .98 - .006;
        p.x += p.vx + Math.sin(p.life) * .2; p.y += p.vy;
        if (p.y < -10 || p.x < -10 || p.x > W + 10) parts[i] = mk(false);
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7);
        ctx.fillStyle = p.red ? `rgba(252,25,32,${p.a})` : `rgba(243,237,224,${p.a * .6})`;
        ctx.fill();
      });
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  /* image fallback so broken hotlinks don't look broken */
  document.addEventListener('error', e => {
    if (e.target.tagName === 'IMG' && !e.target.dataset.fb) {
      e.target.dataset.fb = 1;
      e.target.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect width="400" height="500" fill="#1e1e1e"/><text x="200" y="260" fill="#fc1920" font-family="Impact" font-size="64" text-anchor="middle">LWO</text></svg>');
    }
  }, true);
})();
