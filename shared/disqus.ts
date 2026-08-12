export const DISQUS_SHORTNAME = "brayantheclips2025";
export const DISQUS_EMBED_SCRIPT_ID = "disqus-embed-script";
export const DISQUS_PAGE_URL = "https://brayantheclips2025.manus.space/";

export interface DisqusPageConfig {
  identifier: string;
  title: string;
  url: string;
}

export interface DisqusConfigContext {
  page?: DisqusPageConfig;
  forum?: string;
}

export function createDisqusConfig(
  config: Omit<DisqusPageConfig, "url"> & { url?: string },
) {
  return function (this: DisqusConfigContext) {
    this.page = {
      identifier: config.identifier,
      title: config.title,
      url: config.url ?? DISQUS_PAGE_URL,
    };
    this.forum = DISQUS_SHORTNAME;
  };
}

export function getDisqusEmbedUrl(shortname: string = DISQUS_SHORTNAME) {
  return `https://${shortname}.disqus.com/embed.js`;
}
