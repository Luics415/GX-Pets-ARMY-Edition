# Hito 03 — Primer panel de Opera GX

## Resultado

Se creó un prototipo instalable mediante `sidebar_action`, con una página HTML responsive dentro de la barra lateral de Opera GX.

## Funciones verificadas

- Motor TypeScript empaquetado para navegador sin dependencias externas.
- Renderer DOM/GIF con cambio de `src` únicamente cuando cambia la animación.
- Una o varias mascotas dentro del panel.
- Reacción a `tabs.onActivated` y `tabs.onUpdated`.
- Reacción genérica sin permiso `tabs`.
- Solicitud opcional de `tabs` desde una acción explícita del usuario.
- Seguimiento del cursor dentro del panel.
- Objetivo de notificación interno.
- Monedas de prueba por objetivos atrapados.
- Persistencia del snapshot y ajustes mediante `chrome.storage.local`.
- Badge temporal mediante `opr.sidebarAction` cuando cambia la pestaña.
- Ciclo día/noche y estación reflejados en atributos del escenario.

## Visuales

El paquete de prueba incluye únicamente el perro original sin modificaciones. Sus archivos contienen la licencia CC BY-ND 4.0. El motor conserva las 26 definiciones de especies, pero los demás recursos no se redistribuyen hasta terminar su auditoría individual.

## Correcciones del motor

- Los estados temporales ya no se guardan como estado persistente.
- Restaurar identificadores explícitos actualiza el siguiente identificador automático.
- La suite pasó de 14 a 16 pruebas.

## Próximo hito

1. Prueba manual dentro de Opera GX en Windows.
2. Registrar diferencias reales de tamaño, foco, suspensión y reapertura del panel.
3. Añadir selector visual de especies autorizadas.
4. Implementar pelota física y reacción al sitio activo.
5. Medir memoria y CPU con una, dos y cuatro mascotas.
