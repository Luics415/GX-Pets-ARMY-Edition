# Assets, música y licencias

## Código

El código propio de GX-Pets-ARMY-Edition usa licencia MIT. Los componentes heredados de `vscode-pets` mantienen su atribución y sus licencias en `licenses/` y `THIRD_PARTY_NOTICES.md`.

## Arte

Los fondos violeta, estadio, discos y accesorios luminosos fueron creados como pixel art original para este proyecto. No son copias de productos, fotografías, logotipos ni empaques oficiales. La identidad verbal pública evita presentar afiliación o respaldo de terceros.

## Audio incluido

La edición pública contiene siete pistas ambientales originales:

- `ambient-park.wav`
- `ambient-rooftop.wav`
- `ambient-forest.wav`
- `ambient-cozy.wav`
- `violet-moon.wav`
- `ambient-stadium.wav`
- `ambient-gx-city.wav`

Su autoría y licencia deben registrarse en `THIRD_PARTY_NOTICES.md` antes de un release si fueron creadas por una herramienta o persona externa.

## Audio privado

`apps/opera-sidebar/src/assets/audio/unlockable/*.mp3` está ignorado por Git. Ningún build público ni ZIP debe contener esa carpeta. La UI permite importar archivos autorizados en el dispositivo; esta capacidad técnica no concede derechos sobre la grabación ni la composición.

Una versión acústica, cover o fragmento corto no es automáticamente libre de derechos. Para redistribuir audio hace falta una licencia que cubra, según corresponda, composición, grabación, adaptación, sincronización y distribución.

## Revisión previa a publicar

- Ejecutar `git ls-files | rg -i "\.(mp3|m4a|aac|flac|ogg)$"`.
- Revisar `THIRD_PARTY_NOTICES.md` y todos los archivos de `licenses/`.
- Confirmar que las imágenes nuevas tienen origen y permiso documentados.
- Confirmar que los nombres visibles no sugieren afiliación oficial.
- Auditar el ZIP final, no solo el árbol Git.
