(function () {
  const cfg = window.RS_SITE || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  /* 링크 */
  const mcp = cfg.serviceUrl ? cfg.serviceUrl.replace(/\/$/, '') + '/mcp' : '';
  const links = { signup: cfg.signupUrl, youtube: cfg.youtubeUrl, tiktok: cfg.tiktokUrl, instagram: cfg.instagramUrl, email: cfg.email ? 'mailto:' + cfg.email : '' };
  const texts = { mcp, mcpCli: mcp ? 'claude mcp add --transport http realsnake ' + mcp : '', emailLabel: cfg.email || '' };
  $$('[data-link]').forEach(a => {
    const url = links[a.dataset.link];
    if (url) { a.href = url; if (/^https?:/.test(url)) { a.target = '_blank'; a.rel = 'noopener'; } return; }
    if (a.dataset.link === 'signup' && cfg.signupComingSoon) {
      const soon = document.createElement('span');
      soon.className = 'soon' + (a.classList.contains('btn-sm') ? ' soon-sm' : '');
      soon.textContent = '가입 준비 중';
      a.replaceWith(soon); return;
    }
    if (!cfg.preview) { (a.closest('li') || a).hidden = true; return; }
    a.dataset.pending = ''; a.setAttribute('aria-disabled', 'true'); a.removeAttribute('target');
    a.title = '주소 준비 중이에요';
    a.addEventListener('click', e => { e.preventDefault(); toast('이 링크는 주소를 준비 중이에요.'); });
  });
  $$('[data-text]').forEach(el => { const v = texts[el.dataset.text]; if (v) el.textContent = v; else if (cfg.preview) el.dataset.pending = ''; });
  $$('[data-copy]').forEach(btn => {
    const v = texts[btn.dataset.copy];
    if (!v) { btn.hidden = true; return; }
    btn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(v); btn.textContent = '복사됨'; } catch { btn.textContent = '직접 복사해 주세요'; }
      setTimeout(() => (btn.textContent = '복사'), 1600);
    });
  });

  let toastEl;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div'); toastEl.setAttribute('role', 'status');
      toastEl.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translate(-50%,8px);background:var(--color-text);color:var(--color-bg);padding:12px 18px;border-radius:10px;font-size:15px;opacity:0;transition:opacity 200ms cubic-bezier(.22,1,.36,1),transform 200ms cubic-bezier(.22,1,.36,1);z-index:80;pointer-events:none';
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    requestAnimationFrame(() => { toastEl.style.opacity = '1'; toastEl.style.transform = 'translate(-50%,0)'; });
    clearTimeout(toast.t);
    toast.t = setTimeout(() => { toastEl.style.opacity = '0'; toastEl.style.transform = 'translate(-50%,8px)'; }, 2200);
  }

  /* 밝게/어둡게 */
  const root = document.documentElement, tbtn = $('[data-theme-toggle]');
  const syncTheme = () => { const dark = root.dataset.theme === 'dark'; tbtn.textContent = dark ? '밝게' : '어둡게'; tbtn.setAttribute('aria-pressed', dark); tbtn.setAttribute('aria-label', dark ? '밝은 화면으로 보기' : '어두운 화면으로 보기'); };
  tbtn.addEventListener('click', () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('rs-theme', root.dataset.theme); } catch {} syncTheme(); });
  syncTheme();

  /* 모바일 메뉴 */
  const mbtn = $('[data-menu-btn]'), menu = $('#menu');
  const setMenu = open => { mbtn.setAttribute('aria-expanded', open); mbtn.firstElementChild.textContent = open ? '메뉴 닫기' : '메뉴 열기'; menu.classList.toggle('open', open); };
  mbtn.addEventListener('click', () => setMenu(mbtn.getAttribute('aria-expanded') !== 'true'));
  $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); mbtn.focus(); } });

  /* 헤더 테두리 + 현재 메뉴 */
  const header = $('[data-header]');
  const onScroll = () => header.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const navMap = new Map($$('a', menu).map(a => [a.getAttribute('href').slice(1), a]));
  const spy = new IntersectionObserver(es => es.forEach(e => {
    const a = navMap.get(e.target.id); if (!a) return;
    if (e.isIntersecting) { navMap.forEach(x => x.removeAttribute('aria-current')); a.setAttribute('aria-current', 'true'); }
  }), { rootMargin: '-45% 0px -50% 0px' });
  navMap.forEach((_, id) => { const el = document.getElementById(id); if (el) spy.observe(el); });

  /* 첫 화면: 재생 헤드가 한 번 지나가고 규격 결과가 뜸 (한 번만) */
  const ph = $('[data-playhead]'), status = $('[data-status]');
  if (reduce) { status.classList.add('in'); }
  else {
    ph.style.setProperty('--ph', '0cqw');
    requestAnimationFrame(() => requestAnimationFrame(() => { ph.style.setProperty('--ph', '62cqw'); }));
    ph.addEventListener('transitionend', () => status.classList.add('in'), { once: true });
    setTimeout(() => status.classList.add('in'), 3000);
  }

  /* 대화 예시: 화면에 들어오면 말풍선이 순서대로 (한 번만) */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    [...e.target.children].forEach((c, i) => (c.style.transitionDelay = reduce ? '0ms' : Math.min(i, 10) * 60 + 'ms'));
    e.target.classList.add('in'); io.unobserve(e.target);
  }), { threshold: 0.2 });
  $$('.chat').forEach(c => {
    // 처음부터 화면 안에 있는 대화는 바로 보여줘요 (관찰이 늦어도 빈 칸이 안 보이게)
    if (c.getBoundingClientRect().top < innerHeight) { c.classList.add('in'); return; }
    io.observe(c);
  });

  /* 데모 영상: 줄이기 설정이면 자동 재생 안 함, 언제나 멈출 수 있음 */
  const video = $('#demo'), vbtn = $('#demoToggle');
  const playIcon = vbtn.innerHTML;
  const pauseIcon = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
  const syncV = () => { const p = !video.paused; vbtn.innerHTML = p ? pauseIcon : playIcon; vbtn.setAttribute('aria-label', p ? '영상 일시정지' : '영상 재생'); };
  video.addEventListener('play', syncV); video.addEventListener('pause', syncV);
  let userPaused = false;
  vbtn.addEventListener('click', () => { if (video.paused) { userPaused = false; video.play(); } else { userPaused = true; video.pause(); } });
  if (!reduce) {
    new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting && !userPaused) video.play().catch(() => {}); else if (!e.isIntersecting) video.pause();
    }), { threshold: 0.4 }).observe(video);
  }
})();
