/* Navegación, scroll narrativo, ecosistema, amplificación, timeline e inversión */
(() => {
  const { $, $$, ic, prod, foto, quieto, dur } = U, P = D.prendas;
  gsap.registerPlugin(ScrollTrigger);
  const suave = quieto ? 'auto' : 'smooth';
  let concepto = null;
  const ir = id => { const e = document.getElementById(id); scrollTo({ top: id === 'concepto' && concepto ? concepto.start + 1 : e.getBoundingClientRect().top + scrollY + (id === 'portada' ? 0 : 1), behavior: suave }); };

  /* Contenido generado */
  $('#verbos').innerHTML = D.verbos.map(([v, t, i]) => `<button class="verbo" aria-expanded="false" aria-label="${v}"><img src="${foto(i)}" alt="" loading="lazy"><b aria-hidden="true">${[...v].map(c => `<i>${c}</i>`).join('')}</b><span><em>${t}</em></span></button>`).join('');
  $('#escenas').innerHTML = D.escenas.map(([n, i, f, p, pos], k) => `<div class="escena" style="z-index:${k}"><img src="${foto(f)}" alt="" style="object-position:${pos}"><img class="p" src="${prod(p)}" alt="${P[p][1]} ${P[p][0]}"><p class="cinta et">${n}<small>${P[p][1]} ${P[p][0]}</small></p></div>`).join('');
  $('#chips').innerHTML = D.escenas.map(([n, i], k) => `<button data-i="${k}" aria-pressed="${!k}">${ic(i)}${n}</button>`).join('');
  $('#ecoBg').innerHTML = D.estaciones.map(e => `<img src="${foto(e.bg)}" alt="" loading="lazy">`).join('');
  $('#estaciones').innerHTML = D.estaciones.map((e, k) => `<article class="est" data-in><button aria-expanded="false" aria-label="${e.nom}: ${e.v.toLowerCase()}. Ver territorio creativo"><span class="tag"><img src="assets/logos/${e.logo}" alt="${e.nom}"></span><figure class="foto"><img src="${foto(e.img)}" alt="" loading="lazy"></figure><span class="t2" style="display:block">${e.v}</span></button>
    <p class="d">${e.d}</p><div class="m"><div><ul>${e.t.map(t => `<li>${t}</li>`).join('')}</ul><button class="btn s" data-ir="${e.id}">${e.b}${ic('arrow-right')}</button></div></div></article>`).join('');

  /* Verbos del reto */
  const vb = $$('.verbo');
  const abrir = v => vb.forEach(x => { const on = x === v; x.classList.toggle('on', on); x.setAttribute('aria-expanded', on); });
  vb.forEach(v => { v.addEventListener('click', () => abrir(v.classList.contains('on') && !matchMedia('(hover:hover)').matches ? null : v)); v.addEventListener('pointerenter', e => e.pointerType === 'mouse' && abrir(v)); v.addEventListener('focus', () => v.matches(':focus-visible') && abrir(v)); });

  /* Estaciones del ecosistema */
  const es = $$('.est');
  es.forEach((e, k) => $('button', e).addEventListener('click', () => {
    const on = !e.classList.contains('on');
    es.forEach((x, n) => { x.classList.toggle('on', on && n === k); $('button', x).setAttribute('aria-expanded', on && n === k); $$('#ecoBg img')[n].classList.toggle('on', on && n === k); });
    $('#estaciones').classList.toggle('sel', on); setTimeout(() => ScrollTrigger.refresh(), 650);
  }));
  document.addEventListener('click', e => { const b = e.target.closest('[data-ir]'); if (b) ir(b.dataset.ir); });

  /* Menú brújula */
  const paradas = $$('[data-nav]'), nav = $('.nav'), nb = $('#navB');
  $('#navL').innerHTML = paradas.map(s => `<li><a href="#${s.id}">${s.dataset.nav}</a></li>`).join('');
  const menu = v => { nav.classList.toggle('ab', v); nb.setAttribute('aria-expanded', v); };
  nb.addEventListener('click', () => menu(!nav.classList.contains('ab')));
  $('#navL').addEventListener('click', e => { const a = e.target.closest('a'); if (a) { e.preventDefault(); menu(false); ir(a.hash.slice(1)); } });
  document.addEventListener('click', e => { if (!nav.contains(e.target)) menu(false); });
  let pend = false;
  const pos = () => {
    pend = false; const y = innerHeight * .45; let a = paradas[0];
    paradas.forEach(s => { if (s.getBoundingClientRect().top <= y) a = s; });
    $('#navT').textContent = a.dataset.nav; $$('#navL a').forEach(l => { const on = l.hash === '#' + a.id; l.classList.toggle('on', on); on ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current'); });
    $('#navAguja').setAttribute('transform', `rotate(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight) * 720})`);
  };
  addEventListener('scroll', () => { if (!pend) { pend = true; requestAnimationFrame(pos); } }, { passive: true }); pos();

  /* Teclado de presentación: flechas izquierda y derecha saltan de sección */
  const secc = $$('main>section');
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { menu(false); return; }
    if (!['ArrowRight', 'ArrowLeft'].includes(e.key) || e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('[role=tablist],.nav')) return;
    const tops = secc.map(s => s.id === 'concepto' && concepto ? concepto.start : s.getBoundingClientRect().top + scrollY);
    const i = e.key === 'ArrowRight' ? tops.findIndex(t => t > scrollY + 20) : tops.findLastIndex(t => t < scrollY - 20);
    if (i >= 0) { e.preventDefault(); ir(secc[i].id); }
  });

  /* Transición: se despliega el mapa, se traza la ruta y comienza la expedición */
  const T = $('#transicion'); let viajando = false;
  const viaje = dest => {
    if (viajando) return; if (quieto) return ir(dest);
    viajando = true; const h = $$('i', T);
    gsap.timeline({ onComplete: () => { viajando = false; } })
      .set(T, { visibility: 'visible' }).set('#rutaMask', { strokeDashoffset: 1 })
      .fromTo(h, { rotateY: i => i % 2 ? 90 : -90, opacity: 0, transformOrigin: i => i % 2 ? '100% 50%' : '0% 50%' }, { rotateY: 0, opacity: 1, duration: .55, stagger: .1, ease: 'power2.out' })
      .fromTo('.mapa-transicion .brujula', { scale: 0, rotate: -120 }, { scale: 1, rotate: 0, duration: .5, ease: 'back.out(1.6)' }, .45)
      .fromTo('.mapa-transicion .aguja', { attr: { transform: 'rotate(-300)' } }, { attr: { transform: 'rotate(38)' }, duration: 1.5, ease: 'elastic.out(1,.45)' }, .6)
      .to('#rutaMask', { strokeDashoffset: 0, duration: 1.15, ease: 'power1.inOut' }, .6)
      .add(() => scrollTo({ top: dest === 'portada' ? 0 : $('#' + dest).offsetTop + 1, behavior: 'instant' }), 1.5)
      .to('.mapa-transicion .brujula', { scale: 0, duration: .3, ease: 'power2.in' }, 2.05)
      .to('.mapa-transicion>svg:first-of-type', { opacity: 0, duration: .25 }, 2.1)
      .to(h, { yPercent: i => i % 2 ? 105 : -105, duration: .7, stagger: .06, ease: 'power3.in' }, 2.15)
      .set(T, { visibility: 'hidden' }).set(h, { yPercent: 0 }).set('.mapa-transicion>svg:first-of-type', { opacity: 1 });
  };
  $('#comenzar').addEventListener('click', () => viaje('reto'));
  $('#volver').addEventListener('click', () => viaje('portada'));

  /* Concepto: el titular no se mueve, el mundo sí */
  const esc = $$('.escena'), chips = $$('#chips button');
  const marca = i => chips.forEach((c, n) => c.setAttribute('aria-pressed', n === i));
  if (quieto) {
    const ver = i => { esc.forEach((e, n) => e.style.visibility = n === i ? 'visible' : 'hidden'); marca(i); }; ver(0);
    chips.forEach((c, i) => c.addEventListener('click', () => ver(i)));
  } else {
    const tl = gsap.timeline({ defaults: { ease: 'none' } });
    esc.forEach((e, i) => {
      if (i) {
        tl.fromTo(e, { clipPath: 'polygon(130% 0%,130% 0%,100% 100%,100% 100%)' }, { clipPath: 'polygon(-30% 0%,130% 0%,130% 100%,-60% 100%)', duration: 1 }, i * 1.5 - .5)
          .fromTo($('.p', e), { xPercent: 70 }, { xPercent: 0, duration: 1 }, '<').to($('.p', esc[i - 1]), { xPercent: -40, duration: 1 }, '<');
      }
      tl.fromTo($('img', e), { scale: 1.14 }, { scale: 1, duration: 2 }, Math.max(0, i * 1.5 - .5));
    });
    tl.to({}, { duration: .4 });
    concepto = ScrollTrigger.create({ animation: tl, trigger: '#concepto', start: 'top top', end: () => '+=' + innerHeight * 3.2, pin: true, scrub: .5, refreshPriority: 1,
      onUpdate: s => marca(Math.max(0, Math.min(3, Math.floor((s.progress * tl.duration() + .5) / 1.5)))) });
    chips.forEach((c, i) => c.addEventListener('click', () => scrollTo({ top: concepto.start + (concepto.end - concepto.start) * (i ? (i * 1.5 + .52) / tl.duration() : .002), behavior: 'smooth' })));
  }

  /* Entradas */
  if (!quieto) {
    $$('.t').forEach(t => gsap.from($$('.ln', t), { clipPath: 'inset(-20% 100% -20% 0)', x: -40, duration: .75, stagger: .13, ease: 'power3.out', clearProps: 'clipPath,transform', scrollTrigger: t.closest('#portada') ? undefined : { trigger: t, start: 'top 86%', once: true } }));
    gsap.from('.portada .cinta,.portada .bajada,.portada .btn,.portada .logos>*,.botas', { y: 24, opacity: 0, duration: .6, stagger: .09, delay: .5, clearProps: 'all' });
    $$('[data-in]').forEach(e => gsap.from(e, { y: 46, opacity: 0, duration: .75, ease: 'power2.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: e, start: 'top 90%', once: true } }));
    $$('[data-par]').forEach(c => { const p = +c.dataset.par; gsap.fromTo($('img', c), { yPercent: 0 }, { yPercent: -p, ease: 'none', scrollTrigger: { trigger: c.parentElement, start: c.closest('#portada') ? 'top top' : 'top bottom', end: 'bottom top', scrub: true } }); });
    /* Tres entradas distintas: se destapa, salta y llega desde lejos */
    const st = i => ({ trigger: vb[i], start: 'top 88%', once: true });
    gsap.from($('b', vb[0]), { clipPath: 'inset(0 100% 0 0)', duration: 1, ease: 'power3.inOut', clearProps: 'all', scrollTrigger: st(0) });
    gsap.from($$('b i', vb[1]), { y: () => gsap.utils.random(-120, 120), rotate: () => gsap.utils.random(-70, 70), opacity: 0, duration: .7, stagger: .04, ease: 'back.out(2)', clearProps: 'all', scrollTrigger: st(1) });
    gsap.from($$('b i', vb[2]), { x: i => 160 + i * 110, opacity: 0, duration: 1, ease: 'expo.out', clearProps: 'all', scrollTrigger: st(2) });
  }

  /* Amplificación */
  {
    const C = $('#canales'), E = $('#escenario'), nota = '<p class="ej">Ejemplo visual del formato propuesto. No es una publicación real.</p>';
    C.innerHTML = [['radio', 'Radio', 'mic', ['Menciones e integración de marca.', 'Conversaciones y contenidos con los talentos.', 'Presencia en las secciones de cada emisora.']], ['digital', 'Digital', 'smartphone', ['Reels y videos de las experiencias.', 'Fotografías y contenidos de producto.', 'Historias y publicaciones en redes sociales.']], ['eje', 'Eje transversal', 'shirt', 'En cada contenido destacaremos las prendas para frío y calor, sus características y su uso en diferentes actividades.']]
      .map(([k, n, i, l]) => `<button class="canal" role="tab" id="tab-${k}" data-k="${k}" aria-controls="escenario"><h3 class="t2">${ic(i)}${n}</h3>${Array.isArray(l) ? `<ul class="checks">${l.map(x => `<li>${x}</li>`).join('')}</ul>` : `<p>${l}</p>`}</button>`).join('');
    let an = null, sub = { radio: 0, digital: 'reel', eje: 'frio' }, cual = 'radio';
    const para = () => { if (an) { an.kill(); an = null; } };
    const tabs = (o, v) => `<div class="tabs" role="group">${o.map(([k, n]) => `<button data-s="${k}" aria-pressed="${String(k) === String(v)}">${n}</button>`).join('')}</div>`;
    const radio = () => {
      const m = D.menciones[sub.radio], pal = m.g.split(' ');
      E.innerHTML = tabs(D.menciones.map((x, i) => [i, x.n]), sub.radio) + `<div class="radio"><div class="lg"><img src="assets/logos/${m.logo}" alt="${m.n}"><img src="assets/logos/topara.svg" alt="TOPARA"></div>
        <div class="onda" aria-hidden="true">${Array.from({ length: 44 }, (_, i) => `<i style="--h:${22 + Math.abs(Math.sin(i * 1.7) * 46 + Math.sin(i * .6) * 30)}%"></i>`).join('')}</div><div class="ct"><button class="pl" aria-label="Reproducir guion de la mención">${ic('play')}</button><p><b>Mención de talento en vivo</b><br>Guion de ejemplo, sin audio</p></div>
        <p class="guion">${pal.map(p => `<span>${p} </span>`).join('')}</p></div>${nota}`;
      const b = $('.pl', E), R = $('.radio', E), w = $$('.guion span', E), o = $$('.onda i', E), s = { t: 0 };
      const pinta = () => { w.forEach((x, i) => x.classList.toggle('p', i < s.t * w.length)); o.forEach((x, i) => x.classList.toggle('p', i < s.t * o.length)); };
      const icono = p => { b.innerHTML = ic(p ? 'pause' : 'play'); b.setAttribute('aria-label', p ? 'Pausar guion' : 'Reproducir guion de la mención'); R.classList.toggle('sona', p); };
      b.addEventListener('click', () => {
        if (an && an.isActive()) { an.pause(); return icono(false); }
        if (an && an.paused() && s.t < 1) { an.play(); return icono(true); }
        para(); s.t = 0; icono(true); an = gsap.to(s, { t: 1, duration: w.length * .3, ease: 'none', onUpdate: pinta, onComplete: () => icono(false) });
      });
    };
    const digital = () => {
      const s = sub.digital; let h = '';
      if (s === 'reel') h = `<div class="pan"><img class="kb" src="${foto('selva')}" alt="Persona avanzando por un sendero de selva"><div class="deg"></div><p class="ov">Siempre hay un lugar más lejos</p><div class="lat">${ic('heart')}${ic('message-circle')}${ic('send')}</div><p class="cap"><b>LOS40 x TOPARA</b>Día 1 en el Amazonas. Llovió, sudamos y seguimos.</p><i class="bar"></i></div>`;
      if (s === 'post') h = `<div class="pan"><div class="post"><header><i><img src="assets/logos/topara-blanco.svg" alt=""></i>TOPARA</header><div class="im"><img src="${prod('cocuy')}" alt="Chaqueta impermeable Cocuy 2.0"></div><div class="ac"><button class="li" aria-label="Me gusta" aria-pressed="false">${ic('heart')}</button>${ic('message-circle')}${ic('send')}</div><p><b>TOPARA</b> Chaqueta impermeable Cocuy 2.0. La montaña cambia de opinión; tú no tienes que cambiar de plan.</p></div></div>`;
      if (s === 'hist') h = `<div class="pan"><div class="hist"><i><b></b></i><i><b></b></i><i><b></b></i></div><img class="kb" src="${foto('glamping')}" alt="Glamping de noche"><div class="deg"></div><p class="ov">Frío afuera, plan adentro</p><div class="stick"><button>¿Glamping o fogata?</button></div></div>`;
      E.innerHTML = tabs([['reel', 'Reel'], ['post', 'Publicación'], ['hist', 'Historia']], s) + `<div class="cel">${h}</div>${nota}`;
      gsap.from($('.cel', E), { y: 40, rotate: 5, opacity: 0, duration: dur(.5), ease: 'back.out(1.5)' });
      if (s === 'reel') { const L = [['selva', 'Siempre hay un lugar más lejos'], ['selva2', 'LOS40 en el Amazonas'], ['amazonas-noche', 'Una marca que acompaña']]; let i = 0; const img = $('.kb', E), ov = $('.ov', E);
        if (!quieto) an = gsap.timeline({ repeat: -1, onRepeat() { i = (i + 1) % 3; img.src = foto(L[i][0]); ov.textContent = L[i][1]; } }).fromTo(img, { scale: 1.02 }, { scale: 1.2, duration: 3.2, ease: 'none' }, 0).fromTo(ov, { x: -40, opacity: 0 }, { x: 0, opacity: 1, duration: .4 }, 0).fromTo($('.bar', E), { width: 0 }, { width: '100%', duration: 3.2, ease: 'none' }, 0); }
      if (s === 'post') $('.li', E).addEventListener('click', e => { const b = e.currentTarget, on = b.classList.toggle('on'); b.setAttribute('aria-pressed', on); gsap.fromTo(b, { scale: 1.6 }, { scale: 1, duration: dur(.4), ease: 'back.out(3)' }); });
      if (s === 'hist') { const F = ['glamping', 'fogata', 'camping'], b = $$('.hist b', E), img = $('.kb', E);
        if (!quieto) { an = gsap.timeline({ repeat: -1 }); F.forEach((f, i) => an.add(() => { img.src = foto(f); if (!i) b.forEach(x => x.style.width = 0); }).to(b[i], { width: '100%', duration: 3, ease: 'none' })); }
        $('.stick button', E).addEventListener('click', e => { e.currentTarget.textContent = 'Las dos. Siempre las dos.'; gsap.fromTo(e.currentTarget, { scale: .8 }, { scale: 1, duration: dur(.4), ease: 'back.out(3)' }); }); }
    };
    const eje = () => {
      const L = { frio: [['ruiz-h', 'Relleno térmico y exterior resistente al agua. Senderismo de altura.'], ['cayambe', 'Fleece de cuello alto. Camping y madrugadas.'], ['guerrero', 'Lana merino. Para cuando baja la temperatura.']], calor: [['gorgona', 'Secado rápido. Expediciones bajo el sol.'], ['amazonas', 'Protección UV. Climas cálidos y jornadas largas.'], ['saona', 'Ala ancha y tela ligera. Trekking y caminatas.']] }[sub.eje];
      E.innerHTML = `<div class="clima">${tabs([['frio', 'Para el frío'], ['calor', 'Para el calor']], sub.eje)}<div class="cl-g">${L.map(([k, t]) => `<div><img src="${prod(k)}" alt=""><b>${P[k][1]} ${P[k][0]}</b>${t}</div>`).join('')}</div></div>`;
      gsap.from($$('.cl-g div', E), { x: sub.eje === 'frio' ? -50 : 50, opacity: 0, duration: dur(.45), stagger: dur(.08), clearProps: 'all' });
    };
    const ver = k => { para(); cual = k; $$('.canal', C).forEach(b => { const on = b.dataset.k === k; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; }); E.setAttribute('aria-labelledby', 'tab-' + k); ({ radio, digital, eje })[k](); };
    C.addEventListener('click', e => { const b = e.target.closest('.canal'); if (!b) return; ver(b.dataset.k); if (innerWidth <= 900) E.scrollIntoView({ block: 'start', behavior: suave }); });
    C.addEventListener('keydown', e => { const l = $$('.canal', C), i = l.indexOf(document.activeElement), d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d && i >= 0) { e.preventDefault(); const n = l[(i + d + l.length) % l.length]; ver(n.dataset.k); n.focus(); } });
    E.addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b) { sub[cual] = b.dataset.s; ver(cual); } });
    ver('radio');
  }

  /* Timeline: la ruta se estira con las tarjetas y el explorador avanza */
  {
    const M = $('#meses'), R = $('#ruta');
    M.innerHTML = D.meses.map((m, i) => `<article class="mes" data-i="${i}"><img src="${foto(m.img)}" alt="" loading="lazy"><h3 class="n">${m.n}</h3><p class="r">${m.r}</p><button aria-expanded="false" aria-label="Abrir ${m.n}"></button>
      <div class="x"><div><h4>Actividades principales</h4><ul class="checks">${m.a.map(a => `<li>${a}</li>`).join('')}</ul></div><div><h4>Emisoras involucradas</h4><div class="em">${m.e.map(e => `<img src="assets/logos/${e === 'los40' ? 'los40-color.png' : e + '-blanco.svg'}" alt="${{ 'caracol-radio': 'Caracol Radio', radioacktiva: 'Radioacktiva', los40: 'LOS40' }[e]}">`).join('')}</div></div><div><h4>Tipo de contenido</h4><p>${m.c}</p></div><div><h4>Objetivo del momento</h4><p>${m.o}</p></div></div></article>`).join('');
    R.innerHTML = `<svg aria-hidden="true"><path class="a" fill="none" stroke="#F5E9C8" stroke-opacity=".55" stroke-width="3" stroke-dasharray="3 11" stroke-linecap="round"/><path class="b" fill="none" stroke="#F5E9C8" stroke-width="6" stroke-linecap="round"/><g class="hitos"></g><g class="yo"><circle r="25" fill="#F5E9C8" stroke="#0B3021" stroke-width="4"/><g color="#0B3021" transform="translate(-15 -15)"><use href="#i-footprints" width="30" height="30" class="ic"/></g></g></svg>`;
    const ms = $$('.mes', M), a = $('.a', R), b = $('.b', R), yo = $('.yo', R), h = $('.hitos', R), Y = [142, 104, 122, 74, 86, 34], est = { t: 0 }; let act = -1;
    h.innerHTML = Y.map(() => '<circle r="9" fill="#0B3021" stroke="#F5E9C8" stroke-width="4"/>').join('');
    const pinta = () => {
      const o = R.getBoundingClientRect(); if (!o.width) return;
      const p = ms.map((m, i) => { const r = m.getBoundingClientRect(); return [r.left + r.width / 2 - o.left, Y[i]]; });
      const seg = n => { let d = `M0 160`, q = [0, 160]; for (let i = 0; i <= n; i++) { const c = p[i], w = (c[0] - q[0]) / 2; d += `C${q[0] + w} ${q[1]} ${c[0] - w} ${c[1]} ${c[0]} ${c[1]}`; q = c; } return d; };
      const L = p.map((_, i) => { a.setAttribute('d', seg(i)); return a.getTotalLength(); }), i = Math.floor(est.t), f = est.t - i, l = L[i] + ((L[Math.min(5, i + 1)] - L[i]) * f), z = a.getPointAtLength(l);
      b.setAttribute('d', a.getAttribute('d')); b.setAttribute('stroke-dasharray', `${l} 99999`);
      yo.setAttribute('transform', `translate(${z.x} ${z.y - 30})`); [...h.children].forEach((c, k) => { c.setAttribute('cx', p[k][0]); c.setAttribute('cy', p[k][1]); c.setAttribute('fill', k <= est.t + .01 ? '#F5E9C8' : '#0B3021'); });
    };
    const sel = i => {
      if (i === act) return; act = i;
      ms.forEach((m, n) => { m.classList.toggle('on', n === i); const k = $('button', m); k.setAttribute('aria-expanded', n === i); });
      gsap.to(est, { t: i, duration: dur(.35 + .25 * Math.abs(i - est.t)), ease: 'power1.inOut', onUpdate: pinta, onComplete: pinta });
    };
    ms.forEach((m, i) => m.addEventListener('click', () => sel(i)));
    const ro = new ResizeObserver(pinta); ms.forEach(m => ro.observe(m)); ro.observe(R);
    sel(0);
  }

  /* Inversión: cada acción que se suma acerca al explorador a la cima */
  {
    const I = D.inversion, B = $('#boletas'), on = new Set(), filas = I.flatMap((m, a) => m.i.map(([n, v], b) => ({ k: a + '-' + b, a, v }))), total = filas.reduce((s, f) => s + f.v, 0);
    B.innerHTML = I.map((m, a) => `<article class="boleta"><img src="assets/logos/${m.logo}" alt="${m.n}"><div>${m.i.map(([n, v], b) => `<button class="accion" data-k="${a}-${b}" aria-pressed="false"><i>${ic('check')}</i><span>${n}${m.juntos ? '*' : ''}</span><b>$${v} M</b></button>`).join('')}</div></article>`).join('');
    const cam = 'M20 372C70 366 92 330 134 322S196 338 232 306S286 232 330 226S392 246 428 208S478 118 520 112S570 126 600 92S640 40 668 34';
    $('#subida').innerHTML = `<defs><clipPath id="ladera"><path d="${cam}C700 60 726 128 760 150V420H0V376Z"/></clipPath></defs>
      <g clip-path="url(#ladera)"><rect width="760" height="420" fill="#28563C"/>${[34, 68, 102, 136, 170, 204, 238, 272].map((d, i) => `<path d="${cam}C700 60 726 128 760 150" transform="translate(${i * 5} ${d})" fill="none" stroke="#F5E9C8" stroke-opacity="${.34 - i * .03}" stroke-width="1.5"/>`).join('')}</g>
      <path d="${cam}" fill="none" stroke="#F5E9C8" stroke-opacity=".6" stroke-width="3" stroke-dasharray="3 11" stroke-linecap="round"/><path class="hecho" d="${cam}" fill="none" stroke="#F5E9C8" stroke-width="7" stroke-linecap="round"/>
      <g class="bandera" transform="translate(668 34)"><path d="M0 0V-64" stroke="#F5E9C8" stroke-width="4"/><path d="M2-64L46-50L2-34Z" fill="#8FC1DE"/></g>
      <g class="yo"><circle r="24" fill="#F5E9C8" stroke="#0B3021" stroke-width="4"/><g color="#0B3021" transform="translate(-14 -14)"><use href="#i-footprints" width="28" height="28" class="ic"/></g></g>`;
    const c = $('#subida .hecho'), yo = $('#subida .yo'), L = c.getTotalLength(), est = { v: 0 }, todo = $('#todo');
    const pinta = () => {
      const l = L * est.v / total, z = c.getPointAtLength(l); c.setAttribute('stroke-dasharray', `${l} 9999`); c.style.opacity = l > 1 ? 1 : 0;
      yo.setAttribute('transform', `translate(${z.x} ${z.y - 26})`); $('#suma').textContent = `$${Math.round(est.v)} M`;
    };
    const lleno = () => on.size === filas.length;
    const estado = () => {
      const s = filas.reduce((t, f) => t + (on.has(f.k) ? f.v : 0), 0), marcas = I.filter((m, a) => filas.some(f => f.a === a && on.has(f.k))).map(m => m.n);
      $$('.accion', B).forEach(b => b.setAttribute('aria-pressed', on.has(b.dataset.k)));
      $('#sumaT').textContent = lleno() ? 'La expedición completa, con las tres marcas.' : marcas.length ? 'Vas con ' + marcas.join(', ').replace(/, ([^,]*)$/, ' y $1') + '.' : 'Estás en el campamento base.';
      todo.innerHTML = lleno() ? ic('rotate-ccw') + 'Volver al campamento base' : ic('mountain') + 'Subir con todo';
      gsap.to(est, { v: s, duration: dur(.9), ease: 'power2.inOut', overwrite: true, onUpdate: pinta, onComplete: () => { pinta(); if (s === total) gsap.fromTo('#subida .bandera path:last-child', { scaleX: .5 }, { scaleX: 1, duration: dur(.7), ease: 'elastic.out(1,.4)' }); } });
    };
    B.addEventListener('click', e => {
      const b = e.target.closest('.accion'); if (!b) return; const a = +b.dataset.k[0], poner = !on.has(b.dataset.k);
      /* En LOS40 las dos acciones van siempre juntas */
      const ks = I[a].juntos ? filas.filter(f => f.a === a).map(f => f.k) : [b.dataset.k];
      ks.forEach(k => poner ? on.add(k) : on.delete(k)); estado();
      if (I[a].juntos) gsap.fromTo('#nota40', { x: -10 }, { x: 0, duration: dur(.6), ease: 'elastic.out(1,.35)' });
    });
    todo.addEventListener('click', () => { const l = lleno(); on.clear(); if (!l) filas.forEach(f => on.add(f.k)); estado(); });
    estado(); pinta();
  }

  addEventListener('load', () => ScrollTrigger.refresh());
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
})();
