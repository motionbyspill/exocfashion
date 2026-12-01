/* Shared page chrome for every Exoc page: header, sidebar menu, page transition,
   bag, footer, chat button and cursor. Edit the markup here once; main.js mounts it. */
window.EXOC_CHROME = {
  top: `  <!-- Shared SVG defs for every Exoc wordmark -->
  <svg width="0" height="0" style="position:absolute" aria-hidden="true">
    <defs>
      <linearGradient id="gloss" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f6d9a8"/>
        <stop offset=".28" stop-color="#c2873f"/>
        <stop offset=".55" stop-color="#8e1b1b"/>
        <stop offset="1" stop-color="#4a0505"/>
      </linearGradient>
      <linearGradient id="shine" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#fff" stop-opacity="0"/>
        <stop offset=".5" stop-color="#fff" stop-opacity=".85"/>
        <stop offset="1" stop-color="#fff" stop-opacity="0"/>
      </linearGradient>
    </defs>
  </svg>

  <!-- ============ Header ============ -->
  <header class="header">
    <div class="header__inner">
      <button class="menu-btn" aria-label="Open menu" aria-controls="menu" aria-expanded="false" data-magnetic>
        <span class="menu-btn__lines" aria-hidden="true"><i></i><i></i></span>
        <span class="menu-btn__text">Menu</span>
      </button>

      <a href="index.html" class="wordmark" aria-label="Exoc Fashion — home" data-title="Exoc">
        <svg viewBox="0 0 1000 420" aria-hidden="true">
          <text x="500" y="312" text-anchor="middle" class="wm-depth">Exoc</text>
          <text x="500" y="300" text-anchor="middle" class="wm-face">Exoc</text>
        </svg>
        <span>Fashion</span>
      </a>

      <div class="header__actions">
        <a href="search.html" class="hbtn" aria-label="Search" data-title="Search" data-magnetic>
          <svg viewBox="0 0 24 24" width="20" height="20"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="m20 20-3.5-3.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
        </a>
        <button class="hbtn hbtn--bag bag-btn" aria-label="Open bag" data-magnetic>
          <span class="hide-sm">Bag</span>
          <span class="bag-count" aria-live="polite">0</span>
        </button>
      </div>
    </div>
  </header>

`,
  bottom: `  <!-- ============ Footer ============ -->
  <footer class="footer">
    <div class="footer__top">
      <div class="footer__news">
        <h2>Join the <em>Exoc</em> list</h2>
        <p>New drops, restocks and occasion edits, straight to your inbox.</p>
        <form class="news" novalidate>
          <label class="sr-only" for="news-email">Email address</label>
          <input id="news-email" type="email" placeholder="Your email address" autocomplete="email" required />
          <button class="btn btn--gold" data-magnetic>Subscribe</button>
        </form>
        <p class="news__msg" role="status" aria-live="polite"></p>
      </div>
      <div class="footer__cols"></div>
    </div>
    <div class="footer__mark" aria-hidden="true">Exoc</div>
    <div class="footer__bottom">
      <span>© <span id="year">2026</span> Exoc Fashion</span>
      <span><a href="tel:+447532711712">+44 7532 711712</a> · <a href="https://wa.me/447532711712" target="_blank" rel="noopener">WhatsApp</a></span>
      <span><a href="#">Shipping</a> · <a href="#">Returns</a> · <a href="#">Privacy</a></span>
    </div>
  </footer>

  <!-- ============ Sidebar menu ============ -->
  <div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="Menu" aria-hidden="true" data-open="false" data-picking="false" inert>
    <div class="menu__bg" aria-hidden="true"><div class="menu__glow"></div><div class="menu__grain"></div></div>
    <div class="menu__inner">
      <div class="menu__top m-fade" style="--d:.25s">
        <span class="menu__brand">Exoc <b>Fashion</b></span>
        <button class="menu__close" data-close-menu data-magnetic>Close <span aria-hidden="true">✕</span></button>
      </div>
      <div class="menu__grid">
        <nav class="menu__list" aria-label="Departments">
          <div class="menu__label m-fade" style="--d:.32s"><span>Departments</span><span class="menu__live"><i></i>Free UK delivery</span></div>
          <span class="m-line" style="--d:.32s"></span>
          <ul class="menu__rows"></ul>
        </nav>
        <div class="menu__panel" aria-live="polite">
          <figure class="menu__img"><img alt="" /></figure>
          <p class="menu__panel-title"></p>
          <ul class="menu__subs"></ul>
        </div>
      </div>
      <nav class="menu__pages m-fade" style="--d:.62s" aria-label="Pages">
        <a href="index.html" data-title="Exoc" data-page-link="home">Home</a>
        <a href="shop.html" data-title="Shop" data-page-link="shop">Shop all</a>
        <a href="search.html" data-title="Search" data-page-link="search">Search</a>
        <a href="https://wa.me/447532711712" target="_blank" rel="noopener">Contact</a>
      </nav>
      <div class="menu__foot m-fade" style="--d:.7s">
        <label class="menu__search">
          <span class="sr-only">Search</span>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m20 20-3.5-3.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
          <input type="search" placeholder="Search Exoc…" data-menu-search />
        </label>
        <a class="pill" href="tel:+447532711712">Call us</a>
        <a class="pill pill--gold" href="https://wa.me/447532711712" target="_blank" rel="noopener">WhatsApp</a>
      </div>
    </div>
    <span class="menu__ring" aria-hidden="true"></span>
  </div>

  <!-- page transition -->
  <div class="ptx" data-phase="idle" aria-hidden="true">
    <div class="ptx__inner">
      <p class="ptx__eyebrow">Opening</p>
      <p class="ptx__title"></p>
      <div class="ptx__bar"><span></span></div>
    </div>
  </div>

  <!-- ============ Bag ============ -->
  <div class="overlay" hidden></div>
  <aside class="bag" id="bag" aria-label="Shopping bag" aria-hidden="true" inert>
    <div class="bag__head">
      <h2>Your bag <span class="bag__n"></span></h2>
      <button class="round-btn" data-close-bag aria-label="Close bag">✕</button>
    </div>
    <ul class="bag__items"></ul>
    <div class="bag__foot">
      <div class="bag__total"><span>Subtotal</span><strong class="subtotal">£0.00</strong></div>
      <p class="bag__ship">Free UK delivery on everything</p>
      <button class="btn btn--dark btn--block">Checkout <span aria-hidden="true">→</span></button>
    </div>
  </aside>

  <a class="chat" href="https://wa.me/447532711712" target="_blank" rel="noopener" aria-label="Chat with Exoc on WhatsApp" data-magnetic>
    <svg viewBox="0 0 32 32" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.7c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7Zm5.9-8c-.3-.2-1.9-1-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1a8.8 8.8 0 0 1-4.4-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.1 1.3 3.3c.2.2 2.3 3.5 5.5 4.9 2 .9 2.8.9 3.8.8.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5l-.6-.3Z"/></svg>
    <span class="chat__tip">Chat with us</span>
  </a>

  <div class="toast" role="status" aria-live="polite"></div>

  <!-- custom cursor -->
  <div class="cursor" aria-hidden="true"><span class="cursor__label"></span></div>
  <div class="cursor-dot" aria-hidden="true"></div>

`,
};
