(() => {
  const OWNER = "sf49ers64";
  const CACHE_KEY = "parlour_github_releases_v1";
  const CACHE_TTL_MS = 15 * 60 * 1000;
  const FINISH_STORAGE_KEY = "parlour_table_finish";

  const games = window.PARLOUR_GAMES || [];
  const mentors = window.PARLOUR_MENTORS || [];

  /** Live release state keyed by game slug, pre-populated with baked-in fallbacks */
  const releaseState = new Map();
  for (const game of games) {
    releaseState.set(game.slug, { ...game.fallback, live: false });
  }

  let activeModalTrigger = null;

  /* --------------------------------------------------------------------------
     Table Finish Switcher (Emerald Baize / Crimson Velvet / Navy / Walnut)
     -------------------------------------------------------------------------- */
  function initTableFinishPicker() {
    const swatches = document.querySelectorAll(".finish-swatch");
    const applyFinish = (finish) => {
      const valid = ["emerald", "crimson", "navy", "walnut"].includes(finish) ? finish : "emerald";
      document.documentElement.setAttribute("data-finish", valid);
      swatches.forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.dataset.finish === valid));
      });
      try {
        localStorage.setItem(FINISH_STORAGE_KEY, valid);
      } catch (_) {
        // Ignore storage errors in private browsing
      }
    };

    try {
      const saved = localStorage.getItem(FINISH_STORAGE_KEY);
      if (saved) applyFinish(saved);
    } catch (_) {
      // Default emerald
    }

    swatches.forEach((btn) => {
      btn.addEventListener("click", () => applyFinish(btn.dataset.finish));
    });
  }

  /* --------------------------------------------------------------------------
     Hero Quick-Jump Showcase List
     -------------------------------------------------------------------------- */
  function renderHeroShowcase() {
    const list = document.getElementById("hero-showcase-list");
    if (!list) return;
    list.innerHTML = "";

    for (const game of games) {
      const rel = releaseState.get(game.slug);
      const li = document.createElement("li");
      li.className = "showcase-item";

      const link = document.createElement("a");
      link.href = `#game-${game.slug}`;

      const icon = document.createElement("img");
      icon.className = "showcase-icon";
      icon.src = game.icon;
      icon.alt = `${game.title} icon`;
      icon.width = 42;
      icon.height = 42;

      const meta = document.createElement("span");
      meta.className = "showcase-meta";

      const name = document.createElement("span");
      name.className = "showcase-name";
      name.textContent = game.title;

      const sub = document.createElement("span");
      sub.className = "showcase-sub";
      sub.textContent = game.tagline;

      meta.append(name, sub);

      const badges = document.createElement("span");
      badges.className = "showcase-badges";

      if (game.webUrl) {
        const webBadge = document.createElement("span");
        webBadge.className = "showcase-web-badge";
        webBadge.textContent = "Web";
        badges.appendChild(webBadge);
      }

      const ver = document.createElement("span");
      ver.className = "showcase-ver";
      ver.id = `showcase-ver-${game.slug}`;
      ver.textContent = rel.tag;
      badges.appendChild(ver);

      link.append(icon, meta, badges);
      li.appendChild(link);
      list.appendChild(li);
    }
  }

  /* --------------------------------------------------------------------------
     Games Collection Grid
     -------------------------------------------------------------------------- */
  function createDownloadSvg() {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", "17");
    svg.setAttribute("height", "17");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2.2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML =
      '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>' +
      '<polyline points="7 10 12 15 17 10"/>' +
      '<line x1="12" y1="15" x2="12" y2="3"/>';
    return svg;
  }

  function createPlayWebSvg() {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", "17");
    svg.setAttribute("height", "17");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2.1");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML =
      '<circle cx="12" cy="12" r="10"/>' +
      '<polygon points="10 8 16 12 10 16 10 8" fill="currentColor" stroke="none"/>';
    return svg;
  }

  function renderGamesGrid() {
    const grid = document.getElementById("games-grid");
    if (!grid) return;
    grid.innerHTML = "";

    for (const game of games) {
      const rel = releaseState.get(game.slug);
      const repoUrl = `https://github.com/${OWNER}/${game.repo}`;

      const card = document.createElement("article");
      card.className = "game-card";
      card.id = `game-${game.slug}`;

      // Banner media + overlapping identity
      const media = document.createElement("div");
      media.className = "game-media";

      const banner = document.createElement("img");
      banner.className = "game-banner";
      banner.src = game.banner;
      banner.alt = `${game.title} parlour table preview`;
      banner.decoding = "async";
      banner.width = 960;
      banner.height = 536;

      const overlay = document.createElement("div");
      overlay.className = "game-media-overlay";

      const identity = document.createElement("div");
      identity.className = "game-identity";

      const icon = document.createElement("img");
      icon.className = "game-icon";
      icon.src = game.icon;
      icon.alt = `${game.title} app icon`;
      icon.width = 54;
      icon.height = 54;

      const titleWrap = document.createElement("div");
      titleWrap.className = "game-title-wrap";

      const title = document.createElement("h3");
      title.className = "game-title";
      title.textContent = game.title;

      const tagline = document.createElement("p");
      tagline.className = "game-tagline";
      tagline.textContent = game.tagline;

      titleWrap.append(title, tagline);
      identity.append(icon, titleWrap);

      const verTag = document.createElement("span");
      verTag.className = "game-version-tag";
      verTag.id = `card-ver-${game.slug}`;
      verTag.textContent = rel.tag;

      overlay.append(identity, verTag);
      media.append(banner, overlay);

      // Card body
      const body = document.createElement("div");
      body.className = "game-body";

      const desc = document.createElement("p");
      desc.className = "game-desc";
      desc.textContent = game.description;

      const roster = document.createElement("ul");
      roster.className = "game-roster";
      roster.setAttribute("aria-label", `Included in ${game.title}`);
      for (const item of game.roster) {
        const li = document.createElement("li");
        li.textContent = item;
        roster.appendChild(li);
      }

      // Footer actions
      const footer = document.createElement("div");
      footer.className = "game-footer";

      if (game.webUrl) {
        const webBtn = document.createElement("a");
        webBtn.className = "btn btn-web game-web-btn";
        webBtn.id = `web-btn-${game.slug}`;
        webBtn.href = game.webUrl;
        webBtn.target = "_blank";
        webBtn.rel = "noopener";

        const webMain = document.createElement("span");
        webMain.className = "game-download-main";
        webMain.append(createPlayWebSvg(), document.createTextNode("Play in Browser"));

        const webMeta = document.createElement("span");
        webMeta.className = "game-download-meta";
        webMeta.textContent = "Instant · Web";

        webBtn.append(webMain, webMeta);
        footer.appendChild(webBtn);
      }

      const dlBtn = document.createElement("a");
      dlBtn.className = "btn btn-primary game-download-btn";
      dlBtn.id = `download-btn-${game.slug}`;
      dlBtn.href = rel.apkUrl;
      dlBtn.rel = "noopener";

      const dlMain = document.createElement("span");
      dlMain.className = "game-download-main";
      dlMain.append(createDownloadSvg(), document.createTextNode("Download APK"));

      const dlMeta = document.createElement("span");
      dlMeta.className = "game-download-meta";
      dlMeta.id = `download-meta-${game.slug}`;
      dlMeta.textContent = rel.apkMb ? `${rel.tag} · ${rel.apkMb}` : rel.tag;

      dlBtn.append(dlMain, dlMeta);

      const secondaryRow = document.createElement("div");
      secondaryRow.className = "game-secondary-row";

      const detailsBtn = document.createElement("button");
      detailsBtn.type = "button";
      detailsBtn.className = "btn btn-ghost";
      detailsBtn.id = `details-btn-${game.slug}`;
      detailsBtn.textContent = "Release Notes";
      detailsBtn.addEventListener("click", () => openDetailsModal(game, detailsBtn));

      const sourceLink = document.createElement("a");
      sourceLink.className = "btn btn-ghost";
      sourceLink.href = repoUrl;
      sourceLink.target = "_blank";
      sourceLink.rel = "noopener";
      sourceLink.textContent = "GitHub Source";

      secondaryRow.append(detailsBtn, sourceLink);
      footer.append(dlBtn, secondaryRow);

      body.append(desc, roster, footer);
      card.append(media, body);
      grid.appendChild(card);
    }
  }

  /* --------------------------------------------------------------------------
     Meet the Mentors Grid
     -------------------------------------------------------------------------- */
  function renderMentors() {
    const grid = document.getElementById("mentors-grid");
    if (!grid) return;
    grid.innerHTML = "";

    for (const mentor of mentors) {
      const card = document.createElement("article");
      card.className = "mentor-card";

      const top = document.createElement("div");
      top.className = "mentor-top";

      const img = document.createElement("img");
      img.className = "mentor-portrait";
      img.src = mentor.portrait;
      img.alt = `Portrait of ${mentor.name}`;
      img.width = 84;
      img.height = 84;

      const head = document.createElement("div");

      const tier = document.createElement("span");
      tier.className = "mentor-tier";
      tier.textContent = mentor.tier;

      const name = document.createElement("h3");
      name.className = "mentor-name";
      name.textContent = mentor.name;

      const role = document.createElement("p");
      role.className = "mentor-role";
      role.textContent = mentor.role;

      head.append(tier, name, role);
      top.append(img, head);

      const bio = document.createElement("p");
      bio.className = "mentor-bio";
      bio.textContent = mentor.bio;

      const quote = document.createElement("blockquote");
      quote.className = "mentor-quote";
      quote.textContent = mentor.quote;

      card.append(top, bio, quote);
      grid.appendChild(card);
    }
  }

  /* --------------------------------------------------------------------------
     Live GitHub Releases Auto-Fetch (with 15-min sessionStorage cache)
     -------------------------------------------------------------------------- */
  function formatMegabytes(bytes) {
    if (!bytes || typeof bytes !== "number") return "";
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function applyReleaseToDom(slug) {
    const rel = releaseState.get(slug);
    if (!rel) return;

    const showcaseVer = document.getElementById(`showcase-ver-${slug}`);
    if (showcaseVer) showcaseVer.textContent = rel.tag;

    const cardVer = document.getElementById(`card-ver-${slug}`);
    if (cardVer) cardVer.textContent = rel.tag;

    const dlBtn = document.getElementById(`download-btn-${slug}`);
    if (dlBtn && rel.apkUrl) dlBtn.href = rel.apkUrl;

    const dlMeta = document.getElementById(`download-meta-${slug}`);
    if (dlMeta) {
      dlMeta.textContent = rel.apkMb ? `${rel.tag} · ${rel.apkMb}` : rel.tag;
    }
  }

  function loadCachedReleases() {
    try {
      const raw = sessionStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || Date.now() - parsed.savedAt > CACHE_TTL_MS) return null;
      return parsed.data || null;
    } catch (_) {
      return null;
    }
  }

  function saveCachedReleases(data) {
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), data }));
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  async function refreshGitHubReleases() {
    const statusEl = document.getElementById("release-sync-status");
    const cached = loadCachedReleases();

    if (cached) {
      for (const [slug, rel] of Object.entries(cached)) {
        releaseState.set(slug, { ...rel, live: true });
        applyReleaseToDom(slug);
      }
      if (statusEl) {
        statusEl.dataset.state = "live";
        statusEl.textContent = "Synced with GitHub Releases";
      }
      return;
    }

    const fetchedMap = {};
    let liveCount = 0;

    await Promise.all(
      games.map(async (game) => {
        try {
          const res = await fetch(
            `https://api.github.com/repos/${OWNER}/${game.repo}/releases/latest`,
            { headers: { Accept: "application/vnd.github+json" } }
          );
          if (!res.ok) return;
          const data = await res.json();
          const apkAsset = (data.assets || []).find((a) =>
            String(a.name || "").toLowerCase().endsWith(".apk")
          );
          const fallback = game.fallback;
          const updated = {
            tag: data.tag_name || fallback.tag,
            published: data.published_at ? data.published_at.slice(0, 10) : fallback.published,
            apkName: apkAsset ? apkAsset.name : fallback.apkName,
            apkUrl: apkAsset
              ? apkAsset.browser_download_url
              : data.html_url || `https://github.com/${OWNER}/${game.repo}/releases/latest`,
            apkMb: apkAsset ? formatMegabytes(apkAsset.size) : fallback.apkMb,
            notes: (data.body || "").trim() || fallback.notes,
            live: true
          };
          releaseState.set(game.slug, updated);
          fetchedMap[game.slug] = updated;
          applyReleaseToDom(game.slug);
          liveCount += 1;
        } catch (_) {
          // Keep baked-in fallback silently
        }
      })
    );

    if (liveCount > 0) {
      saveCachedReleases(fetchedMap);
      if (statusEl) {
        statusEl.dataset.state = "live";
        statusEl.textContent = "Synced live with GitHub Releases";
      }
    } else if (statusEl) {
      statusEl.dataset.state = "fallback";
      statusEl.textContent = "Showing latest release links";
    }
  }

  /* --------------------------------------------------------------------------
     Details & Release Notes Modal
     -------------------------------------------------------------------------- */
  function openDetailsModal(game, triggerEl) {
    const modal = document.getElementById("details-modal");
    if (!modal) return;

    activeModalTrigger = triggerEl || null;
    const rel = releaseState.get(game.slug);
    const repoUrl = `https://github.com/${OWNER}/${game.repo}`;

    document.getElementById("modal-icon").src = game.icon;
    document.getElementById("modal-icon").alt = `${game.title} icon`;
    document.getElementById("modal-title").textContent = game.title;
    document.getElementById("modal-subtitle").textContent =
      `${rel.tag} · Updated ${rel.published}${rel.apkMb ? ` · ${rel.apkMb}` : ""}`;

    const highlightsList = document.getElementById("modal-highlights");
    highlightsList.innerHTML = "";
    for (const h of game.highlights) {
      const li = document.createElement("li");
      li.textContent = h;
      highlightsList.appendChild(li);
    }

    document.getElementById("modal-release-heading").textContent = `Release Notes (${rel.tag})`;
    document.getElementById("modal-release-notes").textContent = rel.notes;

    const webBtn = document.getElementById("modal-web-btn");
    if (webBtn) {
      if (game.webUrl) {
        webBtn.href = game.webUrl;
        webBtn.hidden = false;
      } else {
        webBtn.href = "#";
        webBtn.hidden = true;
      }
    }

    const dlBtn = document.getElementById("modal-download-btn");
    dlBtn.href = rel.apkUrl;
    dlBtn.textContent = rel.apkMb ? `Download ${rel.tag} APK (${rel.apkMb})` : `Download ${rel.tag} APK`;

    document.getElementById("modal-releases-link").href = `${repoUrl}/releases`;
    document.getElementById("modal-repo-link").href = repoUrl;

    modal.dataset.open = "true";
    document.getElementById("modal-close-btn").focus();
  }

  function closeDetailsModal() {
    const modal = document.getElementById("details-modal");
    if (!modal || modal.dataset.open !== "true") return;
    modal.dataset.open = "false";
    if (activeModalTrigger) {
      activeModalTrigger.focus();
      activeModalTrigger = null;
    }
  }

  function initModalEvents() {
    const modal = document.getElementById("details-modal");
    const closeBtn = document.getElementById("modal-close-btn");
    if (!modal || !closeBtn) return;

    closeBtn.addEventListener("click", closeDetailsModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeDetailsModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDetailsModal();
    });
  }

  /* --------------------------------------------------------------------------
     Bootstrap
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initTableFinishPicker();
    renderHeroShowcase();
    renderGamesGrid();
    renderMentors();
    initModalEvents();
    refreshGitHubReleases();
  });
})();
