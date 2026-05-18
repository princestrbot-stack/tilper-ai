import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import {
  ArrowUp, Bot, User, Sparkles, Code2, Eye, Terminal, Plus,
  FileCode, Folder, Database, Globe, Loader2, Check
} from "lucide-react";

export const Route = createFileRoute("/builder")({
  head: () => ({
    meta: [
      { title: "Builder · Tilper" },
      { name: "description", content: "Build a full-stack app from a prompt with Tilper." },
    ],
  }),
  component: Builder,
});

type Msg = { role: "user" | "assistant"; content: string; steps?: string[] };

const STARTERS = [
  "A SaaS dashboard with auth and Stripe billing",
  "A markdown notes app with AI summaries",
  "A multi-tenant CRM with team workspaces",
  "A realtime chat app with presence",
];

function Builder() {
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content: "Hey, I'm Tilper. Describe the app you want to build and I'll scaffold it end-to-end — UI, routes, database, auth, and deploys.",
    },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState<"preview" | "code" | "logs">("preview");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, busy]);

  const send = (text: string) => {
    if (!text.trim() || busy) return;
    const userMsg: Msg = { role: "user", content: text };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setBusy(true);

    const steps = [
      "Analyzing requirements",
      "Designing data schema",
      "Scaffolding routes & components",
      "Wiring backend & auth",
      "Generating tests",
      "Deploying to edge",
    ];
    setTimeout(() => {
      setMessages((m) => [...m, {
        role: "assistant",
        content: `I'll build that for you. Spinning up the workspace and breaking it into ${steps.length} stages — you can watch it happen in the preview on the right.`,
        steps,
      }]);
      setBusy(false);
    }, 900);
  };

  return (
    <div className="flex h-screen flex-col bg-background text-foreground">
      <header className="flex h-14 items-center justify-between border-b border-border bg-background/80 px-4 backdrop-blur">
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-primary shadow-glow">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-primary-foreground" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M4 7l8 5 8-5M4 12l8 5 8-5M4 17l8 5 8-5" />
              </svg>
            </span>
            <span className="font-semibold">Tilper</span>
          </Link>
          <span className="text-muted-foreground">/</span>
          <span className="rounded-md border border-border bg-card px-2 py-1 font-mono text-xs">
            untitled-project
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium hover:bg-card/70">
            Share
          </button>
          <button className="rounded-md bg-gradient-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow-glow">
            Deploy
          </button>
        </div>
      </header>

      <div className="grid flex-1 overflow-hidden md:grid-cols-[420px_1fr]">
        {/* Chat */}
        <div className="flex flex-col border-r border-border bg-background/40">
          <div className="flex-1 overflow-y-auto px-4 py-5">
            <div className="space-y-5">
              {messages.map((m, i) => (
                <Message key={i} msg={m} />
              ))}
              {busy && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-primary" />
                  Tilper is thinking…
                </div>
              )}
              <div ref={endRef} />
            </div>

            {messages.length <= 1 && (
              <div className="mt-8">
                <p className="mb-2 text-xs uppercase tracking-wider text-muted-foreground">Try</p>
                <div className="grid gap-2">
                  {STARTERS.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="rounded-lg border border-border bg-card/60 px-3 py-2.5 text-left text-sm transition hover:border-primary/40 hover:bg-card"
                    >
                      <Sparkles className="mr-2 inline h-3.5 w-3.5 text-primary" />
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); send(input); }}
            className="border-t border-border bg-background/60 p-3"
          >
            <div className="relative rounded-xl border border-border bg-card focus-within:border-primary/60 focus-within:shadow-glow">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); }
                }}
                rows={3}
                placeholder="Describe your app, feature, or change…"
                className="w-full resize-none bg-transparent px-3 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none"
              />
              <div className="flex items-center justify-between border-t border-border px-2 py-1.5">
                <button type="button" className="rounded p-1.5 text-muted-foreground transition hover:bg-muted hover:text-foreground">
                  <Plus className="h-3.5 w-3.5" />
                </button>
                <button
                  type="submit"
                  disabled={!input.trim() || busy}
                  className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-primary text-primary-foreground shadow-glow transition disabled:opacity-40"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Workspace */}
        <div className="flex flex-col bg-gradient-to-br from-background to-card/40">
          <div className="flex h-11 items-center gap-1 border-b border-border bg-background/40 px-3">
            {([
              ["preview", Eye, "Preview"],
              ["code", Code2, "Code"],
              ["logs", Terminal, "Logs"],
            ] as const).map(([id, Icon, label]) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition ${
                  tab === id
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </button>
            ))}
            <div className="ml-auto flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
              <span className="flex h-1.5 w-1.5 rounded-full bg-primary animate-pulse-glow" />
              ready
            </div>
          </div>

          <div className="flex-1 overflow-auto p-4">
            {tab === "preview" && <PreviewPane />}
            {tab === "code" && <CodePane />}
            {tab === "logs" && <LogsPane />}
          </div>
        </div>
      </div>
    </div>
  );
}

function Message({ msg }: { msg: Msg }) {
  const isUser = msg.role === "user";
  return (
    <div className={`flex gap-3 ${isUser ? "flex-row-reverse" : ""}`}>
      <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
        isUser ? "bg-muted" : "bg-gradient-primary shadow-glow"
      }`}>
        {isUser ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5 text-primary-foreground" />}
      </div>
      <div className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-sm ${
        isUser ? "bg-primary/15 text-foreground" : "bg-card border border-border"
      }`}>
        <p className="leading-relaxed">{msg.content}</p>
        {msg.steps && (
          <div className="mt-3 space-y-1.5 border-t border-border/60 pt-3">
            {msg.steps.map((s, i) => (
              <div key={i} className="flex items-center gap-2 text-xs">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-primary/20 text-primary">
                  <Check className="h-2.5 w-2.5" />
                </span>
                <span className="text-muted-foreground">{s}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function PreviewPane() {
  return (
    <div className="mx-auto max-w-4xl">
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-card">
        <div className="flex items-center gap-2 border-b border-border bg-background/60 px-3 py-2">
          <div className="flex gap-1">
            <span className="h-2 w-2 rounded-full bg-destructive/60" />
            <span className="h-2 w-2 rounded-full bg-accent/60" />
            <span className="h-2 w-2 rounded-full bg-primary/60" />
          </div>
          <div className="ml-2 flex-1 rounded-md bg-background/80 px-2 py-1 font-mono text-[11px] text-muted-foreground">
            preview.tilper.app
          </div>
        </div>
        <div className="relative grid gap-4 p-8">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="flex h-1.5 w-1.5 rounded-full bg-primary animate-pulse-glow" />
            Live preview waiting for first build…
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {["Users", "Revenue", "Sessions"].map((k) => (
              <div key={k} className="rounded-lg border border-border bg-background/60 p-4">
                <div className="text-xs text-muted-foreground">{k}</div>
                <div className="mt-1 h-6 w-20 rounded bg-muted animate-shimmer" />
                <div className="mt-2 h-2 w-16 rounded bg-muted/60" />
              </div>
            ))}
          </div>
          <div className="rounded-lg border border-border bg-background/60 p-4">
            <div className="text-xs text-muted-foreground">Recent activity</div>
            <div className="mt-3 space-y-2">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="h-7 w-7 rounded-full bg-muted" />
                  <div className="flex-1 space-y-1.5">
                    <div className="h-2 w-1/2 rounded bg-muted" />
                    <div className="h-2 w-1/3 rounded bg-muted/60" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CodePane() {
  const files = [
    { name: "src/", icon: Folder, indent: 0 },
    { name: "routes/", icon: Folder, indent: 1 },
    { name: "index.tsx", icon: FileCode, indent: 2, active: true },
    { name: "dashboard.tsx", icon: FileCode, indent: 2 },
    { name: "components/", icon: Folder, indent: 1 },
    { name: "Chart.tsx", icon: FileCode, indent: 2 },
    { name: "schema.sql", icon: Database, indent: 0 },
    { name: "wrangler.toml", icon: Globe, indent: 0 },
  ];
  return (
    <div className="grid h-full gap-4 md:grid-cols-[220px_1fr]">
      <div className="rounded-lg border border-border bg-card/60 p-3 font-mono text-xs">
        {files.map((f, i) => (
          <div
            key={i}
            className={`flex items-center gap-1.5 rounded px-2 py-1 ${
              f.active ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground"
            }`}
            style={{ paddingLeft: `${f.indent * 12 + 8}px` }}
          >
            <f.icon className="h-3 w-3" />
            {f.name}
          </div>
        ))}
      </div>
      <pre className="overflow-auto rounded-lg border border-border bg-card/60 p-4 font-mono text-xs leading-relaxed">
{`import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "@/components/Dashboard";

export const Route = createFileRoute("/")({
  component: Home,
  loader: async () => {
    const stats = await db
      .select()
      .from(metrics)
      .where(eq(metrics.org, ctx.org));
    return { stats };
  },
});

function Home() {
  const { stats } = Route.useLoaderData();
  return <Dashboard stats={stats} />;
}`}
      </pre>
    </div>
  );
}

function LogsPane() {
  const lines = [
    { t: "10:42:01", lvl: "info", msg: "Workspace booted in 312ms" },
    { t: "10:42:02", lvl: "info", msg: "Connected to Postgres (eu-west)" },
    { t: "10:42:03", lvl: "ok", msg: "Agent: frontend-builder online" },
    { t: "10:42:03", lvl: "ok", msg: "Agent: schema-architect online" },
    { t: "10:42:04", lvl: "info", msg: "Awaiting prompt…" },
  ];
  return (
    <div className="rounded-lg border border-border bg-card/60 p-4 font-mono text-xs">
      {lines.map((l, i) => (
        <div key={i} className="flex gap-3">
          <span className="text-muted-foreground">{l.t}</span>
          <span className={
            l.lvl === "ok" ? "text-primary" : l.lvl === "info" ? "text-accent" : "text-muted-foreground"
          }>
            [{l.lvl}]
          </span>
          <span>{l.msg}</span>
        </div>
      ))}
      <div className="mt-1 flex items-center gap-1 text-muted-foreground">
        <span>$</span>
        <span className="h-3 w-1.5 bg-primary animate-blink" />
      </div>
    </div>
  );
}
