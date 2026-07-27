# Integración con Opera GX

GX Pets 1.0 utiliza una página HTML declarada como `sidebar_action.default_panel` en Manifest V2. El panel es responsive porque Opera controla su tamaño y puede recrearlo al cerrar o reabrir la barra lateral.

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

La arquitectura permite crear adaptadores futuros, pero 1.0 está probado y empaquetado exclusivamente para Opera GX de escritorio.
