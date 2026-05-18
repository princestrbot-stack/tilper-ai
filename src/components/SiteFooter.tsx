export function SiteFooter() {
  return (
    <footer className="border-t border-border/40 bg-background/40">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-primary">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-primary-foreground" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M4 7l8 5 8-5M4 12l8 5 8-5M4 17l8 5 8-5" />
              </svg>
            </span>
            <span className="font-semibold">Tilper</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            The AI app builder for ambitious builders.
          </p>
        </div>
        {[
          { title: "Product", links: ["Builder", "Templates", "Changelog", "Roadmap"] },
          { title: "Resources", links: ["Docs", "Guides", "API", "Status"] },
          { title: "Company", links: ["About", "Blog", "Careers", "Contact"] },
        ].map((col) => (
          <div key={col.title}>
            <h4 className="text-sm font-semibold">{col.title}</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {col.links.map((l) => (
                <li key={l}><a href="#" className="transition hover:text-foreground">{l}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border/40 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Tilper Labs. Built with electrons and intent.
      </div>
    </footer>
  );
}
