import { useEffect, useMemo, useState } from "react";
import {
  DISQUS_PAGE_URL,
  DISQUS_SHORTNAME,
  getDisqusIframeUrl,
} from "@shared/disqus";

interface DisqusCommentsProps {
  identifier?: string;
  title?: string;
  url?: string;
}

type DisqusStatus = "loading" | "ready" | "error";

/**
 * Renderiza el foro de Disqus con HTML5 semántico mediante un iframe directo.
 * El shortname identifica el foro y no es una credencial secreta.
 */
export function DisqusComments({
  identifier = "brayantheclips2025-home",
  title = "Los mejores clips de Brayan 2025",
  url = DISQUS_PAGE_URL,
}: DisqusCommentsProps) {
  const [status, setStatus] = useState<DisqusStatus>("loading");
  const iframeUrl = useMemo(
    () => getDisqusIframeUrl({ identifier, title, url, shortname: DISQUS_SHORTNAME }),
    [identifier, title, url],
  );

  useEffect(() => {
    setStatus("loading");
    const timeoutId = window.setTimeout(() => {
      setStatus((currentStatus) =>
        currentStatus === "ready" ? currentStatus : "error",
      );
    }, 12000);

    return () => window.clearTimeout(timeoutId);
  }, [iframeUrl]);

  return (
    <section
      id="community"
      className="container pb-16"
      aria-labelledby="comments-heading"
    >
      <article className="disqus-compatible-colors rounded-xl border border-border bg-card p-6 shadow-sm md:p-8">
        <header className="mb-6">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Comunidad
          </p>
          <h2 id="comments-heading" className="text-2xl font-bold text-foreground">
            Comenta sobre tus clips favoritos
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Inicia sesión en Disqus para compartir tu reacción y conversar con otros visitantes.
          </p>
        </header>

        <div
          id="disqus-frame-container"
          className="relative overflow-hidden rounded-lg border border-border bg-background"
          role="region"
          aria-label="Comentarios de Disqus"
          aria-busy={status === "loading"}
        >
          {status === "loading" && (
            <p
              className="absolute inset-x-0 top-0 z-10 border-b border-border bg-background/95 p-4 text-center text-sm text-muted-foreground"
              role="status"
              aria-live="polite"
            >
              Cargando comentarios…
            </p>
          )}

          <iframe
            title="Comentarios de Disqus"
            src={iframeUrl}
            className="block h-[520px] w-full border-0 bg-white"
            loading="eager"
            referrerPolicy="no-referrer-when-downgrade"
            onLoad={() => setStatus("ready")}
            onError={() => setStatus("error")}
          />
        </div>

        {status === "error" && (
          <aside
            className="mt-4 rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground"
            role="alert"
          >
            <p>
              El navegador no terminó de cargar el panel de comentarios incrustado.
              Puedes abrirlo directamente en Disqus:
            </p>
            <a
              className="mt-3 inline-flex font-semibold text-primary underline underline-offset-4"
              href={iframeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Abrir comentarios de {DISQUS_SHORTNAME}
            </a>
          </aside>
        )}

        <footer className="mt-4 text-xs text-muted-foreground">
          Comentarios administrados por Disqus. Se usa la URL canónica publicada para conservar el hilo.
        </footer>

        <noscript>
          Activa JavaScript para consultar los comentarios administrados por Disqus.
        </noscript>
      </article>
    </section>
  );
}

export default DisqusComments;
