# Catálogo de bloques de Tu Catálogo

Fuente: código del editor (`portal`, `AddSegmentModal.vue` y variantes en
`components/catalog/sliders` / `product-sliders`) y modelo del backend
(`segment.model.ts`). Si cambia el editor, esto se actualiza aquí.

## Modo de visualización (uno por negocio)

| Modo | Qué muestra |
|---|---|
| `segments` | Solo bloques. Es la página tipo link-in-bio armada con el editor. |
| `catalog` | Solo la vitrina de productos (lista con la tarjeta elegida). |
| `mix` | Bloques + vitrina de productos, con un switch para pasar de uno a otro. |

(`feed` es el modo antiguo de solo enlaces: no lo propongas para páginas nuevas.)

## Diseño global

- **4 colores**: `primary` (nombre del negocio, títulos, precios),
  `emphasis` (acento: botones, links, bordes activos), `background` (fondo
  de la página) y `text` (texto). La letra sobre los botones `emphasis` se
  calcula sola (oscura o blanca, según qué tan claro sea el acento); no se
  elige. El editor también guarda `secondary` y `details`, pero el catálogo
  no los usa: no los propongas en el diseño. No hay imagen de fondo.
- **Tarjeta de producto** de la vitrina (`v1`..`v5`, mismos nombres que el
  carrusel de productos, abajo).
- **Barra de búsqueda**: sí / no.

## Bloques

### 1. Link/Botón (`links`)
Botón con texto y una imagen chica opcional al lado. Lleva a una URL.
- Estilos: `block` (Botones largos, uno por fila) · `grid` (Grid).
- Campos por botón: título (máx. 120 caracteres), URL, imagen opcional.

### 2. Banners (`banners`)
Imágenes (una o varias) que se acomodan según el estilo. Cada banner puede
enlazar a una URL. **Solo `v2` muestra el título encima**; en el resto, si
hace falta texto, va dentro de la imagen.
- Estilos (nivel de tamaño entre paréntesis):
  `v1` Fila centrada (chicas) · `v2` Envolvente centrada (chicas) ·
  `v3` Envolvente compacta (chicas) · `v4` Scroll horizontal (medianas) ·
  `v5` Envolvente espaciada (medianas) · `v6` Envolvente amplia (medianas) ·
  `v7` Grid hero (medianas) · `v8` Carrusel con flechas (chicas) ·
  `v9` Grid asimétrico (grandes) · `v10` Destacado + grid (grandes) ·
  `v11` Coverflow con miniaturas (medianas) · `v12` Carrusel amplio (grandes)
- Campos por banner: título (máx. 120), imagen, URL.
- **Cómo se ve cada estilo** (boceto, celular/escritorio, con 1 imagen y
  HTML mínimo para el mockup): `references/banners.md`. Léelo antes de
  dibujar un bloque de banners.

### 3. Carrusel de productos (`productsCarousel`)
Selección de productos del catálogo del negocio (foto, nombre, precio).
- Estilos (tarjeta): `v1` Card clásica · `v2` Card horizontal ·
  `v3` Card con botón · `v4` Card minimal · `v5` Card compacta
- Contenido: los productos elegidos, en el orden elegido.

### 4. Bloque de texto (`text`)
- Estilos, cada uno con sus campos:
  - `titleText` (Título y texto): título opcional + texto obligatorio.
  - `titleCentered` (Título centrado): título y texto opcionales, centrados.
  - `titleImage` (Título e imagen): título y texto opcionales + una imagen
    obligatoria. El lado de la imagen es fijo, no se elige.
- Fuente (opcional): Predeterminada · Inter · Space Grotesk · Poppins ·
  Playfair Display · Lora · Caveat.

### 5. Testimonios (`testimonials`)
- Estilo: `carousel` (único).
- Campos por testimonio: nombre, cita, foto opcional.

### 6. Markdown (`markdown`)
Texto libre en markdown: encabezados, listas, negritas, enlaces y embeds de
video (YouTube/TikTok). No tiene estilos para elegir, pero tiene una escala
fija: el texto se ve igual que la descripción del perfil (13.5 px en celular,
15 px en escritorio, color de texto), los títulos van en el color `primary` y
el `#` más grande (17 / 22 px) siempre es menor que el nombre del negocio.
Sirve para textos largos (políticas, cómo comprar, historia del negocio).

### 7. Redes sociales (`media`)
Embebe publicaciones de **YouTube, Instagram o TikTok**.
- Estilos: `embed` (se ve la publicación) · `link` (enlace a la publicación).
- Una sola publicación (las tres redes) o **varias en feed** (solo
  Instagram y TikTok).

### 8. División / Espacio en blanco (`divider`)
- Estilos: `line` (línea separadora) · `space` (solo espacio).
- Tamaño: `sm` · `md` · `lg`.

## Equivalencias (lo que piden → lo que se usa)

| Piden | Usa |
|---|---|
| Hero / portada grande | Banners `v9 Grid asimétrico` (primera imagen grande), `v10 Destacado + grid` o `v12 Carrusel amplio` |
| Slider de promociones | Banners `v8`, `v11` o `v12` |
| Sección "Sobre nosotros" | Texto `titleImage` o `titleText`; si es largo, Markdown |
| Menú / categorías | Links en `grid`, Banners `v1` (fotos redondas) o `v2` (con nombre) |
| Productos destacados | Carrusel de productos |
| Galería de fotos | Banners `v4 Scroll horizontal` o `v7 Grid hero` |
| Reseñas / opiniones | Testimonios |
| Video | Redes sociales (YouTube/TikTok/Instagram) o embed en Markdown |
| Feed de Instagram | Redes sociales, Instagram en modo varias publicaciones |
| Formulario de contacto / reservas | Link/Botón a WhatsApp o a un formulario externo |
| Mapa / ubicación | Link/Botón a Google Maps |
| Preguntas frecuentes | Markdown (encabezado + párrafo por pregunta) |
| Tabla de precios / planes | Markdown (lista) o Carrusel de productos |
| Separar secciones | División (`line` o `space`) |
| Texto encima de una foto | Banners `v2` (título a un lado de la foto) o el texto dentro de la imagen |
| Pagar en línea | No existe: pedido por WhatsApp desde el carrito |
