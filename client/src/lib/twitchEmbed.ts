/**
 * Construye la URL del reproductor oficial de Twitch para mostrar una vista
 * previa real del clip cuando no existe una miniatura estática disponible.
 */
export function getTwitchClipSlug(clipUrl: string) {
  const match = clipUrl.match(/\/clip\/([^/?#]+)/);
  return match?.[1] ?? null;
}

export function getTwitchClipEmbedUrl(clipUrl: string, parent: string) {
  const clip = getTwitchClipSlug(clipUrl);

  if (!clip || !parent) return null;

  const params = new URLSearchParams({
    clip,
    parent,
    autoplay: "false",
    muted: "true",
  });

  return `https://clips.twitch.tv/embed?${params.toString()}`;
}
