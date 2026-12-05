/* Configuration générale */
const LOGO = `<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="6" y="7" width="6" height="6" rx="1.5" fill="#fff"/><rect x="13" y="7" width="6" height="6" rx="1.5" fill="#fff"/><rect x="20" y="7" width="6" height="6" rx="1.5" fill="#fff"/><rect x="13" y="14" width="6" height="6" rx="1.5" fill="#fff"/><rect x="13" y="21" width="6" height="6" rx="1.5" fill="#fff"/><rect x="20" y="21" width="6" height="6" rx="1.5" fill="#fff" opacity=".45"/></svg>`;
/* Réseaux sociaux du cercle : coller l'adresse de chaque compte quand il existe (vide = non affiché). */
const SOCIAL = { YouTube: "", Instagram: "", TikTok: "", Twitch: "", LinkedIn: "", Discord: "" };
const SITE = {
  name: "Tribu Pixel",
  initial: "TP",
  tagline: "La communauté privée des créateurs et des pros de la com."
};

/* Formulaires de contact (Web3Forms).
   Coller ici la clé d'accès Web3Forms liée à l'adresse Gmail de réception.
   L'adresse e-mail n'apparaît jamais dans le site. Tant que la clé est vide, rien n'est envoyé. */
const CONTACT = { endpoint: "https://api.web3forms.com/submit", accessKey: "" };

const NAV = [
  ["actualites.html", "nav.news"],
  [null, "nav.community", [["evenements.html", "nav.events"], ["partenariats.html", "nav.partners"]]],
  [null, "nav.learn", [["guides.html", "sp.guides.h"], ["ressources.html", "nav.resources"]]],
  [null, "nav.mutual", [["materiel.html", "nav.gear"], ["annuaire.html", "nav.directory"], ["masterclass.html", "nav.masterclass"], ["boite-a-outils.html", "nav.toolbox"], ["revues.html", "nav.reviews"], ["studios.html", "nav.studios"], ["calendrier.html", "nav.calendar"]]],
  ["projets.html", "nav.projects"],
  ["a-propos.html", "about.nav"]
];

/* Langues */
const LANGS = { fr: "FR", en: "EN", es: "ES", de: "DE", nl: "NL" };
let LANG = "fr";
try { LANG = localStorage.getItem("lang") || "fr"; } catch (e) {}
const qpLang = new URLSearchParams(location.search).get("lang");
if (qpLang) LANG = qpLang;
if (!LANGS[LANG]) LANG = "fr";
const t = k => (window.I18N && I18N[LANG] && I18N[LANG][k]) || (window.I18N && I18N.fr[k]) || k;
const span = k => `<span data-i18n="${k}">${t(k)}</span>`;
function applyLang() {
  document.documentElement.lang = LANG;
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  const note = document.getElementById("lang-note");
  if (note) { note.style.display = LANG === "fr" ? "none" : "block"; note.textContent = t("lang.note"); }
}
function setLang(l) {
  LANG = l;
  try { localStorage.setItem("lang", l); } catch (e) {}
  applyLang();
}

const here = location.pathname.split("/").pop() || "index.html";

function renderHeader() {
  const el = document.getElementById("site-header");
  if (!el) return;
  const isActive = href => here === href || (here === "article.html" && href === "actualites.html");
  const links = NAV.map(([href, key, sub]) => {
    if (!sub) return `<li><a href="${href}"${isActive(href) ? ' class="active"' : ""} data-i18n="${key}">${t(key)}</a></li>`;
    const on = sub.some(([h]) => isActive(h));
    return `<li class="dd"><a href="${sub[0][0]}"${on ? ' class="active"' : ""}><span data-i18n="${key}">${t(key)}</span> ▾</a><div class="dd-menu">${sub.map(([h, k]) => `<a href="${h}"${isActive(h) ? ' class="active"' : ""} data-i18n="${k}">${t(k)}</a>`).join("")}</div></li>`;
  }).join("") + `<li class="mobile-only"><a href="connexion.html" data-i18n="btn.login">${t("btn.login")}</a></li><li class="mobile-only"><a href="rejoindre.html" data-i18n="btn.join">${t("btn.join")}</a></li>`;
  const opts = Object.entries(LANGS).map(([k, v]) => `<option value="${k}"${k === LANG ? " selected" : ""}>${v}</option>`).join("");
  el.className = "site-header";
  el.innerHTML = `
    <div class="container nav">
      <a class="brand" href="index.html"><span class="brand-mark">${LOGO}</span>${SITE.name}</a>
      <ul class="nav-links" id="nav-links">${links}</ul>
      <div class="nav-cta">
        <label class="lang-select" title="Langue / Language"><span aria-hidden="true">🌐</span><select id="lang-select" aria-label="Langue">${opts}</select></label>
        <button class="theme-toggle" id="theme-toggle" aria-label="Changer de thème (clair / sombre)" title="Thème clair / sombre"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/></svg></button>
        <a class="btn btn-ghost btn-sm" href="connexion.html" data-i18n="btn.login">${t("btn.login")}</a>
        <a class="btn btn-primary btn-sm" href="rejoindre.html" data-i18n="btn.join">${t("btn.join")}</a>
        <button class="menu-toggle" aria-label="Menu" id="menu-toggle">☰</button>
      </div>
    </div>
    <div id="lang-note" class="lang-note" style="display:none"></div>`;
  document.getElementById("lang-select").addEventListener("change", e => setLang(e.target.value));
  document.getElementById("theme-toggle").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
  document.getElementById("menu-toggle").addEventListener("click", () => {
    document.getElementById("nav-links").classList.toggle("open");
  });
}

function renderFooter() {
  const el = document.getElementById("site-footer");
  if (!el) return;
  const year = new Date().getFullYear();
  el.className = "site-footer";
  el.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <a class="brand" href="index.html"><span class="brand-mark">${LOGO}</span>${SITE.name}</a>
          <p style="color:var(--muted);max-width:340px;margin-top:14px;font-size:.94rem">${span("tagline")} ${span("footer.about")}</p>
          ${Object.entries(SOCIAL).some(([, u]) => u) ? `<div class="socials">${Object.entries(SOCIAL).filter(([, u]) => u).map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${n}">${n}</a>`).join("")}</div>` : ""}
        </div>
        <div><h4>${span("footer.member")}</h4><ul>
          <li><a href="connexion.html">🔒 ${span("btn.login")}</a></li><li><a href="rejoindre.html">${span("nav.joinpage")}</a></li><li><a href="charte.html">${span("footer.charter")}</a></li></ul></div>
        <div><h4>${span("footer.learn")}</h4><ul>
          <li><a href="guides.html">${span("sp.guides.h")}</a></li><li><a href="ressources.html">${span("nav.resources")}</a></li>
          <li><a href="actualites.html">${span("nav.news")}</a></li><li><a href="projets.html">${span("nav.projects")}</a></li></ul></div>
        <div><h4>${SITE.name}</h4><ul>
          <li><a href="a-propos.html">${span("about.nav")}</a></li>
          <li><a href="contact.html">${span("footer.contact")}</a></li><li><a href="presse.html">${span("footer.press")}</a></li>
          <li><a href="mentions-legales.html">${span("footer.legal")}</a></li></ul></div>
      </div>
      <div class="footer-bottom">
        <span>© 2015–${year} ${SITE.name}. ${span("footer.rights")}</span>
        <span class="footer-online"><span class="dot"></span><b data-stat="membres_en_ligne">9</b> ${span("home.online")}</span>
        <span class="footer-note">${span("footer.note")} <a href="mentions-legales.html" style="text-decoration:underline">${span("footer.more")}</a></span>
      </div>
    </div>`;
}

function applySiteName() {
  document.querySelectorAll("[data-site-name]").forEach(n => (n.textContent = SITE.name));
  document.title = document.title.replace(/\{site\}/g, SITE.name);
}

/* Nombres */
const fmtInt = n => new Intl.NumberFormat("fr-FR").format(Math.round(n));
function fmtCompact(n) {
  if (n >= 1e9) return (n / 1e9).toLocaleString("fr-FR", { maximumFractionDigits: 1 }) + " Md";
  if (n >= 1e6) return (n / 1e6).toLocaleString("fr-FR", { maximumFractionDigits: 0 }) + " M";
  if (n >= 1e3) return (n / 1e3).toLocaleString("fr-FR", { maximumFractionDigits: 1 }) + " k";
  return fmtInt(n);
}
function animate(el, target, format) {
  const fmt = format === "compact" ? fmtCompact : fmtInt;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = (el.dataset.prefix || "") + fmt(target) + (el.dataset.suffix || ""); return; }
  const start = performance.now();
  const dur = 1600;
  function tick(t) {
    const p = Math.min(1, (t - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = (el.dataset.prefix || "") + fmt(target * eased) + (el.dataset.suffix || "");
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* Membres connectés */
function onlineNow(total) {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", hour: "numeric", minute: "numeric", weekday: "short", hour12: false }).formatToParts(now);
  const get = k => (parts.find(p => p.type === k) || {}).value;
  const h = Number(get("hour")) % 24 + Number(get("minute")) / 60;
  const weekend = ["Sat", "Sun"].includes(get("weekday"));
  const curve = [0.045, 0.025, 0.03, 0.045, 0.055, 0.06, 0.075, 0.11, 0.07];
  const i = Math.floor(h / 3), f = (h % 3) / 3;
  let share = curve[i] + (curve[i + 1] - curve[i]) * f;
  if (weekend) share *= h > 10 && h < 20 ? 1.35 : 1.15;
  const slot = Math.floor(now.getTime() / 600000);
  const noise = (Math.sin(slot * 12.9898) * 43758.5453) % 1;
  const MAX = 23, PEAK = 0.166;
  return Math.min(MAX, Math.max(3, Math.round(MAX * share * (1 + Math.abs(noise) * 0.18) / PEAK)));
}

async function loadStats() {
  const nodes = document.querySelectorAll("[data-stat]");
  if (!nodes.length) return;
  try {
    const res = await fetch("data/stats.json", { cache: "no-store" });
    const stats = await res.json();
    stats.membres_en_ligne = onlineNow(stats.membres || 196);
    const ref = document.getElementById("audience-ref");
    if (ref && stats.audience_date) {
      const d = new Date(stats.audience_date + "T12:00:00").toLocaleDateString(LANG, { day: "numeric", month: "long", year: "numeric" });
      let txt = `${t("stat.at")} ${d}`;
      if (stats.audience_mois_precedent) {
        const pct = (stats.audience_cumulee / stats.audience_mois_precedent - 1) * 100;
        txt += ` · ${pct >= 0 ? "+" : "−"}${Math.abs(pct).toLocaleString(LANG, { maximumFractionDigits: 1 })} % ${t("stat.vs")}`;
      }
      ref.textContent = txt;
    }
    renderNextEvent(stats.prochain_evenement);
    nodes.forEach(el => {
      const v = Number(el.dataset.stat.split(".").reduce((o, k) => (o || {})[k], stats));
      if (!isNaN(v)) animate(el, v, el.dataset.format);
    });
  } catch (e) { /* les valeurs par défaut écrites dans le HTML restent affichées */ }
}

/* Prochain événement (accueil) */
function renderNextEvent(ev) {
  const box = document.getElementById("next-event");
  if (!box || !ev || !ev.date) return;
  const when = new Date(ev.date);
  if (isNaN(when) || when < new Date()) return;
  box.innerHTML = `<div class="container next-event-in"><span class="ne-tag">🔒 ${esc(ev.type || "Prochain rendez-vous")}</span><strong>${esc(ev.titre)}</strong><span class="ne-when">${when.toLocaleDateString(LANG, { weekday: "long", day: "numeric", month: "long" })} · ${when.toLocaleTimeString(LANG, { hour: "2-digit", minute: "2-digit" })}${ev.lieu ? " · " + esc(ev.lieu) : ""}</span><span class="ne-count" id="ne-count"></span><a href="evenements.html" class="ne-link">${t("more.see")}</a></div>`;
  box.hidden = false;
  const tick = () => {
    const ms = when - new Date();
    if (ms <= 0) { box.hidden = true; return; }
    const d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4), sec = Math.floor(ms % 6e4 / 1e3);
    document.getElementById("ne-count").textContent = `J-${d} · ${String(h).padStart(2, "0")} h ${String(m).padStart(2, "0")} min ${String(sec).padStart(2, "0")} s`;
  };
  tick(); setInterval(tick, 1000);
}

/* Articles */
const COVERS = ["c1", "c2", "c3", "c4"];
const fmtDate = d => new Date(d + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function articleCard(a, i) {
  return `
    <a class="card article-card reveal" href="article.html#${encodeURIComponent(a.id)}">
      <div class="article-cover">${coverSVG(a)}<span>${esc(a.categorie)}</span></div>
      <div class="article-body">
        <span class="meta">${fmtDate(a.date)}</span>
        <h3>${esc(a.titre)}</h3>
        <p>${esc(a.chapo)}</p>
        <span class="more" style="margin-top:auto;padding-top:16px" data-i18n="read.more">${t("read.more")}</span>
      </div>
    </a>`;
}

async function loadArticles() {
  const latest = document.getElementById("latest-articles");
  const all = document.getElementById("all-articles");
  const single = document.getElementById("article");
  if (!latest && !all && !single) return;
  let list = [];
  try {
    const res = await fetch("data/articles.json", { cache: "no-store" });
    list = await res.json();
  } catch (e) { return; }
  list.sort((a, b) => b.date.localeCompare(a.date));
  if (latest) latest.innerHTML = list.slice(0, 3).map(articleCard).join("");
  if (all) renderArchive(all, list);
  if (single) {
    const id = new URLSearchParams(location.search).get("id") || decodeURIComponent(location.hash.slice(1));
    const a = list.find(x => x.id === id);
    if (!a) {
      single.innerHTML = `<h1>Article introuvable</h1><p><a class="btn btn-ghost" href="actualites.html">← Toutes les actualités</a></p>`;
      return;
    }
    document.title = `${a.titre} | ${SITE.name}`;
    single.innerHTML = `
      <a href="actualites.html" class="meta" data-i18n="back.news">${t("back.news")}</a>
      <div style="margin-top:22px"><span class="badge">${esc(a.categorie)}</span> <span class="meta" style="margin-left:8px">${fmtDate(a.date)} · ${span("editorial")} ${SITE.name}</span></div>
      <h1>${esc(a.titre)}</h1>
      <div class="article-hero">${coverSVG(a, true)}</div>
      <p class="chapo">${esc(a.chapo)}</p>
      ${a.contenu.map(p => `<p>${esc(p)}</p>`).join("")}
      <div class="sources"><h4>${span("sources")}</h4><ul>
        ${a.sources.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.nom)}</a></li>`).join("")}
      </ul></div>`;
  }
  observeReveal();
}

/* Actualités : filtres par catégorie + pagination */
function renderArchive(all, list) {
  const PER = 9;
  const cats = [...new Set(list.map(a => a.categorie))];
  let cat = "", page = 1;
  const filters = document.getElementById("news-filters");
  const pager = document.getElementById("news-pager");
  const draw = () => {
    const items = cat ? list.filter(a => a.categorie === cat) : list;
    const pages = Math.max(1, Math.ceil(items.length / PER));
    page = Math.min(page, pages);
    all.innerHTML = items.slice((page - 1) * PER, page * PER).map(articleCard).join("");
    if (filters) filters.innerHTML = [["", t("news.all")], ...cats.map(c => [c, c])].map(([v, l]) => `<button type="button" class="chip${v === cat ? " on" : ""}" data-cat="${esc(v)}">${esc(l)}</button>`).join("");
    if (pager) pager.innerHTML = pages > 1 ? Array.from({ length: pages }, (_, i) => `<button type="button" class="chip${i + 1 === page ? " on" : ""}" data-page="${i + 1}">${i + 1}</button>`).join("") : "";
    observeReveal();
  };
  filters && filters.addEventListener("click", e => { const b = e.target.closest("[data-cat]"); if (b) { cat = b.dataset.cat; page = 1; draw(); } });
  pager && pager.addEventListener("click", e => { const b = e.target.closest("[data-page]"); if (b) { page = Number(b.dataset.page); draw(); window.scrollTo({ top: all.offsetTop - 160 }); } });
  draw();
}

/* Retour en haut */
function initBackToTop() {
  const b = document.createElement("button");
  b.className = "to-top"; b.type = "button"; b.setAttribute("aria-label", "Retour en haut"); b.textContent = "↑";
  b.addEventListener("click", () => window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));
  document.body.appendChild(b);
  const on = () => b.classList.toggle("show", window.scrollY > 900);
  window.addEventListener("scroll", on, { passive: true }); on();
}

/* Apparition au défilement */
let observer;
function observeReveal() {
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll(".reveal").forEach(e => e.classList.add("in"));
    return;
  }
  observer = observer || new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); observer.unobserve(en.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal:not(.in)").forEach(e => observer.observe(e));
}

/* Espace membre */
function initAuth() {
  const forms = document.querySelectorAll("form[data-auth]");
  if (!forms.length) return;
  const tabs = document.querySelectorAll(".tabs button");
  const show = name => {
    tabs.forEach(t => t.classList.toggle("active", t.dataset.tab === name));
    forms.forEach(f => (f.style.display = f.dataset.auth === name ? "block" : "none"));
    document.querySelectorAll(".alert").forEach(a => a.classList.remove("show"));
  };
  tabs.forEach(t => t.addEventListener("click", () => show(t.dataset.tab)));
  show(location.hash === "#inscription" ? "inscription" : "connexion");

  forms.forEach(form => {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const btn = form.querySelector("button[type=submit]");
      const alert = form.querySelector(".alert");
      btn.disabled = true;
      const label = btn.textContent;
      btn.textContent = t("auth.wait");
      setTimeout(() => {
        form.reset();
        btn.disabled = false;
        btn.textContent = label;
        alert.classList.add("show");
      }, 900);
    });
  });
  document.querySelectorAll("select[data-role]").forEach(sel => {
    const form = sel.closest("form");
    const sync = () => form.querySelectorAll("[data-for]").forEach(f => { f.hidden = f.dataset.for !== sel.value; });
    sel.addEventListener("change", sync);
    sync();
  });
}

function initContact() {
  const forms = document.querySelectorAll("form[data-contact]");
  if (!forms.length) return;
  document.querySelectorAll("[data-ctab]").forEach(b => b.addEventListener("click", () => {
    document.querySelectorAll("[data-ctab]").forEach(x => x.classList.toggle("active", x === b));
    forms.forEach(f => (f.style.display = f.dataset.contact === b.dataset.ctab ? "block" : "none"));
  }));
  if (location.hash === "#presse") { const b = document.querySelector('[data-ctab="pro"]'); if (b) b.click(); }
  forms.forEach(form => form.addEventListener("submit", async e => {
    e.preventDefault();
    const alert = form.querySelector(".alert");
    const btn = form.querySelector("button[type=submit]");
    const show = (msg, ok) => { alert.textContent = msg; alert.classList.add("show"); alert.classList.toggle("ok", !!ok); };
    if (!form.checkValidity()) { show("Merci de remplir les champs obligatoires et de cocher la case de consentement."); return; }
    if (form.querySelector('[name="botcheck"]').checked) return;
    if (!CONTACT.accessKey) { show("Le formulaire de contact sera ouvert très bientôt. Merci de votre patience, et à très vite !"); return; }
    const data = Object.fromEntries(new FormData(form));
    data.access_key = CONTACT.accessKey;
    delete data.botcheck;
    const label = btn.textContent;
    btn.disabled = true; btn.textContent = "Envoi en cours…";
    try {
      const r = await fetch(CONTACT.endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.success !== false) { form.reset(); show("Merci ! Votre message est bien parti. L'équipe vous répond généralement sous 72 heures.", true); }
      else show("Oups, l'envoi n'a pas abouti. Réessayez dans quelques minutes.");
    } catch (err) { show("Oups, l'envoi n'a pas abouti. Vérifiez votre connexion et réessayez."); }
    btn.disabled = false; btn.textContent = label;
  }));
}

document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();
  applyLang();
  applySiteName();
  loadStats();
  loadArticles();
  initAuth();
  initContact();
  initBackToTop();
  observeReveal();
});
