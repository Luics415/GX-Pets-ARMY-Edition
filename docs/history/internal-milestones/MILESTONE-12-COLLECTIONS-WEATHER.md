# Milestone 12 — Collection & Weather Provider

v0.10.0 amplía el producto sin cambiar el núcleo de movimiento:

- `CollectionCatalog` calcula progreso total y por categoría desde `PlayerProfile`.
- `ShopCatalog` admite `scene` y `effect` además de sombreros y juguetes.
- `OpenMeteoWeatherProvider` implementa búsqueda de ciudad y clima actual con `fetch` inyectable.
- La conversión WMO se limita a las categorías soportadas por `EnvironmentState`.
- El panel conserva el modo local y los overrides manuales de v0.9.2.
- Fondos y efectos son ajustes persistentes, no estados de las mascotas.

El proveedor externo es opcional. El motor sigue funcionando sin red y puede reemplazar Open-Meteo por otro `WeatherProvider`.
