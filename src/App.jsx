import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { TabBar } from "glisse";
import "glisse/styles.css";
import Icon from "./components/Icon.jsx";
import FontCard from "./components/FontCard.jsx";
import FontPeekTile from "./components/FontPeekTile.jsx";
import PreviewDialog from "./components/PreviewDialog.jsx";
import CookieConsent from "./components/CookieConsent.jsx";
import LegalPage from "./components/LegalPage.jsx";
import SkeletonGrid from "./components/SkeletonGrid.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import { copyText, fontCssSnippet, formatCount, matchesTerms, normalize, slugFor, usableFont, FONT_VIEW } from "./lib/fonts.js";
import { track } from "./lib/analytics.js";
import { safeDecodePathSegment } from "./lib/routes.js";
import { FORMATS, formatFromPath } from "./lib/formats.js";
import { pickSeed, loadImageTheme, applyTheme } from "./lib/palette.js";

const API = "/api/fonts";
const INITIAL_VISIBLE = 20;

// Desktop has the room (and the CPU) for a bigger batch than a phone.
function loadBatchSize() {
  if (typeof window === "undefined" || !window.matchMedia) return 10;
  return window.matchMedia("(min-width: 1025px)").matches ? 20 : 10;
}
export default function App() {
  const isBrowse = window.location.pathname === "/browse" || window.location.pathname.startsWith("/browse/");
  const isAccount = window.location.pathname === "/account";
  const isDevelopers = window.location.pathname === "/developers" || window.location.pathname.startsWith("/developers/");
  const API_DOCS = "https://docs.ace-base.cc/projects/typace-api";
  const routeFormat = formatFromPath(window.location.pathname);
  const legalRoute = { "/privacy": "privacy", "/terms": "terms", "/cookies": "cookies", "/security": "security" }[window.location.pathname];
  const [fonts, setFonts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState(() => new URLSearchParams(window.location.search).get("search") || "");
  const [sort, setSort] = useState("az");
  const [formatFilter, setFormatFilter] = useState(routeFormat === "all" ? "all" : routeFormat);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [view, setView] = useState("card");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);
  const [selectedFont, setSelectedFont] = useState(null);
  const [copiedFont, setCopiedFont] = useState("");
  const [toast, setToast] = useState("");
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem("typace-theme");
      if (saved === "dark" || saved === "light") return saved;
    } catch {
      // The interface still works when browser storage is blocked.
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  const [commit, setCommit] = useState(null);
  const [navVisible, setNavVisible] = useState(true);
  const searchRef = useRef(null);
  const loadSentinelRef = useRef(null);
  const reduceMotion = useReducedMotion();

  async function loadCatalog(signal) {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(API, { headers: { Accept: "application/json" }, cache: "no-store", signal });
      if (!response.ok) {
        const failure = await response.json().catch(() => ({}));
        throw new Error(failure.error || ("Catalog request failed (" + response.status + ")"));
      }
      const payload = await response.json();
      const records = Array.isArray(payload) ? payload : Array.isArray(payload.fonts) ? payload.fonts : [];
      const usable = records.filter(usableFont);
      if (!usable.length) throw new Error("The catalog returned no usable font records.");
      setFonts(usable);
    } catch (cause) {
      if (cause?.name !== "AbortError") setError(cause instanceof Error ? cause.message : "Unable to load the font catalog.");
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    loadCatalog(controller.signal);
    return () => controller.abort();
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("typace-theme", theme); } catch { /* Non-persistent mode is still functional. */ }
  }, [theme]);
  // The accent and the specimen ink come from a random photo's dominant colour.
  // Runs once; the seed is persisted so the palette is stable across reloads.
  useEffect(() => {
    let active = true;
    const seed = pickSeed();
    loadImageTheme(seed).then((palette) => { if (active) applyTheme(palette); });
    return () => { active = false; };
  }, []);
  useEffect(() => {
    let active = true;
    fetch("/api/commit", { headers: { Accept: "application/json" }, cache: "no-store" })
      .then((response) => response.ok ? response.json() : null)
      .then((value) => { if (active && value && value.shortSha) setCommit(value); })
      .catch(() => {});
    return () => { active = false; };
  }, []);
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "")) {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => { setVisibleCount(INITIAL_VISIBLE); }, [query, sort, routeFormat, formatFilter]);
  useEffect(() => {
    let previousY = window.scrollY;
    let idleTimer;
    const onScroll = () => {
      const currentY = window.scrollY;
      if (currentY < 36 || currentY < previousY - 6) setNavVisible(true);
      else if (currentY > previousY + 6) setNavVisible(false);
      previousY = currentY;
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => setNavVisible(true), 720);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(idleTimer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const filtered = useMemo(() => {
    // Same token-prefix rule as /api/search, so a query the API answers cannot
    // show the empty state here. normalize() slugs both sides, which is why a
    // space, hyphen or stray punctuation in the box no longer breaks matching.
    const terms = normalize(query).split("-").filter(Boolean);
    const results = fonts.filter((font) => {
      const matchesFormat = (routeFormat === "all" || String(font.type).toLowerCase() === routeFormat) && (formatFilter === "all" || String(font.type).toLowerCase() === formatFilter);
      return matchesFormat && matchesTerms(font, terms);
    });
    results.sort((a, b) => {
      // Newest is the real add date from the manifest, not a "new" flag, so a
      // font keeps its position after the badge has aged out.
      if (sort === "new") {
        const left = Date.parse(String(a.createdAt || "")) || 0;
        const right = Date.parse(String(b.createdAt || "")) || 0;
        if (left !== right) return right - left;
      }
      const compare = String(a.name).localeCompare(String(b.name), undefined, { sensitivity: "base" });
      return sort === "za" ? -compare : compare;
    });
    return results;
  }, [fonts, query, sort, routeFormat, formatFilter]);

  // Keep the current result count in a ref so the observer itself stays stable.
  // Re-creating it on every increment made it fire again immediately while the
  // sentinel was still within the root margin, so batches landed unevenly.
  const resultCountRef = useRef(0);
  resultCountRef.current = filtered.length;
  const hasMore = isBrowse && visibleCount < filtered.length;

  useEffect(() => {
    if (!hasMore || loading || error) return;
    const sentinel = loadSentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      setVisibleCount((count) => {
        const total = resultCountRef.current;
        return count >= total ? count : Math.min(count + loadBatchSize(), total);
      });
    }, { rootMargin: "400px 0px", threshold: 0 });
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, loading, error]);

  const featuredFonts = useMemo(() => {
    if (filtered.length <= 6) return filtered;
    return Array.from({ length: 6 }, (_, index) => filtered[Math.round(index * (filtered.length - 1) / 5)]);
  }, [filtered]);

  const deepSlug = (() => {
    const match = window.location.pathname.match(/^\/browse\/font\/(.+)$/);
    if (!match) return "";
    const decoded = safeDecodePathSegment(match[1]);
    return decoded === null ? "" : decoded.replace(/\/+$/, "");
  })();

  function handleDownload(font, variant) {
    track("download_font", { font: font.name, variant });
  }

  function openFont(font) {
    if (font) track("open_font", { font: font.name, format: font.type });
    setSelectedFont(font);
    if (isBrowse && font) {
      const slug = slugFor(font);
      if (!slug) return;
      // One dialog visit is one history entry: prev/next replace the entry the
      // dialog already pushed instead of stacking a new one per arrow key.
      const opened = Boolean(window.history.state && window.history.state.typaceFont);
      const url = "/browse/font/" + slug;
      if (opened) window.history.replaceState({ ...window.history.state, typaceFont: slug }, "", url);
      else window.history.pushState({ typaceFont: slug, pushed: true }, "", url);
    }
  }
  function closeFont() {
    setSelectedFont(null);
    if (!isBrowse || !window.location.pathname.startsWith("/browse/font/")) return;
    // Opening pushed an entry, so closing steps back to it. Pushing another
    // entry left /browse/font/<slug> in the history and made Back reopen the
    // sheet the user had just dismissed.
    // An entry the app did not push (a deep link) has nothing behind it to
    // return to: back() would land on the deep-link URL and reopen its font.
    if (window.history.state && window.history.state.typaceFont && window.history.state.pushed) window.history.back();
    else window.history.replaceState({}, "", "/browse");
  }

  // Open the specimen named in a /browse/font/<slug> deep link.
  useEffect(() => {
    if (!deepSlug || !fonts.length) return;
    const match = fonts.find((item) => slugFor(item) === deepSlug);
    if (match) {
      setSelectedFont(match);
      if (!window.history.state?.typaceFont) window.history.replaceState({ typaceFont: deepSlug, pushed: false }, "", window.location.href);
    }
  }, [deepSlug, fonts]);

  // Keep the sheet in sync with browser back/forward.
  useEffect(() => {
    const onPop = () => {
      const match = window.location.pathname.match(/^\/browse\/font\/(.+)$/);
      if (match && fonts.length) {
        const slug = safeDecodePathSegment(match[1]);
        if (slug === null) {
          setSelectedFont(null);
          return;
        }
        setSelectedFont(fonts.find((item) => slugFor(item) === slug) || null);
      } else {
        setSelectedFont(null);
      }
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [fonts]);

  // Give specimens and format views a shareable, indexable title and canonical
  // URL. Canonicals point at the server-rendered pages so crawlers consolidate
  // on content they can read without JavaScript.
  useEffect(() => {
    const description = document.querySelector('meta[name="description"]');
    const canonical = document.querySelector('link[rel="canonical"]');
    const previousTitle = document.title;
    const previousDescription = description?.getAttribute("content") || "";
    const previousCanonical = canonical?.getAttribute("href") || "";
    let title = "";
    let descriptionText = "";
    let canonicalHref = "";
    if (selectedFont) {
      title = selectedFont.name + " Font — Preview & CSS | Typace";
      descriptionText = "Preview " + selectedFont.name + ", copy its CSS as @font-face, @import, or a <link> tag, or download the original " + String(selectedFont.type || "font").toUpperCase() + " file from Typace.";
      canonicalHref = "https://typace.ace-base.cc/font/" + slugFor(selectedFont);
    } else if (isBrowse && routeFormat !== "all") {
      title = routeFormat.toUpperCase() + " Fonts | Typace";
      descriptionText = "Browse " + routeFormat.toUpperCase() + " fonts published by Typace, with ready-to-use CSS and downloads.";
      canonicalHref = "https://typace.ace-base.cc/formats/" + routeFormat;
    }
    if (!title) {
      // Other routes (browse, developers, account, legal) canonicalize to themselves.
      const path = window.location.pathname.replace(/\/+$/, "");
      if (canonical) canonical.setAttribute("href", "https://typace.ace-base.cc" + (path || "/"));
      return undefined;
    }
    document.title = title;
    if (description) description.setAttribute("content", descriptionText);
    if (canonical) canonical.setAttribute("href", canonicalHref);
    return () => {
      document.title = previousTitle;
      if (description) description.setAttribute("content", previousDescription);
      if (canonical) canonical.setAttribute("href", previousCanonical);
    };
  }, [selectedFont, isBrowse, routeFormat, window.location.pathname]);

  async function handleCopy(font, language = "css") {
    try {
      // Generated locally from the catalog entry, so it is instant, always
      // available, and always matches the snippet shown in the preview.
      const snippet = fontCssSnippet(font, language);
      if (!snippet) throw new Error("No snippet to copy.");
      const ok = await copyText(snippet);
      if (!ok) throw new Error("Clipboard is unavailable.");
      track("copy_css", { font: font.name, variant: language });
      const label = { css: "CSS", html: "HTML", react: "React", next: "Next.js", vue: "Vue", svelte: "Svelte", tailwind: "Tailwind", astro: "Astro" }[language] || "CSS";
      setCopiedFont(font.file);
      setToast(label + " snippet copied for " + font.name);
      window.setTimeout(() => setCopiedFont(""), 1800);
      window.setTimeout(() => setToast(""), 2400);
    } catch {
      setToast("Couldn’t copy. Try again, or download the font file instead.");
      window.setTimeout(() => setToast(""), 3200);
    }
  }

  const selectedIndex = selectedFont ? filtered.findIndex((item) => item.file === selectedFont.file) : -1;
  const goPrev = selectedIndex > 0 ? () => openFont(filtered[selectedIndex - 1]) : null;
  const goNext = selectedIndex >= 0 && selectedIndex < filtered.length - 1 ? () => openFont(filtered[selectedIndex + 1]) : null;

  if (legalRoute) return <><LegalPage page={legalRoute} /><CookieConsent /></>;

  return (
    <div className={"app-shell" + (isBrowse ? " browse-page" : isAccount ? " account-page" : isDevelopers ? " developers-route" : " home-page")}>
      <header className="site-header">
        <div className="app-bar">
        <a className="brand" href="/" aria-label="Typace home">
          <span className="brand-word">Typace</span>
          <span className="brand-beta">BETA</span>
        </a>
        {/* Account lives on the landing page only — inside the app the nav tab covers it. */}
        {!isBrowse && !isAccount && !isDevelopers && (
          <div className="header-actions account-menu">
            <a className="header-account-link" href="/account"><Icon name="user-circle" /><span>Account</span></a>
            <details className="account-popover">
              <summary aria-label="Account settings" title="Account settings"><Icon name="settings-02" /></summary>
              <div className="account-popover-panel">
                <p className="account-popover-title">Preferences</p>
                <button className="account-setting" type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}><Icon name={theme === "dark" ? "sun-03" : "moon-02"} /><span>{theme === "dark" ? "Light appearance" : "Dark appearance"}</span></button>
                <button className="account-setting" type="button" onClick={() => { window.dispatchEvent(new Event("typace:cookie-settings")); document.querySelector(".account-popover")?.removeAttribute("open"); }}><Icon name="cookie" /><span>Cookie settings</span></button>
                <a className="account-setting" href="/cookies" onClick={() => document.querySelector(".account-popover")?.removeAttribute("open")}><Icon name="file-02" /><span>Cookie policy</span><Icon name="arrow-up-right-01" /></a>
              </div>
            </details>
            <a className="header-cta" href="/browse">Browse library <Icon name="arrow-up-right-01" /></a>
          </div>
        )}
        </div>
      </header>

      {/* Rendered OUTSIDE <header> on purpose. The sticky header uses backdrop-filter,
          which makes it the containing block for position:fixed children — that is why
          the docked nav kept rendering at the top of the header instead of the bottom
          of the viewport. As a sibling of the header it is fixed to the viewport again. */}
      {(isBrowse || isAccount || isDevelopers) && (
        <nav className={"main-nav floating-nav" + (navVisible ? " nav-visible" : " nav-hidden")} aria-label="Main navigation">
          <TabBar
            items={[
              { value: "account", label: "Account", icon: <Icon name="user-circle" />, href: "/account" },
              { value: "browse", label: "Explore", icon: <Icon name="compass" />, href: "/browse" },
              { value: "developers", label: "Developer", icon: <Icon name="code" />, href: "/developers" },
            ]}
            value={isAccount ? "account" : isBrowse ? "browse" : "developers"}
          />
        </nav>
      )}

      <main>
        {!isBrowse && !isAccount && !isDevelopers && <motion.section className="hero" aria-labelledby="hero-title" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: "easeOut" }}>
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> THE FONT CATALOG</p>
            <h1 id="hero-title">Just a font library,<br /> <em>but not your average one.</em></h1>
            <p className="hero-description">A font library with a little more character. Preview typefaces, copy their CSS, and download the original files.</p>
            <a className="hero-link" href="/browse">Open the font library <Icon name="arrow-up-right-01" /></a>
          </div>
          <div className="hero-art hero-tagline-panel" role="group" aria-label="Typace tagline">
            <span className="hero-panel-index">TYPE LIBRARY / 001</span>
            <p>Just a font library,<br /><em>but not your average one.</em></p>
            <span className="hero-panel-foot">TYPOGRAPHY / 001</span>
          </div>
        </motion.section>}

        {isBrowse && <section className="browse-intro"><p className="eyebrow">THE TYPE LIBRARY</p><h1>Find your <em>type.</em></h1><p>Preview, copy CSS, or download the original font file.</p></section>}

        {isAccount && <section className="account-page-content">
          <p className="eyebrow">ACCOUNT / PREFERENCES</p>
          <h1>Your <em>settings.</em></h1>
          <p className="account-lede">Control how Typace looks and manage your privacy preferences on this device.</p>
          <div className="account-overview-grid account-settings-grid">
            <article className="account-overview-card">
              <span className="account-card-index">01 / APPEARANCE</span><Icon name="sun-03" />
              <h2>Color theme</h2><p>Choose the appearance that works best for your screen.</p>
              <button className="account-inline-link account-action-link" type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}><Icon name={theme === "dark" ? "sun-03" : "moon-02"} /> Switch to {theme === "dark" ? "light" : "dark"}</button>
            </article>
            <article className="account-overview-card">
              <span className="account-card-index">02 / PRIVACY</span><Icon name="cookie" />
              <h2>Cookie settings</h2><p>Manage optional analytics consent. Essential site functionality remains available either way.</p>
              <button className="account-inline-link account-action-link" type="button" onClick={() => window.dispatchEvent(new Event("typace:cookie-settings"))}>Manage cookie consent <Icon name="arrow-up-right-01" /></button>
              <a className="account-inline-link" href="/cookies">Read cookie policy <Icon name="arrow-up-right-01" /></a>
            </article>
            <article className="account-overview-card">
              <span className="account-card-index">03 / APPS</span><Icon name="grid-view" />
              <h2>Intridium Dock</h2><p>Open the Intridium Dock — your launcher for apps and quick links.</p>
              <a className="account-inline-link" href="https://intridium.com/d/tabgl" target="_blank" rel="noreferrer">Open Intridium Dock <Icon name="arrow-up-right-01" /></a>
            </article>
            <article className="account-overview-card">
              <span className="account-card-index">04 / CONTACT</span><Icon name="mail-01" />
              <h2>Contact us</h2><p>Questions, feedback, or font submissions — reach us by email.</p>
              <a className="account-inline-link" href="mailto:hello@ace-base.cc">hello@ace-base.cc <Icon name="arrow-up-right-01" /></a>
            </article>
          </div>
        </section>}

        {isDevelopers && <section className="developers-page"><p className="eyebrow">TYPOGRAPHY API / 002</p><h1>Build with <em>type.</em></h1><p className="developers-lede">Browse the API reference, fetch the catalog, and use the font files in your projects.</p><div className="developer-panels"><a className="developer-panel developer-panel-primary" href={API_DOCS} target="_blank" rel="noreferrer"><span className="developer-panel-index">01 / REFERENCE</span><Icon name="book-open-01" /><h2>API documentation</h2><p>Endpoints, request formats, responses, and integration details.</p><span className="developer-panel-link">Open API docs <Icon name="arrow-up-right-01" /></span></a><a className="developer-panel" href="/api/fonts"><span className="developer-panel-index">02 / DATA</span><Icon name="database-02" /><h2>Font catalog</h2><p>Inspect the live catalog response and available font metadata.</p><span className="developer-panel-link">View catalog JSON <Icon name="arrow-up-right-01" /></span></a><article className="developer-panel"><span className="developer-panel-index">03 / ABOUT</span><Icon name="type-01" /><h2>About Typace</h2><p>A focused font library for previewing typefaces, copying CSS, and downloading original font files.</p><span className="developer-panel-link">Typography, ready to use</span></article><a className="developer-panel" href="/api/openapi.json"><span className="developer-panel-index">04 / SCHEMA</span><Icon name="file-code" /><h2>OpenAPI schema</h2><p>Machine-readable endpoint definitions for clients and tooling.</p><span className="developer-panel-link">View schema <Icon name="arrow-up-right-01" /></span></a></div><div className="developer-code"><p className="eyebrow">QUICK START</p><h2>Start with the catalog endpoint.</h2><code>GET https://typace.ace-base.cc/api/fonts</code><button className="button button-secondary" type="button" onClick={() => { copyText("https://typace.ace-base.cc/api/fonts").then((ok) => setToast(ok ? "Catalog endpoint copied" : "Could not copy endpoint")); }}> <Icon name="copy-01" /> Copy endpoint</button></div></section>}

        

                {!isDevelopers && !isAccount && <section className={"library-section" + (isBrowse ? " full-library" : " featured-library")} id="library" aria-labelledby="library-title">
          <div className="section-heading">
            <div><p className="eyebrow">{isBrowse ? "THE COLLECTION" : "CURATED SPECIMENS / 06"}</p><h2 id="library-title">{isBrowse ? <>All typefaces</> : <>A few good <em>typefaces.</em></>}</h2></div>
            {isBrowse ? <p className="section-note">Search by name or format. Preview, copy the CSS, and download the original file.</p> : <a className="all-fonts-link" href="/browse">View all {formatCount(fonts.length)} fonts <Icon name="arrow-up-right-01" /></a>}
          </div>
          {isBrowse && <div className="library-toolbar">
            <label className="search-box">
              <Icon name="search-01" /><span className="sr-only">Search fonts</span>
              <input ref={searchRef} type="search" value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && query.trim()) track("font_search", { result_count: filtered.length }); }} placeholder="Search fonts…" autoComplete="off" />
              {query && <button type="button" className="clear-search" onClick={() => { setQuery(""); searchRef.current?.focus(); }} aria-label="Clear search"><Icon name="cancel-01" /></button>}
              <kbd>/</kbd>
            </label>
            <button className={"mobile-filter-toggle" + (filtersOpen ? " is-open" : "")} type="button" onClick={() => setFiltersOpen((open) => !open)} aria-expanded={filtersOpen} aria-controls="catalog-filters" aria-label="Sort and filter fonts"><Icon name="filter" /><span>Filter</span>{(formatFilter !== "all" || sort !== "az") && <i aria-hidden="true" />}</button>
            <div className={"catalog-filters" + (filtersOpen ? " filters-open" : "")} id="catalog-filters">
              <label className="sort-control"><span className="sr-only">Sort fonts</span><Icon name="sorting-05" /><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="new">Date added</option><option value="az">Name A–Z</option><option value="za">Name Z–A</option></select></label>
              <label className="format-control"><span className="sr-only">Filter file format</span><select value={formatFilter} onChange={(event) => { const value = event.target.value; setFormatFilter(value); if (isBrowse) window.history.replaceState({}, "", value === "all" ? "/browse" : "/browse/" + value); }}><option value="all">All formats</option>{FORMATS.map((format) => <option key={format.type} value={format.type}>{format.label}</option>)}</select></label>
              <div className="view-switch" role="group" aria-label="Font layout">
                <button type="button" className={view === "card" ? "active" : ""} onClick={() => setView("card")} aria-pressed={view === "card"} aria-label="Card view"><Icon name="grid-view" /></button>
                <button type="button" className={view === "peek" ? "active" : ""} onClick={() => setView("peek")} aria-pressed={view === "peek"} aria-label="Peek view"><Icon name="list-view" /></button>
              </div>
            </div>
          </div>}
          {isBrowse && <div className="browse-result-line"><span className="result-count" aria-live="polite">{loading ? <span className="skeleton-line skeleton-count" aria-hidden="true" /> : formatCount(filtered.length) + (filtered.length === 1 ? " font" : " fonts")}</span>{(query || formatFilter !== "all" || routeFormat !== "all") && <button type="button" className="text-link clear-filters" onClick={() => { setQuery(""); setFormatFilter("all"); window.history.replaceState({}, "", "/browse"); }}>Clear filters <Icon name="cancel-01" /></button>}</div>}

          {loading && <SkeletonGrid count={isBrowse ? 8 : 6} label="Loading fonts…" />}
          {!loading && error && <div className="error-state" role="alert"><span className="error-icon"><Icon name="alert-circle" /></span><div><h3>The catalog did not load.</h3><p>{error}</p><button className="button button-primary" type="button" onClick={() => loadCatalog()}><Icon name="refresh" /> Try again</button></div></div>}
          {!loading && !error && filtered.length === 0 && <div className="empty-state"><Icon name="search-remove" /><h3>No fonts found.</h3><p>Try a shorter search or clear the filters.</p><button className="button button-secondary" type="button" onClick={() => { setQuery(""); setFormatFilter("all"); }}>Clear search</button></div>}
          {!loading && !error && filtered.length > 0 && <>
            <div className={"font-grid" + (view === "peek" ? " peek-grid" : "") + (!isBrowse ? " showcase-rail" : "")}>
              {(isBrowse ? filtered.slice(0, visibleCount) : featuredFonts).map((font) => {
                const cardProps = { font, onPreview: openFont, onCopy: handleCopy, onDownload: handleDownload, copied: copiedFont === font.file };
                return view === FONT_VIEW.PEEK
                  ? <FontPeekTile key={font.file} {...cardProps} />
                  : <FontCard key={font.file} {...cardProps} />;
              })}
            </div>
            {isBrowse && visibleCount < filtered.length && <SkeletonGrid count={loadBatchSize()} compact gridRef={loadSentinelRef} />}
          </>}
        </section>}

        {!isBrowse && !isDevelopers && !isAccount && <section className="showcase-note"><span className="showcase-index">02 / 02</span><div><p className="eyebrow">THE WHOLE COLLECTION</p><h2>Good type deserves<br /><em>room to roam.</em></h2></div><a className="button button-primary" href="/browse">Explore the full library <Icon name="arrow-up-right-01" /></a></section>}

        {!isDevelopers && !isBrowse && !isAccount && <section className="api-callout">
          <div className="api-callout-icon"><Icon name="code-square-01" /></div>
          <div className="api-callout-copy"><p className="eyebrow">FOR BUILDERS</p><h2>Use the fonts. <em>Ship the work.</em></h2><p>Fetch the catalog or grab a ready-to-use <code>@font-face</code> rule from the API.</p></div>
          <div className="api-callout-links"><a href="/developers">Developer guide <Icon name="arrow-up-right-01" /></a><a href={API_DOCS} target="_blank" rel="noreferrer">API reference <Icon name="arrow-up-right-01" /></a></div>
        </section>}
      </main>

      <SiteFooter commit={commit} isDevelopers={isDevelopers} apiDocs={API_DOCS} />
      <PreviewDialog font={selectedFont} onClose={closeFont} onCopy={handleCopy} copied={selectedFont ? copiedFont === selectedFont.file : false} onPrev={goPrev} onNext={goNext} />
      {toast && <div className="toast" role="status"><Icon name="checkmark-circle-02" />{toast}</div>}
      <CookieConsent />
    </div>
  );
}
