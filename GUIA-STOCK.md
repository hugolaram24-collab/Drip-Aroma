# Cómo gestionar el stock de Drip Aroma

La web lee los productos de una **hoja de Google Sheets**. Jorge la puede editar desde el móvil
(con la app de Google Sheets) y la web se actualiza sola, sin tocar código ni hacer `git push`.

Solo se muestran los productos con **stock = SI**. Si pones **NO**, desaparecen de la web
(y si alguien los tenía en la bolsa, se quitan solos).

---

## 1. Crear la hoja (lo haces una vez)

1. Entra en [sheets.google.com](https://sheets.google.com) con la cuenta de Google que vaya a usar Jorge.
2. **Archivo › Importar › Subir** y elige `catalogo-plantilla.csv` (está en esta carpeta).
   En "Ubicación de importación" elige **Reemplazar hoja de cálculo**.
3. Ponle de nombre algo como *Stock Drip Aroma*.
4. Comparte la hoja con Jorge (botón **Compartir**) con permiso de **Editor**.

## 2. Publicarla para la web (lo haces una vez)

1. **Archivo › Compartir › Publicar en la web**.
2. En el primer desplegable elige la hoja (normalmente *Hoja 1*), y en el segundo **Valores separados por comas (.csv)**.
3. Pulsa **Publicar** y copia el enlace (termina en `output=csv`).
4. Pégalo en `config.js`:
   ```js
   hojaStock: 'https://docs.google.com/spreadsheets/d/e/XXXXXXXX/pub?output=csv',
   ```
5. `git add .` → `git commit -m "Conectar hoja de stock"` → `git push`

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

**Truco para Jorge:** en la columna *stock*, selecciónala → **Insertar › Desplegable** con las opciones SI / NO.
Así cambiarlo desde el móvil es un toque.

## 4. Cosas a saber

- Google tarda **unos 5 minutos** en actualizar la versión publicada después de un cambio.
- Para **añadir** un producto: nueva fila. Para **quitarlo del todo**: borra la fila. Para **ocultarlo un tiempo**: stock = NO.
- Una categoría sin productos con stock desaparece sola de las pestañas.
- Si la hoja no carga (sin conexión, enlace mal puesto…), la web usa `productos.js` como copia de respaldo.
- Las fotos que estén en `img/` sí necesitan `git push` para subirse. Si prefieres no tocar git para las fotos,
  puedes poner en la columna *foto* un enlace directo a una imagen.
