import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

const DisqusComments = lazy(() => import("@/components/DisqusComments"));

function DeferredCommentsPlaceholder({ onLoad }: { onLoad: () => void }) {
  return (
    <section
      id="community"
      className="container pb-16"
      aria-labelledby="comments-heading"
    >
      <article className="disqus-compatible-colors rounded-xl border border-border/20 bg-card p-6 shadow-sm md:p-8">
        <header className="mb-6">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Comunidad
          </p>
          <h2 id="comments-heading" className="text-2xl font-bold text-foreground">
            Comenta sobre tus clips favoritos
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Los comentarios se cargarán al acercarte a esta sección para mantener rápida la portada.
          </p>
        </header>
        <div className="flex min-h-[220px] items-center justify-center rounded-lg border border-border/20 bg-background p-6 text-center">
          <div>
            <p className="text-sm text-muted-foreground">
              Disqus se carga solo cuando lo necesitas.
            </p>
            <Button type="button" variant="outline" className="mt-4" onClick={onLoad}>
              Cargar comentarios
            </Button>
          </div>
        </div>
      </article>
    </section>
  );
}

/** Carga Disqus cuando la sección entra cerca del viewport, evitando bloquear la portada. */
export function DeferredDisqusComments() {
  const [shouldLoad, setShouldLoad] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (shouldLoad) return;

    const sentinel = sentinelRef.current;
    if (!sentinel || !("IntersectionObserver" in window)) {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div ref={sentinelRef}>
      {shouldLoad ? (
        <Suspense fallback={<DeferredCommentsPlaceholder onLoad={() => undefined} />}>
          <DisqusComments />
        </Suspense>
      ) : (
        <DeferredCommentsPlaceholder onLoad={() => setShouldLoad(true)} />
      )}
    </div>
  );
}
