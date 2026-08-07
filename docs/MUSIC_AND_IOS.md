# Música privada e iPhone

## Objetivo

GX-Pets-ARMY-Edition separa el código público de la biblioteca personal. Las pistas ambientales originales se distribuyen con la aplicación; las diez canciones asociadas a discos y una undécima pista personal flexible se importan por la persona usuaria desde archivos que ya posee y tiene derecho a usar.

Un repositorio privado no concede permiso para copiar o redistribuir grabaciones. Por eso la edición para Azlynn puede ser privada, pero continuará usando importación local y no almacenará canciones en GitHub.

## Nombres reconocidos

Se aceptan MP3, M4A, AAC, WAV y otros formatos de audio compatibles con Safari. Los nombres base esperados son:

```text
anpanman.mp3
21st-century-girl.mp3
coffee.mp3
home.mp3
wings.mp3
mikrokosmos.mp3
make-it-right.mp3
two-three.mp3
house-of-cards.mp3
hooligan.mp3
```

También se reconoce el sufijo `-bts` y `2-3` como alias de `two-three`. Mayúsculas, espacios y acentos se normalizan.

El undécimo archivo puede tener cualquier nombre: se guarda como **Pista personal 11**, conserva su nombre visible y aparece directamente en la biblioteca musical. No necesita comprar un disco. Cuando esa canción tenga una identidad definitiva se podrá convertir en un undécimo disco desbloqueable sin modificar las diez ilustraciones actuales.

## Flujo en iPhone

1. Guarda los archivos autorizados en la app **Archivos**.
2. Instala y abre GX Pets desde la pantalla de inicio.
3. Ve a **Ajustes → Ambiente → Bóveda musical privada**.
4. Toca **Importar canciones** y selecciona una o varias pistas.
5. Comprueba el contador `11/11 guardadas`.
6. Desbloquea el disco en la tienda y selecciónalo en la biblioteca; la pista personal 11 aparece directamente después de importarla.
7. Toca reproducir; la pista queda en bucle hasta cambiarla o desactivar música.

Safari exige una interacción de usuario antes de iniciar audio con sonido. GX Pets respeta esta regla y usa un único elemento de audio para todos los cambios de pista, conforme a las recomendaciones de compatibilidad de Apple.

## Persistencia

Los blobs se guardan en IndexedDB. La aplicación solicita modo persistente mediante Storage API cuando está disponible, pero iOS puede borrar datos bajo presión de almacenamiento o si la persona elimina los datos del sitio. La bóveda muestra el estado real de cada pista; “disco desbloqueado” no significa automáticamente “audio guardado”.

La política de WebKit concede a las apps añadidas a la pantalla de inicio la cuota de un navegador y permite solicitar persistencia. Aun así, conviene conservar los archivos originales en Archivos para poder reimportarlos.

Referencias oficiales:

- [WebKit: Updates to Storage Policy](https://webkit.org/blog/14403/updates-to-storage-policy/)
- [WebKit: Web Apps on iOS and iPadOS](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/)
- [Apple: Safari HTML5 Audio and Video Guide](https://developer.apple.com/library/archive/documentation/AudioVideo/Conceptual/Using_HTML5_Audio_Video/)

## Privacidad

- La selección ocurre mediante el selector del sistema.
- Los blobs viven en el origen local de la PWA.
- El service worker no cachea la carpeta `unlockable`.
- Los backups del progreso no incluyen audio.
- GX Pets no envía nombres, contenido ni metadatos de las canciones.

## Edición de computadora

Durante desarrollo pueden colocarse copias locales en `apps/opera-sidebar/src/assets/audio/unlockable/`. `.gitignore` excluye todos los MP3 de esa carpeta. El mismo importador también funciona en navegadores de escritorio y es la alternativa preferida para una instalación limpia.
