// =====================================================
//  DRIP AROMA — lógica de la tienda
//  (no hace falta tocar este archivo: la configuración
//   está en config.js y el catálogo en la hoja de stock
//   o en productos.js)
// =====================================================

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const escapar = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));
const euros = (n) => new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(n);
const dosCifras = (n) => String(n).padStart(2, '0');
const enlaceWhatsApp = (texto) => `https://wa.me/${CONFIG.telefono}?text=${encodeURIComponent(texto)}`;

let catalogo = [];          // productos con stock
let categoriaActiva = null;
let fichaActual = null;     // índice dentro de la categoría activa
let cantidadFicha = 1;

// =====================================================
//  1. Cargar el catálogo (Google Sheets o productos.js)
// =====================================================
function leerCSV(texto) {
  const filas = [];
  let fila = [], campo = '', comillas = false;
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    if (comillas) {
      if (c === '"' && texto[i + 1] === '"') { campo += '"'; i++; }
      else if (c === '"') comillas = false;
      else campo += c;
    } else if (c === '"') comillas = true;
    else if (c === ',') { fila.push(campo); campo = ''; }
    else if (c === '\n') { fila.push(campo); filas.push(fila); fila = []; campo = ''; }
    else if (c !== '\r') campo += c;
  }
  if (campo || fila.length) { fila.push(campo); filas.push(fila); }
  const cabecera = filas.shift().map((h) => h.trim().toLowerCase());
  return filas
    .filter((f) => f.some((v) => v.trim()))
    .map((f) => Object.fromEntries(cabecera.map((h, i) => [h, (f[i] ?? '').trim()])));
}

const hayStock = (v) => {
  if (typeof v === 'boolean') return v;
  return ['si', 'sí', 's', 'x', '1', 'true', 'yes'].includes(String(v).trim().toLowerCase());
};

function normalizar(p) {
  const categoria = String(p.categoria || '').trim().toLowerCase();
  return {
    numero: parseInt(p.numero, 10) || 0,
    nombre: String(p.nombre || '').trim(),
    categoria,
    precio: parseFloat(String(p.precio).replace(',', '.')) || 0,
    ml: String(p.ml || '').trim(),
    notas: String(p.notas || '').trim(),
    foto: String(p.foto || '').trim(),
    stock: hayStock(p.stock),
    id: `${categoria}-${parseInt(p.numero, 10) || 0}`,
  };
}

// Acepta el enlace normal de la hoja (…/spreadsheets/d/ID/edit) o uno publicado como CSV
function enlaceCSV(enlace) {
  const id = enlace.match(/\/spreadsheets\/d\/([a-zA-Z0-9_-]{20,})/);
  if (id) {
    return `https://docs.google.com/spreadsheets/d/${id[1]}/gviz/tq?tqx=out:csv&headers=1&sheet=Stock`;
  }
  return enlace;
}

async function cargarCatalogo() {
  let lista = PRODUCTOS;
  if (CONFIG.hojaStock) {
    try {
      const base = enlaceCSV(CONFIG.hojaStock);
      const url = base + (base.includes('?') ? '&' : '?') + 't=' + Date.now();
      const r = await fetch(url, { cache: 'no-store' });
      if (!r.ok) throw new Error(r.status);
      lista = leerCSV(await r.text());
    } catch (e) {
      console.warn('No se pudo leer la hoja de stock; uso productos.js', e);
    }
  }
  catalogo = lista.map(normalizar).filter((p) => p.stock && CATEGORIAS[p.categoria]);
}

// =====================================================
//  2. Pestañas y navegación por categorías
// =====================================================
const categoriasConStock = () => Object.keys(CATEGORIAS).filter((c) => catalogo.some((p) => p.categoria === c));
const deCategoria = (c) => catalogo.filter((p) => p.categoria === c).sort((a, b) => a.numero - b.numero);

function pintarNavegacion() {
  const cats = categoriasConStock();
  $('#pestanas').innerHTML = cats.map((c) => `
    <button class="pestana" role="tab" data-cat="${c}">
      ${CATEGORIAS[c].nombre} <span>${deCategoria(c).length}</span>
    </button>`).join('');
  $('#nav-principal').innerHTML = cats.slice(0, 2).map((c) =>
    `<a href="#${c}" data-cat="${c}">${CATEGORIAS[c].nombre}</a>`).join('')
    + (cats.length > 2 ? '<a href="#tienda" class="nav-mas">Más</a>' : '');
  $('#pie-categorias').innerHTML = cats.map((c) =>
    `<a href="#${c}" data-cat="${c}">${CATEGORIAS[c].nombre}</a>`).join('');

  $$('[data-cat]').forEach((el) => el.addEventListener('click', (e) => {
    e.preventDefault();
    elegirCategoria(el.dataset.cat, true);
  }));
}

function elegirCategoria(cat, desplazar = false) {
  if (!CATEGORIAS[cat] || !deCategoria(cat).length) cat = categoriasConStock()[0];
  if (!cat) return;
  categoriaActiva = cat;
  $$('.pestana').forEach((b) => {
    const activa = b.dataset.cat === cat;
    b.classList.toggle('activa', activa);
    b.setAttribute('aria-selected', activa);
  });
  history.replaceState(null, '', `#${cat}`);
  pintarRejilla();
  if (desplazar) $('#tienda').scrollIntoView({ behavior: 'smooth' });
}

// =====================================================
//  3. Rejilla de productos
// =====================================================
const tituloProducto = (p) => `Nº ${dosCifras(p.numero)}`;

function fotoHTML(p, clase = 'foto') {
  return `<div class="${clase}">
    <span class="foto-vacia">${tituloProducto(p)}</span>
    ${p.foto ? `<img src="${escapar(p.foto)}" alt="${escapar(p.nombre || tituloProducto(p))}" loading="lazy" onerror="this.remove()">` : ''}
  </div>`;
}

function pintarRejilla() {
  const lista = deCategoria(categoriaActiva);
  const nombre = CATEGORIAS[categoriaActiva].titulo;
  const [primera, ...resto] = nombre.split(' ');
  $('#titulo-coleccion').innerHTML = resto.length ? `${primera} <em>${resto.join(' ')}</em>` : `<em>${nombre}</em>`;
  $('#contador').textContent = `${lista.length} ${lista.length === 1 ? 'fragancia' : 'fragancias'} disponibles`;

  $('#rejilla').innerHTML = lista.map((p, i) => `
    <article class="tarjeta">
      <button class="tarjeta-abrir" data-i="${i}" aria-label="Ver ${tituloProducto(p)}">
        ${fotoHTML(p)}
      </button>
      <div class="tarjeta-info">
        <div>
          <h3>${tituloProducto(p)}${p.nombre ? ` <span>${escapar(p.nombre)}</span>` : ''}</h3>
          <p class="tarjeta-precio">${euros(p.precio)}</p>
        </div>
        <button class="tarjeta-anadir" data-anadir="${escapar(p.id)}" aria-label="Añadir ${tituloProducto(p)} a la bolsa">+ Añadir</button>
      </div>
    </article>`).join('');

  $$('.tarjeta-abrir').forEach((b) => b.addEventListener('click', () => abrirFicha(+b.dataset.i)));
  $$('[data-anadir]').forEach((b) => b.addEventListener('click', () => anadir(b.dataset.anadir, 1)));
}

// =====================================================
//  4. Ficha de producto
// =====================================================
function abrirFicha(i) {
  const lista = deCategoria(categoriaActiva);
  fichaActual = (i + lista.length) % lista.length;
  const p = lista[fichaActual];
  cantidadFicha = 1;

  $('#ficha-foto').innerHTML = fotoHTML(p, 'foto foto-grande');
  $('#ficha-cat').textContent = CATEGORIAS[p.categoria].titulo;
  $('#ficha-titulo').textContent = tituloProducto(p);
  $('#ficha-nombre').textContent = p.nombre;
  $('#ficha-precio').textContent = euros(p.precio);
  $('#ficha-datos').innerHTML = [
    p.ml && `<div><dt>Formato</dt><dd>${escapar(p.ml)}</dd></div>`,
    p.notas && `<div><dt>Notas</dt><dd>${escapar(p.notas)}</dd></div>`,
  ].filter(Boolean).join('');
  $('#ficha-cantidad').textContent = cantidadFicha;
  const varios = lista.length > 1;
  $('#ficha-ant').hidden = !varios;
  $('#ficha-sig').hidden = !varios;

  if (!$('#ficha').open) $('#ficha').showModal();
}

$('#ficha-menos').addEventListener('click', () => {
  cantidadFicha = Math.max(1, cantidadFicha - 1);
  $('#ficha-cantidad').textContent = cantidadFicha;
});
$('#ficha-mas').addEventListener('click', () => {
  cantidadFicha = Math.min(20, cantidadFicha + 1);
  $('#ficha-cantidad').textContent = cantidadFicha;
});
$('#ficha-anadir').addEventListener('click', () => {
  const p = deCategoria(categoriaActiva)[fichaActual];
  anadir(p.id, cantidadFicha);
  $('#ficha').close();
});
$('#ficha-ant').addEventListener('click', () => abrirFicha(fichaActual - 1));
$('#ficha-sig').addEventListener('click', () => abrirFicha(fichaActual + 1));

// =====================================================
//  5. Bolsa (se guarda en el navegador)
// =====================================================
let bolsa = {};
try { bolsa = JSON.parse(localStorage.getItem('drip-bolsa')) || {}; } catch { bolsa = {}; }

function guardarBolsa() {
  try { localStorage.setItem('drip-bolsa', JSON.stringify(bolsa)); } catch { /* sin almacenamiento */ }
  pintarBolsa();
}

function anadir(id, cantidad) {
  bolsa[id] = Math.min(20, (bolsa[id] || 0) + cantidad);
  guardarBolsa();
  const p = catalogo.find((x) => x.id === id);
  avisar(`${tituloProducto(p)} añadido a la bolsa`);
  $('#bolsa-num').classList.remove('salto'); void $('#bolsa-num').offsetWidth;
  $('#bolsa-num').classList.add('salto');
}

function lineasBolsa() {
  return Object.entries(bolsa)
    .map(([id, n]) => ({ p: catalogo.find((x) => x.id === id), n }))
    .filter((l) => l.p && l.n > 0); // si algo se quedó sin stock, desaparece
}

function pintarBolsa() {
  const lineas = lineasBolsa();
  const unidades = lineas.reduce((s, l) => s + l.n, 0);
  const total = lineas.reduce((s, l) => s + l.n * l.p.precio, 0);
  $('#bolsa-num').textContent = unidades;

  if (!lineas.length) {
    $('#bolsa-lista').innerHTML = '<p class="bolsa-vacia">Tu bolsa está vacía.</p>';
    $('#bolsa-pie').hidden = true;
    return;
  }
  $('#bolsa-pie').hidden = false;
  $('#bolsa-lista').innerHTML = lineas.map(({ p, n }) => `
    <div class="linea">
      ${fotoHTML(p, 'foto foto-mini')}
      <div class="linea-info">
        <p class="etiqueta">${CATEGORIAS[p.categoria].nombre}</p>
        <p class="linea-titulo">${tituloProducto(p)}${p.nombre ? ` · ${escapar(p.nombre)}` : ''}</p>
        <div class="cantidad cantidad-mini">
          <button data-menos="${escapar(p.id)}" aria-label="Quitar uno">−</button>
          <span>${n}</span>
          <button data-mas="${escapar(p.id)}" aria-label="Añadir uno">+</button>
        </div>
      </div>
      <div class="linea-dcha">
        <p>${euros(p.precio * n)}</p>
        <button class="linea-quitar" data-quitar="${escapar(p.id)}">Quitar</button>
      </div>
    </div>`).join('');
  $('#bolsa-total').textContent = euros(total);

  const texto = lineas.map(({ p, n }) =>
    `• ${n} × ${CATEGORIAS[p.categoria].nombre} ${tituloProducto(p)}${p.nombre ? ` (${p.nombre})` : ''} — ${euros(p.precio * n)}`
  ).join('\n');
  $('#bolsa-pedir').href = enlaceWhatsApp(CONFIG.mensajePedido(texto, euros(total)));

  $$('[data-menos]').forEach((b) => b.addEventListener('click', () => {
    bolsa[b.dataset.menos]--; if (bolsa[b.dataset.menos] <= 0) delete bolsa[b.dataset.menos]; guardarBolsa();
  }));
  $$('[data-mas]').forEach((b) => b.addEventListener('click', () => {
    bolsa[b.dataset.mas] = Math.min(20, bolsa[b.dataset.mas] + 1); guardarBolsa();
  }));
  $$('[data-quitar]').forEach((b) => b.addEventListener('click', () => {
    delete bolsa[b.dataset.quitar]; guardarBolsa();
  }));
}

$('#abrir-bolsa').addEventListener('click', () => $('#bolsa').showModal());

// Cerrar ventanas: botón ×, "volver", o clic fuera
$$('dialog').forEach((d) => {
  d.addEventListener('click', (e) => {
    if (e.target === d || e.target.closest('[data-cerrar]')) d.close();
  });
});

// =====================================================
//  6. Avisos, enlaces y arranque
// =====================================================
let temporizador;
function avisar(texto) {
  const t = $('#toast');
  t.textContent = texto;
  t.classList.add('visible');
  clearTimeout(temporizador);
  temporizador = setTimeout(() => t.classList.remove('visible'), 2200);
}

function pintarEnlaces() {
  $('#aviso').textContent = CONFIG.aviso;
  $('#anio').textContent = new Date().getFullYear();
  $$('[data-wa]').forEach((a) => { a.href = enlaceWhatsApp(CONFIG.mensajeGeneral); });
  $$('[data-ig]').forEach((a) => { a.href = `https://instagram.com/${CONFIG.instagram}`; });
  $$('[data-ig-dm]').forEach((a) => { a.href = `https://ig.me/m/${CONFIG.instagram}`; });
  $$('[data-ig-usuario]').forEach((el) => { el.textContent = `@${CONFIG.instagram}`; });
  $('#logo').addEventListener('click', (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
}

(async function iniciar() {
  pintarEnlaces();
  await cargarCatalogo();
  if (!catalogo.length) {
    $('#estado').textContent = 'Ahora mismo no hay productos disponibles. Escríbenos por WhatsApp.';
    pintarBolsa();
    return;
  }
  $('#estado').hidden = true;
  pintarNavegacion();
  const desdeEnlace = location.hash.slice(1);
  elegirCategoria(desdeEnlace, Boolean(CATEGORIAS[desdeEnlace]));
  pintarBolsa();
})();
