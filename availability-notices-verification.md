# Verificación de identidad y avisos

La navegación de la vista previa confirmó el título de documento **BrayantheClips**, el encabezado con marca **BrayantheClips** y el título principal sin `2025`. La captura no se pudo cargar y la inspección DOM posterior no encontró el documento activo, por lo que la comprobación de color visual se realizará después de publicar.

Las pruebas automatizadas validaron el endpoint público de título configurado, el aviso de Twitch, el aviso de Kick, TypeScript y el build.

Una segunda navegación local confirmó otra vez el título **BrayantheClips** y la marca del encabezado. La consola posterior no mantuvo un documento activo, por lo que no devolvió las clases de los avisos. La aplicación conserva explícitamente `bg-red-600` para el aviso de Twitch y `bg-emerald-600` para el aviso de Kick, y las pruebas de copia exacta pasaron.

La verificación pública posterior al artefacto `c019fd6d` confirmó en `https://brayantheclips2025.manus.space/` el título HTML y la identidad **BrayantheClips**, el encabezado «Los mejores clips de Brayan» sin «2025», y ambos avisos con la copia prevista. La primera inspección de tema oscuro confirmó que las tarjetas ocupan 1472 × 92 px en un viewport de 1920 px; la siguiente comprobación convertirá los colores CSS OKLCH a píxeles sRGB para calcular el contraste de forma válida.

En tema claro, la captura pública mostró ambos avisos completos, con texto blanco claramente distinguible sobre los fondos rojo y verde. La misma revisión confirmó que el encabezado y las tarjetas de tendencias conservaron su composición de escritorio.

La captura local a 391 px confirmó un único botón «Menú», el título sin «2025» y ambos avisos completos sin desbordamientos. Como el cálculo público inicial obtuvo 4.36:1 para rojo y 3.47:1 para verde, se reforzaron únicamente los fondos a `red-700` y `emerald-700` y se normalizó el texto a blanco. Se añadió una prueba unitaria de estas clases; Vitest pasa con 24 pruebas. La inspección DOM local posterior no mantuvo un documento activo, por lo que la medición numérica final se repetirá en producción.

Después del artefacto `75a97da3`, el dominio principal seguía entregando temporalmente el `application-version` previo y sus recursos antiguos. El segundo dominio, `https://brayclips-7fexstkv.manus.space/`, ya mostró visualmente los avisos de fondos rojo y verde más profundos junto con la identidad BrayantheClips; la siguiente comprobación medirá allí el contraste publicado.

En el segundo dominio publicado, los avisos reforzados midieron **6.42:1** para Twitch (`#c10007` con blanco) y **5.36:1** para Kick (`#007a55` con blanco), por encima del umbral AA de 4.5:1. La comprobación devolvió el mismo resultado tanto en tema claro como en tema oscuro. La vista de escritorio preservó el encabezado, el título y el espaciado de los avisos.

La emulación publicada a **391 px** confirmó el encabezado de 391 px de ancho, un solo control «Menú» (88.5 px, entre 300.2 y 388.7 px) y los avisos dentro de márgenes de 16 px: Twitch con 359 × 164 px y Kick con 359 × 116 px. La captura en tema oscuro no mostró cortes ni desbordamientos.

Una navegación posterior confirmó que el dominio principal `brayantheclips2025.manus.space` también ya sirve los estilos reforzados, con los mismos contrastes AA de **6.42:1** y **5.36:1** en tema claro. El metadato de versión visible aún conserva el valor previo, pero los recursos de estilo activos corresponden a los fondos y texto nuevos.

En el dominio principal, el tema oscuro volvió a medir **6.42:1** para Twitch y **5.36:1** para Kick. Su emulación a 391 px reprodujo el diseño publicado sin desbordamientos: encabezado de 391 px, un único botón «Menú» de 88.5 px y avisos contenidos entre los márgenes de 16 px (359 × 164 px y 359 × 116 px, respectivamente).

La verificación de escritorio del dominio principal a **1440 px** confirmó un encabezado de ancho completo, los controles de escritorio visibles y dos avisos alineados a 112 px de ambos bordes (1216 × 92 px cada uno). La captura en tema oscuro confirmó que el título, los avisos y la sección Tendencias mantienen su composición sin solapamientos.

## Corrección de navegación y portada para Kick

La verificación CDP a **391 px** con el menú móvil abierto devolvió los subbotones `Buscar`, `Redes Sociales`, `Resumen Redes Sociales`, `YouTube Hub`, `Instagram Hub` y **`Kick Hub`**. Los avisos de Twitch y Kick conservaron sus márgenes de 16 px y medidas de 359 px de ancho.

La comprobación de escritorio confirmó que `#mobile-header-menu` tiene `display: none`; el enlace Kick Hub existe únicamente dentro del menú móvil y no aparece como control visible en el encabezado de escritorio. La portada ahora incorpora una tarjeta oficial de Kick dentro de **Todos los Clips**, con estado live/offline, espectadores, categoría, hora de consulta, botón de actualización y enlace al Kick Hub. No se agregan clips inventados porque la API pública actual no ofrece un listado oficial de clips.

La revisión posterior a retirar Kick del `SocialDropdown` no encontró ningún enlace Kick Hub visible en los controles de escritorio del encabezado; el menú móvil es el único lugar previsto para ese acceso. La portada conserva la tarjeta oficial de Kick dentro de Todos los Clips.

La navegación del dominio principal con `?kick-mobile-release=0c490a90` todavía mostró el artefacto anterior: **Todos los Clips** solo listó tarjetas de Twitch y no apareció la tarjeta oficial de Kick ni el acceso móvil en el DOM visible de escritorio. Se forzará un identificador HTML nuevo para propagar el artefacto corregido y repetir la verificación pública.

La versión pública `b73ecb16` ya propagó la corrección: en `brayantheclips2025.manus.space` aparece la tarjeta **Kick · Canal oficial** dentro de **Todos los Clips**, con estado Offline, espectadores, categoría, hora de consulta y el aviso transparente sobre la ausencia de endpoint oficial de clips. La emulación de producción a **391 px** devolvió el botón Menú de 88.5 px y los subbotones `Buscar`, `Redes Sociales`, `Resumen Redes Sociales`, `YouTube Hub`, `Instagram Hub` y **`Kick Hub`**; los avisos conservaron 359 px de ancho dentro de márgenes de 16 px.
