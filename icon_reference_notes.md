# Referencia para iconos de redes

La URL de Flaticon proporcionada por el usuario (`https://www.flaticon.com/free-icons/social-media`) no pudo abrirse porque el filtro de seguridad del navegador bloqueó la solicitud; no se descargó ningún recurso de ese sitio.

La página oficial de marca de Kick (`https://about.kick.com/brand`) sí está disponible y enlaza su logotipo oficial mediante `/img/kick-logo.svg`, además de ofrecer recursos de marca en Brandfolder. Para evitar dependencias externas, hotlinking y problemas de licencia, la implementación del sitio usará un componente SVG local inspirado en el símbolo oficial de Kick, con `currentColor`, tamaño adaptable y etiqueta accesible.

El código actual usa `Radio` de lucide como sustituto genérico de Kick en `Home.tsx`, `KickHub.tsx` y `PlatformClipSwitch.tsx`; el cambio debe reemplazarlo por un componente compartido `KickIcon` sin modificar el comportamiento de navegación.
