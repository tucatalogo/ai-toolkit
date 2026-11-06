# Ejemplo completo: Panadería La Espiga

Así se ve una propuesta terminada. Úsala como modelo de qué entregar y de qué
tan fiel tiene que ser el mockup a los bloques reales.

**Pedido**: "Quiero una página para mi panadería: mostrar los panes, que me
hagan pedidos por WhatsApp, contar nuestra historia y que se vean las
reseñas. Me gustaría un slider de promociones con texto encima y un
formulario para encargos de tortas."

## Mockup (celular)

```
│        ( logo )         │  encabezado (fijo)
│    Panadería La Espiga  │
│  Pan de masa madre todos│
│   los días en Chapinero │
│        ◎    ◎    ◎      │
│ ─────────────────────── │
│ ┌─────────────────────┐ │  1. Banners v9: la primera foto es la
│ │░░ 2x1 en croissants░│ │     promo (el texto viene dentro de la
│ │░░ todos los martes ░│ │     imagen, la diseña el negocio)
│ └─────────────────────┘ │
│ ┌─────────┐ ┌─────────┐ │
│ │░ Panes ░│ │░Tortas ░│ │
│ └─────────┘ └─────────┘ │
│ ┌─────────────────────┐ │  2. Botones, Botones largos
│ │ (o) Pedir por       │ │
│ │     WhatsApp        │ │
│ └─────────────────────┘ │
│ ┌─────────────────────┐ │
│ │ Encargar una torta  │ │     → enlace a un formulario externo
│ └─────────────────────┘ │
│ Lo más vendido          │  3. Bloque de texto, Título y texto
│◀┌────────┐ ┌────────┐ ▶│  4. Carrusel de productos, v1 Card clásica
│ │░░░░░░░░│ │░░░░░░░░│  │
│ │Pan de  │ │Croissant│  │
│ │$12.000 │ │$6.500  │  │
│ └────────┘ └────────┘  │
│ ─────────────────────── │  5. División, pequeña
│ ┌─────────────────────┐ │  6. Bloque de texto, Título e imagen
│ │░░░░░░░░░░░░░░░░░░░░░│ │
│ └─────────────────────┘ │
│ Nuestra historia        │
│ Horneamos desde 1998…   │
│◀┌─────────┐ ┌─────────┐▶│  7. Testimonios
│ │ "El mejor│ │"Siempre │ │
│ │  pan del │ │ fresco" │ │
│ │  barrio" │ │  Juan   │ │
│ └─────────┘ └─────────┘ │
│                    (◉)  │  WhatsApp flotante (opcional, activado)
│ Crea tu catálogo gratis │  pie de página (fijo)
```

## Receta para montarlo

| # | Bloque | Estilo | Contenido |
|---|---|---|---|
| 1 | Banners | v9 Grid asimétrico | 3 fotos: promo "2x1 en croissants los martes" (texto dentro de la imagen) → categoría Croissants; "Panes" → categoría Panes; "Tortas" → categoría Tortas |
| 2 | Botones | Botones largos | "Pedir por WhatsApp" (con foto de un pan) → WhatsApp del negocio; "Encargar una torta" → formulario de Google |
| 3 | Bloque de texto | Título y texto | Título "Lo más vendido", texto "Recién salidos del horno." |
| 4 | Carrusel de productos | v1 Card clásica | Pan de masa madre, Croissant, Pan de yuca, Galletas de avena |
| 5 | División | Línea, pequeña | — |
| 6 | Bloque de texto | Título e imagen | Título "Nuestra historia", texto de 2 líneas, foto del horno. Fuente Lora |
| 7 | Testimonios | Carrusel | Camila: "El mejor pan del barrio"; Juan: "Siempre fresco" |

**Configuración global**: modo Bloques; colores principal `#5B3A1E`,
acento `#E8A33D`, texto `#2B2B2B`, fondo `#FFF8EE`; tarjeta de producto v1;
barra de búsqueda: no; WhatsApp flotante: sí.

## No disponible hoy

- **Slider con texto encima**: los banners no superponen texto. Se usó la
  primera foto de v9 como portada, con el texto "2x1…" escrito dentro de la
  imagen. Otra opción es v2, que pone el título al lado de la foto.
- **Formulario de encargos**: no hay formularios. Se reemplazó por un botón
  que abre un formulario externo (Google Forms) o el WhatsApp del negocio.
