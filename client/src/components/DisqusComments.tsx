import { useEffect } from "react";
import {
  DISQUS_EMBED_SCRIPT_ID,
  DISQUS_SHORTNAME,
  getDisqusEmbedUrl,
} from "@shared/disqus";

interface DisqusCommentsProps {
  identifier?: string;
  title?: string;
  url?: string;
}

/**
 * Inserta el hilo de comentarios de Disqus de forma segura en una aplicación SPA.
 * El shortname identifica el sitio configurado en Disqus y no es una credencial secreta.
 */
export function DisqusComments({
  identifier = "brayantheclips2025-home",
  title = "Los mejores clips de Brayan 2025",
  url,
}: DisqusCommentsProps) {
  useEffect(() => {
    const thread = document.getElementById("disqus_thread");
    if (!thread) return;

    thread.innerHTML = "";

    const disqusWindow = window as typeof window & {
      disqus_config?: () => void;
      DISQUS?: { reset: (options: { reload: boolean; config: () => void }) => void };
    };

    const disqusConfig = function (this: {
      page?: { identifier: string; title: string; url: string };
    }) {
      this.page = {
        identifier,
        title,
        url: url ?? window.location.href,
      };
    };

    disqusWindow.disqus_config = disqusConfig;

    const existingScript = document.getElementById(DISQUS_EMBED_SCRIPT_ID);
    if (existingScript) {
      if (disqusWindow.DISQUS) {
        disqusWindow.DISQUS.reset({
          reload: true,
          config: disqusWindow.disqus_config,
        });
      }
      return;
    }

    const script = document.createElement("script");
    script.id = DISQUS_EMBED_SCRIPT_ID;
    script.src = getDisqusEmbedUrl(DISQUS_SHORTNAME);
    script.setAttribute("data-timestamp", String(Date.now()));
    script.async = true;
    document.body.appendChild(script);

    return () => {
      script.remove();
      delete disqusWindow.disqus_config;
    };
  }, [identifier, title, url]);

  return (
    <section className="container pb-16" aria-labelledby="comments-heading">
      <div className="rounded-xl border border-border bg-card p-6 shadow-sm md:p-8">
        <div className="mb-6">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Comunidad
          </p>
          <h2 id="comments-heading" className="text-2xl font-bold text-foreground">
            Comenta sobre tus clips favoritos
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Inicia sesión en Disqus para compartir tu reacción y conversar con otros visitantes.
          </p>
        </div>
        <div id="disqus_thread" />
        <noscript>
          Activa JavaScript para consultar los comentarios administrados por Disqus.
        </noscript>
      </div>
    </section>
  );
}

export default DisqusComments;
