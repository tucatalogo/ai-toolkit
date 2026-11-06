# ai-toolkit

Skills de Claude para Tu Catálogo (claude.ai, Claude Design, Claude Code).

## Skills

### `tucatalogo-bloques`

Para que Claude diseñe páginas que **sí se pueden montar** con el editor de
bloques de Tu Catálogo, en vez de diseños libres imposibles de construir.

```
tucatalogo-bloques/
├── SKILL.md                ← reglas duras y formato de entrega
└── references/
    ├── catalogo.md         ← cada bloque con ejemplo, boceto y HTML; colores; equivalencias
    ├── banners.md          ← los 12 estilos de banner, uno por uno
    └── ejemplo.md          ← una propuesta completa terminada (modelo de entrega)
```

La skill la lee una IA **sin acceso al código**: los archivos de la skill
explican todo en lenguaje simple, con ejemplos y bocetos, y sin rutas ni
nombres internos. Las fuentes de verdad quedan solo aquí, para quien
mantiene:

| Archivo | Fuente de verdad |
|---|---|
| `references/catalogo.md` | editor `portal/src/components/editor/AddSegmentModal.vue`, modelo `backend/src/contexts/catalog/segments/models/segment.model.ts`, colores `catalog/src/composables/use-stack-colors.ts` |
| `references/catalogo.md` (tarjetas de producto, texto, testimonios) | `catalog/src/components/catalog/product-sliders/`, `text-segment/`, `TestimonialsSegment.vue`, `components/layout/HeaderProfile.vue` |
| `references/banners.md` | render `catalog/src/components/catalog/sliders/`, nombres y niveles `portal/src/components/catalog/sliders/index.js` |

Cuando un bloque necesite más detalle que una línea en `catalogo.md`, va en
su propio archivo de `references/` (como `banners.md`) y `catalogo.md` apunta
a él.

## Empaquetar e instalar

Requiere Node (versión en `.nvmrc`).

```bash
nvm use
npm install
npm run zip                          # todas las skills → dist/<skill>.zip
npm run zip -- tucatalogo-bloques    # solo una
npm run check                        # solo validar, sin generar el zip
```

`npm run zip` corre `check` antes. Ese paso valida que el `name` del
frontmatter de `SKILL.md` sea igual al nombre de la carpeta, que tenga
`description`, y que todo `references/<archivo>.md` mencionado exista.

Para instalar: sube `dist/<skill>.zip` en claude.ai → Ajustes → Capacidades
→ Skills (reemplaza la versión anterior).

## Mantenimiento

- Cuando se agregue o cambie un bloque o un estilo en el editor, actualiza
  la referencia que corresponda **en el mismo cambio**, corre `npm run zip`
  y vuelve a subir el `.zip`.
- Una skill nueva es otra carpeta de primer nivel con su `SKILL.md`; los
  scripts la detectan solos.
