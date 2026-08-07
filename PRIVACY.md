# Política de privacidad

GX-Pets-ARMY-Edition 2.0 funciona de forma local y no opera un servidor de cuentas, analítica ni publicidad.

## Datos guardados

La aplicación guarda en el dispositivo progreso, mascotas, preferencias, inventario, misiones, eventos y diagnósticos recientes. Opera GX usa `chrome.storage.local`; la PWA usa almacenamiento web del origen.

Las canciones importadas se guardan como blobs en IndexedDB. No se incluyen en exportaciones de progreso, Cache Storage ni solicitudes de red.

## Acceso opcional

- **Pestañas:** permite reacciones al sitio activo dentro de Opera GX.
- **Clima real:** envía únicamente la ciudad escrita por la persona usuaria a Open-Meteo.

La aplicación no solicita GPS, contactos, cámara, micrófono ni acceso general al sistema de archivos. El selector musical entrega solo los archivos elegidos explícitamente.

## Eliminación

**Reiniciar todo** borra el progreso del juego. **Vaciar bóveda** elimina las copias musicales de IndexedDB sin borrar discos ni progreso. Desinstalar la extensión o eliminar los datos del sitio puede borrar el almacenamiento correspondiente.

## Música privada

Los archivos importados permanecen bajo control del navegador y del dispositivo. El repositorio público no contiene canciones comerciales y el service worker excluye la ruta reservada para pistas desbloqueables.
