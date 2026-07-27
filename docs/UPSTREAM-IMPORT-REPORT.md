# Informe histórico de importación desde vscode-pets

> Documento histórico del inicio del proyecto. Las cifras describen la importación original, no el catálogo visual público de 1.0.

Fuente auditada: repositorio proporcionado `vscode-pets`, versión declarada `1.36.0`.

## Datos importados

- 26 especies.
- 73 opciones especie/color.
- 22 colores únicos.
- 1,047 nombres.
- 205 nodos de comportamiento.
- 482 entradas de transición antes de agrupar repeticiones como pesos.
- Velocidades base de las 26 especies.
- Estados iniciales y directorios lógicos de assets.

## Dependencias eliminadas

El código de `src/` de GX Pets no importa `vscode`, no utiliza `acquireVsCodeApi()`, no crea `HTMLImageElement` o `HTMLDivElement` y no accede a `document`.

## Compatibilidad preservada

- Nombres de estados.
- Etiquetas de animación GIF.
- Duraciones originales expresadas en ticks de 100 ms.
- Velocidades originales, incluida la variación aleatoria de ±30%.
- Duplicados de transición interpretados como probabilidad, como en caballo y otras especies.
- Restauración del estado interrumpido después de `swipe`.
- Persecución de pelota y amigos.
- Mecánica especial de ascenso de la ardilla en forma de perfil, no subclase.

## Pendiente de compatibilidad total

- Frases especiales condicionadas por nombre o color.
- Emojis especiales del caballo y el esqueleto.
- Burbujas particulares de `swipe` para caballo, esqueleto y ardilla.
- Efectos visuales, temas y pelota renderizada.
- Verificación individual de licencias de cada asset.

Estos puntos no bloquean el motor headless, pero deberán resolverse antes de afirmar paridad visual y de personalidad completa.
