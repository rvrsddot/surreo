/* SURREO B/N — menu "Indice": costruisce il pannello e lo collega al pulsante #menuOpen */
(() => {
  const page = document.body.dataset.page || '';
  const onHome = page === 'home';
  const EN = document.documentElement.lang === 'en';
  const T = (it, en) => EN ? en : it;
  const H = '/';
  const ITEMS = [
    ['progetti', 'Project', 'Showcase · Video · Motion · Website', '/progetti.html'],
    ['fotovideo', 'Photo & Film', 'Photography · Moving image', '/fotovideo.html'],
    ['drone', 'Drone', T('Architettura · Cantieri', 'Architecture · Building sites'), '/fotografia-architettura.html#drone'],
    ['about', 'About', T('Studio · Manifesto · Come lavoriamo', 'Studio · Manifesto · How we work'), onHome ? '#about' : H + '#about'],
    ['lapidary', 'Lapidary', T('Scrittura · Font trovati per strada', 'Lettering · Fonts found on the street'), '/lapidary.html', 1],
    ['workshok', 'Workshok', T('Design · Architettura · Since 2018', 'Design · Architecture · Since 2018'), '/workshok/', 1],
  ];
  const esc = s => s.replace(/&/g, '&amp;');
  document.body.insertAdjacentHTML('beforeend', `
  <div class="mn" id="mn" role="dialog" aria-modal="true" aria-label="Menu" aria-hidden="true">
    <div class="mn__top">
      <a class="mn__logo" href="${H}">SURREO</a>
      <span class="mn__cnt mono">${T('Menu · 06 sezioni', 'Menu · 06 sections')}</span>
      <div class="mn__r"><span class="mn__lg mono"><span data-l="it">IT</span><span data-l="en">EN</span></span><button class="mn__x" id="menuClose"><i></i>${T('Chiudi', 'Close')}</button></div>
    </div>
    <div class="mn__g">
      <aside class="mn__aside mono">
        <dl>
          <div><dt>Studio</dt><dd>Surreo — Unbased #Design Studio<br>${T('Italia · Germania', 'Italy · Germany')}</dd></div>
          <div><dt>${T('Scrivici', 'Write to us')}</dt><dd><a href="mailto:surreocreative@gmail.com">surreocreative@gmail.com</a><br><a href="https://wa.me/393313510091">WhatsApp +39 331 3510091</a></dd></div>
          <div><dt>${T('Segui', 'Follow')}</dt><dd><a href="https://www.instagram.com/surreo_studio/" target="_blank" rel="noopener">Instagram @surreo_studio</a></dd></div>
        </dl>
        <div><div class="mn__ledw mono" id="ledw"></div>
          <dt style="color:var(--g);margin-bottom:6px">${T('Lingua', 'Language')}</dt><span class="mn__lg"><span data-l="it">IT</span><span data-l="en">EN</span></span>
          <div class="mn__leg"><a href="/cv.html">CV</a><a href="/cv2.html">CV2</a><a href="/privacy.html">Privacy</a><span>© 2026</span></div></div>
      </aside>
      <nav class="mn__nav" aria-label="${T('Sezioni', 'Sections')}">${ITEMS.map((x, i) => `
        ${x[0] === 'lapidary' ? '<div class="mn__side"><span class="mono">Side project</span><i></i></div>' : ''}
        <a href="${x[3]}" class="mn__k-${x[0]}${x[4] ? ' ext' : ''}" style="--i:${i}"${x[0] === page ? ' aria-current="page"' : ''}>
          <span class="mn__n mono">0${i + 1}</span>
          <span class="mn__nm"><b>${esc(x[1])}</b>${x[0] === page ? `<span class="mn__here">${T('Sei qui', 'You are here')}</span>` : ''}</span>
          <span class="mn__d">${esc(x[2])}</span><span class="mn__ar">${x[4] ? '↗' : '→'}</span></a>`).join('')}
      </nav>
    </div>
  </div>`);
  const mn = document.getElementById('mn'), btn = document.getElementById('menuOpen');
  let last = null;
  const set = o => {
    mn.classList.toggle('open', o); mn.setAttribute('aria-hidden', !o);
    document.body.classList.toggle('mn-lock', o);
    if (o) { last = document.activeElement; setTimeout(() => document.getElementById('menuClose').focus(), 300); }
    else if (last) last.focus();
  };
  if (btn) btn.addEventListener('click', () => set(true));
  // lingua dal menu (stessa memoria di lang.js)
  mn.querySelectorAll('[data-l]').forEach(b => {
    const l = b.dataset.l, cur = EN ? 'en' : 'it';
    b.classList.toggle('on', l === cur);
    b.addEventListener('click', () => { if (l === cur) return; try { localStorage.setItem('surreo.lang', l); } catch (e) {}
      location.href = location.pathname + location.search.replace(/([?&])lang=(it|en)&?/, '$1').replace(/[?&]$/, '') + location.hash; });
  });
  document.getElementById('menuClose').addEventListener('click', () => set(false));
  mn.querySelectorAll('.mn__nav a, .mn__logo').forEach(a => a.addEventListener('click', () => set(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && mn.classList.contains('open')) set(false); });

  /* Ledwall KIAMA: un clic chiede la password, poi compaiono «Ledwall» (gli schermi) e «Setup ledwall».
     Sbloccato resta sbloccato finché il browser è aperto. */
  const LED_PW = '1';
  const ledw = document.getElementById('ledw');
  const sbloccato = () => { try { return sessionStorage.getItem('kiama.ledwall') === 'ok'; } catch (e) { return false; } };
  const ledStato = s => {
    if (s === 'chiuso') ledw.innerHTML = `<button type="button" class="mn__led" id="ledApri">Ledwall <span>→</span></button>`;
    if (s === 'password') ledw.innerHTML = `<form class="mn__pw" id="ledPw" autocomplete="off">
        <label><span>Password</span><input type="password" id="ledIn" aria-label="Password ledwall" autocomplete="current-password"></label>
        <button type="submit">${T('Entra', 'Enter')} →</button></form><span class="mn__pwerr" id="ledErr" aria-live="polite"></span>`;
    if (s === 'aperto') ledw.innerHTML = `<a class="mn__led" href="/kiama-ledwall/" target="_blank" rel="noopener">Ledwall <span>↗</span></a>
        <a class="mn__led mn__led--k" href="/kiama-ledwall/setup.html">Setup ledwall <span>→</span></a>`;
    if (s === 'chiuso') document.getElementById('ledApri').addEventListener('click', () => { ledStato('password'); document.getElementById('ledIn').focus(); });
    if (s === 'password') document.getElementById('ledPw').addEventListener('submit', e => {
      e.preventDefault();
      const inp = document.getElementById('ledIn'), v = inp.value;
      if (v !== LED_PW) {
        document.getElementById('ledErr').textContent = v ? T('Password errata', 'Wrong password') : T('Scrivi la password', 'Type the password');
        ledw.classList.remove('no'); void ledw.offsetWidth; ledw.classList.add('no');
        inp.select(); return;
      }
      try { sessionStorage.setItem('kiama.ledwall', 'ok'); } catch (err) {}
      ledStato('aperto');
    });
  };
  ledStato(sbloccato() ? 'aperto' : 'chiuso');
})();
