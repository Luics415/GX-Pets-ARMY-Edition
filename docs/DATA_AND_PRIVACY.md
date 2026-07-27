# Datos, permisos y privacidad

## Permiso obligatorio

`storage`: guarda el progreso local y el diario técnico.

## Permisos opcionales

`tabs`: mejora las reacciones a sitios activos.  
`https://geocoding-api.open-meteo.com/*` y `https://api.open-meteo.com/*`: clima por ciudad.

## Flujo de datos

Sin clima real, el producto no necesita conexión. Con clima real, la ciudad escrita se envía a Open-Meteo, se selecciona una coordenada y se consulta la condición actual. Las monedas, mascotas y progreso no se envían.

## Diagnóstico

Los informes se generan localmente y solo salen del navegador cuando el usuario los copia o descarga.
