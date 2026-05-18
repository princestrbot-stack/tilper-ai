import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  Check,
  Code2,
  Copy,
  ExternalLink,
  Eye,
  Globe,
  Loader2,
  Paperclip,
  Plus,
  Rocket,
  Terminal,
  X,
  Zap,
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

type Power = (typeof POWER_LEVELS)[number];

type Attachment = {
  id: string;
  name: string;
  sizeLabel: string;
  typeLabel: string;
};

type BuildSnapshot = {
  title: string;
  summary: string;
  stageLabel: string;
  stages: string[];
  logs: string[];
  files: string[];
  metrics: Array<{ label: string; value: string; trend: string }>;
};

type Msg = {
  role: "user" | "assistant";
  content: string;
  steps?: string[];
  attachments?: Attachment[];
};

const STARTERS = [
  "A SaaS dashboard with auth and Stripe billing",
  "A markdown notes app with AI summaries",
  "A realtime chat app with presence",
  "A multi-tenant CRM with team workspaces",
];

const POWER_LEVELS = ["Very Low", "Low", "Medium", "High", "Very High"] as const;

const POWER_META: Record<Power, { desc: string; dots: number; depth: string; stageCount: number }> = {
  "Very Low": { desc: "Fastest · drafts & tweaks", dots: 1, depth: "one-pass draft", stageCount: 3 },
  Low: { desc: "Quick edits", dots: 2, depth: "lean planning", stageCount: 4 },
  Medium: { desc: "Balanced — recommended", dots: 3, depth: "product-ready planning", stageCount: 5 },
  High: { desc: "Deeper reasoning", dots: 4, depth: "multi-pass reasoning", stageCount: 6 },
  "Very High": { desc: "Maximum capability", dots: 5, depth: "full system design", stageCount: 7 },
};

function Builder() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [power, setPower] = useState<Power>("Medium");
  const [powerOpen, setPowerOpen] = useState(false);
  const [view, setView] = useState<"chat" | "workspace">("chat");
  const [tab, setTab] = useState<"preview" | "code" | "logs">("preview");
  const [queuedFiles, setQueuedFiles] = useState<Attachment[]>([]);
  const [workspace, setWorkspace] = useState<BuildSnapshot>(() => createBuildSnapshot("A modern SaaS dashboard", "Medium", []));
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [publishOpen, setPublishOpen] = useState(false);
  const [publishStatus, setPublishStatus] = useState<"idle" | "publishing" | "live">("idle");
  const [publishedUrl, setPublishedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const startPublish = () => {
    setPublishOpen(true);
    if (publishStatus === "live") return;
    setPublishStatus("publishing");
    setTimeout(() => {
      const slug = slugifyPrompt(messages.find((m) => m.role === "user")?.content ?? "tilper-app");
      setPublishedUrl(`https://${slug}.tilper.app`);
      setPublishStatus("live");
    }, 1600);
  };

  const copyUrl = async () => {
    if (!publishedUrl) return;
    try {
      await navigator.clipboard.writeText(publishedUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  const send = (text: string) => {
    if (!text.trim() || busy) return;
    const prompt = text.trim();
    const attachments = queuedFiles;
    const nextWorkspace = createBuildSnapshot(prompt, power, attachments);

    setMessages((m) => [...m, { role: "user", content: prompt, attachments }]);
    setInput("");
    setQueuedFiles([]);
    setBusy(true);
    setWorkspace(nextWorkspace);
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content: createAssistantReply(prompt, power, attachments, nextWorkspace),
          steps: nextWorkspace.stages,
        },
      ]);
      setBusy(false);
      if (view === "chat") {
        setTab("preview");
      }
    }, 700);
  };

  const handleFilesSelected = (fileList: FileList | null) => {
    if (!fileList?.length) return;

    const incoming = Array.from(fileList).map((file, index) => ({
      id: `${file.name}-${file.lastModified}-${index}`,
      name: file.name,
      sizeLabel: formatFileSize(file.size),
      typeLabel: formatFileType(file.type, file.name),
    }));

    setQueuedFiles((current) => {
      const merged = [...current];
      incoming.forEach((file) => {
        if (!merged.some((item) => item.id === file.id)) {
          merged.push(file);
        }
      });
      return merged;
    });

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const removeQueuedFile = (id: string) => {
    setQueuedFiles((current) => current.filter((file) => file.id !== id));
  };

  const empty = messages.length === 0;

  return (
    <div className="flex h-dvh overflow-hidden bg-background text-foreground">
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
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

        <button
          onClick={startPublish}
          className="hidden items-center gap-1.5 rounded-md bg-gradient-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow-glow md:inline-flex"
        >
          <Rocket className="h-3.5 w-3.5" />
          Publish
        </button>
      </header>

      <div className="grid min-h-0 flex-1 overflow-hidden md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        {/* Chat column */}
        <section className={`min-h-0 overflow-hidden ${view === "chat" ? "flex" : "hidden"} flex-col md:flex`}>
          <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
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
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  className="hidden"
                  onChange={(e) => handleFilesSelected(e.target.files)}
                />
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); }
                  }}
                  rows={1}
                  placeholder="Message Tilper…"
                    className="block max-h-40 min-h-[60px] w-full resize-none bg-transparent px-4 pt-3 pb-1 text-sm placeholder:text-muted-foreground focus:outline-none"
                />
                  {queuedFiles.length > 0 && (
                    <div className="flex flex-wrap gap-2 px-3 pb-2">
                      {queuedFiles.map((file) => (
                        <div
                          key={file.id}
                          className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-2.5 py-1 text-xs text-foreground"
                        >
                          <Paperclip className="h-3.5 w-3.5 text-primary" />
                          <span>{file.name}</span>
                          <span className="text-muted-foreground">{file.sizeLabel}</span>
                          <button
                            type="button"
                            onClick={() => removeQueuedFile(file.id)}
                            className="rounded-full p-0.5 text-muted-foreground transition hover:bg-muted hover:text-foreground"
                            aria-label={`Remove ${file.name}`}
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                <div className="flex items-center justify-between gap-2 px-2 pb-2">
                  <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                        aria-label="Attach files"
                      >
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
          className={`min-h-0 overflow-hidden flex-col border-border bg-gradient-to-br from-background to-card/40 md:flex md:border-l ${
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
            {tab === "preview" && <PreviewPane workspace={workspace} />}
            {tab === "code" && <CodePane workspace={workspace} />}
            {tab === "logs" && <LogsPane workspace={workspace} />}
          </div>
        </section>
      </div>
      </div>
      {publishOpen && (
        <PublishModal
          status={publishStatus}
          url={publishedUrl}
          copied={copied}
          onCopy={copyUrl}
          onClose={() => setPublishOpen(false)}
          onRepublish={() => {
            setPublishStatus("publishing");
            setTimeout(() => setPublishStatus("live"), 1400);
          }}
        />
      )}
    </div>
  );
}

function PublishModal({
  status, url, copied, onCopy, onClose, onRepublish,
}: {
  status: "idle" | "publishing" | "live";
  url: string | null;
  copied: boolean;
  onCopy: () => void;
  onClose: () => void;
  onRepublish: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm">
      <button aria-label="Close" className="absolute inset-0" onClick={onClose} />
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-border bg-card shadow-elevated">
        <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-primary shadow-glow">
              <Rocket className="h-3.5 w-3.5 text-primary-foreground" />
            </span>
            <h2 className="text-sm font-semibold">Publish your app</h2>
          </div>
          <button onClick={onClose} className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="space-y-4 p-5">
          {status === "publishing" && (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="mt-4 text-sm font-medium">Shipping to the edge…</p>
              <p className="mt-1 text-xs text-muted-foreground">SSL, CDN, and DNS propagating globally.</p>
            </div>
          )}
          {status === "live" && url && (
            <>
              <div className="flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/10 px-3 py-2 text-xs text-primary">
                <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-primary" />
                Live · deployed in 1.6s
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2">
                <Globe className="h-4 w-4 shrink-0 text-primary" />
                <span className="flex-1 truncate font-mono text-xs">{url}</span>
                <button onClick={onCopy} className="rounded p-1 text-muted-foreground transition hover:bg-muted hover:text-foreground">
                  {copied ? <Check className="h-3.5 w-3.5 text-primary" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
                <a href={url} target="_blank" rel="noreferrer" className="rounded p-1 text-muted-foreground transition hover:bg-muted hover:text-foreground">
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-1">
                {[
                  ["Region", "Global"],
                  ["SSL", "Auto"],
                  ["CDN", "Edge"],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-lg border border-border bg-background/50 px-2.5 py-2 text-center">
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{k}</div>
                    <div className="mt-0.5 text-xs font-semibold">{v}</div>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2 pt-1">
                <button
                  onClick={onRepublish}
                  className="flex-1 rounded-md border border-border bg-background px-3 py-2 text-xs font-medium transition hover:bg-muted"
                >
                  Republish
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 rounded-md bg-gradient-primary px-3 py-2 text-xs font-semibold text-primary-foreground shadow-glow"
                >
                  Done
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function slugifyPrompt(text: string) {
  const base = text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .split(/\s+/)
    .slice(0, 3)
    .join("-");
  const suffix = Math.random().toString(36).slice(2, 6);
  return `${base || "tilper-app"}-${suffix}`;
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
        <div className="max-w-[85%] space-y-2 rounded-2xl bg-primary px-4 py-2.5 text-sm text-primary-foreground">
          <p>{msg.content}</p>
          {msg.attachments && msg.attachments.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {msg.attachments.map((file) => (
                <div
                  key={file.id}
                  className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-2.5 py-1 text-[11px]"
                >
                  <Paperclip className="h-3 w-3" />
                  <span>{file.name}</span>
                  <span className="opacity-80">{file.sizeLabel}</span>
                </div>
              ))}
            </div>
          )}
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

function PreviewPane({ workspace }: { workspace: BuildSnapshot }) {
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
            {workspace.stageLabel}
          </div>
          <div>
            <h2 className="text-lg font-semibold">{workspace.title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{workspace.summary}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {workspace.metrics.map((metric) => (
              <div key={metric.label} className="rounded-lg border border-border bg-background/60 p-4">
                <div className="text-xs text-muted-foreground">{metric.label}</div>
                <div className="mt-1 text-2xl font-semibold tracking-tight">{metric.value}</div>
                <div className="mt-1 text-xs text-primary">{metric.trend}</div>
              </div>
            ))}
          </div>
          <div className="rounded-lg border border-border bg-background/60 p-4">
            <div className="text-xs text-muted-foreground">Execution plan</div>
            <div className="mt-3 grid gap-2">
              {workspace.stages.map((stage, index) => (
                <div key={stage} className="flex items-center gap-2 text-sm">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/20 text-primary">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{index + 1}. {stage}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CodePane({ workspace }: { workspace: BuildSnapshot }) {
  return (
    <pre className="overflow-auto rounded-lg border border-border bg-card/60 p-4 font-mono text-xs leading-relaxed">
{`${workspace.files.map((file) => `// ${file}`).join("\n")}

import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return <h1>${workspace.title}</h1>;
}`}
    </pre>
  );
}

function LogsPane({ workspace }: { workspace: BuildSnapshot }) {
  const lines = workspace.logs.map((msg, index) => ({
    t: `10:42:${String(index + 1).padStart(2, "0")}`,
    lvl: index === workspace.logs.length - 1 ? "ok" : "info",
    msg,
  }));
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

function createAssistantReply(prompt: string, power: Power, attachments: Attachment[], workspace: BuildSnapshot) {
  const attachmentLine = attachments.length
    ? ` I pulled in ${attachments.length} attachment${attachments.length > 1 ? "s" : ""} (${attachments.map((file) => file.name).join(", ")}) so I can use them as source material.`
    : "";

  return `I mapped “${prompt}” into a ${POWER_META[power].depth} build run at ${power} power.${attachmentLine} The workspace now has ${workspace.stages.length} active stages, generated files, and updated runtime logs instead of a generic placeholder response.`;
}

function createBuildSnapshot(prompt: string, power: Power, attachments: Attachment[]): BuildSnapshot {
  const cleanedPrompt = prompt.replace(/[.?!]+$/g, "").trim() || "New app";
  const attachmentNames = attachments.map((file) => file.name);
  const meta = POWER_META[power];
  const title = toTitleCase(cleanedPrompt.slice(0, 52));

  const baseStages = [
    "Map product requirements",
    "Shape app information architecture",
    "Generate UI routes and layout system",
    "Wire interactive components",
    "Assemble backend contracts",
    "Verify preview behavior",
    "Polish and harden output",
  ].slice(0, meta.stageCount);

  const files = [
    "src/routes/index.tsx",
    "src/components/AppShell.tsx",
    "src/components/BuilderPanel.tsx",
    "src/lib/app-config.ts",
  ];

  if (/auth|login|sign in|account/i.test(prompt)) files.push("src/lib/auth.ts");
  if (/stripe|billing|payment/i.test(prompt)) files.push("src/lib/billing.ts");
  if (/chat|message|assistant|ai/i.test(prompt)) files.push("src/routes/api/chat.ts");
  if (attachmentNames.length) files.push(...attachmentNames.map((name) => `uploads/${name}`));

  return {
    title,
    summary: `${meta.desc} applied to ${cleanedPrompt.toLowerCase()}${attachmentNames.length ? ` with ${attachmentNames.length} reference file${attachmentNames.length > 1 ? "s" : ""}` : ""}.`,
    stageLabel: `${meta.stageCount} active stages · ${meta.depth}`,
    stages: baseStages,
    files,
    logs: [
      `Booted builder with ${power} power profile`,
      `Parsed prompt: ${cleanedPrompt}`,
      ...(attachmentNames.length ? [`Indexed attachments: ${attachmentNames.join(", ")}`] : []),
      `Generated ${files.length} workspace artifacts`,
      `Prepared preview plan with ${baseStages.length} execution steps`,
    ],
    metrics: [
      { label: "Routes", value: String(Math.max(3, Math.ceil(cleanedPrompt.length / 10))), trend: `+${meta.stageCount}` },
      { label: "Files", value: String(files.length), trend: `+${attachments.length}` },
      { label: "Depth", value: String(meta.dots) + "/5", trend: power },
    ],
  };
}

function formatFileSize(size: number) {
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

function formatFileType(type: string, name: string) {
  if (type) return type.split("/").pop()?.toUpperCase() ?? "FILE";
  const extension = name.split(".").pop();
  return extension ? extension.toUpperCase() : "FILE";
}

function toTitleCase(input: string) {
  return input
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 6)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
