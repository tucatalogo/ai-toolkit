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

- **6 colores**: `primary`, `secondary`, `emphasis` (acento), `background`,
  `details`, `text`. Opcional: una **imagen de fondo**.
- **Tarjeta de producto** de la vitrina (`v1`..`v5`, mismos nombres que el
  carrusel de productos, abajo).
- **Barra de búsqueda**: sí / no.

## Bloques

### 1. Link/Botón (`links`)
Botón con texto y una imagen chica opcional al lado. Lleva a una URL.
- Estilos: `block` (Botones largos, uno por fila) · `grid` (Grid).
- Campos por botón: título (máx. 120 caracteres), URL, imagen opcional.

### 2. Banners (`banners`)
Imagen a todo ancho como contenido principal, con o sin texto encima. Cada
banner puede enlazar a una URL.
- Estilos:
  `v1` Fila centrada · `v2` Envolvente centrada · `v3` Envolvente compacta ·
  `v4` Scroll horizontal · `v5` Envolvente espaciada · `v6` Envolvente amplia ·
  `v7` Grid asimétrico · `v8` Carrusel con flechas · `v9` Grid hero ·
  `v10` Destacado + grid · `v11` Coverflow con miniaturas · `v12` Carrusel amplio
- Campos por banner: título (máx. 120), imagen, URL.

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
video (YouTube/TikTok). Sin estilos: el formato lo da el propio markdown.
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
| Hero / portada grande | Banners `v9 Grid hero`, `v12 Carrusel amplio` o un solo banner |
| Slider de promociones | Banners `v8`, `v11` o `v12` |
| Sección "Sobre nosotros" | Texto `titleImage` o `titleText`; si es largo, Markdown |
| Menú / categorías | Links en `grid` (un botón por categoría) o Banners `v7`/`v10` |
| Productos destacados | Carrusel de productos |
| Galería de fotos | Banners `v7 Grid asimétrico` o `v4 Scroll horizontal` |
| Reseñas / opiniones | Testimonios |
| Video | Redes sociales (YouTube/TikTok/Instagram) o embed en Markdown |
| Feed de Instagram | Redes sociales, Instagram en modo varias publicaciones |
| Formulario de contacto / reservas | Link/Botón a WhatsApp o a un formulario externo |
| Mapa / ubicación | Link/Botón a Google Maps |
| Preguntas frecuentes | Markdown (encabezado + párrafo por pregunta) |
| Tabla de precios / planes | Markdown (lista) o Carrusel de productos |
| Separar secciones | División (`line` o `space`) |
| Pagar en línea | No existe: pedido por WhatsApp desde el carrito |
