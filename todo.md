# Project TODO

- [x] Integrar miniaturas reales en clips y videos
- [x] Implementar lazy loading para miniaturas
- [x] Integrar sistema de comentarios de Disqus con shortname brayantheclips2025
- [x] Renombrar identidad visible y título principal a BrayantheClips y añadir avisos de Twitch y Kick
- [x] Diseñar y crear la página dedicada para YouTube (`/youtube`) con canales y estadísticas API oficial
- [x] Diseñar y crear la página dedicada para Instagram (`/instagram`) con `@ruitzolive` y `@brayanthecrack_`
- [x] Diseñar y crear la página dedicada para Kick (`/kick`) con datos oficiales del canal y estado del stream público
- [x] Actualizar el menú desplegable del encabezado para incluir Kick Hub junto con YouTube e Instagram
- [x] Retirar los videos externos de la página principal para centrarla en Twitch y avisos
- [x] Añadir 34 pruebas unitarias y de integración y verificar compilación, TypeScript y build completos
- [x] Publicar la actualización en los dominios de producción
- [x] Conectar Kick Hub a los endpoints oficiales de canal y livestreams usando KICK_CLIENT_ID y KICK_CLIENT_SECRET
- [x] Retirar datos de clips no verificables y mostrar un estado honesto porque Kick no expone un endpoint oficial de clips en su API pública actual
- [x] Añadir pruebas de la consulta oficial de Kick, ejecutar build y validar la integración local
- [x] Normalizar `streamStartedAt` de Kick para que valores nulos, vacíos o centinela no se muestren como una fecha de 1970/fecha inválida
- [x] Añadir una prueba del estado offline sin `start_time` válido y revalidar Kick Hub localmente
- [x] Añadir Kick Hub al menú desplegable de la experiencia móvil sin modificar los controles de escritorio
- [x] Añadir en Todos los Clips una tarjeta/estado de Kick basado únicamente en datos oficiales verificables y actualizar sus métricas
- [x] Validar el responsive móvil, ejecutar pruebas y publicar la corrección

- [x] Retirar Kick Hub del SocialDropdown de escritorio, manteniéndolo solo en el menú móvil.
- [x] Guardar un checkpoint posterior y verificar en producción el menú móvil y la tarjeta oficial de Kick en Todos los Clips.

- [x] Añadir un botón independiente de Kick en el encabezado de escritorio sin alterar las demás secciones ni la experiencia móvil.
- [x] Recopilar y verificar enlaces públicos del canal de Kick https://kick.com/brayanthecrack para mostrarlos con datos reales y verificables.
- [x] Ejecutar pruebas, TypeScript, build y publicar el cambio.

- [x] Auditar y retirar clips no disponibles o que no estén dedicados a Brayan en Todos los Clips.
- [x] Preparar fuentes verificadas por plataforma para Twitch, YouTube, Instagram y Kick sin incluir contenido ajeno.
- [x] Implementar un switch animado para alternar entre plataformas sin cambiar otras secciones.
- [x] Añadir estados vacíos claros y validar enlaces, pruebas, build y publicación.
- [x] Ajustar el criterio de inclusión: aceptar clips subidos por terceros si muestran o tienen como protagonista a Brayan, sin excluir por nombre del autor.
- [x] Validar contenido disponible y dedicado a Brayan por plataforma antes de activar el switch.

- [x] Verificar uno por uno los enlaces seleccionados de Twitch, YouTube, Instagram y Kick y retirar los que estén rotos o no estén dedicados claramente a Brayan.
- [x] Sustituir el filtrado heurístico por listas curadas y verificadas por plataforma.
- [x] Publicar el artefacto final y verificar en producción el switch, los estados vacíos y el contenido filtrado de Todos los Clips.

- [x] Mostrar el mensaje "Deshabilitado temporalmente" en la pestaña de Twitch cuando su fuente devuelva errores o no esté disponible.

- [x] Conectar el aviso "Deshabilitado temporalmente" de Twitch a un estado condicional de error o no disponibilidad de la fuente.
- [x] Verificar el switch y los clips filtrados en producción y guardar el checkpoint definitivo.
- [x] Añadir tooltip accesible al switch de Twitch para explicar la indisponibilidad temporal.
- [x] Añadir filtros y ordenamiento de clips por métrica, fecha y relevancia.
- [x] Añadir modo de enfoque con previsualización ampliada del clip seleccionado.
- [x] Integrar Webhook de Discord para notificar altas y bajas de clips en la suite administrativa.
- [x] Mostrar únicamente nombres en Discord y redactar correos de cualquier actor accidental.
- [x] Permitir restaurar clips eliminados desde el panel y notificar la reversión usando solo el nombre.
- [x] Añadir cuadro de confirmación antes de eliminar o restaurar clips desde el panel.
- [x] Añadir historial global de clips eliminados y restaurados con nombre y fecha.
- [x] Implementar respaldo con TwitchTracker y Streams Charts para Twitch y Kick ante fallos de API oficial.
- [x] Mostrar en la página principal la suma global de métricas de Twitch, YouTube, Instagram y Kick.

- [x] Excluir del total global las plataformas no disponibles, como Twitch cuando está deshabilitado.
- [x] Documentar en la interfaz que la suma global combina las métricas de clips de las plataformas disponibles.

- [x] Aplicar refinamientos visuales y accesibilidad no destructivos en las tarjetas de clips.
- [x] Publicar metadatos SEO enriquecidos con Open Graph y Twitter Cards.
- [x] Añadir validación específica de accesibilidad para foco visible, teclado y labels de PlatformClipCard.
- [x] Completar og:url y una og:image válida antes del checkpoint SEO/UI final.
- [x] Revisar preview final y confirmar que no hay regresiones de interacción antes de publicar.

- [x] Crear sitemap.xml y robots.txt con rutas públicas y exclusión de /admin.

- [x] Publicar archivo HTML de verificación de Google Search Console en la raíz pública; queda pendiente pulsar Verificar en Google.

- [x] Verificar la propiedad en Google Search Console usando el archivo HTML publicado.
- [x] Enviar https://brayantheclips2025.manus.space/sitemap.xml en Google Search Console y comprobar su estado.

- [x] Verificar la propiedad del dominio en Google Search Console y registrar `sitemap.xml`.
- [x] Integrar metadatos JSON-LD estructurados (Schema.org) en `client/index.html` para rich snippets.
- [x] Ejecutar suite completa de 60 pruebas unitarias con éxito y verificar compilación en producción.

- [x] Convertir el tema oscuro azul océano actual a una paleta AMOLED con fondo negro puro.
- [x] Revisar contraste, tarjetas, navegación, bordes, estados hover/focus y legibilidad en modo AMOLED.
- [x] Ejecutar pruebas, verificar preview y publicar el cambio AMOLED en un checkpoint.

- [x] Verificar explícitamente en preview los estados hover/focus, contraste de navegación, bordes y tarjetas en modo AMOLED, dejando evidencia clara.
- [x] Guardar un checkpoint posterior a los cambios AMOLED y confirmar la publicación.

- [x] Verificar en preview el hover real, el foco visible, el contraste de navegación y los bordes/superficies de al menos una tarjeta AMOLED con evidencia clara.
- [x] Guardar un checkpoint posterior a los cambios AMOLED y confirmar que la versión publicada los incluye.

- [x] Verificar el tema AMOLED en viewport móvil, incluyendo menú compacto, navegación, tarjetas, filtros, switch y comentarios.
- [x] Confirmar contraste y ausencia de desbordamiento en la experiencia móvil AMOLED, y dejar evidencia en preview.

- [x] Guardar un nuevo checkpoint después de los cambios AMOLED y confirmar que esa versión publicada incluye la paleta AMOLED y las validaciones responsive/móviles.

- [x] Verificar en los dominios publicados que la versión `c6b0eaa2` refleja la paleta AMOLED en escritorio y móvil.
- [x] Comprobar en producción el menú móvil, controles, tarjetas y comentarios en modo AMOLED y confirmar la publicación.

- [x] Añadir transición suave al cambiar entre modo claro y modo AMOLED.
- [x] Respetar `prefers-reduced-motion` y validar la transición con pruebas y preview.
- [x] Publicar un checkpoint con la transición de tema verificada.

- [x] Ajustar la caja de comentarios para que sea más cuadrada únicamente en la experiencia móvil.
- [x] Validar que Disqus, el ancho móvil y la versión de escritorio no sufran regresiones.
- [x] Publicar un checkpoint con el ajuste de comentarios verificado.

- [x] Comparar explícitamente la proporción y el ancho de la caja de comentarios en escritorio.
- [x] Confirmar que el escritorio mide 700×522px y no requiere un ajuste cuadrado adicional; se conserva su layout.

- [x] Cambiar la caja de comentarios de escritorio a un rectángulo horizontal visible.
- [x] Mantener el formato ancho cuadrado en móvil y validar Disqus y el scroll interno sin recortes.
- [x] Publicar un checkpoint con el formato responsive final de comentarios.

- [ ] Verificar con evidencia explícita en un viewport móvil real que Disqus cargado se ve legible dentro del contenedor cuadrado ancho y que el scroll vertical interno funciona correctamente sin recortar contenido.
- [ ] Guardar un nuevo checkpoint con la versión final de comentarios (rectángulo horizontal en escritorio + cuadrado ancho en móvil) y confirmar la publicación.
