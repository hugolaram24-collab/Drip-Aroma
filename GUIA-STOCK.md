# Cómo gestionar el stock de Drip Aroma

La web lee los productos de una **hoja de Google Sheets**. Jorge la puede editar desde el móvil
(con la app de Google Sheets) y la web se actualiza sola, sin tocar código ni hacer `git push`.

Solo se muestran los productos con **stock = SI**. Si pones **NO**, desaparecen de la web
(y si alguien los tenía en la bolsa, se quitan solos).

---

## 1. Subir la hoja (lo haces una vez)

1. Entra en [drive.google.com](https://drive.google.com) con tu cuenta de Google.
2. Arrastra el archivo **Stock Drip Aroma.xlsx**.
3. Haz doble clic en él y, arriba, **Archivo › Guardar como Hojas de cálculo de Google**.
   (Se crea una copia en formato Google; esa es la buena. El .xlsx lo puedes borrar.)

## 2. Compartirla y conectarla (lo haces una vez)

1. En la hoja, botón **Compartir**:
   - Añade el Gmail de Jorge como **Editor**.
   - En "Acceso general" elige **Cualquier persona con el enlace · Lector** (la web necesita poder leerla).
2. Copia la dirección de la hoja del navegador (`https://docs.google.com/spreadsheets/d/…/edit`)
   y pégala en `config.js`:
   ```js
   hojaStock: 'https://docs.google.com/spreadsheets/d/XXXXXXXX/edit',
   ```
3. `git add .` → `git commit -m "Conectar hoja de stock"` → `git push`

## 3. Columnas de la hoja

| Columna    | Qué poner | Ejemplo |
|------------|-----------|---------|
| numero     | Número dentro de su categoría | `7` → se ve como **Nº 07** |
| nombre     | Nombre propio (puede ir vacío) | `Noche Dorada` |
| categoria  | `mujer`, `hombre`, `unisex`, `estuche`, `suelto` o `pack` | `mujer` |
| precio     | Solo el número | `25` |
| ml         | Formato (opcional) | `100 ml` |
| notas      | Notas olfativas (opcional) | `Vainilla · Ámbar · Pachulí` |
| foto       | Ruta de la foto en `img/` **o** un enlace a una imagen | `img/mujer-07.jpg` |
| stock      | `SI` o `NO` | `SI` |

La columna *stock* ya tiene un desplegable SI / NO (verde / rojo) y *categoria* otro con las categorías,
así que desde el móvil es un toque. En la pestaña **Instrucciones** hay un resumen de cuántos hay disponibles.

## 4. Cosas a saber

- Los cambios se ven al recargar la web (como mucho 1-2 minutos).
- Para **añadir** un producto: nueva fila. Para **quitarlo del todo**: borra la fila. Para **ocultarlo un tiempo**: stock = NO.
- Una categoría sin productos con stock desaparece sola de las pestañas.
- Si la hoja no carga (sin conexión, enlace mal puesto…), la web usa `productos.js` como copia de respaldo.
- Las fotos que estén en `img/` sí necesitan `git push` para subirse. Si prefieres no tocar git para las fotos,
  puedes poner en la columna *foto* un enlace directo a una imagen.
