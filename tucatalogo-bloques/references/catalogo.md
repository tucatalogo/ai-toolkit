# Los bloques de Tu Catálogo

Una página de Tu Catálogo se ve como una app en el celular: una sola
columna, angosta, con el encabezado del negocio arriba y debajo **bloques
apilados**. El negocio elige qué bloques poner, en qué orden, y para cada
bloque elige un **estilo** de una lista fija. No hay nada más: no se puede
mover un bloque al lado de otro, ni cambiarle tamaños, ni escribir código.

Este archivo explica cada bloque con un ejemplo, un boceto y un HTML mínimo
para que el mockup se parezca a lo que el negocio va a ver de verdad. Los 12
estilos de banners tienen su propio archivo: `references/banners.md`. Una
página completa de ejemplo está en `references/ejemplo.md`.

## Cómo leer los bocetos

Son de celular, de unos 375 px de ancho. `│ … │` es el borde de la pantalla,
`░░` es una foto que sube el negocio, `▬▬` es texto, `[ … ]` es un botón,
`◀ ▶` son flechas y `● ○ ○` son los puntos de un carrusel.

## Los colores

El negocio define **4 colores** y todo se pinta con ellos. En los HTML de
ejemplo van como variables para que las reemplaces por los colores del
negocio:

| Color | Variable | Dónde se ve |
|---|---|---|
| Color principal | `--principal` | nombre del negocio, títulos, precios |
| Color de acento | `--acento` | botones, enlaces, bordes y puntos activos |
| Color de texto | `--texto` | textos y bordes finos |
| Color de fondo | `--fondo` | fondo de la página |

La letra que va encima de un botón de color de acento (`--letra-acento`) no
la elige el negocio: es oscura si el acento es claro y blanca si es oscuro.
No hay imagen de fondo ni degradados.

```html
<!-- Base para cualquier mockup (Tailwind por CDN) -->
<script src="https://cdn.tailwindcss.com"></script>
<style>
  :root {
    --principal: #132660;
    --acento: #ED4F48;
    --letra-acento: #FFFFFF;
    --texto: #1F2937;
    --fondo: #FFFFFF;
  }
  body { background: var(--fondo); color: var(--texto); }
  .principal { color: var(--principal); }
  .boton-acento { background: var(--acento); color: var(--letra-acento); }
  .foto-vacia { background: var(--texto); } /* tarjeta sin foto */
</style>
<main class="mx-auto max-w-md px-4"> … bloques … </main>
```

## Partes fijas (no son bloques)

Siempre están, en este orden, y no se pueden mover ni quitar (salvo lo que
dice "opcional"):

```
│        ( logo )         │   logo redondo (o la inicial del negocio)
│    Panadería La Espiga  │   nombre, en color principal
│  Pan de masa madre todos│   descripción corta
│   los días en Chapinero │
│      ◎   ◎   ◎   ◎      │   íconos de redes sociales, en color de acento
│ ─────────────────────── │
│   [ buscar productos ]  │   opcional: barra de búsqueda
│                         │
│   … aquí van los bloques│
│                         │
│                    (◉)  │   opcional: botón flotante de WhatsApp
│ Crea tu catálogo gratis │   pie de página de Tu Catálogo
│     — tucatalogo.co     │
```

## Modo de la página

El negocio elige uno:

| Modo | Qué se ve debajo del encabezado |
|---|---|
| Bloques | Solo los bloques. Es la página tipo "link en la bio". |
| Catálogo | Solo la vitrina de productos: todos los productos en cuadrícula, con la tarjeta de producto elegida. |
| Mixto | Dos pestañas, "Home" (bloques) y "Tienda" (vitrina de productos). La pestaña activa va en color de acento. |

## Los bloques

### 1. Botones (Link/Botón)

**Qué es**: botones del color de acento, uno debajo del otro o de a dos por
fila. Cada botón tiene un texto y, si se quiere, una foto chiquita redonda
al lado. Al tocarlo abre un enlace (WhatsApp, Google Maps, otra página…).
**Cuándo usarlo**: las acciones principales ("Pedir por WhatsApp", "Cómo
llegar", "Ver menú").
**Estilos**: *Botones largos* (uno por fila) · *Grid* (dos por fila).
**Campos por botón**: texto (máx. 120 caracteres), enlace, foto opcional.

```
Botones largos:                 Grid:
│ ┌─────────────────────┐ │     │ ┌─────────┐ ┌─────────┐ │
│ │ (o) Pedir por       │ │     │ │  Menú   │ │ Cómo    │ │
│ │     WhatsApp        │ │     │ │         │ │ llegar  │ │
│ └─────────────────────┘ │     │ └─────────┘ └─────────┘ │
│ ┌─────────────────────┐ │
│ │     Cómo llegar     │ │
│ └─────────────────────┘ │
```

```html
<div class="flex flex-col gap-3">
  <a class="boton-acento flex min-h-20 items-center justify-center gap-3 rounded-xl p-4 text-sm font-semibold shadow-sm">
    <img class="h-12 w-12 rounded-full object-cover" src="…" /> Pedir por WhatsApp
  </a>
</div>
<!-- Grid: cambia el contenedor por class="grid grid-cols-2 gap-3" -->
```

### 2. Banners

**Qué es**: fotos que sube el negocio, una o varias, acomodadas según el
estilo (en fila, en cuadrícula, en carrusel…). Cada foto puede llevar a un
enlace. **Solo un estilo (v2) muestra un título al lado de la foto**: en los
demás, si hace falta texto, tiene que venir escrito dentro de la imagen.
**Cuándo usarlo**: portada, promociones, categorías con foto, galería.
**Estilos**: 12, en tres tamaños. Están explicados uno por uno, con boceto,
en `references/banners.md`. Léelo antes de dibujar un bloque de banners.
**Campos por banner**: título (máx. 120), foto, enlace.

### 3. Carrusel de productos

**Qué es**: una fila de tarjetas de productos del negocio (foto, nombre y
precio) que se desliza de lado, con flechas a los costados. Las tarjetas
miden unos 192 px de ancho en celular. Si el producto tiene oferta, se ve el
precio de oferta en color principal y el precio anterior tachado al lado.
Al tocar una tarjeta se abre el detalle del producto, desde donde se agrega
al carrito.
**Cuándo usarlo**: productos destacados, novedades, "lo más vendido".
**Contenido**: los productos que el negocio elija, en su orden.
**Estilos** (la forma de cada tarjeta):

| Estilo | Cómo es la tarjeta |
|---|---|
| v1 Card clásica | foto cuadrada arriba; debajo, nombre y precio en negrita a la izquierda; borde grueso y esquinas redondeadas |
| v2 Card horizontal | foto a la izquierda (40 % del ancho) y nombre y precio a la derecha |
| v3 Card con botón | como la clásica, más un botón con borde "Ver producto" abajo, en color de acento |
| v4 Card minimal | foto cuadrada, nombre y precio centrados, borde fino y esquinas casi rectas |
| v5 Card compacta | como la minimal, con menos espacio interno |

```
v1 Card clásica, en carrusel:
│◀┌────────┐ ┌────────┐ ┌──│
│ │░░░░░░░░│ │░░░░░░░░│ │░░│
│ │░░░░░░░░│ │░░░░░░░░│ │░░│
│ │Pan de  │ │Croissant│ │Pa│
│ │masa... │ │        │ │  │
│ │$12.000 │ │$6.500  │ │$9│▶
│ └────────┘ └────────┘ └──│

v2 Card horizontal:            v3 Card con botón:
┌──────┬──────────────┐        ┌────────────┐
│░░░░░░│ Pan de masa  │        │░░░░░░░░░░░░│
│░░░░░░│ madre        │        │ Croissant  │
│░░░░░░│ $12.000      │        │ $6.500     │
└──────┴──────────────┘        │(Ver producto)│
                               └────────────┘
```

```html
<div class="flex snap-x gap-3 overflow-x-auto py-2">
  <a class="w-48 flex-none overflow-hidden rounded-xl border-2 shadow-md" style="border-color: var(--texto)">
    <img class="aspect-square w-full object-cover" src="…" />
    <div class="flex flex-col gap-1 px-4 py-3">
      <span class="line-clamp-2 text-sm font-medium">Pan de masa madre</span>
      <span class="principal text-lg font-bold">$12.000</span>
    </div>
  </a>
  <!-- … una tarjeta por producto -->
</div>
```

La **vitrina de productos** (modos Catálogo y Mixto) usa estas mismas
tarjetas, pero en cuadrícula y con todos los productos, no en carrusel.

### 4. Bloque de texto

**Qué es**: un título en color principal (24 px, semibold) con un párrafo
debajo. Tiene 3 diseños fijos:

| Estilo | Cómo se ve | Campos |
|---|---|---|
| Título y texto | título y párrafo alineados a la izquierda | título opcional + texto obligatorio |
| Título centrado | título y párrafo centrados | título y texto opcionales |
| Título e imagen | una foto cuadrada arriba y el texto debajo en celular; en escritorio, texto a la izquierda y foto a la derecha | título y texto opcionales + foto obligatoria |

**Fuente**: es lo único de toda la página que permite elegir tipografía:
Predeterminada, Inter, Space Grotesk, Poppins, Playfair Display, Lora o
Caveat.
**Cuándo usarlo**: "Sobre nosotros", horarios, una frase de presentación.

```
Título centrado:                Título e imagen (celular):
│      Nuestra historia   │     │ ┌─────────────────────┐ │
│  Horneamos desde 1998   │     │ │░░░░░░░░░░░░░░░░░░░░░│ │
│  con la receta de la    │     │ │░░░░░░░░░░░░░░░░░░░░░│ │
│  abuela.                │     │ └─────────────────────┘ │
                                │ Nuestra historia        │
                                │ Horneamos desde 1998…   │
```

```html
<div class="space-y-2 text-center">
  <h3 class="principal text-2xl font-semibold">Nuestra historia</h3>
  <p class="text-base leading-relaxed">Horneamos desde 1998 con la receta de la abuela.</p>
</div>
```

### 5. Testimonios

**Qué es**: un carrusel de tarjetas con borde fino; cada una tiene la foto
redonda de la persona (opcional), su opinión en cursiva y su nombre debajo
en color principal.
**Estilo**: uno solo (carrusel).
**Campos por testimonio**: nombre, opinión, foto opcional.

```
│◀┌─────────┐ ┌─────────┐ ┌│
│ │  ( o )  │ │  ( o )  │ ││
│ │"El mejor│ │"Siempre │ ││
│ │ pan del │ │ fresco" │ ││
│ │ barrio" │ │         │ ││
│ │  Camila │ │  Juan   │ ││▶
│ └─────────┘ └─────────┘ └│
```

```html
<div class="flex gap-3 overflow-x-auto py-2">
  <div class="flex w-48 flex-none flex-col items-center gap-3 rounded-xl border p-4 text-center shadow-md" style="border-color: var(--texto)">
    <img class="h-16 w-16 rounded-full object-cover" src="…" />
    <p class="text-sm italic leading-relaxed">"El mejor pan del barrio"</p>
    <span class="principal mt-auto text-sm font-medium">Camila</span>
  </div>
</div>
```

### 6. Markdown (texto largo)

**Qué es**: texto libre con formato básico: títulos, listas, negritas,
enlaces y videos de YouTube o TikTok incrustados. No tiene estilos para
elegir, pero la letra es fija: el texto se ve igual que la descripción del
encabezado (13.5 px en celular), los títulos van en color principal y el
título más grande (17 px en celular) siempre es más chico que el nombre del
negocio.
**Cuándo usarlo**: políticas de envío, cómo comprar, preguntas frecuentes,
historia larga, la información de un evento.

```
│ Taller de salsa         │   título en color principal
│ ¿Quieres aprender a     │   párrafo
│ bailar? Este taller es  │
│ para ti.                │
│ • Fecha: 25 de octubre  │   lista
│ • Lugar: Calle 40 #12-2 │
```

### 7. Redes sociales

**Qué es**: una publicación de **YouTube, Instagram o TikTok** incrustada
dentro de la página (se puede ver sin salir), o solo un enlace a ella. Los
videos de YouTube ocupan todo el ancho (16:9); las publicaciones de
Instagram y TikTok son verticales y van centradas. De Instagram y TikTok
también se pueden poner **varias publicaciones** en un feed.
**Estilos**: *Incrustado* (se ve la publicación) · *Enlace*.

```
│ ┌─────────────────────┐ │
│ │   ▶  video de       │ │   YouTube, ancho completo
│ │      YouTube        │ │
│ └─────────────────────┘ │
```

### 8. División / Espacio en blanco

**Qué es**: una línea fina horizontal (División) o solo espacio vacío
(Espacio en blanco), para separar secciones.
**Tamaños**: pequeño (16 px en total), mediano (48 px), grande (96 px).

## Lo que la gente pide y con qué se arma

| Piden | Se arma con |
|---|---|
| Portada grande / hero | Banners v9 (la primera foto es grande y va a todo el ancho) o v10 |
| Slider de promociones | Banners v12, v11 o v10 |
| "Sobre nosotros" | Bloque de texto *Título e imagen*; si es largo, Markdown |
| Menú o categorías | Botones en *Grid*, Banners v1 (fotos redondas) o v2 (foto con nombre) |
| Productos destacados | Carrusel de productos |
| Galería de fotos | Banners v4 (se desliza) o v7 (cuadrícula) |
| Reseñas | Testimonios |
| Video | Redes sociales (YouTube, TikTok o Instagram) |
| Feed de Instagram | Redes sociales, Instagram con varias publicaciones |
| Texto encima de una foto | Banners v2 (título al lado de la foto) o el texto escrito dentro de la imagen |
| Formulario de contacto o reservas | Botón a WhatsApp o a un formulario externo |
| Mapa / ubicación | Botón a Google Maps |
| Preguntas frecuentes | Markdown (un título por pregunta) |
| Tabla de precios / planes | Markdown con lista, o Carrusel de productos |
| Separar secciones | División o Espacio en blanco |
| Pagar en línea | No existe: el cliente arma el carrito y el pedido llega por WhatsApp |
