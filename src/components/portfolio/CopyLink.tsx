"use client";

import { Check, Link2 } from "lucide-react";
import { useState } from "react";

export default function CopyLink() {
  const [status, setStatus] = useState<"ready" | "copied" | "manual">("ready");

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.origin + window.location.pathname);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  return (
    <div className="copy-link" aria-live="polite">
      <button type="button" onClick={copy}>
        {status === "copied" ? <Check size={16}/> : <Link2 size={16}/>}
        {status === "copied" ? "Link copied" : "Copy portfolio link"}
      </button>
      {status === "manual" && <input aria-label="Copy this portfolio URL" readOnly
        value={window.location.origin + window.location.pathname} onFocus={e => e.target.select()} />}
    </div>
  );
}
