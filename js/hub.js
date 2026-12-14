/* Portfolio "hub" de David Santiago: intro, secciones animadas y páginas de proyecto.
   Sin frameworks: GSAP + ScrollTrigger + SplitText + Lenis (en vendor/). El contenido sale de js/datos.js. */
(function () {
  'use strict';

  const LANG = document.documentElement.lang === 'en' ? 'en' : 'es';
  const T = TEXTOS[LANG];
  const S = SITIO;
  const QUIETO = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TACTIL = matchMedia('(hover: none), (pointer: coarse)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const L = (o) => (o && (o[LANG] || o.es)) || '';
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const imgDe = (p) => (LANG === 'en' && p.imgEn) || p.img;
  const claseImg = (p) => (p.tipo === 'movil' ? 'alto' : p.tipo === 'figura' && /precios/.test(p.img) ? 'fit' : '');
  const estrecho = () => innerWidth < 641;

  gsap.registerPlugin(ScrollTrigger, SplitText);
  let fotoTimer = null, vistaAbierta = false;
  const FUENTES = document.fonts ? document.fonts.ready : Promise.resolve();
  if (QUIETO) document.documentElement.classList.add('quieto');

  /* ───────── Textos fijos ───────── */
  $$('[data-t]').forEach((n) => { const v = T[n.dataset.t]; if (typeof v === 'string') n.textContent = v; });
  const lengua = $('#lengua');
  lengua.textContent = T.otraLengua.etiqueta; lengua.href = T.otraLengua.href;
  lengua.hreflang = T.otraLengua.lang; lengua.lang = T.otraLengua.lang;

  /* ───────── Render de secciones ───────── */
  function render() {
    // Menú
    const ids = ['inicio', 'historia', 'aptitudes', 'proyectos', 'trayectoria', 'actividad', 'contacto'];
    $('#menu-lista').innerHTML = ids.map((id) => `<li><a href="#${id}" data-ir="${id}">${T.nav[id]}</a></li>`).join('');
    $('#menu-email').href = 'mailto:' + S.email; $('#menu-email').textContent = S.email;
    $('#menu-linkedin').href = S.linkedin; $('#menu-github').href = 'https://github.com/' + S.github;

    // Hero
    $('#anillo-txt').textContent = T.heroAnillo.repeat(2);
    const fotos = PROYECTOS.concat(WEBS.map((w) => ({ img: w.img, tipo: 'web', es: { alt: w.nombre }, en: { alt: w.nombre } })));
    $('#hero-fotos').innerHTML = fotos.map((p, i) =>
      `<img src="${imgDe(p)}" alt="" class="${claseImg(p)}${i === 0 ? ' activa' : ''}" ${i ? 'loading="lazy"' : ''} decoding="async"/>`).join('');
    const ult = PROYECTOS[0];
    $('#hero-ultimo').href = '#/p/' + ult.id;
    $('#hero-ultimo-nombre').textContent = L(ult).nombre;
    $('#hero-ultimo-tag').textContent = L(ult).kicker;

    // Historia
    $('#historia-pasos').innerHTML = HISTORIA.map(() => '<li></li>').join('');
    $('#historia-capitulos').innerHTML = HISTORIA.map((c, i) => `
      <div class="capitulo" data-i="${i}">
        <div class="cap-años" aria-hidden="true">${esc(c.años.replace('hoy', LANG === 'en' ? 'now' : 'hoy'))}</div>
        <div class="cap-texto">
          <p class="cap-num mono">0${i + 1} · ${esc(c.años.replace('hoy', LANG === 'en' ? 'now' : 'hoy'))}</p>
          <h3 class="cap-t">${esc(L(c).t)}</h3>
          <p class="cap-p">${esc(L(c).p)}</p>
        </div>
        <div class="cap-visual" aria-hidden="true">${dibujo(c.visual)}</div>
      </div>`).join('');

    // Aptitudes
    const grupos = Object.keys(GRUPOS);
    $('#aptitudes-grupos').innerHTML = `<button class="chip" data-g="" aria-pressed="true">${T.aptitudesTodas}</button>` +
      grupos.map((g) => `<button class="chip" data-g="${g}" aria-pressed="false">${L(GRUPOS[g])}</button>`).join('');
    $('#orbita').innerHTML = APTITUDES.map((a, i) => {
      if (a.txt) return `<span class="astro txt" data-g="${a.g}" data-n="${esc(a.txt)}" data-k="${i}">${esc(a.txt)}</span>`;
      const ic = ICONOS[a.i]; if (!ic) return '';
      return `<span class="astro" data-g="${a.g}" data-n="${esc(ic.t)}" data-k="${i}"><svg viewBox="0 0 24 24" role="img" aria-label="${esc(ic.t)}"><path fill="${colorVisible(ic.hex)}" d="${ic.p}"/></svg></span>`;
    }).join('');
    ponerListaAptitudes('');

    // Túnel de proyectos (proyectos + webs)
    const cartas = PROYECTOS.map((p) => ({ href: '#/p/' + p.id, img: imgDe(p), cls: claseImg(p), nombre: L(p).nombre, kicker: L(p).kicker, ext: false }))
      .concat(WEBS.map((w) => ({ href: w.url, img: w.img, cls: '', nombre: w.nombre, kicker: L(w), ext: true })));
    $('#tunel').innerHTML = cartas.map((c, i) => `
      <a class="carta" href="${c.href}" ${c.ext ? 'target="_blank" rel="noopener"' : ''} data-i="${i}">
        <div class="carta-img"><img src="${c.img}" alt="" class="${c.cls}" loading="lazy" decoding="async"/></div>
        <div class="carta-pie"><span class="carta-nombre">${esc(c.nombre)}</span><span class="carta-kicker mono">${esc(c.kicker)}</span></div>
      </a>`).join('');
    $('#indice-lista').innerHTML = PROYECTOS.map((p, i) => `
      <li><a href="#/p/${p.id}" data-img="${imgDe(p)}" data-cls="${claseImg(p)}">
        <span class="ind-num">0${i + 1}</span><span class="ind-nombre">${esc(L(p).nombre)}</span><span class="ind-tipo">${esc(L(p).kicker)}</span>
      </a></li>`).join('');

    // Muro de webs
    const tiras = PROYECTOS.map((p) => ({ img: imgDe(p), cls: claseImg(p) })).concat(WEBS.map((w) => ({ img: w.img, cls: '' })));
    const fila = (desp) => { const a = tiras.slice(desp).concat(tiras.slice(0, desp)); const dobles = a.concat(a); return `<div class="muro-fila">${dobles.map((t) => `<img src="${t.img}" alt="" class="${t.cls}" loading="lazy" decoding="async"/>`).join('')}</div>`; };
    $('#muro-filas').innerHTML = fila(0) + fila(3) + fila(5);
    $('#muro-enlaces').innerHTML = WEBS.map((w) => `<li><a href="${w.url}" target="_blank" rel="noopener"><strong>${esc(w.nombre)}</strong><span>${esc(L(w))}</span></a></li>`).join('');

    // Trayectoria
    $('#tray-lista').innerHTML = TRAYECTORIA.map((t) => `
      <li class="tray-item" data-tipo="${t.tipo}">
        <span class="tray-años">${esc(t.años.replace('hoy', LANG === 'en' ? 'now' : 'hoy').replace('mayo', LANG === 'en' ? 'May' : 'mayo').replace('Mayo', LANG === 'en' ? 'May' : 'Mayo'))}</span>
        <span class="tray-tipo mono">${t.tipo === 'exp' ? (LANG === 'en' ? 'Work' : 'Experiencia') : (LANG === 'en' ? 'Education' : 'Formación')}</span>
        <h3 class="tray-t">${esc(L(t).t)}</h3>
        <p class="tray-sub">${esc(L(t).sub)}</p>
        <ul>${L(t).p.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
        <span class="tray-lugar mono">${esc(t.lugar)}</span>
      </li>`).join('');
    $('#certs').innerHTML = CERTIFICADOS[LANG].map((c) => `<li>${esc(c)}</li>`).join('');

    // Actividad (se rellena con GitHub)
    $('#act-todo').href = 'https://github.com/' + S.github + '?tab=repositories';

    // Contacto y pie
    $('#c-email').href = 'mailto:' + S.email;
    $('#c-cv').href = S.cv;
    $('#contacto-datos').innerHTML = [
      `<li><a href="mailto:${S.email}">${S.email}</a></li>`,
      `<li><a href="${S.linkedin}" target="_blank" rel="noopener">LinkedIn</a></li>`,
      `<li><a href="https://github.com/${S.github}" target="_blank" rel="noopener">GitHub · ${S.github}</a></li>`,
      `<li><a href="tel:${S.telefono}">${LANG === 'en' ? '+34 ' : ''}${S.telefonoVisible}</a></li>`,
    ].join('');
    const iconosPie = PROYECTOS.map((p) => ({ img: p.icono || imgDe(p), cls: p.icono ? '' : claseImg(p) }))
      .concat(WEBS.map((w) => ({ img: w.img, cls: '' })), [{ img: S.foto, cls: '' }]);
    $('#pie-iconos').innerHTML = iconosPie.map((x, i) => `<span style="--i:${i}"><img src="${x.img}" alt="" class="${x.cls}" loading="lazy" decoding="async"/></span>`).join('');
    $('#pie-copy').textContent = '© ' + new Date().getFullYear() + ' ' + S.nombreCompleto;
  }

  // Los iconos negros (Next.js, GitHub, Vercel…) no se verían sobre negro
  function colorVisible(hex) {
    const n = parseInt(hex, 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    return lum < 0.28 ? '#efeae0' : '#' + hex;
  }

  /* Dibujos de cada capítulo de la historia */
  function dibujo(tipo) {
    if (tipo === 'olivo') {
      const hojas = [[120, 210, -30], [160, 180, 25], [200, 170, -40], [240, 150, 30], [280, 140, -35], [320, 128, 20], [360, 120, -30], [395, 112, 15], [180, 250, 40], [260, 205, 55], [340, 170, 50]];
      const olivas = [[205, 215], [228, 228], [300, 190], [318, 205], [370, 150]];
      return `<svg viewBox="0 0 480 360" class="svg-olivo">
        <path class="dib traza" d="M40 300 C 120 240, 200 200, 290 160 S 420 110, 450 100"/>
        <path class="dib traza" d="M170 222 C 190 250, 200 270, 196 300"/>
        <path class="dib traza" d="M300 160 C 320 190, 330 215, 326 240"/>
        ${hojas.map(([x, y, r]) => `<path class="dib-hoja traza" transform="rotate(${r} ${x} ${y})" d="M${x} ${y} q 26 -14 52 0 q -26 14 -52 0 Z M${x} ${y} L ${x + 52} ${y}"/>`).join('')}
        ${olivas.map(([x, y]) => `<ellipse class="dib-oliva brota" cx="${x}" cy="${y + 14}" rx="10" ry="13"/>`).join('')}
      </svg>`;
    }
    if (tipo === 'circuito') {
      const pistas = ['M40 80 H160 V150 H280', 'M40 180 H120 V240 H300 V300', 'M440 60 V120 H340 V150 H280', 'M440 260 H360 V200 H300', 'M200 40 V100 H250 V150', 'M80 300 H180 V240'];
      const nodos = [[160, 80], [280, 150], [120, 180], [300, 300], [340, 120], [360, 260], [250, 100], [180, 300], [40, 80], [40, 180], [440, 60], [440, 260], [200, 40], [80, 300]];
      return `<svg viewBox="0 0 480 340" class="svg-circuito">
        <rect class="dib traza" x="230" y="150" width="120" height="90" rx="6"/>
        <text x="290" y="200" text-anchor="middle" fill="#9a968d" font-family="JetBrains Mono, monospace" font-size="12" letter-spacing="2">MCU</text>
        ${pistas.map((d) => `<path class="dib traza" d="${d}"/>`).join('')}
        ${nodos.map(([x, y]) => `<circle class="dib-nodo brota" cx="${x}" cy="${y}" r="6"/>`).join('')}
        ${pistas.slice(0, 4).map((d, i) => `<circle class="dib-pulso pulso" r="3.5"><animateMotion dur="${2.4 + i * .5}s" repeatCount="indefinite" path="${d}"/></circle>`).join('')}
      </svg>`;
    }
    if (tipo === 'webs') {
      const w = WEBS;
      return `<div class="collage">
        <figure style="width:62%;aspect-ratio:16/10;left:2%;top:8%;rotate:-5deg"><img src="${w[0].img}" alt="" loading="lazy"/></figure>
        <figure style="width:58%;aspect-ratio:16/10;right:0;top:30%;rotate:4deg"><img src="${w[1].img}" alt="" loading="lazy"/></figure>
        <figure style="width:54%;aspect-ratio:16/10;left:14%;bottom:4%;rotate:-2deg"><img src="${w[2].img}" alt="" loading="lazy"/></figure>
      </div>`;
    }
    const pe = PROYECTOS.find((p) => p.id === 'eat-em'), pr = PROYECTOS.find((p) => p.id === 'run-in-out'), pa = PROYECTOS[0];
    return `<div class="collage">
      <figure style="width:66%;aspect-ratio:5/3;left:0;top:30%;rotate:-3deg"><img src="${pa.img}" alt="" loading="lazy"/></figure>
      <figure class="c-movil" style="width:30%;aspect-ratio:600/1298;right:24%;top:0;rotate:5deg"><img src="${pe.img}" alt="" loading="lazy"/></figure>
      <figure class="c-movil" style="width:28%;aspect-ratio:600/1298;right:0;top:16%;rotate:-4deg"><img src="${pr.img}" alt="" loading="lazy"/></figure>
    </div>`;
  }

  function ponerListaAptitudes(g) {
    const sel = APTITUDES.filter((a) => !g || a.g === g).map((a) => a.txt || (ICONOS[a.i] && ICONOS[a.i].t)).filter(Boolean);
    $('#aptitudes-lista').textContent = sel.join(' · ');
  }

  render();

  /* ───────── Lenis (scroll suave) ───────── */
  let lenis = null;
  if (!QUIETO) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const irA = (dest) => {
    const n = typeof dest === 'string' ? document.getElementById(dest) : dest; if (!n) return;
    if (lenis) lenis.scrollTo(n, { offset: 0, duration: 1.4 }); else n.scrollIntoView();
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const h = a.getAttribute('href');
    if (h.startsWith('#/')) return; // rutas de proyecto
    const id = h.slice(1); if (!id || !document.getElementById(id)) return;
    e.preventDefault(); cerrarMenu(); if (vistaAbierta) cerrarVista(); irA(id);
    history.replaceState(null, '', location.pathname + location.search);
  });

  /* ───────── Intro: caleidoscopio ───────── */
  const html = document.documentElement;
  const conIntro = html.classList.contains('con-intro');
  const main = $('#contenido');
  if (conIntro) { main.inert = true; $('#barra').inert = true; $('#pie').inert = true; if (lenis) lenis.stop(); intro(); }
  else FUENTES.then(() => entradaHero(0.2));

  function intro() {
    const cv = $('#kaleido'), ctx = cv.getContext('2d');
    const fuentes = [WEBS[0].img, PROYECTOS[1].img, WEBS[2].img, PROYECTOS[0].img, WEBS[1].img, PROYECTOS[2].img];
    const tex = [];
    let W = 0, H = 0, R = 0, dpr = 1, vivo = true, vel = 0, t0 = performance.now();
    const seg = TACTIL ? 8 : 12;
    let anillos = [];

    function medir() {
      dpr = Math.min(window.devicePixelRatio || 1, TACTIL ? 1 : 1.5);
      W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr;
      R = Math.hypot(W, H) / 2 + 40;
    }
    function cargar(src) {
      return new Promise((ok) => {
        const im = new Image(); im.decoding = 'async'; im.src = src;
        im.onload = () => { // recorte cuadrado a 512 px para dibujar rápido
          const c = document.createElement('canvas'); c.width = c.height = 512;
          const s = Math.min(im.width, im.height), x = (im.width - s) / 2, y = (im.height - s) / 3;
          c.getContext('2d').drawImage(im, x, y, s, s, 0, 0, 512, 512); ok(c);
        };
        im.onerror = () => ok(null);
      });
    }
    function sembrar() {
      const paso = Math.max(W, H) * 0.16; anillos = [];
      for (let r = R; r > 0; r -= paso) anillos.push({ r, k: anillos.length % tex.length, giro: Math.random() * 6, dir: anillos.length % 2 ? 1 : -1 });
    }
    function cuña(img, r, rot, despl) {
      const a = (Math.PI * 2) / seg;
      for (let k = 0; k < seg; k++) {
        ctx.save(); ctx.rotate(rot + k * a); if (k % 2) ctx.scale(1, -1);
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, -a / 2 - 0.004, a / 2 + 0.004); ctx.closePath(); ctx.clip();
        const tam = r * 0.95; ctx.drawImage(img, r * 0.08 - despl % (tam * 0.2), -tam / 2, tam, tam);
        ctx.restore();
      }
    }
    function cuadro(ahora) {
      if (!vivo) return;
      const dt = Math.min(0.05, (ahora - t0) / 1000); t0 = ahora;
      vel *= 0.93;
      const crece = (Math.max(W, H) * 0.035 + vel) * dt;
      const paso = Math.max(W, H) * 0.16;
      anillos.forEach((a) => { a.r += crece * (0.6 + a.r / R); a.giro += a.dir * dt * (0.05 + Math.abs(vel) * 0.0004); });
      anillos = anillos.filter((a) => a.r < R * 1.15);
      const menor = anillos[anillos.length - 1];
      if (!menor || menor.r > paso * 0.9) anillos.push({ r: 4, k: ((menor ? menor.k : 0) + 1) % tex.length, giro: Math.random() * 6, dir: menor ? -menor.dir : 1 });
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#0b0b0c'; ctx.fillRect(0, 0, W, H);
      ctx.translate(W / 2, H / 2);
      for (const a of anillos) {
        ctx.save(); ctx.beginPath(); ctx.arc(0, 0, a.r, 0, Math.PI * 2); ctx.clip();
        cuña(tex[a.k], a.r, a.giro, ahora * 0.01);
        const g = ctx.createRadialGradient(0, 0, a.r * 0.82, 0, 0, a.r); // borde suave entre anillos
        g.addColorStop(0, 'rgba(11,11,12,0)'); g.addColorStop(1, 'rgba(11,11,12,.55)');
        ctx.fillStyle = g; ctx.fillRect(-a.r, -a.r, a.r * 2, a.r * 2);
        ctx.restore();
      }
      requestAnimationFrame(cuadro);
    }
    const empujar = (d) => { vel = Math.max(-300, Math.min(900, vel + d)); };
    addEventListener('wheel', (e) => { if (vivo) empujar(Math.abs(e.deltaY) * 1.4); }, { passive: true });
    let ty = null;
    addEventListener('touchmove', (e) => { if (!vivo) return; const y = e.touches[0].clientY; if (ty !== null) empujar(Math.abs(ty - y) * 3); ty = y; }, { passive: true });
    addEventListener('touchend', () => { ty = null; });
    addEventListener('resize', () => { if (vivo) { medir(); } });

    medir();
    Promise.all(fuentes.map(cargar)).then((l) => {
      l.forEach((c) => c && tex.push(c));
      if (!tex.length) return;
      sembrar(); cv.classList.add('listo'); requestAnimationFrame((t) => { t0 = t; cuadro(t); });
    });

    // Entrada del disco
    const disco = $('.intro-disco');
    gsap.from(disco, { scale: 0.6, opacity: 0, duration: 1.6, ease: 'expo.out' });
    gsap.from('.intro-nombre span, .intro-sub, .intro-entrar, .intro-pista', { y: 24, opacity: 0, stagger: 0.1, duration: 1, delay: 0.4, ease: 'expo.out' });
    setTimeout(() => $('#entrar').focus({ preventScroll: true }), 300);

    let fuera = false;
    function salir(rapido) {
      if (fuera) return; fuera = true;
      try { sessionStorage.setItem('intro-vista', '1'); } catch (e) {}
      const d = disco.getBoundingClientRect().width;
      const esc = (Math.hypot(innerWidth, innerHeight) / d) * 1.2;
      const tl = gsap.timeline({ onComplete: fin });
      tl.to('.intro-nombre, .intro-sub, .intro-entrar, .intro-pista, .intro-saltar', { opacity: 0, y: -10, duration: rapido ? 0.2 : 0.45, stagger: 0.03 })
        .to(disco, { scale: esc, duration: rapido ? 0.6 : 1.3, ease: 'expo.inOut' }, '<0.15')
        .to(cv, { opacity: 0, duration: 0.6 }, '<0.4');
      entradaHero(rapido ? 0.5 : 1.15);
    }
    function fin() {
      vivo = false; html.classList.remove('con-intro');
      main.inert = false; $('#barra').inert = false; $('#pie').inert = false;
      gsap.set([disco, '.intro-nombre, .intro-sub, .intro-entrar, .intro-pista, .intro-saltar', cv], { clearProps: 'all' });
      if (lenis) lenis.start();
      ScrollTrigger.refresh();
      $('#contenido').focus({ preventScroll: true });
    }
    $('#entrar').addEventListener('click', () => salir(false));
    $('#saltar').addEventListener('click', () => salir(true));
    addEventListener('keydown', (e) => { if (!fuera && e.key === 'Escape') salir(true); });
  }

  $('#pie-intro').addEventListener('click', () => {
    try { sessionStorage.removeItem('intro-vista'); } catch (e) {}
    location.href = location.pathname;
  });

  /* ───────── Hero ───────── */
  function entradaHero(retraso) {
    const nombre = new SplitText('#hero-nombre span', { type: 'chars', charsClass: 'ch' });
    if (QUIETO) { arrancarFotos(); return; }
    gsap.set('#hero-nombre span', { overflow: 'hidden' });
    const tl = gsap.timeline({ delay: retraso });
    tl.from(nombre.chars, { yPercent: 105, duration: 1.2, ease: 'expo.out', stagger: 0.035 })
      .from('#hero-circulo', { scale: 0.4, opacity: 0, rotate: -40, duration: 1.6, ease: 'expo.out' }, 0.1)
      .from('.hero-disponible, .hero-linea > *, .hero-ultimo > *', { y: 20, opacity: 0, stagger: 0.07, duration: 0.9, ease: 'expo.out' }, 0.5)
      .from('.hero-bajar', { opacity: 0, duration: 0.8 }, 1);
    tl.call(arrancarFotos, null, 0.8);

    // Al bajar: el círculo crece y el nombre se abre
    gsap.timeline({ scrollTrigger: { trigger: '#inicio', start: 'top top', end: 'bottom top', scrub: true } })
      .to('#hero-circulo', { scale: 1.35, rotate: 25, ease: 'none' }, 0)
      .to('#hero-nombre .l1', { xPercent: -18, ease: 'none' }, 0)
      .to('#hero-nombre .l2', { xPercent: 14, ease: 'none' }, 0)
      .to('.hero-pie, .hero-disponible', { opacity: 0, y: -30, ease: 'none' }, 0);
  }
  function arrancarFotos() {
    const imgs = $$('#hero-fotos img'); let i = 0;
    if (imgs.length < 2 || fotoTimer) return;
    fotoTimer = setInterval(() => {
      if (document.hidden) return;
      const prev = imgs[i]; i = (i + 1) % imgs.length; const sig = imgs[i];
      sig.parentNode.appendChild(sig);
      if (QUIETO) { prev.classList.remove('activa'); sig.classList.add('activa'); return; }
      gsap.fromTo(sig, { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)', duration: 1.3, ease: 'expo.inOut',
        onStart: () => sig.classList.add('activa'), onComplete: () => prev.classList.remove('activa') });
      gsap.fromTo(sig, { scale: 1.25 }, { scale: 1, duration: 1.8, ease: 'expo.out' });
    }, 2800);
  }

  /* GitHub en directo: último push y tarjetas de actividad */
  const COLORES = { Python: '#3572A5', TypeScript: '#3178c6', JavaScript: '#f1e05a', PHP: '#4F5D95', 'Jupyter Notebook': '#DA5B0B', HTML: '#e34c26', CSS: '#563d7c', Blade: '#f7523f' };
  function haceCuanto(fecha) {
    const s = Math.max(0, (Date.now() - new Date(fecha)) / 1000);
    const pasos = [['a', 31536000], ['mes', 2592000], ['d', 86400], ['h', 3600], ['m', 60], ['s', 1]];
    for (const [u, seg] of pasos) { const n = Math.floor(s / seg); if (n >= 1) return T.hace(n, T.unidades[u][n === 1 ? 0 : 1]); }
    return T.ahora;
  }
  function pintarActividad(repos, reserva) {
    $('#act-lista').innerHTML = repos.slice(0, 3).map((r) => `
      <li><a href="${r.html_url}" target="_blank" rel="noopener" style="--c:${COLORES[r.language] || '#8f99ff'}">
        <span class="act-cuando mono">${r.pushed_at ? haceCuanto(r.pushed_at) : 'GitHub'}</span>
        <span class="act-nombre">${esc(r.name)}</span>
        <span class="act-desc">${esc(r.description || '')}</span>
        <span class="act-lengua"><i></i>${esc(r.language || '—')}</span>
      </a></li>`).join('') + (reserva ? `<li class="sr">${T.sinGithub}</li>` : '');
  }
  $('#hero-github').textContent = T.githubCargando;
  fetch(`https://api.github.com/users/${S.github}/repos?sort=pushed&per_page=10`, { headers: { Accept: 'application/vnd.github+json' } })
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((repos) => {
      repos = repos.filter((r) => !r.fork && !r.private);
      if (!repos.length) throw 0;
      $('#hero-github').textContent = T.githubUltimo(repos[0].name, haceCuanto(repos[0].pushed_at));
      pintarActividad(repos, false);
    })
    .catch(() => { $('#hero-github').textContent = ''; pintarActividad(REPOS_RESERVA, true); });

  /* ───────── Historia: capítulos fijados con el scroll ───────── */
  const capitulos = $$('.capitulo');
  const pasos = $$('#historia-pasos li');
  capitulos.forEach((c) => {
    const p = $('.cap-p', c);
    p.innerHTML = p.textContent.split(' ').map((w) => `<span class="w">${esc(w)}</span>`).join(' ');
  });
  function prepararTrazos(c) {
    $$('.traza', c).forEach((t) => { const l = t.getTotalLength ? t.getTotalLength() : 300; t.style.strokeDasharray = l; t.style.strokeDashoffset = l; });
  }
  if (QUIETO) {
    html.classList.add('historia-plana');
    $$('.cap-p .w').forEach((w) => w.classList.add('on'));
  } else {
    capitulos.forEach(prepararTrazos);
    gsap.set(capitulos, { autoAlpha: 0 });
    const tl = gsap.timeline({ scrollTrigger: { trigger: '#historia-pin', start: 'top top', end: () => '+=' + innerHeight * HISTORIA.length * 1.1, pin: true, scrub: 0.6, anticipatePin: 1,
      onUpdate: (st) => { const k = Math.min(HISTORIA.length - 1, Math.floor(st.progress * HISTORIA.length)); pasos.forEach((p, j) => p.classList.toggle('activo', j === k)); } } });
    capitulos.forEach((c, i) => {
      const palabras = $$('.cap-p .w', c), trazos = $$('.traza', c), brotes = $$('.brota', c), figs = $$('.collage figure', c);
      const t = i * 4;
      if (i === 0) gsap.set(c, { autoAlpha: 1 }); else tl.to(c, { autoAlpha: 1, duration: 0.4 }, t);
      tl.from($('.cap-años', c), { xPercent: 12, duration: 4, ease: 'none' }, t);
      if (i > 0) tl.from($$('.cap-num, .cap-t', c), { y: 60, opacity: 0, stagger: 0.15, duration: 0.6, ease: 'power3.out' }, t);
      tl.to(palabras, { className: 'w on', stagger: 1.8 / palabras.length, duration: 0.01 }, t + 0.4);
      if (trazos.length) tl.to(trazos, { strokeDashoffset: 0, stagger: 0.08, duration: 1.4, ease: 'power1.inOut' }, t + 0.2);
      if (brotes.length) tl.from(brotes, { scale: 0, transformOrigin: '50% 50%', stagger: 0.06, duration: 0.4, ease: 'back.out(2)' }, t + 1.2);
      if (figs.length) tl.from(figs, { y: 160, opacity: 0, rotate: (k) => (k % 2 ? 14 : -14), stagger: 0.25, duration: 1.1, ease: 'power3.out' }, t + 0.2);
      if (i < capitulos.length - 1) tl.to(c, { autoAlpha: 0, y: -40, duration: 0.5 }, t + 3.5);
    });
  }

  /* ───────── Aptitudes: órbita ───────── */
  const astros = $$('.astro');
  const centroOrb = $('#orbita');
  let anguloOrb = 0, orbitaViva = false, grupoAct = '';
  const anillo = (k, n) => (k % 3 === 0 ? 0 : k % 3 === 1 ? 1 : 2);
  function colocarAstros() {
    const w = centroOrb.clientWidth, h = centroOrb.clientHeight;
    const radios = radiosOrbita(w, h);
    const porAnillo = [[], [], []];
    astros.forEach((a, k) => porAnillo[anillo(k)].push(a));
    porAnillo.forEach((lista, r) => lista.forEach((a, j) => {
      const base = (j / lista.length) * Math.PI * 2 + r * 0.4;
      const dir = r === 1 ? -1 : 1, vel = [1, 0.7, 0.5][r];
      const ang = base + dir * anguloOrb * vel;
      const [rx, ry] = radios[r];
      a.style.transform = `translate(${w / 2 + Math.cos(ang) * rx}px, ${h / 2 + Math.sin(ang) * ry}px)`;
    }));
  }
  // Tres elipses: más anchas en escritorio, más altas en el móvil
  function radiosOrbita(w, h) {
    if (estrecho()) return [[w * 0.40, h * 0.30], [w * 0.47, h * 0.38], [w * 0.54, h * 0.46]];
    const b = Math.min(w * 0.42, 620);
    return [[b * 0.78, h * 0.36], [b * 1.0, h * 0.44], [b * 1.2, h * 0.53]];
  }
  function dibujarAnillos() {
    const w = centroOrb.clientWidth, h = centroOrb.clientHeight;
    $$('.orbita-anillo', centroOrb).forEach((n, i) => { const [rx, ry] = radiosOrbita(w, h)[i]; n.style.width = rx * 2 + 'px'; n.style.height = ry * 2 + 'px'; });
  }
  centroOrb.insertAdjacentHTML('afterbegin', '<i class="orbita-anillo"></i><i class="orbita-anillo"></i><i class="orbita-anillo"></i>');
  dibujarAnillos(); colocarAstros();
  addEventListener('resize', () => { dibujarAnillos(); colocarAstros(); });
  if (!QUIETO) {
    ScrollTrigger.create({ trigger: '#aptitudes', start: 'top bottom', end: 'bottom top', onToggle: (st) => { orbitaViva = st.isActive; } });
    let pausa = false;
    centroOrb.addEventListener('pointerover', (e) => { if (e.target.closest('.astro')) pausa = true; });
    centroOrb.addEventListener('pointerout', (e) => { if (e.target.closest('.astro')) pausa = false; });
    gsap.ticker.add((t, dt) => { if (orbitaViva && !pausa && !vistaAbierta) { anguloOrb += dt * 0.00012; colocarAstros(); } });
    gsap.from('.aptitudes-centro > *', { scrollTrigger: { trigger: '#aptitudes', start: 'top 60%' }, y: 40, opacity: 0, stagger: 0.1, duration: 1, ease: 'expo.out' });
    gsap.from($$('.astro > svg, .astro.txt'), { scrollTrigger: { trigger: '#aptitudes', start: 'top 70%' }, opacity: 0, stagger: { each: 0.02, from: 'random' }, duration: 0.9, ease: 'power2.out' });
    gsap.from('.orbita-anillo', { scrollTrigger: { trigger: '#aptitudes', start: 'top 70%' }, opacity: 0, duration: 1.4, stagger: 0.15 });
  }
  const etiqueta = $('#aptitudes-nombre');
  centroOrb.addEventListener('pointermove', (e) => {
    const a = e.target.closest('.astro');
    if (!a) { etiqueta.classList.remove('visible'); return; }
    etiqueta.textContent = a.dataset.n; etiqueta.classList.add('visible');
    etiqueta.style.transform = `translate(${e.clientX + 16}px, ${e.clientY + 18}px)`;
  });
  centroOrb.addEventListener('pointerleave', () => etiqueta.classList.remove('visible'));
  $('#aptitudes-grupos').addEventListener('click', (e) => {
    const b = e.target.closest('.chip'); if (!b) return;
    grupoAct = b.dataset.g;
    $$('#aptitudes-grupos .chip').forEach((c) => c.setAttribute('aria-pressed', String(c === b)));
    astros.forEach((a) => { const on = !grupoAct || a.dataset.g === grupoAct; a.classList.toggle('apagado', !on); a.classList.toggle('foco', !!grupoAct && on); });
    ponerListaAptitudes(grupoAct);
  });

  /* ───────── Proyectos: túnel en profundidad ───────── */
  const cartas = $$('.carta');
  const SEP = 900;
  const posCarta = (i) => {
    const lado = [[-0.26, -0.12], [0.24, 0.1], [-0.2, 0.16], [0.27, -0.14], [-0.28, 0.04], [0.2, -0.02], [-0.1, 0.12]][i % 7];
    return { x: lado[0] * innerWidth * (estrecho() ? 0.5 : 1), y: lado[1] * innerHeight };
  };
  function colocarTunel(p) {
    const total = (cartas.length + 0.6) * SEP + 2300;
    const cam = p * total;
    cartas.forEach((c, i) => {
      const z = -(i + 1) * SEP - 2300 + cam;
      const { x, y } = posCarta(i);
      const op = z < -3600 ? 0 : z < -2600 ? (z + 3600) / 1000 : z > 500 ? Math.max(0, 1 - (z - 500) / 300) : 1;
      c.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, ${z}px)`;
      c.style.opacity = op.toFixed(3);
      c.style.pointerEvents = op > 0.6 && z < 450 ? 'auto' : 'none';
      c.style.visibility = op <= 0.01 ? 'hidden' : 'visible';
    });
    const cab = $('#tunel-cabeza');
    const o = Math.max(0, 1 - p * 9);
    cab.style.opacity = o.toFixed(3); cab.style.transform = `scale(${1 + p * 3})`; cab.style.visibility = o <= 0.01 ? 'hidden' : 'visible';
    $('#tunel-progreso').style.transform = `scaleX(${p})`;
  }
  if (QUIETO) {
    html.classList.add('tunel-plano');
  } else {
    colocarTunel(0);
    ScrollTrigger.create({ trigger: '#tunel-pin', start: 'top top', end: () => '+=' + (cartas.length + 1) * innerHeight * 0.75, pin: true, scrub: 0.8, anticipatePin: 1,
      onUpdate: (st) => colocarTunel(st.progress) });
    addEventListener('resize', () => colocarTunel(0));
  }
  // Índice: la imagen sigue al ratón
  const vistaPrev = $('#indice-vista');
  if (!TACTIL) {
    const mx = gsap.quickTo(vistaPrev, 'x', { duration: 0.5, ease: 'power3' }), my = gsap.quickTo(vistaPrev, 'y', { duration: 0.5, ease: 'power3' });
    $$('#indice-lista a').forEach((a) => {
      a.addEventListener('pointerenter', () => { vistaPrev.innerHTML = `<img src="${a.dataset.img}" alt="" class="${a.dataset.cls}"/>`; vistaPrev.classList.add('visible'); });
      a.addEventListener('pointerleave', () => vistaPrev.classList.remove('visible'));
    });
    addEventListener('pointermove', (e) => { mx(e.clientX); my(e.clientY); });
  }

  /* ───────── Trayectoria horizontal ───────── */
  const pista = $('#tray-lista');
  if (QUIETO || estrecho()) {
    html.classList.add('tray-plana');
  } else {
    const distancia = () => Math.max(0, pista.scrollWidth - innerWidth);
    gsap.to(pista, { x: () => -distancia(), ease: 'none',
      scrollTrigger: { trigger: '#tray-pin', start: 'top top', end: () => '+=' + distancia(), pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: (st) => { $('#tray-progreso').style.transform = `scaleX(${st.progress})`; } } });
  }

  /* ───────── Entradas al llegar a cada sección (una vez) ───────── */
  if (!QUIETO) {
    const titulos = $$('.titulo, .titulo-m').filter((t) => !t.closest('.aptitudes-centro'));
    FUENTES.then(() => titulos.forEach((t) => {
      const st = new SplitText(t, { type: 'words,chars', charsClass: 'ch', wordsClass: 'pal' });
      gsap.set(t, { overflow: 'hidden', paddingBottom: '0.05em' });
      gsap.from(st.chars, { scrollTrigger: { trigger: t, start: 'top 85%' }, yPercent: 110, stagger: 0.025, duration: 1, ease: 'expo.out' });
    }));
    FUENTES.then(() => {
    const ct = new SplitText('#contacto-titulo', { type: 'chars', charsClass: 'char' });
    gsap.from(ct.chars, { scrollTrigger: { trigger: '#contacto', start: 'top 70%' }, yPercent: 60, rotate: (i) => (i % 2 ? 12 : -12), opacity: 0, stagger: 0.04, duration: 1.1, ease: 'expo.out' });
    // las letras de "¿Hablamos?" se apartan del ratón
    if (!TACTIL) {
      const tit = $('#contacto-titulo');
      tit.addEventListener('pointermove', (e) => {
        ct.chars.forEach((ch) => {
          const r = ch.getBoundingClientRect(); const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
          const d = Math.hypot(dx, dy), f = Math.max(0, 1 - d / 260);
          gsap.to(ch, { y: -f * 30, duration: 0.5, ease: 'power3' });
        });
      });
      tit.addEventListener('pointerleave', () => gsap.to(ct.chars, { y: 0, duration: 0.8, ease: 'elastic.out(1, .4)' }));
    }
    });
    gsap.from('.muro-carta', { scrollTrigger: { trigger: '#webs', start: 'top 60%' }, y: 80, opacity: 0, scale: 0.94, duration: 1.2, ease: 'expo.out' });
    gsap.from('.muro-filas', { scrollTrigger: { trigger: '#webs', start: 'top bottom', end: 'bottom top', scrub: true }, xPercent: -6, ease: 'none' });
  }

  /* ───────── Botones imán y cursor ───────── */
  if (!TACTIL && !QUIETO) {
    $$('.iman').forEach((b) => {
      const qx = gsap.quickTo(b, 'x', { duration: 0.6, ease: 'elastic.out(1, .4)' }), qy = gsap.quickTo(b, 'y', { duration: 0.6, ease: 'elastic.out(1, .4)' });
      b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); qx((e.clientX - r.left - r.width / 2) * 0.3); qy((e.clientY - r.top - r.height / 2) * 0.4); });
      b.addEventListener('pointerleave', () => { qx(0); qy(0); });
    });
    const cur = $('#cursor'), txt = $('.cursor-txt', cur);
    const cx = gsap.quickTo(cur, 'x', { duration: 0.25, ease: 'power3' }), cy = gsap.quickTo(cur, 'y', { duration: 0.25, ease: 'power3' });
    addEventListener('pointermove', (e) => { cx(e.clientX); cy(e.clientY); cur.classList.add('visible'); }, { passive: true });
    document.addEventListener('pointerleave', () => cur.classList.remove('visible'));
    document.addEventListener('pointerover', (e) => {
      const carta = e.target.closest('.carta, #hero-circulo');
      const enlace = e.target.closest('a, button, .astro');
      cur.classList.toggle('texto', !!carta);
      cur.classList.toggle('grande', !carta && !!enlace);
      txt.textContent = carta ? T.abrir : '';
    });
    $('#hero-circulo').addEventListener('click', () => abrirRuta(PROYECTOS[0].id, true));
  }

  /* ───────── Menú ───────── */
  const menu = $('#menu'), btnMenu = $('#abrir-menu');
  let menuAbierto = false;
  function abrirMenu() {
    menuAbierto = true; menu.hidden = false; btnMenu.setAttribute('aria-expanded', 'true');
    $('.sr', btnMenu).textContent = T.cerrar; if (lenis) lenis.stop();
    if (QUIETO) { gsap.set(menu, { clipPath: 'circle(150% at 50% 40px)' }); }
    else {
      gsap.fromTo(menu, { clipPath: 'circle(0% at 50% 40px)' }, { clipPath: 'circle(150% at 50% 40px)', duration: 0.9, ease: 'expo.inOut' });
      gsap.from('.menu-lista a', { yPercent: 100, opacity: 0, stagger: 0.05, duration: 0.8, delay: 0.25, ease: 'expo.out' });
    }
    $('.menu-lista a').focus();
  }
  function cerrarMenu() {
    if (!menuAbierto) return; menuAbierto = false; btnMenu.setAttribute('aria-expanded', 'false');
    $('.sr', btnMenu).textContent = T.menu; if (lenis && !vistaAbierta) lenis.start();
    if (QUIETO) { menu.hidden = true; return; }
    gsap.to(menu, { clipPath: 'circle(0% at 50% 40px)', duration: 0.6, ease: 'expo.inOut', onComplete: () => { menu.hidden = true; } });
  }
  btnMenu.addEventListener('click', () => (menuAbierto ? cerrarMenu() : abrirMenu()));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (menuAbierto) { cerrarMenu(); btnMenu.focus(); } else if (vistaAbierta) location.hash = ''; } });

  /* ───────── Páginas de proyecto (#/p/<id>) ───────── */
  const vista = $('#vista'), cortina = $('#cortina');
  let ultimoClick = { x: innerWidth / 2, y: innerHeight / 2 }, scrollAntes = 0;
  addEventListener('pointerdown', (e) => { ultimoClick = { x: e.clientX, y: e.clientY }; }, { passive: true });

  function htmlVista(p) {
    const t = L(p), i = PROYECTOS.indexOf(p), sig = PROYECTOS[(i + 1) % PROYECTOS.length];
    const visual = p.tipo === 'movil'
      ? `<div class="v-movil"><img src="${imgDe(p)}" alt="${esc(t.alt)}" width="${p.w}" height="${p.h}"/></div>`
      : `<div class="v-figura"><img src="${imgDe(p)}" alt="${esc(t.alt)}" width="${p.w}" height="${p.h}"/></div>`;
    return `
      <div class="v-barra">
        <a class="v-volver" href="#proyectos" data-volver>← ${T.volver}</a>
        <span class="v-cuenta mono">0${i + 1} / 0${PROYECTOS.length}</span>
      </div>
      <header class="v-hero">
        <div>
          <p class="v-kicker mono">${p.icono ? `<img src="${p.icono}" alt=""/>` : ''}${esc(t.kicker)}</p>
          <h1 class="v-nombre" id="vista-nombre">${esc(t.nombre)}</h1>
          <p class="v-tagline">${esc(t.tagline)}</p>
          <p class="v-desc">${esc(t.desc)}</p>
          <div class="v-botones">
            <a class="boton boton-luz" href="${p.demo}" target="_blank" rel="noopener">${esc(t.demoTxt)} ↗</a>
            <a class="boton" href="${p.codigo}" target="_blank" rel="noopener">${LANG === 'en' ? 'Code' : 'Código'} ↗</a>
          </div>
        </div>
        <div class="v-visual">${visual}</div>
      </header>
      <section class="v-seccion"><h2 class="mono">${LANG === 'en' ? 'What it does' : 'Qué hace'}</h2>
        <div class="v-puntos">${t.puntos.map(([h, d], k) => `<div class="v-punto"><b>0${k + 1}</b><h3>${esc(h)}</h3><p>${esc(d)}</p></div>`).join('')}</div>
      </section>
      <section class="v-seccion"><h2 class="mono">${LANG === 'en' ? 'In numbers' : 'En cifras'}</h2>
        <div class="v-cifras">${t.cifras.map(([n, d]) => `<div class="v-cifra"><strong data-cifra="${esc(n)}">${esc(n)}</strong><span>${esc(d)}</span></div>`).join('')}</div>
      </section>
      ${t.ia ? `<section class="v-seccion"><h2 class="mono">${T.comoIA}</h2><dl class="v-ia">${t.ia.map(([k, d]) => `<div><dt>${esc(k)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl></section>` : ''}
      <section class="v-seccion"><h2 class="mono">${T.stack}</h2><div class="v-stack">${p.stack.map((s) => `<span>${esc(s)}</span>`).join('')}</div></section>
      <a class="v-siguiente" href="#/p/${sig.id}" style="--c:${sig.color}"><span class="mono">${T.siguiente}</span><strong>${esc(L(sig).nombre)} →</strong></a>`;
  }

  function contarCifras() {
    if (QUIETO) return;
    $$('[data-cifra]', vista).forEach((n) => {
      const txt = n.dataset.cifra, m = txt.match(/[\d.,]+/); if (!m) return;
      const crudo = m[0], usaComa = LANG === 'es';
      const valor = parseFloat(usaComa ? crudo.replace(/\./g, '').replace(',', '.') : crudo.replace(/,/g, ''));
      if (!isFinite(valor)) return;
      const dec = (crudo.split(usaComa ? ',' : '.')[1] || '').length;
      const o = { v: 0 };
      gsap.to(o, { v: valor, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: n, scroller: vista, start: 'top 90%' },
        onUpdate: () => { n.textContent = txt.replace(crudo, o.v.toLocaleString(LANG === 'es' ? 'es-ES' : 'en-GB', { minimumFractionDigits: dec, maximumFractionDigits: dec })); } });
    });
  }

  function animarVista() {
    if (QUIETO) return;
    const st = new SplitText($('.v-nombre', vista), { type: 'words,chars', charsClass: 'ch', wordsClass: 'pal' });
    gsap.set('.v-nombre', { overflow: 'hidden' });
    gsap.timeline({ delay: 0.15 })
      .from(st.chars, { yPercent: 110, stagger: 0.03, duration: 1.1, ease: 'expo.out' })
      .from('.v-kicker, .v-tagline, .v-desc, .v-botones', { y: 30, opacity: 0, stagger: 0.08, duration: 0.9, ease: 'expo.out' }, 0.2)
      .from('.v-visual > *', { y: 80, opacity: 0, rotate: 4, duration: 1.3, ease: 'expo.out' }, 0.1);
    $$('.v-seccion', vista).forEach((s) => gsap.from($$('.v-punto, .v-cifra, .v-ia > div, .v-stack span', s), {
      scrollTrigger: { trigger: s, scroller: vista, start: 'top 80%' }, y: 40, opacity: 0, stagger: 0.06, duration: 0.9, ease: 'expo.out' }));
  }

  function transicion(color, medio, fin) {
    if (QUIETO) { medio(); fin && fin(); return; }
    const { x, y } = ultimoClick;
    gsap.set(cortina, { background: color, clipPath: `circle(0% at ${x}px ${y}px)` });
    gsap.timeline()
      .to(cortina, { clipPath: `circle(150% at ${x}px ${y}px)`, duration: 0.75, ease: 'expo.inOut' })
      .call(medio)
      .to(cortina, { clipPath: `circle(0% at 50% 50%)`, duration: 0.75, ease: 'expo.inOut', delay: 0.05 })
      .call(() => fin && fin());
  }

  function abrirVista(p) {
    const yaAbierta = vistaAbierta;
    transicion(p.color, () => {
      if (!yaAbierta) scrollAntes = scrollY;
      ScrollTrigger.getAll().filter((s) => s.scroller === vista).forEach((s) => s.kill());
      vista.innerHTML = htmlVista(p); vista.style.setProperty('--c', p.color);
      vista.hidden = false; vista.scrollTop = 0; vistaAbierta = true;
      main.inert = true; $('#pie').inert = true; if (lenis) lenis.stop();
      document.title = L(p).nombre + ' — David Santiago';
      vista.focus({ preventScroll: true });
      animarVista(); contarCifras(); ScrollTrigger.refresh();
    });
  }
  function cerrarVista() {
    if (!vistaAbierta) return;
    transicion('#0b0b0c', () => {
      ScrollTrigger.getAll().filter((s) => s.scroller === vista).forEach((s) => s.kill());
      vista.hidden = true; vista.innerHTML = ''; vistaAbierta = false;
      main.inert = false; $('#pie').inert = false; if (lenis) lenis.start();
      document.title = TITULO;
      if (lenis) lenis.scrollTo(scrollAntes, { immediate: true }); else scrollTo(0, scrollAntes);
      const a = $('#proyectos'); a && a.focus && $('#indice-lista a') && $('#indice-lista a').focus({ preventScroll: true });
    });
  }
  const TITULO = document.title;
  function ruta() {
    const m = location.hash.match(/^#\/p\/([\w-]+)/);
    const p = m && PROYECTOS.find((x) => x.id === m[1]);
    if (p) abrirVista(p); else cerrarVista();
  }
  function abrirRuta(id) { location.hash = '#/p/' + id; }
  vista.addEventListener('click', (e) => {
    const v = e.target.closest('[data-volver]');
    if (v) { e.preventDefault(); e.stopPropagation(); history.pushState(null, '', location.pathname + location.search); cerrarVista(); }
  });
  addEventListener('hashchange', ruta);
  if (location.hash.startsWith('#/p/')) { const m = location.hash.match(/^#\/p\/([\w-]+)/); const p = m && PROYECTOS.find((x) => x.id === m[1]); if (p) { ultimoClick = { x: innerWidth / 2, y: innerHeight / 2 }; abrirVista(p); } }

  // Recalcula todo cuando cargan las fuentes e imágenes
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
