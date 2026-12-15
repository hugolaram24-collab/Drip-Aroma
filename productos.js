// =====================================================
//  CATÁLOGO DE DRIP AROMA
//  Cada línea es un producto. Rellena:
//   - nombre: nombre del producto
//   - precio: número, sin el símbolo € (ej: 25)
//   - ml:     ej: '100 ml' (o déjalo '' si no lo quieres mostrar)
//   - notas:  ej: 'Vainilla · Ámbar · Pachulí' (o '')
//   - foto:   ruta de la imagen dentro de la carpeta img/
//             Si la foto no existe, sale un hueco gris automáticamente.
//   - categoria: 'mujer' | 'hombre' | 'unisex' | 'estuche' | 'suelto' | 'pack'
//
//  Para añadir un producto, copia una línea y pégala debajo.
//  Para quitarlo, borra la línea.
// =====================================================
const PRODUCTOS = [
  // ----- MUJER · 25 € -----
  { categoria: 'mujer', nombre: 'La Vie Est Belle', precio: 25, ml: '', notas: '', foto: 'img/mujer-01.jpg' },
  { categoria: 'mujer', nombre: 'Mon Paris', precio: 25, ml: '', notas: '', foto: 'img/mujer-02.jpg' },
  { categoria: 'mujer', nombre: 'Tonka Sarrapia', precio: 25, ml: '', notas: '', foto: 'img/mujer-03.jpg' },
  { categoria: 'mujer', nombre: 'Good Girl dorado', precio: 25, ml: '', notas: '', foto: 'img/mujer-04.jpg' },
  { categoria: 'mujer', nombre: 'Poison Girl', precio: 25, ml: '', notas: '', foto: 'img/mujer-05.jpg' },
  { categoria: 'mujer', nombre: 'Miss Dior', precio: 25, ml: '', notas: '', foto: 'img/mujer-06.jpg' },
  { categoria: 'mujer', nombre: 'Divine', precio: 25, ml: '', notas: '', foto: 'img/mujer-07.jpg' },
  { categoria: 'mujer', nombre: 'J Adore', precio: 25, ml: '', notas: '', foto: 'img/mujer-08.jpg' },
  { categoria: 'mujer', nombre: 'Burberry Her ', precio: 25, ml: '', notas: '', foto: 'img/mujer-09.jpg' },
  { categoria: 'mujer', nombre: 'Valentino rojo', precio: 25, ml: '', notas: '', foto: 'img/mujer-10.jpg' },
  { categoria: 'mujer', nombre: 'Bright Crystal', precio: 25, ml: '', notas: '', foto: 'img/mujer-11.jpg' },
  { categoria: 'mujer', nombre: 'Million Gold femenino', precio: 25, ml: '', notas: '', foto: 'img/mujer-12.jpg' },
  { categoria: 'mujer', nombre: 'Alien', precio: 25, ml: '', notas: '', foto: 'img/mujer-13.jpg' },
  { categoria: 'mujer', nombre: 'Fame', precio: 25, ml: '', notas: '', foto: 'img/mujer-14.jpg' },
  { categoria: 'mujer', nombre: 'Black Opium', precio: 25, ml: '', notas: '', foto: 'img/mujer-15.jpg' },
  { categoria: 'mujer', nombre: 'Luna', precio: 25, ml: '', notas: '', foto: 'img/mujer-16.jpg' },
  { categoria: 'mujer', nombre: 'Coco', precio: 25, ml: '', notas: '', foto: 'img/mujer-17.jpg' },
  { categoria: 'mujer', nombre: 'Born in Roma Coral Fantasy', precio: 25, ml: '', notas: '', foto: 'img/mujer-18.jpg' },
  { categoria: 'mujer', nombre: 'Good Girl Negro', precio: 25, ml: '', notas: '', foto: 'img/mujer-19.jpg' },
  { categoria: 'mujer', nombre: 'The One Femenino', precio: 25, ml: '', notas: '', foto: 'img/mujer-20.jpg' },
  { categoria: 'mujer', nombre: 'Libre', precio: 25, ml: '', notas: '', foto: 'img/mujer-21.jpg' },
  { categoria: 'mujer', nombre: 'Coco Mademmoiselle', precio: 25, ml: '', notas: '', foto: 'img/mujer-22.jpg' },
  { categoria: 'mujer', nombre: 'Euphoria', precio: 25, ml: '', notas: '', foto: 'img/mujer-23.jpg' },
  { categoria: 'mujer', nombre: 'La Bomba', precio: 25, ml: '', notas: '', foto: 'img/mujer-24.jpg' },
  { categoria: 'mujer', nombre: 'Very Good Girl', precio: 25, ml: '', notas: '', foto: 'img/mujer-25.jpg' },
  { categoria: 'mujer', nombre: '', precio: 25, ml: '', notas: '', foto: 'img/mujer-26.jpg' },
  { categoria: 'mujer', nombre: '', precio: 25, ml: '', notas: '', foto: 'img/mujer-27.jpg' },
  { categoria: 'mujer', nombre: '', precio: 25, ml: '', notas: '', foto: 'img/mujer-28.jpg' },
  { categoria: 'mujer', nombre: '', precio: 25, ml: '', notas: '', foto: 'img/mujer-29.jpg' },
  { categoria: 'mujer', nombre: '', precio: 25, ml: '', notas: '', foto: 'img/mujer-30.jpg' },
  { categoria: 'mujer', nombre: '', precio: 25, ml: '', notas: '', foto: 'img/mujer-31.jpg' },
  { categoria: 'mujer', nombre: 'Perfume 32', precio: 25, ml: '', notas: '', foto: 'img/mujer-32.jpg' },
  { categoria: 'mujer', nombre: 'Perfume 33', precio: 25, ml: '', notas: '', foto: 'img/mujer-33.jpg' },
  { categoria: 'mujer', nombre: 'Perfume 34', precio: 25, ml: '', notas: '', foto: 'img/mujer-34.jpg' },

  // ----- HOMBRE · 25 € -----
  { categoria: 'hombre', nombre: 'Perfume 01', precio: 25, ml: '', notas: '', foto: 'img/hombre-01.jpg' },
  { categoria: 'hombre', nombre: 'Perfume 02', precio: 25, ml: '', notas: '', foto: 'img/hombre-02.jpg' },
  { categoria: 'hombre', nombre: 'Perfume 03', precio: 25, ml: '', notas: '', foto: 'img/hombre-03.jpg' },
  { categoria: 'hombre', nombre: 'Perfume 04', precio: 25, ml: '', notas: '', foto: 'img/hombre-04.jpg' },
  { categoria: 'hombre', nombre: 'Perfume 05', precio: 25, ml: '', notas: '', foto: 'img/hombre-05.jpg' },
  { categoria: 'hombre', nombre: 'Perfume 06', precio: 25, ml: '', notas: '', foto: 'img/hombre-06.jpg' },
  { categoria: 'hombre', nombre: 'Perfume 07', precio: 25, ml: '', notas: '', foto: 'img/hombre-07.jpg' },
  { categoria: 'hombre', nombre: 'Perfume 08', precio: 25, ml: '', notas: '', foto: 'img/hombre-08.jpg' },
  { categoria: 'hombre', nombre: 'Perfume 09', precio: 25, ml: '', notas: '', foto: 'img/hombre-09.jpg' },
  { categoria: 'hombre', nombre: 'Perfume 10', precio: 25, ml: '', notas: '', foto: 'img/hombre-10.jpg' },
  { categoria: 'hombre', nombre: 'Perfume 11', precio: 25, ml: '', notas: '', foto: 'img/hombre-11.jpg' },
  { categoria: 'hombre', nombre: 'Perfume 12', precio: 25, ml: '', notas: '', foto: 'img/hombre-12.jpg' },
  { categoria: 'hombre', nombre: 'Perfume 13', precio: 25, ml: '', notas: '', foto: 'img/hombre-13.jpg' },
  { categoria: 'hombre', nombre: 'Perfume 14', precio: 25, ml: '', notas: '', foto: 'img/hombre-14.jpg' },
  { categoria: 'hombre', nombre: 'Perfume 15', precio: 25, ml: '', notas: '', foto: 'img/hombre-15.jpg' },
  { categoria: 'hombre', nombre: 'Perfume 16', precio: 25, ml: '', notas: '', foto: 'img/hombre-16.jpg' },
  { categoria: 'hombre', nombre: 'Perfume 17', precio: 25, ml: '', notas: '', foto: 'img/hombre-17.jpg' },
  { categoria: 'hombre', nombre: 'Perfume 18', precio: 25, ml: '', notas: '', foto: 'img/hombre-18.jpg' },
  { categoria: 'hombre', nombre: 'Perfume 19', precio: 25, ml: '', notas: '', foto: 'img/hombre-19.jpg' },
  { categoria: 'hombre', nombre: 'Perfume 20', precio: 25, ml: '', notas: '', foto: 'img/hombre-20.jpg' },
  { categoria: 'hombre', nombre: 'Perfume 21', precio: 25, ml: '', notas: '', foto: 'img/hombre-21.jpg' },
  { categoria: 'hombre', nombre: 'Perfume 22', precio: 25, ml: '', notas: '', foto: 'img/hombre-22.jpg' },

  // ----- ESTUCHE · 35 € -----
  { categoria: 'estuche', nombre: 'Estuche 01', precio: 35, ml: '', notas: '', foto: 'img/estuche-01.jpg' },
  { categoria: 'estuche', nombre: 'Estuche 02', precio: 35, ml: '', notas: '', foto: 'img/estuche-02.jpg' },
  { categoria: 'estuche', nombre: 'Estuche 03', precio: 35, ml: '', notas: '', foto: 'img/estuche-03.jpg' },
  { categoria: 'estuche', nombre: 'Estuche 04', precio: 35, ml: '', notas: '', foto: 'img/estuche-04.jpg' },
  { categoria: 'estuche', nombre: 'Estuche 05', precio: 35, ml: '', notas: '', foto: 'img/estuche-05.jpg' },
  { categoria: 'estuche', nombre: 'Estuche 06', precio: 35, ml: '', notas: '', foto: 'img/estuche-06.jpg' },
  { categoria: 'estuche', nombre: 'Estuche 07', precio: 35, ml: '', notas: '', foto: 'img/estuche-07.jpg' },
  { categoria: 'estuche', nombre: 'Estuche 08', precio: 35, ml: '', notas: '', foto: 'img/estuche-08.jpg' },
  { categoria: 'estuche', nombre: 'Estuche 09', precio: 35, ml: '', notas: '', foto: 'img/estuche-09.jpg' },

  // ----- ESTUCHE · 22 € -----
  { categoria: 'estuche', nombre: 'Estuche 10', precio: 22, ml: '', notas: '', foto: 'img/estuche-10.jpg' },

  // ----- SUELTO · 10 € -----
  { categoria: 'suelto', nombre: 'Suelto 01', precio: 10, ml: '', notas: '', foto: 'img/suelto-01.jpg' },
  { categoria: 'suelto', nombre: 'Suelto 02', precio: 10, ml: '', notas: '', foto: 'img/suelto-02.jpg' },
  { categoria: 'suelto', nombre: 'Suelto 03', precio: 10, ml: '', notas: '', foto: 'img/suelto-03.jpg' },
  { categoria: 'suelto', nombre: 'Suelto 04', precio: 10, ml: '', notas: '', foto: 'img/suelto-04.jpg' },
  { categoria: 'suelto', nombre: 'Suelto 05', precio: 10, ml: '', notas: '', foto: 'img/suelto-05.jpg' },
  { categoria: 'suelto', nombre: 'Suelto 06', precio: 10, ml: '', notas: '', foto: 'img/suelto-06.jpg' },
  { categoria: 'suelto', nombre: 'Suelto 07', precio: 10, ml: '', notas: '', foto: 'img/suelto-07.jpg' },
  { categoria: 'suelto', nombre: 'Suelto 08', precio: 10, ml: '', notas: '', foto: 'img/suelto-08.jpg' },
  { categoria: 'suelto', nombre: 'Suelto 09', precio: 10, ml: '', notas: '', foto: 'img/suelto-09.jpg' },
  { categoria: 'suelto', nombre: 'Suelto 10', precio: 10, ml: '', notas: '', foto: 'img/suelto-10.jpg' },
  { categoria: 'suelto', nombre: 'Suelto 11', precio: 10, ml: '', notas: '', foto: 'img/suelto-11.jpg' },
  { categoria: 'suelto', nombre: 'Suelto 12', precio: 10, ml: '', notas: '', foto: 'img/suelto-12.jpg' },
  { categoria: 'suelto', nombre: 'Suelto 13', precio: 10, ml: '', notas: '', foto: 'img/suelto-13.jpg' },
  { categoria: 'suelto', nombre: 'Suelto 14', precio: 10, ml: '', notas: '', foto: 'img/suelto-14.jpg' },

  // ----- PACK · 15 € -----
  { categoria: 'pack', nombre: 'Pack 01', precio: 15, ml: '', notas: '', foto: 'img/pack-01.jpg' },
  { categoria: 'pack', nombre: 'Pack 02', precio: 15, ml: '', notas: '', foto: 'img/pack-02.jpg' },
  { categoria: 'pack', nombre: 'Pack 03', precio: 15, ml: '', notas: '', foto: 'img/pack-03.jpg' },
];
