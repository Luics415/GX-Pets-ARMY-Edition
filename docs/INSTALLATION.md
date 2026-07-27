# Instalación y actualización

## Instalación desde el paquete de lanzamiento

1. Extrae `release/GX-Pets-Opera-GX-v1.0.0.zip` en una carpeta permanente.
2. Abre `opera://extensions`.
3. Activa **Modo de desarrollador**.
4. Pulsa **Cargar extensión sin empaquetar**.
5. Selecciona la carpeta extraída.
6. Abre la configuración de la barra lateral y activa GX Pets.

No muevas ni borres la carpeta mientras Opera la tenga cargada.

## Actualizar desde una versión anterior

1. Abre las opciones externas y exporta un respaldo.
2. Sustituye los archivos de la carpeta cargada por los de 1.0.
3. Pulsa **Recargar** en `opera://extensions`.
4. Cierra y vuelve a abrir el panel.
5. Ejecuta la revisión 1.0 en **Sistema**.

No desinstales la extensión durante una actualización normal; desinstalar puede eliminar su almacenamiento local.

## Instalación desde código fuente

```bash
npm install
npm run build:opera
```

Carga `apps/opera-sidebar/dist/` como extensión sin empaquetar.
