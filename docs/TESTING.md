# Pruebas y criterios de aceptación

## Puerta automatizada

```bash
npm run verify
```

La verificación completa compila TypeScript, ejecuta las pruebas unitarias y de contrato, audita documentación y assets, corre la simulación prolongada y revisa el paquete final.

Las áreas cubiertas incluyen:

- grafos de comportamiento, estados y game loop;
- serialización, restauración y migraciones 1–7;
- especies, colores, GIF y cosméticos;
- cuidados, relaciones, economía, misiones y logros;
- tienda, inventario, escenas, clima y eventos;
- sistema estacional 2.0, matriz de siete fondos e invierno del Bosque encantado;
- accesibilidad de overlays y panel estrecho;
- manifiesto de Opera, PWA, service worker y bóveda IndexedDB;
- regresiones visuales conocidas.

## Validación manual en Opera GX

1. Cargar `apps/opera-sidebar/dist` sin errores.
2. Abrir, ocultar y reabrir el panel.
3. Probar 1–4 mascotas y todas las especies.
4. Comprar, equipar y retirar sombreros y accesorios de mano.
5. Cambiar los siete fondos y confirmar su pista ambiental.
6. Recorrer las cuatro estaciones en cada fondo y verificar que el clima se mantenga independiente.
7. Confirmar que los interiores limitan clima y partículas exteriores a sus ventanas.
8. Confirmar que tienda e inventario están separados.
9. Participar en un evento y verificar una sola recompensa.
10. Cerrar Opera, reabrir y comprobar restauración.
11. Revisar diagnósticos y ausencia de crecimiento continuo de memoria.

## Validación manual en iPhone

1. Abrir la URL por HTTPS en Safari.
2. Añadir la app a pantalla de inicio y confirmar modo standalone.
3. Abrir sin conexión después de una carga completa.
4. Importar una pista con nombre válido y otra desconocida.
5. Confirmar el contador, el estado del disco y reproducción después de un toque.
6. Cerrar la app, reabrir y confirmar que el blob sigue disponible.
7. Sustituir la misma canción y confirmar que se reproduce la nueva copia.
8. Vaciar la bóveda y confirmar que progreso y discos permanecen.
9. Verificar orientación vertical, áreas seguras y ancho de 320–430 px.

## Criterios de rechazo

No se publica si hay pérdida de progreso, audio privado dentro del paquete público, permisos obligatorios adicionales, archivos musicales rastreados por Git, errores de consola al iniciar, contenido cortado en móvil o fallos en cualquier paso de `npm run verify`.
