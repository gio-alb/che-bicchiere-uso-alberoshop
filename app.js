// Che bicchiere uso? La guida interattiva di alberoshop.it
//
// Due file di dati, entrambi aperti e riutilizzabili:
//   data/bevande.json  → per ogni bevanda: bicchiere consigliato, capacità ideale in cl, motivo e consigli di servizio
//   data/prodotti.json → bicchieri e calici del catalogo alberoshop.it, con capacità e misure dalle schede prodotto
//
// L'abbinamento è volutamente semplice e spiegabile: stessa tipologia di bicchiere e capacità vicina a quella ideale.

const GROUPS = ["Vino", "Bollicine", "Cocktail", "Distillati", "Birra", "Tavola"];

// Sagome dei bicchieri (viewBox 0 0 120 200). "g" è il vetro, "l" il liquido al livello di servizio consigliato.
// Le proporzioni seguono le forme classiche: il ballon è largo per ossigenare il vino,
// il flute è stretto per conservare le bollicine, il tumbler è basso e pesante per il ghiaccio.
const SHAPES = {
  grappa:   { g: "M48 52 C40 82 44 112 60 116 C76 112 80 82 72 52 Z M60 116 L60 178 M46 184 L74 184", l: "M44 88 C45 104 50 112 60 112 C70 112 75 104 76 88 Z" },
  martini:  { g: "M14 40 L60 100 L106 40 Z M60 100 L60 178 M38 184 L82 184", l: "M26 56 L60 96 L94 56 Z" },
  coppa:    { g: "M16 54 C22 84 40 96 60 96 C80 96 98 84 104 54 Z M60 96 L60 178 M38 184 L82 184", l: "M22 64 C30 84 44 90 60 90 C76 90 90 84 98 64 Z" },
  tumbler:  { g: "M28 96 L32 182 L88 182 L92 96 Z M32 174 L88 174", l: "M30 126 L33 172 L87 172 L90 126 Z" },
  acqua:    { g: "M32 62 L36 182 L84 182 L88 62 Z M36 174 L84 174", l: "M33 98 L36 172 L84 172 L87 98 Z" },
  tulipano: { g: "M40 22 C30 62 34 106 60 110 C86 106 90 62 80 22 Z M60 110 L60 178 M40 184 L80 184", l: "M34 68 C35 94 43 105 60 106 C77 105 85 94 86 68 Z" },
  calice:   { g: "M34 24 C28 74 38 110 60 114 C82 110 92 74 86 24 Z M60 114 L60 178 M38 184 L82 184", l: "M31 72 C33 96 42 108 60 110 C78 108 87 96 89 72 Z" },
  ballon:   { g: "M28 20 C18 70 30 114 60 118 C90 114 102 70 92 20 Z M60 118 L60 178 M36 184 L84 184", l: "M25 68 C26 98 38 112 60 114 C82 112 94 98 95 68 Z" },
  flute:    { g: "M46 12 C42 60 44 102 60 106 C76 102 78 60 74 12 Z M60 106 L60 178 M42 184 L78 184", l: "M44 44 C44 82 48 100 60 102 C72 100 76 82 76 44 Z" },
  highball: { g: "M38 26 L40 182 L80 182 L82 26 Z M40 174 L80 174", l: "M38 68 L40 172 L80 172 L82 68 Z" },
  birra:    { g: "M36 22 C30 68 42 110 50 150 L50 182 L70 182 L70 150 C78 110 90 68 84 22 Z", l: "M34 54 C33 84 42 116 51 148 L51 174 L69 174 L69 148 C78 116 87 84 86 54 Z" },
};

// Nella mensola in alto ogni forma porta alla sua bevanda tipica.
const SHELF = [
  ["grappa", "grappa"], ["martini", "martini"], ["coppa", "coppa"], ["tumbler", "negroni"], ["acqua", "acqua"],
  ["tulipano", "bianco"], ["calice", "rosso-giovane"], ["ballon", "rosso-strutturato"], ["flute", "prosecco"],
  ["highball", "mojito"], ["birra", "birra"],
];

// Colore del liquido nel disegno, per riconoscere a colpo d'occhio cosa c'è nel bicchiere.
const LIQUID = {
  "rosso-strutturato": "#6d1a2b", "rosso-giovane": "#8e2a3b", bianco: "#e7cf7a", degustazione: "#b9474f",
  prosecco: "#efd98f", coppa: "#efd98f", spritz: "#f0703a", "gin-tonic": "#cfe6ea", negroni: "#b8322a",
  martini: "#e8ecd0", margarita: "#d9e3a1", mojito: "#c6e4b0", whisky: "#c47a2c", grappa: "#f1e4b8",
  birra: "#e0a536", acqua: "#bfe0f2", caffe: "#6b4226", dessert: "#efe2c9",
};

const $ = (s) => document.querySelector(s);
const cl = (n) => `${String(n).replace(".", ",")} cl`;
const cm = (n) => `${String(n).replace(".", ",")} cm`;
const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
// "30 cl - Florian Bicchiere Whisky in Vetro - Set 6 Pezzi" → "Florian Bicchiere Whisky in Vetro"
const shortName = (t) => t.replace(/^[\d.,]+\s*cl\s*-\s*/i, "").replace(/\s*-\s*Set.*$/i, "");
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

let drinks = [], products = [], current = null, userPick = false;

async function load() {
  const [b, p] = await Promise.all([fetch("data/bevande.json"), fetch("data/prodotti.json")]);
  drinks = await b.json();
  products = await p.json();
  $("#count").textContent = `${products.length} modelli analizzati`;
  renderShelf();
  renderGroups();
  selectFromHash();
}

let clipSeq = 0;
function glassSvg(shape, liquid, { pour = false } = {}) {
  const s = SHAPES[shape] ?? SHAPES.calice;
  // Il liquido è ritagliato sulla coppa (il primo tratto chiuso del vetro), così non esce mai dal bordo.
  const id = `cup${++clipSeq}`;
  const cup = s.g.slice(0, s.g.indexOf("Z") + 1);
  const l = `<path class="l" d="${s.l}" style="--liq:${liquid}" clip-path="url(#${id})"/>`;
  return `<svg viewBox="0 0 120 200"><defs><clipPath id="${id}"><path d="${cup}"/></clipPath></defs>${pour ? `<g class="fill">${l}</g>` : l}<path class="g" d="${s.g}"/></svg>`;
}

function renderShelf() {
  $("#shelf").innerHTML = SHELF.map(([shape, id]) => {
    const d = drinks.find((x) => x.id === id);
    return `<button type="button" data-id="${id}" aria-pressed="false" title="${esc(d.bicchiere)}: ${esc(d.nome)}" aria-label="${esc(d.bicchiere)}, ${esc(d.nome)}">${glassSvg(shape, LIQUID[id])}</button>`;
  }).join("");
  $("#shelf").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) pick(b.dataset.id);
  });
}

function renderGroups() {
  $("#groups").innerHTML = GROUPS.map((g) => `
    <div class="group">
      <h2>${g}</h2>
      <div class="chips">${drinks.filter((d) => d.gruppo === g).map((d) =>
        `<button class="chip" type="button" data-id="${d.id}" aria-pressed="false">${esc(d.nome)}</button>`).join("")}</div>
    </div>`).join("");
  $("#groups").addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (b) pick(b.dataset.id);
  });
}

function pick(id) {
  userPick = true;
  if (location.hash.slice(1) === id) selectFromHash(); else location.hash = id;
}

// Quanto un modello è lontano dalla capacità ideale: 0 dentro l'intervallo, poi in proporzione.
function distance(p, [min, max]) {
  if (p.capacita_cl < min) return (min - p.capacita_cl) / min;
  if (p.capacita_cl > max) return (p.capacita_cl - max) / max;
  return 0;
}

// Un modello è adatto se ha la tipologia giusta, la capacità vicina a quella ideale
// e, dove la bevanda lo richiede, la forma giusta: un Negroni vuole un tumbler basso,
// un Mojito un bicchiere alto, e un calice da Riesling non va consigliato per un Barolo.
function fits(p, d) {
  if (!d.tipologie.includes(p.tipologia)) return false;
  if (d.altezza) {
    if (p.altezza_cm == null) return false;
    if (p.altezza_cm < d.altezza[0] || p.altezza_cm > d.altezza[1]) return false;
  }
  const t = p.titolo.toLowerCase();
  return !(d.escludi ?? []).some((w) => t.includes(w));
}

function matches(d) {
  return products
    .filter((p) => fits(p, d))
    // La prima tipologia elencata è quella consigliata: le altre vengono dopo, come alternative.
    .map((p) => ({ ...p, d: distance(p, d.capacita), rank: d.tipologie.indexOf(p.tipologia) }))
    .filter((p) => p.d <= 0.15); // tolleranza: fino al 15% fuori dall'intervallo ideale
}

function sortList(list) {
  const by = $("#sort").value;
  const mid = (current.capacita[0] + current.capacita[1]) / 2;
  return [...list].sort((a, b) =>
    by === "cap-asc" ? a.capacita_cl - b.capacita_cl
    : by === "cap-desc" ? b.capacita_cl - a.capacita_cl
    : a.rank - b.rank || a.d - b.d || Math.abs(a.capacita_cl - mid) - Math.abs(b.capacita_cl - mid));
}

function show(d) {
  current = d;
  document.querySelectorAll("[data-id]").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.id === d.id)));
  $("#stage").innerHTML = `<span class="cap">${d.capacita[0]}–${d.capacita[1]} cl</span>${glassSvg(d.forma, LIQUID[d.id] ?? "#ccc", { pour: true })}`;
  $("#r-group").textContent = d.gruppo;
  $("#r-name").textContent = d.nome;
  $("#r-examples").textContent = d.esempi;
  $("#r-type").textContent = d.bicchiere;
  $("#r-cap").textContent = `${d.capacita[0]}–${d.capacita[1]} cl`;
  $("#r-serve").textContent = d.servizio;
  $("#r-why").textContent = d.perche;
  renderProducts();
  $("#result").hidden = false;
  document.title = `${d.nome}: che bicchiere uso? La guida di alberoshop.it`;
  // Porta il consiglio in vista solo quando a scegliere è chi usa la pagina, non all'apertura di un link.
  if (userPick) {
    userPick = false;
    $("#result").scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
  }
}

function renderProducts() {
  const list = sortList(matches(current));
  $("#p-title").textContent = list.length === 1 ? "1 modello adatto" : `${list.length} modelli adatti`;
  $("#empty").hidden = list.length > 0;
  $("#products").innerHTML = list.map((p) => `
    <li class="card"><a href="${esc(p.url)}" target="_blank" rel="noopener">
      <div class="ph">${p.immagine ? `<img src="${esc(p.immagine)}&width=480" alt="${esc(shortName(p.titolo))}" loading="lazy">` : ""}</div>
      <span class="brand">${esc(p.marca)}</span>
      <span class="name">${esc(shortName(p.titolo))}</span>
      <span class="specs">
        <span class="${p.d === 0 ? "fit" : ""}">${cl(p.capacita_cl)}</span>
        ${p.altezza_cm ? `<span>alto ${cm(p.altezza_cm)}</span>` : ""}
        ${p.pezzi ? `<span>${p.pezzi} pezzi</span>` : ""}
        ${p.materiale && p.materiale !== "Vetro" ? `<span>${esc(p.materiale)}</span>` : ""}
      </span>
    </a></li>`).join("");
}

function selectFromHash() {
  const d = drinks.find((x) => x.id === location.hash.slice(1));
  if (d) show(d);
}

// Ricerca: cerca nel nome e negli esempi, attenua le bevande che non c'entrano, Invio apre la prima.
$("#q").addEventListener("input", (e) => {
  const q = norm(e.target.value.trim());
  document.querySelectorAll(".chip").forEach((c) => {
    const d = drinks.find((x) => x.id === c.dataset.id);
    c.classList.toggle("dim", Boolean(q) && !norm(`${d.nome} ${d.esempi}`).includes(q));
  });
});
$("#q").addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  const q = norm(e.target.value.trim());
  const d = q && drinks.find((x) => norm(`${x.nome} ${x.esempi}`).includes(q));
  if (d) pick(d.id);
});
$("#sort").addEventListener("change", () => current && renderProducts());
window.addEventListener("hashchange", selectFromHash);

load();
