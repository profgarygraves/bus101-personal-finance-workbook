import { Link } from "react-router-dom";
import { useWorkbook } from "../data/store";
import { exportWorkbook } from "../data/persistence";
import { downloadMarkdown } from "../data/markdown";
import { Button } from "../components/ui";
import WorkbookReport from "../components/WorkbookReport";

export default function Portfolio() {
  const wb = useWorkbook((s) => s.workbook);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Your Financial Plan</h1>
          <p className="text-sm text-slate-500">
            Everything you've built, compiled into one document. Print to PDF to submit or keep.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => exportWorkbook(wb)}>
            Export (.json)
          </Button>
          <Button variant="secondary" onClick={() => downloadMarkdown(wb)}>
            Export (.md)
          </Button>
          <Link to="/certificate">
            <Button variant="secondary">🏅 Certificate</Button>
          </Link>
          <Button onClick={() => window.print()}>Print / Save as PDF</Button>
        </div>
      </div>

      <WorkbookReport wb={wb} />
    </div>
  );
}
