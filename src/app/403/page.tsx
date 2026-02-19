import { Home, ShieldAlert } from "lucide-react";
import Link from "next/link";

export default function ForbiddenPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="mx-auto max-w-md text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-600">
          <ShieldAlert className="h-8 w-8" />
        </div>

        <h1 className="text-3xl font-semibold text-foreground">
          Access Denied
        </h1>

        <p className="mt-3 text-sm text-muted-foreground">
          You don’t have permission to access this page.
          <br />
          If you believe this is a mistake, please contact your administrator.
        </p>

        <div className="mt-8 flex items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow hover:opacity-90"
          >
            <Home className="h-4 w-4" />
            Go to Overview
          </Link>
        </div>
      </div>
    </div>
  );
}
