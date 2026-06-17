// ─── GOSTALL SHARED NAV + FOOTER ───────────────────────────────────────────
// Injected into every page. Call initShared() at the bottom of each <body>.

const SHARED_STYLES = `
  :root {
    --green-deep: #1A3A2A;
    --green-mid:  #2A5240;
    --lime:       #B5E550;
    --lime-dark:  #8DB83A;
    --cream:      #FAF7F0;
    --sage-light: #E8F2E3;
    --sage:       #D4E8D0;
    --charcoal:   #1C1C1C;
    --text-muted: #5A6B62;
    --text-mid:   #3A4A40;
    --border:     rgba(26,58,42,0.12);
  }
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { font-family: 'DM Sans', sans-serif; background: var(--cream); color: var(--charcoal); overflow-x: hidden; }

  /* ── NAV ── */
  #gs-nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 300;
    display: flex; align-items: center; justify-content: space-between;
    padding: 1rem 5%;
    background: rgba(250,247,240,0.92);
    backdrop-filter: blur(14px);
    border-bottom: 1px solid var(--border);
  }
  #gs-nav .nav-logo {
    font-family: 'Fraunces', serif; font-size: 1.6rem; font-weight: 700;
    color: var(--green-deep); letter-spacing: -0.03em; text-decoration: none;
  }
  #gs-nav .nav-logo span { color: var(--lime-dark); }
  #gs-nav ul { display: flex; align-items: center; gap: 1.8rem; list-style: none; }
  #gs-nav ul a {
    font-size: 0.88rem; font-weight: 500; color: var(--text-mid);
    text-decoration: none; transition: color 0.2s;
  }
  #gs-nav ul a:hover { color: var(--green-deep); }
  #gs-nav ul a.active { color: var(--green-deep); font-weight: 600; }
  #gs-nav .nav-cta {
    background: var(--green-deep) !important; color: var(--cream) !important;
    padding: 0.52rem 1.25rem; border-radius: 50px;
  }
  #gs-nav .nav-cta:hover { background: var(--green-mid) !important; }
  #gs-nav .hamburger {
    display: none; background: none; border: none; cursor: pointer;
    flex-direction: column; gap: 5px; padding: 4px;
  }
  #gs-nav .hamburger span {
    display: block; width: 22px; height: 2px;
    background: var(--green-deep); border-radius: 2px;
    transition: all 0.25s;
  }
  #gs-nav .mobile-menu {
    display: none; position: absolute; top: 100%; left: 0; right: 0;
    background: rgba(250,247,240,0.98); backdrop-filter: blur(14px);
    border-bottom: 1px solid var(--border);
    padding: 1.2rem 5%; flex-direction: column; gap: 0.2rem;
  }
  #gs-nav .mobile-menu.open { display: flex; }
  #gs-nav .mobile-menu a {
    font-size: 1rem; font-weight: 500; color: var(--text-mid);
    text-decoration: none; padding: 0.65rem 0;
    border-bottom: 1px solid var(--border);
  }
  #gs-nav .mobile-menu a:last-child { border-bottom: none; }
  #gs-nav .mobile-menu a.active { color: var(--green-deep); font-weight: 600; }

  /* ── FOOTER ── */
  #gs-footer {
    background: var(--green-deep);
    padding: 3.5rem 5% 2rem;
  }
  .footer-top {
    display: grid; grid-template-columns: 1.4fr 1fr 1fr 1fr;
    gap: 2rem; margin-bottom: 3rem;
  }
  .footer-brand .footer-logo {
    font-family: 'Fraunces', serif; font-size: 1.5rem; font-weight: 700;
    color: var(--cream); margin-bottom: 0.8rem; display: block;
  }
  .footer-brand .footer-logo span { color: var(--lime); }
  .footer-brand p {
    font-size: 0.85rem; color: rgba(250,247,240,0.5); line-height: 1.7; max-width: 220px;
  }
  .footer-col h4 {
    font-size: 0.72rem; font-weight: 700; letter-spacing: 0.1em;
    text-transform: uppercase; color: rgba(250,247,240,0.35); margin-bottom: 1rem;
  }
  .footer-col ul { list-style: none; display: flex; flex-direction: column; gap: 0.6rem; }
  .footer-col ul a {
    font-size: 0.85rem; color: rgba(250,247,240,0.55); text-decoration: none; transition: color 0.2s;
  }
  .footer-col ul a:hover { color: var(--cream); }
  .footer-bottom {
    border-top: 1px solid rgba(255,255,255,0.08);
    padding-top: 1.5rem;
    display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.8rem;
  }
  .footer-bottom p { font-size: 0.78rem; color: rgba(250,247,240,0.35); }
  .footer-badges { display: flex; gap: 0.6rem; }
  .footer-badge {
    font-size: 0.72rem; font-weight: 600; color: rgba(250,247,240,0.4);
    border: 1px solid rgba(255,255,255,0.12); border-radius: 6px; padding: 0.25rem 0.6rem;
  }

  /* ── RESPONSIVE NAV ── */
  @media (max-width: 768px) {
    #gs-nav ul { display: none; }
    #gs-nav .hamburger { display: flex; }
    .footer-top { grid-template-columns: 1fr 1fr; }
  }
  @media (max-width: 480px) {
    .footer-top { grid-template-columns: 1fr; }
    .footer-bottom { flex-direction: column; text-align: center; }
  }
`;

function initShared(activePage) {
  // Inject Google Fonts if not already present
  if (!document.querySelector('link[href*="Fraunces"]')) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,700;1,9..144,400&family=DM+Sans:wght@400;500;600&display=swap';
    document.head.appendChild(link);
    const pre = document.createElement('link');
    pre.rel = 'preconnect'; pre.href = 'https://fonts.googleapis.com';
    document.head.insertBefore(pre, link);
    const pre2 = document.createElement('link');
    pre2.rel = 'preconnect'; pre2.href = 'https://fonts.gstatic.com'; pre2.crossOrigin = '';
    document.head.insertBefore(pre2, link);
  }

  // Inject shared styles
  const styleEl = document.createElement('style');
  styleEl.textContent = SHARED_STYLES;
  document.head.appendChild(styleEl);

  // ── NAV HTML ──
  const pages = [
    { label: 'How it works', href: 'index.html#how-it-works' },
    { label: 'Why Gostall',  href: 'index.html#why-gostall' },
    { label: 'Earn with us', href: 'index.html#earn' },
    { label: 'Track order',  href: 'tracking.html' },
  ];

  const navLinks = pages.map(p =>
    `<li><a href="${p.href}" class="${activePage === p.label ? 'active' : ''}">${p.label}</a></li>`
  ).join('');

  const mobileLinks = pages.map(p =>
    `<a href="${p.href}" class="${activePage === p.label ? 'active' : ''}">${p.label}</a>`
  ).join('');

  const nav = document.createElement('nav');
  nav.id = 'gs-nav';
  nav.innerHTML = `
    <a href="index.html" class="nav-logo">Gostall<span>.</span></a>
    <ul>${navLinks}<li><a href="shop.html" class="nav-cta ${activePage === 'Shop' ? 'active' : ''}">Shop now</a></li></ul>
    <button class="hamburger" onclick="document.querySelector('#gs-nav .mobile-menu').classList.toggle('open')" aria-label="Menu">
      <span></span><span></span><span></span>
    </button>
    <div class="mobile-menu">
      ${mobileLinks}
      <a href="shop.html" style="color:var(--green-deep);font-weight:600;">Shop now →</a>
    </div>
  `;
  document.body.insertBefore(nav, document.body.firstChild);

  // ── FOOTER HTML ──
  const footer = document.createElement('footer');
  footer.id = 'gs-footer';
  footer.innerHTML = `
    <div class="footer-top">
      <div class="footer-brand">
        <span class="footer-logo">Gostall<span>.</span></span>
        <p>Fresh groceries, fetched by people who live near you. Fast, transparent, community-powered.</p>
      </div>
      <div class="footer-col">
        <h4>Platform</h4>
        <ul>
          <li><a href="shop.html">Shop groceries</a></li>
          <li><a href="tracking.html">Track your order</a></li>
          <li><a href="index.html#how-it-works">How it works</a></li>
          <li><a href="index.html#earn">Earn as a shopper</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Company</h4>
        <ul>
          <li><a href="#">About us</a></li>
          <li><a href="#">Safety</a></li>
          <li><a href="#">Blog</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Legal</h4>
        <ul>
          <li><a href="#">Terms of service</a></li>
          <li><a href="#">Privacy policy</a></li>
          <li><a href="#">Shopper agreement</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© 2025 Gostall. Built for Nigerian markets.</p>
      <div class="footer-badges">
        <span class="footer-badge">Lagos, NG</span>
        <span class="footer-badge">Paystack secured</span>
        <span class="footer-badge">ID verified shoppers</span>
      </div>
    </div>
  `;
  document.body.appendChild(footer);
}
