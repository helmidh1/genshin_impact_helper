import { Suspense } from "react";
import { PrototypeShell } from "@/components/prototype/PrototypeShell";

// PROTOTYPE ONLY (Ticket #9) — Throwaway route for UI/UX exploration (?variant=A|B|C).

export default function PrototypePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-xs font-mono text-slate-400">
          Loading UI prototype...
        </div>
      }
    >
      <PrototypeShell />
    </Suspense>
  );
}
