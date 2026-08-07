# Proceso de lanzamiento

## Fuente única

Opera GX y PWA se construyen desde `apps/opera-sidebar/src`. La edición privada para Azlynn se duplica desde una etiqueta pública estable; no mantiene una bifurcación manual del motor.

## Versión pública

1. Actualizar `VERSION`, `package.json`, `manifest.json`, runtime, caché PWA y build-info.
2. Ejecutar `npm install --package-lock-only` si cambió el manifiesto npm.
3. Confirmar que `git ls-files` no muestra MP3 privados.
4. Ejecutar `npm run verify`.
5. Ejecutar `npm run build:opera`.
6. Probar manualmente la extensión y la PWA.
7. Crear ZIP a partir de `apps/opera-sidebar/dist`, excluyendo `assets/audio/unlockable/`.
8. Generar SHA-256 y notas de lanzamiento.
9. Etiquetar `v2.0.0` y publicar el release en GitHub.

## Publicación web

La PWA requiere HTTPS y debe servirse desde la raíz construida. El servidor debe entregar JSON con un tipo MIME válido y permitir registrar `service-worker.js` dentro del mismo scope. No se configura caché permanente sobre el service worker; él controla su propia versión.

## Edición privada para Azlynn

1. Crear un repositorio privado vacío, por ejemplo `GX-Pets-ARMY-Edition-Azlynn`.
2. Duplicar la etiqueta pública aprobada, conservando historial y licencias.
3. Personalizar solo nombre visible, dedicatoria, icono o configuración autorizada.
4. Mantener la música fuera del repositorio.
5. Publicar la PWA privada mediante un host HTTPS con control de acceso.
6. Importar las canciones desde Archivos en el iPhone de Azlynn.

Un repositorio privado y un despliegue web privado son controles distintos. La edición personal debe usar ambos si el sitio no debe ser accesible públicamente.

## Rollback

El código se revierte desplegando el build de la etiqueta estable anterior. El esquema de progreso no debe reducirse; cualquier release que cambie persistencia necesita migración hacia delante y lectura tolerante de estados anteriores.
