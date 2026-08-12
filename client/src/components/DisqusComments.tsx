import { useEffect, useState } from "react";
import {
  DISQUS_EMBED_SCRIPT_ID,
  DISQUS_SHORTNAME,
  createDisqusConfig,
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

    const disqusConfig = createDisqusConfig({
      identifier,
      title,
      url,
    });

    disqusWindow.disqus_config = disqusConfig;

    let verificationTimeoutId: number | undefined;
    let verificationIntervalId: number | undefined;

    const clearVerification = () => {
      if (verificationTimeoutId !== undefined) {
        window.clearTimeout(verificationTimeoutId);
      }
      if (verificationIntervalId !== undefined) {
        window.clearInterval(verificationIntervalId);
      }
    };

    const verifyWidget = () => {
      const hasRenderedWidget = Boolean(
        thread.querySelector("iframe, .disqus-post, .disqus-comment-count"),
      );
      if (hasRenderedWidget) {
        clearVerification();
        setStatus("ready");
      }
      return hasRenderedWidget;
    };

    const startVerification = () => {
      clearVerification();
      if (verifyWidget()) return;

      verificationIntervalId = window.setInterval(verifyWidget, 250);
      verificationTimeoutId = window.setTimeout(() => {
        if (!verifyWidget()) {
          clearVerification();
          setStatus("error");
        }
      }, 15000);
    };

    const existingScript = document.getElementById(DISQUS_EMBED_SCRIPT_ID);
    if (existingScript && disqusWindow.DISQUS) {
      disqusWindow.DISQUS.reset({
        reload: true,
        config: disqusConfig,
      });
      startVerification();
      return () => {
        clearVerification();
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
    script.onload = startVerification;
    script.onerror = () => {
      // Deja que el verificador agote el plazo: Disqus puede completar la carga
      // después de un evento de red transitorio.
    };
    document.body.appendChild(script);
    startVerification();

    return () => {
      clearVerification();
      script.remove();
      delete disqusWindow.disqus_config;
    };
  }, [identifier, title, url]);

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
