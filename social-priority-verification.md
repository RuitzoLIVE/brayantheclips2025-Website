# Verificación de prioridad de redes

La navegación de la vista previa de `/redes-sociales` confirmó que **Videos de YouTube** es la sección inicial y que presenta los videos de `@RuitzoLIVE` y `@RuitClips`. La captura de actualización del navegador devolvió `about:blank`, por lo que la evidencia visual de la pestaña Twitch se completará en producción después del checkpoint.

Las pruebas automatizadas validan el texto de baneo temporal y el orden de prioridad `YouTube → Instagram`.

La primera comprobación pública posterior al checkpoint `274e38dc` siguió mostrando la versión anterior, con Twitch activo y sus clips visibles. La inspección DOM no pudo completarse porque el navegador dejó de estar disponible. Se debe forzar un nuevo artefacto de despliegue y volver a comprobar la página publicada.
