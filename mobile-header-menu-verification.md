# Verificación de encabezado responsive

La vista previa de escritorio mostró el encabezado con los botones individuales `RuitzoLIVE`, `RuitClips`, `@ruitzolive` y `@brayanthecrack_`, junto con Buscar y Redes Sociales. La captura no estuvo disponible, pero los elementos textuales fueron detectados correctamente.

La inspección DOM posterior quedó sin documento disponible, por lo que no devolvió las clases responsive. La implementación utiliza `md:flex` para escritorio y `md:hidden` para el botón de menú único y su panel móvil; la comprobación visual definitiva se realizará en producción tras el checkpoint.

Las dos capturas móviles tomadas inmediatamente después del checkpoint `15e4782e` todavía muestran los controles múltiples, por lo que el dominio público continúa sirviendo el artefacto anterior. Se requiere forzar un artefacto actualizado y volver a validar la vista móvil; no se considera completada la publicación hasta ver el botón único `Menú`.

Después del checkpoint forzado `18e9c3bf`, la consulta pública del HTML aún responde con `application-version: header-source-buttons-2026-08-17`, incluso tras esperar la propagación. Se requiere un segundo forzado de artefacto antes de comprobar el breakpoint móvil.

La segunda publicación propagó el código del menú móvil. La emulación real confirmó `window.innerWidth: 391`, botón **Menú** visible y cápsulas de escritorio ocultas. Al abrirlo, `aria-expanded` cambia a `true` y se muestran 8 controles: Buscar, Redes Sociales y cuatro fuentes individuales, junto con sus elementos de interfaz. Las capturas verifican que los controles usan la paleta del sitio y el contenido principal permanece intacto.
