# Hito 01 — Motor headless

## Terminado

- Separación completa respecto a la API `vscode.*`.
- Sustitución de elementos HTML internos por snapshots abstractos.
- Sustitución de `resolveState()` por `StateRegistry`.
- Sustitución conceptual de `SequenceTree` por `BehaviorGraph` ponderado.
- Importación de 26 especies.
- Persistencia y restauración de estado.
- Pruebas de todas las especies.

## A propósito no incluido

- Sprites o archivos de medios.
- Renderer DOM/Pixi.
- Manifest de Opera GX.
- Configuración visual de la barra lateral.
- Clima, hambre, energía o ciclo día/noche como mecánicas activas.

El grafo ya acepta condiciones y el mundo ya contiene la hora, pero esas mecánicas no se activaron para no alterar todavía el comportamiento original.

## Criterio de salida

El hito se considera aprobado cuando:

- TypeScript compila en modo estricto.
- Todas las pruebas pasan.
- Todas las especies pueden simularse sin estados o transiciones inválidos.
- El motor no importa APIs de VS Code ni manipula el DOM.
