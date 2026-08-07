# Publicación en GitHub

Repositorio público oficial: `https://github.com/Luics415/GX-Pets-ARMY-Edition`.

## Antes de enviar cambios

```bash
npm run verify
git status --short
git ls-files | rg -i "\.(mp3|m4a|aac|flac|ogg)$"
```

La última orden no debe mostrar canciones privadas. Revisa también que `apps/opera-sidebar/dist` y `dist` continúen ignorados.

## Flujo de ramas

El trabajo se realiza en ramas `codex/*`. Cada commit debe describir una unidad comprobable. La rama se publica y se integra mediante pull request o, cuando el propietario lo apruebe, directamente en la rama estable.

## Release 2.0

```bash
git tag -a v2.0.0 -m "GX-Pets-ARMY-Edition 2.0.0"
git push origin v2.0.0
```

El release adjunta un ZIP limpio de Opera, su SHA-256 y notas. Los outputs generados no permanecen duplicados en la rama de desarrollo.

## Repositorio privado de Azlynn

El repositorio privado se crea desde el tag público estable y mantiene su propio remote. No se copian MP3: la música se importa en el iPhone mediante la bóveda local. Si la PWA debe ser privada, el hosting HTTPS también debe requerir acceso; la visibilidad privada de GitHub no protege por sí sola una URL desplegada públicamente.
