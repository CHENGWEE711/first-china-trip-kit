"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export function CopyChineseAddress({ address, label }: { address: string; label: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(address);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }
  return (
    <div>
      <button type="button" onClick={copyAddress} aria-label={`Copy Chinese address for ${label}`} className="inline-flex min-h-11 items-center gap-2 rounded-md border border-jade/30 bg-paper px-3 py-2 text-sm font-bold text-jade hover:bg-mist focus-visible:outline focus-visible:outline-2 focus-visible:outline-jade">
        {status === "copied" ? <><Check size={16} aria-hidden="true" /> Copied</> : <><Copy size={16} aria-hidden="true" /> Copy Chinese address</>}
      </button>
      <p className="mt-1 text-xs text-ink/70" role="status">{status === "error" ? "Select the address above and copy it manually." : status === "copied" ? "Ready to paste into your map or ride app." : ""}</p>
    </div>
  );
}
