# Verificación de miniaturas de Twitch

La vista previa local montó la página y sus tarjetas, pero la captura visual no se entregó y la actualización posterior del navegador devolvió `about:blank`. Las pruebas automatizadas, TypeScript y build sí confirmaron que las URLs oficiales de vista previa se construyen correctamente, con `parent`, `autoplay=false` y `muted=true`.

La primera comprobación pública del checkpoint `8a25ff0f` no detectó iframes `Vista previa de…` en el DOM; por lo tanto, el dominio todavía sirve un artefacto anterior. Se requiere forzar un nuevo artefacto de despliegue y repetir la verificación visual, sin marcar la tarea como terminada todavía.
