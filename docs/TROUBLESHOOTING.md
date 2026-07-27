# Solución de problemas

## El panel no responde, pero el GIF continúa

Abre `opera://extensions` → GX Pets → **Opciones de extensión**. Copia el diagnóstico. Esta página vive fuera del panel y puede seguir respondiendo.

## Una mascota desaparece

La versión 1.0 usa fallback a `idle` para animaciones opcionales ausentes. Ejecuta la revisión 1.0 y comprueba `failedSpriteCount`. Un valor mayor que cero debe reportarse.

## El progreso no aparece

No desinstales la extensión. Comprueba la carpeta cargada, recarga, y usa **Restaurar respaldo de seguridad**. Importar y borrar crean una copia previa cuando es posible.

## El rendimiento baja

Activa rendimiento adaptativo, intensidad visual baja o movimiento reducido. Las mascotas y funciones principales deben permanecer activas.

## El clima real no funciona

Confirma que escribiste una ciudad, concediste los orígenes opcionales y tienes conexión. El modo local continúa funcionando sin red.
