import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import {
  Sparkles, Zap, Code2, Database, Globe, Shield, GitBranch, Cpu,
  Rocket, Layers, Bot, ArrowRight, Check, Play,
  Lock, CreditCard, Mail, Image as ImageIcon, BarChart3, Users,
  Webhook, Workflow, Bell, Search, FileCode, Smartphone, Languages,
  Palette, TestTube, History, Cloud, Key
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tilper — Build full-stack apps from a prompt" },
      { name: "description", content: "Tilper is an AI app builder that ships production-ready full-stack apps in seconds. Faster, smarter, more powerful than Replit." },
      { property: "og:title", content: "Tilper — Build full-stack apps from a prompt" },
      { property: "og:description", content: "Ship production-ready apps in seconds with the most powerful AI builder." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <Hero />
      <LogoBar />
      <Features />
      <Showcase />
      <Comparison />
      <Pricing />
      <CTA />
      <SiteFooter />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-hero">
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px] animate-pulse-glow" />

      <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-20 md:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-medium text-primary backdrop-blur">
            <span className="flex h-1.5 w-1.5 rounded-full bg-primary animate-pulse-glow" />
            Now with multi-agent build mode
            <ArrowRight className="h-3 w-3" />
          </div>

          <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
            Build full-stack apps <br />
            at the speed of <span className="text-gradient">thought.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            Tilper is the AI app builder that turns a single prompt into a production-ready
            web app — frontend, backend, database, deploy. No setup. No friction.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/builder"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition hover:scale-[1.02]"
            >
              <Sparkles className="h-4 w-4" />
              Start building free
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Link>
            <a
              href="#showcase"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/40 px-6 py-3.5 text-sm font-semibold backdrop-blur transition hover:bg-card/70"
            >
              <Play className="h-3.5 w-3.5" />
              Watch 60-sec demo
            </a>
          </div>

          <div className="mt-6 flex items-center justify-center gap-5 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-primary" /> No credit card</span>
            <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-primary" /> Deploy in 1 click</span>
            <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-primary" /> Own your code</span>
          </div>
        </div>

        <BuilderPreview />
      </div>
    </section>
  );
}

function BuilderPreview() {
  return (
    <div className="relative mx-auto mt-16 max-w-5xl">
      <div className="absolute -inset-4 bg-gradient-primary opacity-30 blur-3xl" />
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-elevated">
        <div className="flex items-center justify-between border-b border-border bg-background/60 px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-accent/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-primary/70" />
            </div>
            <span className="ml-3 font-mono text-xs text-muted-foreground">tilper.app / workspace</span>
          </div>
          <span className="rounded-md border border-primary/40 bg-primary/10 px-2 py-0.5 font-mono text-[10px] text-primary">
            ● live
          </span>
        </div>

        <div className="grid md:grid-cols-[320px_1fr]">
          <div className="border-r border-border bg-background/30 p-4">
            <div className="rounded-lg border border-border bg-card/60 p-3">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Bot className="h-3.5 w-3.5 text-primary" /> Tilper agent
              </div>
              <p className="mt-2 text-sm">
                Build a SaaS dashboard with auth, Stripe billing, and a usage analytics page.
              </p>
            </div>
            <div className="mt-3 space-y-2">
              {[
                { t: "Scaffolding routes & layout", done: true },
                { t: "Generating Postgres schema", done: true },
                { t: "Wiring Stripe checkout", done: true },
                { t: "Building analytics dashboard", done: false },
                { t: "Deploying to edge", done: false },
              ].map((s, i) => (
                <div key={i} className="flex items-center gap-2 rounded-md px-2 py-1.5 text-xs">
                  <span className={`flex h-4 w-4 items-center justify-center rounded-full ${s.done ? "bg-primary/20 text-primary" : "border border-border text-muted-foreground"}`}>
                    {s.done ? <Check className="h-2.5 w-2.5" /> : <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse-glow" />}
                  </span>
                  <span className={s.done ? "text-foreground" : "text-muted-foreground"}>{s.t}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative min-h-[320px] bg-gradient-to-br from-background to-card p-6">
            <div className="absolute inset-0 grid-bg opacity-30" />
            <div className="relative grid gap-4 md:grid-cols-3">
              {[
                { label: "MRR", value: "$48.2K", trend: "+12.4%" },
                { label: "Active users", value: "2,847", trend: "+5.1%" },
                { label: "Churn", value: "1.2%", trend: "-0.3%" },
              ].map((c) => (
                <div key={c.label} className="rounded-xl border border-border bg-card/70 p-4 backdrop-blur">
                  <div className="text-xs text-muted-foreground">{c.label}</div>
                  <div className="mt-1 text-2xl font-semibold tracking-tight">{c.value}</div>
                  <div className="mt-1 text-xs text-primary">{c.trend}</div>
                </div>
              ))}
            </div>
            <div className="relative mt-4 h-32 rounded-xl border border-border bg-card/70 p-4">
              <div className="text-xs text-muted-foreground">Revenue · last 30d</div>
              <svg viewBox="0 0 400 80" className="mt-2 h-20 w-full">
                <defs>
                  <linearGradient id="g" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.68 0.21 255)" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="oklch(0.68 0.21 255)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0,60 L40,50 L80,55 L120,40 L160,42 L200,30 L240,32 L280,20 L320,22 L360,12 L400,8 L400,80 L0,80 Z" fill="url(#g)" />
                <path d="M0,60 L40,50 L80,55 L120,40 L160,42 L200,30 L240,32 L280,20 L320,22 L360,12 L400,8" fill="none" stroke="oklch(0.78 0.18 220)" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LogoBar() {
  const logos = ["Vercel", "Stripe", "Linear", "Notion", "Supabase", "Cloudflare"];
  return (
    <section className="border-y border-border/40 bg-background/40 py-8">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-center text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Trusted by builders shipping at
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-60">
          {logos.map((l) => (
            <span key={l} className="font-display text-lg font-semibold tracking-tight">{l}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  const features = [
    { icon: Bot, title: "Multi-agent build mode", desc: "Specialized agents for frontend, backend, schema, and tests collaborate in parallel." },
    { icon: Zap, title: "Sub-second iteration", desc: "Hot-patched live preview updates as the agent writes — see changes instantly." },
    { icon: Database, title: "Real database, real auth", desc: "Postgres, row-level security, OAuth, and storage — provisioned automatically." },
    { icon: Globe, title: "Deploy to the edge", desc: "Every push goes global. SSL, CDN, custom domains. Zero config." },
    { icon: GitBranch, title: "Git-native workflow", desc: "Branch, diff, review, and merge. Your code stays portable — export anytime." },
    { icon: Shield, title: "Production-grade by default", desc: "Type-safe routes, env secrets, automated security scans on every change." },
    { icon: Cpu, title: "Runs on frontier models", desc: "GPT-5.5, Gemini 3 Pro, Claude. Tilper picks the right model per task." },
    { icon: Layers, title: "Composable & extensible", desc: "Drop in MCP tools, custom components, your own APIs. Tilper adapts." },
    { icon: Rocket, title: "One-click publish", desc: "Ship your app to a live URL in under 10 seconds. Rollback in one click." },
    { icon: Lock, title: "Auth, baked in", desc: "Email, magic links, Google, Apple, and SSO — wired into your schema." },
    { icon: CreditCard, title: "Stripe & Paddle ready", desc: "Subscriptions, one-time, metered billing. Webhooks generated for you." },
    { icon: Mail, title: "Transactional email", desc: "Beautiful templates, custom domains, deliverability built-in." },
    { icon: ImageIcon, title: "AI image generation", desc: "Generate, edit, and embed images directly from prompts inside your app." },
    { icon: BarChart3, title: "Analytics out of the box", desc: "Page views, conversions, funnels — instrumented without writing code." },
    { icon: Users, title: "Team collaboration", desc: "Multiplayer editing, comments, and shared previews for your whole team." },
    { icon: Webhook, title: "Webhooks & integrations", desc: "Native connectors for Slack, GitHub, Linear, Notion, and 100+ more." },
    { icon: Workflow, title: "Visual workflows", desc: "Drag-and-drop automations for cron jobs, queues, and background tasks." },
    { icon: Bell, title: "Push & in-app notifications", desc: "Realtime delivery to web, mobile, and email from a single API." },
    { icon: Search, title: "Full-text & vector search", desc: "Semantic search and RAG with zero infrastructure to manage." },
    { icon: FileCode, title: "Export to GitHub", desc: "Two-way sync with your repo. No lock-in, ever." },
    { icon: Smartphone, title: "Mobile-first preview", desc: "Live preview on every device size with one-tap viewport switching." },
    { icon: Languages, title: "i18n out of the box", desc: "Auto-translated UI strings and locale routing for 40+ languages." },
    { icon: Palette, title: "Design system aware", desc: "Tilper respects your tokens, fonts, and brand colors throughout." },
    { icon: TestTube, title: "Auto-generated tests", desc: "Unit, integration, and E2E tests written alongside every feature." },
    { icon: History, title: "Time-travel history", desc: "Every change is a checkpoint. Restore any state in one click." },
    { icon: Cloud, title: "Managed infra", desc: "Auto-scaling, backups, observability — all handled for you." },
    { icon: Key, title: "Secrets vault", desc: "Encrypted env vars synced across previews and production." },
  ];
  return (
    <section id="features" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Capabilities</span>
          <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
            Everything you need. <br />
            <span className="text-gradient">Nothing you don't.</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Tilper isn't a wrapper around a chat box. It's a complete build environment
            engineered around agentic code generation.
          </p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border/60 md:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="group relative bg-card p-6 transition hover:bg-card/60">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 text-primary transition group-hover:bg-primary/25">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold">{f.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Showcase() {
  const apps = [
    { name: "Linear-style issue tracker", time: "2m 14s", tags: ["Next.js", "Postgres", "Realtime"] },
    { name: "AI customer support bot", time: "1m 48s", tags: ["RAG", "Vector DB", "Webhooks"] },
    { name: "Marketplace with Stripe Connect", time: "3m 02s", tags: ["Auth", "Payments", "Email"] },
    { name: "Internal admin dashboard", time: "1m 22s", tags: ["RBAC", "Charts", "CSV export"] },
    { name: "Multi-tenant SaaS starter", time: "2m 51s", tags: ["Orgs", "Billing", "Quotas"] },
    { name: "Realtime collaborative editor", time: "3m 40s", tags: ["CRDT", "Presence", "WS"] },
  ];
  return (
    <section id="showcase" className="border-t border-border/40 bg-background/40 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Showcase</span>
            <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
              Built in minutes, <br className="md:hidden" />
              not months.
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground">
            Real apps generated end-to-end by Tilper. Click any card to fork and remix.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {apps.map((a, i) => (
            <div
              key={a.name}
              className="group relative overflow-hidden rounded-2xl border border-border bg-gradient-card p-5 shadow-card transition hover:-translate-y-1 hover:shadow-elevated"
            >
              <div className="relative mb-5 h-32 overflow-hidden rounded-xl border border-border bg-background">
                <div className="absolute inset-0 grid-bg opacity-50" />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20" />
                <div className="absolute left-4 top-4 flex gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-destructive/60" />
                  <span className="h-1.5 w-1.5 rounded-full bg-accent/60" />
                  <span className="h-1.5 w-1.5 rounded-full bg-primary/60" />
                </div>
                <div className="absolute bottom-4 left-4 right-4 space-y-1.5">
                  <div className="h-2 w-3/4 rounded-full bg-foreground/20" />
                  <div className="h-2 w-1/2 rounded-full bg-foreground/10" />
                </div>
                <span className="absolute right-3 top-3 rounded-md bg-background/80 px-1.5 py-0.5 font-mono text-[10px] text-primary backdrop-blur">
                  #{String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{a.name}</h3>
                <span className="font-mono text-xs text-muted-foreground">{a.time}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {a.tags.map((t) => (
                  <span key={t} className="rounded-md border border-border bg-background/40 px-2 py-0.5 text-[11px] text-muted-foreground">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Comparison() {
  const rows = [
    ["Time to first deploy", "~30 sec", "Hours"],
    ["Multi-agent generation", "Yes", "No"],
    ["Type-safe by default", "Yes", "Partial"],
    ["Real database & auth", "1-click", "Manual"],
    ["Edge deploys", "Built-in", "Add-on"],
    ["Export your code", "Anytime", "Limited"],
  ];
  return (
    <section className="py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">vs. The competition</span>
          <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
            Why teams move to <span className="text-gradient">Tilper.</span>
          </h2>
        </div>

        <div className="mt-12 overflow-hidden rounded-2xl border border-border bg-card shadow-card">
          <div className="grid grid-cols-3 border-b border-border bg-background/40 px-6 py-4 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            <span>Capability</span>
            <span className="text-center text-primary">Tilper</span>
            <span className="text-center">Replit & others</span>
          </div>
          {rows.map((r, i) => (
            <div key={i} className="grid grid-cols-3 items-center border-b border-border/60 px-6 py-4 text-sm last:border-b-0">
              <span className="text-muted-foreground">{r[0]}</span>
              <span className="flex items-center justify-center gap-1.5 font-semibold text-foreground">
                <Check className="h-4 w-4 text-primary" /> {r[1]}
              </span>
              <span className="text-center text-muted-foreground">{r[2]}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const tiers = [
    {
      name: "Hobby",
      price: "Free",
      desc: "For tinkerers and weekend builders.",
      features: ["50 builds / month", "Public projects", "Community support", "Tilper subdomain"],
      cta: "Start free",
    },
    {
      name: "Pro",
      price: "$29",
      suffix: "/mo",
      desc: "For builders shipping real products.",
      features: ["Unlimited builds", "Private projects", "Custom domains", "Priority models (GPT-5.5, Gemini 3 Pro)", "Edge deploys"],
      cta: "Start 14-day trial",
      featured: true,
    },
    {
      name: "Team",
      price: "$99",
      suffix: "/mo",
      desc: "For teams shipping together.",
      features: ["Everything in Pro", "Multi-seat workspaces", "Shared environments", "SOC 2 + audit logs", "Dedicated agent capacity"],
      cta: "Talk to sales",
    },
  ];
  return (
    <section id="pricing" className="border-t border-border/40 bg-background/40 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Pricing</span>
          <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
            Start free. Scale when you ship.
          </h2>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={`relative rounded-2xl border p-7 transition ${
                t.featured
                  ? "border-primary/50 bg-card shadow-glow"
                  : "border-border bg-card/60 hover:bg-card"
              }`}
            >
              {t.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-primary px-3 py-1 text-[11px] font-semibold text-primary-foreground shadow-glow">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-semibold">{t.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{t.desc}</p>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="text-4xl font-bold tracking-tight">{t.price}</span>
                {t.suffix && <span className="text-muted-foreground">{t.suffix}</span>}
              </div>
              <ul className="mt-6 space-y-2.5 text-sm">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
              <button
                className={`mt-7 w-full rounded-lg py-2.5 text-sm font-semibold transition ${
                  t.featured
                    ? "bg-gradient-primary text-primary-foreground shadow-glow hover:opacity-90"
                    : "border border-border bg-background/40 hover:bg-background"
                }`}
              >
                {t.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="absolute inset-0 bg-hero" />
      <div className="absolute left-1/2 top-1/2 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[120px]" />
      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <Rocket className="mx-auto h-10 w-10 text-primary animate-float" />
        <h2 className="mt-5 text-4xl font-bold tracking-tight md:text-6xl">
          Your next app is <br />
          <span className="text-gradient">one prompt away.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-muted-foreground">
          Join thousands of builders shipping faster than they thought possible.
        </p>
        <Link
          to="/builder"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-7 py-4 text-base font-semibold text-primary-foreground shadow-glow transition hover:scale-[1.02]"
        >
          <Code2 className="h-4 w-4" />
          Open the builder
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
