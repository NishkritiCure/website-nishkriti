"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/brand/Logo";

const SECTIONS = [
  { key: "global", label: "Global Settings" },
  { key: "home", label: "Home Page" },
  { key: "about", label: "About" },
  { key: "services", label: "Services" },
  { key: "pricing", label: "Pricing" },
  { key: "freeTools", label: "Free Tools" },
  { key: "blog", label: "Blog" },
  { key: "transformations", label: "Transformations" },
  { key: "contact", label: "Contact" },
  { key: "forge", label: "Forge" },
];

function JsonEditor({ data, onChange }: { data: unknown; onChange: (v: unknown) => void }) {
  const [text, setText] = useState(JSON.stringify(data, null, 2));
  const [error, setError] = useState("");

  useEffect(() => {
    setText(JSON.stringify(data, null, 2));
  }, [data]);

  function handleChange(value: string) {
    setText(value);
    try {
      const parsed = JSON.parse(value);
      setError("");
      onChange(parsed);
    } catch {
      setError("Invalid JSON");
    }
  }

  return (
    <div>
      <textarea
        value={text}
        onChange={(e) => handleChange(e.target.value)}
        className="w-full h-[60vh] px-4 py-3 rounded-xl bg-white/[0.02] border border-border focus:border-spring/30 focus:outline-none text-cream text-xs font-mono leading-relaxed resize-none transition-colors"
        spellCheck={false}
      />
      {error && <p className="text-rose text-xs font-mono mt-1">{error}</p>}
    </div>
  );
}

export default function AdminPage() {
  const [content, setContent] = useState<Record<string, unknown> | null>(null);
  const [activeSection, setActiveSection] = useState("global");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/content")
      .then((r) => r.json())
      .then(setContent)
      .catch(() => router.push("/admin/login"));
  }, [router]);

  const handleSectionChange = useCallback((key: string, value: unknown) => {
    if (!content) return;
    setContent({ ...content, [key]: value });
    setSaved(false);
  }, [content]);

  async function handleSave() {
    if (!content) return;
    setSaving(true);
    try {
      const res = await fetch("/api/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      if (res.ok) {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      }
    } catch {
      alert("Failed to save.");
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  }

  if (!content) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="font-mono text-xs text-ink-muted">Loading...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-56 flex-shrink-0 bg-deep/50 border-r border-border p-4 flex flex-col">
        <div className="flex items-center gap-2 mb-6">
          <Logo size={20} />
          <span className="font-mono text-[7px] tracking-[0.2em] uppercase text-spring">Admin</span>
        </div>

        <nav className="flex-1 space-y-0.5">
          {SECTIONS.map((s) => (
            <button
              key={s.key}
              onClick={() => setActiveSection(s.key)}
              className={`w-full text-left px-3 py-2 rounded-lg font-mono text-[8px] tracking-[0.1em] uppercase transition-colors ${
                activeSection === s.key
                  ? "bg-spring/10 text-spring"
                  : "text-ink-muted hover:text-cream hover:bg-white/[0.02]"
              }`}
            >
              {s.label}
            </button>
          ))}
        </nav>

        <div className="space-y-2 mt-4">
          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full py-2 bg-teal hover:bg-teal/90 disabled:opacity-50 text-deep font-semibold text-xs rounded-lg transition-colors"
          >
            {saving ? "Saving..." : saved ? "Saved!" : "Save All Changes"}
          </button>
          <button
            onClick={handleLogout}
            className="w-full py-2 bg-white/[0.03] hover:bg-white/[0.06] text-ink-muted font-mono text-[8px] tracking-[0.1em] uppercase rounded-lg transition-colors"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6">
        <div className="max-w-4xl">
          <div className="flex items-center justify-between mb-6">
            <h1 className="font-display text-xl text-white">
              {SECTIONS.find((s) => s.key === activeSection)?.label}
            </h1>
            {saved && (
              <span className="px-2 py-1 rounded bg-spring/10 font-mono text-[7px] tracking-[0.1em] uppercase text-spring">
                Saved
              </span>
            )}
          </div>

          <JsonEditor
            data={content[activeSection]}
            onChange={(v) => handleSectionChange(activeSection, v)}
          />

          <p className="mt-4 font-mono text-[7px] tracking-[0.1em] text-ink-faint">
            Edit the JSON above and click &quot;Save All Changes&quot;. Changes reflect immediately on the live site.
          </p>
        </div>
      </main>
    </div>
  );
}
