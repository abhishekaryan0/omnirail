"use client";

import Image from "next/image";

export function AdminLoginShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] bg-[var(--app-bg)]">
      <div className="mx-auto grid min-h-[100dvh] w-full max-w-[1400px] grid-cols-1 lg:grid-cols-2">
        <aside className="relative hidden flex-col justify-between bg-[#0a0f0d] p-10 text-white lg:flex lg:p-14">
          <div className="inline-flex w-fit rounded-xl bg-black px-3 py-2 ring-1 ring-white/10">
            <Image
              src="/images/omnirail-logo.png"
              alt="OmniRail"
              width={200}
              height={47}
              priority
              className="h-10 w-auto"
            />
          </div>

          <div className="max-w-md space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight text-white">
              OmniRail Admin Console
            </h2>
            <p className="text-sm leading-relaxed text-zinc-300">
              Review agent applications, approve or reject submissions, and
              manage operational details in one place.
            </p>
          </div>

          <p className="text-xs text-zinc-500">
            &copy; {new Date().getFullYear()} OmniRail. Secure access only.
          </p>
        </aside>

        <main className="flex items-center justify-center px-6 py-12 lg:px-16">
          <div className="w-full max-w-md">{children}</div>
        </main>
      </div>
    </div>
  );
}
