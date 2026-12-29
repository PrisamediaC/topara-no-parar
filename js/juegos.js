/* Minijuegos: destinos, mochila, ruleta y expedición al Amazonas */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ic = n => `<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const prod = k => `assets/prod/${k}.webp`, foto = k => `assets/img/${k}.webp`, P = D.prendas;
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const dur = s => quieto ? 0 : s;
  window.U = { $, $$, ic, prod, foto, quieto, dur };

  /* Bitácora de sellos: cada juego terminado deja una marca que reaparece en el cierre */
  const ganados = new Set();
  const pintarSellos = () => {
    $('#bitacora').innerHTML = `<p class="t2">${ganados.size === 4 ? 'Bitácora completa' : 'Tu bitácora'}</p><p>${ganados.size === 4 ? 'Cuatro sellos, cero excusas para quedarse en casa.' : 'Cada juego del recorrido deja un sello. Toca los que faltan.'}</p><div>` +
      Object.entries(D.sellos).map(([k, [t, i]]) => `<button class="sello ${ganados.has(k) ? 'ok' : ''}" data-s="${k}" aria-label="${t}: ${ganados.has(k) ? 'sello obtenido' : 'pendiente, ir al juego'}"><i>${ic(i)}</i>${t}</button>`).join('') + '</div>';
  };
  $('#bitacora').addEventListener('click', e => { const b = e.target.closest('.sello'); if (b) irAJuego(b.dataset.s); });
  const juegos = { caracol: '#juegoDestinos', radioacktiva: '#juegoMochila', gallo: '#ruleta', los40: '#juegoMapa' };
  const irAJuego = k => scrollTo({ top: $(juegos[k]).getBoundingClientRect().top + scrollY - 30, behavior: quieto ? 'auto' : 'smooth' });
  const sello = k => {
    if (ganados.has(k)) return;
    ganados.add(k); pintarSellos();
    const [t, i] = D.sellos[k], a = $('#aviso');
    a.innerHTML = `<i>${ic(i)}</i><span>Sello obtenido:<br>${t}</span>`;
    gsap.timeline().set(a, { visibility: 'visible' }).fromTo(a, { y: 90, opacity: 0 }, { y: 0, opacity: 1, duration: dur(.4), ease: 'back.out(1.6)' })
      .from('#aviso i', { scale: 2.6, opacity: 0, duration: dur(.3), ease: 'power3.in' }, '<.15').to(a, { y: 90, opacity: 0, duration: dur(.35), delay: 3 }).set(a, { visibility: 'hidden' });
  };
  pintarSellos();
  const entra = (sel, o = {}) => gsap.from(sel, { y: 26, opacity: 0, duration: dur(.5), stagger: dur(.06), ease: 'power2.out', clearProps: 'all', ...o });
  /* Una copia del producto vuela desde la opción hasta su lugar */
  const volar = (img, hasta, fin) => {
    if (quieto) return fin();
    const a = img.getBoundingClientRect(), b = hasta.getBoundingClientRect(), c = img.cloneNode(); c.className = 'vuela'; c.alt = '';
    Object.assign(c.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px' }); document.body.append(c);
    gsap.timeline({ onComplete: () => { c.remove(); fin(); } })
      .to(c, { x: b.left + b.width / 2 - a.left - a.width / 2, duration: .5, ease: 'power1.inOut' }, 0)
      .to(c, { y: b.top + b.height / 2 - a.top - a.height / 2, duration: .5, ease: 'back.in(1.3)' }, 0)
      .to(c, { scale: Math.max(.3, Math.min(1.2, b.height / a.height)), rotate: 8, duration: .5 }, 0);
  };

  /* Si el juego cambió de alto y quedó por encima de la pantalla, lo trae de vuelta */
  const encuadra = J => { ScrollTrigger.refresh(); const y = J.getBoundingClientRect().top; if (y < 0) scrollTo({ top: y + scrollY - 20, behavior: quieto ? 'auto' : 'smooth' }); };

  /* ── 1. Destinos ── */
  {
    const J = $('#juegoDestinos'); let i = 0, bien = 0, libre = true;
    const cab = () => `<div class="j-cab"><div><h3 class="t2">¿Qué tan listo estás para descubrir Colombia?</h3><p>Tres destinos, tres climas. Elige la prenda que llevarías a cada uno.</p></div><ul class="pasos" aria-label="Destino ${i + 1} de 3">${D.destinos.map((_, n) => `<li class="${n <= i ? 'ok' : ''}"></li>`).join('')}</ul></div>`;
    const ver = () => {
      const d = D.destinos[i]; libre = true;
      J.innerHTML = cab() + `<div class="dest"><figure class="foto"><img src="${foto(d.img)}" alt="" style="object-position:50% 0"><figcaption><span class="t2">${d.n}</span><span>${ic(d.ic)}${d.c}</span></figcaption></figure>
        <div class="ops">${d.ops.map(k => `<button class="op" data-k="${k}"><img src="${prod(k)}" alt=""><span><b>${P[k][0]}</b>${P[k][1]}</span></button>`).join('')}</div></div>`;
      entra($$('.op', J));
    };
    const elegir = (k, b) => {
      if (!libre) return; libre = false;
      const d = D.destinos[i], ok = k === d.ok, f = $('.foto', J); if (ok) bien++;
      volar($('img', b), f, () => {
        f.insertAdjacentHTML('beforeend', `<img class="puesto" style="inset:auto auto 14px 50%;height:66%;width:auto" src="${prod(k)}" alt="${P[k][1]} ${P[k][0]}">`);
        gsap.from($('.puesto', f), { scale: .8, duration: dur(.35), ease: 'back.out(2)' });
        $('.ops', J).outerHTML = `<div class="rec"><p class="t2">${ok ? '¡Listo para salir!' : 'Casi, casi.'}</p><p>${ok ? d.si : d.no[k]}</p>
          <div class="pr"><img src="${prod(d.ok)}" alt=""><p>TOPARA recomienda<b>${P[d.ok][1]} ${P[d.ok][0]}</b>${d.r}</p></div>
          <button class="btn sig">${i < 2 ? 'Siguiente destino' : 'Ver resultado'}${ic('arrow-right')}</button></div>`;
        gsap.from($('.rec', J), { x: 50, opacity: 0, duration: dur(.45), ease: 'power3.out', clearProps: 'all' });
        $('.sig', J).focus({ preventScroll: true });
      });
    };
    const fin = () => {
      J.innerHTML = `<div class="fin"><p class="t2">Cada destino tiene su clima.<br>TOPARA tiene el plan.</p><div class="fila">${D.destinos.map(d => `<img src="${prod(d.ok)}" alt="${P[d.ok][0]}">`).join('')}</div>
        <p class="grande"><b>${bien} de 3.</b> ${['Tranquilo: para eso está TOPARA.', 'Ya tienes con qué empezar el viaje.', 'Un destino más y te contratan de guía.', 'Colombia te está esperando.'][bien]}</p><button class="btn v otra">${ic('rotate-ccw')}Volver a jugar</button></div>`;
      entra($$('.fin>*', J)); entra($$('.fila img', J), { y: 80, stagger: dur(.12) }); sello('caracol');
    };
    J.addEventListener('click', e => {
      const o = e.target.closest('.op'); if (o) return elegir(o.dataset.k, o);
      if (e.target.closest('.sig')) { i++; i < 3 ? ver() : fin(); encuadra(J); }
      if (e.target.closest('.otra')) { i = bien = 0; ver(); encuadra(J); }
    });
    ver();
  }

  /* ── 2. Mochila ── */
  {
    const J = $('#juegoMochila'), hechos = new Set(); let plan = 'glamping', sel = [], cerrada = false;
    const cab = () => `<div class="j-cab"><div><h3 class="t2">Arma tu mochila para no parar</h3><p>${D.planes[plan].p}</p></div><div class="tabs" role="group" aria-label="Elige el plan">${Object.entries(D.planes).map(([k, p]) => `<button data-p="${k}" aria-pressed="${k === plan}">${p.n}</button>`).join('')}</div></div>`;
    const ver = () => {
      const p = D.planes[plan]; cerrada = false;
      J.innerHTML = cab() + `<div class="moch"><div class="pack" style="background-image:url(${foto(p.img)})"><img src="${prod(p.pack)}" alt="Morral TOPARA ${P[p.pack][0]}"><div class="cupos">${'<i></i>'.repeat(5)}</div></div>
        <div><div class="items">${D.items.map(k => `<button class="item" data-k="${k}" aria-pressed="false"><img src="${prod(k)}" alt="">${P[k][1]}</button>`).join('')}</div>
        <div class="moch-p"><span class="cta" aria-live="polite"></span><button class="btn v cerrar" disabled>Cerrar mochila</button></div></div></div>`;
      estado(); entra($$('.item', J), { stagger: dur(.03) });
    };
    const estado = () => {
      $$('.cupos i', J).forEach((c, n) => { c.className = sel[n] ? 'ok' : ''; c.innerHTML = sel[n] ? `<img src="${prod(sel[n])}" alt="${P[sel[n]][1]}">` : ''; });
      $$('.item', J).forEach(b => { const on = sel.includes(b.dataset.k); b.setAttribute('aria-pressed', on); b.disabled = !on && sel.length === 5; });
      $('.cta', J).innerHTML = `<b>${sel.length} de 5</b> ${sel.length === 5 ? 'Todo adentro. Toca una prenda si quieres sacarla.' : 'en la mochila'}`;
      $('.cerrar', J).disabled = sel.length < 5;
    };
    const poner = b => {
      const k = b.dataset.k;
      if (sel.includes(k)) { sel = sel.filter(x => x !== k); return estado(); }
      if (sel.length === 5) return;
      sel.push(k); const n = sel.length, hueco = $$('.cupos i', J)[n - 1];
      b.setAttribute('aria-pressed', 'true');
      volar($('img', b), $('.pack>img', J), () => { if (!$('.pack', J) || cerrada) return; estado(); gsap.fromTo($('.pack>img', J), { scaleY: .93, scaleX: 1.05 }, { scaleY: 1, scaleX: 1, duration: dur(.5), ease: 'elastic.out(1,.4)', transformOrigin: '50% 100%' }); if (hueco) gsap.from(hueco, { scale: .6, duration: dur(.3), ease: 'back.out(2)' }); });
    };
    const cerrar = () => {
      cerrada = true; hechos.add(plan);
      const p = D.planes[plan], n = sel.filter(k => p.ok.includes(k)).length, mal = sel.filter(k => !p.ok.includes(k)), falta = p.ok.filter(k => !sel.includes(k));
      const pos = [[17, 34, 46], [82, 31, 46], [15, 78, 38], [84, 78, 38], [66, 72, 32]], otro = plan === 'glamping' ? 'festival' : 'glamping', todo = hechos.size === 2;
      J.innerHTML = cab() + `<div class="lay-g"><div class="lay" style="background-image:url(${foto(p.img)})"><img style="left:47%;top:50%;height:80%" src="${prod(p.pack)}" alt="Morral ${P[p.pack][0]}">${sel.map((k, i) => `<img class="it" style="left:${pos[i][0]}%;top:${pos[i][1]}%;height:${pos[i][2]}%;max-width:30%;rotate:${[-7, 6, 5, -6, 9][i]}deg" src="${prod(k)}" alt="${P[k][1]} ${P[k][0]}">`).join('')}</div>
        <div class="d"><p class="t2">${n === 5 ? 'Mochila perfecta.' : n >= 3 ? 'Vas muy bien.' : 'Creativo, sí. Práctico, no tanto.'}</p><p><b>${n} de 5</b> van con este plan.${mal.length ? ` Cambiaríamos ${mal.map(k => P[k][1].toLowerCase()).join(' y ')} por ${falta.slice(0, mal.length).map(k => P[k][1].toLowerCase()).join(' y ')}.` : ' Frío, calor y lo que venga.'}</p>
        <p class="t2" style="font-size:clamp(26px,2.5vw,38px)">No importa el plan.<br>Lo importante es estar preparado.</p>
        <div class="bots">${todo ? '' : `<button class="btn v s" data-p="${otro}">Ahora, ${otro === 'festival' ? 'el festival' : 'el glamping'}${ic('arrow-right')}</button>`}<button class="btn v s otra">${ic('rotate-ccw')}Volver a empacar</button></div></div></div>`;
      const l = $('.lay', J).getBoundingClientRect();
      gsap.from($$('.lay .it', J), { x: (i, t) => l.width * (.47 - parseFloat(t.style.left) / 100), y: (i, t) => l.height * (.5 - parseFloat(t.style.top) / 100), scale: .1, opacity: 0, duration: dur(.8), stagger: dur(.09), ease: 'back.out(1.5)' });
      entra($$('.lay-g .d>*', J)); sello('radioacktiva');
    };
    J.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.p) { plan = b.dataset.p; sel = []; ver(); encuadra(J); }
      else if (b.classList.contains('item')) poner(b);
      else if (b.classList.contains('cerrar')) { cerrar(); encuadra(J); }
      else if (b.classList.contains('otra')) { sel = []; ver(); encuadra(J); }
    });
    ver();
  }

  /* ── 3. Ruleta ── */
  {
    const R = $('#ruleta'), S = $('#ruletaR'), A = D.actividades, vistas = new Set(), G = 72;
    const col = [['#17452F', '#F5E9C8'], ['#FFF9EA', '#17452F'], ['#28563C', '#F5E9C8'], ['#8FC1DE', '#0B3021'], ['#0B3021', '#F5E9C8']];
    const pt = (a, r) => { const t = (a - 90) * Math.PI / 180; return `${(Math.cos(t) * r).toFixed(1)} ${(Math.sin(t) * r).toFixed(1)}`; };
    R.innerHTML = `<h3 class="t2 rt">¿Qué actividad de adulto promedio te tocó hoy?</h3><p>Gira la ruleta y acepta tu destino.</p><div class="rueda"><svg class="pun" viewBox="0 0 54 66" aria-hidden="true"><path d="M27 64 5 22a24 24 0 1 1 44 0Z" fill="#F5E9C8" stroke="#0B3021" stroke-width="5"/><circle cx="27" cy="18" r="7" fill="#0B3021"/></svg>
      <svg viewBox="-260 -260 520 520" role="img" aria-label="Ruleta con running, senderismo, escalada, caminatas y camping"><circle r="256" fill="#0B3021"/><g id="disco">${A.map((a, i) => `<path d="M0 0L${pt(i * G - 36, 240)}A240 240 0 0 1 ${pt(i * G + 36, 240)}Z" fill="${col[i][0]}" stroke="#F5E9C8" stroke-width="4"/><g transform="rotate(${i * G})"><text y="-172" text-anchor="middle" fill="${col[i][1]}" style="font-size:41px">${a.n}</text><g transform="translate(-25 -154)" color="${col[i][1]}"><use href="#i-${['footprints', 'mountain', 'mountain-snow', 'trees', 'tent'][i]}" width="50" height="50" class="ic"/></g></g>`).join('')}${Array.from({ length: 30 }, (_, i) => `<circle r="4" transform="rotate(${i * 12}) translate(0 -248)" fill="#F5E9C8"/>`).join('')}</g></svg>
      <button class="girar">Girar</button></div><p class="vistas" aria-live="polite">Te esperan cinco planes.</p>`;
    let ang = 0, ult = -1; const disco = $('#disco'), pun = $('.pun', R), btn = $('.girar', R);
    const girar = () => {
      if (btn.disabled) return; btn.disabled = true;
      let i; do i = Math.floor(Math.random() * 5); while (i === ult || (vistas.size < 5 && vistas.has(i)));
      ult = i;
      const des = (Math.random() - .5) * 46, meta = Math.ceil(ang / 360) * 360 + 360 * 5 - i * G + des, o = { a: ang }; let tope = Math.floor(ang / 12);
      gsap.to(o, { a: meta, duration: quieto ? .01 : 4.4, ease: 'power3.out', onUpdate() {
        disco.setAttribute('transform', `rotate(${o.a})`);
        const t = Math.floor(o.a / 12); if (t !== tope) { tope = t; gsap.fromTo(pun, { rotate: -16 }, { rotate: 0, duration: .16, overwrite: true }); }
      }, onComplete() { ang = meta; btn.disabled = false; btn.textContent = 'Otra vez'; mostrar(i); } });
    };
    const mostrar = i => {
      const a = A[i]; vistas.add(i);
      S.innerHTML = `<article class="act"><figure class="foto"><img src="${foto(a.img)}" alt="${a.n}"></figure><div class="tx"><h3 class="t2">${a.n}</h3><q>${a.q}</q><button class="btn s girar2">${ic('rotate-ccw')}Girar otra vez</button></div>
        <div class="pz"><img src="${prod(a.p)}" alt=""><span>Tu prenda TOPARA</span><b>${P[a.p][1]} ${P[a.p][0]}</b><span>${a.r}</span></div></article>`;
      $('.vistas', R).textContent = vistas.size === 5 ? 'Las cinco. Eres oficialmente un adulto promedio.' : `Llevas ${vistas.size} de 5 planes.`;
      const t = $('.act', S); gsap.from(t, { y: 70, rotate: 4, opacity: 0, duration: dur(.6), ease: 'back.out(1.4)', clearProps: 'all' }); gsap.from($('.pz img', S), { y: 40, opacity: 0, delay: dur(.3), duration: dur(.4) });
      ScrollTrigger.refresh();
      const r = t.getBoundingClientRect(); if (r.bottom > innerHeight) scrollBy({ top: Math.min(r.bottom - innerHeight + 40, r.top - 60), behavior: quieto ? 'auto' : 'smooth' });
      sello('gallo');
    };
    btn.addEventListener('click', girar);
    S.addEventListener('click', e => { if (e.target.closest('.girar2')) { R.scrollIntoView({ block: 'center', behavior: quieto ? 'auto' : 'smooth' }); setTimeout(girar, quieto ? 0 : 550); } });
  }

  /* ── 4. Expedición al Amazonas: un destino, tres momentos ── */
  {
    const J = $('#juegoMapa'), M = MAPA, A = D.amazonas, vis = new Set(), O = [371, 579], C = [560, 760], Z = M.pt.amazonas; let act = -1, viajando = null;
    J.innerHTML = `<div class="mapa"><h3 class="t2">Prepara la próxima expedición</h3><p>Viaja al Amazonas y descubre qué prendas acompañan cada momento.</p>
      <svg class="co" viewBox="-10 -20 ${M.w + 20} ${M.h + 30}" role="group" aria-label="Mapa de Colombia"><path class="sil" d="${M.outline}"/>${M.rel.map((d, i) => `<path class="rel" d="${d}" opacity="${.22 + i * .1}"/>`).join('')}
      <path id="tramo" fill="none" stroke="#8FC1DE" stroke-width="7" stroke-linecap="round" stroke-dasharray="3 16"/>
      <g class="origen" transform="translate(${O})"><circle r="11"/><text x="-24" y="10" text-anchor="end">Bogotá</text></g>
      <g class="pin" tabindex="0" role="button" aria-label="Viajar al Amazonas" transform="translate(${Z})"><circle class="h" r="34"/><circle class="c" r="22"/><path class="k" d="M-9 0l7 7 12-13"/><text class="n" x="0" y="74" text-anchor="middle">Amazonas</text></g></svg></div><div class="ficha" aria-live="polite"></div>`;
    const F = $('.ficha', J), pin = $('.pin', J);
    const inicio = () => { F.innerHTML = `<img src="${foto('selva2')}" alt=""><div><p class="t2">Próxima parada: Amazonas</p><p class="grande">Una sola expedición, en uno de los lugares más extraordinarios de Colombia.</p><div class="bots sigue"><button class="btn viajar">${ic('compass')}Viajar al Amazonas</button></div></div>`; };
    /* Dibuja la ruta Bogotá–Amazonas hasta la fracción t */
    const tramo = t => {
      const l = (a, b) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], q = l(O, C), r = l(C, Z);
      $('#tramo').setAttribute('d', t ? `M${O}Q${q} ${l(q, r)}` : 'M0 0');
    };
    const ver = i => {
      if (i === act) return; act = i; vis.add(i); const e = A.m[i], fin = vis.size === 3;
      F.innerHTML = `<img src="${foto(e.img)}" alt="Fotografía de referencia: selva, ${e.n.toLowerCase()}" style="object-position:${e.pos}"><div><p class="t2">${A.t}</p>
        <div class="tabs momentos" role="group" aria-label="Momento de la expedición">${A.m.map((m, n) => `<button data-m="${n}" aria-pressed="${n === i}">${m.n}</button>`).join('')}</div>
        <p class="grande">${e.d}</p><p class="cl">${ic(e.ic)}${e.c}</p><div class="prendas">${e.p.map(p => `<div><img src="${prod(p)}" alt=""><span>${P[p][1]} ${P[p][0]}</span></div>`).join('')}</div>
        ${fin ? `<div class="fin3"><p class="t2">Un destino extraordinario.<br>Una marca que nos acompaña.</p><button class="btn v s otra">${ic('rotate-ccw')}Volver a explorar</button></div>` : ''}</div>`;
      gsap.fromTo($('.ficha>img', J), { scale: 1.18 }, { scale: 1, duration: dur(1.2), ease: 'power2.out' }); entra($$('.ficha>div>*:not(.t2,.tabs)', J), { stagger: dur(.07) });
      if (fin) sello('los40');
    };
    const viajar = () => {
      if (viajando || act >= 0) return; const s = { t: 0 };
      if (innerWidth <= 900) encuadra(J);
      viajando = gsap.to(s, { t: 1, duration: dur(1.5), ease: 'power1.inOut', onUpdate: () => tramo(s.t), onComplete: () => {
        viajando = null; tramo(1); pin.classList.add('on', 'ok'); ver(0);
        if (innerWidth <= 900) F.scrollIntoView({ block: 'start', behavior: quieto ? 'auto' : 'smooth' });
      } });
    };
    J.addEventListener('click', e => {
      if (e.target.closest('.pin,.viajar')) return viajar();
      const m = e.target.closest('[data-m]'); if (m) { ver(+m.dataset.m); $(`[data-m="${act}"]`, F).focus({ preventScroll: true }); }
      if (e.target.closest('.otra')) { vis.clear(); act = -1; pin.classList.remove('on', 'ok'); tramo(0); inicio(); encuadra(J); }
    });
    pin.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); viajar(); } });
    inicio();
  }
})();
