# Verificación de miniaturas de Twitch

La vista previa local montó la página y sus tarjetas, pero la captura visual no se entregó y la actualización posterior del navegador devolvió `about:blank`. Las pruebas automatizadas, TypeScript y build sí confirmaron que las URLs oficiales de vista previa se construyen correctamente, con `parent`, `autoplay=false` y `muted=true`.

La primera comprobación pública del checkpoint `8a25ff0f` no detectó iframes `Vista previa de…` en el DOM; por lo tanto, el dominio todavía sirve un artefacto anterior. Se requiere forzar un nuevo artefacto de despliegue y repetir la verificación visual, sin marcar la tarea como terminada todavía.

La comprobación posterior al checkpoint `30d86077` confirmó el mismo desfase: el DOM público sigue reportando `application-version: disqus-border-contrast-2026-08-17` y cero iframes de vista previa. El despliegue no ha sustituido el artefacto servido todavía; debe forzarse una actualización efectiva antes de validar las tarjetas.

La comprobación tras la propagación sí confirmó el resultado esperado: el DOM público contiene 10 iframes con título `Vista previa de…`, 4 con `src` ya asignado por el lazy loading dentro del viewport, y el primero usa el reproductor oficial de Twitch con el slug real, `parent=brayantheclips2025.manus.space`, `autoplay=false` y `muted=true`. El resto de las tarjetas se conserva.
