# Verificación de botones individuales del encabezado

La vista previa textual confirmó que el encabezado contiene **Buscar**, un único botón **Redes Sociales**, y cuatro cápsulas individuales: `RuitzoLIVE`, `RuitClips`, `@ruitzolive` y `@brayanthecrack_`. Cada cápsula expone una etiqueta accesible de apertura propia.

La captura de pantalla no se pudo cargar y la inspección posterior del DOM no devolvió elementos, por lo que la comprobación visual definitiva se realizará tras publicar el checkpoint. Las 18 pruebas automatizadas, TypeScript y el build ya pasaron correctamente.

La primera comprobación pública del checkpoint `4ccc15cb` todavía sirvió el artefacto anterior: el DOM conserva `application-version: social-priority-2026-08-17`, el rótulo `Enlaces`, el botón social duplicado y el enlace de Twitch. Se necesita forzar la propagación del nuevo artefacto antes de dar por terminada la publicación.
