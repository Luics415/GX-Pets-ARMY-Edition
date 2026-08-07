# Estaciones y clima

GX Pets 2.0 trata **estación** y **clima** como dos dimensiones independientes. La estación define la dirección de arte duradera del escenario; el clima agrega un fenómeno temporal sobre esa base. Esta separación permite, por ejemplo, una primavera lluviosa, un otoño despejado o un invierno con niebla sin perder la identidad del fondo.

## Modelo visual

La escena activa publica atributos de estado en `#scene`:

```text
data-scene
data-scene-profile
data-season
data-day-phase
data-weather
data-intensity
data-reduced-motion
data-runtime-performance
```

CSS compone la imagen a partir de esos atributos. El motor de clima no conoce la implementación visual y la capa estacional no modifica el progreso, las necesidades ni el comportamiento de las mascotas.

## Capas estacionales

Cada escenario utiliza cuatro niveles de expresión:

1. **Paleta y luz:** temperatura de color, contraste, cielo o vista exterior.
2. **Geometría del fondo:** copas, ramas, vegetación, superficies y textiles.
3. **Atmósfera trasera:** resplandor, bruma cálida, escarcha o acumulación.
4. **Atmósfera delantera:** pétalos, motas de verano, hojas o cristales.

Las dos capas `.season-atmosphere` son decorativas, no reciben eventos y se mantienen separadas de `.weather-fx`. Los interiores recortan los efectos exteriores al área de la ventana y no acumulan nieve sobre los muebles o el suelo.

## Identidad por estación

| Estación | Paleta | Movimiento | Detalle ambiental |
| --- | --- | --- | --- |
| Primavera | verdes frescos, rosa y lavanda | pétalos suaves | brotes, flores y ventanas luminosas |
| Verano | verdes profundos, dorado y cian | motas suspendidas | vegetación densa, sol y reflejos cálidos |
| Otoño | ámbar, terracota y vino | hojas con deriva | suelo seco, copas rojizas y luz de atardecer |
| Invierno | azul grisáceo, hielo y blanco | cristales lentos | escarcha, copas blancas y nieve exterior |

## Matriz de escenarios

| Fondo | Primavera | Verano | Otoño | Invierno |
| --- | --- | --- | --- | --- |
| Parque en vivo | árboles en flor y flores de suelo | copas densas y luz solar | hojas, tierra cobriza y caída activa | copas nevadas y piso helado |
| Azotea nocturna | neblina rosa de ciudad | calor sobre concreto y metal | skyline sepia y hojas arrastradas | escarcha en barandales y borde nevado |
| Bosque encantado | flores de copa, brotes y pétalos | dosel profundo y haces solares | copas ámbar, hojas y suelo seco | copas blancas, troncos helados, vegetación dormida y nieve profunda |
| Habitación acogedora | vista fresca y textiles luminosos | cielo cálido y planta vigorosa | ventana cobriza y cortinas cálidas | vista fría, planta en reposo y luz invernal solo tras la ventana |
| Habitación violeta | amanecer rosa y planta brillante | crepúsculo dorado y luces cálidas | cielo malva y textiles otoñales | ciudad azul y guirnalda fría tras la ventana |
| Estadio vivo | iluminación rosa de apertura | reflectores dorados y público intenso | anillo ámbar de concierto | reflectores fríos y luz cristalina, sin nieve interior |
| Ciudad GX | neón rosa-verde | farolas cálidas y asfalto brillante | edificios sepia y reflejos cobre | fachadas frías, reflejos de hielo y borde de calle nevado |

## Clima

El sistema existente de clima conserva sus estados `clear`, `rain`, `storm`, `snow` y `fog`. Los efectos de lluvia, nieve y niebla siguen usando `.weather-fx` y las adaptaciones propias de cada escenario. Cambiar de estación no fuerza un clima concreto.

En fondos interiores, el clima se observa únicamente por la ventana. En fondos exteriores, puede afectar superficies como charcos, barandales, calles y vegetación.

## Accesibilidad y rendimiento

- `data-reduced-motion="true"` detiene las animaciones estacionales sin ocultar su identidad estática.
- La intensidad baja reduce la cantidad de partículas visibles.
- El modo de rendimiento limitado elimina partículas secundarias y conserva las capas esenciales.
- Ningún efecto visual cambia la velocidad del motor ni el guardado del progreso.
- Las capas usan `pointer-events: none` y no interfieren con controles o mascotas.

## Previsualización para desarrollo

Los parámetros de previsualización permiten revisar una combinación sin escribir preferencias:

```text
sidebar.html?debug&previewScene=forest&previewSeason=winter&previewDay=day&previewWeather=clear
```

Valores aceptados:

- `previewScene`: `park`, `rooftop`, `forest`, `cozy`, `purple-room`, `army-stadium`, `gx-city`.
- `previewSeason`: `spring`, `summer`, `autumn`, `winter`.
- `previewDay`: `day`, `dusk`, `night`.
- `previewWeather`: `clear`, `rain`, `storm`, `snow`, `fog`.

Estos parámetros solo se habilitan en modo web o con `debug`; no sustituyen la configuración persistida.

## Verificación

Antes de publicar se debe revisar, como mínimo:

1. Las cuatro estaciones en los siete escenarios con clima despejado.
2. Lluvia, nieve y niebla en un exterior y en ambos interiores.
3. Movimiento reducido y rendimiento limitado.
4. Ausencia de errores o advertencias en consola.
5. Paneles de 320, 390 y 430 píxeles de ancho.

La cobertura automatizada protege la existencia de capas, selectores por escenario, invierno completo del bosque, parámetros de previsualización y fallbacks de accesibilidad.
