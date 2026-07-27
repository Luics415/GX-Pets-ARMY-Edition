# Publicación inicial en GitHub

## Crear el repositorio

1. Crea un repositorio vacío llamado, por ejemplo, `gx-pets`.
2. No añadas README, licencia ni `.gitignore` desde la interfaz; ya están incluidos.
3. En esta carpeta ejecuta:

```bash
git init
git add .
git commit -m "Release GX Pets 1.0.0"
git branch -M main
git remote add origin <URL-DEL-REPOSITORIO>
git push -u origin main
```

## Crear la versión 1.0

```bash
git tag -a v1.0.0 -m "GX Pets 1.0.0"
git push origin v1.0.0
```

En GitHub crea un Release desde el tag y adjunta:

- `release/GX-Pets-Opera-GX-v1.0.0.zip`
- `release/SHA256SUMS.txt`
- `release/RELEASE-NOTES-v1.0.0.md`

## Después de publicar

- Revisa que GitHub Actions complete la suite.
- Activa Discussions si deseas recibir ideas sin mezclarlas con errores.
- Configura un correo privado para reportes de seguridad antes de recibir usuarios externos.
