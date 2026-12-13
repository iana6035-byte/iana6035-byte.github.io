/* Mobile nav menu — shared by ALL pages (index.html + static pages).
   Adds a burger button to .nav and a dropdown panel with the same links as .nav__pills.
   The burger shows only when .nav__pills is hidden by the page's own CSS breakpoint,
   so it always matches each page's responsive rules. Docs: design-system.md → "Mobile nav menu". */
(function () {
  var CSS = [
    '.nav__burger{display:none;width:40px;height:40px;border-radius:50%;border:0;padding:0;cursor:pointer;',
    'background:rgba(255,255,255,.08);color:var(--paper);align-items:center;justify-content:center;flex:none;transition:background .15s ease}',
    '.nav__burger:hover{background:rgba(255,255,255,.16)}',
    '.nav__burger:focus-visible,.nav-menu a:focus-visible{outline:2px solid var(--lime);outline-offset:2px}',
    '.nav__burger i{position:relative;display:block;width:16px;height:1.5px;background:currentColor;transition:background .2s ease}',
    '.nav__burger i::before,.nav__burger i::after{content:"";position:absolute;left:0;width:16px;height:1.5px;background:currentColor;transition:transform .2s ease}',
    '.nav__burger i::before{transform:translateY(-5px)}',
    '.nav__burger i::after{transform:translateY(5px)}',
    '.nav--open .nav__burger i{background:transparent}',
    '.nav--open .nav__burger i::before{transform:rotate(45deg)}',
    '.nav--open .nav__burger i::after{transform:rotate(-45deg)}',
    '.nav--compact .nav__burger{display:inline-flex}',
    '.nav-menu{position:fixed;left:var(--space-2);right:var(--space-2);z-index:39;background:var(--ink);color:var(--paper);',
    'border-radius:var(--r-xl);padding:var(--space-3) var(--space-5) var(--space-5);box-shadow:0 20px 60px -20px rgba(0,0,0,.6);',
    'opacity:0;transform:translateY(-8px);visibility:hidden;transition:opacity .2s ease,transform .2s ease,visibility 0s linear .2s}',
    '.nav-menu--open{opacity:1;transform:none;visibility:visible;transition:opacity .2s ease,transform .2s ease}',
    '.nav-menu__list{list-style:none;margin:0;padding:0}',
    '.nav-menu__list li+li{border-top:1px solid rgba(255,255,255,.12)}',
    '.nav-menu__link{display:flex;align-items:center;justify-content:space-between;gap:var(--space-4);padding:var(--space-5) 0;',
    'font-family:var(--sans);font-size:var(--text-h5);font-weight:var(--fw-medium);letter-spacing:-.01em;color:var(--paper);text-decoration:none}',
    '.nav-menu__link span{font-size:var(--text-body1);color:rgba(255,255,255,.5);transition:transform .15s ease,color .15s ease}',
    '.nav-menu__link:hover span{color:var(--lime);transform:translateX(4px)}',
    '.nav-menu__cta{display:flex;align-items:center;justify-content:space-between;margin-top:var(--space-4);',
    'padding:var(--space-3) var(--space-3) var(--space-3) var(--space-5);border-radius:var(--r-pill);background:var(--lime);color:var(--ink);',
    'font-weight:var(--fw-semibold);font-size:var(--text-body1);text-decoration:none}',
    '.nav-menu__cta .arr{width:32px;height:32px;border-radius:50%;background:var(--ink);color:var(--lime);display:inline-flex;align-items:center;justify-content:center}',
    // Phone header — identical on every page: 366×56 at 390 (12px from edges), logo · arrow-only CTA · burger, 44px touch targets.
    // Padding needs !important because index.html sets the nav padding inline.
    '@media (max-width:640px){.nav{top:var(--space-3);left:var(--space-3);right:var(--space-3);min-height:56px;padding:6px 6px 6px var(--space-4)!important}',
    '.nav__right{gap:6px}.nav__cta span:first-child{display:none}.nav__cta{padding:6px}.nav__cta .arr{width:32px;height:32px}',
    '.nav__burger{width:44px;height:44px}.nav__logo span:last-child{font-size:var(--text-body1)}.nav-menu{left:var(--space-3);right:var(--space-3)}}',
    '@media (prefers-reduced-motion:reduce){.nav-menu,.nav__burger i,.nav__burger i::before,.nav__burger i::after{transition:none}}'
  ].join('');

  function init(nav) {
    if (nav.dataset.menu) return;
    nav.dataset.menu = '1';

    var pills = nav.querySelector('.nav__pills');
    var right = nav.querySelector('.nav__right');
    if (!pills || !right) return;

    // Path prefix ("" on root pages, "../" in /cases/) taken from the Works link.
    var works = pills.querySelector('a[href$="cases.html"]');
    var pre = works ? works.getAttribute('href').replace(/cases\.html$/, '') : '';
    var items = [
      { l: 'Works', href: pre + 'cases.html' },
      { l: 'Services', href: pre + 'index.html#services' },
      { l: 'About me', href: pre + 'index.html#about' }
    ];

    var ctaEl = nav.querySelector("a.nav__cta");
    var ctaHref = ctaEl ? ctaEl.getAttribute("href") : "#contact";

    var style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'nav__burger';
    btn.setAttribute('aria-label', 'Open menu');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'nav-menu');
    btn.innerHTML = '<i aria-hidden="true"></i>';
    right.appendChild(btn);

    var menu = document.createElement('div');
    menu.id = 'nav-menu';
    menu.className = 'nav-menu';
    menu.setAttribute('aria-hidden', 'true');
    menu.innerHTML =
      '<ul class="nav-menu__list">' +
      items.map(function (it) {
        return '<li><a class="nav-menu__link" href="' + it.href + '">' + it.l + '<span>→</span></a></li>';
      }).join('') +
      '</ul>' +
      '<a class="nav-menu__cta" href="' + ctaHref + '">Start a project<span class="arr">→</span></a>';
    document.body.appendChild(menu);
    setTabbable(false);

    function setTabbable(on) {
      menu.querySelectorAll('a').forEach(function (a) { if (on) a.removeAttribute('tabindex'); else a.tabIndex = -1; });
    }

    function place() { menu.style.top = (nav.getBoundingClientRect().bottom + 8) + 'px'; }

    function toggle(open) {
      nav.classList.toggle('nav--open', open);
      menu.classList.toggle('nav-menu--open', open);
      menu.setAttribute('aria-hidden', String(!open));
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      setTabbable(open);
      if (open) place();
    }
    function isOpen() { return nav.classList.contains('nav--open'); }

    btn.addEventListener('click', function () { toggle(!isOpen()); });

    // Same-page links (#contact, index.html#services on the homepage) scroll smoothly.
    menu.addEventListener('click', function (e) {
      var a = e.target.closest('a');
      if (!a) return;
      toggle(false);
      var url = new URL(a.href, location.href);
      if (url.pathname !== location.pathname || !url.hash) return;
      var el = document.getElementById(url.hash.slice(1));
      if (!el) return;
      e.preventDefault();
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 20, behavior: 'smooth' });
      history.replaceState(null, '', url.hash);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen()) { toggle(false); btn.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (isOpen() && !menu.contains(e.target) && !nav.contains(e.target)) toggle(false);
    });

    // Show the burger exactly when the page's CSS hides the pills.
    function sync() {
      var compact = getComputedStyle(pills).display === 'none';
      nav.classList.toggle('nav--compact', compact);
      if (!compact && isOpen()) toggle(false);
      if (isOpen()) place();
    }
    window.addEventListener('resize', sync);
    sync();
  }

  // index.html renders the nav with React, so wait for it to appear.
  var nav = document.querySelector('.nav');
  if (nav) return init(nav);
  var mo = new MutationObserver(function () {
    var n = document.querySelector('.nav');
    if (n) { mo.disconnect(); init(n); }
  });
  mo.observe(document.body || document.documentElement, { childList: true, subtree: true });
})();
