# Verificación de miniaturas de Twitch

La vista previa local montó la página y sus tarjetas, pero la captura visual no se entregó y la actualización posterior del navegador devolvió `about:blank`. Las pruebas automatizadas, TypeScript y build sí confirmaron que las URLs oficiales de vista previa se construyen correctamente, con `parent`, `autoplay=false` y `muted=true`.

La verificación visual definitiva se realizará después de publicar, comprobando que los iframes diferidos de Twitch estén presentes en las tarjetas y que el contenido principal se conserve.
