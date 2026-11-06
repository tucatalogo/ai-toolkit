# Banners: los 12 estilos

Un bloque de banners es un grupo de **fotos que sube el negocio**. El estilo
decide cómo se acomodan: en fila, en cuadrícula, en carrusel, etc. Cada foto
puede llevar a un enlace (una categoría, un producto, WhatsApp…).

Aquí está cada estilo con: qué es, para qué sirve, cómo se ve con una sola
foto, un boceto de celular y un HTML mínimo para el mockup. Para leer los
bocetos y los colores, ver "Cómo leer los bocetos" y "Los colores" en
`references/catalogo.md`; los HTML usan la misma base de ese archivo.

## Lo que hay que saber antes de elegir

1. **La foto siempre llena la tarjeta.** Si la foto no tiene la misma forma
   que la tarjeta, se recortan los bordes (nunca se estira). Por eso
   conviene que el negocio suba fotos horizontales, más o menos 4:3, con lo
   importante en el centro.
2. **Solo el estilo v2 muestra texto.** Los otros 11 muestran la foto sola,
   sin título, sin degradado oscuro y sin botones encima. Si el diseño
   necesita una frase sobre la foto ("2x1 los martes"), esa frase tiene que
   estar **escrita dentro de la imagen** (la diseña el negocio), o se usa v2.
   No dibujes texto encima de un banner que no sea v2.
3. **Hay tres tamaños de tarjeta** (alto en celular / en escritorio):

   | Tamaño | Alto | Estilos |
   |---|---|---|
   | Tarjetas chicas | 112 / 144 px | v1, v2, v3, v8 |
   | Tarjetas medianas | 160 / 224 px | v4, v5, v6, v7, v11 |
   | Tarjetas grandes | 256 / 320 px | v9, v10, v12 |

4. **Con pocas fotos, todo se centra.** Si hay menos fotos de las que caben
   en una fila, quedan centradas. Las flechas y los puntos de un carrusel
   solo aparecen cuando hay más fotos de las que se ven a la vez.

---

## v1 · Fila centrada (tarjetas chicas)

**Qué es**: fotos en círculo, con un borde grueso del color de acento, en una
fila. Si no caben, la fila se desliza de lado.
**Sirve para**: categorías o accesos rápidos ("Panes", "Tortas", "Café").
**Con 1 foto**: un círculo centrado.

```
│   ◯     ◯     ◯     ◯   │   círculos de 112 px
│                         │   (sin texto: el nombre va en la foto)
```

```html
<div class="flex justify-center gap-4 overflow-x-auto py-2">
  <a class="h-28 w-28 flex-none overflow-hidden rounded-full border-4 shadow-sm foto-vacia" style="border-color: var(--acento)">
    <img class="h-full w-full object-cover" src="…" />
  </a>
</div>
```

## v2 · Envolvente centrada (tarjetas chicas) — el único con título

**Qué es**: tarjetas horizontales que se acomodan en filas centradas. Si el
banner tiene título, la tarjeta se parte en dos mitades: **a la izquierda el
título**, sobre el color de acento (máximo 3 líneas), y a la derecha la foto.
Sin título, la foto ocupa toda la tarjeta.
**Sirve para**: secciones con nombre cuando las fotos no traen texto
("Clases grupales", "Ofertas de la semana").
**Con 1 foto**: una tarjeta centrada.

```
│ ┌───────────┬───────────┐ │
│ │ Clases    │░░░░░░░░░░░│ │   224 × 112 px
│ │ grupales  │░░░░░░░░░░░│ │
│ └───────────┴───────────┘ │
│ ┌───────────┬───────────┐ │
│ │ Ofertas   │░░░░░░░░░░░│ │
│ └───────────┴───────────┘ │
```

```html
<div class="flex flex-wrap justify-center gap-3 p-2">
  <a class="grid h-28 w-56 grid-cols-2 overflow-hidden rounded-lg shadow-lg">
    <span class="boton-acento flex items-center px-3 text-sm font-semibold leading-tight">Clases grupales</span>
    <img class="h-full w-full object-cover" src="…" />
  </a>
</div>
```

## v3 · Envolvente compacta (tarjetas chicas)

**Qué es**: tarjetas chicas, casi cuadradas, con borde y esquinas muy
redondeadas, en filas centradas (2 por fila en celular).
**Sirve para**: muchos accesos chicos (6 a 12): marcas, sabores, servicios.
**Con 1 foto**: una tarjeta centrada.

```
│   ┌───────┐ ┌───────┐   │
│   │░░░░░░░│ │░░░░░░░│   │   144 × 112 px
│   └───────┘ └───────┘   │
│   ┌───────┐ ┌───────┐   │
│   │░░░░░░░│ │░░░░░░░│   │
│   └───────┘ └───────┘   │
```

```html
<div class="flex flex-wrap justify-center gap-4 p-2">
  <a class="w-36 overflow-hidden rounded-2xl border shadow-lg foto-vacia">
    <img class="h-28 w-full object-cover" src="…" />
  </a>
</div>
```

## v4 · Scroll horizontal (tarjetas medianas)

**Qué es**: una fila de tarjetas con esquinas muy redondeadas que se desliza
de lado con el dedo; cada tarjeta se detiene centrada.
**Sirve para**: galería de fotos, portafolio, "desliza para ver más".
**Con 1 foto**: una tarjeta centrada, sin desplazamiento.

```
│ ┌─────────┐ ┌─────────┐ ┌─│
│ │░░░░░░░░░│ │░░░░░░░░░│ │░│ → se desliza
│ │░░░░░░░░░│ │░░░░░░░░░│ │░│   208 × 160 px
│ └─────────┘ └─────────┘ └─│
```

```html
<div class="flex snap-x gap-8 overflow-x-auto px-4 py-4">
  <a class="h-40 w-52 flex-none snap-center overflow-hidden rounded-3xl shadow-lg foto-vacia">
    <img class="h-full w-full object-cover" src="…" />
  </a>
</div>
```

## v5 · Envolvente espaciada (tarjetas medianas)

**Qué es**: tarjetas medianas con bastante aire entre ellas, en filas
centradas.
**Sirve para**: 2 a 4 promociones con el mismo peso.
**Con 1 foto**: una tarjeta centrada.

```
│ ┌──────────┐ ┌──────────┐ │
│ │░░░░░░░░░░│ │░░░░░░░░░░│ │   208 × 160 px
│ └──────────┘ └──────────┘ │
```

```html
<div class="flex flex-wrap justify-center px-2">
  <a class="mx-1.5 my-2 h-40 w-52 overflow-hidden rounded-xl shadow-lg foto-vacia">
    <img class="h-full w-full object-cover" src="…" />
  </a>
</div>
```

## v6 · Envolvente amplia (tarjetas medianas)

**Qué es**: en celular, **una foto por fila a todo el ancho** (máximo 304
px); en escritorio, varias por fila.
**Sirve para**: una lista vertical de promociones, eventos o servicios.
**Con 1 foto**: una sola tarjeta ancha.

```
│ ┌─────────────────────┐ │
│ │░░░░░░░░░░░░░░░░░░░░░│ │   ancho completo × 160 px
│ └─────────────────────┘ │
│ ┌─────────────────────┐ │
│ │░░░░░░░░░░░░░░░░░░░░░│ │
│ └─────────────────────┘ │
```

```html
<div class="flex flex-col items-center gap-3">
  <a class="h-40 w-full overflow-hidden rounded-xl shadow-md foto-vacia" style="max-width: 19rem">
    <img class="h-full w-full object-cover" src="…" />
  </a>
</div>
```

## v7 · Grid hero (tarjetas medianas)

**Qué es**: en celular, una foto por fila a todo el ancho, **con esquinas
rectas** y sin espacio a los lados. En escritorio, una cuadrícula que
alterna filas de 3 fotos y filas de 2 fotos más anchas.
**Sirve para**: galería con ritmo en escritorio, categorías grandes.
**Con 1 o 2 fotos**: centradas.

```
celular:                        escritorio:
│┌───────────────────────┐│     ┌──────┐┌──────┐┌──────┐
││░░░░░░░░░░░░░░░░░░░░░░░││     │░░░░░░││░░░░░░││░░░░░░│
│└───────────────────────┘│     └──────┘└──────┘└──────┘
│┌───────────────────────┐│     ┌─────────┐┌─────────┐
││░░░░░░░░░░░░░░░░░░░░░░░││     │░░░░░░░░░││░░░░░░░░░│
│└───────────────────────┘│     └─────────┘└─────────┘
```

```html
<div class="grid grid-cols-1 gap-4">
  <a class="h-40 w-full overflow-hidden foto-vacia"><img class="h-full w-full object-cover" src="…" /></a>
</div>
```

## v8 · Carrusel con flechas (tarjetas chicas)

**Qué es**: una cuadrícula de 2 columnas por páginas (4 fotos por página en
celular, 6 en escritorio), con flechas a los lados y puntos abajo para
cambiar de página.
**Sirve para**: muchas fotos chicas: logos de marcas, aliados, productos en
foto.
**Con 1 foto**: una tarjeta centrada y sin flechas ni puntos. Con 4 o menos
(una sola página), tampoco hay flechas ni puntos.

```
│◀ ┌────────┐ ┌────────┐ ▶│
│  │░░░░░░░░│ │░░░░░░░░│  │   celdas de 112 px de alto
│  └────────┘ └────────┘  │
│  ┌────────┐ ┌────────┐  │
│  │░░░░░░░░│ │░░░░░░░░│  │
│  └────────┘ └────────┘  │
│         ● ○ ○           │
```

```html
<div class="relative px-6 py-4">
  <div class="grid grid-cols-2 gap-4">
    <a class="h-28 overflow-hidden rounded-xl border-2 shadow-md"><img class="h-full w-full object-cover" src="…" /></a>
    <!-- … 4 por página -->
  </div>
  <button class="absolute left-0 top-1/2 -translate-y-1/2 rounded-full border bg-white px-2 shadow">◀</button>
  <button class="absolute right-0 top-1/2 -translate-y-1/2 rounded-full border bg-white px-2 shadow">▶</button>
</div>
```

## v9 · Grid asimétrico (tarjetas grandes)

**Qué es**: la **primera foto va grande y a todo el ancho** (256 px de alto)
y las siguientes 5 van debajo, medianas, 2 por fila en celular (3 en
escritorio). Si hay más de 6, el patrón se repite: otra grande, 5 medianas.
La última fila, si queda incompleta, se centra.
**Sirve para**: la portada de la página (la promo principal arriba y las
secciones debajo).
**Con 1 foto**: solo la grande.

```
│ ┌─────────────────────┐ │
│ │░░░░░░░░░░░░░░░░░░░░░│ │   principal: ancho completo × 256 px
│ │░░░░░░░░░░░░░░░░░░░░░│ │
│ │░░░░░░░░░░░░░░░░░░░░░│ │
│ └─────────────────────┘ │
│ ┌─────────┐ ┌─────────┐ │
│ │░░░░░░░░░│ │░░░░░░░░░│ │   las demás: 160 px, de a 2
│ └─────────┘ └─────────┘ │
│      ┌─────────┐        │   la última fila se centra
│      │░░░░░░░░░│        │
│      └─────────┘        │
```

```html
<div class="flex flex-wrap justify-center">
  <div class="w-full p-1.5"><a class="block h-64 overflow-hidden rounded-2xl shadow-xl foto-vacia"><img class="h-full w-full object-cover" src="…" /></a></div>
  <div class="w-1/2 p-1.5"><a class="block h-40 overflow-hidden rounded-2xl shadow-xl foto-vacia"><img class="h-full w-full object-cover" src="…" /></a></div>
  <div class="w-1/2 p-1.5"><a class="block h-40 overflow-hidden rounded-2xl shadow-xl foto-vacia"><img class="h-full w-full object-cover" src="…" /></a></div>
</div>
```

## v10 · Destacado + grid (tarjetas grandes)

**Qué es**: en celular es **un carrusel de una foto a la vez** (256 px de
alto), con flechas, un contador "1/5" arriba a la derecha (sobre el color
principal) y puntos abajo. En escritorio, la primera foto va grande a todo
el ancho y las demás en 2 columnas debajo.
**Sirve para**: una promoción principal con otras de apoyo, o un slider de
promociones en celular.
**Con 1 foto**: una sola foto grande, sin flechas, contador ni puntos.

```
│ ┌──────────────────[1/5]┐ │
│ │░░░░░░░░░░░░░░░░░░░░░░░│ │
│ │◀░░░░░░░░░░░░░░░░░░░░░▶│ │   256 px de alto
│ │░░░░░░░░░░░░░░░░░░░░░░░│ │
│ └───────────────────────┘ │
│          ● ○ ○ ○ ○        │
```

```html
<div class="relative">
  <img class="h-64 w-full rounded-2xl object-cover shadow-lg" src="…" />
  <span class="absolute right-2 top-2 rounded-full px-2 py-1 text-xs text-white" style="background: var(--principal)">1/5</span>
</div>
```

## v11 · Coverflow con miniaturas (tarjetas medianas)

**Qué es**: en escritorio, una foto al centro (299 × 224 px) y las vecinas a
los lados cada vez más chicas y transparentes, con flechas y una **tira de
miniaturas** abajo para saltar a cualquier foto. En celular es una fila de
fotos que se desliza (208 × 160 px), con puntos abajo.
**Sirve para**: recorrer de 4 a 8 fotos una por una (colecciones, antes y
después, portafolio).
**Con 1 foto**: centrada, sin navegación.

```
escritorio:
       ┌──┐┌────┐┌───────────┐┌────┐┌──┐
  ◀    │░░││░░░░││░░░░░░░░░░░││░░░░││░░│    ▶
       └──┘└────┘└───────────┘└────┘└──┘
             [▫] [▫] [■] [▫] [▫]   ← miniaturas
```

```html
<!-- celular -->
<div class="flex snap-x gap-3 overflow-x-auto pb-3">
  <a class="h-40 w-52 flex-none snap-center overflow-hidden rounded-2xl shadow-lg foto-vacia"><img class="h-full w-full object-cover" src="…" /></a>
</div>
```

## v12 · Carrusel amplio (tarjetas grandes)

**Qué es**: igual que v8 (cuadrícula de 2 columnas por páginas, con flechas
y puntos), pero con **fotos grandes** (256 px de alto). En escritorio ocupa
3/5 del ancho, centrado.
**Sirve para**: de 2 a 6 fotos grandes con navegación (colección nueva,
menú del día en fotos).
**Con 1 foto**: una tarjeta grande centrada, sin flechas ni puntos.

```
│◀ ┌────────┐ ┌────────┐ ▶│
│  │░░░░░░░░│ │░░░░░░░░│  │   celdas de 256 px de alto
│  │░░░░░░░░│ │░░░░░░░░│  │
│  │░░░░░░░░│ │░░░░░░░░│  │
│  └────────┘ └────────┘  │
│          ● ○            │
```

```html
<div class="relative px-6 py-4">
  <div class="grid grid-cols-2 gap-4">
    <a class="h-64 overflow-hidden rounded-xl border-2 shadow-md"><img class="h-full w-full object-cover" src="…" /></a>
  </div>
</div>
```

---

## Cuál elegir

| Necesidad | Estilo |
|---|---|
| Portada: una foto grande arriba y secciones debajo | v9 Grid asimétrico |
| Una promo principal con otras de apoyo | v10 Destacado + grid |
| Slider de promociones grandes | v12 Carrusel amplio o v11 Coverflow |
| Muchas fotos chicas (marcas, logos, sabores) | v8 Carrusel con flechas o v3 Envolvente compacta |
| Categorías con foto redonda | v1 Fila centrada |
| Secciones con nombre, sin diseñar texto en la foto | v2 Envolvente centrada |
| Galería que se desliza | v4 Scroll horizontal |
| Lista vertical de promociones o eventos | v6 Envolvente amplia |
| Galería en cuadrícula para escritorio | v7 Grid hero |
