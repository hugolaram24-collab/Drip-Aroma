// =====================================================
//  CONFIGURACIÓN — cambia solo esto
// =====================================================
const CONFIG = {
  // Número de WhatsApp con prefijo de país, sin "+" ni espacios (ej: 34612345678)
  telefono: '34623461011',
  // Usuario de Instagram sin la @ (ej: driparoma)
  instagram: 'jorge_reseller',
  // Mensaje que se envía al pulsar "Pedir" en un perfume
  mensajeProducto: (nombre, precio) =>
    `¡Hola Drip Aroma! 👋 Me interesa el perfume *${nombre}* (${precio}). ¿Está disponible?`,
  // Mensaje de los botones generales de WhatsApp
  mensajeGeneral: '¡Hola Drip Aroma! 👋 Me gustaría información sobre vuestros perfumes.',
};

// =====================================================
//  Enlaces de WhatsApp e Instagram
// =====================================================
const enlaceWhatsApp = (texto) =>
  `https://wa.me/${CONFIG.telefono}?text=${encodeURIComponent(texto)}`;

// Botones generales de WhatsApp
document.querySelectorAll('[data-wa]').forEach((a) => {
  a.href = enlaceWhatsApp(CONFIG.mensajeGeneral);
});

// Perfil de Instagram
document.querySelectorAll('[data-ig]').forEach((a) => {
  a.href = `https://instagram.com/${CONFIG.instagram}`;
});

// Mensaje directo de Instagram
document.querySelectorAll('[data-ig-dm]').forEach((a) => {
  a.href = `https://ig.me/m/${CONFIG.instagram}`;
});

// Muestra el @usuario donde haga falta
document.querySelectorAll('[data-ig-usuario]').forEach((el) => {
  el.textContent = `@${CONFIG.instagram}`;
});

// =====================================================
//  Catálogo: pinta los productos de productos.js
// =====================================================
const NOMBRES_CATEGORIA = {
  mujer: 'Mujer', hombre: 'Hombre', unisex: 'Unisex',
  estuche: 'Estuche', suelto: 'Suelto', pack: 'Pack',
};

const escapar = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));

const formatoPrecio = (p) => `${p} €`;

const iconoInstagram = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor"/></svg>';

function tarjeta(p) {
  const nombre = escapar(p.nombre);
  const precio = formatoPrecio(p.precio);
  const detalles = [p.ml, p.notas].filter(Boolean).map(escapar).join(' · ');
  const mensaje = enlaceWhatsApp(CONFIG.mensajeProducto(p.nombre, precio));

  return `
    <article class="producto" data-categoria="${escapar(p.categoria)}">
      <div class="foto-marco">
        <div class="foto">Foto</div>
        ${p.foto ? `<img src="${escapar(p.foto)}" alt="${nombre}" class="foto foto-real" loading="lazy" onerror="this.remove()">` : ''}
      </div>
      <div class="producto-info">
        <p class="categoria">${NOMBRES_CATEGORIA[p.categoria] ?? escapar(p.categoria)}</p>
        <h3>${nombre}</h3>
        ${detalles ? `<p class="detalles">${detalles}</p>` : ''}
      </div>
      <div class="producto-pie">
        <span class="precio">${precio}</span>
        <div class="acciones">
          <a href="https://ig.me/m/${CONFIG.instagram}" target="_blank" rel="noopener" class="icono-red" aria-label="Pedir ${nombre} por Instagram">${iconoInstagram}</a>
          <a href="${mensaje}" target="_blank" rel="noopener" class="pedir">Pedir por WhatsApp →</a>
        </div>
      </div>
    </article>`;
}

const contenedor = document.getElementById('productos');
const contador = document.getElementById('contador');
contenedor.innerHTML = PRODUCTOS.map(tarjeta).join('');

function actualizarContador(filtro) {
  const n = filtro === 'todos'
    ? PRODUCTOS.length
    : PRODUCTOS.filter((p) => p.categoria === filtro).length;
  contador.textContent = `${n} ${n === 1 ? 'artículo' : 'artículos'}`;
}
actualizarContador('todos');

// Oculta los filtros de categorías que no tengan productos
document.querySelectorAll('.filtro').forEach((b) => {
  const f = b.dataset.filtro;
  if (f !== 'todos' && !PRODUCTOS.some((p) => p.categoria === f)) b.hidden = true;
});

// =====================================================
//  Filtros
// =====================================================
const filtros = document.querySelectorAll('.filtro');
const productos = document.querySelectorAll('.producto');

filtros.forEach((boton) => {
  boton.addEventListener('click', () => {
    const filtro = boton.dataset.filtro;
    filtros.forEach((b) => b.classList.remove('activo'));
    boton.classList.add('activo');
    productos.forEach((producto) => {
      const visible = filtro === 'todos' || producto.dataset.categoria === filtro;
      producto.classList.toggle('oculto', !visible);
    });
    actualizarContador(filtro);
  });
});
