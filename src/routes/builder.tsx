import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { ArrowUp, Plus, Zap, Eye, Code2, Terminal, Check, Loader2 } from "lucide-react";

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
  "A realtime chat app with presence",
  "A multi-tenant CRM with team workspaces",
];

const POWER_LEVELS = ["Very Low", "Low", "Medium", "High", "Very High"] as const;
type Power = (typeof POWER_LEVELS)[number];

const POWER_META: Record<Power, { desc: string; dots: number }> = {
  "Very Low": { desc: "Fastest · drafts & tweaks", dots: 1 },
  Low: { desc: "Quick edits", dots: 2 },
  Medium: { desc: "Balanced — recommended", dots: 3 },
  High: { desc: "Deeper reasoning", dots: 4 },
  "Very High": { desc: "Maximum capability", dots: 5 },
};

function Builder() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [power, setPower] = useState<Power>("Medium");
  const [powerOpen, setPowerOpen] = useState(false);
  const [view, setView] = useState<"chat" | "workspace">("chat");
  const [tab, setTab] = useState<"preview" | "code" | "logs">("preview");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  const send = (text: string) => {
    if (!text.trim() || busy) return;
    setMessages((m) => [...m, { role: "user", content: text }]);
    setInput("");
    setBusy(true);
    const steps = [
      "Analyzing requirements",
      "Designing data schema",
      "Scaffolding routes & components",
      "Wiring backend & auth",
      "Deploying preview",
    ];
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content: `Got it — I'll build that at **${power}** power. Breaking it into ${steps.length} stages; watch progress in the workspace.`,
          steps,
        },
      ]);
      setBusy(false);
    }, 900);
  };

  const empty = messages.length === 0;

  return (
    <div className="flex h-[100dvh] flex-col bg-background text-foreground">
      {/* Header */}
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-background/80 px-3 backdrop-blur md:px-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-primary shadow-glow">
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-primary-foreground" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M4 7l8 5 8-5M4 12l8 5 8-5M4 17l8 5 8-5" />
            </svg>
          </span>
          <span className="font-semibold">Tilper</span>
        </Link>

        {/* Mobile view switch */}
        <div className="flex items-center gap-1 rounded-md border border-border bg-card p-0.5 md:hidden">
          <button
            onClick={() => setView("chat")}
            className={`rounded px-2.5 py-1 text-xs font-medium ${view === "chat" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
          >
            Chat
          </button>
          <button
            onClick={() => setView("workspace")}
            className={`rounded px-2.5 py-1 text-xs font-medium ${view === "workspace" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
          >
            Preview
          </button>
        </div>

        <button className="hidden rounded-md bg-gradient-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow-glow md:block">
          Deploy
        </button>
      </header>

      <div className="grid min-h-0 flex-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        {/* Chat column */}
        <section className={`flex min-h-0 flex-col ${view === "chat" ? "flex" : "hidden"} md:flex`}>
          <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto">
            <div className="mx-auto w-full max-w-2xl px-4 py-6">
              {empty ? (
                <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-primary shadow-glow">
                    <svg viewBox="0 0 24 24" className="h-6 w-6 text-primary-foreground" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M4 7l8 5 8-5M4 12l8 5 8-5M4 17l8 5 8-5" />
                    </svg>
                  </div>
                  <h1 className="text-xl font-semibold">What should we build?</h1>
                  <p className="mt-1 text-sm text-muted-foreground">Describe an app and Tilper will scaffold it.</p>
                  <div className="mt-6 grid w-full gap-2">
                    {STARTERS.map((s) => (
                      <button
                        key={s}
                        onClick={() => send(s)}
                        className="rounded-lg border border-border bg-card/60 px-3 py-2.5 text-left text-sm transition hover:border-primary/40 hover:bg-card"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {messages.map((m, i) => (
                    <Message key={i} msg={m} />
                  ))}
                  {busy && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-primary" />
                      Thinking…
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Composer */}
          <div className="shrink-0 border-t border-border bg-background/80 px-3 py-3 backdrop-blur md:px-4">
            <form
              onSubmit={(e) => { e.preventDefault(); send(input); }}
              className="mx-auto w-full max-w-2xl"
            >
              <div className="relative rounded-2xl border border-border bg-card focus-within:border-primary/60 focus-within:shadow-glow">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); }
                  }}
                  rows={1}
                  placeholder="Message Tilper…"
                  className="block max-h-40 w-full resize-none bg-transparent px-4 pt-3 pb-1 text-sm placeholder:text-muted-foreground focus:outline-none"
                />
                <div className="flex items-center justify-between gap-2 px-2 pb-2">
                  <div className="flex items-center gap-1">
                    <button type="button" className="rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground">
                      <Plus className="h-4 w-4" />
                    </button>
                    <PowerSwitcher
                      value={power}
                      onChange={setPower}
                      open={powerOpen}
                      setOpen={setPowerOpen}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={!input.trim() || busy}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow transition disabled:opacity-30"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <p className="mt-2 text-center text-[11px] text-muted-foreground">
                Tilper can make mistakes. Review generated code before shipping.
              </p>
            </form>
          </div>
        </section>

        {/* Workspace column */}
        <section
          className={`min-h-0 flex-col border-border bg-gradient-to-br from-background to-card/40 md:flex md:border-l ${
            view === "workspace" ? "flex" : "hidden md:flex"
          }`}
        >
          <div className="flex h-11 shrink-0 items-center gap-1 border-b border-border bg-background/40 px-3">
            {([
              ["preview", Eye, "Preview"],
              ["code", Code2, "Code"],
              ["logs", Terminal, "Logs"],
            ] as const).map(([id, Icon, label]) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition ${
                  tab === id ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </button>
            ))}
            <div className="ml-auto flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
              <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-primary" />
              ready
            </div>
          </div>
          <div className="min-h-0 flex-1 overflow-auto p-4">
            {tab === "preview" && <PreviewPane />}
            {tab === "code" && <CodePane />}
            {tab === "logs" && <LogsPane />}
          </div>
        </section>
      </div>
    </div>
  );
}

function PowerSwitcher({
  value, onChange, open, setOpen,
}: { value: Power; onChange: (p: Power) => void; open: boolean; setOpen: (o: boolean) => void }) {
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground transition hover:border-primary/50"
      >
        <Zap className="h-3.5 w-3.5 text-primary" />
        <span>{value}</span>
      </button>
      {open && (
        <>
          <button
            type="button"
            aria-label="Close"
            className="fixed inset-0 z-10 cursor-default"
            onClick={() => setOpen(false)}
          />
          <div className="absolute bottom-full left-0 z-20 mb-2 w-60 overflow-hidden rounded-xl border border-border bg-card shadow-xl">
            <div className="border-b border-border px-3 py-2">
              <div className="text-xs font-semibold">Power</div>
              <div className="text-[11px] text-muted-foreground">Trade speed for capability</div>
            </div>
            <div className="p-1">
              {POWER_LEVELS.map((p) => {
                const meta = POWER_META[p];
                const active = p === value;
                return (
                  <button
                    type="button"
                    key={p}
                    onClick={() => { onChange(p); setOpen(false); }}
                    className={`flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm transition ${
                      active ? "bg-primary/10" : "hover:bg-muted"
                    }`}
                  >
                    <div className="flex w-7 gap-0.5">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <span
                          key={i}
                          className={`h-3 w-1 rounded-sm ${i <= meta.dots ? "bg-primary" : "bg-muted"}`}
                        />
                      ))}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium">{p}</div>
                      <div className="text-[11px] text-muted-foreground">{meta.desc}</div>
                    </div>
                    {active && <Check className="h-3.5 w-3.5 text-primary" />}
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function Message({ msg }: { msg: Msg }) {
  if (msg.role === "user") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-2xl bg-primary px-4 py-2.5 text-sm text-primary-foreground">
          {msg.content}
        </div>
      </div>
    );
  }
  return (
    <div className="text-sm leading-relaxed text-foreground">
      <p>{msg.content}</p>
      {msg.steps && (
        <div className="mt-3 space-y-1.5 rounded-lg border border-border bg-card/40 p-3">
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
  );
}

function PreviewPane() {
  return (
    <div className="mx-auto max-w-3xl">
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
        <div className="grid gap-4 p-6">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-primary" />
            Live preview waiting for first build…
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {["Users", "Revenue", "Sessions"].map((k) => (
              <div key={k} className="rounded-lg border border-border bg-background/60 p-4">
                <div className="text-xs text-muted-foreground">{k}</div>
                <div className="mt-1 h-6 w-20 animate-shimmer rounded bg-muted" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function CodePane() {
  return (
    <pre className="overflow-auto rounded-lg border border-border bg-card/60 p-4 font-mono text-xs leading-relaxed">
{`import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return <h1>Hello from Tilper</h1>;
}`}
    </pre>
  );
}

function LogsPane() {
  const lines = [
    { t: "10:42:01", lvl: "info", msg: "Workspace booted in 312ms" },
    { t: "10:42:03", lvl: "ok", msg: "Agent online" },
    { t: "10:42:04", lvl: "info", msg: "Awaiting prompt…" },
  ];
  return (
    <div className="rounded-lg border border-border bg-card/60 p-4 font-mono text-xs">
      {lines.map((l, i) => (
        <div key={i} className="flex gap-3">
          <span className="text-muted-foreground">{l.t}</span>
          <span className={l.lvl === "ok" ? "text-primary" : "text-accent"}>[{l.lvl}]</span>
          <span>{l.msg}</span>
        </div>
      ))}
    </div>
  );
}
