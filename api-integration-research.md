# Investigación inicial de APIs oficiales

## YouTube Data API v3

La referencia oficial de [Channels](https://developers.google.com/youtube/v3/docs/channels) indica que el recurso de canal expone `snippet`, `contentDetails` y `statistics`. En estadísticas están `viewCount`, `subscriberCount`, `hiddenSubscriberCount` y `videoCount`; el número de suscriptores puede estar redondeado a tres cifras significativas. El método `channels.list` permite obtener canales por identificador y debe consumirse desde el servidor para no exponer credenciales.

La API oficial se documenta en [YouTube Data API Reference](https://developers.google.com/youtube/v3/docs). Para la página de canales se necesitará una clave de Google/YouTube y los identificadores reales de `RuitzoLIVE` y `RuitClips`, o resolverlos previamente a partir de sus handles.

## Meta Instagram Graph API

La documentación oficial de [Instagram Platform](https://developers.facebook.com/documentation/instagram-platform) y la referencia de [Instagram Media Insights](https://developers.facebook.com/documentation/instagram-platform/reference/instagram-media/insights) son las fuentes previstas para métricas de publicaciones y reels. La página de Media Insights devolvió temporalmente un error de disponibilidad al abrirla desde el navegador, por lo que no se asumirá ningún campo adicional sin validar la versión vigente de la documentación.

La integración de Instagram requerirá una cuenta profesional de Instagram (Business o Creator), un recurso de Meta/Facebook correctamente vinculado y un token con permisos suficientes. La API no debe tratarse como una fuente pública universal para cualquier cuenta personal; si las cuentas no cumplen esos requisitos, la página debe mostrar un estado seguro de métricas no disponibles, no datos simulados.

## Arquitectura propuesta

La navegación tendrá un botón principal `Redes Sociales` con subbotones internos para `/youtube` y `/instagram`. La página `/` conservará exclusivamente clips de Twitch, avisos, tendencias, búsqueda, Disqus y funciones actuales. Las páginas nuevas mostrarán sus canales respectivos, enlaces oficiales, tarjetas de contenido y un panel de métricas que consuma procedimientos tRPC del servidor con estados de carga, error, último refresco y fallback vacío.

Para métricas casi en tiempo real se propone lectura bajo demanda y refresco controlado desde el servidor, no polling de minuto a minuto desde el navegador. La disponibilidad de métricas depende de que el usuario proporcione las credenciales oficiales y permisos de cada proveedor.

## Referencias

[1]: https://developers.google.com/youtube/v3/docs/channels "Channels | YouTube Data API"
[2]: https://developers.google.com/youtube/v3/docs "API Reference | YouTube Data API"
[3]: https://developers.facebook.com/documentation/instagram-platform "Instagram Platform | Meta for Developers"
[4]: https://developers.facebook.com/documentation/instagram-platform/reference/instagram-media/insights "Instagram Media Insights | Meta for Developers"

Este documento es una nota de diseño interna y deberá reescribirse como documentación final cuando se confirme la arquitectura y se hayan validado las credenciales.

## Decisiones pendientes

1. Confirmar si la prioridad es solo lectura bajo demanda o refresco periódico automático.
2. Confirmar que las cuentas de Instagram son profesionales y que el usuario puede proporcionar un token de Meta con los permisos correspondientes.
3. Confirmar la clave de Google/YouTube y los identificadores de los canales, o autorizar la resolución por handle.
4. Definir si se publican métricas agregadas de canal y contenido, o también insights detallados por reel/video.
5. La frase «Manus 1.6» no se interpreta como una API externa ni se aplicará como cambio de modelo sin confirmación explícita; se continuará dentro del proyecto actual.

Última actualización: 2026-08-17.

Autor: Manus AI.

## References

[1]: https://developers.google.com/youtube/v3/docs/channels "Channels | YouTube Data API"
[2]: https://developers.google.com/youtube/v3/docs "API Reference | YouTube Data API"
[3]: https://developers.facebook.com/documentation/instagram-platform "Instagram Platform | Meta for Developers"
[4]: https://developers.facebook.com/documentation/instagram-platform/reference/instagram-media/insights "Instagram Media Insights | Meta for Developers"

Este documento permanece como borrador de trabajo hasta que se confirmen credenciales y alcance.

## Verificación de producción del artefacto 04bd7e4f

La navegación a `https://brayantheclips2025.manus.space/youtube?youtube-release=04bd7e4f` confirmó que la página pública no contiene la clave ni ningún parámetro secreto visible, pero todavía presenta los valores anteriores hardcodeados (`12.4K`/`1.2M` para RuitzoLIVE y `5.8K`/`450K` para RuitClips) y no muestra la fecha de sincronización ni el botón `Actualizar métricas` del código local. El dominio está sirviendo un artefacto anterior; por ello no se marca como verificación final y se requiere una republicación forzada con un identificador de aplicación renovado.

## Guía oficial para Instagram API

La documentación oficial de Meta indica que Instagram Platform trabaja con cuentas profesionales Business y Creator. Hay dos configuraciones: Instagram API con Instagram Login, que usa un token de usuario de Instagram y no requiere Página de Facebook; e Instagram API con Facebook Login, que usa un token de usuario o Página de Facebook y requiere una Página vinculada. Ambas pueden ofrecer Insights para las cuentas autorizadas.[5]

Meta distingue Standard Access y Advanced Access. Standard Access está limitado a cuentas que el desarrollador administra o a usuarios con roles en la aplicación; Advanced Access es necesario cuando la aplicación atiende cuentas profesionales que no se poseen o administran y requiere App Review y Business Verification.[5]

La página oficial de Business Discovery se abrió sin contenido visible en esta sesión, por lo que no se deben prometer métricas de una cuenta ajena sin validar la ruta vigente y los permisos de Meta. Como regla de diseño, `@ruitzolive` puede usar Insights solo con autorización propia; `@brayanthecrack_` debe permanecer en modo de perfil/enlace público salvo que su propietario autorice la app.

### Referencias adicionales

[5]: https://developers.facebook.com/documentation/instagram-platform/overview "Instagram Platform Overview | Meta for Developers"
[6]: https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-facebook-login/business-discovery "Business Discovery | Meta for Developers"

## Kick Public API verificada

La documentación oficial de Kick confirma que el App Access Token se obtiene con `POST https://id.kick.com/oauth/token` usando `client_credentials`, `client_id` y `client_secret`. El endpoint oficial de canales es `GET https://api.kick.com/public/v1/channels?slug=brayanthecrack`, y devuelve información pública del canal y del stream cuando existe. El endpoint documentado de livestreams es `GET /public/v2/livestreams`; no aparece un endpoint oficial de listado de clips en el índice actual de APIs.[7] [8] [9]

La prueba local de Kick Hub confirmó que la integración devuelve banner público, estado **Offline**, categoría no disponible cuando no hay stream activo, hora de consulta y el aviso honesto de que la API pública actual no expone listado oficial de clips. No se muestran Client ID, Client Secret ni access token en la interfaz.

[7]: https://docs.kick.com/getting-started/generating-tokens-oauth2-flow "OAuth 2.1 | Kick Dev Docs"
[8]: https://docs.kick.com/apis/channels "Channels | Kick Dev Docs"
[9]: https://docs.kick.com/apis/livestreams "Livestreams | Kick Dev Docs"
