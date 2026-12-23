// =====================================================
//  CATÁLOGO DE DRIP AROMA (copia de respaldo)
//
//  Si en config.js has puesto el enlace de Google Sheets,
//  la web coge los productos de la hoja y este archivo
//  solo se usa si la hoja no carga.
//
//  Campos:
//   - numero:    número del perfume dentro de su categoría (Nº 01, Nº 02…)
//   - nombre:    nombre propio (si lo dejas '' solo se ve el número)
//   - categoria: 'mujer' | 'hombre' | 'unisex' | 'estuche' | 'suelto' | 'pack'
//   - precio:    número, sin € (ej: 25)
//   - ml:        ej: '100 ml'  (o '')
//   - notas:     ej: 'Vainilla · Ámbar · Pachulí'  (o '')
//   - foto:      ruta dentro de img/ (si no existe, sale un hueco)
//   - stock:     true = se muestra · false = no aparece en la web
// =====================================================
const PRODUCTOS = [
  // ----- MUJER -----
  { numero: 1, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-01.jpg', stock: true },
  { numero: 2, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-02.jpg', stock: true },
  { numero: 3, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-03.jpg', stock: true },
  { numero: 4, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-04.jpg', stock: true },
  { numero: 5, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-05.jpg', stock: true },
  { numero: 6, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-06.jpg', stock: true },
  { numero: 7, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-07.jpg', stock: true },
  { numero: 8, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-08.jpg', stock: true },
  { numero: 9, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-09.jpg', stock: true },
  { numero: 10, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-10.jpg', stock: true },
  { numero: 11, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-11.jpg', stock: true },
  { numero: 12, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-12.jpg', stock: true },
  { numero: 13, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-13.jpg', stock: true },
  { numero: 14, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-14.jpg', stock: true },
  { numero: 15, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-15.jpg', stock: true },
  { numero: 16, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-16.jpg', stock: true },
  { numero: 17, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-17.jpg', stock: true },
  { numero: 18, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-18.jpg', stock: true },
  { numero: 19, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-19.jpg', stock: true },
  { numero: 20, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-20.jpg', stock: true },
  { numero: 21, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-21.jpg', stock: true },
  { numero: 22, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-22.jpg', stock: true },
  { numero: 23, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-23.jpg', stock: true },
  { numero: 24, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-24.jpg', stock: true },
  { numero: 25, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-25.jpg', stock: true },
  { numero: 26, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-26.jpg', stock: true },
  { numero: 27, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-27.jpg', stock: true },
  { numero: 28, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-28.jpg', stock: true },
  { numero: 29, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-29.jpg', stock: true },
  { numero: 30, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-30.jpg', stock: true },
  { numero: 31, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-31.jpg', stock: true },
  { numero: 32, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-32.jpg', stock: true },
  { numero: 33, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-33.jpg', stock: true },
  { numero: 34, nombre: '', categoria: 'mujer', precio: 25, ml: '', notas: '', foto: 'img/mujer-34.jpg', stock: true },

  // ----- HOMBRE -----
  { numero: 1, nombre: '', categoria: 'hombre', precio: 25, ml: '', notas: '', foto: 'img/hombre-01.jpg', stock: true },
  { numero: 2, nombre: '', categoria: 'hombre', precio: 25, ml: '', notas: '', foto: 'img/hombre-02.jpg', stock: true },
  { numero: 3, nombre: '', categoria: 'hombre', precio: 25, ml: '', notas: '', foto: 'img/hombre-03.jpg', stock: true },
  { numero: 4, nombre: '', categoria: 'hombre', precio: 25, ml: '', notas: '', foto: 'img/hombre-04.jpg', stock: true },
  { numero: 5, nombre: '', categoria: 'hombre', precio: 25, ml: '', notas: '', foto: 'img/hombre-05.jpg', stock: true },
  { numero: 6, nombre: '', categoria: 'hombre', precio: 25, ml: '', notas: '', foto: 'img/hombre-06.jpg', stock: true },
  { numero: 7, nombre: '', categoria: 'hombre', precio: 25, ml: '', notas: '', foto: 'img/hombre-07.jpg', stock: true },
  { numero: 8, nombre: '', categoria: 'hombre', precio: 25, ml: '', notas: '', foto: 'img/hombre-08.jpg', stock: true },
  { numero: 9, nombre: '', categoria: 'hombre', precio: 25, ml: '', notas: '', foto: 'img/hombre-09.jpg', stock: true },
  { numero: 10, nombre: '', categoria: 'hombre', precio: 25, ml: '', notas: '', foto: 'img/hombre-10.jpg', stock: true },
  { numero: 11, nombre: '', categoria: 'hombre', precio: 25, ml: '', notas: '', foto: 'img/hombre-11.jpg', stock: true },
  { numero: 12, nombre: '', categoria: 'hombre', precio: 25, ml: '', notas: '', foto: 'img/hombre-12.jpg', stock: true },
  { numero: 13, nombre: '', categoria: 'hombre', precio: 25, ml: '', notas: '', foto: 'img/hombre-13.jpg', stock: true },
  { numero: 14, nombre: '', categoria: 'hombre', precio: 25, ml: '', notas: '', foto: 'img/hombre-14.jpg', stock: true },
  { numero: 15, nombre: '', categoria: 'hombre', precio: 25, ml: '', notas: '', foto: 'img/hombre-15.jpg', stock: true },
  { numero: 16, nombre: '', categoria: 'hombre', precio: 25, ml: '', notas: '', foto: 'img/hombre-16.jpg', stock: true },
  { numero: 17, nombre: '', categoria: 'hombre', precio: 25, ml: '', notas: '', foto: 'img/hombre-17.jpg', stock: true },
  { numero: 18, nombre: '', categoria: 'hombre', precio: 25, ml: '', notas: '', foto: 'img/hombre-18.jpg', stock: true },
  { numero: 19, nombre: '', categoria: 'hombre', precio: 25, ml: '', notas: '', foto: 'img/hombre-19.jpg', stock: true },
  { numero: 20, nombre: '', categoria: 'hombre', precio: 25, ml: '', notas: '', foto: 'img/hombre-20.jpg', stock: true },
  { numero: 21, nombre: '', categoria: 'hombre', precio: 25, ml: '', notas: '', foto: 'img/hombre-21.jpg', stock: true },
  { numero: 22, nombre: '', categoria: 'hombre', precio: 25, ml: '', notas: '', foto: 'img/hombre-22.jpg', stock: true },

  // ----- ESTUCHES -----
  { numero: 1, nombre: '', categoria: 'estuche', precio: 35, ml: '', notas: '', foto: 'img/estuche-01.jpg', stock: true },
  { numero: 2, nombre: '', categoria: 'estuche', precio: 35, ml: '', notas: '', foto: 'img/estuche-02.jpg', stock: true },
  { numero: 3, nombre: '', categoria: 'estuche', precio: 35, ml: '', notas: '', foto: 'img/estuche-03.jpg', stock: true },
  { numero: 4, nombre: '', categoria: 'estuche', precio: 35, ml: '', notas: '', foto: 'img/estuche-04.jpg', stock: true },
  { numero: 5, nombre: '', categoria: 'estuche', precio: 35, ml: '', notas: '', foto: 'img/estuche-05.jpg', stock: true },
  { numero: 6, nombre: '', categoria: 'estuche', precio: 35, ml: '', notas: '', foto: 'img/estuche-06.jpg', stock: true },
  { numero: 7, nombre: '', categoria: 'estuche', precio: 35, ml: '', notas: '', foto: 'img/estuche-07.jpg', stock: true },
  { numero: 8, nombre: '', categoria: 'estuche', precio: 35, ml: '', notas: '', foto: 'img/estuche-08.jpg', stock: true },
  { numero: 9, nombre: '', categoria: 'estuche', precio: 35, ml: '', notas: '', foto: 'img/estuche-09.jpg', stock: true },
  { numero: 10, nombre: '', categoria: 'estuche', precio: 22, ml: '', notas: '', foto: 'img/estuche-10.jpg', stock: true },
  { numero: 11, nombre: '', categoria: 'estuche', precio: 22, ml: '', notas: '', foto: 'img/estuche-11.jpg', stock: true },

  // ----- SUELTOS -----
  { numero: 1, nombre: '', categoria: 'suelto', precio: 10, ml: '', notas: '', foto: 'img/suelto-01.jpg', stock: true },
  { numero: 2, nombre: '', categoria: 'suelto', precio: 10, ml: '', notas: '', foto: 'img/suelto-02.jpg', stock: true },
  { numero: 3, nombre: '', categoria: 'suelto', precio: 10, ml: '', notas: '', foto: 'img/suelto-03.jpg', stock: true },
  { numero: 4, nombre: '', categoria: 'suelto', precio: 10, ml: '', notas: '', foto: 'img/suelto-04.jpg', stock: true },
  { numero: 5, nombre: '', categoria: 'suelto', precio: 10, ml: '', notas: '', foto: 'img/suelto-05.jpg', stock: true },
  { numero: 6, nombre: '', categoria: 'suelto', precio: 10, ml: '', notas: '', foto: 'img/suelto-06.jpg', stock: true },
  { numero: 7, nombre: '', categoria: 'suelto', precio: 10, ml: '', notas: '', foto: 'img/suelto-07.jpg', stock: true },
  { numero: 8, nombre: '', categoria: 'suelto', precio: 10, ml: '', notas: '', foto: 'img/suelto-08.jpg', stock: true },
  { numero: 9, nombre: '', categoria: 'suelto', precio: 10, ml: '', notas: '', foto: 'img/suelto-09.jpg', stock: true },
  { numero: 10, nombre: '', categoria: 'suelto', precio: 10, ml: '', notas: '', foto: 'img/suelto-10.jpg', stock: true },
  { numero: 11, nombre: '', categoria: 'suelto', precio: 10, ml: '', notas: '', foto: 'img/suelto-11.jpg', stock: true },
  { numero: 12, nombre: '', categoria: 'suelto', precio: 10, ml: '', notas: '', foto: 'img/suelto-12.jpg', stock: true },
  { numero: 13, nombre: '', categoria: 'suelto', precio: 10, ml: '', notas: '', foto: 'img/suelto-13.jpg', stock: true },
  { numero: 14, nombre: '', categoria: 'suelto', precio: 10, ml: '', notas: '', foto: 'img/suelto-14.jpg', stock: true },

  // ----- PACKS -----
  { numero: 1, nombre: '', categoria: 'pack', precio: 20, ml: '', notas: '', foto: 'img/pack-01.jpg', stock: true },
  { numero: 2, nombre: '', categoria: 'pack', precio: 15, ml: '', notas: '', foto: 'img/pack-02.jpg', stock: true },
  { numero: 3, nombre: '', categoria: 'pack', precio: 15, ml: '', notas: '', foto: 'img/pack-03.jpg', stock: true },
  { numero: 4, nombre: '', categoria: 'pack', precio: 15, ml: '', notas: '', foto: 'img/pack-04.jpg', stock: true },
];
