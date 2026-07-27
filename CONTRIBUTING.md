# Contribuir a GX Pets

Gracias por ayudar a mantener GX Pets estable y agradable.

## Principios

1. La estabilidad tiene prioridad sobre la cantidad de funciones.
2. Motor, renderer y adaptador de navegador deben permanecer desacoplados.
3. No se modifican sprites de terceros sin confirmar su licencia.
4. Cada regresión real debe producir una prueba automatizada cuando sea posible.
5. Los cambios visuales no deben ocultar funciones en equipos modestos.

## Flujo recomendado

```bash
npm install
npm test
npm run build:opera
npm run verify
```

Antes de abrir un pull request:

- describe el problema y el comportamiento esperado;
- añade o actualiza pruebas;
- confirma que no se incluyeron `node_modules`, archivos temporales ni recursos sin licencia;
- prueba la extensión en Opera GX cuando el cambio afecte UI, assets o APIs del navegador;
- actualiza documentación y changelog cuando corresponda.

## Reportes de errores

Incluye versión, pasos de reproducción, número de mascotas, escenario y diagnóstico externo. Revisa [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md). Evita publicar datos que no desees compartir.

## Nuevas especies o recursos

No adjuntes assets cuyo derecho de redistribución no esté claro. Un enlace de compra o una captura no constituye permiso de redistribución.
