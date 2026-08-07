# Desarrollo y compilación

## Requisitos

- Node.js 22 o una versión LTS compatible.
- npm.
- Opera GX para la prueba final de la extensión.
- Un servidor HTTPS para probar la instalación real en iPhone.

## Instalación

```bash
git clone https://github.com/Luics415/GX-Pets-ARMY-Edition.git
cd GX-Pets-ARMY-Edition
npm install
```

`package-lock.json` se versiona para asegurar instalaciones reproducibles.

## Estructura

```text
apps/opera-sidebar/src/   fuente compartida de extensión y PWA
src/                      motor TypeScript y sistemas de producto
test/                     pruebas de Node y contratos estáticos de UI
scripts/                  build, auditorías y simulación prolongada
docs/                     documentación de uso e ingeniería
licenses/                 licencias de terceros
```

`dist/` y `apps/opera-sidebar/dist/` son productos generados y no se versionan.

## Comandos

| Comando | Resultado |
|---|---|
| `npm test` | Compila el motor y ejecuta todas las pruebas. |
| `npm run build:opera` | Genera la extensión/PWA estática en `apps/opera-sidebar/dist`. |
| `npm run build:pwa` | Alias explícito del build compartido. |
| `npm run soak` | Ejecuta una simulación determinista prolongada. |
| `npm run audit:visual` | Verifica sprites, overlays y dimensiones. |
| `npm run audit:package` | Audita manifiesto, permisos y contenido. |
| `npm run audit:docs` | Comprueba documentos públicos obligatorios. |
| `npm run verify` | Ejecuta toda la puerta de calidad. |

## Flujo de trabajo

1. Edita el motor en `src/` o la experiencia en `apps/opera-sidebar/src/`.
2. Añade o ajusta pruebas.
3. Ejecuta `npm test` durante el desarrollo.
4. Ejecuta `npm run build:opera` y carga `apps/opera-sidebar/dist` en Opera.
5. Sirve esa carpeta por localhost para comprobar la PWA.
6. Antes de publicar ejecuta `npm run verify`.

Para revisar un fondo y una estación sin alterar el progreso, usa el modo de previsualización local:

```text
sidebar.html?debug&previewScene=forest&previewSeason=winter&previewDay=day&previewWeather=clear
```

Valores válidos: las siete claves de escena; `spring`, `summer`, `autumn`, `winter`; `dawn`, `day`, `dusk`, `night`; y los climas manuales existentes. Estos parámetros solo afectan la representación visual de esa pestaña.

## Convenciones

- TypeScript estricto en el motor.
- JavaScript sin dependencias de runtime en el adaptador.
- Catálogos inmutables para escenas, tienda, música y eventos.
- IDs persistentes nunca se renombran sin migración.
- Los assets pixel art no se suavizan al escalar.
- La UI debe funcionar desde 240 px de ancho y con teclado.
- Toda función nueva debe degradarse sin romper el motor.

## Añadir una escena

1. Agrega el artículo `scene-*` al catálogo de tienda.
2. Registra nombre y perfil en `SCENE_LABELS`.
3. Añade su disco ambiental a `SCENE_MUSIC_MAP` y `MUSIC_TRACKS`.
4. Implementa el árbol visual en HTML/CSS.
5. Actualiza inventario, pruebas de escenarios y documentación.

## Añadir un disco privado

1. Agrega clave y nombre en `MUSIC_LABELS`.
2. Registra el item `music-*` de la tienda.
3. Agrega archivo esperado en `SONG_TRACK_FILES`.
4. Añade arte PNG en `assets/discs/unlockable/`.
5. Añade alias de importación en `privateMusicKeyForFile`.
6. Mantén el archivo musical fuera de Git.

## Estado y migraciones

El estado se guarda bajo `gxPetsPrototypeStateV1`; el nombre histórico se conserva para no perder progresos. Al cambiar el esquema, aumenta la versión del producto, implementa migración tolerante y prueba estados anteriores antes de guardar el nuevo formato.
