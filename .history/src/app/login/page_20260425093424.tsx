import { login } from "./actions";
import Image from "next/image";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const showError = error === "1";

  return (
    <div className="flex h-screen w-full">
      <section className="hidden w-1/2 items-center justify-center bg-[#12918E] lg:flex">
        <div className="flex flex-col items-center gap-6 px-10 text-center text-white">
          <div className="grid place-items-center rounded-2xl border border-white/20 bg-white/10 p-10 shadow-sm backdrop-blur">
            <div className="flex flex-col items-center gap-4">
              <Image
                src="/V_ConvergeLogo_White.png"
                alt="Converge ICT Solutions"
                width={520}
                height={260}
                priority
                className="h-40 w-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="flex w-full items-center justify-center bg-gray-50 px-4 lg:w-1/2">
        <div className="w-full max-w-md">
          <div className="rounded-xl bg-white p-8 shadow-lg">
            <h1 className="text-center text-2xl font-bold tracking-tight text-gray-900">
              SIGN IN
            </h1>

            <form action={login} className="mt-8 space-y-5">
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="text-xs font-bold uppercase tracking-wide text-gray-700"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="text"
                  autoComplete="username"
                  placeholder="p.valrie.dumadigo@convergeict.com"
                  required
                  className="h-11 w-full rounded-md border border-gray-200 bg-white px-3 text-sm text-gray-900 shadow-sm outline-none transition focus:ring-2 focus:ring-[#12918E]"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="password"
                  className="text-xs font-bold uppercase tracking-wide text-gray-700"
                >
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="••••••••••"
                  required
                  className="h-11 w-full rounded-md border border-gray-200 bg-white px-3 text-sm text-gray-900 shadow-sm outline-none transition focus:ring-2 focus:ring-[#12918E]"
                />
                <div className="flex justify-end">
                  <a
                    href="#"
                    className="text-xs font-bold text-gray-700 transition hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#12918E] focus:ring-offset-2"
                  >
                    Forgot Password?
                  </a>
                </div>
              </div>

              {showError ? (
                <p className="text-sm font-medium text-red-600">
                  Invalid credentials. Please try again.
                </p>
              ) : null}

              <button
                type="submit"
                className="h-11 w-full cursor-pointer rounded-md bg-[#0B8A8A] text-sm font-bold text-white shadow-sm transition hover:brightness-95 active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-[#0B8A8A] focus:ring-offset-2"
              >
                SIGN IN
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

