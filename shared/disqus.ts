export const DISQUS_SHORTNAME = "brayantheclips2025";
export const DISQUS_EMBED_SCRIPT_ID = "disqus-embed-script";
export const DISQUS_PAGE_URL = "https://brayantheclips2025.manus.space/";

export function getDisqusEmbedUrl(shortname: string = DISQUS_SHORTNAME) {
  return `https://${shortname}.disqus.com/embed.js`;
}
