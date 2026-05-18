import { Link } from "@tanstack/react-router";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-background/60 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary shadow-glow">
            <span className="absolute inset-0 rounded-lg bg-gradient-primary opacity-50 blur-md animate-pulse-glow" />
            <svg viewBox="0 0 24 24" className="relative h-4 w-4 text-primary-foreground" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M4 7l8 5 8-5M4 12l8 5 8-5M4 17l8 5 8-5" />
            </svg>
          </span>
          <span className="text-lg font-semibold tracking-tight">Tilper</span>
          <span className="ml-1 hidden rounded-md border border-primary/30 bg-primary/10 px-1.5 py-0.5 font-mono text-[10px] font-medium text-primary sm:inline">
            v2
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
          <Link to="/" hash="features" className="transition hover:text-foreground">Features</Link>
          <Link to="/" hash="showcase" className="transition hover:text-foreground">Showcase</Link>
          <Link to="/" hash="pricing" className="transition hover:text-foreground">Pricing</Link>
          <Link to="/builder" className="transition hover:text-foreground">Builder</Link>
        </nav>

        <div className="flex items-center gap-2">
          <a href="#" className="hidden text-sm text-muted-foreground transition hover:text-foreground sm:inline">
            Sign in
          </a>
          <Link
            to="/builder"
            className="rounded-lg bg-gradient-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow transition hover:opacity-90"
          >
            Start building
          </Link>
        </div>
      </div>
    </header>
  );
}
