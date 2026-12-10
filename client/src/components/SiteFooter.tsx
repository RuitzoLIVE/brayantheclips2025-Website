type SiteFooterProps = {
  className?: string;
};

const SISTER_PAGES = [
  { name: "RuitzoLIVE", url: "https://ruitzolive.blogspot.com" },
  { name: "RuitzoLIVE 2.0", url: "https://ruitzolive-3udqnblu.manus.space/" },
] as const;

export function SiteFooter({ className = "" }: SiteFooterProps) {
  return (
    <footer
      className={`border-t border-border/60 bg-card/80 backdrop-blur-sm ${className}`.trim()}
    >
      <div className="container space-y-6 py-8">
        <div className="space-y-2 text-center text-xs text-muted-foreground sm:text-left">
          <p>© 2026 Ruitzo Studios Media. Todos los derechos reservados.</p>
          <p>
            Sitio dedicado a{" "}
            <a
              href="https://www.twitch.tv/brayanthecrack"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary hover:underline"
            >
              brayanthecrack
            </a>{" "}
            y sus transmisiones alternativas.
          </p>
        </div>

        <section
          aria-labelledby="sister-pages-title"
          className="border-t border-border/50 pt-5"
        >
          <h2
            id="sister-pages-title"
            className="text-center text-sm font-semibold text-foreground sm:text-left"
          >
            Páginas Hermanas
          </h2>
          <nav
            aria-label="Páginas Hermanas"
            className="mt-3 flex flex-wrap justify-center gap-x-6 gap-y-2 sm:justify-start"
          >
            {SISTER_PAGES.map(page => (
              <a
                key={page.name}
                href={page.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground transition-colors hover:text-primary hover:underline"
              >
                {page.name}
              </a>
            ))}
          </nav>
        </section>
      </div>
    </footer>
  );
}

export { SISTER_PAGES };
