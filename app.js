const $ = s => document.querySelector(s);
const norm = s => String(s).normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const year = d => parseInt(d.releaseDate, 10);
const byArtist = (a, b) => a.artist.localeCompare(b.artist, "fr") || year(a) - year(b);
// Un bouton par tri : "dir" vaut 1 (croissant) ou -1 (inversé)
const sorters = {
  artist: (a, b, dir) => dir * byArtist(a, b),
  added: (a, b, dir) => dir * (String(a.addedDate).localeCompare(String(b.addedDate)) || a.id - b.id),
  year: (a, b, dir) => dir * (year(a) - year(b)) || byArtist(a, b)
};
const SORTS = {
  artist: { dir: 1, up: "Artiste A → Z", down: "Artiste Z → A" },
  added: { dir: -1, up: "Ajouts les plus anciens", down: "Ajouts les plus récents" },
  year: { dir: -1, up: "Sorties les plus anciennes", down: "Sorties les plus récentes" }
};
const ORDER = ["Hip-Hop", "Jazz", "Rock", "Soul", "Électronique"];
const rank = g => ORDER.includes(g) ? ORDER.indexOf(g) : ORDER.length;
const genres = [...new Set(vinylCollection.map(d => d.genre))]
  .sort((a, b) => rank(a) - rank(b) || a.localeCompare(b, "fr"));
const VIEW_KEY = "discotheque-vue";
const ICONS = {
  list: '<rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/>',
  grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>'
};
const savedView = (() => { try { return localStorage.getItem(VIEW_KEY); } catch { return null; } })();
const state = { tab: "collection", q: "", genre: "", period: "", sort: "artist", dir: 1, view: savedView === "list" ? "list" : "grid" };

function card(d) {
  const target = CONFIG.openInNewTab ? 'target="_blank" rel="noopener"' : "";
  return `<a class="card glass" href="${esc(d.pageUrl)}" ${target}>
    <div class="cover"><img src="${esc(d.coverUrl)}" alt="" loading="lazy" onerror="this.remove()"></div>
    <h2 title="${esc(d.title)}">${esc(d.title)}</h2><p>${esc(d.artist)}</p>
    <small>${year(d)} • ${esc(d.genre)}</small></a>`;
}

function render() {
  const recent = state.tab === "recent";
  let base = [...vinylCollection].sort((a, b) => sorters.added(a, b, -1));
  if (recent) base = base.slice(0, CONFIG.recentCount);

  const words = norm(state.q).split(/\s+/).filter(Boolean);
  const [type, value] = state.period.split(":");
  const list = base.filter(d => {
    const y = year(d), text = norm(`${d.title} ${d.artist} ${d.genre} ${y}`);
    return words.every(w => text.includes(w))
      && (!state.genre || d.genre === state.genre)
      && (!type || (type === "d" ? Math.floor(y / 10) * 10 : y) === +value);
  });
  if (!recent) list.sort((a, b) => sorters[state.sort](a, b, state.dir));

  $("#grid").innerHTML = list.map(card).join("");
  $("#empty").hidden = list.length > 0;
  $("#chips").innerHTML = ["", ...genres].map(g => {
    const n = g ? base.filter(d => d.genre === g).length : base.length;
    return `<button class="glass pill" data-genre="${esc(g)}" aria-pressed="${g === state.genre}">${esc(g || "Tous")}<small>${n}</small></button>`;
  }).join("");

  const total = `${list.length} disque${list.length > 1 ? "s" : ""}`;
  $("#status").textContent = total;
  $("#apply").textContent = `Voir ${total}`;
  $("#clear").hidden = !state.q;
  const next = state.view === "grid" ? "list" : "grid";
  const label = next === "list" ? "Affichage en liste" : "Affichage en grille";
  $("#grid").classList.toggle("list", state.view === "list");
  $("#view").innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[next]}</svg>`;
  $("#view").setAttribute("aria-label", label);
  $("#view").title = label;
  $("#genre").value = state.genre;
  $("#period").value = state.period;
  document.querySelectorAll("[data-sort]").forEach(b => {
    const key = b.dataset.sort;
    const active = recent ? key === "added" : key === state.sort;
    const dir = active && !recent ? state.dir : SORTS[key].dir;
    b.textContent = SORTS[key][dir === 1 ? "up" : "down"] + (active && !recent ? " ⇅" : "");
    b.setAttribute("aria-pressed", active);
    b.disabled = recent;
  });
  $("#open").classList.toggle("active", !!(state.genre || state.period || (!recent && (state.sort !== "artist" || state.dir !== 1))));
}

const options = (values, prefix, label) => values.map(v => `<option value="${prefix}${v}">${label}${v}</option>`).join("");
const years = [...new Set(vinylCollection.map(year))].sort((a, b) => b - a);
const decades = [...new Set(years.map(y => Math.floor(y / 10) * 10))];
$("#genre").innerHTML = '<option value="">Tous les genres</option>' + genres.map(g => `<option>${esc(g)}</option>`).join("");
$("#period").innerHTML = `<option value="">Toutes les années</option>
  <optgroup label="Décennies">${options(decades, "d:", "Années ")}</optgroup>
  <optgroup label="Années">${options(years, "y:", "")}</optgroup>`;
$("#count").textContent = `• ${vinylCollection.length} Disque${vinylCollection.length > 1 ? "s" : ""}`;

const set = changes => { Object.assign(state, changes); render(); };
$("#q").addEventListener("input", e => set({ q: e.target.value }));
$("#clear").onclick = () => { $("#q").value = ""; set({ q: "" }); $("#q").focus(); };
["genre", "period"].forEach(k => $("#" + k).onchange = e => set({ [k]: e.target.value }));
$("#open").onclick = () => $("#drawer").showModal();
$("#drawer").onclick = e => { if (e.target === e.currentTarget) e.currentTarget.close(); };
document.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.id === "view") {
    const view = state.view === "grid" ? "list" : "grid";
    try { localStorage.setItem(VIEW_KEY, view); } catch {}
    set({ view });
  }
  if (b.dataset.genre !== undefined) set({ genre: b.dataset.genre });
  const key = b.dataset.sort;
  if (key) set({ sort: key, dir: key === state.sort ? -state.dir : SORTS[key].dir });
  if (b.dataset.tab) {
    document.querySelectorAll("[data-tab]").forEach(t => t.setAttribute("aria-pressed", t === b));
    set({ tab: b.dataset.tab });
  }
  if (b.hasAttribute("data-reset")) { $("#q").value = ""; set({ q: "", genre: "", period: "", sort: "artist", dir: 1 }); }
});
render();
