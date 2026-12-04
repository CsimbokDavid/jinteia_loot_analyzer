(function () {
  "use strict";
  const CFG = window.SITE_CONFIG || {};

  /* ---------- Header + nav ---------- */
  const header = document.querySelector(".site-header");
  const onScroll = () => header && header.classList.toggle("scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const toggle = document.querySelector(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open);
    });
    document.querySelectorAll(".nav-links a").forEach((a) =>
      a.addEventListener("click", () => document.body.classList.remove("nav-open"))
    );
  }

  /* ---------- Reveal on scroll ---------- */
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px" })
    : null;
  const observeReveal = (root = document) =>
    root.querySelectorAll(".reveal:not(.in)").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));
  observeReveal();

  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ============================================================
     PORTFÓLIÓ / INSTAGRAM
     ============================================================ */
  const grid = document.querySelector("[data-ig-grid]");
  if (!grid) return;
  const limit = parseInt(grid.dataset.limit || "0", 10) || Infinity;

  const CATS = {
    portre: "Portré",
    paros: "Páros",
    csoport: "Csoportos",
    rendezveny: "Rendezvény",
    sport: "Sport",
    allat: "Állatos",
  };

  // Hashtag / kulcsszó alapján kategória (Behold módban a poszt szövegéből)
  const guessCat = (text = "") => {
    const t = text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    if (/paros|jegyes|couple|szerelm/.test(t)) return "paros";
    if (/csoport|baratnok|baratok|group|csalad/.test(t)) return "csoport";
    if (/rendezveny|szindarab|eskuvo|event|szinhaz|konce/.test(t)) return "rendezveny";
    if (/sport|meccs|verseny|edzes/.test(t)) return "sport";
    if (/kutya|macska|allat|lo\b|pet|dog|cat/.test(t)) return "allat";
    return "portre";
  };

  /* ---- Demó adatok (amíg nincs Instagram összekötve) ---- */
  const img = (seed, w = 900, h = 1125) => `https://picsum.photos/seed/${seed}/${w}/${h}?grayscale`;
  const demo = [
    ["dl-a1", 3, "portre", "Csendes délután a Duna-parton"],
    ["dl-b2", 4, "paros", "Mi ketten – jegyesfotózás"],
    ["dl-c3", 1, "portre", "Fény és árnyék"],
    ["dl-d4", 3, "csoport", "Barátnők, egy délután"],
    ["dl-e5", 2, "rendezveny", "Premier előtti pillanatok"],
    ["dl-f6", 3, "allat", "Legjobb barát"],
    ["dl-g7", 2, "sport", "Lendület"],
    ["dl-h8", 4, "portre", "Városi séta, Budapest"],
    ["dl-i9", 3, "paros", "Naplemente a réten"],
    ["dl-j10", 1, "portre", "Szabadon"],
    ["dl-k11", 3, "csoport", "Ballagás előtt"],
    ["dl-l12", 2, "rendezveny", "A színfalak mögött"],
  ].map(([seed, n, cat, caption]) => ({
    images: Array.from({ length: n }, (_, i) => img(`${seed}-${i}`)),
    thumb: img(`${seed}-0`, 600, 750),
    caption, cat,
    link: `https://www.instagram.com/${CFG.instagramHandle || ""}/`,
  }));

  /* ---- Behold.so JSON feed → egységes formátum ---- */
  const normalizeBehold = (json) => {
    const list = Array.isArray(json) ? json : json.posts || [];
    const pick = (x) =>
      (x.sizes && ((x.sizes.large && x.sizes.large.mediaUrl) || (x.sizes.medium && x.sizes.medium.mediaUrl))) ||
      (x.mediaType === "VIDEO" ? x.thumbnailUrl : x.mediaUrl);
    return list.map((p) => {
      const kids = p.children && p.children.length ? p.children : [p];
      const caption = p.prunedCaption || p.caption || "";
      const tags = (p.hashtags || []).join(" ");
      return {
        images: kids.map(pick).filter(Boolean),
        thumb: (p.sizes && p.sizes.medium && p.sizes.medium.mediaUrl) || pick(p),
        caption: caption.split("\n")[0].slice(0, 120),
        cat: guessCat(tags + " " + (p.caption || "")),
        link: p.permalink,
      };
    }).filter((p) => p.images.length);
  };

  /* ---- Saját, kézzel feltöltött képek (config: localPosts) ---- */
  const normalizeLocal = (list = []) => list.map((p) => ({
    images: p.images || [],
    thumb: p.thumb || (p.images || [])[0],
    caption: p.caption || "",
    cat: p.cat || guessCat(p.caption),
    link: p.link || `https://www.instagram.com/${CFG.instagramHandle || ""}/`,
  })).filter((p) => p.images.length);

  /* ---- Feed lekérés böngésző-gyorsítótárral (spórol a Behold kerettel) ---- */
  const CACHE_KEY = "dl-ig-feed";
  const CACHE_MS = (CFG.cacheHours || 6) * 3600 * 1000;
  async function loadFeed(url) {
    try {
      const c = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
      if (c && c.url === url && Date.now() - c.t < CACHE_MS) return c.data;
    } catch (e) { /* nincs tároló – sima lekérés */ }
    const res = await fetch(url);
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    try { localStorage.setItem(CACHE_KEY, JSON.stringify({ url, t: Date.now(), data })); } catch (e) {}
    return data;
  }

  let posts = [];
  const carouselIcon =
    '<svg class="multi" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.5"><rect x="7" y="7" width="13" height="13" rx="1.5"/><path d="M4 16V5.5A1.5 1.5 0 0 1 5.5 4H16"/></svg>';

  const renderGrid = (list) => {
    posts = list.slice(0, limit);
    grid.className = "ig-grid";
    grid.innerHTML = posts.map((p, i) => `
      <button class="ig-item reveal" data-i="${i}" data-cat="${p.cat}" aria-label="${escapeHtml(p.caption || "Kép megnyitása")}">
        <img src="${p.thumb}" alt="${escapeHtml(p.caption)}" loading="lazy">
        ${p.images.length > 1 ? carouselIcon : ""}
        <span class="overlay"><span>${escapeHtml(p.caption)}</span><small>${CATS[p.cat] || ""}${p.images.length > 1 ? " · " + p.images.length + " kép" : ""}</small></span>
      </button>`).join("");
    grid.querySelectorAll(".ig-item").forEach((el) =>
      el.addEventListener("click", () => openLightbox(+el.dataset.i, 0))
    );
    observeReveal(grid);
    setupFilters();
  };

  const renderEmbeds = (urls) => {
    grid.className = "ig-embeds";
    grid.innerHTML = urls.slice(0, limit).map((u) =>
      `<blockquote class="instagram-media" data-instgrm-permalink="${u}" data-instgrm-version="14"></blockquote>`
    ).join("");
    document.querySelectorAll("[data-filters]").forEach((f) => (f.hidden = true));
    if (window.instgrm) window.instgrm.Embeds.process();
    else {
      const s = document.createElement("script");
      s.async = true;
      s.src = "https://www.instagram.com/embed.js";
      document.body.appendChild(s);
    }
  };

  const showNote = (html) => {
    const note = document.querySelector("[data-ig-note]");
    if (note) { note.innerHTML = html; note.hidden = false; }
  };

  (async function init() {
    const local = normalizeLocal(CFG.localPosts);
    if (CFG.beholdFeedUrl) {
      try {
        const list = normalizeBehold(await loadFeed(CFG.beholdFeedUrl));
        if (!list.length) throw new Error("üres feed");
        return renderGrid(list.concat(local));
      } catch (err) {
        console.warn("Instagram feed nem tölthető be:", err);
      }
    }
    if (local.length) return renderGrid(local);
    if (CFG.instagramPosts && CFG.instagramPosts.length) return renderEmbeds(CFG.instagramPosts);
    renderGrid(demo);
    showNote('Demó képek láthatók. Az Instagram összekötéséhez töltsd ki a <code>photo/js/config.js</code> fájlt.');
  })();

  /* ---- Kategória szűrő ---- */
  function setupFilters() {
    const bar = document.querySelector("[data-filters]");
    if (!bar) return;
    const used = [...new Set(posts.map((p) => p.cat))];
    bar.innerHTML = `<button class="active" data-f="*">Összes</button>` +
      Object.keys(CATS).filter((k) => used.includes(k))
        .map((k) => `<button data-f="${k}">${CATS[k]}</button>`).join("");
    bar.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      bar.querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
      grid.querySelectorAll(".ig-item").forEach((it) =>
        it.classList.toggle("hide", b.dataset.f !== "*" && it.dataset.cat !== b.dataset.f)
      );
    });
  }

  /* ---- Lightbox lapozható carousellel ---- */
  let lb, track, dots, cap, cur = { p: 0, i: 0 };
  function buildLightbox() {
    lb = document.createElement("div");
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.innerHTML = `
      <div class="lb-stage">
        <div class="lb-track"></div>
        <button class="lb-btn lb-prev" aria-label="Előző">&#8592;</button>
        <button class="lb-btn lb-next" aria-label="Következő">&#8594;</button>
        <button class="lb-btn lb-close" aria-label="Bezárás">&times;</button>
      </div>
      <div class="lb-meta"><div class="lb-dots"></div><div class="lb-caption"></div></div>`;
    document.body.appendChild(lb);
    track = lb.querySelector(".lb-track");
    dots = lb.querySelector(".lb-dots");
    cap = lb.querySelector(".lb-caption");
    lb.querySelector(".lb-prev").onclick = () => step(-1);
    lb.querySelector(".lb-next").onclick = () => step(1);
    lb.querySelector(".lb-close").onclick = closeLightbox;
    lb.addEventListener("click", (e) => { if (e.target.classList.contains("lb-slide")) closeLightbox(); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    });
    // Swipe
    let x0 = null;
    const stage = lb.querySelector(".lb-stage");
    stage.addEventListener("pointerdown", (e) => (x0 = e.clientX));
    stage.addEventListener("pointerup", (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1);
    });
  }

  function openLightbox(p, i) {
    if (!lb) buildLightbox();
    load(p, i);
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    lb.classList.remove("open");
    document.body.style.overflow = "";
  }
  function load(p, i) {
    const post = posts[p];
    cur = { p, i };
    track.style.transition = "none";
    track.innerHTML = post.images.map((src) =>
      `<div class="lb-slide"><img src="${src.replace(/\/600\/750\?/, "/900/1125?")}" alt="${escapeHtml(post.caption)}"></div>`
    ).join("");
    dots.innerHTML = post.images.length > 1 ? post.images.map(() => "<i></i>").join("") : "";
    cap.innerHTML = `${escapeHtml(post.caption)}<br><a href="${post.link}" target="_blank" rel="noopener">Megnézem az Instagramon</a>`;
    show(i);
    requestAnimationFrame(() => (track.style.transition = ""));
  }
  function show(i) {
    cur.i = i;
    track.style.transform = `translateX(${-100 * i}%)`;
    dots.querySelectorAll("i").forEach((d, k) => d.classList.toggle("on", k === i));
  }
  // A carouselen belül lapoz, a végén a következő posztra ugrik
  function step(dir) {
    const visible = [...grid.querySelectorAll(".ig-item:not(.hide)")].map((el) => +el.dataset.i);
    const n = posts[cur.p].images.length;
    const ni = cur.i + dir;
    if (ni >= 0 && ni < n) return show(ni);
    const pos = visible.indexOf(cur.p);
    const np = visible[(pos + dir + visible.length) % visible.length];
    load(np, dir > 0 ? 0 : posts[np].images.length - 1);
  }

  function escapeHtml(s = "") {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
})();
