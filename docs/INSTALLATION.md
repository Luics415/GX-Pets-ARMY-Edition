# Instalación

## Opera GX en computadora

### Desde un paquete de lanzamiento

1. Descarga y extrae `GX-Pets-ARMY-Edition-v2.0.0-opera.zip` en una carpeta permanente.
2. Abre `opera://extensions`.
3. Activa **Modo desarrollador**.
4. Elige **Cargar descomprimida** y selecciona la carpeta extraída.
5. Activa GX-Pets-ARMY-Edition en la barra lateral.

No muevas ni borres la carpeta después de cargarla. Para actualizar, reemplaza sus archivos y pulsa **Actualizar** en la página de extensiones.

### Desde el código fuente

```bash
npm install
npm run build:opera
```

Carga `apps/opera-sidebar/dist` como extensión descomprimida.

## iPhone

La extensión de Opera GX no puede instalarse en iOS. La entrega para iPhone es una PWA del mismo proyecto.

1. Abre en Safari la URL HTTPS publicada para la edición.
2. Toca **Compartir**.
3. Elige **Añadir a pantalla de inicio**.
4. Abre **GX Pets ARMY** desde el icono recién creado.
5. Toca una vez el botón de reproducción para habilitar el audio.
6. En **Ajustes → Ambiente**, usa **Importar canciones**.

La importación puede hacerse con las once pistas a la vez desde Archivos. Diez nombres se vinculan a sus discos y el archivo adicional ocupa la pista personal 11. Safari guarda una copia privada para ese origen; no hace falta conservar la pestaña abierta.

## Actualizaciones en iPhone

Al abrir con conexión, el service worker descarga el shell actualizado. Progreso y música permanecen en las bases locales del origen. Si se cambia de dominio, se borra Safari o se elimina la información del sitio, la nueva instalación tendrá almacenamiento independiente.

## Limitaciones por plataforma

| Función | Opera GX | iPhone PWA |
|---|---:|---:|
| Pets, tienda, inventario y eventos | Sí | Sí |
| Escenarios y música ambiental offline | Sí | Sí |
| Música privada local | Carpeta o importación | Importación desde Archivos |
| Reacciones a pestañas | Sí, con permiso | No |
| Notificaciones de extensión | Sí | No |
| Clima real por ciudad | Sí | Sí, con conexión |
