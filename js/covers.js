/* Illustrations d'en-tête des articles : même direction artistique pour tous.
   Chaque article choisit un motif (data/articles.json > visuel.motif) et un mot-clé (visuel.mot).
   Motifs disponibles : ia, baisse, hausse, lien, balance, live, micro, camera, argent, globe, loupe, calendrier, contrat, reseau */
const COVER_BG = {
  Plateformes: ["#ff6a3d", "#ff3d7f"], Veille: ["#8b5cf6", "#3b82f6"], Données: ["#10b981", "#3b82f6"],
  Régulation: ["#f59e0b", "#ef4444"], Marché: ["#3b82f6", "#06b6d4"], Outils: ["#ec4899", "#8b5cf6"], Salons: ["#ffb000", "#ff6a3d"], default: ["#ff6a3d", "#8b5cf6"]
};
const W = 'fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"';
const MOTIFS = {
  ia: `<rect x="250" y="30" width="86" height="146" rx="14" ${W}/><text x="293" y="118" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="40" fill="#fff">IA</text><path d="M350 40 l6 14 14 6 -14 6 -6 14 -6 -14 -14 -6 14 -6z" fill="#ffd400"/>`,
  baisse: `<path d="M230 40 v120 h140" ${W}/><path d="M245 60 L285 95 L310 80 L355 140" ${W}/><path d="M355 140 l-2 -24 M355 140 l-24 -2" ${W}/>`,
  hausse: `<path d="M230 40 v120 h140" ${W}/><path d="M245 140 L285 100 L310 115 L355 55" ${W}/><path d="M355 55 l-24 2 M355 55 l-2 24" ${W}/>`,
  lien: `<rect x="225" y="78" width="80" height="46" rx="23" ${W} transform="rotate(-25 265 101)"/><rect x="285" y="78" width="80" height="46" rx="23" ${W} transform="rotate(-25 325 101)"/>`,
  balance: `<path d="M300 40 v120 M260 160 h80 M240 70 h120" ${W}/><path d="M240 70 l-22 45 h44z M360 70 l-22 45 h44z" ${W}/><circle cx="300" cy="40" r="7" fill="#ffd400"/>`,
  live: `<rect x="230" y="45" width="140" height="100" rx="18" ${W}/><path d="M287 75 v40 l34 -20z" fill="#fff"/><circle cx="352" cy="62" r="7" fill="#ffd400"/>`,
  micro: `<rect x="278" y="35" width="44" height="80" rx="22" ${W}/><path d="M258 95 a42 42 0 0 0 84 0 M300 137 v25 M278 162 h44" ${W}/>`,
  camera: `<rect x="232" y="60" width="110" height="84" rx="14" ${W}/><path d="M342 85 l30 -18 v70 l-30 -18" ${W}/><circle cx="287" cy="102" r="20" ${W}/>`,
  argent: `<ellipse cx="300" cy="140" rx="48" ry="14" ${W}/><path d="M252 140 v-22 M348 140 v-22" ${W}/><ellipse cx="300" cy="118" rx="48" ry="14" ${W}/><ellipse cx="300" cy="72" rx="34" ry="34" ${W}/><text x="300" y="86" text-anchor="middle" font-family="Inter,Arial" font-weight="800" font-size="38" fill="#ffd400">€</text>`,
  globe: `<circle cx="300" cy="100" r="62" ${W}/><ellipse cx="300" cy="100" rx="26" ry="62" ${W}/><path d="M240 80 h120 M240 120 h120" ${W}/>`,
  loupe: `<circle cx="285" cy="88" r="44" ${W}/><path d="M317 120 l40 40" ${W}/><path d="M268 88 h34" stroke="#ffd400" stroke-width="7" stroke-linecap="round"/>`,
  calendrier: `<rect x="238" y="50" width="124" height="110" rx="14" ${W}/><path d="M238 85 h124 M270 38 v24 M330 38 v24" ${W}/><rect x="262" y="104" width="22" height="22" rx="4" fill="#ffd400"/>`,
  contrat: `<path d="M250 35 h70 l30 30 v100 h-100z" ${W}/><path d="M270 90 h60 M270 112 h60 M270 134 h35" ${W}/><circle cx="335" cy="140" r="9" fill="#ffd400"/>`,
  reseau: `<circle cx="300" cy="100" r="16" fill="#ffd400"/><circle cx="245" cy="55" r="12" ${W}/><circle cx="360" cy="60" r="12" ${W}/><circle cx="250" cy="150" r="12" ${W}/><circle cx="355" cy="148" r="12" ${W}/><path d="M256 64 L288 90 M348 68 L313 91 M260 141 L288 112 M344 139 L313 111" ${W}/>`
};
function coverSVG(a, tall) {
  const v = a.visuel || {};
  const [c1, c2] = COVER_BG[a.categorie] || COVER_BG.default;
  const id = "g" + Math.abs([...a.id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7));
  const motif = MOTIFS[v.motif] || MOTIFS.loupe;
  const mot = String(v.mot || a.categorie || "").replace(/[&<>"]/g, "").slice(0, 26);
  let px = "";
  for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) if ((i * 7 + j * 3 + id.length) % 3) px += `<rect x="${24 + i * 14}" y="${74 + j * 14}" width="10" height="10" rx="2" fill="#fff" opacity="${0.12 + ((i + j) % 3) * 0.08}"/>`;
  return `<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" role="img" aria-label="${mot}">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
    <rect width="400" height="200" fill="url(#${id})"/><circle cx="300" cy="100" r="92" fill="#000" opacity=".12"/>${px}${motif}
    <text x="24" y="${tall ? 176 : 172}" font-family="Inter,Arial" font-weight="800" font-size="22" fill="#fff">${mot}</text></svg>`;
}
