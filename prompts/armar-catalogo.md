# Prompt: arma tu catálogo con IA

Copia todo lo que está dentro del recuadro, pégalo en ChatGPT (o en la IA
que uses) y al final cuéntale de tu negocio. Te va a devolver un código:
pégalo en [tucatalogo.co/arma-tu-catalogo](https://tucatalogo.co/arma-tu-catalogo)
y mira cómo queda.

````text
Vas a armar el catálogo de mi negocio para Tu Catálogo (tucatalogo.co).
Es la página a la que llega un cliente que viene de Instagram, TikTok o
WhatsApp: tiene que ver rápido qué vendo, cuánto cuesta y cómo pedirlo.
Nada de adornos ni textos largos: banner, fotos de producto y un camino
claro para escribirme.

Antes de armarlo, pregúntame lo que te falte (de a una pregunta): qué
vendo, mis productos o servicios con precio, mi WhatsApp y mis redes.
Si no tengo fotos, usa imágenes de https://tucatalogo.co/banco-imagenes-arma-catalog
o déjame un espacio claro para cambiarlas.

Devuélveme SOLO un JSON válido, sin comentarios, con esta forma:

{
  "businessName": "texto, máx. 120",
  "businessDescription": "texto, máx. 500 (opcional)",
  "logoIconUrl": "https://... (opcional)",
  "whatsappNumber": "solo dígitos con indicativo, ej. 573001234567 (opcional)",
  "socialNetworks": [{ "network": "instagram", "url": "https://..." }],
  "stackColors": { "primary": "#RRGGBB", "emphasis": "#RRGGBB", "text": "#RRGGBB", "background": "#RRGGBB" },
  "displayMode": "segments | catalog | feed | mix (opcional, por defecto segments)",
  "segments": [ ...bloques en el orden en que se ven... ],
  "products": [ ...productos de la tienda (solo con catalog o mix)... ]
}

Cómo se ve la página según displayMode:
- segments: solo bloques. Es el más completo.
- catalog: hasta 2 bloques (solo botones o banners pequeños v1, v2, v3 u
  v8) y debajo la tienda con todos los productos de "products".
- feed: hasta 2 bloques de botones o banners pequeños, sin tienda.
- mix: dos pestañas, Inicio (los bloques) y Tienda (los productos).
Si el negocio vende varios productos, usa catalog o mix.

Cada producto de "products" (máximo 50):
{ "name": "máx. 120", "price": 50000, "priceOffer": 45000, "url": "https://... (opcional)", "imageUrl": "https://..." }

Redes permitidas: instagram, tiktok, facebook, whatsapp, youtube, x,
linkedin, twitch, pinterest, threads.

Bloques permitidos (no inventes otros, no agregues campos):

1. Banner (fotos grandes, arriba de todo):
   { "type": "plain_banner", "style": "v1" a "v12", "links": [{ "title": "máx. 120", "url": "https://... (opcional)", "imageUrl": "https://..." }] }
2. Productos (carrusel con foto y precio):
   { "type": "plain_product", "style": "v1" a "v5", "products": [{ "name": "máx. 120", "price": 50000, "priceOffer": 45000, "url": "https://... (opcional)", "imageUrl": "https://..." }] }
   Máximo 12 productos por bloque. priceOffer es opcional.
3. Botones / enlaces:
   { "type": "plain_link", "style": "block" o "grid", "links": [{ "title": "máx. 120", "url": "https://...", "imageUrl": "https://... (opcional)" }] }
4. Texto:
   { "type": "plain_text", "style": "titleText" | "titleCentered" | "titleImage", "title": "máx. 200", "text": "máx. 2000", "imageUrl": "https://... (solo con titleImage)" }
5. Testimonios:
   { "type": "plain_testimonials", "style": "carousel", "items": [{ "name": "máx. 120", "quote": "máx. 500", "imageUrl": "https://... (opcional)" }] }
6. Buscador:
   { "type": "search", "style": "1", "title": "máx. 200 (opcional)", "placeholder": "máx. 120 (opcional)" }
7. Separador o espacio:
   { "type": "divider", "style": "line" o "space", "size": "sm" | "md" | "lg" }
8. Video o publicación de YouTube, TikTok o Instagram:
   { "type": "media", "style": "embed", "mediaType": "youtube" | "tiktok" | "instagram", "displayMode": "single", "link": "https://..." }
9. Texto con formato (markdown):
   { "type": "markdown", "content": "..." }

Reglas:
- Todas las URLs empiezan por https://.
- Máximo 20 bloques y 20 elementos por bloque.
- El buscador solo va con segments o mix.
- No inventes testimonios: si no te doy ninguno, no pongas ese bloque.
- Orden recomendado: banner, productos, botones para pedir por WhatsApp.
- Textos cortos, en español de Colombia, tuteando al cliente.

Mi negocio es:
````

¿Algo no funcionó? Pega el código en
[tucatalogo.co/arma-tu-catalogo](https://tucatalogo.co/arma-tu-catalogo):
te marca en qué línea está el error para que se lo pidas corregir a la IA.
