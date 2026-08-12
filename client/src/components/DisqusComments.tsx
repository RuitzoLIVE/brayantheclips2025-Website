import { useEffect, useState } from "react";
import {
  DISQUS_EMBED_SCRIPT_ID,
  DISQUS_PAGE_URL,
  DISQUS_SHORTNAME,
  getDisqusEmbedUrl,
} from "@shared/disqus";

interface DisqusCommentsProps {
  identifier?: string;
  title?: string;
  url?: string;
}

type DisqusStatus = "loading" | "ready" | "error";

/**
 * Inserta el hilo de comentarios de Disqus de forma segura en una aplicación SPA.
 * El shortname identifica el sitio configurado en Disqus y no es una credencial secreta.
 */
export function DisqusComments({
  identifier = "brayantheclips2025-home",
  title = "Los mejores clips de Brayan 2025",
  url,
}: DisqusCommentsProps) {
  const [status, setStatus] = useState<DisqusStatus>("loading");

  useEffect(() => {
    const thread = document.getElementById("disqus_thread");
    if (!thread) return;

    thread.innerHTML = "";
    setStatus("loading");

    const disqusWindow = window as typeof window & {
      disqus_config?: () => void;
      DISQUS?: {
        reset: (options: { reload: boolean; config: () => void }) => void;
      };
    };

    const disqusConfig = function (this: {
      page?: { identifier: string; title: string; url: string };
    }) {
      this.page = {
        identifier,
        title,
        url: url ?? DISQUS_PAGE_URL,
      };
    };

    disqusWindow.disqus_config = disqusConfig;

    let verificationId: number | undefined;
    const verifyWidget = () => {
      const hasRenderedWidget = Boolean(
        thread.querySelector("iframe, .disqus-post, .disqus-comment-count"),
      );
      setStatus(hasRenderedWidget ? "ready" : "error");
    };

    const existingScript = document.getElementById(DISQUS_EMBED_SCRIPT_ID);
    if (existingScript && disqusWindow.DISQUS) {
      disqusWindow.DISQUS.reset({
        reload: true,
        config: disqusConfig,
      });
      verificationId = window.setTimeout(verifyWidget, 3000);
      return () => {
        window.clearTimeout(verificationId);
        delete disqusWindow.disqus_config;
      };
    }

    // Elimina un script anterior que quedó incompleto para evitar un estado bloqueado.
    existingScript?.remove();

    const script = document.createElement("script");
    script.id = DISQUS_EMBED_SCRIPT_ID;
    script.src = getDisqusEmbedUrl(DISQUS_SHORTNAME);
    script.setAttribute("data-timestamp", String(Date.now()));
    script.async = true;
    script.onload = () => {
      verificationId = window.setTimeout(verifyWidget, 3000);
    };
    script.onerror = () => setStatus("error");
    document.body.appendChild(script);

    const timeoutId = window.setTimeout(() => {
      setStatus("error");
    }, 10000);

    return () => {
      window.clearTimeout(timeoutId);
      window.clearTimeout(verificationId);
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

        {status === "loading" && (
          <div
            className="rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground"
            role="status"
            aria-live="polite"
          >
            Cargando comentarios…
          </div>
        )}

        <div id="disqus_thread" />

        {status === "error" && (
          <div
            className="rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground"
            role="alert"
          >
            No se pudo cargar el widget de comentarios. Comprueba que el shortname
            <strong className="mx-1 text-foreground">{DISQUS_SHORTNAME}</strong>
            esté activo en Disqus y vuelve a intentarlo.
          </div>
        )}

        <noscript>
          Activa JavaScript para consultar los comentarios administrados por Disqus.
        </noscript>
      </div>
    </section>
  );
}

export default DisqusComments;
