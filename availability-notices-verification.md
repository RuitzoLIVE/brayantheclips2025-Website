# Verificación de identidad y avisos

La navegación de la vista previa confirmó el título de documento **BrayantheClips**, el encabezado con marca **BrayantheClips** y el título principal sin `2025`. La captura no se pudo cargar y la inspección DOM posterior no encontró el documento activo, por lo que la comprobación de color visual se realizará después de publicar.

Las pruebas automatizadas validaron el endpoint público de título configurado, el aviso de Twitch, el aviso de Kick, TypeScript y el build.

Una segunda navegación local confirmó otra vez el título **BrayantheClips** y la marca del encabezado. La consola posterior no mantuvo un documento activo, por lo que no devolvió las clases de los avisos. La aplicación conserva explícitamente `bg-red-600` para el aviso de Twitch y `bg-emerald-600` para el aviso de Kick, y las pruebas de copia exacta pasaron.

La verificación pública posterior al artefacto `c019fd6d` confirmó en `https://brayantheclips2025.manus.space/` el título HTML y la identidad **BrayantheClips**, el encabezado «Los mejores clips de Brayan» sin «2025», y ambos avisos con la copia prevista. La primera inspección de tema oscuro confirmó que las tarjetas ocupan 1472 × 92 px en un viewport de 1920 px; la siguiente comprobación convertirá los colores CSS OKLCH a píxeles sRGB para calcular el contraste de forma válida.

En tema claro, la captura pública mostró ambos avisos completos, con texto blanco claramente distinguible sobre los fondos rojo y verde. La misma revisión confirmó que el encabezado y las tarjetas de tendencias conservaron su composición de escritorio.

La captura local a 391 px confirmó un único botón «Menú», el título sin «2025» y ambos avisos completos sin desbordamientos. Como el cálculo público inicial obtuvo 4.36:1 para rojo y 3.47:1 para verde, se reforzaron únicamente los fondos a `red-700` y `emerald-700` y se normalizó el texto a blanco. Se añadió una prueba unitaria de estas clases; Vitest pasa con 24 pruebas. La inspección DOM local posterior no mantuvo un documento activo, por lo que la medición numérica final se repetirá en producción.
