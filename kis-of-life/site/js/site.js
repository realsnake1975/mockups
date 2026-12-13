(function () {
  const cfg = window.KIS_SITE || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- links from config ---------- */
  const mcp = cfg.serviceUrl ? cfg.serviceUrl.replace(/\/$/, '') + '/mcp' : '';
  const links = {
    signup: cfg.signupUrl,
    app: cfg.appUrl,
    email: cfg.email ? 'mailto:' + cfg.email : '',
    github: cfg.githubUrl,
    privacy: cfg.privacyUrl
  };
  const texts = {
    mcp: mcp,
    mcpCli: mcp ? 'claude mcp add --transport http kis ' + mcp : '',
    emailLabel: cfg.email || '',
    githubLabel: cfg.githubUrl ? cfg.githubUrl.replace(/^https?:\/\//, '') : ''
  };
  $$('[data-link]').forEach(a => {
    const url = links[a.dataset.link];
    if (url) {
      a.href = url;
      if (/^https?:/.test(url) && !url.includes(location.host)) { a.rel = 'noopener'; }
      return;
    }
    if (a.dataset.link === 'app' && cfg.appComingSoon) {
      (a.closest('p') || a).remove(); return;
    }
    if (!cfg.preview) { (a.closest('li') || a).hidden = true; return; }
    a.dataset.pending = '';
    a.setAttribute('aria-disabled', 'true');
    a.title = '주소 준비 중이에요';
    a.addEventListener('click', e => { e.preventDefault(); toast('이 링크는 주소를 준비 중이에요.'); });
  });
  if (cfg.appComingSoon && !cfg.appUrl) $$('[data-soon]').forEach(el => (el.hidden = false));
  $$('[data-text]').forEach(el => {
    const v = texts[el.dataset.text];
    if (v) el.textContent = v;
    else if (cfg.preview) el.dataset.pending = '';
  });
  $$('[data-copy]').forEach(btn => {
    const key = btn.dataset.copy;
    if (!texts[key]) { btn.hidden = true; return; }
    btn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(texts[key]); btn.textContent = '복사됨'; }
      catch { btn.textContent = '직접 복사해 주세요'; }
      setTimeout(() => (btn.textContent = '복사'), 1600);
    });
  });

  let toastEl;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.setAttribute('role', 'status');
      toastEl.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translate(-50%,8px);background:#0E1A2B;color:#F2F5FB;padding:12px 18px;border-radius:10px;font-size:15px;opacity:0;transition:opacity 200ms cubic-bezier(.22,1,.36,1),transform 200ms cubic-bezier(.22,1,.36,1);z-index:80;pointer-events:none';
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    requestAnimationFrame(() => { toastEl.style.opacity = '1'; toastEl.style.transform = 'translate(-50%,0)'; });
    clearTimeout(toast.t);
    toast.t = setTimeout(() => { toastEl.style.opacity = '0'; toastEl.style.transform = 'translate(-50%,8px)'; }, 2200);
  }

  /* ---------- demo video: no autoplay for reduced motion, always pausable ---------- */
  const video = $('#demo'), toggle = $('#demoToggle');
  const pauseIcon = toggle.innerHTML;
  const playIcon = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.2-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>';
  const sync = () => {
    const playing = !video.paused;
    toggle.innerHTML = playing ? pauseIcon : playIcon;
    toggle.setAttribute('aria-label', playing ? '영상 일시정지' : '영상 재생');
  };
  video.addEventListener('play', sync); video.addEventListener('pause', sync);
  let userPaused = false;
  toggle.addEventListener('click', () => { if (video.paused) { userPaused = false; video.play(); } else { userPaused = true; video.pause(); } });
  if (!reduce) {
    // Play only while on screen, so it does not run behind the reader.
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !userPaused) video.play().catch(() => {});
      else if (!e.isIntersecting) video.pause();
    }, { threshold: 0.4 }).observe(video);
  }
  sync();

  /* ---------- 24h band ---------- */
  function band() {
    const pct = h => (h / 24) * 100;
    const now = new Date();
    const dst = /EDT/.test(new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', timeZoneName: 'short' }).format(now));
    const usStart = dst ? 22.5 : 23.5, usEnd = dst ? 5 : 6;
    const fmt = h => String(Math.floor(h)).padStart(2, '0') + ':' + (h % 1 ? '30' : '00');
    $('#kr').style.left = pct(9) + '%'; $('#kr').style.width = pct(6.5) + '%';
    $('#us1').style.left = pct(usStart) + '%'; $('#us1').style.width = 100 - pct(usStart) + '%';
    $('#us2').style.left = '0'; $('#us2').style.width = pct(usEnd) + '%';
    $('#us2').innerHTML = '미국 정규장<small>' + fmt(usStart) + ' – ' + fmt(usEnd) + '</small>';
    $('#usTime').textContent = fmt(usStart);
    const seoul = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Seoul', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(now);
    const part = t => seoul.find(p => p.type === t).value;
    const H = +part('hour') % 24, M = +part('minute'), wd = part('weekday'), h = H + M / 60;
    const nyWd = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short' }).format(now);
    const krOpenDay = !['Sat', 'Sun'].includes(wd);
    const usOpenDay = !['Sat', 'Sun'].includes(nyWd);
    $('#kr').classList.toggle('closed', !krOpenDay);
    ['#us1', '#us2'].forEach(s => $(s).classList.toggle('closed', !usOpenDay));
    const mk = $('#now');
    mk.hidden = false;
    mk.style.left = pct(h) + '%';
    mk.classList.toggle('flip', h > 20);
    $('#nowt').textContent = '지금 ' + String(H).padStart(2, '0') + ':' + String(M).padStart(2, '0');
    const inKr = krOpenDay && h >= 9 && h < 15.5;
    const inUs = usOpenDay && (h >= usStart || h < usEnd);
    let msg = inKr ? '한국 정규장 시간' : inUs ? '미국 정규장 시간' : '두 시장 모두 정규장 밖';
    if (!krOpenDay && !usOpenDay) msg = '주말이라 두 시장 모두 쉬는 날';
    $('#status').innerHTML = '지금은 <b>' + msg + '</b>이에요. 공휴일 휴장은 반영하지 않아요.';
  }
  band();
  setInterval(band, 60000);

  /* ---------- snake line through the day ---------- */
  function draw() {
    const trail = $('#trail'), svg = $('#snake'), path = $('#snakePath');
    if (getComputedStyle(svg).display === 'none') return;
    const t = trail.getBoundingClientRect();
    svg.style.height = trail.offsetHeight + 'px';
    const pts = $$('.slot .dot').map(d => { const r = d.getBoundingClientRect(); return [r.left - t.left + r.width / 2, r.top - t.top + r.height / 2]; });
    if (!pts.length) return;
    let d = 'M' + pts[0][0] + ' ' + pts[0][1];
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], dy = y1 - y0, sw = (i % 2 ? 1 : -1) * 46;
      d += ` C${x0 + sw} ${y0 + dy * 0.4} ${x1 - sw} ${y1 - dy * 0.4} ${x1} ${y1}`;
    }
    path.setAttribute('d', d);
  }
  addEventListener('load', draw);
  addEventListener('resize', draw);
  document.fonts && document.fonts.ready.then(draw);

  /* ---------- the one orchestrated moment: each conversation plays in order, once ---------- */
  const chats = $$('.chat');
  chats.forEach(c => [...c.children].forEach((el, i) => (el.style.transitionDelay = i * 60 + 'ms')));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('shown'); io.unobserve(e.target); }
    }), { threshold: 0.25 });
    chats.forEach(c => io.observe(c));
  } else chats.forEach(c => c.classList.add('shown'));

  /* ---------- tabs (arrow keys too) ---------- */
  const tabs = $$('[role=tab]');
  function select(tab, focus) {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      $('#' + t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', e => {
      const n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (n) { e.preventDefault(); select(tabs[(i + n + tabs.length) % tabs.length], true); }
    });
  });

  /* ---------- header: shadow after scrolling, current section in nav ---------- */
  const header = $('.site-header');
  const onScroll = () => header.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const navLinks = $$('.site-nav a.nav');
  const sections = navLinks.map(a => $(a.getAttribute('href')));
  const navIO = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    navLinks.forEach(a => {
      if (a.getAttribute('href') === '#' + e.target.id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }), { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => s && navIO.observe(s));
})();
