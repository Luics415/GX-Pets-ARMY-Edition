<div align="center">

# GX-Pets-ARMY-Edition

### Mascotas virtuales en pixel art para Opera GX y iPhone

Una experiencia local, instalable y sin telemetría que combina cuidados, progreso,
escenarios vivos, música y eventos comunitarios en una edición violeta original.

[![Versión](https://img.shields.io/badge/versión-2.0.0-8b5cf6?style=flat-square)](VERSION)
[![CI](https://github.com/Luics415/GX-Pets-ARMY-Edition/actions/workflows/ci.yml/badge.svg)](https://github.com/Luics415/GX-Pets-ARMY-Edition/actions/workflows/ci.yml)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6?style=flat-square&logo=typescript&logoColor=white)](package.json)
[![Licencia MIT](https://img.shields.io/badge/código-MIT-22c55e?style=flat-square)](LICENSE)
[![Sin telemetría](https://img.shields.io/badge/telemetría-ninguna-0f172a?style=flat-square)](PRIVACY.md)

[Instalación](docs/INSTALLATION.md) · [Guía de uso](docs/USER_GUIDE.md) · [Documentación técnica](docs/INDEX.md) · [English](README_EN.md)

</div>

> [!NOTE]
> GX-Pets-ARMY-Edition es un proyecto independiente con diseños originales en pixel art. No está afiliado, patrocinado ni respaldado por artistas, sellos, clubes de fans o marcas de terceros.

## Descripción

GX Pets 2.0 conserva el motor de mascotas, cuidados, progreso, tienda, inventario y misiones de la versión 1.0. Sobre esa base incorpora siete escenarios con dirección de arte propia, cuatro estaciones renovadas, eventos comunitarios, accesorios luminosos de mano y un sistema musical que funciona tanto en Opera GX como en una PWA instalable.

El proyecto está dedicado a Azlynn.

## Funcionalidades

| Área | Implementación en 2.0 |
| --- | --- |
| Mascotas | 9 especies visuales, hasta 4 mascotas y comportamiento persistente |
| Escenarios | Parque, azotea, bosque, dos habitaciones, estadio vivo y Ciudad GX |
| Estaciones | Primavera, verano, otoño e invierno con identidad visual específica por fondo |
| Ambiente | Clima local sin conexión y clima real opcional por ciudad |
| Comunidad | 14 eventos rotativos, recompensas y noches temáticas |
| Colección | Tienda e inventario separados, discos y cosméticos equipables |
| Música | 7 pistas ambientales, 10 discos desbloqueables y una pista privada flexible: 11 canciones personales |
| Plataformas | Extensión lateral de Opera GX y PWA instalable en iPhone |
| Accesibilidad | Movimiento reducido, intensidad visual y rendimiento adaptativo |
| Privacidad | Progreso y audio privado almacenados únicamente en el dispositivo |

## Escenarios vivos

El sistema estacional 2.0 no sustituye al clima: ambos sistemas se combinan. Una tarde de otoño puede tener lluvia y una mañana de invierno puede estar despejada. Cada fondo traduce la estación a su propio lenguaje visual:

- primavera con brotes, flores, pétalos y luz fresca;
- verano con vegetación densa, reflejos cálidos y partículas luminosas;
- otoño con hojas, tonos ámbar y superficies más secas;
- invierno con paleta fría, escarcha y nieve acumulada en exteriores.

El Bosque encantado incluye cuatro ecosistemas completos, entre ellos un invierno que conserva la silueta de sus copas en blanco, con troncos helados, vegetación dormida y suelo cubierto de nieve. La matriz completa está documentada en [Estaciones y clima](docs/SEASONS_AND_WEATHER.md).

## Instalación rápida

### Opera GX

Requisitos: Node.js 20 o posterior y Opera GX actualizado.

```bash
git clone https://github.com/Luics415/GX-Pets-ARMY-Edition.git
cd GX-Pets-ARMY-Edition
npm ci
npm run build:opera
```

Después:

1. Abre `opera://extensions`.
2. Activa **Modo desarrollador**.
3. Selecciona **Cargar sin empaquetar**.
4. Elige `apps/opera-sidebar/dist`.

Consulta la [guía de instalación](docs/INSTALLATION.md) si necesitas actualizar una instalación anterior o resolver un error de carga.

### iPhone

La PWA requiere una publicación HTTPS. Abre la URL en Safari y usa **Compartir → Añadir a pantalla de inicio**. La aplicación conserva el progreso y las canciones importadas en ese dispositivo.

La integración con pestañas y notificaciones de Opera solo está disponible dentro de la extensión. La estrategia de audio privado está explicada en [Música privada e iPhone](docs/MUSIC_AND_IOS.md).

## Arquitectura

```mermaid
flowchart LR
    Core[Motor TypeScript] --> State[Estado versionado]
    State --> Renderer[Renderer DOM y GIF]
    Renderer --> Sidebar[Opera GX Sidebar]
    Renderer --> PWA[PWA instalable]
    Sidebar --> OperaStorage[chrome.storage.local]
    PWA --> WebStorage[localStorage]
    PWA --> Vault[IndexedDB · audio privado]
```

- El motor no depende del DOM ni de las API del navegador.
- La interfaz usa HTML, CSS y JavaScript sin framework de producción.
- El mismo código visual alimenta la extensión y la PWA.
- El service worker almacena el shell, pero excluye la música privada.
- El estado admite migraciones y respaldos con comprobación de integridad.

Consulta [Arquitectura](docs/ARCHITECTURE.md) para conocer límites, persistencia, flujo de datos y decisiones de diseño.

## Desarrollo y calidad

```bash
npm ci
npm test
npm run build:opera
npm run verify
```

`npm run verify` es la puerta de publicación: compila TypeScript, ejecuta las pruebas de motor y contratos visuales, audita documentación y assets, realiza una simulación prolongada y revisa el paquete final.

Las vistas estacionales pueden probarse sin modificar el progreso con parámetros de previsualización documentados en [Desarrollo](docs/DEVELOPMENT.md).

## Música, assets y licencias

El repositorio público solo incluye audio original o expresamente permitido para distribución. No contiene grabaciones comerciales. Los diez discos desbloqueables y la pista personal número 11 pueden vincularse a archivos que la persona usuaria tenga derecho a usar:

- en Opera GX, como archivos locales excluidos de Git;
- en iPhone, mediante importación desde **Archivos** a una bóveda IndexedDB local.

El código propio se publica bajo la licencia [MIT](LICENSE). Los recursos heredados conservan sus atribuciones y condiciones en [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md), [CREDITS.md](CREDITS.md) y `licenses/`.

## Documentación

| Documento | Propósito |
| --- | --- |
| [Índice técnico](docs/INDEX.md) | Navegación completa de documentación |
| [Instalación](docs/INSTALLATION.md) | Opera GX, PWA y actualizaciones |
| [Arquitectura](docs/ARCHITECTURE.md) | Componentes, datos, persistencia y seguridad |
| [Estaciones y clima](docs/SEASONS_AND_WEATHER.md) | Dirección de arte, capas y matriz de fondos |
| [Desarrollo](docs/DEVELOPMENT.md) | Entorno local, build y previsualización |
| [Pruebas](docs/TESTING.md) | Cobertura y criterios de aceptación |
| [Proceso de lanzamiento](docs/RELEASE_PROCESS.md) | Puertas técnicas y publicación |
| [Privacidad](PRIVACY.md) | Datos almacenados y permisos |

## Estado del proyecto

La rama de desarrollo de 2.0 se considera candidata a publicación cuando `npm run verify` finaliza sin errores y la revisión manual de Opera GX y PWA está completa. Consulta [CHANGELOG.md](CHANGELOG.md) para el historial funcional.
