import { logout } from "./login/actions";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <div className="flex min-h-full flex-col bg-zinc-50">
      <header className="sticky top-0 z-10 border-b border-zinc-200/80 bg-white/70 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <span
              aria-hidden
              className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"
            />
            <p className="text-sm font-semibold tracking-tight text-zinc-950 sm:text-base">
              Converge OJT Portfolio
            </p>
          </div>

          <form action={logout}>
            <Button type="submit" variant="outline">
              Logout
            </Button>
          </form>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10">
        <div className="space-y-6">
          <Card>
            <CardHeader className="space-y-1">
              <CardTitle className="text-xl tracking-tight text-zinc-950">
                Dashboard
              </CardTitle>
              <CardDescription>
                You&apos;re signed in. Tell me what sections to add next.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Separator />
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-xl border border-dashed border-zinc-200 bg-white p-6">
                  <p className="text-sm font-medium text-zinc-900">
                    Section placeholder
                  </p>
                  <p className="mt-1 text-sm text-zinc-600">
                    We&apos;ll replicate the layout style (not the content) from{" "}
                    <span className="font-medium text-zinc-900">
                      convergeict.com
                    </span>
                    .
                  </p>
                </div>
                <div className="rounded-xl border border-dashed border-zinc-200 bg-white p-6" />
                <div className="rounded-xl border border-dashed border-zinc-200 bg-white p-6" />
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
