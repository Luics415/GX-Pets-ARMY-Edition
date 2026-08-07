# Arquitectura

GX-Pets-ARMY-Edition comparte un motor entre dos superficies: la extensión lateral de Opera GX y una PWA instalable. La UI no contiene la lógica de comportamiento de las mascotas.

```mermaid
flowchart LR
    Catalog[Catálogos y estado] --> Engine[Motor TypeScript]
    Engine --> Snapshot[Snapshots]
    Snapshot --> Renderer[Renderer DOM + GIF]
    Renderer --> UI[HTML, CSS y JavaScript]
    UI --> Opera[APIs de Opera GX]
    UI --> PWA[Service Worker y Web App Manifest]
    UI --> Storage[Progreso local]
    UI --> Vault[IndexedDB: audio privado]
```

## Motor

`src/engine`, `src/pet`, `src/behavior` y `src/species` son independientes del DOM y de Opera. El motor mantiene mascotas, estados, objetivos virtuales y eventos; cada actualización produce datos que el renderer puede dibujar.

Los sistemas de producto viven en módulos separados: progresión, tienda, colección, cuidados, relaciones, misiones, entorno y clima. El estado de producto actual usa el esquema `version: 7` y conserva migración desde las versiones 1–7.

## Aplicación

`apps/opera-sidebar/src/sidebar.js` es el adaptador principal. Se encarga de:

- enlazar controles, renderer y motor;
- persistir progreso con `chrome.storage.local` en Opera o `localStorage` en web;
- aplicar escenas, clima, eventos, música y rendimiento adaptativo;
- pedir permisos opcionales para pestañas y clima real;
- mantener diagnósticos y recuperación del motor.

`background.js` contiene la integración de ciclo de vida y pestañas. No se ejecuta en la PWA.

## Música

Existe un solo elemento `HTMLAudioElement`, requisito importante para Safari móvil. Las siete pistas ambientales se sirven como assets del proyecto. Las pistas privadas se guardan como `Blob` en IndexedDB y se reproducen mediante URL de objeto; nunca entran en el estado serializado ni en Cache Storage.

La bóveda usa la base `gx-pets-army-private-music`, almacén `tracks`, versión 1. Los registros contienen clave de disco, nombre, tipo MIME, tamaño, fecha y blob. Al iniciar se reconstruyen las URL temporales y al borrar se revocan.

## PWA y modo sin conexión

`web-app-manifest.json` declara la experiencia standalone. `service-worker.js` precarga el shell y usa cache-first para assets del mismo origen. Excluye explícitamente `assets/audio/unlockable/`: la música privada pertenece a IndexedDB y no al caché público.

El registro del service worker está desactivado dentro de la extensión y se permite únicamente bajo HTTPS o localhost.

## Entorno, estaciones y clima

La escena publica `data-scene`, `data-season`, `data-day-phase` y `data-weather` como contratos visuales independientes. La estación se construye con paleta, geometría específica del fondo y dos capas `.season-atmosphere`; el clima conserva sus capas `.weather-fx` y adaptaciones de superficie.

Esta separación impide que un cambio de estación altere el proveedor de clima o que una condición temporal reemplace la dirección de arte. Los interiores recortan ambos fenómenos al exterior de la ventana. Consulta [Estaciones y clima](SEASONS_AND_WEATHER.md) para la matriz completa y los parámetros de previsualización.

## Seguridad y privacidad

- Sin servidor propio, cuenta ni telemetría.
- Permiso obligatorio de extensión: almacenamiento.
- Pestañas y clima real: permisos opcionales.
- Música importada: dispositivo y origen actuales.
- Ningún archivo privado forma parte del backup JSON del progreso.

## Rendimiento

El bucle visual mide tiempos de frame y reduce efectos costosos cuando detecta presión sostenida. `prefers-reduced-motion` y el ajuste manual detienen animaciones ambientales sin detener el comportamiento de los pets. Al ocultar el panel, el bucle puede pausarse y guardar el estado.
