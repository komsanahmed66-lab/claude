{
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const body = document.body;
  const DATA = Object.assign({ films: [], f33: [], zamSwatches: [], zamMore: [], hhk: [], quiz: [] }, window.MW_WORK);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasGsap = !!(window.gsap && window.ScrollTrigger);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* ---------------- content ---------------- */
  const media = (it, lazy = true) => it.video
    ? `<video src="${esc(it.video)}" poster="${esc(it.src)}" muted loop playsinline autoplay preload="metadata" aria-label="${esc(it.alt)}"></video>`
    : `<img src="${esc(it.src)}" width="${+it.w || 1600}" height="${+it.h || 900}" alt="${esc(it.alt)}"${lazy ? ' loading="lazy"' : ''} decoding="async">`;

  const F = DATA.f33.length, Z = DATA.zamMore.length, ZS = DATA.zamSwatches.length;
  const LB = [
    ...DATA.f33.map((it) => ({ ...it, brand: 'FTHIRTYTHREE' })),
    ...DATA.zamMore.map((it) => ({ ...it, brand: 'ZAM Studios' })),
    ...DATA.zamSwatches.map((it) => ({ ...it, brand: 'ZAM Studios', place: it.name, note: 'Colourway' })),
    ...DATA.hhk.map((it) => ({ ...it, brand: 'HHK Perfumes' }))
  ];

  $('#reelTrack').insertAdjacentHTML('beforeend', DATA.f33.map((it, i) => `
    <li class="card card--${i % 3}">
      <figure>
        <button class="card__btn" data-lb="${i}" data-cursor="View" aria-label="Open ${esc(it.place)}: ${esc(it.note)}">
          <div class="card__media">${media(it, false)}</div>
        </button>
        <figcaption><span>${esc(it.place)}</span><span class="mono">${esc(it.note)}</span></figcaption>
      </figure>
    </li>`).join(''));

  $('#zamRow').innerHTML = DATA.zamMore.map((it, j) => `
    <li data-reveal>
      <figure>
        <button class="zam__media" data-lb="${F + j}" data-cursor="View" aria-label="Open ${esc(it.note)}">${media(it)}</button>
        <figcaption><span>${esc(it.place)}</span><span class="mono">${esc(it.note)}</span></figcaption>
      </figure>
    </li>`).join('');

  const HN = DATA.hhk.length, pad2 = (n) => String(n).padStart(2, '0');
  const hhkStack = $('#hhkStack');
  if (hhkStack) hhkStack.innerHTML = DATA.hhk.map((it, k) => `
    <li class="hhk__card" style="--i:${k}">
      <button class="hhk__btn" style="--fx:${esc(it.fx || '50%')}" data-lb="${F + Z + ZS + k}" data-cursor="View" aria-label="Open ${esc(it.place)}: ${esc(it.note)}">
        ${media(it)}
        <span class="hhk__cap"><span class="mono">${pad2(k + 1)} / ${pad2(HN)}</span><span class="hhk__name">${esc(it.place)}</span><span class="mono">${esc(it.note)}</span></span>
        <span class="hhk__dim" aria-hidden="true"></span>
      </button>
    </li>`).join('');

  const FILMS = DATA.films;
  const filmHTML = (f, i) => `
    <article class="film"${f.id ? ` id="film-${esc(f.id)}"` : ''} data-reveal>
      <div class="film__frame">
        <video class="film__prev" muted loop playsinline preload="none" poster="${esc(f.poster)}" data-src="${esc(f.preview)}" aria-hidden="true" tabindex="-1"></video>
        <div class="film__shade" aria-hidden="true"></div>
        ${f.concept ? '<span class="film__chip mono" aria-hidden="true"><i></i>Spotlight · Concept</span>' : ''}
        <button class="film__hit" data-film="${i}" data-cursor="Play" aria-label="Play ${esc(f.title)} with sound, ${esc(f.length)}">
          <span class="film__pill"><i aria-hidden="true">▶</i>Play with sound</span>
        </button>
      </div>
      <div class="film__info">
        <p class="mono">${f.concept ? 'Concept for ' : ''}${esc(f.client)} · ${esc(f.kind)} · ${esc(f.length)}</p>
        <h4 class="film__title">${esc(f.title)}</h4>
      </div>
    </article>`;
  // client films first; concept films go to the Spotlight, keeping their index for the player
  const filmList = $('#filmList'), spotList = $('#spotList');
  if (filmList) filmList.innerHTML = FILMS.map((f, i) => (f.concept && spotList ? '' : filmHTML(f, i))).join('');
  if (spotList) spotList.innerHTML = FILMS.map((f, i) => (f.concept ? filmHTML(f, i) : '')).join('');
  const spot = $('#spotlight');
  if (spot && !FILMS.some((f) => f.concept)) spot.hidden = true;

  /* ---------------- smooth scroll ---------------- */
  let lenis = null;
  // smooth wheel scrolling is for mouse and trackpad only; touch screens keep the phone's own native scroll
  if (window.Lenis && !reduced && fine) {
    lenis = new window.Lenis({ lerp: 0.085, smoothWheel: true });
    if (hasGsap) {
      lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add((t) => lenis.raf(t * 1000));
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
    lenis.stop();
  }

  /* ---------------- menu ---------------- */
  const burger = $('#burger'), menu = $('#menu');
  const openMenu = () => { menu.hidden = false; burger.setAttribute('aria-expanded', 'true'); burger.setAttribute('aria-label', 'Close menu'); if (lenis) lenis.stop(); };
  const closeMenu = () => {
    if (menu.hidden) return;
    menu.hidden = true; burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Open menu');
    if (lenis) lenis.start();
  };
  burger.addEventListener('click', () => (menu.hidden ? openMenu() : closeMenu()));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    const target = id === '#top' ? 0 : (id.length > 1 ? document.getElementById(id.slice(1)) : null);
    if (target === null) return;
    e.preventDefault();
    closeMenu();
    // layout position, ignoring the reveal's slide-in transform
    const docTop = (el) => { let y = 0; for (let n = el; n; n = n.offsetParent) y += n.offsetTop; return y; };
    let top = null;
    if (target && target.parentElement && target.parentElement.classList.contains('pin-spacer')) {
      // a pinned section (the reel) is reached through its spacer, so it lands exactly where the pin starts
      top = docTop(target.parentElement);
    } else if (target && target.classList.contains('film')) {
      // a film lands centred on screen
      const fr = $('.film__frame', target);
      top = docTop(fr) - Math.max(72, (window.innerHeight - fr.offsetHeight) / 2);
    }
    if (top !== null) {
      if (lenis) lenis.scrollTo(top, { duration: 1.6 });
      else window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
    } else if (lenis) lenis.scrollTo(target, { duration: 1.6 });
    else if (target === 0) window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    else target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  });

  /* ---------------- signature ---------------- */
  const sigTpl = $('#sigPaths');
  $$('svg.sig').forEach((svg) => { const g = sigTpl.cloneNode(true); g.removeAttribute('id'); svg.replaceChildren(g); });
  function drawSig(svg, delay = 0) {
    if (!svg || svg.dataset.drawn) return;
    svg.dataset.drawn = '1';
    let t = delay;
    $$('path', svg).forEach((p) => {
      const L = p.getTotalLength();
      p.style.strokeDasharray = String(L);
      p.style.strokeDashoffset = reduced || !p.animate ? '0' : String(L);
      if (reduced || !p.animate) return;
      const dur = Math.max(0.55, L / 560);
      p.animate([{ strokeDashoffset: String(L) }, { strokeDashoffset: '0' }],
        { duration: dur * 1000, delay: t * 1000, easing: 'cubic-bezier(.55,.08,.3,1)', fill: 'forwards' });
      t += dur + 0.05;
    });
  }
  const sigIO = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (en.isIntersecting) { sigIO.unobserve(en.target); drawSig(en.target, 0.2); }
  }), { threshold: 0.5 });
  $$('.sig--about, .sig--foot').forEach((s) => sigIO.observe(s));

  /* ---------------- spotlight ---------------- */
  if (spot) {
    if (reduced) spot.classList.add('is-lit');
    else {
      const spotIO = new IntersectionObserver((ents) => ents.forEach((en) => {
        if (en.isIntersecting) { spot.classList.add('is-lit'); spotIO.disconnect(); }
      }), { threshold: 0.25 });
      spotIO.observe($('.spot__head', spot));
    }
  }

  /* ---------------- reveals ---------------- */
  $$('[data-reveal]').forEach((el) => {
    const sibs = [...el.parentElement.children].filter((c) => c.hasAttribute('data-reveal'));
    el.style.setProperty('--d', `${sibs.indexOf(el) * 0.09}s`);
  });
  const revIO = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); revIO.unobserve(en.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('[data-reveal]').forEach((el) => revIO.observe(el));

  /* ---------------- FTHIRTYTHREE reel ---------------- */
  const vp = $('#reelViewport'), reelBar = $('#reelBar');
  vp.addEventListener('scroll', () => {
    if (root.classList.contains('pin')) return;
    const m = vp.scrollWidth - vp.clientWidth;
    reelBar.style.width = `${m > 0 ? (vp.scrollLeft / m) * 100 : 0}%`;
  }, { passive: true });
  const stepReel = (dir) => {
    const card = $('.card', vp);
    const w = card ? card.getBoundingClientRect().width + 16 : vp.clientWidth * 0.8;
    vp.scrollBy({ left: dir * w, behavior: reduced ? 'auto' : 'smooth' });
  };
  $('#reelPrev').addEventListener('click', () => stepReel(-1));
  $('#reelNext').addEventListener('click', () => stepReel(1));
  vp.addEventListener('keydown', (e) => {
    if (root.classList.contains('pin')) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); stepReel(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); stepReel(-1); }
  });

  if (hasGsap) {
    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);
    // the phone's address bar showing/hiding should not re-measure the pinned reel mid-scroll
    ScrollTrigger.config({ ignoreMobileResize: true });
    // films open up from a rounded inset to full bleed as they scroll in
    if (!reduced) $$('.film__frame').forEach((fr) => {
      gsap.fromTo(fr, { clipPath: 'inset(8% 7% 8% 7% round 18px)' }, {
        clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none',
        scrollTrigger: { trigger: fr, start: 'top bottom', end: 'center 58%', scrub: true }
      });
      gsap.fromTo($('.film__prev', fr), { scale: 1.16 }, {
        scale: 1, ease: 'none', scrollTrigger: { trigger: fr, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });
    const mm = gsap.matchMedia();
    // scrolling down slides the reel sideways on every screen size, phones included
    mm.add('(min-width: 0px)', () => {
      root.classList.add('pin');
      const track = $('#reelTrack'), reel = $('#reel');
      const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const tween = gsap.to(track, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: reel, start: 'top top', end: () => `+=${dist()}`,
          pin: true, scrub: reduced ? true : 0.8, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: (st) => { reelBar.style.width = `${st.progress * 100}%`; }
        }
      });
      if (!reduced) {
        $$('.card__media img', track).forEach((im) => gsap.fromTo(im, { xPercent: -5 }, {
          xPercent: 5, ease: 'none',
          scrollTrigger: { trigger: im.closest('.card'), containerAnimation: tween, start: 'left right', end: 'right left', scrub: true }
        }));
      }
      return () => { root.classList.remove('pin'); };
    });
    window.addEventListener('load', () => ScrollTrigger.refresh());
  }

  /* ---------------- HHK stack ---------------- */
  // each frame sinks and darkens as the next one slides over it; position: sticky does the stacking
  const hhkCards = $$('.hhk__card'), hhkBtns = hhkCards.map((c) => $('.hhk__btn', c)), hhkDims = hhkCards.map((c) => $('.hhk__dim', c));
  if (hhkCards.length > 1 && !reduced) {
    let ticking = false, tops = [];
    const measure = () => { tops = hhkCards.map((c) => parseFloat(getComputedStyle(c).top) || 0); };
    const stackFx = () => {
      ticking = false;
      const vh = window.innerHeight;
      const p = hhkCards.map((c, j) => clamp((vh - c.getBoundingClientRect().top) / Math.max(1, vh - tops[j])));
      for (let k = 0; k < hhkCards.length - 1; k++) {
        let cover = 0;
        for (let j = k + 1; j < p.length; j++) cover += p[j];
        if (cover === 0 && !hhkBtns[k].style.transform) continue;
        hhkBtns[k].style.transform = cover ? `scale(${(1 - Math.min(cover, 3) * 0.045).toFixed(4)})` : '';
        hhkDims[k].style.opacity = (Math.min(cover, 1.4) * 0.45).toFixed(3);
      }
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(stackFx); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => { measure(); onScroll(); });
    measure(); stackFx();
  }

  /* ---------------- ZAM colourways ---------------- */
  const sw = $('#swatches'), zamMain = $('#zamMain'), zamImg = $('#zamImg');
  let zamI = 0;
  sw.innerHTML = DATA.zamSwatches.map((s, i) => `<button class="swatch" role="radio" aria-checked="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-i="${i}" style="--c:${esc(s.color)}">${esc(s.name)}</button>`).join('');
  if (DATA.zamSwatches[0]) { zamImg.alt = DATA.zamSwatches[0].alt; zamMain.dataset.lb = String(F + Z); }
  DATA.zamSwatches.forEach((s) => { const im = new Image(); im.src = s.src; });
  function setSwatch(i) {
    if (i === zamI) return;
    zamI = i;
    $$('.swatch', sw).forEach((b, k) => { b.setAttribute('aria-checked', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
    const s = DATA.zamSwatches[i];
    zamMain.dataset.lb = String(F + Z + i);
    const go = () => {
      zamImg.classList.add('is-swap');
      setTimeout(() => { zamImg.src = s.src; zamImg.alt = s.alt; zamImg.classList.remove('is-swap'); }, reduced ? 0 : 220);
    };
    const pre = new Image(); pre.onload = go; pre.onerror = go; pre.src = s.src;
  }
  sw.addEventListener('click', (e) => { const b = e.target.closest('.swatch'); if (b) setSwatch(+b.dataset.i); });
  sw.addEventListener('keydown', (e) => {
    const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!k) return;
    e.preventDefault();
    const n = DATA.zamSwatches.length, i = (zamI + k + n) % n;
    setSwatch(i); $$('.swatch', sw)[i].focus();
  });

  /* ---------------- films ---------------- */
  const player = $('#player'), pVid = $('#playerVideo'), pCap = $('#playerCap');
  const previews = $$('.film__prev');
  const playSafe = (v) => { const pr = v.play(); if (pr && pr.catch) pr.catch(() => {}); };
  const prevIO = new IntersectionObserver((ents) => ents.forEach((en) => {
    const v = en.target;
    v.dataset.vis = en.isIntersecting ? '1' : '';
    if (en.isIntersecting) {
      if (!v.getAttribute('src')) v.src = v.dataset.src;
      if (!player.open) playSafe(v);
    } else v.pause();
  }), { threshold: 0.2 });
  if (!reduced) previews.forEach((v) => prevIO.observe(v));

  function playFilm(i) {
    const f = FILMS[i];
    if (!f) return;
    previews.forEach((v) => v.pause());
    pVid.poster = f.poster;
    pVid.src = f.src;
    pVid.setAttribute('aria-label', f.alt);
    pCap.textContent = `${f.concept ? 'Concept for ' : ''}${f.client} — ${f.title} · ${f.kind}`;
    if (player.showModal) player.showModal(); else player.setAttribute('open', '');
    if (lenis) lenis.stop();
    playSafe(pVid);
  }
  function closeFilm() { if (player.close) player.close(); else player.removeAttribute('open'); afterFilm(); }
  function afterFilm() {
    pVid.pause(); pVid.removeAttribute('src'); pVid.load();
    if (lenis) lenis.start();
    if (!reduced) previews.forEach((v) => { if (v.dataset.vis) playSafe(v); });
  }
  player.addEventListener('close', afterFilm);
  $('#playerClose').addEventListener('click', closeFilm);
  player.addEventListener('click', (e) => { if (e.target === player) closeFilm(); });
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-film]'); if (b) playFilm(+b.dataset.film); });

  /* ---------------- Real or AI? ---------------- */
  const Q = DATA.quiz.filter((i) => DATA.f33[i]);
  let qi = 0, right = 0, answered = false;
  const qFrame = $('#quizFrame'), qImg = $('#quizImg'), qMsg = $('#quizMsg'), qNext = $('#quizNext');
  function showQ() {
    const it = DATA.f33[Q[qi]];
    qImg.src = it.src; qImg.alt = `Frame to judge: ${it.alt}`;
    qFrame.classList.remove('is-revealed', 'is-scanning');
    $('#quizVerdict').hidden = true;
    $('#quizRound').textContent = `Frame ${qi + 1} of ${Q.length}`;
    qMsg.textContent = '';
    $$('#quizBtns .btn').forEach((b) => { b.disabled = false; });
    qNext.hidden = true; answered = false;
  }
  function answer(g) {
    if (answered) return;
    answered = true;
    if (g === 'ai') right += 1;
    $$('#quizBtns .btn').forEach((b) => { b.disabled = true; });
    qFrame.classList.add('is-scanning');
    setTimeout(() => {
      qFrame.classList.add('is-revealed');
      $('#quizBig').textContent = g === 'real' ? 'Fooled you.' : 'Sharp eye.';
      $('#quizVerdict').hidden = false;
      const last = qi === Q.length - 1;
      qMsg.textContent = last
        ? `You called ${right} of ${Q.length}. Every frame on this page is AI — imagine what that does for your brand.`
        : g === 'real'
          ? 'It never happened. No set, no camera — every pixel was generated.'
          : "Right, it's AI. But it took you a second, didn't it?";
      qNext.hidden = false;
      qNext.textContent = last ? 'Play again ↺' : 'Next frame →';
      qNext.focus({ preventScroll: true });
    }, reduced ? 0 : 750);
  }
  $('#quizBtns').addEventListener('click', (e) => { const b = e.target.closest('[data-guess]'); if (b) answer(b.dataset.guess); });
  qNext.addEventListener('click', () => {
    if (qi === Q.length - 1) { qi = 0; right = 0; } else qi += 1;
    showQ();
  });
  if (Q.length) showQ();

  /* ---------------- lightbox ---------------- */
  const lb = $('#lb'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
  let lbI = 0;
  function lbShow(i) {
    lbI = (i + LB.length) % LB.length;
    const it = LB[lbI];
    lbImg.src = it.src; lbImg.alt = it.alt;
    lbCap.textContent = `${it.brand} — ${it.place} · ${it.note}   (${lbI + 1} of ${LB.length})`;
  }
  function lbOpen(i) {
    lbShow(i);
    if (lb.showModal) lb.showModal(); else lb.setAttribute('open', '');
    if (lenis) lenis.stop();
  }
  const lbClose = () => { if (lb.close) lb.close(); else { lb.removeAttribute('open'); if (lenis) lenis.start(); } };
  lb.addEventListener('close', () => { if (lenis) lenis.start(); });
  $('#lbClose').addEventListener('click', lbClose);
  $('#lbPrev').addEventListener('click', () => lbShow(lbI - 1));
  $('#lbNext').addEventListener('click', () => lbShow(lbI + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) lbClose(); });
  lb.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') lbShow(lbI - 1);
    if (e.key === 'ArrowRight') lbShow(lbI + 1);
  });
  let sx0 = null;
  lb.addEventListener('pointerdown', (e) => { sx0 = e.clientX; });
  lb.addEventListener('pointerup', (e) => {
    if (sx0 === null) return;
    const dx = e.clientX - sx0; sx0 = null;
    if (Math.abs(dx) > 60) lbShow(lbI + (dx < 0 ? 1 : -1));
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-lb]');
    if (b && LB.length) { e.preventDefault(); lbOpen(+b.dataset.lb); }
  });

  /* ---------------- cursor + magnetic ---------------- */
  if (fine) {
    root.classList.add('has-cursor');
    const cur = $('.cursor'), dot = $('.cursor__dot'), ring = $('.cursor__ring'), lbl = $('.cursor__label');
    let mx = -100, my = -100, rx = -100, ry = -100;
    window.addEventListener('pointermove', (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate3d(${mx}px,${my}px,0)`;
    }, { passive: true });
    const loop = () => {
      rx += (mx - rx) * 0.2; ry += (my - ry) * 0.2;
      ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
    document.addEventListener('pointerover', (e) => {
      const lab = e.target.closest('[data-cursor]');
      const link = e.target.closest('a, button, .svc__row');
      const lensZone = e.target.closest('[data-cursor-mode="lens"]');
      cur.classList.toggle('is-label', !!lab);
      cur.classList.toggle('is-link', !lab && !!link);
      cur.classList.toggle('is-lens', !lab && !link && !!lensZone);
      if (lab) lbl.textContent = lab.dataset.cursor;
    });
    document.documentElement.addEventListener('mouseleave', () => { cur.style.opacity = '0'; });
    document.documentElement.addEventListener('mouseenter', () => { cur.style.opacity = '1'; });

    if (!reduced) {
      $$('.magnetic').forEach((el) => {
        el.addEventListener('pointermove', (e) => {
          const r = el.getBoundingClientRect();
          el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
        });
        el.addEventListener('pointerleave', () => { el.style.transform = ''; });
      });
    }
  }

  /* ---------------- marquee ---------------- */
  const mq = $('#marquee');
  mq.innerHTML += mq.innerHTML;
  $$(':scope > *', mq).slice(mq.children.length / 2).forEach((n) => n.setAttribute('aria-hidden', 'true'));
  let mqX = 0, mqDir = -1, lastSY = window.scrollY;
  const mqLoop = () => {
    const y = window.scrollY, v = y - lastSY;
    lastSY = y;
    if (v) mqDir = v > 0 ? -1 : 1;
    if (!reduced) {
      mqX += mqDir * (0.6 + Math.min(Math.abs(v) * 0.35, 14));
      const half = mq.scrollWidth / 2;
      if (half > 0) { if (mqX <= -half) mqX += half; if (mqX > 0) mqX -= half; }
      mq.style.transform = `translate3d(${mqX}px,0,0)`;
    }
    requestAnimationFrame(mqLoop);
  };
  requestAnimationFrame(mqLoop);

  /* ---------------- scroll-driven bits ---------------- */
  const hero = $('#hero'), heroMono = $('.hero__mono'), heroCopy = $('.hero__copy'), sigHero = $('#sigHero');
  const nav = $('#nav');
  const manifesto = $('#manifesto');
  const aboutImg = $('#aboutImg');
  let lens = null;

  function splitWords(el) {
    const out = [];
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.append(part); return; }
            const s = document.createElement('span'); s.className = 'w'; s.textContent = part;
            frag.append(s); out.push(s);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(el);
    return out;
  }
  const words = reduced ? [] : splitWords(manifesto);

  let lastY = window.scrollY, ticking = false;
  function onScroll() {
    ticking = false;
    const y = window.scrollY, vh = window.innerHeight;
    if (y > lastY + 6 && y > 240 && menu.hidden) nav.classList.add('is-hidden');
    else if (y < lastY - 6) nav.classList.remove('is-hidden');
    nav.classList.toggle('is-solid', y > vh * 0.85);
    lastY = y;

    const hp = clamp(y / (hero.offsetHeight || vh));
    if (lens) lens.setScroll(hp);
    if (!reduced) heroMono.style.transform = `translate3d(0, ${(hp * 22).toFixed(2)}%, 0)`;
    const fade = hp > 0 ? String(clamp(1 - hp * 2.2)) : '';
    heroCopy.style.opacity = fade; sigHero.style.opacity = fade;

    if (words.length) {
      const r = manifesto.getBoundingClientRect();
      const lit = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35)) * (words.length + 3);
      words.forEach((w, i) => w.style.setProperty('--o', (0.14 + 0.86 * clamp(lit - i)).toFixed(3)));
    }
    if (aboutImg && !reduced) {
      const r = aboutImg.parentElement.getBoundingClientRect();
      const t = clamp((r.top + r.height / 2 - vh / 2) / vh, -1, 1);
      aboutImg.style.transform = `translate3d(0, ${(-7.5 - t * 7).toFixed(2)}%, 0)`;
    }
  }
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------------- loader -> hero ---------------- */
  const PROMPT = 'portrait of an AI artist at night, white linen shirt, warm bar lights, 85mm, hyper-real';
  const heroImg = $('#heroImg');
  const imgReady = heroImg.complete && heroImg.naturalWidth
    ? Promise.resolve()
    : new Promise((res) => { heroImg.addEventListener('load', res, { once: true }); heroImg.addEventListener('error', res, { once: true }); });
  const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready.catch(() => {}) : Promise.resolve();
  let assetsLoaded = false;
  Promise.all([imgReady, fontsReady]).then(() => {
    assetsLoaded = true;
    try {
      if (window.MWLens && heroImg.naturalWidth) lens = window.MWLens.init({ hero, canvas: $('#heroGl'), img: heroImg, reduced });
    } catch (err) { console.warn('[lens]', err); lens = null; }
    if (lens && finished) lens.startIntro();
  });

  let finished = false;
  function finish() {
    if (finished) return;
    finished = true;
    const loader = $('#loader');
    loader.classList.add('is-done');
    body.classList.remove('is-loading');
    if (lenis) lenis.start();
    if (lens) lens.startIntro();
    hero.classList.add('is-ready');
    setTimeout(() => hero.classList.add('is-settled'), 3200);
    drawSig(sigHero, reduced ? 0 : 1.9);
    onScroll();
    setTimeout(() => loader.remove(), 1500);
  }

  (function runLoader() {
    const pEl = $('#ldPrompt'), pct = $('#ldPct'), step = $('#ldStep'), bar = $('#ldBar');
    $('#ldSeed').textContent = `seed ${Math.floor(1e6 + Math.random() * 9e6)}`;
    const MIN = reduced ? 300 : 2700, t0 = performance.now();
    let shown = 0;
    const tick = (t) => {
      if (finished) return;
      const target = Math.min(clamp((t - t0) / MIN), assetsLoaded ? 1 : 0.9) * 100;
      shown += (target - shown) * 0.12;
      if (target === 100 && shown > 99.4) shown = 100;
      const v = Math.floor(shown);
      pct.textContent = String(v);
      bar.style.width = `${shown}%`;
      step.textContent = `Denoising · step ${Math.round(v / 2)} of 50`;
      pEl.textContent = PROMPT.slice(0, Math.floor(clamp((t - t0) / (MIN * 0.75)) * PROMPT.length));
      if (shown >= 100) { setTimeout(finish, reduced ? 0 : 280); return; }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    setTimeout(finish, 9000);
  })();
}
