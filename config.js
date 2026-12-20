// =====================================================
//  CONFIGURACIÓN DE DRIP AROMA — cambia solo esto
// =====================================================
const CONFIG = {
  // Número de WhatsApp con prefijo de país, sin "+" ni espacios
  telefono: '34623461011',

  // Usuario de Instagram sin la @
  instagram: 'jorge_reseller',

  // Enlace CSV de la hoja de Google Sheets con el stock.
  // Déjalo en '' para usar productos.js.
  // Cómo conseguirlo: mira GUIA-STOCK.md
  hojaStock: 'https://docs.google.com/spreadsheets/d/156Yki0Zyj9P0scASwGF1B5J20FY_48Vcc3-asG0FZTU/edit',

  // Texto de la barra superior
  aviso: 'Pedidos por WhatsApp e Instagram · Envío aparte',

  // Mensaje de WhatsApp con el pedido de la bolsa
  mensajePedido: (lineas, total) =>
    `¡Hola Drip Aroma! 👋 Quiero hacer este pedido:\n\n${lineas}\n\n*Total: ${total}* (+ envío)\n\n¿Está todo disponible?`,

  // Mensaje de los botones generales de WhatsApp
  mensajeGeneral: '¡Hola Drip Aroma! 👋 Me gustaría información sobre vuestros perfumes.',
};

// Nombre que se muestra para cada categoría (orden = orden de las pestañas)
const CATEGORIAS = {
  mujer:   { nombre: 'Mujer',    titulo: 'Colección Mujer' },
  hombre:  { nombre: 'Hombre',   titulo: 'Colección Hombre' },
  unisex:  { nombre: 'Unisex',   titulo: 'Colección Unisex' },
  estuche: { nombre: 'Estuches', titulo: 'Estuches de regalo' },
  suelto:  { nombre: 'Sueltos',  titulo: 'Sueltos' },
  pack:    { nombre: 'Packs',    titulo: 'Packs' },
};
