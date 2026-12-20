"use client";

import { FileDown } from "lucide-react";

export const EXPAND_FOR_PRINT_EVENT = "iitduproyash:expand-for-print";

export default function ExportPdfButton() {
  const handleExport = () => {
    window.dispatchEvent(new Event(EXPAND_FOR_PRINT_EVENT));
    // Wait one animation frame + short tick so collapsed topics mount before print dialog
    requestAnimationFrame(() => {
      setTimeout(() => {
        window.print();
      }, 120);
    });
  };

  return (
    <button
      type="button"
      onClick={handleExport}
      className="print:hidden inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground shadow-xs hover:border-accent/60 hover:text-accent cursor-pointer"
    >
      <FileDown className="h-3.5 w-3.5" />
      Export PDF
    </button>
  );
}
