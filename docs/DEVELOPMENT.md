# Desarrollo

## Requisitos

- Node.js 22 o LTS compatible.
- npm.
- Opera GX para validación manual del panel.

## Comandos

```bash
npm install             # instala TypeScript
npm test                # compila y ejecuta todas las pruebas
npm run build:opera     # crea la extensión en apps/opera-sidebar/dist
npm run soak            # simulación prolongada determinista
npm run audit:visual    # valida GIF, PNG y dimensiones
npm run audit:package   # valida manifiesto, IDs y contenido del paquete
npm run verify          # ejecuta la validación completa
```

## Convenciones

- TypeScript estricto en el motor.
- JavaScript sin dependencias externas en el adaptador de Opera.
- GIF originales no se recomprimen durante el build.
- Los cambios de UI deben funcionar en paneles estrechos.
- La lógica de navegador no debe entrar en `src/engine`.
