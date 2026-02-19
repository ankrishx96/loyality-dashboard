"use client";

import { AlertTriangle, Home, RefreshCcw } from "lucide-react";

export default function GlobalError() {
  const goHome = () => (window.location.href = "/");
  const retry = () => window.location.reload();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="mx-auto max-w-md text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-orange-100 text-orange-600">
          <AlertTriangle className="h-8 w-8" />
        </div>

        <h1 className="text-3xl font-semibold text-foreground">
          Something went wrong
        </h1>

        <p className="mt-3 text-sm text-muted-foreground">
          An unexpected error occurred while processing your request. Please try
          again or return to the overview.
        </p>

        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            onClick={retry}
            className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow hover:opacity-90"
          >
            <RefreshCcw className="h-4 w-4" />
            Retry
          </button>

          {/* <button
            onClick={goHome}
            className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
          >
            <Home className="h-4 w-4" />
            Go to Overview
          </button> */}
        </div>
      </div>
    </div>
  );
}
