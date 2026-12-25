// Code splitting: the sales report (and whatever heavy library it uses) is downloaded only when someone opens it.
import { lazy, Suspense, useState } from "react";

const SalesReport = lazy(() => import("./SalesReport.tsx"));

export function ReportsPage() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Show the sales report
      </button>
      {open && (
        <Suspense fallback={<p role="status">Loading the report…</p>}>
          <SalesReport />
        </Suspense>
      )}
    </>
  );
}
