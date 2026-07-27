# Proceso de lanzamiento

1. Actualizar versión en `package.json`, manifiesto, runtime y build-info.
2. Ejecutar `npm run verify`.
3. Construir `apps/opera-sidebar/dist`.
4. Copiar el build a `release/GX-Pets-Opera-GX-vX.Y.Z/`.
5. Crear ZIP de la extensión y checksum SHA-256.
6. Revisar licencias y ausencia de recursos prohibidos.
7. Crear tag `vX.Y.Z` y GitHub Release.
8. Adjuntar ZIP, checksum y notas de lanzamiento.

No se promueve una versión con fallos de sprites, guardado, migración o bloqueo del hilo principal.
