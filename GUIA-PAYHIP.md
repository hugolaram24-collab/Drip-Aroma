# Drip Aroma — cómo poner los productos a la venta

La web lee los productos y las reseñas de la hoja de Google **Stock Drip Aroma**
(pestañas **Proveedores** y **Reseñas**). Los pagos y el envío del correo los hace **Payhip**.

Un producto solo se puede comprar cuando tiene **precio** y **payhip** rellenos.
Mientras falte alguno, en la web sale "Próximamente".

---

## 1. Crear la cuenta de Payhip (Jorge, una vez)

1. Entra en [payhip.com](https://payhip.com) y crea la cuenta (plan **Free Forever**).
2. En **Settings › Payment Gateways** conecta **Stripe** y/o **PayPal** (ahí llega el dinero).
3. En **Settings › Store** pon el nombre *Drip Aroma* y el logo.

## 2. Crear cada producto en Payhip

1. **Products › Add New › Digital Product**.
2. Nombre (el mismo que en la hoja), precio y una descripción corta.
3. En el archivo, sube un **PDF** con lo que recibe el cliente (contacto del proveedor, cómo hacer el pedido…).
   Payhip se lo manda por correo justo después de pagar.
4. Guarda. El enlace del producto será algo como `https://payhip.com/b/AbC1`.

## 3. Conectarlo con la web

En la pestaña **Proveedores** de la hoja, en la fila del producto:

| Columna      | Qué poner |
|--------------|-----------|
| precio       | El precio, igual que en Payhip (ej: `14,95`) |
| precio_antes | Opcional: precio tachado. **Solo si de verdad lo vendías a ese precio antes** |
| etiqueta     | Opcional: texto de la esquina (ej: `Más completo`) |
| descripcion  | Texto de la ficha |
| incluye      | Lista de lo que incluye, separada por `|` (ej: `Contacto directo | Guía de primer pedido`) |
| icono        | Dibujo de la tarjeta si no hay imagen: pack, perfume, accesorios, relojes, tecnologia, ropa, nfc, zapatillas |
| imagen       | Opcional: enlace a una imagen (sustituye al icono) |
| payhip       | El enlace del producto de Payhip (o solo el código, ej: `AbC1`) |
| activo       | `SI` = se ve en la web · `NO` = oculto |

Los cambios se ven al recargar la web. No hace falta tocar código ni hacer `git push`.

## 4. Reseñas

En la pestaña **Reseñas**: nombre, texto, estrellas (1-5), fecha, foto (opcional, enlace) y activo.
Solo salen las que tienen **activo = SI**. Si no hay ninguna, la sección no aparece.

**Pon solo reseñas reales.** Inventar reseñas, valoraciones o "precios antes" está prohibido
por la normativa de consumo de la UE y puede acarrear multas.

## 5. Antes de vender

- Rellena las páginas de **Aviso legal**, **Privacidad** y **Condiciones de venta** (los enlaces del pie).
  En productos digitales, las condiciones deben explicar que al recibir el contenido se pierde
  el derecho de desistimiento, y el cliente tiene que aceptarlo al comprar (Payhip tiene opción para ello).
- Haz una **compra de prueba** con un producto barato para ver que llega el correo.
- Los ingresos hay que declararlos: consúltalo con un gestor.
