# Project TODO

- [x] Integrar miniaturas reales en clips y videos
- [x] Implementar lazy loading para miniaturas
- [x] Integrar sistema de comentarios de Disqus con shortname brayantheclips2025
- [x] Verificar compilación y pruebas del sistema de comentarios
- [x] Guardar checkpoint de la integración de Disqus
- [x] Revisar y corregir los errores reportados en el sitio (corregida la incompatibilidad de colores OKLCH y sustituido el embed dinámico)
- [x] Configurar el shortname `brayantheclips2025` en Disqus y autorizar los dominios publicados
- [x] Validar en el navegador publicado que el widget de Disqus renderiza correctamente
- [x] Reemplazar la carga indefinida de Disqus por un estado de carga y un fallback visible con diagnóstico
- [x] Validar y endurecer la detección de carga del widget de Disqus tras autorizar los dominios publicados (resuelto mediante iframe directo).
- [x] Revisar la documentación oficial de Disqus Universal Code y ajustar la implementación del embed.
- [x] Diagnosticar el error actual de carga del widget de Disqus en el sitio publicado y documentar la causa.
- [x] Añadir un fallback de colores RGB/hex para evitar que Disqus falle al analizar variables OKLCH.
- [x] Añadir cache-busting controlado al script embed.js de Disqus para evitar reutilizar una carga fallida en el navegador (obsoleto: embed.js fue retirado).
- [x] Reemplazar la carga dinámica de Disqus por un iframe directo conservando el shortname técnico del foro.
- [x] Diagnosticar el iframe de Disqus en producción y reestructurar la sección Comunidad con HTML5 semántico.
- [x] Sustituir el iframe directo por Universal Code oficial de Disqus dentro del contenedor HTML5 semántico y validar que renderice el hilo.
- [x] Convertir las variables CSS globales de tema a hex/sRGB para eliminar el error parseColor de Universal Code.

# Reversión de Comentarios Nativos a Disqus
- [x] Restaurar DisqusComments en `client/src/pages/Home.tsx` conservando el diseño y el resto de funcionalidades.
- [x] Validar que las pruebas de Disqus pasen correctamente y que la compilación y TypeScript no tengan errores.
- [x] Publicar la versión restaurada con Disqus y sincronizar con GitHub (commit `55d9249`).

# Ajuste visual del widget de Disqus
- [x] Reducir al mínimo los bordes visibles del contenedor del widget de Disqus sin alterar otras secciones.
- [x] Validar la compilación y publicar únicamente este ajuste visual.
- [x] Guardar un checkpoint para publicar el ajuste visual de bordes mínimos del widget de Disqus.
- [x] Verificar en el dominio publicado que los bordes del widget de Disqus se redujeron sin alterar otras secciones.
- [x] Forzar un nuevo artefacto de despliegue sin modificar la interfaz ni otras funciones.
- [x] Repetir la verificación DOM pública hasta confirmar `border-border/20` en el widget.

# Corrección de contraste en modo claro
- [x] Mejorar únicamente el color de las letras del widget de Disqus en modo claro para que sean legibles.
- [x] Validar modo claro, modo oscuro, pruebas y publicación sin alterar los bordes mínimos ni otras secciones.
- [x] Forzar un nuevo artefacto de producción para propagar el color `#404040` del widget en modo claro.
- [x] Confirmar en producción el color legible en modo claro y conservar la verificación del modo oscuro.

# Continuación de miniaturas
- [x] Inventariar las miniaturas actuales e identificar los clips que no muestran una imagen real.
- [x] Completar únicamente las miniaturas reales faltantes, conservando la carga diferida.
- [x] Verificar visualmente las miniaturas y publicar el ajuste sin modificar otras secciones.
- [x] Forzar un nuevo artefacto de producción para propagar las vistas previas diferidas de Twitch.
- [x] Confirmar en el DOM público que las tarjetas contienen sus iframes de vista previa reales.
- [x] Aplazar la obtención de miniaturas estáticas adicionales de Twitch mientras dure el baneo temporal, por indicación del usuario.
- [x] Conservar la carga diferida y las miniaturas ya disponibles, sin priorizar nuevos recursos de Twitch durante el baneo.
- [x] Repriorizar la validación visual de miniaturas de Twitch hasta que la plataforma vuelva a estar disponible.

# Prioridad temporal de redes sociales
- [x] Mostrar una advertencia visible de que Twitch está temporalmente baneado.
- [x] Priorizar YouTube e Instagram en la sección de redes y retirar la interacción principal de Twitch mientras dure el aviso.
- [x] Validar y publicar el ajuste sin afectar clips, comentarios, búsqueda, modo oscuro ni footer.
- [x] Forzar un nuevo artefacto de producción para propagar la prioridad de YouTube e Instagram y el aviso de Twitch.

# Ajuste de controles del encabezado
- [x] Renombrar el botón Enlaces como Redes Sociales y retirar el botón duplicado de Redes Sociales.
- [x] Añadir únicamente botones compactos individuales tipo cápsula, enlazados a sus respectivas fuentes.
- [x] Validar y publicar el cambio sin alterar clips, contenidos, comentarios, búsqueda, modo oscuro ni footer.
- [x] Forzar un nuevo artefacto de producción para propagar los botones individuales del encabezado.

# Encabezado móvil y colores de marca
- [x] Sustituir los controles múltiples del encabezado móvil por un único botón de menú accesible.
- [x] Mantener los botones de escritorio y cambiar sus colores para usar la paleta existente del sitio.
- [x] Validar el comportamiento en móvil y escritorio y publicar sin alterar el resto de la página.
- [x] Forzar un nuevo artefacto de producción para propagar el botón Menú en móvil.

# Renombre y avisos de disponibilidad
- [x] Renombrar la identidad visible y el título principal del sitio como BrayantheClips, retirando 2025.
- [x] Crear un cartel rojo intenso con el aviso de baneo temporal de Twitch proporcionado.
- [x] Crear un cartel verde con el aviso de streams en Kick proporcionado.
- [x] Validar contenido, contraste, responsive y publicación sin alterar las demás secciones.
- [x] Ajustar la copia del aviso de Twitch para que coincida exactamente con el texto proporcionado.
- [x] Verificar explícitamente en móvil y escritorio que los avisos y el encabezado conservan un layout correcto tras la republicación.
- [x] Validar de forma comprobable el contraste y la legibilidad de los avisos en ambos temas antes de cerrar la entrega.
- [x] Confirmar en brayantheclips2025.manus.space el layout del encabezado y ambos avisos en escritorio y móvil después de la propagación final.
- [x] Repetir en brayantheclips2025.manus.space la medición de contraste en temas claro y oscuro y confirmar al menos 4.5:1.
- [x] Verificar explícitamente en escritorio de brayantheclips2025.manus.space el layout del encabezado y de ambos avisos tras la propagación final.
