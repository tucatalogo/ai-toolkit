# ai-toolkit

Skill para que Claude (claude.ai, Claude Design, Claude Code) diseñe páginas
que **sí se pueden montar** con el editor de bloques de Tu Catálogo, en vez
de diseños libres imposibles de construir.

- `bloques/SKILL.md`: reglas y formato de entrega.
- `bloques/references/bloques.md`: catálogo de bloques, estilos,
  campos y equivalencias. Se mantiene a mano contra el código del editor
  (`portal/src/components/editor/AddSegmentModal.vue`) y el modelo
  (`backend/src/contexts/catalog/segments/models/segment.model.ts`).

## Instalar en claude.ai

Comprime la carpeta `bloques/` en un .zip y súbela en
Ajustes → Capacidades → Skills.

```bash
zip -r bloques.zip bloques
```

## Mantenimiento

Cuando se agregue un bloque o un estilo en el editor, actualiza
`references/bloques.md` en el mismo cambio y vuelve a subir el .zip.
