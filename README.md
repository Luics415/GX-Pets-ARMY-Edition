# GX Pets 1.0.0

**Mascotas animadas para la barra lateral de Opera GX.**

GX Pets convierte la barra lateral del navegador en un pequeño mundo persistente: mascotas con personalidad, escenarios reactivos, juguetes físicos, cuidados, misiones, logros, colección, clima y herramientas de diagnóstico diseñadas para conservar la estabilidad.

![Escenarios de GX Pets](docs/assets/scenarios-v0.12.png)

> GX Pets es un proyecto comunitario independiente. No es un producto oficial de Opera, Opera GX, Microsoft, VS Code, OpenAI ni de los autores de `vscode-pets`.

## Estado del proyecto

**Versión estable:** `1.0.0`  
**Plataforma objetivo:** Opera GX de escritorio  
**Manifiesto:** MV2 con `sidebar_action`  
**Permiso obligatorio:** `storage`

La versión 1.0 nace de una cadena extensa de prototipos, pruebas reales y retrocesos deliberados. El historial completo, incluidos los experimentos que no llegaron al producto final, se encuentra en [CHANGELOG.md](CHANGELOG.md) y [docs/history/README.md](docs/history/README.md).

## Funciones principales

- Nueve especies visuales aprobadas: perro, Clippy, ninfa, cangrejo, Mod, Rocky, patito de goma, serpiente y Zappy.
- Seis variantes de color para el cangrejo y sombreros calibrados para perro y cangrejo.
- Varias mascotas simultáneas con nombres, personalidad, estadísticas, amistades e interacciones sociales.
- Cursor persistente, reacciones a pestañas y notificaciones, y juguetes con física independiente.
- Cuidados, misiones diarias, logros, monedas GX, tienda y colección.
- Cinco escenarios con hora, estación, clima y perfiles coherentes de interior o exterior.
- Clima real opcional por ciudad, sin GPS.
- Rendimiento adaptativo, movimiento reducido, contraste reforzado y escalado de interfaz.
- Guardado por cambios, exportación, importación, checksum, respaldo de seguridad y recuperación.
- Diagnóstico externo accesible incluso cuando el panel lateral no responde.

<img width="304" height="988" alt="image" src="https://github.com/user-attachments/assets/ff26c25c-b8f3-4238-b6f3-4336e39332d9" />


## Instalación rápida

1. Descarga [`release/GX-Pets-Opera-GX-v1.0.0.zip`](release/GX-Pets-Opera-GX-v1.0.0.zip).
2. Abre `opera://extensions`.
3. Activa **Modo de desarrollador**.
4. Pulsa **Cargar extensión sin empaquetar**.
5. Selecciona la carpeta extraída.
6. Añade GX Pets a la barra lateral de Opera GX.

Consulta [docs/INSTALLATION.md](docs/INSTALLATION.md) para actualización, respaldos y resolución de problemas.

## Estructura del repositorio

```text
GX Pets/
├── apps/opera-sidebar/    Extensión y adaptador para Opera GX
├── src/                   Motor desacoplado de navegador y renderer
├── test/                  Pruebas del motor, UI, assets y regresiones
├── scripts/               Build, auditoría y simulación prolongada
├── docs/                  Guías, arquitectura e historial completo
├── release/               Extensión compilada lista para cargar
├── examples/              Ejemplo headless
└── .github/               CI y plantillas de colaboración
```

## Desarrollo

Requisitos: Node.js 22 o una versión LTS compatible y npm.

```bash
npm install
npm test
npm run build:opera
npm run verify
```

El build final queda en `apps/opera-sidebar/dist/`.

Más información:

- [Guía de desarrollo](docs/DEVELOPMENT.md)
- [Arquitectura](docs/ARCHITECTURE.md)
- [Pruebas y auditorías](docs/TESTING.md)
- [Proceso de publicación](docs/RELEASE_PROCESS.md)

## Privacidad

GX Pets guarda el progreso en el perfil local de Opera. No incorpora analítica, no solicita GPS y no vende ni transmite el estado de las mascotas. El permiso de pestañas y los orígenes de Open-Meteo son opcionales.

Consulta [PRIVACY.md](PRIVACY.md).

## Licencias

El código propio de GX Pets se distribuye bajo licencia MIT. Los sprites y otros recursos poseen licencias y atribuciones independientes. Consulta:

- [LICENSE](LICENSE)
- [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)
- [docs/ASSETS_AND_LICENSING.md](docs/ASSETS_AND_LICENSING.md)

## Créditos

Creado y pulido con la participación de **Luics415**, **Sharol** y **ChatGPT-5.6 (GPT-5.6 Thinking, OpenAI)**, además de los autores y colaboradores de los recursos de terceros debidamente acreditados. 

Consulta [CREDITS.md](CREDITS.md) para el reconocimiento completo.
