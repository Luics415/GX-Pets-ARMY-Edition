# Arquitectura

GX Pets separa el comportamiento del entorno de ejecución.

```mermaid
flowchart LR
    A[Catálogo de especies] --> B[GX Engine]
    C[BehaviorGraph] --> B
    D[StateRegistry] --> B
    B --> E[Snapshots]
    E --> F[DomGifRenderer]
    F --> G[Opera GX Sidebar]
    H[Storage / Tabs / Weather] --> G
```

## Capas

### Motor

`src/engine`, `src/pet`, `src/behavior` y `src/species` no dependen de Opera ni del DOM. El motor actualiza mascotas y produce snapshots.

### Renderer

`DomGifRenderer` consume snapshots, conserva la cadencia original de GIF, evita reiniciar recursos innecesariamente y mantiene densidad de píxel constante. Los sombreros se resuelven como capas independientes.

### Producto

`progression`, `shop`, `collection`, `social`, `environment` y `weather` contienen sistemas reutilizables y persistibles.

### Adaptador Opera GX

`apps/opera-sidebar/src` conecta UI, APIs de extensión, almacenamiento, permisos opcionales, pestañas, diagnóstico y ambiente visual.

## Persistencia

El estado de producto actual es `version: 7`. El importador admite estados 1–7. Los estados temporales de interacción no se persisten.

## Principios

- datos de especie en lugar de subclases;
- estados registrados en lugar de un switch central;
- targets virtuales separados de juguetes;
- degradación visual sin degradación funcional;
- recuperación y diagnóstico fuera del panel.
