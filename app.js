/* Mi Fitness — app de seguimiento. Todo se guarda solo en este teléfono. */
"use strict";

// ---------------------------------------------------------------- utilidades
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pad = (n) => String(n).padStart(2, "0");
const keyOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseKey = (k) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
const today = () => keyOf(new Date());
const addDays = (k, n) => { const d = parseKey(k); d.setDate(d.getDate() + n); return keyOf(d); };
const daysBetween = (a, b) => Math.round((parseKey(b) - parseKey(a)) / 86400000);
const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const DIAS_CORTO = ["D", "L", "M", "X", "J", "V", "S"];
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const fmtLargo = (k) => { const d = parseKey(k); return `${cap(DIAS[d.getDay()])} ${d.getDate()} de ${MESES[d.getMonth()]}`; };
const fmtCorto = (k) => { const d = parseKey(k); return `${d.getDate()} ${MESES[d.getMonth()].slice(0, 3)}`; };
const num = (v) => { const n = parseFloat(String(v).replace(",", ".")); return Number.isFinite(n) ? n : null; };
const r1 = (n) => Math.round(n * 10) / 10;
const fmtN = (n, d = 1) => n == null ? "—" : n.toLocaleString("es", { maximumFractionDigits: d, minimumFractionDigits: 0 });
const mmss = (s) => `${Math.floor(s / 60)}:${pad(Math.max(0, Math.floor(s % 60)))}`;

// ---------------------------------------------------------------- estado
const STORE = "mifit.v1";
const defaults = () => ({
  settings: { alturaCm: null, pesoMeta: null, kcal: PLAN.kcal, unidad: "in", ajustes: [] },
  days: {}, pesos: {}, medidas: [], gym: [], gymDraft: null,
  compras: {}, domingo: {}, gastos: [],
});
let S;
try { S = Object.assign(defaults(), JSON.parse(localStorage.getItem(STORE) || "{}")); }
catch { S = defaults(); }
S.settings = Object.assign(defaults().settings, S.settings || {});
if (!Array.isArray(S.gastos)) S.gastos = [];
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) { toast("No se pudo guardar: memoria llena"); } };
const day = (k = today()) => (S.days[k] ||= { checks: {}, agua: 0, creatina: false, sueno: null });
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});

function toast(msg, ms = 2200) {
  const t = $("#toast"); t.textContent = msg; t.classList.remove("hidden");
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.add("hidden"), ms);
}
function modal(html) {
  const m = $("#modal"); $("#modal-body").innerHTML = html;
  if (!m.open) m.showModal();
  return m;
}
// Marcas de la compra y del domingo: guardadas por semana, no se borran al cambiar de semana.
function marcas(store, ck) {
  let m = S[store];
  if (!m || typeof m !== "object" || "semana" in m) { const old = m; m = {}; if (old && old.semana) m[old.semana] = old.hechos || {}; S[store] = m; }
  m[ck] ||= {};
  const keys = Object.keys(m).sort();
  while (keys.length > 16) delete m[keys.shift()];
  return m[ck];
}
// ---------------------------------------------------------------- gastos
const TIENDAS = ["BJ's", "Presidente", "Walmart", "Aldi", "Sedano's", "Publix"];
const dinero = (n) => "$" + Number(n).toLocaleString("es", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
// La compra del sábado (o domingo) cuenta para la semana que empieza el lunes siguiente.
const semCompra = (f) => isoWeek(addDays(f, 3));
const CATEGORIAS = [
  ["Carnes y pescado", "🥩", /pechuga|pollo|cerdo|lomo|res\b|carne|atún|atun|sardina|pescado/i],
  ["Huevos y lácteos", "🥚", /huevo|leche|queso|yogur/i],
  ["Pan, arroz y granos", "🍞", /pan\b|pan |arroz|frijol|pasta|avena/i],
  ["Frutas y vegetales", "🥦", /papa|boniato|guineo|plátano|platano|vegetal|repollo|tomate|limón|limon|coliflor|brócoli|brocoli|lechuga|cebolla|fruta/i],
  ["Aceites", "🫒", /aceite/i],
  ["Aliños y especias", "🧂", /aliño|especia|adobo|sazón|sal\b/i],
  ["Despensa", "🥫", /mayonesa|splenda|stevia|café|cafe|azúcar|azucar/i],
  ["Suplementos", "💊", /whey|creatina|proteína|proteina/i],
];
const categoriaDe = (n) => (CATEGORIAS.find((c) => c[2].test(n)) || ["Otros", "📦"]);
// ¿Esa semana de compra (lunes) ya tiene su lista cerrada (todo comprado o descartado)?
function semanaCerrada(w) {
  return Object.entries(S.compras || {}).some(([ck, hc]) => ck.startsWith(w + "#") && hc && COMPRAS.semanas[Number(ck.split("#")[1])] && COMPRAS.semanas[Number(ck.split("#")[1])].items.every((it) => hc[it[0]]));
}
// Ranking de tiendas para un alimento: [[tienda, precio más bajo], ...] de más barata a más cara
function rankingTiendas(arr) {
  const t = {}; arr.forEach((g) => { if (!(g.t in t) || g.p < t[g.t]) t[g.t] = g.p; });
  return Object.entries(t).sort((a, b) => a[1] - b[1]);
}
const MEDALLA = ["🥇", "🥈", "🥉"];
function registrarCompra(nombre, detalle, onDone) {
  modal(`<h2>¿Seguro que ya lo compraste?</h2><p><b>${esc(nombre)}</b>${detalle ? `<br><span class="muted small">${esc(detalle)}</span>` : ""}</p>
    <button class="btn" id="rc-si">Sí, ya lo compré</button><button class="btn sec" id="rc-no">No, lo toqué sin querer</button>`);
  $("#rc-no").addEventListener("click", closeModal);
  $("#rc-si").addEventListener("click", () => pedirPrecio(nombre, onDone));
}
function pedirPrecio(nombre, onDone) {
  let tienda = S.settings.ultimaTienda || "";
  const otra = tienda && !TIENDAS.includes(tienda);
  modal(`<h2>¿Cuánto costó y dónde?</h2><p class="muted small" style="margin-top:0">${esc(nombre)}</p>
    <label class="f">Precio total que pagaste ($)</label><input id="gp" type="number" inputmode="decimal" step="0.01" min="0" placeholder="0,00">
    <label class="f">Tienda</label>
    <div class="chips">${TIENDAS.map((x) => `<button class="chip ${x === tienda ? "on" : ""}" data-t="${esc(x)}">${esc(x)}</button>`).join("")}<button class="chip ${otra ? "on" : ""}" data-t="">Otra</button></div>
    <input id="go" type="text" placeholder="Nombre de la tienda" class="${otra ? "" : "hidden"}" value="${otra ? esc(tienda) : ""}" style="margin-top:8px">
    <button class="btn" id="gs" style="margin-top:12px">Guardar</button><button class="btn sec" onclick="closeModal()">Cancelar</button>`);
  const m = $("#modal");
  $$("[data-t]", m).forEach((c) => c.addEventListener("click", () => {
    $$("[data-t]", m).forEach((x) => x.classList.toggle("on", x === c));
    tienda = c.dataset.t; $("#go").classList.toggle("hidden", tienda !== ""); if (tienda === "") $("#go").focus();
  }));
  setTimeout(() => $("#gp").focus(), 50);
  $("#gs").addEventListener("click", () => {
    const precio = num($("#gp").value);
    const t = tienda || $("#go").value.trim();
    if (!precio || precio <= 0) return toast("Escribe cuánto costó");
    if (!t) return toast("Elige la tienda");
    const g = { id: Date.now(), f: today(), n: nombre, p: Math.round(precio * 100) / 100, t };
    S.gastos.push(g); S.settings.ultimaTienda = t; save(); closeModal(); toast("Compra guardada");
    onDone(g);
  });
}
function agregarOtra(onDone) {
  const usados = [...new Set(S.gastos.map((g) => g.n))].sort((a, b) => a.localeCompare(b, "es"));
  modal(`<h2>Agregar otra compra</h2><p class="muted small" style="margin-top:0">Para lo que compraste y no está en la lista, o para los impuestos del recibo.</p>
    <label class="f">¿Qué compraste?</label><input id="on" type="text" list="on-list" placeholder="Ej.: coliflor, impuestos, bolsas…">
    <datalist id="on-list">${["Impuestos del recibo", ...usados].map((n) => `<option value="${esc(n)}">`).join("")}</datalist>
    <button class="btn" id="on-ok" style="margin-top:12px">Siguiente</button><button class="btn sec" onclick="closeModal()">Cancelar</button>`);
  setTimeout(() => $("#on").focus(), 50);
  $("#on-ok").addEventListener("click", () => { const n = $("#on").value.trim(); if (!n) return toast("Escribe qué compraste"); pedirPrecio(n, onDone); });
}
function borrarGasto(id) {
  S.gastos = S.gastos.filter((g) => g.id !== id);
  Object.values(S.compras || {}).forEach((hc) => { if (hc && typeof hc === "object") Object.keys(hc).forEach((k) => { if (hc[k] === id) delete hc[k]; }); });
  save();
}

// ---------------------------------------------------------------- voz
function hablar(txt) {
  try {
    if (!("speechSynthesis" in window)) return;
    const u = new SpeechSynthesisUtterance(txt); u.lang = "es-ES";
    const voz = speechSynthesis.getVoices().find((x) => /^es/i.test(x.lang)); if (voz) u.voice = voz;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  } catch {}
}
function closeModal() { const m = $("#modal"); if (m.open) m.close(); }
$("#modal").addEventListener("click", (e) => { if (e.target.id === "modal") closeModal(); });

// ---------------------------------------------------------------- plan helpers
const sesionDe = (k) => { const dow = parseKey(k).getDay(); return Object.keys(RUTINA).find((id) => RUTINA[id].dia === dow) || null; };
const semanaPlan = (k = today()) => Math.floor(daysBetween(PLAN.inicio, k) / 7) + 1;
const planEmpezo = (k = today()) => k >= PLAN.inicio;
const isoWeek = (k) => { const d = parseKey(k); const dow = (d.getDay() + 6) % 7; d.setDate(d.getDate() - dow); return keyOf(d); }; // lunes de esa semana
// Semana del menú (1–4) que toca en una fecha. Antes de empezar, la semana 1.
const menuInicio = () => MENU.inicio || PLAN.inicio;
const semanaMenu = (k = today()) => (MENU.forzar && MENU.forzar[k] != null ? MENU.forzar[k] : k >= menuInicio() ? Math.floor(daysBetween(menuInicio(), k) / 7) % MENU.semanas.length : 0);
// Días que quedan del menú actual (negativo = ya terminó)
const diasMenu = (k = today()) => MENU.semanas.length * 7 - daysBetween(menuInicio(), k);
const ETIQUETA = ["Desayuno", "Merienda", "Almuerzo", "Cena"];
// Si cambias las calorías en la Revisión semanal, el arroz de la cena se ajusta solo (3,65 kcal por gramo crudo).
const arrozG = () => Math.max(40, Math.min(200, Math.round((ARROZ_BASE + (S.settings.kcal - PLAN.kcal) / 3.65) / 5) * 5));
function semanaAjustada(i) {
  const W = MENU.semanas[i], g = arrozG();
  if (g === ARROZ_BASE || W.arrozG) return W;
  const comidas = W.comidas.map((c) => ({ ...c, items: c.items.map((it) => it === A.arroz ? ["Arroz", `${g} g (crudo)`, Math.round(g * 3.65), Math.round(g * 0.07)] : it) }));
  return { ...W, comidas };
}
// Pasos de cada noche: la cena con el menú de hoy y lo de mañana con el menú de mañana
const pasosNoche = (W, W2 = W) => PREP.noche.map(([t, ps], i) => [t, ps.map((x) => prepTexto(x, i === 0 ? W : W2)).filter(Boolean)]);
// Tarea especial de un día (cocina grande, descongelar…): [título, pasos] o null
function tareaDe(k) {
  if (PREP.transicion[k]) return PREP.transicion[k];
  if (k < PREP.desde) return null;
  const dow = parseKey(k).getDay();
  if (dow === 6) return ["Sábado: compra y cocina grande", PREP.sabado];
  if (dow === 1) return ["Lunes: del congelador a la nevera", PREP.lunes];
  if (dow === 2) return ["Martes: cocina grande", PREP.martes];
  if (dow === 3) return ["Miércoles: del congelador a la nevera", PREP.miercoles];
  if (dow === 4) return ["Jueves: cocina grande", PREP.jueves];
  return null;
}
// Pasos de una tarea: las líneas en MAYÚSCULAS son títulos, las que empiezan con • van en su lista
function pasosTarea(arr, W) {
  let html = "", ul = [];
  const flush = () => { if (ul.length) html += `<ul class="pasos">${ul.map((x) => `<li>${x}</li>`).join("")}</ul>`; ul = []; };
  arr.map((x) => prepTexto(x, W)).filter(Boolean).forEach((x) => {
    if (x.startsWith("• ")) { ul.push(esc(x.slice(2))); return; }
    flush();
    const m = x.match(/^([A-ZÁÉÍÓÚÑ0-9 ,()]{4,}:)(.*)$/);
    html += m ? `<div class="paso-t" style="margin-top:8px">${esc(m[1].charAt(0) + m[1].slice(1).toLowerCase())}</div>${m[2].trim() ? `<div style="margin:2px 0 4px">${esc(m[2].trim())}</div>` : ""}` : `<div style="margin:4px 0">${esc(x)}</div>`;
  });
  flush();
  return html;
}
// Menú con el que se cocina una tarea: el sábado se cocina para la semana que empieza el lunes
const semanaTarea = (k) => semanaAjustada(parseKey(k).getDay() === 6 ? semanaMenu(addDays(k, 3)) : semanaMenu(k));
const abiertos = new Set(); // qué secciones de Mi día tienes abiertas
const totales = (comidas) => comidas.reduce((a, c) => { c.items.forEach((i) => { a.k += i[2]; a.p += i[3]; }); return a; }, { k: 0, p: 0 });

// Items del día para el anillo
function itemsDia(k) {
  const ses = sesionDe(k);
  return HORARIO.filter((h) => h.id !== "gym" || ses);
}
function progresoDia(k) {
  const d = S.days[k] || { checks: {}, agua: 0, creatina: false, sueno: null };
  const its = itemsDia(k);
  let done = its.filter((h) => d.checks[h.id]).length;
  let total = its.length + 1;
  if (d.creatina) done++;
  return { done, total, pct: done / total };
}
function racha() {
  let k = today(), n = 0;
  if (progresoDia(k).pct < 0.8) k = addDays(k, -1);
  while (S.days[k] && progresoDia(k).pct >= 0.8) { n++; k = addDays(k, -1); }
  return n;
}

// ---------------------------------------------------------------- peso
function pesosOrdenados() { return Object.entries(S.pesos).sort((a, b) => a[0].localeCompare(b[0])); }
function promedio(desde, hasta, minDesde) { // inclusive keys
  if (minDesde && desde < minDesde) desde = minDesde;
  const v = Object.entries(S.pesos).filter(([k]) => k >= desde && k <= hasta).map(([, w]) => w);
  return v.length ? { avg: v.reduce((a, b) => a + b, 0) / v.length, n: v.length } : null;
}
function promSemanas(minDesde) {
  const t = today();
  return { esta: promedio(addDays(t, -6), t, minDesde), pasada: promedio(addDays(t, -13), addDays(t, -7), minDesde), hace2: promedio(addDays(t, -20), addDays(t, -14), minDesde) };
}

// ---------------------------------------------------------------- gym helpers
const e1rm = (w, r) => (w > 0 && r > 0 ? w * (1 + r / 30) : 0);
const exKey = (id, alt, placa) => (alt ? `${id}|${alt}` : id) + (placa ? "|placa" : "");
function ultimaVez(key, antesDe) {
  for (let i = S.gym.length - 1; i >= 0; i--) {
    const g = S.gym[i];
    if (antesDe && g.fecha >= antesDe) continue;
    const e = g.ex[key];
    if (e && e.sets.some((s) => s.r > 0)) return { fecha: g.fecha, sets: e.sets.filter((s) => s.r > 0) };
  }
  return null;
}
function seriesObjetivo(ej) { return semanaPlan() <= 2 ? Math.min(2, ej.s) : ej.s; }
function sugerencia(ej, key) {
  const u = ultimaVez(key, today());
  if (u && key.endsWith("|placa")) {
    const w = Math.max(...u.sets.map((s) => s.w || 0)), [lo, hi] = ej.r, top = u.sets.filter((s) => s.w >= w);
    if (top.length >= seriesObjetivo(ej) && top.every((s) => s.r >= ej.r[1])) return { txt: `¡Toca subir! Pasa a la placa ${fmtN(w + 1)} y vuelve a ${lo} reps.`, peso: w + 1, up: true };
    return { txt: `Misma placa (${fmtN(w)}). Intenta sumar 1 rep en alguna serie hasta llegar a ${hi}.`, peso: w, up: false };
  }
  if (!u) return { txt: semanaPlan() <= 2 ? "Primera vez: elige un peso con el que te queden 3 reps en reserva." : "Primera vez: elige un peso con el que te queden 1–2 reps en reserva.", peso: null, up: false };
  const w = Math.max(...u.sets.map((s) => s.w || 0));
  const [lo, hi] = ej.r;
  const objetivo = seriesObjetivo(ej);
  const topSets = u.sets.filter((s) => s.w >= w);
  if (topSets.length >= objetivo && topSets.every((s) => s.r >= hi)) {
    const inc = w < 40 ? 2.5 : 5;
    return { txt: `¡Toca subir! Prueba ${fmtN(w + inc)} lb (o el mínimo que permita la máquina) y vuelve a ${lo} reps.`, peso: w + inc, up: true };
  }
  if (topSets.every((s) => s.r >= lo)) return { txt: `Mismo peso (${fmtN(w)} lb). Intenta sumar 1 rep en alguna serie hasta llegar a ${hi}.`, peso: w, up: false };
  return { txt: `Mismo peso (${fmtN(w)} lb). Si otra vez no llegas a ${lo} reps, baja un 10 %.`, peso: w, up: false };
}
function records() {
  const best = {};
  S.gym.forEach((g) => Object.entries(g.ex).forEach(([key, e]) => e.sets.forEach((s) => {
    const v = e1rm(s.w, s.r);
    if (v && (!best[key] || v > best[key].v)) best[key] = { v, w: s.w, r: s.r, fecha: g.fecha, nombre: e.nombre };
  })));
  return best;
}
function nombreEj(id) { for (const r of Object.values(RUTINA)) { const e = r.ejercicios.find((x) => x.id === id); if (e) return e.n; } return id; }

// ---------------------------------------------------------------- Marina
function grasaMarina(cinturaIn, cuelloIn, alturaIn) {
  if (!cinturaIn || !cuelloIn || !alturaIn || cinturaIn <= cuelloIn) return null;
  return 86.010 * Math.log10(cinturaIn - cuelloIn) - 70.041 * Math.log10(alturaIn) + 36.76;
}
const alturaIn = () => (S.settings.alturaCm ? S.settings.alturaCm / 2.54 : null);
const toUnit = (inch) => (S.settings.unidad === "cm" ? inch * 2.54 : inch);
const fromUnit = (v) => (S.settings.unidad === "cm" ? v / 2.54 : v);
const uLbl = () => (S.settings.unidad === "cm" ? "cm" : "in");

// ---------------------------------------------------------------- fotos (IndexedDB)
const DB = { db: null };
function idb() {
  if (DB.db) return Promise.resolve(DB.db);
  return new Promise((res, rej) => {
    const r = indexedDB.open("mifit-fotos", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("fotos", { keyPath: "id" });
    r.onsuccess = () => { DB.db = r.result; res(DB.db); };
    r.onerror = () => rej(r.error);
  });
}
async function fotosTodas() {
  const db = await idb();
  return new Promise((res) => { const q = db.transaction("fotos").objectStore("fotos").getAll(); q.onsuccess = () => res(q.result.sort((a, b) => b.id - a.id)); q.onerror = () => res([]); });
}
async function fotoGuardar(obj) { const db = await idb(); return new Promise((res, rej) => { const tx = db.transaction("fotos", "readwrite"); tx.objectStore("fotos").put(obj); tx.oncomplete = res; tx.onerror = () => rej(tx.error); }); }
async function fotoBorrar(id) { const db = await idb(); return new Promise((res) => { const tx = db.transaction("fotos", "readwrite"); tx.objectStore("fotos").delete(id); tx.oncomplete = res; }); }
function reducirImagen(file, max = 1000) {
  return new Promise((res, rej) => {
    const img = new Image(); const url = URL.createObjectURL(file);
    img.onload = () => {
      const sc = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas"); c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
      res(c.toDataURL("image/jpeg", 0.8));
    };
    img.onerror = rej; img.src = url;
  });
}

// ---------------------------------------------------------------- temporizador
const T = { end: 0, iv: null, ctx: null };
function beep() {
  try {
    T.ctx ||= new (window.AudioContext || window.webkitAudioContext)();
    [0, 0.25, 0.5].forEach((t) => {
      const o = T.ctx.createOscillator(), g = T.ctx.createGain();
      o.frequency.value = 880; o.connect(g); g.connect(T.ctx.destination);
      g.gain.setValueAtTime(0.3, T.ctx.currentTime + t); g.gain.exponentialRampToValueAtTime(0.001, T.ctx.currentTime + t + 0.2);
      o.start(T.ctx.currentTime + t); o.stop(T.ctx.currentTime + t + 0.21);
    });
  } catch {}
  if (navigator.vibrate) navigator.vibrate([300, 150, 300]);
}
function startTimer(sec) {
  try { T.ctx ||= new (window.AudioContext || window.webkitAudioContext)(); T.ctx.resume(); } catch {}
  T.end = Date.now() + sec * 1000; T.fired = false;
  $("#timer").classList.remove("hidden", "ended");
  clearInterval(T.iv); T.iv = setInterval(tick, 250); tick();
}
function tick() {
  const left = Math.ceil((T.end - Date.now()) / 1000);
  if (left <= 0) {
    $("#timer-time").textContent = "¡Ya!"; $("#timer").classList.add("ended");
    $(".timer-label").textContent = "A la siguiente serie";
    if (!T.fired) { T.fired = true; beep(); }
    if (left < -60) stopTimer();
  } else { $("#timer-time").textContent = mmss(left); $(".timer-label").textContent = "Descanso"; }
}
function stopTimer() { clearInterval(T.iv); $("#timer").classList.add("hidden"); }
$("#timer").addEventListener("click", (e) => {
  const v = e.target.dataset.t; if (!v) return;
  if (v === "stop") return stopTimer();
  T.end += Number(v) * 1000; T.fired = false; $("#timer").classList.remove("ended"); tick();
});

// ---------------------------------------------------------------- router
const ROUTES = {};
const TITLES = { hoy: "Mi día", gym: "Gym", comida: "Comida", progreso: "Progreso", mas: "Más", compras: "Compras", prep: "Preparación", revision: "Revisión semanal", aprende: "Aprende", ajustes: "Ajustes", historial: "Historial del gym", gastos: "Recibos y gastos" };
function go(r) { location.hash = r; }
function render() {
  const r = (location.hash || "#hoy").slice(1).split("/")[0];
  const route = ROUTES[r] ? r : "hoy";
  $("#title").textContent = TITLES[route];
  const tab = ["hoy", "gym", "comida", "progreso"].includes(route) ? route : "mas";
  $$(".tabs button").forEach((b) => b.classList.toggle("on", b.dataset.route === tab));
  const v = $("#view"); v.innerHTML = ""; ROUTES[route](v);
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", render);
$$(".tabs button").forEach((b) => b.addEventListener("click", () => { if (location.hash === "#" + b.dataset.route) render(); else go(b.dataset.route); }));
$("#btn-more").addEventListener("click", () => go("mas"));

// ================================================================ HOY
ROUTES.hoy = (v) => {
  const k = today(), d = day(k), dow = parseKey(k).getDay(), ses = sesionDe(k);
  const p = progresoDia(k), pct = Math.round(p.pct * 100), streak = racha();
  const ws = semanaMenu(k), W = semanaAjustada(ws);
  const comidaDe = { desayuno: W.comidas[0], merienda: W.comidas[1], almuerzo: W.comidas[2], cena: W.comidas[3] };
  let html = "";

  if (!S.settings.alturaCm || !S.settings.pesoMeta) html += `<div class="banner info">Primero configura tu altura y tu peso meta para calcular la grasa y la línea hacia la meta. <a href="#ajustes" style="color:inherit;font-weight:700">Ir a Ajustes</a></div>`;
  if (!planEmpezo(k)) html += `<div class="banner info">Tu plan empieza el <b>${fmtLargo(PLAN.inicio).toLowerCase()}</b> con Torso A. Puedes ir probando la app.</div>`;
  // Recordatorios de hoy (se leen en voz alta una vez al día, al primer toque)
  const avisos = []; // [texto en pantalla (html), texto para la voz]
  if (dow === 6 && !PREP.transicion[k]) avisos.push([`🛒 Hoy toca la compra y dejar todo listo. <a href="#compras" style="color:inherit;font-weight:700">Lista</a> · <a href="#prep" style="color:inherit;font-weight:700">Qué preparar</a>`, "Hoy toca la compra y dejar todo listo."]);
  { const ta = tareaDe(k);
    if (ta && /cocina/i.test(ta[0])) avisos.push([`🍳 Hoy toca cocinar en grande. Los pasos están en <b>Cocinar y preparar</b>.`, "Hoy toca cocinar en grande."]);
    else if (ta && /nevera/i.test(ta[0])) avisos.push([`🧊 Esta noche: ${esc(ta[1][0].replace(/^Del congelador a la nevera: /, "pasa del congelador a la nevera "))}`, "Esta noche pasa la carne del congelador a la nevera."]); }
  { const t = tareaDe(k), h = t && t[1].join(" ").match(/Huevos: (\d+)(?! listos)/);
    if (h) avisos.push([`🥚 Esta noche hierve <b>${h[1]} huevos</b>.`, `Esta noche hierve ${({ 9: "nueve", 12: "doce" })[h[1]] || h[1]} huevos.`]); }
  { const ultM = S.medidas[S.medidas.length - 1];
    if (planEmpezo(k) && (ultM ? daysBetween(ultM.fecha, k) >= 14 : true)) avisos.push([`📏 Hoy toca medir cintura y cuello, en ayunas. <a href="#progreso" style="color:inherit;font-weight:700">Anotar</a>`, "Hoy toca medir cintura y cuello, en ayunas."]); }
  { const ultAj = S.settings.ajustes[S.settings.ajustes.length - 1];
    if (dow === 1 && daysBetween(PLAN.inicio, k) >= 21 && daysBetween(ultAj ? ultAj.fecha : PLAN.inicio, k) >= 14) avisos.push([`📊 Hoy toca la revisión de calorías. <a href="#revision" style="color:inherit;font-weight:700">Abrir</a>`, "Hoy toca la revisión de calorías."]); }
  if (planEmpezo(k) && fotosPendientes()) avisos.push([`📸 Toca la foto de progreso del mes. <a href="#progreso" style="color:inherit;font-weight:700">Hacerla</a>`, "Toca la foto de progreso del mes."]);
  if (planEmpezo(k) && daysBetween(PLAN.inicio, k) >= 7 && (!S.ultimaCopia || daysBetween(S.ultimaCopia, k) >= 30)) avisos.push([`💾 Guarda una copia de tus datos. <a href="#ajustes" style="color:inherit;font-weight:700">Hacer copia</a>`, "Guarda una copia de tus datos."]);
  { const q = diasMenu(k);
    if (k >= menuInicio() && q <= 4 && q > 0) avisos.push([`🗓️ ${q === 1 ? "Queda 1 día" : `Quedan ${q} días`} del menú del mes. Pídeme el menú nuevo en el proyecto.`, `${q === 1 ? "Queda un día" : `Quedan ${q} días`} del menú de este mes. Pide tu nuevo plan de comida en el proyecto.`]);
    else if (k >= menuInicio() && q <= 0) avisos.push(["🗓️ El menú del mes terminó. Pide el nuevo en el proyecto.", "El menú de este mes ya terminó. Elige tu nuevo plan de comida: pídelo en el proyecto."]); }
  const vozMsg = avisos.length ? avisos.map((x) => x[1]).join(" ") : null;
  if (avisos.length) html += `<div class="card"><h2>🔔 Recordatorios de hoy</h2>${avisos.map((x) => `<div class="aviso">${x[0]}</div>`).join("")}
    <div class="row" style="gap:6px;margin-top:8px"><button class="btn sec small" id="voz-oir" style="margin-top:0">🔊 Escuchar</button><button class="btn sec small" id="voz-off" style="margin-top:0">${S.settings.vozOff ? "🔈 Activar voz" : "🔇 Silenciar voz"}</button></div></div>`;

  html += `<div class="card"><div class="ring-wrap">${ringSVG(p.pct, pct + "%", "de hoy")}
    <div><div class="muted small">${fmtLargo(k)}</div>
    <div style="margin:4px 0 8px"><span class="pill ${ses ? "ok" : ""}">${ses ? "🏋️ " + RUTINA[ses].nombre : "Descanso"}</span> ${planEmpezo(k) ? `<span class="pill">Semana ${semanaPlan(k)}</span>` : ""}</div>
    <div class="stat">🔥 ${streak} ${streak === 1 ? "día" : "días"}</div><div class="muted small">de racha (80 % o más)</div></div></div></div>`;

  const pesoHoy = S.pesos[k]; const p7 = promSemanas().esta;
  html += `<div class="card"><h2>Peso de hoy</h2>${pesoHoy != null ? `<div class="row between"><div class="stat">${fmtN(pesoHoy)} lb</div><button class="btn sec small" id="peso-edit">Cambiar</button></div>` :
    `<p class="muted small" style="margin:0 0 8px">Al levantarte, después del baño, sin ropa.</p><div class="row"><input id="peso-in" type="number" inputmode="decimal" step="0.1" placeholder="lb"><button class="btn small" id="peso-save" style="min-height:48px">Guardar</button></div>`}
    ${p7 ? `<div class="muted small" style="margin-top:8px">Lo que cuenta es el promedio de 7 días: <b style="color:var(--text)">${fmtN(p7.avg)} lb</b>. El peso de un día sube y baja por agua y sal.</div>` : ""}</div>`;

  const lista = (arr) => `<ol class="pasos">${arr.map((x) => `<li>${x}</li>`).join("")}</ol>`;
  const fila = (id, hora, titulo, hecho, detalle, attr) => {
    const ab = abiertos.has(id);
    return `<div class="hrow"><button class="check ${hecho ? "done" : ""}" ${attr}><span class="time">${hora}</span><span class="ttl">${titulo}</span><span class="box">${hecho ? "✓" : ""}</span></button>
      <button class="flecha" data-open="${id}" aria-label="Ver detalles" aria-expanded="${ab}">${ab ? "▾" : "▸"}</button></div>
      <div class="hdet ${ab ? "" : "hidden"}" data-det="${id}">${detalle}</div>`;
  };
  html += `<div class="card"><h2>Tu día</h2>`;
  itemsDia(k).forEach((h) => {
    const c = comidaDe[h.id];
    let titulo = esc(h.titulo), det = "";
    if (c) {
      titulo = ETIQUETA[["desayuno", "merienda", "almuerzo", "cena"].indexOf(h.id)];
      det = lista(c.items.map((i) => `${esc(i[0])}: <b>${esc(i[1])}</b>`));
    } else if (h.id === "gym") {
      titulo = `Gym · ${esc(RUTINA[ses].nombre)}`;
      det = lista([...RUTINA[ses].ejercicios.map((e) => esc(e.n)), ...(RUTINA[ses].cardio ? [esc(cardioTxt(today()))] : [])]) + `<button class="btn sec small" onclick="go('gym')" style="width:100%">Abrir la rutina</button>`;
    } else if (h.id === "prep") {
      const tarea = tareaDe(k);
      titulo = tarea && /cocina/i.test(tarea[0]) ? "Cocinar y preparar" : "Preparar lo de mañana";
      const cocina = tarea && /cocina/i.test(tarea[0]);
      det = (tarea ? `<div class="paso-t">${esc(tarea[0])}</div>${pasosTarea(tarea[1], semanaTarea(k))}` : "") +
        pasosNoche(W, semanaAjustada(semanaMenu(addDays(k, 1)))).filter((_, i) => !(cocina && i === 0)).map(([t, ps]) => `<div class="paso-t">${esc(t)}</div>${lista(ps.map(esc))}`).join("");
    }
    html += fila(h.id, h.hora, titulo, d.checks[h.id], det, `data-check="${h.id}"`);
  });
  html += fila("creatina", "💊", "Creatina", d.creatina, lista([`${esc(PLAN.creatina)}, a cualquier hora (por ejemplo, en el batido de la merienda).`]), `id="creatina"`);
  html += `</div>`;

  const tip = TIPS[(daysBetween("2026-01-01", k) % TIPS.length + TIPS.length) % TIPS.length];
  html += `<details class="card"><summary style="font-weight:700;font-size:17px;min-height:32px">💡 Consejo del día</summary><b>${esc(tip.t)}</b><p style="margin:6px 0">${esc(tip.d)}</p><div class="muted small">Fuente: ${esc(tip.f)}</div></details>`;
  v.innerHTML = html;

  $$("[data-check]", v).forEach((b) => b.addEventListener("click", () => {
    const id = b.dataset.check;
    if (id === "gym" && !d.checks.gym) { go("gym"); return; }
    d.checks[id] = !d.checks[id]; save(); keepScroll(render);
  }));
  $("#creatina", v).addEventListener("click", () => { d.creatina = !d.creatina; save(); keepScroll(render); });
  $$("[data-open]", v).forEach((b) => b.addEventListener("click", () => {
    const id = b.dataset.open, det = $(`[data-det="${id}"]`, v), ab = !abiertos.has(id);
    if (ab) abiertos.add(id); else abiertos.delete(id);
    det.classList.toggle("hidden", !ab); b.textContent = ab ? "▾" : "▸"; b.setAttribute("aria-expanded", ab);
  }));
  if (vozMsg) {
    $("#voz-oir", v).addEventListener("click", () => hablar(vozMsg));
    $("#voz-off", v).addEventListener("click", () => { S.settings.vozOff = !S.settings.vozOff; save(); if (S.settings.vozOff) try { speechSynthesis.cancel(); } catch {} keepScroll(render); });
    // iPhone solo deja hablar después de un toque: lo dice una vez al día, al primer toque en la app.
    if (!S.settings.vozOff && S.vozDia !== k) {
      document.addEventListener("pointerdown", (e) => {
        if (S.vozDia === today() || S.settings.vozOff || (e.target.closest && e.target.closest("#voz-off, #voz-oir"))) return;
        S.vozDia = today(); save(); hablar(vozMsg);
      }, { once: true, capture: true });
    }
  }
  const ps = $("#peso-save", v);
  if (ps) ps.addEventListener("click", () => { const w = num($("#peso-in").value); if (!w || w < 60 || w > 600) return toast("Escribe tu peso en libras"); S.pesos[k] = w; save(); toast("Peso guardado"); render(); });
  const pe = $("#peso-edit", v);
  if (pe) pe.addEventListener("click", () => { delete S.pesos[k]; save(); render(); });
};

function ringSVG(frac, big, lbl) {
  const R = 46, C = 2 * Math.PI * R, off = C * (1 - Math.min(1, frac));
  return `<svg class="ring" viewBox="0 0 110 110" role="img" aria-label="${esc(big)} ${esc(lbl)}"><circle cx="55" cy="55" r="${R}" fill="none" stroke="#1d2530" stroke-width="11"/>
  <circle cx="55" cy="55" r="${R}" fill="none" stroke="${frac >= 0.8 ? "#34d399" : frac >= 0.5 ? "#fbbf24" : "#60a5fa"}" stroke-width="11" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${off}" transform="rotate(-90 55 55)"/>
  <text x="55" y="58" text-anchor="middle" class="big">${esc(big)}</text><text x="55" y="76" text-anchor="middle" class="lbl">${esc(lbl)}</text></svg>`;
}

// ================================================================ GYM
function proximaSesion() {
  const k = today(); const s = sesionDe(k); if (s) return s;
  for (let i = 1; i < 7; i++) { const s2 = sesionDe(addDays(k, i)); if (s2) return s2; }
  return "TA";
}
function draftFor(ses) {
  const k = today();
  if (!S.gymDraft || S.gymDraft.fecha !== k || S.gymDraft.ses !== ses) {
    if (S.gymDraft && S.gymDraft.fecha === k && S.gymDraft.ses !== ses && Object.values(S.gymDraft.ex).some((e) => e.sets.some((s) => s.ok))) {
      // ya había un entreno empezado hoy de otra sesión: lo conservamos solo si el usuario no cambió
    }
    S.gymDraft = { fecha: k, ses, ex: {} };
  }
  return S.gymDraft;
}
ROUTES.gym = (v) => {
  const sel = (location.hash.split("/")[1]) || (S.gymDraft && S.gymDraft.fecha === today() ? S.gymDraft.ses : proximaSesion());
  const R = RUTINA[sel]; const dr = draftFor(sel); save();
  const yaHecho = S.gym.some((g) => g.fecha === today());
  const sem = semanaPlan();
  let html = `<div class="seg">${Object.keys(RUTINA).map((id) => `<button data-ses="${id}" class="${id === sel ? "on" : ""}">${RUTINA[id].nombre}</button>`).join("")}</div>`;
  html += `<div class="row between" style="margin-bottom:10px"><div class="muted small">${cap(DIAS[R.dia])} · 18:00–19:15${planEmpezo() ? ` · Semana ${sem}` : ""}</div><button class="btn sec small" id="muneca">🖐 Muñeca</button></div>`;
  if (!sesionDe(today())) html += `<div class="banner info">Hoy es día de descanso. Aquí ves la próxima rutina: <b>${esc(R.nombre)}</b> (${DIAS[R.dia]}).</div>`;
  if (yaHecho) html += `<div class="banner info">Ya guardaste un entreno hoy. Si haces otro, se guarda aparte.</div>`;
  html += `<details class="card" ${S.gym.length ? "" : "open"}><summary style="font-weight:700;font-size:17px;min-height:32px">❓ ¿Cómo funciona? (toca para ver)</summary>
    <ol style="padding-left:20px;margin:10px 0 0">
      <li style="margin-bottom:8px">Arriba elige la rutina. La app ya pone la que toca hoy.</li>
      <li style="margin-bottom:8px">Haz el primer ejercicio. Cada fila es una <b>serie</b>. Escribe el <b>peso</b> que usaste (en libras) y las <b>reps</b> que hiciste.</li>
      <li style="margin-bottom:8px">Toca el <b>✓</b> verde al terminar la serie. Empieza solo el <b>cronómetro de descanso</b> y suena cuando toca la siguiente serie.</li>
      <li style="margin-bottom:8px">El recuadro azul te dice <b>qué peso usar</b>. La primera vez, elige un peso con el que te sobren 2–3 reps. Las siguientes veces, la app compara con la vez anterior y te dice si toca subir.</li>
      <li style="margin-bottom:8px">Si un ejercicio te molesta la muñeca, toca <b>Cambiar</b> y elige otro más seguro.</li>
      <li>Al final toca <b>Terminar entreno</b> y pon cuánto te dolió la muñeca de 0 a 10. Se guarda todo y se marca el gym en Mi día.</li>
    </ol></details>`;
  if (sem > 2 && R.rir) html += `<div class="banner info">Pierna: deja <b>${R.rir} reps en reserva</b> en cada serie. No llegues al fallo.</div>`;
  if (sem <= 2) html += `<div class="banner info"><b>Semanas 1–2:</b> solo 2 series por ejercicio y deja <b>3 reps en reserva</b>. Desde la semana 3, series completas a 1–2 reps del fallo.</div>`;

  R.ejercicios.forEach((ej) => {
    const st = dr.ex[ej.id] ||= { alt: null, sets: [] };
    const key = exKey(ej.id, st.alt, st.placa);
    const nSets = seriesObjetivo(ej);
    while (st.sets.length < nSets) st.sets.push({ w: "", r: "", ok: false });
    const u = ultimaVez(key, today());
    const sug = sugerencia(ej, key);
    const complete = st.sets.length && st.sets.every((s) => s.ok);
    html += `<div class="card ex ${complete ? "complete" : ""}" data-ex="${ej.id}">
      <div class="ex-head"><div><div class="ex-name">${esc(st.alt || ej.n)}</div>
      <div class="muted small">${nSets} series${ej.porPierna ? ` con cada pierna (${nSets * 2} en total)` : ""} de ${ej.r[0]} a ${ej.r[1]} reps · descansa ${mmss(ej.d)} min entre series</div></div>
      <button class="btn sec small" data-alt="${ej.id}">Cambiar</button></div>
      ${ej.nota ? `<div class="muted small" style="margin-top:4px">${esc(ej.nota)}</div>` : ""}
      <div class="hint ${sug.up ? "up" : ""}">${esc(sug.txt)}</div>
      <table class="sets"><tr><th>Serie</th><th>Vez pasada${u ? `<br><span class="muted">${esc(fmtCorto(u.fecha))}</span>` : ""}</th><th>${st.placa ? "Placa nº" : "Peso (lb)"}</th><th>Reps hechas</th><th>Hecha</th></tr>
      ${st.sets.map((s, i) => `<tr><td class="n"><button class="del-set" data-del="${i}" aria-label="Borrar serie ${i + 1}">${i + 1}<small>🗑</small></button></td><td class="prev">${u && u.sets[i] ? `${st.placa ? "placa " : ""}${fmtN(u.sets[i].w)}${st.placa ? "" : " lb"}<br>× ${u.sets[i].r}` : "—"}</td>
        <td><input type="number" inputmode="decimal" step="0.5" data-w="${i}" value="${esc(s.w)}" placeholder="${sug.peso != null ? fmtN(sug.peso) : st.placa ? "nº" : "lb"}"></td>
        <td><input type="number" inputmode="numeric" data-r="${i}" value="${esc(s.r)}" placeholder="${ej.r[0]}–${ej.r[1]}"></td>
        <td><button class="set-ok ${s.ok ? "on" : ""}" data-ok="${i}" aria-label="Serie hecha">✓</button></td></tr>`).join("")}
      </table>
      <div class="row" style="margin-top:6px;gap:6px"><button class="btn sec small" data-add="${ej.id}">+ Serie</button><button class="btn sec small" data-placa="${ej.id}">${st.placa ? "Libras" : "Placas"}</button><button class="btn sec small" data-rest="${ej.d}">⏱ Descanso ${mmss(ej.d)}</button></div>
    </div>`;
  });
  if (R.cardio) html += `<div class="card"><h2>🚴 Al final</h2><p style="margin:0">${esc(cardioTxt(today()))}</p></div>`;
  html += `<button class="btn" id="terminar">Terminar entreno</button><button class="btn sec" id="hist">Ver historial</button>`;
  v.innerHTML = html; save();

  $$("[data-ses]", v).forEach((b) => b.addEventListener("click", () => {
    const hasWork = Object.values(S.gymDraft.ex).some((e) => e.sets.some((s) => s.ok || s.w !== "" || s.r !== ""));
    if (hasWork && !confirmInline(b, "Tienes series sin guardar. Toca otra vez para cambiar.")) return;
    S.gymDraft = null; location.hash = "gym/" + b.dataset.ses;
  }));
  $("#muneca", v).addEventListener("click", () => modal(`<h2>Muñeca izquierda</h2><ul>${MUNECA.reglas.map((r) => `<li style="margin-bottom:6px">${esc(r)}</li>`).join("")}</ul><button class="btn" onclick="closeModal()">Entendido</button>`));
  $$(".ex", v).forEach((card) => {
    const id = card.dataset.ex; const ej = R.ejercicios.find((e) => e.id === id); const st = dr.ex[id];
    $$("[data-w]", card).forEach((inp) => inp.addEventListener("input", () => { st.sets[inp.dataset.w].w = inp.value; save(); }));
    $$("[data-r]", card).forEach((inp) => inp.addEventListener("input", () => { st.sets[inp.dataset.r].r = inp.value; save(); }));
    $$("[data-ok]", card).forEach((b) => b.addEventListener("click", () => {
      const s = st.sets[b.dataset.ok];
      const wIn = $(`[data-w="${b.dataset.ok}"]`, card), rIn = $(`[data-r="${b.dataset.ok}"]`, card);
      if (!s.ok) {
        if (s.w === "" && wIn.placeholder && num(wIn.placeholder) != null) s.w = String(num(wIn.placeholder));
        if (s.r === "") return toast("Escribe las reps que hiciste");
        s.ok = true; startTimer(ej.d);
      } else s.ok = false;
      save(); keepScroll(render);
    }));
    $(`[data-add]`, card).addEventListener("click", () => { st.sets.push({ w: "", r: "", ok: false }); save(); keepScroll(render); });
    // Borrar una serie (pide confirmación)
    $$("[data-del]", card).forEach((b) => b.addEventListener("click", () => {
      const i = Number(b.dataset.del), s = st.sets[i];
      modal(`<h2>¿Borrar la serie ${i + 1}?</h2><p class="muted">${esc(st.alt || ej.n)}${s && (s.w !== "" || s.r !== "") ? ` · ${esc(String(s.w || "—"))} ${st.placa ? "placa" : "lb"} × ${esc(String(s.r || "—"))}` : ""}</p>
        <button class="btn" id="del-si" style="background:#ef4444">Sí, borrarla</button><button class="btn sec" onclick="closeModal()">No, dejarla</button>`);
      $("#del-si").addEventListener("click", () => { st.sets.splice(i, 1); save(); closeModal(); keepScroll(render); toast("Serie borrada"); });
    }));
    // Máquina sin el peso marcado: se anota el número de placa (contando desde arriba) y se guarda aparte
    $(`[data-placa]`, card).addEventListener("click", () => { st.placa = !st.placa; st.sets = st.sets.map(() => ({ w: "", r: "", ok: false })); save(); keepScroll(render); if (st.placa) toast("Anota el número de placa, contando desde arriba"); });
    $(`[data-rest]`, card).addEventListener("click", () => startTimer(ej.d));
    $(`[data-alt]`, card).addEventListener("click", () => {
      const base = (x) => x.toLowerCase().replace(/\s*\(.*?\)\s*/g, " ").replace(/,.*$/, "").trim();
      const vistos = new Set([base(ej.n), ...ej.alt.map(base)]);
      const mus = MUSCULO[ej.id];
      const mas = [];
      if (mus) Object.values(RUTINA).forEach((r) => r.ejercicios.forEach((e) => { if (MUSCULO[e.id] !== mus) return; [e.n, ...e.alt].forEach((x) => { const b = base(x); if (!vistos.has(b)) { vistos.add(b); mas.push(x); } }); }));
      const opts = [null, ...ej.alt, ...mas];
      const boton = (o, i) => `<button data-pick="${i}"><span class="ic">${(st.alt || null) === o ? "●" : "○"}</span><span>${esc(o || ej.n)}${o ? "" : "<small>Predeterminado del plan</small>"}</span></button>`;
      modal(`<h2>Cambiar ejercicio</h2><p class="muted small" style="margin-top:0">Elige el que quieras. El registro de cada uno se guarda aparte.</p>
        <div class="menu-list">${boton(null, 0)}</div>
        <h3>Recomendados para tu muñeca</h3><div class="menu-list">${ej.alt.map((o, j) => boton(o, j + 1)).join("")}</div>
        ${mas.length ? `<h3>Más ejercicios de ${esc(mus.toLowerCase())}</h3><div class="menu-list">${mas.map((o, j) => boton(o, ej.alt.length + 1 + j)).join("")}</div>` : ""}
        <button class="btn sec" onclick="closeModal()">Cancelar</button>`);
      $$("[data-pick]", $("#modal")).forEach((pb) => pb.addEventListener("click", () => {
        st.alt = opts[pb.dataset.pick]; st.sets = st.sets.map(() => ({ w: "", r: "", ok: false })); save(); closeModal(); keepScroll(render);
      }));
    });
  });
  $("#terminar", v).addEventListener("click", () => terminarEntreno(sel));
  $("#hist", v).addEventListener("click", () => go("historial"));
};
function confirmInline(btn, msg) {
  if (btn.dataset.armed) return true;
  btn.dataset.armed = "1"; toast(msg); setTimeout(() => delete btn.dataset.armed, 3000); return false;
}
function keepScroll(fn) { const y = window.scrollY; fn(); window.scrollTo(0, y); }

function terminarEntreno(sel) {
  const dr = S.gymDraft; const R = RUTINA[sel];
  const ex = {};
  R.ejercicios.forEach((ej) => {
    const st = dr.ex[ej.id]; if (!st) return;
    const sets = st.sets.filter((s) => s.ok || (s.r !== "" && s.w !== "")).map((s) => ({ w: num(s.w) || 0, r: parseInt(s.r, 10) || 0 })).filter((s) => s.r > 0);
    if (sets.length) ex[exKey(ej.id, st.alt, st.placa)] = { nombre: (st.alt || ej.n) + (st.placa ? " (en placas)" : ""), sets };
  });
  if (!Object.keys(ex).length) return toast("Marca al menos una serie");
  modal(`<h2>¿Cómo está la muñeca?</h2><p class="muted small">0 = nada de dolor · 10 = dolor máximo. Lo que importa es durante el entreno.</p>
    <div class="row between"><span class="muted">0</span><div class="stat" id="mv">0</div><span class="muted">10</span></div>
    <input type="range" min="0" max="10" step="1" value="0" id="mr">
    <button class="btn" id="guardar-ent">Guardar entreno</button><button class="btn sec" onclick="closeModal()">Volver</button>`);
  const mr = $("#mr"); mr.addEventListener("input", () => { $("#mv").textContent = mr.value; });
  $("#guardar-ent").addEventListener("click", () => {
    const m = parseInt(mr.value, 10);
    const antes = records();
    S.gym.push({ fecha: today(), ses: sel, ex, muneca: m });
    S.gymDraft = null; day().checks.gym = true; save();
    const despues = records();
    const prs = Object.keys(ex).filter((k) => despues[k] && antes[k] && despues[k].v > antes[k].v + 0.01).map((k) => ex[k].nombre);
    stopTimer();
    let html = `<h2>✅ Entreno guardado</h2>`;
    if (prs.length) html += `<p>🏆 Récord nuevo en: <b>${prs.map(esc).join(", ")}</b></p>`;
    if (m > 3) {
      const conAlt = R.ejercicios.filter((ej) => ej.alt && ej.alt.length && ex[exKey(ej.id, dr.ex[ej.id]?.alt, dr.ex[ej.id]?.placa)]);
      html += `<div class="banner"><b>La muñeca está en ${m}/10.</b> Pasa de 3: la próxima vez cambia los ejercicios que te molestaron por una opción más segura (botón “Cambiar”), y si mañana está peor, descansa y consulta a un fisioterapeuta.</div>
        <h3>Alternativas</h3><ul>${conAlt.map((ej) => `<li><b>${esc(ej.n)}</b> → ${ej.alt.map(esc).join(" · ")}</li>`).join("")}</ul>`;
    } else html += `<p class="muted">Muñeca ${m}/10: bien. Recuerda comer la cena con proteína y dormir 7,5 h.</p>`;
    html += `<button class="btn" id="ok-fin">Listo</button>`;
    modal(html); $("#ok-fin").addEventListener("click", () => { closeModal(); go("hoy"); });
  });
}

ROUTES.historial = (v) => {
  if (!S.gym.length) { v.innerHTML = `<div class="card"><p>Aún no hay entrenos guardados.</p></div>`; return; }
  v.innerHTML = S.gym.slice().reverse().slice(0, 30).map((g, idx) => `<div class="card"><div class="row between"><h2>${esc(RUTINA[g.ses]?.nombre || g.ses)}</h2><span class="pill ${g.muneca > 3 ? "bad" : "ok"}">Muñeca ${g.muneca}/10</span></div>
    <div class="muted small">${fmtLargo(g.fecha)}</div>
    <table class="t">${Object.values(g.ex).map((e) => `<tr><td>${esc(e.nombre)}</td><td class="r">${e.sets.map((s) => `${fmtN(s.w)}×${s.r}`).join(", ")}</td></tr>`).join("")}</table>
    <div class="row" style="gap:6px;margin-top:8px"><button class="btn sec small" data-mun="${S.gym.length - 1 - idx}" style="margin-top:0">🖐 Cambiar dolor de muñeca</button><button class="btn sec small" data-del="${S.gym.length - 1 - idx}" style="margin-top:0">Borrar</button></div></div>`).join("");
  $$("[data-del]", v).forEach((b) => b.addEventListener("click", () => { if (!confirmInline(b, "Toca otra vez para borrar este entreno")) return; S.gym.splice(Number(b.dataset.del), 1); save(); render(); }));
  $$("[data-mun]", v).forEach((b) => b.addEventListener("click", () => {
    const g = S.gym[Number(b.dataset.mun)];
    modal(`<h2>Dolor de muñeca</h2><p class="muted small">${esc(RUTINA[g.ses]?.nombre || g.ses)} · ${fmtLargo(g.fecha)}. 0 = nada de dolor · 10 = dolor máximo.</p>
      <div class="row between"><span class="muted">0</span><div class="stat" id="mv">${g.muneca}</div><span class="muted">10</span></div>
      <input type="range" min="0" max="10" step="1" value="${g.muneca}" id="mr">
      <button class="btn" id="mun-ok">Guardar</button><button class="btn sec" onclick="closeModal()">Cancelar</button>`);
    const mr = $("#mr"); mr.addEventListener("input", () => { $("#mv").textContent = mr.value; });
    $("#mun-ok").addEventListener("click", () => { g.muneca = parseInt(mr.value, 10); save(); closeModal(); toast("Dolor corregido"); keepScroll(render); });
  }));
};

// ================================================================ COMIDA
ROUTES.comida = (v) => {
  const h = location.hash.split("/")[1];
  const sel = h != null ? Number(h) : semanaMenu();
  const W = semanaAjustada(sel); const tot = totales(W.comidas);
  let html = `<div class="banner info">Los 7 días de la semana comes exactamente lo mismo: mismas cantidades y mismas calorías. Guíate por esta pantalla. Todo se pesa en crudo.</div>`;
  html += `<div class="seg">${MENU.semanas.map((_, i) => `<button data-sem="${i}" class="${i === sel ? "on" : ""}">Sem ${i + 1}${i === semanaMenu() ? " •" : ""}</button>`).join("")}</div>`;
  html += `<div class="card"><h2>${esc(W.nombre)}</h2><div class="row between"><div><div class="muted small">Cada día</div><div class="stat">${tot.k.toLocaleString("es")} kcal</div></div>
    <div style="text-align:right"><div class="muted small">Proteína</div><div class="stat">${tot.p} g</div></div></div>
    <div class="muted small" style="margin-top:6px">Objetivo: ${S.settings.kcal.toLocaleString("es")} kcal · ${PLAN.proteina} g de proteína mínimo${sel === semanaMenu() ? " · • = semana actual" : ""}</div></div>`;
  W.comidas.forEach((c, i) => {
    const t = totales([c]);
    html += `<div class="card"><div class="row between"><div><div class="muted small">${ETIQUETA[i]}</div><h2>${esc(c.nombre)}</h2></div><span class="pill">${c.hora}</span></div>
      <table class="t"><tr><th>Alimento</th><th>Cantidad</th><th class="r">kcal</th><th class="r">P</th></tr>
      ${c.items.map((it) => `<tr><td>${esc(it[0])}</td><td>${esc(it[1])}</td><td class="r">${it[2]}</td><td class="r">${it[3]}</td></tr>`).join("")}
      <tr class="tot"><td>Total</td><td></td><td class="r">${t.k}</td><td class="r">${t.p} g</td></tr></table></div>`;
  });
  html += `<details class="card"><summary style="font-weight:700;font-size:17px;min-height:32px">🌙 Qué hacer cada noche</summary>${pasosNoche(W).map(([t, ps]) => `<div class="paso-t">${esc(t)}</div><ol class="pasos">${ps.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>`).join("")}
    <button class="btn sec small" onclick="go('prep/${sel}')" style="width:100%">Ver la cocina grande (martes, jueves y sábado)</button></details>`;
  html += `<details class="card"><summary style="font-weight:700;font-size:17px;min-height:32px">🔬 Por qué este menú</summary>${MENU.porQue.map((p) => `<div class="tip"><b>${esc(p[0])}</b>${esc(p[1])}<div class="src">Fuente: ${esc(p[2])}</div></div>`).join("")}<p class="muted small">Calorías y proteína de cada alimento: USDA FoodData Central (pueden variar ±10 % según la marca).</p></details>`;
  if (MENU.nota) html += `<div class="banner">${esc(MENU.nota)}</div>`;
  html += `<details class="card"><summary style="font-weight:700;font-size:17px;min-height:32px">🔁 Si te falta algo (intercambios)</summary><p class="muted small">Cámbialo por otro del mismo grupo y sigues dentro del plan.</p>
    ${MENU.intercambios.map((g) => `<h3>${esc(g.grupo)}</h3><div class="row wrap" style="gap:6px">${g.opciones.map((o) => `<span class="pill">${esc(o)}</span>`).join("")}</div>`).join("")}</details>`;
  html += `<button class="btn sec" onclick="go('compras/${sel}')">🛒 Lista de compras de esta semana</button>`;
  v.innerHTML = html;
  $$("[data-sem]", v).forEach((b) => b.addEventListener("click", () => { location.hash = "comida/" + b.dataset.sem; }));
};

// ================================================================ COMPRAS
ROUTES.compras = (v) => {
  // El sábado se compra para la semana que empieza el lunes.
  const manana = addDays(today(), 3);
  const def = semanaMenu(manana);
  const h = location.hash.split("/")[1];
  const sel = h != null ? Number(h) : def;
  const L = COMPRAS.semanas[sel];
  const ck = `${isoWeek(manana)}#${sel}`;
  const HC = marcas("compras", ck);
  // Marcas antiguas (por número de fila) → por nombre
  Object.keys(HC).forEach((k) => { if (/^\d+$/.test(k)) { const it = L.items[Number(k)]; if (it && HC[k] && !HC[it[0]]) HC[it[0]] = HC[k] === true ? "sin" : HC[k]; delete HC[k]; } });
  save();
  const items = L.items.map((it0) => {
    if (it0[0] === "Arroz blanco" && arrozG() !== ARROZ_BASE) { const g = arrozG() * 7, n = Math.ceil(g / 907); return [it0[0], n > 1 ? `${n} bolsas de 2 lb` : it0[1], `${g} g para 7 cenas`, it0[3]]; }
    return it0;
  });
  const gasto = (id) => S.gastos.find((g) => g.id === id);
  const semana = isoWeek(manana);
  const deSemana = S.gastos.filter((g) => semCompra(g.f) === semana);
  const totalSem = deSemana.reduce((a, g) => a + g.p, 0);
  const pend = items.filter((it) => !HC[it[0]]);
  const resueltos = items.filter((it) => HC[it[0]]);
  const nombreSem = MENU.semanas[sel].nombre.split(":")[0].toLowerCase();
  const sinPrecio = resueltos.filter((it) => HC[it[0]] !== "no" && !gasto(HC[it[0]]));
  const avisoSin = "";

  let html = `<div class="seg">${COMPRAS.semanas.map((_, i) => `<button data-sem="${i}" class="${i === sel ? "on" : ""}">Sem ${i + 1}${i === def ? " •" : ""}</button>`).join("")}</div>`;
  if (!pend.length) {
    html += `<div class="card"><h2>✅ Compra de la ${esc(nombreSem)} cerrada</h2><p>Gastaste <b>${dinero(totalSem)}</b> esta semana. El recibo quedó guardado en <b>Recibos y gastos</b>.</p>${avisoSin}`;
  } else {
    html += `<div class="card"><h2>🛒 Lista para la ${esc(nombreSem)}</h2><div class="muted small">${esc(MENU.semanas[sel].nombre.split(": ")[1] || "")}<br>${esc(COMPRAS.tienda)} · unos ${esc(L.costo)} · cubre los 7 días exactos${sel === def ? " · • = la que te toca comprar ahora" : ""}</div>
    <div class="bar" style="margin:10px 0"><i style="width:${(resueltos.length / items.length) * 100}%"></i></div>
    <div class="row between" style="margin-bottom:8px"><span class="muted small">Faltan ${pend.length} de ${items.length}</span><span class="small"><b>Gastado esta semana: ${dinero(totalSem)}</b></span></div>
    ${avisoSin}<p class="muted small" style="margin:0 0 8px">Toca lo que ya compraste: te pide el precio y la tienda, y se quita de la lista. Si algo no lo vas a comprar, toca <b>No lo compraré</b>. Cuando no quede nada, la semana se cierra y solo queda el recibo.</p>`;
    items.forEach((it, i) => {
      if (HC[it[0]]) return;
      html += `<div class="item-row"><button class="check" data-c="${i}"><span class="ttl">${esc(it[0])}<span class="sub">${it[1] ? esc(it[1]) + " · " : ""}${esc(it[2])}</span></span><span class="muted small">${esc(it[3])}</span><span class="box"></span></button><button class="skip" data-skip="${i}">No lo compraré</button></div>`;
    });
    html += `<div class="banner" style="margin-top:4px">🛢️ ${esc(COMPRAS.siempre)}</div>`;
  }
  if (resueltos.length) {
    html += `<details style="margin-top:10px"><summary style="font-weight:700;min-height:32px">📁 Resueltos (${resueltos.length}) · ver o deshacer</summary><table class="t">${resueltos.map((it) => {
      const v0 = HC[it[0]], g = gasto(v0);
      const det = g ? `${dinero(g.p)} en ${esc(g.t)} · ${fmtCorto(g.f)}` : v0 === "no" ? "No lo compraste" : "Comprado, sin precio";
      const btns = g ? `<button class="btn sec small" data-undo="${g.id}" style="margin:0">Deshacer</button>`
        : `${v0 === "no" ? "" : `<button class="btn sec small" data-precio="${esc(it[0])}" style="margin:0 0 4px">Poner precio</button>`}<button class="btn sec small" data-quitar="${esc(it[0])}" style="margin:0">Deshacer</button>`;
      return `<tr><td>${esc(it[0])}<div class="muted small">${det}</div></td><td class="r">${btns}</td></tr>`;
    }).join("")}</table></details>`;
  }
  html += `</div>`;

  html += `<details class="card"><summary style="font-weight:700;font-size:17px;min-height:32px">🧂 Despensa y suplementos <span class="muted small">(toca para abrir)</span></summary><p class="muted small">No son de cada semana: márcalos solo el día que los compres. Se quedan aquí para la próxima vez.</p>`;
  COMPRAS.extras.forEach((x, j) => {
    const todas = S.gastos.filter((g) => g.n === x[0]);
    const ult = todas[todas.length - 1];
    const estaSemana = deSemana.some((g) => g.n === x[0]);
    html += `<button class="check ${estaSemana ? "done" : ""}" data-x="${j}"><span class="ttl">${esc(x[0])}<span class="sub">${esc(x[1])}</span>${ult ? `<span class="sub" style="color:var(--text);text-decoration:none">Última vez: ${fmtCorto(ult.f)} · ${dinero(ult.p)} en ${esc(ult.t)}</span>` : ""}</span><span class="muted small">${esc(x[2])}</span><span class="box">${estaSemana ? "✓" : ""}</span></button>`;
  });
  const extrasSem = deSemana.filter((g) => COMPRAS.extras.some((x) => x[0] === g.n));
  if (extrasSem.length) html += `<details style="margin-top:10px"><summary style="font-weight:700;min-height:32px">📁 Comprado esta semana (${extrasSem.length}) · deshacer</summary><table class="t">${extrasSem.map((g) => `<tr><td>${esc(g.n)}<div class="muted small">${dinero(g.p)} en ${esc(g.t)} · ${fmtCorto(g.f)}</div></td><td class="r"><button class="btn sec small" data-undo="${g.id}" style="margin:0">Deshacer</button></td></tr>`).join("")}</table></details>`;
  html += `</details>`;
  html += `<button class="btn sec small" id="otra" style="width:100%">➕ Agregar otra compra</button>`;
  html += `<button class="btn" onclick="go('gastos')">🧾 Recibos y gastos</button>`;
  html += `<button class="btn sec" onclick="go('prep/${sel}')">🥡 Qué preparar el sábado y cada noche</button>`;
  v.innerHTML = html;

  $$("[data-sem]", v).forEach((b) => b.addEventListener("click", () => { location.hash = "compras/" + b.dataset.sem; }));
  $$("[data-c]", v).forEach((b) => b.addEventListener("click", () => {
    const it = items[Number(b.dataset.c)];
    registrarCompra(it[0], [it[1], it[2]].filter(Boolean).join(" · "), (g) => { HC[it[0]] = g.id; save(); keepScroll(render); });
  }));
  $("#otra", v).addEventListener("click", () => agregarOtra(() => keepScroll(render)));
  $$("[data-skip]", v).forEach((b) => b.addEventListener("click", () => {
    const it = items[Number(b.dataset.skip)];
    HC[it[0]] = "no"; save(); toast(`${it[0].split(" (")[0]}: no lo compras esta semana`); keepScroll(render);
  }));
  $$("[data-x]", v).forEach((b) => b.addEventListener("click", () => {
    const x = COMPRAS.extras[Number(b.dataset.x)];
    registrarCompra(x[0], x[1], () => keepScroll(render));
  }));
  $$("[data-undo]", v).forEach((b) => b.addEventListener("click", () => {
    if (!confirmInline(b, "Toca otra vez para deshacer esta compra")) return;
    borrarGasto(Number(b.dataset.undo)); keepScroll(render);
  }));
  $$("[data-precio]", v).forEach((b) => b.addEventListener("click", () => { const n = b.dataset.precio; pedirPrecio(n, (g) => { HC[n] = g.id; save(); keepScroll(render); }); }));
  $$("[data-quitar]", v).forEach((b) => b.addEventListener("click", () => { if (!confirmInline(b, "Toca otra vez para devolverlo a la lista")) return; delete HC[b.dataset.quitar]; save(); keepScroll(render); }));
};

// ================================================================ RECIBOS Y GASTOS
ROUTES.gastos = (v) => {
  const G = S.gastos.slice().sort((a, b) => a.f.localeCompare(b.f) || a.id - b.id);
  if (!G.length) { v.innerHTML = `<div class="card"><h2>🧾 Recibos y gastos</h2><p>Aún no hay compras guardadas.</p><p class="muted small">En Compras, toca lo que vas comprando: la app te pide el precio y la tienda, y aquí verás tus recibos, cuánto gastas y qué tienda es más barata para cada cosa.</p><button class="btn" onclick="go('compras')">Ir a Compras</button></div>`; return; }
  const sum = (arr) => arr.reduce((a, g) => a + g.p, 0);
  const porSem = {}; G.forEach((g) => { const w = semCompra(g.f); (porSem[w] ||= []).push(g); });
  const semanas = Object.keys(porSem).sort().reverse();
  const actual = semCompra(today());
  const mes = today().slice(0, 7);
  let html = `<div class="card"><h2>💰 Resumen</h2><div class="grid3">
    <div><div class="muted small">Esta semana</div><div class="stat">${dinero(sum(porSem[actual] || []))}</div></div>
    <div><div class="muted small">Este mes</div><div class="stat">${dinero(sum(G.filter((g) => g.f.startsWith(mes))))}</div></div>
    <div><div class="muted small">Promedio/semana</div><div class="stat">${dinero(sum(G) / semanas.length)}</div></div></div>
    <p class="muted small" style="margin-bottom:0">Suma todo lo que registraste: lista, despensa, suplementos y compras agregadas a mano. Lo marcado sin precio no cuenta. La compra del sábado cuenta para la semana que empieza el lunes.</p>
    <button class="btn sec" id="otra-g">➕ Agregar otra compra</button></div>`;

  // Ranking general: en cuántos alimentos es la más barata cada tienda (solo alimentos comprados en 2 o más tiendas)
  const porAl = {}; G.forEach((g) => (porAl[g.n] ||= []).push(g));
  const gana = {}; let comparables = 0;
  Object.values(porAl).forEach((arr) => { const r = rankingTiendas(arr); if (r.length > 1) { comparables++; gana[r[0][0]] = (gana[r[0][0]] || 0) + 1; } });
  html += `<div class="card"><h2>🏆 Qué tienda es más barata</h2>${comparables ? `<p class="muted small" style="margin-top:0">Cuenta en cuántos alimentos cada tienda te salió más barata (de ${comparables} que has comprado en más de una tienda).</p><table class="t">${Object.entries(gana).sort((a, b) => b[1] - a[1]).map(([t, n], i) => `<tr><td>${MEDALLA[i] || "▫️"} ${esc(t)}</td><td class="r">más barata en ${n}</td></tr>`).join("")}</table>`
    : `<p class="muted small" style="margin:0">Cuando compres el mismo alimento en dos tiendas distintas, aquí verás cuál sale más barata. Compara siempre el mismo tamaño.</p>`}</div>`;

  // Por categoría (carpetas)
  const porCat = {}; Object.keys(porAl).forEach((n) => { const c = categoriaDe(n); (porCat[c[0]] ||= { ic: c[1], ns: [] }).ns.push(n); });
  const orden = CATEGORIAS.map((c) => c[0]).concat(["Otros"]);
  html += `<div class="card"><h2>🗂️ Por categoría</h2><p class="muted small" style="margin-top:0">Toca una categoría para ver cada alimento con sus tiendas, de la más barata a la más cara.</p>`;
  orden.filter((c) => porCat[c]).forEach((c) => {
    const { ic, ns } = porCat[c];
    const total = sum(ns.flatMap((n) => porAl[n]));
    const g2 = {}; ns.forEach((n) => { const r = rankingTiendas(porAl[n]); if (r.length > 1) g2[r[0][0]] = (g2[r[0][0]] || 0) + 1; });
    const mejor = Object.entries(g2).sort((a, b) => b[1] - a[1])[0];
    html += `<details class="fold"><summary><span>${ic} ${esc(c)}</span><span class="muted small">${dinero(total)}${mejor ? ` · más barata: ${esc(mejor[0])}` : ""}</span></summary><table class="t">${ns.sort((a, b) => a.localeCompare(b, "es")).map((n) => {
      const arr = porAl[n], r = rankingTiendas(arr), last = arr[arr.length - 1];
      return `<tr><td>${esc(n)}<div class="muted small">${r.map(([t, pr], i) => `${MEDALLA[i] || "▫️"} ${esc(t)} ${dinero(pr)}`).join(" · ")}</div></td><td class="r small">Última:<br>${dinero(last.p)}<div class="muted small">${esc(last.t)}</div></td></tr>`;
    }).join("")}</table></details>`;
  });
  html += `</div>`;

  // Recibos (carpeta)
  html += `<details class="card"><summary style="font-weight:700;font-size:17px;min-height:32px">🧾 Recibos (${semanas.length}) <span class="muted small">(toca para abrir)</span></summary>`;
  semanas.forEach((w) => {
    const arr = porSem[w]; const tiendas = {}; arr.forEach((g) => { tiendas[g.t] = (tiendas[g.t] || 0) + g.p; });
    html += `<details class="fold"><summary><span>Semana del ${fmtCorto(w)}${w === actual ? " (esta)" : ""}${semanaCerrada(w) ? " ✅" : ""}</span><span><b>${dinero(sum(arr))}</b></span></summary>
      <div class="muted small" style="margin:4px 0 6px">${Object.entries(tiendas).sort((a, b) => b[1] - a[1]).map(([t, p]) => `${esc(t)}: ${dinero(p)}`).join(" · ")}</div>
      <table class="t">${arr.map((g) => `<tr><td>${esc(g.n)}<div class="muted small">${fmtCorto(g.f)} · ${esc(g.t)}</div></td><td class="r">${dinero(g.p)}<br><button class="btn sec small" data-del="${g.id}" style="margin:4px 0 0">Borrar</button></td></tr>`).join("")}</table></details>`;
  });
  html += `</details>`;
  v.innerHTML = html;
  $$("[data-del]", v).forEach((b) => b.addEventListener("click", () => { if (!confirmInline(b, "Toca otra vez para borrar esta compra")) return; borrarGasto(Number(b.dataset.del)); keepScroll(render); }));
  $("#otra-g", v).addEventListener("click", () => agregarOtra(() => keepScroll(render)));
};

// ================================================================ PREPARACIÓN
ROUTES.prep = (v) => {
  const k = today(), dow = parseKey(k).getDay();
  const h = location.hash.split("/")[1];
  const sel = h != null ? Number(h) : (dow >= 5 || dow === 0 ? semanaMenu(addDays(k, 3)) : semanaMenu(k));
  const W = semanaAjustada(sel);
  const wk = `${isoWeek(addDays(k, 3))}#${sel}`;
  const HD = marcas("domingo", wk); save();
  let html = `<div class="seg">${MENU.semanas.map((_, i) => `<button data-sem="${i}" class="${i === sel ? "on" : ""}">Sem ${i + 1}${i === semanaMenu() ? " •" : ""}</button>`).join("")}</div>`;
  html += `<div class="banner info">${esc(W.nombre)}. Aquí no hay recetas: solo qué hacer y en cuántas porciones. Pesa en crudo.</div>`;
  const lis = (arr, Wx) => `<ol class="pasos">${arr.map((x) => `<li>${esc(prepTexto(x, Wx))}</li>`).join("")}</ol>`;
  const trans = Object.keys(PREP.transicion).filter((f) => f >= k);
  if (trans.length) html += `<div class="card"><h2>🔄 Esta semana (cambio al nuevo sistema)</h2>${trans.map((f) => `<div class="paso-t">${esc(fmtLargo(f))}${f === k ? " (hoy)" : ""}</div>${pasosTarea(PREP.transicion[f][1], semanaTarea(f))}`).join("")}<p class="muted small">Desde el ${esc(fmtLargo(PREP.desde).toLowerCase())}: cocina grande el martes, el jueves y el sábado.</p></div>`;
  html += `<div class="card"><h2>📅 Sábado: compra y cocina grande</h2>${pasosTarea(PREP.sabado, W)}</div>`;
  html += `<div class="card"><h2>🧊 Lunes por la noche</h2>${lis(PREP.lunes, W)}</div>`;
  html += `<div class="card"><h2>🍳 Martes: cocina grande</h2>${pasosTarea(PREP.martes, W)}</div>`;
  html += `<div class="card"><h2>🧊 Miércoles por la noche</h2>${lis(PREP.miercoles, W)}</div>`;
  html += `<div class="card"><h2>🍳 Jueves: cocina grande</h2>${pasosTarea(PREP.jueves, W)}</div>`;
  html += `<div class="card"><h2>🌙 Todas las noches (~10 min)</h2>${pasosNoche(W).map(([t, pasos]) => `<div class="paso-t">${esc(t)}</div>${lis(pasos, W)}`).join("")}</div>`;
  html += `<div class="card"><h2>🧂 Sabor sin calorías</h2><p class="muted small" style="margin-top:0">Ideas para que la comida sepa bien sin sumar calorías.</p>${PREP.sabor.map((x) => `<div class="tip"><b>${esc(x[0])}</b>${esc(x[1])}</div>`).join("")}</div>`;
  html += `<div class="card"><h2>☀️ Por la mañana (2 min)</h2><p>${esc(PREP.manana)}</p><h2>🕒 Almuerzo</h2><p>${esc(PREP.almuerzo)}</p></div>`;
  v.innerHTML = html;
  $$("[data-sem]", v).forEach((b) => b.addEventListener("click", () => { location.hash = "prep/" + b.dataset.sem; }));
  $$("[data-p]", v).forEach((b) => b.addEventListener("click", () => { HD[b.dataset.p] = !HD[b.dataset.p]; save(); keepScroll(render); }));
};

// ================================================================ PROGRESO
function fotosPendientes() {
  const ult = S.ultimaFoto; return !ult || daysBetween(ult, today()) >= 28;
}
ROUTES.progreso = (v) => {
  const k = today(); const ps = pesosOrdenados(); const w = promSemanas();
  let html = "";
  // peso
  html += `<div class="card"><h2>⚖️ Peso</h2>
    <div class="grid2"><div><div class="muted small">Promedio 7 días</div><div class="stat">${w.esta ? fmtN(w.esta.avg) : "—"} <span class="small muted">lb</span></div></div>
    <div><div class="muted small">vs semana pasada</div><div class="stat">${w.esta && w.pasada ? (w.esta.avg - w.pasada.avg > 0 ? "+" : "") + fmtN(w.esta.avg - w.pasada.avg) : "—"}</div></div></div>
    <label class="f">Anotar peso</label>
    <div class="row"><input type="date" id="pd" value="${k}" max="${k}" style="flex:1.2"><input type="number" inputmode="decimal" step="0.1" id="pw" placeholder="lb" value="${S.pesos[k] ?? ""}" style="flex:1"></div>
    <button class="btn" id="pw-save" style="margin-top:8px">Guardar peso</button>
    ${ps.length >= 2 ? chartPeso(ps) : `<p class="muted small">Con 2 o más pesos verás la gráfica y la línea hacia la meta.</p>`}
  </div>`;
  // medidas
  const ult = S.medidas[S.medidas.length - 1];
  html += `<div class="card"><h2>📏 Cintura y cuello (Marina)</h2>
    <p class="muted small" style="margin:0 0 6px">Cada 2 semanas, en ayunas al levantarte. Cintura a la altura del ombligo, relajado. Cuello justo debajo de la nuez.</p>
    ${ult ? `<div class="grid3"><div><div class="muted small">Cintura</div><div class="stat">${fmtN(toUnit(ult.cintura))}</div></div><div><div class="muted small">Cuello</div><div class="stat">${fmtN(toUnit(ult.cuello))}</div></div><div><div class="muted small">Grasa</div><div class="stat">${ult.grasa ? fmtN(ult.grasa) + "%" : "—"}</div></div></div><div class="muted small">${fmtLargo(ult.fecha)} · en ${uLbl()}</div>` : ""}
    <div class="grid2"><div><label class="f">Cintura (${uLbl()})</label><input type="number" inputmode="decimal" step="0.1" id="mc"></div><div><label class="f">Cuello (${uLbl()})</label><input type="number" inputmode="decimal" step="0.1" id="mk"></div></div>
    <button class="btn" id="m-save" style="margin-top:10px">Guardar medidas</button>
    ${!S.settings.alturaCm ? `<p class="muted small">Pon tu altura en <a href="#ajustes" style="color:var(--accent)">Ajustes</a> para calcular la grasa.</p>` : ""}
    ${S.medidas.length > 1 ? `<table class="t" style="margin-top:10px"><tr><th>Fecha</th><th class="r">Cintura</th><th class="r">Cuello</th><th class="r">Grasa</th></tr>${S.medidas.slice().reverse().slice(0, 8).map((m) => `<tr><td>${fmtCorto(m.fecha)}</td><td class="r">${fmtN(toUnit(m.cintura))}</td><td class="r">${fmtN(toUnit(m.cuello))}</td><td class="r">${m.grasa ? fmtN(m.grasa) + "%" : "—"}</td></tr>`).join("")}</table>` : ""}
    <p class="muted small">Error del método: ±3–4 %. Sirve para ver la tendencia.</p></div>`;
  // fotos
  html += `<div class="card"><h2>📸 Fotos mensuales</h2><p class="muted small" style="margin:0 0 8px">Cada 4 semanas: misma luz, misma hora y mismas poses (frente, lado, espalda). Se guardan solo en este teléfono.</p>
    ${fotosPendientes() ? `<div class="banner">Toca hacer las fotos de este mes.</div>` : `<div class="muted small">Próximas fotos: ${fmtLargo(addDays(S.ultimaFoto, 28))}</div>`}
    <label class="btn" style="text-align:center;margin-top:8px">Añadir fotos<input type="file" accept="image/*" multiple id="foto-in" hidden></label>
    <div class="photos" id="fotos" style="margin-top:10px"></div></div>`;
  // récords
  const rec = records(); const recs = Object.entries(rec).sort((a, b) => a[1].nombre.localeCompare(b[1].nombre));
  html += `<div class="card"><h2>🏆 Récords</h2>${recs.length ? `<table class="t"><tr><th>Ejercicio</th><th class="r">Mejor serie</th><th class="r">1RM est.</th></tr>${recs.map(([, r]) => `<tr><td>${esc(r.nombre)}<div class="muted small">${fmtCorto(r.fecha)}</div></td><td class="r">${fmtN(r.w)}×${r.r}</td><td class="r">${/\(en placas\)$/.test(r.nombre) ? "—" : Math.round(r.v)}</td></tr>`).join("")}</table><p class="muted small">1RM estimado con la fórmula de Epley. Sirve para ver si la fuerza sube.</p>` : `<p class="muted">Aparecerán cuando guardes entrenos.</p>`}</div>`;
  html += `<button class="btn sec" onclick="go('revision')">📊 Revisión semanal</button>`;
  v.innerHTML = html;

  $("#pw-save", v).addEventListener("click", () => {
    const wt = num($("#pw").value), dt = $("#pd").value;
    if (!wt || wt < 60 || wt > 600) return toast("Escribe tu peso en libras");
    S.pesos[dt || k] = wt; save(); toast("Peso guardado"); keepScroll(render);
  });
  $("#m-save", v).addEventListener("click", () => {
    const c = num($("#mc").value), n = num($("#mk").value);
    if (!c || !n) return toast("Escribe cintura y cuello");
    const ci = fromUnit(c), ni = fromUnit(n);
    const g = grasaMarina(ci, ni, alturaIn());
    S.medidas = S.medidas.filter((m) => m.fecha !== k);
    S.medidas.push({ fecha: k, cintura: r1(ci), cuello: r1(ni), grasa: g ? r1(g) : null });
    S.medidas.sort((a, b) => a.fecha.localeCompare(b.fecha)); save(); toast(g ? `Grasa estimada: ${fmtN(g)} %` : "Medidas guardadas"); keepScroll(render);
  });
  $("#foto-in", v).addEventListener("change", async (e) => {
    const files = Array.from(e.target.files || []); if (!files.length) return;
    toast("Guardando fotos…");
    try {
      for (const f of files) { const data = await reducirImagen(f); await fotoGuardar({ id: Date.now() + Math.random(), fecha: k, data }); }
      S.ultimaFoto = k; save(); toast("Fotos guardadas"); keepScroll(render);
    } catch { toast("No se pudo guardar la foto"); }
  });
  pintarFotos();
};
async function pintarFotos() {
  const el = $("#fotos"); if (!el) return;
  const fs = await fotosTodas();
  el.innerHTML = fs.slice(0, 24).map((f) => `<figure><img src="${f.data}" alt="Foto ${esc(f.fecha)}" data-id="${f.id}"><figcaption>${fmtCorto(f.fecha)}</figcaption></figure>`).join("") || "";
  $$("img", el).forEach((img) => img.addEventListener("click", () => {
    const f = fs.find((x) => String(x.id) === img.dataset.id);
    modal(`<img src="${f.data}" style="width:100%;border-radius:12px"><div class="muted small" style="margin:8px 0">${fmtLargo(f.fecha)}</div><button class="btn sec" id="fdel">Borrar foto</button><button class="btn" onclick="closeModal()">Cerrar</button>`);
    $("#fdel").addEventListener("click", async (e) => { if (!confirmInline(e.target, "Toca otra vez para borrar")) return; await fotoBorrar(f.id); closeModal(); pintarFotos(); });
  }));
}

function chartPeso(ps) {
  const W = 600, H = 260, P = { l: 44, r: 12, t: 14, b: 28 };
  const fechas = ps.map(([k]) => k); const f0 = fechas[0];
  let fEnd = fechas[fechas.length - 1]; if (daysBetween(f0, fEnd) < 14) fEnd = addDays(f0, 14);
  const meta = S.settings.pesoMeta;
  const w0 = ps[0][1];
  const goalAt = (k) => meta ? w0 + (meta - w0) * Math.min(1, daysBetween(f0, k) / Math.max(1, daysBetween(f0, PLAN.meta))) : null;
  // media móvil 7 días
  const avg = ps.map(([k]) => { const a = promedio(addDays(k, -6), k); return [k, a.avg]; });
  const vals = ps.map(([, w]) => w).concat(meta ? [goalAt(fEnd), w0] : []);
  let lo = Math.floor(Math.min(...vals) - 2), hi = Math.ceil(Math.max(...vals) + 2);
  const span = Math.max(1, daysBetween(f0, fEnd));
  const x = (k) => P.l + (daysBetween(f0, k) / span) * (W - P.l - P.r);
  const y = (w) => P.t + (1 - (w - lo) / (hi - lo)) * (H - P.t - P.b);
  let g = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Gráfica de peso">`;
  const steps = 4;
  for (let i = 0; i <= steps; i++) { const val = lo + ((hi - lo) * i) / steps; g += `<line x1="${P.l}" x2="${W - P.r}" y1="${y(val)}" y2="${y(val)}" stroke="#2a3441" stroke-width="1"/><text x="${P.l - 6}" y="${y(val) + 4}" text-anchor="end" font-size="12" fill="#94a3b4">${fmtN(val, hi - lo < 10 ? 1 : 0)}</text>`; }
  g += `<text x="${P.l}" y="${H - 6}" font-size="12" fill="#94a3b4">${fmtCorto(f0)}</text><text x="${W - P.r}" y="${H - 6}" font-size="12" fill="#94a3b4" text-anchor="end">${fmtCorto(fEnd)}</text>`;
  if (meta) g += `<line x1="${x(f0)}" y1="${y(w0)}" x2="${x(fEnd)}" y2="${y(goalAt(fEnd))}" stroke="#fbbf24" stroke-width="2" stroke-dasharray="6 5"/>`;
  g += ps.map(([k, w]) => `<circle cx="${x(k)}" cy="${y(w)}" r="3" fill="#60a5fa" opacity=".55"/>`).join("");
  g += `<polyline fill="none" stroke="#34d399" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" points="${avg.map(([k, w]) => `${x(k)},${y(w)}`).join(" ")}"/>`;
  g += `</svg><div class="legend"><span><i style="background:#60a5fa"></i>Peso diario</span><span><i style="background:#34d399"></i>Promedio 7 días</span>${meta ? `<span><i style="background:#fbbf24"></i>Camino a ${fmtN(meta)} lb el 31/12/2027</span>` : ""}</div>`;
  return g;
}

// ================================================================ REVISIÓN SEMANAL
ROUTES.revision = (v) => {
  // La semana 1 no cuenta: al empezar, el peso baja rápido por agua y glucógeno, no por grasa.
  const k = today(); const w = promSemanas(addDays(PLAN.inicio, 7)); const st = S.settings;
  const ultAj = st.ajustes[st.ajustes.length - 1];
  const diasDesdeAj = daysBetween(ultAj ? ultAj.fecha : PLAN.inicio, k);
  let ritmo = null, base = null;
  if (w.esta && w.hace2 && w.esta.n >= 3 && w.hace2.n >= 3) { ritmo = (w.hace2.avg - w.esta.avg) / 2; base = "últimas 3 semanas"; }
  else if (w.esta && w.pasada && w.esta.n >= 3 && w.pasada.n >= 3) { ritmo = w.pasada.avg - w.esta.avg; base = "últimas 2 semanas"; }
  // cintura
  const med = S.medidas; let dCint = null;
  if (med.length >= 2) { const last = med[med.length - 1]; const prev = med.slice().reverse().find((m) => daysBetween(m.fecha, last.fecha) >= 12) || med[0]; if (prev !== last) dCint = last.cintura - prev.cintura; }
  // fuerza
  let sube = 0, baja = 0;
  const recientes = S.gym.filter((g) => daysBetween(g.fecha, k) <= 14);
  recientes.forEach((g) => Object.entries(g.ex).forEach(([key, e]) => {
    const prev = ultimaVez(key, g.fecha); if (!prev) return;
    const a = Math.max(...prev.sets.map((s) => e1rm(s.w, s.r))), b = Math.max(...e.sets.map((s) => e1rm(s.w, s.r)));
    if (b > a * 1.01) sube++; else if (b < a * 0.97) baja++;
  }));
  const fuerzaCae = baja > sube && baja >= 2;
  let rec = { t: "Faltan datos", d: "Anota tu peso al menos 3 días por semana. La primera recomendación sale al terminar la semana 3: la semana 1 no cuenta, porque al empezar el peso baja rápido por agua, no por grasa.", delta: 0, cls: "" };
  if (ritmo != null) {
    if (ritmo > 1.5 || fuerzaCae) rec = { t: "Sube 150–200 kcal", d: fuerzaCae ? "La fuerza está bajando: necesitas más energía." : `Estás bajando ${fmtN(ritmo)} lb/semana: demasiado rápido, arriesgas músculo.`, delta: +150, cls: "warn" };
    else if (ritmo < 0.5 && !(dCint != null && dCint <= -0.25)) rec = { t: "Baja 150–200 kcal", d: `Bajas ${fmtN(ritmo)} lb/semana y la cintura no baja.`, delta: -150, cls: "warn" };
    else if (ritmo < 0.5) rec = { t: "No toques nada", d: "El peso casi no se mueve, pero la cintura baja: estás ganando músculo y perdiendo grasa. ¡Perfecto!", delta: 0, cls: "ok" };
    else rec = { t: "No toques nada", d: `Bajas ${fmtN(ritmo)} lb/semana: justo en el rango ideal (0,5–1,5).`, delta: 0, cls: "ok" };
  }
  const puede = diasDesdeAj >= 14;
  let html = `<div class="card"><h2>Calorías actuales</h2><div class="stat">${st.kcal.toLocaleString("es")} kcal</div><div class="muted small">${ultAj ? `Último ajuste: ${fmtLargo(ultAj.fecha)} (${ultAj.delta > 0 ? "+" : ""}${ultAj.delta})` : "Sin ajustes todavía"}</div></div>`;
  html += `<div class="card"><h2>Datos</h2><table class="t">
    <tr><td>Promedio esta semana</td><td class="r">${w.esta ? fmtN(w.esta.avg) + " lb" : "—"}</td></tr>
    <tr><td>Promedio semana pasada</td><td class="r">${w.pasada ? fmtN(w.pasada.avg) + " lb" : "—"}</td></tr>
    <tr><td>Ritmo de bajada ${base ? `<div class="muted small">${base}</div>` : ""}</td><td class="r">${ritmo != null ? fmtN(ritmo) + " lb/sem" : "—"}</td></tr>
    <tr><td>Cambio de cintura</td><td class="r">${dCint != null ? (dCint > 0 ? "+" : "") + fmtN(toUnit(dCint)) + " " + uLbl() : "—"}</td></tr>
    <tr><td>Fuerza (2 semanas)</td><td class="r">${sube || baja ? `↑${sube} ↓${baja}` : "—"}</td></tr></table></div>`;
  html += `<div class="card"><h2>Recomendación</h2><span class="pill ${rec.cls}">${esc(rec.t)}</span><p>${esc(rec.d)}</p>
    ${rec.delta && !puede ? `<div class="banner info">Espera: el último ajuste fue hace ${diasDesdeAj} días. Ajustamos cada 2–3 semanas para ver la tendencia real.</div>` : ""}
    ${rec.delta && puede ? `<button class="btn" id="aplicar">Aplicar ${rec.delta > 0 ? "+" : ""}${rec.delta} kcal</button>` : ""}
    <p class="muted small">Regla: menos de 0,5 lb/sem y la cintura no baja → −150–200 kcal. Más de 1,5 lb/sem o la fuerza cae → +150–200 kcal. Si el peso está estable pero la cintura baja y la fuerza sube, no se toca.</p></div>`;
  html += `<div class="card"><h2>Cómo hacer el ajuste en el plato</h2>
    <p>No tienes que hacer cuentas: al aplicar un ajuste, la app cambia sola el <b>arroz de la cena</b> en Mi día, Comida y Preparación.</p>
    <p><b>−150 kcal</b> = 40 g menos de arroz crudo. <b>+150 kcal</b> = 40 g más.</p>
    <p class="muted small">Ahora mismo: ${arrozG()} g de arroz crudo al día. Se toca el arroz porque así la proteína se queda igual (lo que protege el músculo). Si prefieres otro cambio, pídelo en el proyecto.</p></div>`;
  html += `<div class="card"><h2>Ajuste manual</h2><div class="row"><button class="btn sec" data-adj="-150">−150</button><button class="btn sec" data-adj="150" style="margin-top:0">+150</button></div></div>`;
  v.innerHTML = html;
  const ap = (delta) => { st.kcal += delta; st.ajustes.push({ fecha: k, delta, kcal: st.kcal }); save(); toast(`Nuevo objetivo: ${st.kcal} kcal`); render(); };
  const a = $("#aplicar", v); if (a) a.addEventListener("click", () => ap(rec.delta));
  $$("[data-adj]", v).forEach((b) => b.addEventListener("click", () => { if (!confirmInline(b, "Toca otra vez para confirmar")) return; ap(Number(b.dataset.adj)); }));
};

// ================================================================ APRENDE
ROUTES.aprende = (v) => {
  v.innerHTML = `<div class="card"><p class="muted small" style="margin-top:0">Consejos cortos basados en metaanálisis, revisiones y posiciones de ISSN y ACSM.</p>${TIPS.map((t) => `<div class="tip"><b>${esc(t.t)}</b>${esc(t.d)}<div class="src">Fuente: ${esc(t.f)}</div></div>`).join("")}</div>`;
};

// ================================================================ MÁS
ROUTES.mas = (v) => {
  const items = [
    ["prep", "🥡", "Preparación", "Qué dejar listo el sábado y cada noche"],
    ["compras", "🛒", "Compras", "Lista exacta de la semana"],
    ["gastos", "🧾", "Recibos y gastos", "Lo que gastas, dónde y qué tienda es más barata"],
    ["revision", "📊", "Revisión semanal", "Ajuste de calorías según tu tendencia"],
    ["historial", "📋", "Historial del gym", "Entrenos guardados"],
    ["aprende", "💡", "Aprende", "Consejos basados en evidencia"],
    ["ajustes", "⚙️", "Ajustes y copia de seguridad", "Altura, meta, exportar datos"],
  ];
  v.innerHTML = `<div class="menu-list">${items.map(([r, ic, t, s]) => `<a href="#${r}"><span class="ic">${ic}</span><span>${t}<small>${s}</small></span></a>`).join("")}</div>
    <p class="muted small" style="text-align:center">Mi Fitness v${APP_VERSION} · ${esc(MENU.titulo)}</p>`;
};

// ================================================================ AJUSTES
ROUTES.ajustes = (v) => {
  const st = S.settings;
  v.innerHTML = `<div class="card"><h2>Tus datos</h2>
    <label class="f">Altura (cm)</label><input type="number" inputmode="decimal" id="alt" value="${st.alturaCm ?? ""}" placeholder="ej. 178">
    <label class="f">Peso meta para el 31/12/2027 (lb)</label><input type="number" inputmode="decimal" id="meta" value="${st.pesoMeta ?? ""}" placeholder="ej. 184">
    <label class="f">Calorías diarias</label><input type="number" inputmode="numeric" id="kcal" value="${st.kcal}">
    <label class="f">Unidad de la cinta métrica</label><select id="uni"><option value="in" ${st.unidad === "in" ? "selected" : ""}>Pulgadas</option><option value="cm" ${st.unidad === "cm" ? "selected" : ""}>Centímetros</option></select>
    <button class="btn" id="aj-save" style="margin-top:12px">Guardar</button></div>
    <div class="card"><h2>Copia de seguridad</h2><p class="muted small" style="margin-top:0">Tus registros viven solo en este teléfono. Exporta una copia de vez en cuando (por ejemplo, a Archivos o iCloud Drive). Las fotos no se incluyen.</p>
    <button class="btn sec" id="exp">Exportar datos</button>
    <label class="btn sec" style="text-align:center;margin-top:8px">Importar copia<input type="file" accept="application/json,.json" id="imp" hidden></label></div>
    <div class="card"><h2>Menú del mes</h2><p class="muted small" style="margin-top:0">${esc(MENU.titulo)}. Cada mes pide el cambio en el proyecto; la app se actualiza sola la próxima vez que la abras con internet.</p>
    <button class="btn sec" id="upd">Buscar actualización ahora</button></div>
    <p class="muted small" style="text-align:center">Versión ${APP_VERSION}</p>`;
  $("#aj-save", v).addEventListener("click", () => {
    const a = num($("#alt").value), m = num($("#meta").value), kc = num($("#kcal").value);
    st.alturaCm = a && a > 120 && a < 230 ? a : null;
    st.pesoMeta = m && m > 80 && m < 500 ? m : null;
    if (kc && kc > 1200 && kc < 6000) st.kcal = Math.round(kc);
    st.unidad = $("#uni").value;
    S.medidas.forEach((x) => { const g = grasaMarina(x.cintura, x.cuello, alturaIn()); x.grasa = g ? r1(g) : null; });
    save(); toast("Guardado");
  });
  $("#exp", v).addEventListener("click", async () => {
    S.ultimaCopia = today(); save();
    const blob = new Blob([JSON.stringify(S, null, 1)], { type: "application/json" });
    const name = `mi-fitness-${today()}.json`;
    const file = new File([blob], name, { type: "application/json" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], title: name }); return; } catch {} }
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  });
  $("#imp", v).addEventListener("change", async (e) => {
    const f = e.target.files[0]; if (!f) return;
    try { const d = JSON.parse(await f.text()); if (!d.settings || !d.days) throw 0; S = Object.assign(defaults(), d); save(); toast("Copia importada"); render(); }
    catch { toast("Ese archivo no es una copia válida"); }
  });
  $("#upd", v).addEventListener("click", async () => {
    if (!("serviceWorker" in navigator)) return location.reload();
    const r = await navigator.serviceWorker.getRegistration(); if (r) await r.update();
    toast("Buscando…"); setTimeout(() => location.reload(), 1200);
  });
};

// ---------------------------------------------------------------- arranque
window.go = go; window.closeModal = closeModal;
// Nombres de la lista que cambiaron (v1.6.0): conservar lo ya marcado y los precios.
{
  const nuevo = (re) => COMPRAS.semanas[0].items.find((x) => re.test(x[0]))[0];
  const REN = { "Pan de molde": nuevo(/^Pan /), "Pan Nature's Own 100% integral": nuevo(/^Pan /), "Vegetales mixtos congelados": nuevo(/^Vegetales/),
    "Vegetales California congelados (brócoli, coliflor y zanahoria; Wellsley Farms en BJ's)": nuevo(/^Vegetales/), "Guineos": nuevo(/^Platanitos/) };
  let cambio = false;
  Object.values(S.compras || {}).forEach((hc) => { if (hc && typeof hc === "object") Object.entries(REN).forEach(([a, b]) => { if (a in hc) { if (!hc[b]) hc[b] = hc[a]; delete hc[a]; cambio = true; } }); });
  S.gastos.forEach((g) => { if (REN[g.n]) { g.n = REN[g.n]; cambio = true; } });
  if (cambio) save();
}
// Corrección de una sola vez: la compra del 6 de diciembre de 2026 sumó $205 en total.
// Compra extra del lunes 14/12/2026 (una sola vez)
if (!S.fix1214) {
  if (!S.gastos.some((g) => g.f === "2026-12-14")) {
    S.gastos.push({ id: Date.now(), f: "2026-12-14", n: "Compra extra (pavo, res molida, papa roja, brócoli, manzanas, salmón, HC Fudge Bar)", p: 100.37, t: "BJ's" });
    S.gastos.push({ id: Date.now() + 1, f: "2026-12-14", n: "Coca-Cola Zero", p: 10, t: "BJ's" });
  }
  S.fix1214 = true; save();
}
if (!S.fix205) {
  const sem = S.gastos.filter((g) => semCompra(g.f) === "2026-12-07");
  const tot = sem.reduce((a, g) => a + g.p, 0);
  if (tot > 0 && tot < 205) S.gastos.push({ id: Date.now(), f: "2026-12-06", n: "Otros / impuestos", p: Math.round((205 - tot) * 100) / 100, t: "BJ's" });
  if (tot > 0) { S.fix205 = true; save(); }
}
render();
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
  const habiaSW = !!navigator.serviceWorker.controller; let reloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (!habiaSW || reloaded) return; reloaded = true; location.reload(); });
}
let diaVisto = today();
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "visible") return;
  if (T.end && Date.now() < T.end + 60000) tick();
  if (today() !== diaVisto) { diaVisto = today(); render(); }
});
