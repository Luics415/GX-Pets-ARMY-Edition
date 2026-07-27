# Milestone 11 — personalidad e interacciones sociales

GX Pets v0.9.1 añade identidad persistente sin acoplarla al renderer ni modificar los GIF.

## Nombres aleatorios

`GxPetsEngine.randomizePetName(petId)` toma nombres del catálogo de la especie, elimina duplicados y evita, cuando es posible, repetir los nombres de las mascotas activas. El botón visible **Aleatorio** reemplaza la eliminación directa; retirar una mascota queda dentro de **Más opciones**.

## Perfil por mascota

`PetProfileSystem` persiste:

- personalidad;
- fecha de adopción;
- saludos;
- juguetes atrapados y usados;
- objetivos alcanzados;
- cuidados y descansos;
- interacciones sociales;
- accesorios equipados;
- puntos y nivel de amistad;
- juguete y accesorio favoritos.

Las personalidades son juguetón, dormilón, curioso, cariñoso, independiente y enérgico. En esta primera versión influyen en la frecuencia y tipo de los momentos sociales, sin alterar las velocidades base ni los grafos de comportamiento de las especies.

## Vínculos sociales

`PetSocialSystem` conserva vínculos por pareja, cooldown, tipo de interacción, puntos y nivel. El adaptador de Opera utiliza este sistema para generar cuatro momentos ligeros:

- saludo con la animación de la pata;
- juego o paseo, usando carrera temporal y seguimiento de amigo;
- siesta conjunta, usando el estado `lie` temporal;
- mensajes y partículas sincronizados.

Las interacciones se omiten cuando hay una pelota activa, una mascota está ocupada o el panel no es visible. Se pueden desactivar desde los ajustes.

## Misiones

El catálogo diario incorpora socialización, descanso, juguetes y accesorios. Completar las tres misiones del día habilita una bonificación adicional que solo puede reclamarse una vez.

## Persistencia

El estado de producto pasa a versión 5 y añade `petProfiles` y `social`. Las versiones 1–4 se migran automáticamente. Exportar e importar progreso acepta la nueva versión.
