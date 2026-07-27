# La historia de GX Pets

GX Pets no llegó a 1.0 mediante una sola implementación perfecta. Creció a través de pruebas dentro de Opera GX, observación y decisiones de retroceso cuando una solución dañaba la experiencia.

El primer gran aprendizaje apareció cuando los GIF de caminar y correr hacían que la mascota pareciera más pequeña. La solución no fue redibujar los recursos: el renderer adoptó densidad de píxel constante. Después, un aparente congelamiento resultó ser una pelota que también funcionaba como controlador de interacción; separar juguete y target resolvió el problema de raíz.

Otro bloqueo fue más sutil: los GIF continuaban en el compositor mientras botones, cursor y timers dejaban de responder. El diagnóstico externo permitió estudiar el panel desde fuera y localizar un bucle de carga de dimensiones en el hilo principal. Desde ese momento, la observabilidad quedó como una función permanente del producto.

Los escenarios también evolucionaron por capas. Habitación acogedora estableció que el clima debía respetar la lógica física: lluvia y nieve fuera, visibles por la ventana. Azotea, bosque y Ciudad GX adoptaron después reglas propias de profundidad, clima y rendimiento.

El gato fue el experimento más importante que no llegó al lanzamiento. Hubo varios intentos funcionales, pero el diseño no alcanzó el estándar deseado. En lugar de conservar una especie central insatisfactoria, se retiró y se protegió la migración del progreso. Esa decisión define la filosofía de GX Pets: una función incompleta no vale más que una base estable.

El cangrejo terminó simbolizando el cierre del ciclo. El cariño recibido durante las pruebas impulsó seis colores, sombreros dedicados y una azotea más viva. RC1, RC2 y RC3 transformaron el prototipo en un producto medido, recuperable y documentado.

GX Pets 1.0 conserva esa historia completa porque los errores, rollbacks y pruebas reales son parte del logro, no algo que deba ocultarse.
