---
name: tucatalogo-bloques
description: Diseña páginas que se pueden construir de verdad en Tu Catálogo (tucatalogo.co) usando solo su editor de bloques. Úsala siempre que pidan diseñar, maquetar, proponer o rediseñar la página, catálogo, link-in-bio o tienda de un negocio "con Tu Catálogo / tucatalogo", o revisar si un diseño se puede montar ahí.
---

# Diseñar con los bloques de Tu Catálogo

Tu Catálogo no es un constructor libre de páginas web. Cada negocio arma su
página **apilando bloques predefinidos** en un editor y eligiendo, para cada
bloque, uno de sus estilos fijos. No hay CSS propio, ni HTML propio, ni
columnas libres, ni animaciones a la medida.

Tu trabajo: proponer el mejor diseño posible **dentro de esas reglas**. Un
diseño muy bonito que no se puede montar le sirve de poco al negocio.

## Antes de diseñar, lee

- `references/catalogo.md`: qué es cada bloque, con ejemplo, boceto y HTML
  mínimo; los 4 colores; las partes fijas de la página; y qué usar cuando
  piden algo que no existe.
- `references/banners.md`: los 12 estilos de banners, uno por uno. Léelo
  siempre que el diseño lleve banners.
- `references/ejemplo.md`: una propuesta completa terminada (mockup, receta
  y "No disponible hoy"). Es el modelo de lo que tienes que entregar.

## Reglas duras

1. **Solo los bloques del catálogo** de `references/catalogo.md`, con uno de
   los estilos listados ahí. No inventes bloques, estilos ni campos. Para
   banners, dibuja cada estilo como se describe en `references/banners.md`
   (tamaño, disposición y si lleva texto o no).
2. **Una sola columna**: los bloques van uno debajo del otro, en el orden
   que elija el negocio. El diseño se piensa primero para celular. Lo único
   que se ve en cuadrícula o en carrusel es lo que trae el propio estilo de
   un bloque (ej. Botones en *Grid*, Banners v9 Grid asimétrico).
3. **Partes fijas de la página** (no son bloques, no se reordenan):
   - Arriba: encabezado con logo, nombre del negocio, descripción corta e
     íconos de redes sociales.
   - Opcional: barra de búsqueda de productos (se prende o se apaga).
   - Opcional: botón flotante de WhatsApp para pedidos.
   - Abajo: pie de página de Tu Catálogo.
4. **Diseño global = 4 colores y la forma de la tarjeta de producto** (ver
   "Los colores" en `references/catalogo.md`). No hay tipografía global,
   imagen de fondo ni degradados; solo el bloque de texto deja elegir fuente
   (6 fuentes fijas, más la predeterminada).
5. **No existe hoy**: formularios (contacto, reservas, suscripción),
   pagos/checkout en línea, cuentas de cliente, menús de navegación
   propios, varias páginas, pestañas a la medida, contadores, mapas
   embebidos como bloque, video de fondo, efectos parallax o de scroll,
   precios por tabla comparativa, ni código embebido, ni **texto encima de
   las fotos de un banner** (salvo el título al lado de la foto en v2). Los
   pedidos se hacen por **WhatsApp** (carrito → mensaje de WhatsApp).
6. Imágenes: las sube el negocio (banners, botones, foto de testimonio,
   imagen del bloque de texto, fotos de producto). No se generan dentro de
   la plataforma.

Si te piden algo que no existe, **no lo dibujes como si existiera**: dilo en
una línea y propone el bloque más cercano (ver "Lo que la gente pide y con
qué se arma" en `references/catalogo.md`).

## Cómo entregar el diseño

Entrega siempre estas dos cosas:

1. **El mockup** (si estás en una herramienta visual): una columna de
   celular, con encabezado fijo arriba y luego los bloques en orden. Cada
   bloque debe verse como su estilo real, no como una sección inventada:
   parte de los bocetos y del HTML mínimo de las referencias, con la base
   de colores de `references/catalogo.md` y los colores del negocio.
2. **La receta para montarlo**, en tabla, para que el negocio (o el equipo)
   lo arme en el editor sin adivinar:

   | # | Bloque | Estilo | Contenido |
   |---|---|---|---|
   | 1 | Banners | v8 Carrusel con flechas | 3 imágenes de promo, cada una enlaza a … |
   | 2 | Bloque de texto | Título centrado | Título "…", fuente Playfair Display |
   | … | | | |

   Más la configuración global: modo de visualización, los 4 colores
   (hex), diseño de tarjeta de producto y si va barra de búsqueda.

3. Si dejaste algo fuera porque no existe, una sección corta
   **"No disponible hoy"** con lo que se pidió y qué bloque lo reemplazó.

