# Banners: los 12 estilos, cómo se ven

Fuente: `catalog/src/components/catalog/sliders/SliderV1..V12.vue` (render
real) y `portal/src/components/catalog/sliders/index.js` (nombres del editor
y niveles). Si cambia un estilo allá, se actualiza acá.

## Reglas que aplican a todos

- **Cada banner es una imagen**, con un título y una URL opcionales. La
  imagen siempre **se recorta para llenar la tarjeta** (`object-cover`), nunca
  se deforma. Conviene subir imágenes horizontales (más o menos 4:3) con lo
  importante al centro.
- **Solo `v2` muestra el título del banner**: ningún otro estilo pone texto,
  degradados ni velos encima de la imagen. Si el diseño necesita texto sobre
  la foto, ese texto va **dentro de la imagen** (lo diseña el negocio), o se
  usa `v2`.
- **3 tamaños de tarjeta** (alto en celular / escritorio):

  | Nivel | Alto | Estilos |
  |---|---|---|
  | Tarjetas chicas | 112 / 144 px | v1, v2, v3, v8 |
  | Tarjetas medianas | 160 / 224 px | v4, v5, v6, v7, v11 |
  | Tarjetas grandes | 256 / 320 px | v9, v10, v12 |

- **Con pocas imágenes** (menos de las que caben en una fila), las tarjetas
  se **centran**. Las flechas y los puntos de un carrusel solo aparecen si hay
  más imágenes de las que se ven a la vez.
- Colores: el único color que usan los banners es el de la tarjeta de `v2`
  (`emphasis` de fondo, con la letra calculada para leerse sobre ese color) y
  el de los puntos activos de los carruseles (`emphasis`), más el contador
  de `v10` (`primary`). El fondo de una
  tarjeta sin imagen es el color de texto del negocio.

## Cómo leer los bocetos

`░░` = imagen del banner · `[◀] [▶]` = flechas · `● ○ ○` = puntos ·
`│ ┊ │` = borde del celular. Los bocetos son de **celular** salvo que digan
escritorio.

Para un mockup en HTML, todos los snippets usan Tailwind (CDN) y estas
variables, que se reemplazan por los colores del negocio:

```html
<style>
  :root {
    --primary: #132660;    /* color principal del negocio */
    --emphasis: #ED4F48;   /* acento del negocio */
    --ink: #FFFFFF;        /* letra sobre emphasis: #141210 si emphasis es claro */
    --text: #132660;       /* color de texto del negocio */
  }
  .card-bg { background: var(--text); }        /* tarjeta sin imagen */
  .v2-title { background: var(--emphasis); color: var(--ink); }
</style>
```

---

## v1 · Fila centrada (chicas)

Círculos con la imagen y un borde grueso del color `emphasis`, en una fila
con scroll horizontal. Con 4 o menos se ven todos centrados.
**Ideal para**: categorías, accesos rápidos con ícono o foto.

```
│  ◯    ◯    ◯    ◯  │   círculos de 112 px (144 en escritorio)
```

```html
<div class="flex w-full overflow-x-auto py-2">
  <div class="mx-auto flex flex-none gap-4">
    <a class="h-28 w-28 flex-none overflow-hidden rounded-full border-4 shadow-sm card-bg"
       style="border-color: var(--emphasis)">
      <img class="h-full w-full object-cover" src="…" />
    </a>
    <!-- … un círculo por banner -->
  </div>
</div>
```

## v2 · Envolvente centrada (chicas) — el único con título

Tarjetas horizontales que se acomodan en filas centradas. Si el banner tiene
título, la tarjeta se parte en dos: **título a la izquierda sobre `emphasis`**
(máximo 3 líneas) y la foto a la derecha. Sin título, la foto ocupa toda la
tarjeta.
**Ideal para**: secciones con nombre ("Clases grupales", "Ofertas"),
cuando el texto no viene dentro de la imagen.

```
│ ┌──────────┬──────────┐ │
│ │ Clases   │░░░░░░░░░░│ │   224 × 112 px (288 × 144 en escritorio)
│ │ grupales │░░░░░░░░░░│ │
│ └──────────┴──────────┘ │
```

```html
<div class="flex flex-wrap items-center justify-center gap-3 p-2">
  <a class="grid h-28 w-56 grid-cols-2 overflow-hidden rounded-lg shadow-lg">
    <span class="v2-title flex items-center px-3 text-sm font-semibold leading-tight">
      Clases grupales
    </span>
    <img class="h-full w-full object-cover" src="…" />
  </a>
</div>
```

## v3 · Envolvente compacta (chicas)

Tarjetas chicas con borde y esquinas muy redondeadas, en filas centradas.
**Ideal para**: muchos accesos chicos (6–12).

```
│  ┌──────┐ ┌──────┐  │
│  │░░░░░░│ │░░░░░░│  │   144 × 112 px (192 × 144 en escritorio)
│  └──────┘ └──────┘  │
```

```html
<div class="flex flex-wrap items-stretch justify-center gap-4 p-2">
  <a class="flex w-36 flex-col overflow-hidden rounded-2xl border shadow-lg card-bg">
    <div class="h-28 w-full overflow-hidden"><img class="h-full w-full object-cover" src="…" /></div>
  </a>
</div>
```

## v4 · Scroll horizontal (medianas)

Una fila de tarjetas con esquinas muy redondeadas que se desliza de lado,
con imán al centro. Si caben todas, quedan centradas.
**Ideal para**: galería, portafolio, "desliza para ver más".

```
│ ┌────────┐ ┌────────┐ ┌──│
│ │░░░░░░░░│ │░░░░░░░░│ │░░│ → desliza
│ └────────┘ └────────┘ └──│   208 × 160 px (288 × 224 en escritorio)
```

```html
<div class="flex snap-x overflow-x-auto">
  <div class="mx-auto flex flex-none">
    <a class="relative mx-4 my-4 h-40 w-52 flex-shrink-0 snap-center overflow-hidden rounded-3xl shadow-lg card-bg">
      <img class="h-full w-full object-cover" src="…" />
    </a>
  </div>
</div>
```

## v5 · Envolvente espaciada (medianas)

Tarjetas medianas con bastante aire entre ellas, en filas centradas.
**Ideal para**: 2–4 promociones con el mismo peso.

```
│ ┌────────┐  ┌────────┐ │
│ │░░░░░░░░│  │░░░░░░░░│ │   208 × 160 px (288 × 224 en escritorio)
│ └────────┘  └────────┘ │
```

```html
<div class="flex flex-wrap items-center justify-center gap-y-2 px-2">
  <a class="relative mx-1.5 my-2 h-40 w-52 flex-shrink-0 overflow-hidden rounded-xl shadow-lg card-bg">
    <img class="absolute inset-0 h-full w-full object-cover" src="…" />
  </a>
</div>
```

## v6 · Envolvente amplia (medianas)

En celular, **una tarjeta por fila a todo el ancho** (máx. 304 px); en
escritorio, varias de 320 px por fila.
**Ideal para**: lista vertical de promociones o eventos.

```
│ ┌──────────────────┐ │
│ │░░░░░░░░░░░░░░░░░░│ │   ancho completo × 160 px
│ └──────────────────┘ │
│ ┌──────────────────┐ │
│ │░░░░░░░░░░░░░░░░░░│ │
│ └──────────────────┘ │
```

```html
<div class="flex flex-wrap items-center justify-center gap-3">
  <a class="relative h-40 w-full overflow-hidden rounded-xl shadow-md card-bg" style="max-width: 19rem">
    <img class="absolute inset-0 h-full w-full object-cover" src="…" />
  </a>
</div>
```

## v7 · Grid hero (medianas)

En celular, una tarjeta por fila a todo el ancho y **sin bordes
redondeados**. En escritorio, una cuadrícula que alterna filas de 3 y de 2
tarjetas (las de 2 son más anchas). Con 1 o 2 imágenes se centran.
**Ideal para**: galería con ritmo en escritorio, categorías grandes.

```
escritorio:
┌───────┐┌───────┐┌───────┐
│░░░░░░░││░░░░░░░││░░░░░░░│   fila de 3
└───────┘└───────┘└───────┘
┌───────────┐┌───────────┐
│░░░░░░░░░░░││░░░░░░░░░░░│   fila de 2
└───────────┘└───────────┘
```

```html
<!-- celular: una por fila -->
<div class="grid w-full grid-cols-1 gap-4 p-1">
  <a class="relative flex h-40 w-full overflow-hidden card-bg">
    <img class="absolute inset-0 h-full w-full object-cover" src="…" />
  </a>
</div>
```

## v8 · Carrusel con flechas (chicas)

Cuadrícula de 2 columnas paginada (2 filas en celular, 3 en escritorio) con
flechas a los lados y puntos abajo. Con una sola página no hay flechas ni
puntos. Con 1 imagen, la tarjeta se centra.
**Ideal para**: muchas imágenes chicas (logos, marcas, productos en foto).

```
│[◀]┌──────┐ ┌──────┐[▶]│
│   │░░░░░░│ │░░░░░░│   │   celdas de 112 px de alto
│   └──────┘ └──────┘   │
│   ┌──────┐ ┌──────┐   │
│   │░░░░░░│ │░░░░░░│   │
│   └──────┘ └──────┘   │
│        ● ○ ○          │
```

```html
<div class="relative w-full px-6 py-4">
  <div class="grid grid-cols-2 gap-4">
    <a class="flex h-28 w-full overflow-hidden rounded-xl border-2 shadow-md">
      <img class="h-full w-full object-cover" src="…" />
    </a>
    <!-- … hasta 4 en celular / 6 en escritorio por página -->
  </div>
  <button class="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-6 rounded-full border bg-white shadow-md">◀</button>
  <button class="absolute right-0 top-1/2 -translate-y-1/2 h-6 w-6 rounded-full border bg-white shadow-md">▶</button>
</div>
```

## v9 · Grid asimétrico (grandes)

Por cada grupo de 6: la **primera imagen a ancho completo y grande** (256 /
320 px) y las otras 5 debajo, medianas, 2 por fila en celular y 3 en
escritorio. La última fila incompleta queda centrada. Con 1 imagen, es solo
la grande.
**Ideal para**: portada (hero) + secciones, la promo principal arriba.

```
│ ┌──────────────────┐ │
│ │░░░░░░░░░░░░░░░░░░│ │   principal: ancho completo × 256 px
│ │░░░░░░░░░░░░░░░░░░│ │
│ └──────────────────┘ │
│ ┌───────┐ ┌───────┐ │
│ │░░░░░░░│ │░░░░░░░│ │   secundarias: 160 px
│ └───────┘ └───────┘ │
│     ┌───────┐       │   la última fila se centra
│     │░░░░░░░│       │
│     └───────┘       │
```

```html
<div class="flex flex-wrap justify-center">
  <div class="w-full p-1.5">
    <a class="relative block h-64 w-full overflow-hidden rounded-2xl shadow-xl card-bg">
      <img class="absolute inset-0 h-full w-full object-cover" src="…" />
    </a>
  </div>
  <div class="w-1/2 p-1.5">
    <a class="relative block h-40 w-full overflow-hidden rounded-2xl shadow-xl card-bg">
      <img class="absolute inset-0 h-full w-full object-cover" src="…" />
    </a>
  </div>
  <!-- … -->
</div>
```

## v10 · Destacado + grid (grandes)

En celular, **un carrusel de una imagen a la vez** (256 px de alto) con
flechas, contador "1/5" (sobre el color primario) y puntos. En escritorio,
la primera imagen a ancho completo (320 px) y el resto en 2 columnas de
224 px (si sobra una impar, también va a ancho completo).
**Ideal para**: una promo principal con otras de apoyo.

```
celular:                         escritorio:
│ ┌──────────────[1/5]┐ │        ┌─────────────────────┐
│ │[◀] ░░░░░░░░░░░ [▶]│ │        │░░░░░░░░░░░░░░░░░░░░░│
│ └───────────────────┘ │        └─────────────────────┘
│        ● ○ ○ ○        │        ┌─────────┐┌─────────┐
                                 │░░░░░░░░░││░░░░░░░░░│
                                 └─────────┘└─────────┘
```

```html
<!-- celular -->
<div class="relative">
  <div class="h-64 overflow-hidden rounded-2xl shadow-lg card-bg">
    <img class="h-full w-full object-cover" src="…" />
  </div>
  <span class="absolute right-2 top-2 rounded-full px-2 py-1 text-xs text-white" style="background: var(--primary)">1/5</span>
</div>
```

## v11 · Coverflow con miniaturas (medianas)

En escritorio, la tarjeta del centro (299 × 224 px) y las vecinas más chicas
y transparentes a los lados, con flechas y una **tira de miniaturas** abajo
para saltar. En celular, una fila deslizable de tarjetas de 208 × 160 px con
puntos. Con 1 imagen se centra y no hay navegación.
**Ideal para**: 4–8 imágenes que se recorren una por una.

```
escritorio:
      ┌──┐┌────┐┌──────────┐┌────┐┌──┐
 [◀]  │░░││░░░░││░░░░░░░░░░││░░░░││░░│  [▶]
      └──┘└────┘└──────────┘└────┘└──┘
           [▫][▫][■][▫][▫]   ← miniaturas
```

```html
<!-- celular -->
<div class="flex snap-x gap-3 overflow-x-auto pb-3">
  <a class="relative h-40 w-52 flex-none snap-center overflow-hidden rounded-2xl shadow-lg card-bg">
    <img class="h-full w-full object-cover" src="…" />
  </a>
</div>
```

## v12 · Carrusel amplio (grandes)

Igual que `v8` (2 columnas paginadas con flechas y puntos), pero con celdas
grandes (256 / 320 px) y, en escritorio, ocupando 3/5 del ancho y centrado.
**Ideal para**: 2–6 imágenes grandes con navegación.

```
│[◀]┌──────┐ ┌──────┐[▶]│
│   │░░░░░░│ │░░░░░░│   │   celdas de 256 px de alto
│   │░░░░░░│ │░░░░░░│   │
│   └──────┘ └──────┘   │
│        ● ○            │
```

```html
<div class="relative mx-auto w-full px-6 py-4">
  <div class="grid grid-cols-2 gap-4">
    <a class="flex h-64 w-full overflow-hidden rounded-xl border-2 shadow-md">
      <img class="h-full w-full object-cover" src="…" />
    </a>
  </div>
</div>
```

---

## Cuál elegir

| Necesidad | Estilo |
|---|---|
| Portada grande arriba + secciones | `v9` Grid asimétrico |
| Una promo principal con otras de apoyo | `v10` Destacado + grid |
| Slider de promociones grandes | `v12` Carrusel amplio o `v11` Coverflow |
| Muchas imágenes chicas (marcas, logos) | `v8` Carrusel con flechas o `v3` |
| Categorías con foto redonda | `v1` Fila centrada |
| Secciones con nombre sin diseñar la imagen | `v2` Envolvente centrada |
| Galería deslizable | `v4` Scroll horizontal |
| Lista vertical de promos / eventos | `v6` Envolvente amplia |
| Galería con ritmo en escritorio | `v7` Grid hero |
