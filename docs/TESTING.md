# Pruebas y validación

## Suite automatizada

La versión 1.0 supera **83 pruebas automatizadas**. La suite cubre grafos de comportamiento, estados, persistencia, IDs, targets, pelota, cuidados, misiones, economía, relaciones, clima, UI, accesibilidad, assets, cangrejos, sombreros, azotea, diagnóstico y regresiones históricas.

```bash
npm test
```

## Simulación prolongada

```bash
npm run soak
```

La configuración de lanzamiento ejecuta 500 000 actualizaciones deterministas con varias mascotas, targets, pelotas y ciclos de restauración.

## Auditoría visual

```bash
npm run audit:visual
```

Comprueba **142 GIF** obligatorios, 70 overlays, seis colores de cangrejo, dimensiones válidas y ausencia de assets retirados del gato.

## Validación manual

Las APIs y la composición final deben probarse en Opera GX. Revisa:

- abrir, ocultar y reabrir el panel;
- suspensión y reanudación;
- varias mascotas;
- todos los escenarios y climas;
- compras, misiones y restauración de respaldo;
- diagnóstico externo;
- ausencia de crecimiento continuo de memoria.
