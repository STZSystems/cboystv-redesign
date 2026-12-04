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
  const bar = $('.loader__bar i'), cnt = $('.loader__count');
  let pct = 0, loaderOn = true;
  const tick = () => {
    pct = Math.min(100, pct + Math.random() * 8 + 5);
    bar.style.width = pct + '%';
    cnt.textContent = String(Math.floor(pct)).padStart(3, '0');
    if (pct < 100) setTimeout(tick, reduced ? 0 : 70);
    else setTimeout(() => { document.body.classList.add('loaded'); document.body.classList.remove('is-loading'); countStats(); setTimeout(() => (loaderOn = false), 1400); }, 500);
  };
  tick();

  // Vortex behind the logo: spiral arms that drain into the centre
  {
    const lc = $('.loader__canvas'), lx = lc.getContext('2d');
    const sz = () => { lc.width = lc.offsetWidth * 1.5; lc.height = lc.offsetHeight * 1.5; };
    sz();
    const motes = Array.from({ length: 420 }, (_, i) => ({ a: (i % 6) / 6 * Math.PI * 2 + Math.random() * .5, r: Math.random(), s: Math.random() * .004 + .002, red: i % 6 < 2 }));
    const draw = () => {
      if (!loaderOn) return;
      const w = lc.width, h = lc.height, R = Math.min(w, h) * .48;
      lx.fillStyle = 'rgba(10,10,10,.18)'; lx.fillRect(0, 0, w, h);
      motes.forEach(m => {
        m.r -= m.s; if (m.r < .04) { m.r = 1; }
        m.a += .012 / (m.r + .08);
        const rr = m.r * R, x = w / 2 + Math.cos(m.a + m.r * 5) * rr, y = h / 2 + Math.sin(m.a + m.r * 5) * rr * .62;
        lx.fillStyle = m.red ? `rgba(252,25,32,${.9 - m.r * .5})` : `rgba(243,237,224,${.6 - m.r * .4})`;
        lx.fillRect(x, y, 2.2, 2.2);
      });
      requestAnimationFrame(draw);
    };
    draw();
  }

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

  /* ---------------- Ring-dial countdown ---------------- */
  const end = (() => {
    const d = new Date(); const sunday = new Date(d); sunday.setDate(d.getDate() + ((7 - d.getDay()) % 7 || 7)); sunday.setHours(23, 59, 59, 0);
    return sunday;
  })();
  const C = 2 * Math.PI * 44, dials = {};
  $$('.cd__digits').forEach((box, i) => {
    box.className = 'dial';
    box.innerHTML = `<svg viewBox="0 0 100 100">
      ${i === 0 ? '<defs><linearGradient id="dialGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fc1920"/><stop offset="1" stop-color="#f3ede0"/></linearGradient></defs>' : ''}
      <circle class="orbit" cx="50" cy="50" r="49"/><circle class="orbit fast" cx="50" cy="50" r="49" style="animation-delay:-${i * .6}s"/>
      <circle class="track" cx="50" cy="50" r="44"/><circle class="prog" cx="50" cy="50" r="44" stroke-dasharray="${C}" stroke-dashoffset="${C}"/></svg>
      <span class="dial__num">00</span>`;
    dials[box.dataset.unit] = { num: box.querySelector('.dial__num'), prog: box.querySelector('.prog'), v: null };
  });
  const tickCd = () => {
    const s = Math.max(0, Math.floor((end - Date.now()) / 1000));
    const vals = { d: [Math.floor(s / 86400), 7], h: [Math.floor(s % 86400 / 3600), 24], m: [Math.floor(s % 3600 / 60), 60], s: [s % 60, 60] };
    Object.entries(vals).forEach(([k, [v, max]]) => {
      const d = dials[k], txt = String(v).padStart(2, '0');
      d.prog.style.strokeDashoffset = C * (1 - v / max);
      if (d.v !== txt) { d.num.textContent = txt; d.num.classList.remove('swap'); void d.num.offsetWidth; d.num.classList.add('swap'); d.v = txt; }
    });
  };
  tickCd(); setInterval(tickCd, 1000);

  /* ---------------- Hero letters swirl into place ---------------- */
  {
    let n = 0;
    $$('.hero__title .word').forEach(w => {
      w.innerHTML = [...w.textContent].map(ch => {
        const a = Math.random() * Math.PI * 2, d = 200 + Math.random() * 300;
        return `<span class="sl" style="--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d}px;--r:${(Math.random() < .5 ? -1 : 1) * (360 + Math.random() * 360)}deg;--dl:${.3 + n++ * .03}s">${ch}</span>`;
      }).join('');
    });
  }

  /* ---------------- Swirl ribbons drawn by scroll ---------------- */
  const ribbons = $$('.ribbon').map((rb, ri) => {
    const paths = $$('.rb', rb).map((p, k) => {
      const loops = 5 + ri, amp = 95 - k * 18, ph = k * 1.3 + ri;
      let d = '';
      for (let i = 0; i <= 400; i++) {
        const t = i / 400, w = t * Math.PI * 2 * loops + ph;
        const x = -60 + t * 1720 + Math.sin(w) * amp * 1.15;
        const y = 130 + Math.cos(w) * amp * .9 + Math.sin(t * Math.PI * 2 + ri) * 40;
        d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
      }
      p.setAttribute('d', d);
      const L = p.getTotalLength(); if (k < 2) p.style.strokeDasharray = L; p._L = L;
      return p;
    });
    return { rb, paths };
  });
  const drawRibbons = () => ribbons.forEach(({ rb, paths }) => {
    const r = rb.getBoundingClientRect();
    const k = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * .9)));
    paths.forEach((p, i) => { if (i < 2) p.style.strokeDashoffset = p._L * (1 - Math.min(1, k * (1 + i * .15))); else p.style.opacity = .45 * k; });
  });

  /* ---------------- Liquid swirl on image hover ---------------- */
  {
    const disp = $('#liquid feDisplacementMap'), turb = $('#liquid feTurbulence');
    let t0 = 0, active = null;
    const run = t => {
      const k = Math.min(1, (t - t0) / 1100);
      disp.setAttribute('scale', (1 - k) * (1 - k) * 16);
      turb.setAttribute('baseFrequency', `${.012 + Math.sin(t / 300) * .004} ${.018 + Math.cos(t / 260) * .004}`);
      if (k < 1) requestAnimationFrame(run); else if (active) active.classList.remove('liquid');
    };
    $$('.cat img, .video__thumb img, .brand img').forEach(img => {
      img.closest('a, article').addEventListener('mouseenter', () => {
        if (active) active.classList.remove('liquid');
        active = img; img.classList.add('liquid'); t0 = performance.now(); requestAnimationFrame(run);
      });
    });
  }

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
  const heroMedia = $('.hero__orb'), heroTitle = $('.hero__title');
  let lastY = scrollY, mqX = 0, mqVel = 0;
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle('is-scrolled', y > 40);
    nav.classList.toggle('is-hidden', y > 400 && y > lastY && !cartEl.classList.contains('open'));
    mqVel += (y - lastY) * .08;
    lastY = y;
    if (!reduced) {
      heroMedia.style.translate = `0 ${y * .1}px`;
      heroTitle.style.translate = `0 ${y * .05}px`;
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

  /* ---------------- Hero flow field (silky swirls) ---------------- */
  const cv = $('.hero__canvas'), ctx = cv.getContext('2d');
  let W, H, parts = [], T = 0;
  const dpr = Math.min(2, devicePixelRatio || 1);
  const mk = () => ({ x: Math.random() * W, y: Math.random() * H, age: Math.random() * 200, red: Math.random() < .3 });
  const resize = () => {
    W = cv.offsetWidth; H = cv.offsetHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#0a0a0a'; ctx.fillRect(0, 0, W, H);
    parts = Array.from({ length: Math.min(500, Math.round(W * H / 2400)) }, mk);
  };
  resize(); addEventListener('resize', resize);
  let mx = -9999, my = -9999, mStr = 0;
  cv.parentElement.addEventListener('mousemove', e => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; mStr = 1; });
  cv.parentElement.addEventListener('mouseleave', () => (mStr = 0));
  const field = (x, y) => {
    // layered sine "noise" -> angle, plus vortices around the video orb and the mouse
    const a = Math.sin(x * .0042 + T * .6) * 1.6 + Math.cos(y * .0051 - T * .4) * 1.6 + Math.sin((x + y) * .0021 + T * .3) * 1.2;
    let vx = Math.cos(a), vy = Math.sin(a);
    const vort = (cx, cy, str, rad) => {
      const dx = x - cx, dy = y - cy, d = Math.sqrt(dx * dx + dy * dy) + 1, f = str * Math.exp(-d / rad);
      vx += (-dy / d) * f * 2.2 - (dx / d) * f * .35; vy += (dx / d) * f * 2.2 - (dy / d) * f * .35;
    };
    vort(W * (innerWidth > 820 ? .74 : .8), H * .5, 1.1, Math.min(W, H) * .35);
    if (mStr) vort(mx, my, -.6 * mStr, 90);
    return [vx, vy];
  };

  /* ---------------- Cursor swirl trail ---------------- */
  const tr = $('.trail'), tctx = tr.getContext('2d'), pts = Array.from({ length: 26 }, () => ({ x: tx, y: ty }));
  const trSize = () => { tr.width = innerWidth * dpr; tr.height = innerHeight * dpr; tctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  trSize(); addEventListener('resize', trSize);

  /* ---------------- Main loop ---------------- */
  const loop = () => {
    T += .003;
    // cursor + swirl trail
    cx += (tx - cx) * .2; cy += (ty - cy) * .2; cur.style.transform = `translate(${cx}px, ${cy}px)`;
    pts[0].x += (tx - pts[0].x) * .5; pts[0].y += (ty - pts[0].y) * .5;
    for (let i = 1; i < pts.length; i++) {
      const p = pts[i], q = pts[i - 1];
      p.x += (q.x - p.x) * .45 + Math.sin(T * 30 + i * .5) * i * .08; p.y += (q.y - p.y) * .45 + Math.cos(T * 30 + i * .5) * i * .08;
    }
    tctx.clearRect(0, 0, innerWidth, innerHeight);
    tctx.lineCap = 'round';
    for (let i = 1; i < pts.length; i++) {
      tctx.beginPath(); tctx.moveTo(pts[i - 1].x, pts[i - 1].y); tctx.lineTo(pts[i].x, pts[i].y);
      tctx.strokeStyle = `rgba(252,25,32,${(1 - i / pts.length) * .8})`; tctx.lineWidth = (1 - i / pts.length) * 7; tctx.stroke();
    }
    // marquee with scroll velocity
    mqVel = 0; mqX -= .5; const half = marquee.scrollWidth / 2; if (-mqX > half) mqX += half;
    marquee.style.transform = `translateX(${mqX}px) `;
    drawRibbons();
    // flow field
    if (scrollY < innerHeight * 1.2) {
      ctx.fillStyle = 'rgba(10,10,10,.035)'; ctx.fillRect(0, 0, W, H);
      ctx.lineWidth = 1.1;
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i], [vx, vy] = field(p.x, p.y), sp = .7;
        const nx = p.x + vx * sp, ny = p.y + vy * sp;
        ctx.strokeStyle = p.red ? 'rgba(252,25,32,.3)' : 'rgba(243,237,224,.12)';
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(nx, ny); ctx.stroke();
        p.x = nx; p.y = ny; p.age++;
        if (p.age > 260 || p.x < -20 || p.x > W + 20 || p.y < -20 || p.y > H + 20) parts[i] = Object.assign(mk(), { age: 0 });
      }
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  /* ---------------- Hero showreel: two store clips, slow crossfade ---------------- */
  {
    const reels = $$('.hero__media .reel');
    let cur = 0;
    reels.forEach((v, i) => v.addEventListener('ended', () => {
      const next = reels[(i + 1) % reels.length];
      next.currentTime = 0; next.play().catch(() => {});
      reels.forEach(r => r.classList.toggle('is-on', r === next));
      cur = (i + 1) % reels.length;
    }));
    if (reels.length === 1) reels[0].loop = true;
  }

  /* ---------------- Shorts rail (real CboysTV Shorts) ---------------- */
  const shorts = [
    ['lpB9vxvD1t4', '6 foot tall pit bike vs mud!', 5250420, 'Nov 23'],
    ['7l13FM44Hds', 'A 600HP Barbie Car', 831069, 'Nov 25'],
    ['B3wpz-kKaK8', 'Miata Skate Park!', 324636, 'Nov 18'],
    ['3yVDbOmNSOk', 'Almost that time of the year again', 118438, 'Nov 17'],
    ['SQDxx7ejVsk', '50 Foot Golf Cart jump!', 107824, 'Nov 21'],
    ['wOtsKvXtpcM', 'From replica to tribute', 86107, 'Nov 29'],
    ['5oW6a9283zE', 'Always torq your lug nuts', 68985, 'Nov 27'],
    ['fX9diuAYj2Y', 'Crotch Rocket', 53379, 'Dec 2'],
  ];
  const fmtViews = n => n >= 1e6 ? (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M' : n >= 1e3 ? Math.round(n / 1e3) + 'K' : String(n);
  $('.shorts__track').innerHTML = shorts.map(([id, t, v, d]) => `
    <button class="short" data-yt="${id}" data-short data-hover>
      <img src="https://i.ytimg.com/vi/${id}/maxresdefault.jpg" alt="" loading="lazy" />
      <span class="short__badge">Short</span>
      <div class="short__info"><span class="mono">${fmtViews(v)} views · ${d}</span><h3>${t}</h3></div>
    </button>`).join('');
  $$('.shorts__nav .round').forEach(b => b.addEventListener('click', () => {
    const rail = $('.shorts'), step = $('.short').offsetWidth + 16;
    rail.scrollBy({ left: +b.dataset.dir * step * 2, behavior: 'smooth' });
  }));

  /* ---------------- Cinema banner: bars open, timecode runs, clip plays only on screen ---------------- */
  {
    const cin = $('.cinema'), bg = $('.cinema__bg'), tc = $('.cinema .tc');
    let f = 0, on = false;
    new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      if (on) { cin.classList.add('in-view'); bg.play().catch(() => {}); } else bg.pause();
    }, { threshold: .25 }).observe($('.cinema__stage'));
    setInterval(() => {
      if (!on) return;
      f += 1;
      const fr = f % 24, s = Math.floor(f / 24), p = n => String(n).padStart(2, '0');
      tc.textContent = `00:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}:${p(fr)}`;
    }, 1000 / 24);
  }

  /* ---------------- Pop-up YouTube player that grows out of the clicked card ---------------- */
  {
    const pl = $('.player'), frame = $('.player__frame'), slot = $('.player__slot');
    let from = null;
    const target = vertical => {
      const vw = innerWidth, vh = innerHeight;
      if (vertical) { const w = Math.min(vw * .88, Math.min(vh * .82, 760) * 9 / 16), h = w * 16 / 9; return { left: (vw - w) / 2, top: (vh - h) / 2 + 20, width: w, height: h }; }
      const w = Math.min(vw * .9, 1280), h = w * 9 / 16, hh = Math.min(h, vh * .8), ww = hh * 16 / 9;
      return { left: (vw - ww) / 2, top: (vh - hh) / 2 + 20, width: ww, height: hh };
    };
    const place = r => Object.assign(frame.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
    const open = (id, el, vertical) => {
      const r = el.getBoundingClientRect(); from = { left: r.left, top: r.top, width: r.width, height: r.height };
      const to = target(vertical);
      place(to); frame.style.opacity = 1;
      // FLIP: start at the card, grow into place
      const sx = from.width / to.width, sy = from.height / to.height;
      frame.animate([
        { transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${sx}, ${sy})`, transformOrigin: '0 0', borderRadius: '14px' },
        { transform: 'none', transformOrigin: '0 0', borderRadius: '10px' },
      ], { duration: reduced ? 1 : 750, easing: 'cubic-bezier(.19,1,.22,1)' });
      slot.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1" title="CboysTV video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
      pl.classList.add('open'); pl.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };
    const close = () => {
      if (!pl.classList.contains('open')) return;
      slot.innerHTML = '';
      pl.classList.remove('open'); pl.setAttribute('aria-hidden', 'true');
      frame.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.94)' }], { duration: 300, easing: 'ease-in' }).onfinish = () => (frame.style.opacity = 0);
      document.body.style.overflow = '';
    };
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-yt]'); if (!b) return;
      e.preventDefault(); open(b.dataset.yt, b.closest('.short, .ep') || b, b.hasAttribute('data-short'));
    });
    $('.player__close').addEventListener('click', close);
    $('.player__scrim').addEventListener('click', close);
    addEventListener('keydown', e => e.key === 'Escape' && close());
    addEventListener('resize', () => pl.classList.contains('open') && place(target(frame.offsetHeight > frame.offsetWidth)));
  }

  /* image fallback so broken hotlinks don't look broken */
  document.addEventListener('error', e => {
    if (e.target.tagName === 'IMG' && !e.target.dataset.fb) {
      e.target.dataset.fb = 1;
      e.target.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect width="400" height="500" fill="#1e1e1e"/><text x="200" y="260" fill="#fc1920" font-family="Impact" font-size="64" text-anchor="middle">LWO</text></svg>');
    }
  }, true);
})();
