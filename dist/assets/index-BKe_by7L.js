(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))l(e);new MutationObserver(e=>{for(const a of e)if(a.type==="childList")for(const i of a.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&l(i)}).observe(document,{childList:!0,subtree:!0});function d(e){const a={};return e.integrity&&(a.integrity=e.integrity),e.referrerPolicy&&(a.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?a.credentials="include":e.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function l(e){if(e.ep)return;e.ep=!0;const a=d(e);fetch(e.href,a)}})();const s={search:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>',bag:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16l-1 13H5L4 7Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg>',arrow:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M14 7l5 5-5 5"/></svg>',menu:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',close:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>',chevron:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>'};document.querySelector("#app").innerHTML=`
  <header class="topbar">
    <a class="brand" href="#" aria-label="Fieldwell home">
      <span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span>
      <span>FIELDWELL</span>
    </a>
    <nav class="desktop-nav" aria-label="Main navigation">
      <a href="#shop">Tents</a>
      <a href="#shop">Chairs</a>
      <a href="#shop">Mattresses</a>
      <a href="#story">Our story</a>
    </nav>
    <div class="header-actions">
      <button class="icon-button" aria-label="Search">${s.search}</button>
      <button class="icon-button bag-button" aria-label="Shopping bag">${s.bag}<span>0</span></button>
      <button class="icon-button menu-button" aria-label="Open menu" aria-expanded="false">${s.menu}</button>
    </div>
  </header>

  <main>
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="eyebrow">Built for the great outdoors</p>
        <h1 id="hero-title">Sleep sound.<br>Wake wild.</h1>
        <p class="hero-lede">Thoughtfully designed camp gear for cold nights, slow mornings, and everything in between.</p>
        <a class="primary-button" href="#shop">Shop camp gear ${s.arrow}</a>
      </div>
      <div class="hero-image" role="img" aria-label="Orange tent pitched beside a mountain lake"></div>
      <div class="hero-note">
        <span class="note-index">01</span>
        <div><strong>Alpine 2P Tent</strong><small>All-season shelter</small></div>
      </div>
    </section>

    <section class="shop-strip" id="shop">
      <div class="section-heading">
        <div>
          <p class="eyebrow">Field essentials</p>
          <h2>Ready for wherever.</h2>
        </div>
        <a class="text-link" href="#collection">View all gear ${s.arrow}</a>
      </div>

      <div class="product-grid" id="collection">
        <article class="product-card">
          <a class="product-image" href="#" aria-label="View Ridge 2P Tent">
            <span class="tag">Best seller</span>
            <img src="/ridge-tent.svg" alt="Ridge 2P Tent at a campsite" />
          </a>
          <div class="product-info">
            <div><p>Tents</p><h3>Ridge 2P Tent</h3></div>
            <strong>$289</strong>
          </div>
        </article>

        <article class="product-card">
          <a class="product-image" href="#" aria-label="View Meadow Camp Chair">
            <img src="/camp-chair.svg" alt="Camp chairs beside a lakeside tent" />
          </a>
          <div class="product-info">
            <div><p>Chairs</p><h3>Meadow Camp Chair</h3></div>
            <strong>$129</strong>
          </div>
        </article>

        <article class="product-card">
          <a class="product-image" href="#" aria-label="View Solstice Heated Mattress">
            <span class="tag warm">New</span>
            <img src="/heated-mattress.svg" alt="Warm sleeping setup in an outdoor cabin" />
          </a>
          <div class="product-info">
            <div><p>Sleep systems</p><h3>Solstice Heated Mattress</h3></div>
            <strong>$349</strong>
          </div>
        </article>
      </div>
    </section>

    <section class="story" id="story">
      <div class="story-image" role="img" aria-label="Hikers walking through a mountain valley"></div>
      <div class="story-copy">
        <p class="eyebrow">The Fieldwell standard</p>
        <h2>Less setup.<br>More stillness.</h2>
        <p>We make dependable gear that disappears into the experience—easy to use, hard to break, and kind to the places we roam.</p>
        <a class="text-link" href="#">Meet Fieldwell ${s.arrow}</a>
      </div>
    </section>
  </main>

  <footer>
    <a class="brand footer-brand" href="#"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>FIELDWELL</span></a>
    <p>For nights outside.</p>
  </footer>

  <div class="mobile-menu" aria-hidden="true">
    <button class="icon-button close-menu" aria-label="Close menu">${s.close}</button>
    <nav aria-label="Mobile navigation">
      <a href="#shop">Tents ${s.chevron}</a>
      <a href="#shop">Chairs ${s.chevron}</a>
      <a href="#shop">Mattresses ${s.chevron}</a>
      <a href="#story">Our story ${s.chevron}</a>
    </nav>
  </div>
`;const o=document.querySelector(".mobile-menu"),c=document.querySelector(".menu-button"),h=document.querySelector(".close-menu");function n(t){o.classList.toggle("open",t),o.setAttribute("aria-hidden",String(!t)),c.setAttribute("aria-expanded",String(t)),document.body.classList.toggle("menu-open",t)}c.addEventListener("click",()=>n(!0));h.addEventListener("click",()=>n(!1));o.querySelectorAll("a").forEach(t=>t.addEventListener("click",()=>n(!1)));
