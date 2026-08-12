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
 * Renderiza el foro de Disqus mediante un iframe directo.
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
    }, 15000);

    return () => window.clearTimeout(timeoutId);
  }, [iframeUrl]);

  return (
    <section className="container pb-16" aria-labelledby="comments-heading">
      <div className="disqus-compatible-colors rounded-xl border border-border bg-card p-6 shadow-sm md:p-8">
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
            className="mb-4 rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground"
            role="status"
            aria-live="polite"
          >
            Cargando comentarios…
          </div>
        )}

        <iframe
          title="Comentarios de Disqus"
          src={iframeUrl}
          className="min-h-[460px] w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          onLoad={() => setStatus("ready")}
          onError={() => setStatus("error")}
        />

        {status === "error" && (
          <div
            className="mt-4 rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground"
            role="alert"
          >
            No se pudo cargar el iframe de comentarios. Comprueba que el foro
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
