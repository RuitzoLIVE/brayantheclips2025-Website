# Verificación del ajuste de bordes de Disqus

El dominio publicado conserva la sección `Comunidad`, el widget `Disqus`, el resto de la página y su contenido sin cambios. Sin embargo, la inspección DOM con el parámetro `border-check=2dec0180` todavía devolvió las clases anteriores `border-border` en el artículo y en `#disqus-frame-container`, aunque el checkpoint local ya contiene `border-border/20`. Esto indica que el artefacto público aún no había propagado el ajuste visual y requiere forzar una nueva publicación antes de marcar la verificación como completada.
