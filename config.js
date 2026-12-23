// =====================================================
//  CONFIGURACIÓN DE DRIP AROMA — cambia solo esto
// =====================================================
const CONFIG = {
  // Número de WhatsApp con prefijo de país, sin "+" ni espacios
  telefono: '34623461011',

  // Usuario de Instagram sin la @
  instagram: 'jorge_reseller',

  // Hoja de Google Sheets con los productos (pestaña "Proveedores")
  // y las reseñas (pestaña "Reseñas"). Tiene que estar compartida como
  // "Cualquier persona con el enlace · Lector".
  hoja: 'https://docs.google.com/spreadsheets/d/156Yki0Zyj9P0scASwGF1B5J20FY_48Vcc3-asG0FZTU/edit',

  // Textos de la barra superior
  aviso: 'Perfumes por WhatsApp · Proveedores con descarga inmediata',
  avisoPerfumes: 'Pedidos por WhatsApp e Instagram · Envío aparte',

  // Mensaje de WhatsApp con el pedido de la bolsa de perfumes
  mensajePedido: (lineas, total) =>
    `¡Hola Drip Aroma! 👋 Quiero hacer este pedido:\n\n${lineas}\n\n*Total: ${total}* (+ envío)\n\n¿Está todo disponible?`,

  // Mensaje de los botones de WhatsApp
  mensajeGeneral: '¡Hola Drip Aroma! 👋 Tengo una duda.',
};

// Categorías de perfumes (pestaña "Stock" de la hoja). El orden es el de las pestañas.
const CATEGORIAS = {
  mujer:   { nombre: 'Mujer',    titulo: 'Colección Mujer' },
  hombre:  { nombre: 'Hombre',   titulo: 'Colección Hombre' },
  unisex:  { nombre: 'Unisex',   titulo: 'Colección Unisex' },
  estuche: { nombre: 'Estuches', titulo: 'Estuches de regalo' },
  suelto:  { nombre: 'Sueltos',  titulo: 'Sueltos' },
  pack:    { nombre: 'Packs',    titulo: 'Packs' },
};
