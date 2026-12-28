import React, { Suspense } from "react";
import { DeskView } from "@/components/DeskView";

export default function DeskPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-xs text-[var(--muted)]">
          loading desk...
        </div>
      }
    >
      <DeskView />
    </Suspense>
  );
}
