import { useRef, useState } from "react";
import { useWorkbook } from "../data/store";
import { exportWorkbook, importWorkbookFromText } from "../data/persistence";
import { downloadMarkdown } from "../data/markdown";
import { Card, Button, SectionTitle } from "../components/ui";

export default function Settings() {
  const wb = useWorkbook((s) => s.workbook);
  const importWorkbook = useWorkbook((s) => s.importWorkbook);
  const reset = useWorkbook((s) => s.reset);
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  const onImport = async (file: File) => {
    try {
      const text = await file.text();
      const next = importWorkbookFromText(text);
      importWorkbook(next);
      setMsg({ kind: "ok", text: `Imported workbook for "${next.profile.nickname || "student"}".` });
    } catch (e) {
      setMsg({ kind: "err", text: e instanceof Error ? e.message : "Could not read that file." });
    }
  };

  const confirmReset = () => {
    if (window.confirm("This erases your workbook on this device. Export a backup first if you want to keep it. Continue?")) {
      reset();
      setMsg({ kind: "ok", text: "Workbook cleared." });
    }
  };

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-extrabold text-slate-900">My Data</h1>

      <Card>
        <SectionTitle>Privacy</SectionTitle>
        <p className="text-sm text-slate-700">
          Your workbook lives only in this browser. Nothing is uploaded to a server. To back it up, move it to
          another device, or submit it to your instructor, export the file below and keep it somewhere safe.
        </p>
      </Card>

      <Card>
        <SectionTitle>Export</SectionTitle>
        <p className="mb-3 text-sm text-slate-700">
          Download your workbook. Last updated {new Date(wb.updatedAt).toLocaleString()}.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => exportWorkbook(wb)}>Download (.json)</Button>
          <Button variant="secondary" onClick={() => downloadMarkdown(wb)}>
            Download (.md)
          </Button>
        </div>
        <p className="mt-2 text-xs text-slate-500">
          JSON re-imports here and into Instructor Mode. Markdown (.md) is great for pasting into a custom GPT or AI
          agent for deeper analysis of your goals and numbers.
        </p>
      </Card>

      <Card>
        <SectionTitle>Import / Restore</SectionTitle>
        <p className="mb-3 text-sm text-slate-700">
          Load a workbook file you exported earlier (or on another device). This replaces what's currently on this
          device.
        </p>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) onImport(f);
            e.target.value = "";
          }}
        />
        <Button variant="secondary" onClick={() => fileRef.current?.click()}>
          Choose a file to import
        </Button>
      </Card>

      <Card className="border-rose-200">
        <SectionTitle>Reset</SectionTitle>
        <p className="mb-3 text-sm text-slate-700">Erase this workbook from this device. Cannot be undone.</p>
        <Button variant="secondary" className="text-rose-700" onClick={confirmReset}>
          Clear my workbook
        </Button>
      </Card>

      {msg && (
        <div
          role="status"
          className={`rounded-xl p-3 text-sm ${msg.kind === "ok" ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"}`}
        >
          {msg.text}
        </div>
      )}
    </div>
  );
}
