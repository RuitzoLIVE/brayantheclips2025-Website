# Verificación de enlaces de clips por plataforma

Se revisaron todos los enlaces curados que llegan a `Todos los Clips`. Twitch respondió con HTTP 200 usando GET para los cuatro clips incluidos. Instagram respondió con HTTP 200 para los dos reels seleccionados. YouTube y Kick bloquearon la petición automatizada del entorno con HTTP 429 y HTTP 403, respectivamente; estos estados corresponden a protección anti-bot y no demuestran que los enlaces estén eliminados. Kick había respondido HTTP 200 al cargar la página pública del canal y sus clips mediante el navegador, donde se confirmaron los nueve enlaces y sus metadatos visibles.

| Plataforma | Enlaces curados | Resultado de auditoría |
|---|---:|---|
| Twitch | 4 | HTTP 200 por GET; se conservan |
| YouTube | 1 | HTTP 429 del verificador; se conserva como enlace público confirmado previamente |
| Instagram | 2 | HTTP 200 por GET; se conservan |
| Kick | 9 | HTTP 403 del verificador; se conservan porque la página pública del canal los mostró y la navegación del navegador confirmó sus URLs y metadatos |

La selección no se basa en quién subió el clip. Se conserva contenido cuando la fuente curada lo identifica como dedicado a Brayan: `Brayan?` en YouTube, los dos reels de Instagram con descripción o título explícito sobre Brayan, los clips de Twitch del canal `brayanthecrack` y los nueve clips extraídos de su canal de Kick. Los clips no incluidos en estas listas curadas no se renderizan en el switch.
