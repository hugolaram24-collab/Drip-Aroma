// =====================================================
//  DRIP AROMA — tienda de proveedores
//  No hace falta tocar este archivo: los productos y las
//  reseñas se cambian en la hoja de Google, y los datos
//  de contacto en config.js.
// =====================================================

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const escapar = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));
const euros = (n) => new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(n);
const numero = (v) => {
  const n = parseFloat(String(v ?? '').replace(/[^\d,.-]/g, '').replace(',', '.'));
  return Number.isFinite(n) && n > 0 ? n : null;
};
const enlaceWhatsApp = (t) => `https://wa.me/${CONFIG.telefono}?text=${encodeURIComponent(t)}`;
const esSi = (v) => ['si', 'sí', 's', 'x', '1', 'true', 'yes'].includes(String(v ?? '').trim().toLowerCase());

let proveedores = [];

// =====================================================
//  Iconos (se usan si el producto no tiene imagen)
// =====================================================
const ICONOS = {
  perfume: '<rect x="18" y="26" width="28" height="30" rx="5"/><rect x="25" y="17" width="14" height="9" rx="1.5"/><path d="M29 17v-5h6v5"/><path d="M24 40h16"/>',
  accesorios: '<path d="M16 26h32l-3 28H19z"/><path d="M24 26v-4a8 8 0 0 1 16 0v4"/><path d="M22 34h20"/>',
  relojes: '<circle cx="32" cy="32" r="13"/><path d="M32 25v7l5 3"/><path d="M25 21l2-10h10l2 10M25 43l2 10h10l2-10"/>',
  tecnologia: '<rect x="20" y="10" width="24" height="44" rx="4"/><path d="M29 15h6"/><circle cx="32" cy="48" r="1.6"/>',
  ropa: '<path d="M24 12l-12 7 5 10 5-3v28h20V26l5 3 5-10-12-7a8 8 0 0 1-16 0z"/>',
  nfc: '<rect x="12" y="18" width="40" height="28" rx="4"/><path d="M40 27a7 7 0 0 1 0 10M44 24a11 11 0 0 1 0 16"/><path d="M18 38h12"/>',
  zapatillas: '<path d="M10 44v-8l10-14 6 6 10 3 12 4a6 6 0 0 1 6 6v3z"/><path d="M10 44h44M26 28l-4 5M32 31l-3 4"/>',
  pack: '<path d="M32 10l20 10-20 10-20-10z"/><path d="M12 30l20 10 20-10"/><path d="M12 40l20 10 20-10"/>',
};
const icono = (nombre) => `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONOS[nombre] || ICONOS.pack}</svg>`;

// =====================================================
//  1. Cargar datos de la hoja (o del respaldo)
// =====================================================
function leerCSV(texto) {
  const filas = []; let fila = [], campo = '', comillas = false;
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
  const cab = (filas.shift() || []).map((h) => h.trim().toLowerCase());
  return filas.filter((f) => f.some((v) => v.trim()))
    .map((f) => Object.fromEntries(cab.map((h, i) => [h, (f[i] ?? '').trim()])));
}

function urlPestana(pestana) {
  const id = CONFIG.hoja.match(/\/spreadsheets\/d\/([a-zA-Z0-9_-]{20,})/);
  if (!id) return null;
  return `https://docs.google.com/spreadsheets/d/${id[1]}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(pestana)}&t=${Date.now()}`;
}

async function leerPestana(pestana, respaldo) {
  const url = CONFIG.hoja && urlPestana(pestana);
  if (!url) return respaldo;
  try {
    const r = await fetch(url, { cache: 'no-store' });
    if (!r.ok) throw new Error(r.status);
    return leerCSV(await r.text());
  } catch (e) {
    console.warn(`No se pudo leer la pestaña "${pestana}"; uso el respaldo`, e);
    return respaldo;
  }
}

// Acepta la clave de Payhip ("RGsF") o el enlace completo (https://payhip.com/b/RGsF)
const clavePayhip = (v) => {
  const t = String(v ?? '').trim();
  const m = t.match(/payhip\.com\/b\/([A-Za-z0-9]+)/);
  return m ? m[1] : (/^[A-Za-z0-9]{3,12}$/.test(t) ? t : '');
};

function normalizar(p, i) {
  return {
    id: p.id || `p${i}`,
    nombre: p.nombre || 'Proveedor',
    icono: (p.icono || 'pack').toLowerCase(),
    precio: numero(p.precio),
    antes: numero(p.precio_antes),
    etiqueta: p.etiqueta || '',
    descripcion: p.descripcion || '',
    incluye: String(p.incluye || '').split(/\s*[|\n]\s*/).filter(Boolean),
    imagen: p.imagen || '',
    payhip: clavePayhip(p.payhip),
    activo: esSi(p.activo),
  };
}

// =====================================================
//  2. Pintar el catálogo
// =====================================================
function mediaHTML(p, grande = false) {
  return `<div class="media ${grande ? 'media-grande' : ''}">
    <span class="media-icono">${icono(p.icono)}</span>
    ${p.imagen ? `<img src="${escapar(p.imagen)}" alt="${escapar(p.nombre)}" loading="lazy" onerror="this.remove()">` : ''}
    ${p.etiqueta ? `<span class="insignia">${escapar(p.etiqueta)}</span>` : ''}
  </div>`;
}

function precioHTML(p) {
  if (!p.precio) return '<span class="precio-pronto">Próximamente</span>';
  const descuento = p.antes && p.antes > p.precio ? Math.round((1 - p.precio / p.antes) * 100) : 0;
  return `${p.antes && p.antes > p.precio ? `<s>${euros(p.antes)}</s>` : ''}
    <strong>${euros(p.precio)}</strong>
    ${descuento ? `<span class="descuento">−${descuento}%</span>` : ''}`;
}

const sePuedeComprar = (p) => Boolean(p.precio && p.payhip);

function botonCompra(p, clase = '') {
  if (!sePuedeComprar(p)) {
    return `<span class="btn btn-borde btn-off ${clase}" aria-disabled="true">Próximamente</span>`;
  }
  return `<a href="https://payhip.com/b/${p.payhip}" class="payhip-buy-button btn btn-claro ${clase}"
    data-theme="none" data-product="${p.payhip}" target="_blank" rel="noopener">Comprar →</a>`;
}

function pintarCatalogo() {
  const lista = proveedores.filter((p) => p.activo);
  $('#contador').textContent = `${lista.length} ${lista.length === 1 ? 'proveedor' : 'proveedores'}`;
  if (!lista.length) {
    $('#estado').textContent = 'Muy pronto habrá proveedores disponibles. Escríbenos por WhatsApp.';
    return;
  }
  $('#estado').hidden = true;

  $('#rejilla').innerHTML = lista.map((p, i) => `
    <article class="tarjeta">
      <button class="tarjeta-abrir" data-i="${i}" aria-label="Ver ${escapar(p.nombre)}">${mediaHTML(p)}</button>
      <div class="tarjeta-info">
        <h3><button class="tarjeta-titulo" data-i="${i}">${escapar(p.nombre)}</button></h3>
        <p class="tarjeta-precio">${precioHTML(p)}</p>
      </div>
      <div class="tarjeta-acciones">
        <button class="btn btn-borde btn-ancho" data-i="${i}">Ver detalles</button>
        ${botonCompra(p, 'btn-ancho')}
      </div>
    </article>`).join('');

  $$('#rejilla [data-i]').forEach((b) => b.addEventListener('click', () => abrirFicha(lista[+b.dataset.i])));
  activarPayhip();
}

// =====================================================
//  3. Ficha de producto
// =====================================================
function abrirFicha(p) {
  $('#ficha-media').innerHTML = mediaHTML(p, true);
  $('#ficha-etiqueta').textContent = p.etiqueta || 'Proveedor';
  $('#ficha-titulo').textContent = p.nombre;
  $('#ficha-precio').innerHTML = precioHTML(p);
  $('#ficha-desc').textContent = p.descripcion;
  $('#ficha-incluye').innerHTML = p.incluye.length
    ? `<p class="etiqueta">¿Qué incluye?</p><ul>${p.incluye.map((x) => `<li>${escapar(x)}</li>`).join('')}</ul>`
    : '';
  $('#ficha-comprar').innerHTML = botonCompra(p, 'btn-ancho');
  if (!$('#ficha').open) $('#ficha').showModal();
  activarPayhip();
}

$$('dialog').forEach((d) => d.addEventListener('click', (e) => {
  if (e.target === d || e.target.closest('[data-cerrar]')) d.close();
}));

// =====================================================
//  4. Payhip: carga su script cuando ya hay botones
//     (sin él, el botón abre la página de pago de Payhip)
// =====================================================
let payhipCargado = false;
function activarPayhip() {
  if (!document.querySelector('.payhip-buy-button')) return;
  if (payhipCargado && window.Payhip && Payhip.Checkout && Payhip.Checkout.init) {
    try { Payhip.Checkout.init(); } catch { /* el enlace normal sigue funcionando */ }
    return;
  }
  if (payhipCargado) return;
  payhipCargado = true;
  const s = document.createElement('script');
  s.src = 'https://payhip.com/payhip.js';
  s.async = true;
  document.body.appendChild(s);
}

// =====================================================
//  5. Reseñas (solo las de la hoja con activo = SI)
// =====================================================
function pintarResenas(filas) {
  const lista = filas.filter((r) => esSi(r.activo) && r.texto);
  if (!lista.length) return;
  $('#resenas').hidden = false;
  $('#resenas-lista').innerHTML = lista.map((r) => {
    const n = Math.max(0, Math.min(5, parseInt(r.estrellas, 10) || 0));
    return `<figure class="resena">
      ${r.foto ? `<img src="${escapar(r.foto)}" alt="" loading="lazy" onerror="this.remove()">` : ''}
      ${n ? `<p class="estrellas" aria-label="${n} de 5 estrellas">${'★'.repeat(n)}<span>${'★'.repeat(5 - n)}</span></p>` : ''}
      <blockquote>${escapar(r.texto)}</blockquote>
      <figcaption>${escapar(r.nombre)}${r.fecha ? ` · ${escapar(r.fecha)}` : ''}</figcaption>
    </figure>`;
  }).join('');
}

// =====================================================
//  6. Arranque
// =====================================================
(async function iniciar() {
  $('#aviso').textContent = CONFIG.aviso;
  $$('[data-icono]').forEach((el) => { el.innerHTML = icono(el.dataset.icono); });
  $('#anio').textContent = new Date().getFullYear();
  $$('[data-wa]').forEach((a) => { a.href = enlaceWhatsApp(CONFIG.mensajeGeneral); });
  $$('[data-ig]').forEach((a) => { a.href = `https://instagram.com/${CONFIG.instagram}`; });
  $$('[data-ig-dm]').forEach((a) => { a.href = `https://ig.me/m/${CONFIG.instagram}`; });
  $$('[data-ig-usuario]').forEach((el) => { el.textContent = `@${CONFIG.instagram}`; });

  const [filasProv, filasRes] = await Promise.all([
    leerPestana('Proveedores', PROVEEDORES_RESPALDO),
    leerPestana('Reseñas', RESENAS_RESPALDO),
  ]);
  proveedores = filasProv.map(normalizar);
  pintarCatalogo();
  pintarResenas(filasRes);
})();
