# Project TODO

- [x] Integrar miniaturas reales en clips y videos
- [x] Implementar lazy loading para miniaturas
- [x] Integrar sistema de comentarios de Disqus con shortname brayantheclips2025
- [x] Verificar compilación y pruebas del sistema de comentarios
- [x] Guardar checkpoint de la integración de Disqus
- [ ] Revisar y corregir los errores reportados en el sitio (bloqueado por la configuración externa de Disqus)
- [ ] Configurar el shortname `brayantheclips2025` en Disqus y autorizar los dominios publicados
- [ ] Validar en el navegador publicado que el widget de Disqus renderiza correctamente
- [x] Reemplazar la carga indefinida de Disqus por un estado de carga y un fallback visible con diagnóstico
- [ ] Validar y endurecer la detección de carga del widget de Disqus tras autorizar los dominios publicados.
- [x] Revisar la documentación oficial de Disqus Universal Code y ajustar la implementación del embed.
- [ ] Diagnosticar el error actual de carga del widget de Disqus en el sitio publicado y documentar la causa.
- [ ] Añadir un fallback de colores RGB/hex para evitar que Disqus falle al analizar variables OKLCH.
- [ ] Añadir cache-busting controlado al script embed.js de Disqus para evitar reutilizar una carga fallida en el navegador.
- [ ] Reemplazar la carga dinámica de Disqus por un iframe directo conservando el shortname técnico del foro.
