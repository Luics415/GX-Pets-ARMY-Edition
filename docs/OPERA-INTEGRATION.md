# Integración con Opera GX

GX-Pets-ARMY-Edition 2.0 utiliza una página HTML declarada como `sidebar_action.default_panel` en Manifest V2. El panel es responsive porque Opera controla su tamaño y puede recrearlo al cerrar o reabrir la barra lateral.

## Persistencia

El adaptador guarda el estado de producto en `chrome.storage.local`. Las escrituras se agrupan y solo se realizan cuando existe un cambio pendiente. El motor no depende de que el panel permanezca vivo.

## Pestañas

Los eventos `tabs.onActivated` y `tabs.onUpdated` se convierten en targets virtuales dentro del escenario. El permiso `tabs` es opcional; sin él, GX Pets conserva reacciones genéricas.

## Cursor y notificaciones

El cursor se sigue únicamente dentro del panel. Las notificaciones representadas son objetivos conocidos por la extensión; GX Pets no afirma leer todas las notificaciones del sistema operativo.

## Clima

El motor recibe un `WeatherSnapshot`. El adaptador ofrece clima local, controles manuales y un proveedor opcional por ciudad. No usa geolocalización GPS.

## Diagnóstico

El proceso de fondo conserva heartbeats y una página de opciones externa. Esto permite inspeccionar el último estado aunque el hilo principal del panel deje de responder.

## Portabilidad

La misma página funciona como PWA cuando no existe `chrome.runtime.id`. En ese modo cambia a almacenamiento web, desactiva las integraciones exclusivas de Opera y registra el service worker. El motor y la experiencia de producto son compartidos.
