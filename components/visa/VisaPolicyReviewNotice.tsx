"use client";

import { useEffect, useState } from "react";
import { AlertTriangle } from "lucide-react";
import { getVisaPolicyReviewWarning } from "@/data/visa/policy-meta";

export function VisaPolicyReviewNotice() {
  const [warning, setWarning] = useState<string | null>(null);
  useEffect(() => {
    const refresh = () => setWarning(getVisaPolicyReviewWarning());
    refresh();
    window.addEventListener("focus", refresh);
    return () => window.removeEventListener("focus", refresh);
  }, []);
  if (!warning) return null;
  return (
    <p role="status" className="mt-4 rounded-md border border-ember/30 bg-sand p-3 text-sm text-ink">
      <AlertTriangle aria-hidden="true" className="mr-2 inline text-ember" size={16} />
      {warning} Check official sources before relying on the screening.
    </p>
  );
}
