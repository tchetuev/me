/* =========================================================
   Igor Tchetuev — app logic
   i18n · discography · videos · UI
   ========================================================= */
(function () {
  "use strict";

  const LANG_NAMES = { en: "English", de: "Deutsch", fr: "Français", uk: "Українська" };
  const supported = (typeof LANGS !== "undefined") ? LANGS : ["en", "de", "fr", "uk"];

  function pickLang() {
    const url = new URLSearchParams(location.search).get("lang");
    if (url && supported.includes(url)) return url;
    const saved = localStorage.getItem("it_lang");
    if (saved && supported.includes(saved)) return saved;
    const nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    return supported.includes(nav) ? nav : "en";
  }

  let lang = pickLang();

  const t = (key) => (I18N[lang] && I18N[lang][key]) || (I18N.en && I18N.en[key]) || key;

  /* ---------- SVG icons ---------- */
  const ICON = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
    note: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>',
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/></svg>'
  };

  /* ---------- Apply i18n to static DOM ---------- */
  function applyI18n() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-html]").forEach(el => { el.innerHTML = t(el.getAttribute("data-i18n-html")); });
    document.querySelectorAll("[data-i18n-attr]").forEach(el => {
      el.getAttribute("data-i18n-attr").split(",").forEach(pair => {
        const [attr, key] = pair.split(":");
        el.setAttribute(attr.trim(), t(key.trim()));
      });
    });
    // reflect lang in nav links so switching keeps language
    document.querySelectorAll("a[data-navlink]").forEach(a => {
      const base = a.getAttribute("data-navlink");
      a.setAttribute("href", base + "?lang=" + lang);
    });
    renderLangMenu();
  }

  /* ---------- Language menu ---------- */
  function renderLangMenu() {
    document.querySelectorAll(".lang-menu").forEach(menu => {
      menu.innerHTML = supported.map(code =>
        `<button type="button" data-lang="${code}" aria-current="${code === lang}">
           ${LANG_NAMES[code]}<span class="code">${code}</span>
         </button>`).join("");
    });
    document.querySelectorAll(".lang-btn .current").forEach(el => { el.textContent = lang.toUpperCase(); });
  }

  function setLang(next) {
    if (!supported.includes(next) || next === lang) { closeLang(); return; }
    lang = next;
    localStorage.setItem("it_lang", lang);
    const url = new URL(location.href);
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);
    applyI18n();
    if (typeof window.__renderPage === "function") window.__renderPage();
    closeLang();
  }
  function closeLang() { document.querySelectorAll(".lang").forEach(l => l.setAttribute("data-open", "false")); }

  /* ---------- Header interactions ---------- */
  function initHeader() {
    const header = document.querySelector(".site-header");
    const onScroll = () => header && header.classList.toggle("scrolled", window.scrollY > 10);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".lang-btn");
      if (btn) {
        const l = btn.closest(".lang");
        const open = l.getAttribute("data-open") === "true";
        closeLang();
        l.setAttribute("data-open", String(!open));
        return;
      }
      const choice = e.target.closest(".lang-menu button");
      if (choice) { setLang(choice.getAttribute("data-lang")); return; }
      if (!e.target.closest(".lang")) closeLang();
    });

    const toggle = document.querySelector(".menu-toggle");
    const links = document.querySelector(".nav-links");
    if (toggle && links) {
      toggle.addEventListener("click", () => {
        const open = links.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
        // show a language chooser inside the mobile menu
        let inline = links.querySelector(".lang.mobile-shown");
        if (open && !inline) {
          const l = document.createElement("div");
          l.className = "lang mobile-shown"; l.setAttribute("data-open", "true");
          l.innerHTML = '<div class="lang-menu"></div>';
          links.appendChild(l);
          renderLangMenu();
        }
      });
      links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
        links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false");
      }));
    }
  }

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    els.forEach(e => io.observe(e));
  }

  /* ---------- Biography page ---------- */
  function renderBio() {
    const host = document.getElementById("bio-content");
    if (!host || typeof BIO === "undefined") return;
    const data = BIO[lang] || BIO.en;
    const eps = data.epigraphs.map(e =>
      `<blockquote class="epigraph"><p>${e.q}</p><cite>${e.c}</cite></blockquote>`).join("");
    const paras = data.paras.map((p, i) =>
      `<p class="${i === 0 ? "bio-lead" : ""}">${p}</p>`).join("");
    host.innerHTML = `<div class="epigraphs">${eps}</div><div class="bio-body">${paras}</div>`;
  }

  /* ---------- Discography page ---------- */
  function coverSources(slug) {
    return `<img src="assets/img/covers/${slug}.jpg" alt="" loading="lazy" decoding="async"
      onerror="this.onerror=null;this.src='assets/img/covers/${slug}.webp'">`;
  }
  // Use <picture> for webp + jpg fallback
  function picture(dir, slug, alt, cls) {
    return `<picture>
      <source type="image/webp" srcset="assets/img/${dir}/${slug}.webp">
      <img src="assets/img/${dir}/${slug}.jpg" alt="${alt || ""}" class="${cls || ""}" loading="lazy" decoding="async">
    </picture>`;
  }

  let activeFilter = "all";
  function composerFilters() {
    const set = new Map();
    ALBUMS.forEach(a => { const key = a.filterKey || a.composer.split(" ").slice(-1)[0]; });
    // Build curated filter groups
    return [
      { key: "all", label: t("disc.filter.all") },
      { key: "Beethoven", label: "Beethoven" },
      { key: "Schnittke", label: "Schnittke" },
      { key: "Schubert", label: "Schubert" },
      { key: "Chopin", label: "Chopin" },
      { key: "Prokofiev", label: "Prokofiev" },
      { key: "Rachmaninov", label: "Rachmaninov / Mussorgsky" },
      { key: "Schumann", label: "Schumann" },
      { key: "Scriabin", label: "Scriabin" },
      { key: "Medtner", label: "Medtner" }
    ];
  }
  function matchesFilter(a, key) {
    if (key === "all") return true;
    return (a.composer + " " + a.title).toLowerCase().includes(key.toLowerCase());
  }

  function renderDisc() {
    const grid = document.getElementById("disc-grid");
    if (!grid || typeof ALBUMS === "undefined") return;

    const filterBar = document.getElementById("disc-filters");
    if (filterBar) {
      filterBar.innerHTML = composerFilters().map(f =>
        `<button class="chip" data-filter="${f.key}" aria-pressed="${f.key === activeFilter}">${f.label}</button>`).join("");
    }

    const items = ALBUMS.filter(a => matchesFilter(a, activeFilter));
    grid.innerHTML = items.map((a, i) => `
      <button class="album reveal" data-album="${a.id}" style="transition-delay:${Math.min(i * 40, 300)}ms">
        <span class="cover">${picture("covers", a.cover, a.composer + " — " + a.title)}
          <span class="play">${ICON.play}</span></span>
        <span class="meta">
          <span class="year">${a.year}</span>
          <span class="composer">${a.composer}</span>
          <span class="atitle">${a.title}</span>
        </span>
      </button>`).join("");
    initReveal();
  }

  function storeLinks(a) {
    const out = [];
    if (a.buy) out.push(`<a class="btn btn-primary" href="${a.buy}" target="_blank" rel="noopener">${ICON.cart}${t("disc.buy")}</a>`);
    out.push(`<a class="store" href="${LINKS.apple}" target="_blank" rel="noopener">Apple Music ${ICON.ext}</a>`);
    out.push(`<a class="store" href="${LINKS.spotify}" target="_blank" rel="noopener">Spotify ${ICON.ext}</a>`);
    out.push(`<a class="store" href="${LINKS.amazon}" target="_blank" rel="noopener">Amazon ${ICON.ext}</a>`);
    return out.join("");
  }

  function openModal(id) {
    const a = ALBUMS.find(x => x.id === id); if (!a) return;
    const root = document.getElementById("album-modal");
    const withLine = a.with ? `<p class="with">${t("disc.with")} ${a.with}</p>` : "";
    const labelLine = a.label ? `<span class="label">${a.label}</span>` : "";
    const works = a.works.map(w => `
      <div class="work ${w.w ? "" : "untitled"}">
        ${w.w ? `<p class="wname">${w.w}</p>` : ""}
        <ol>${w.t.map(x => `<li>${x}</li>`).join("")}</ol>
      </div>`).join("");
    root.querySelector(".modal").innerHTML = `
      <button class="modal-close" aria-label="${t("disc.close")}">
        <svg viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      <div class="modal-head">
        <div class="cover">${picture("covers", a.cover, "")}</div>
        <div>
          <span class="year">${a.year}</span>
          <h3>${a.composer}</h3>
          <p class="atitle">${a.title}</p>
          ${withLine}${labelLine}
          <div class="modal-actions">${storeLinks(a)}</div>
        </div>
      </div>
      <div class="modal-body">
        <h4>${t("disc.tracklist")}</h4>
        ${works}
      </div>`;
    root.classList.add("open");
    document.body.style.overflow = "hidden";
    root.querySelector(".modal-close").focus();
  }
  function closeModal() {
    const root = document.getElementById("album-modal");
    if (!root) return;
    root.classList.remove("open");
    document.body.style.overflow = "";
  }

  function initDisc() {
    const grid = document.getElementById("disc-grid");
    if (!grid) return;
    document.addEventListener("click", (e) => {
      const chip = e.target.closest(".chip[data-filter]");
      if (chip) { activeFilter = chip.getAttribute("data-filter"); renderDisc(); return; }
      const alb = e.target.closest(".album[data-album]");
      if (alb) { openModal(alb.getAttribute("data-album")); return; }
      if (e.target.closest(".modal-close") || e.target.classList.contains("modal-backdrop")) closeModal();
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });
  }

  /* ---------- Videos page ---------- */
  function renderVideos() {
    const grid = document.getElementById("video-grid");
    if (!grid || typeof VIDEOS === "undefined") return;
    grid.innerHTML = VIDEOS.map((v, i) => {
      const title = v.title[lang] || v.title.en;
      // playlist thumbnail via a representative; use YouTube playlist hqdefault not available, so use an inline gradient + label
      const fallback = "assets/img/photos/photo-19.jpg";
      return `
      <article class="vcard reveal" style="transition-delay:${Math.min(i * 50, 300)}ms">
        <div class="vframe" data-playlist="${v.id}" role="button" tabindex="0" aria-label="${t("videos.watch")}: ${title}">
          <img src="${v.thumb}" alt="${title}" loading="lazy" decoding="async"
               onerror="this.onerror=null;this.src='${fallback}'">
          <span class="vtag">${t("nav.videos")}</span>
          <span class="vplay">${ICON.play}</span>
        </div>
        <div class="vmeta">
          <h3>${title}</h3>
          <a class="ylink" href="https://www.youtube.com/playlist?list=${v.id}" target="_blank" rel="noopener">${t("videos.youtube")} ↗</a>
        </div>
      </article>`;
    }).join("");
    initReveal();
  }
  function initVideos() {
    const grid = document.getElementById("video-grid");
    if (!grid) return;
    const load = (frame) => {
      const id = frame.getAttribute("data-playlist");
      frame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/videoseries?list=${id}&autoplay=1&rel=0"
        title="YouTube playlist" allow="accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;picture-in-picture"
        allowfullscreen></iframe>`;
    };
    grid.addEventListener("click", (e) => { const f = e.target.closest(".vframe[data-playlist]"); if (f) load(f); });
    grid.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ")) { const f = e.target.closest(".vframe[data-playlist]"); if (f) { e.preventDefault(); load(f); } }
    });
  }

  /* ---------- Boot ---------- */
  window.__renderPage = function () {
    renderBio(); renderDisc(); renderVideos();
  };

  document.addEventListener("DOMContentLoaded", () => {
    applyI18n();
    initHeader();
    initDisc();
    initVideos();
    window.__renderPage();
    initReveal();
    document.body.classList.add("ready");
  });
})();
