"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-white">
      <div className="absolute inset-0 bg-[radial-gradient(1200px_circle_at_20%_10%,rgba(18,145,142,0.1),transparent_55%),radial-gradient(900px_circle_at_80%_20%,rgba(18,145,142,0.08),transparent_55%),radial-gradient(900px_circle_at_50%_90%,rgba(18,145,142,0.06),transparent_55%)]" />

      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
        animate={{ y: [0, -18, 0], x: [0, 10, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-28 top-10 h-80 w-80 rounded-full bg-primary/8 blur-3xl"
        animate={{ y: [0, 22, 0], x: [0, -12, 0], rotate: [0, -7, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[55%] h-96 w-[42rem] -translate-x-1/2 rounded-[4rem] bg-primary/5 blur-3xl"
        animate={{ scale: [1, 1.05, 1], opacity: [0.55, 0.75, 0.55] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto flex min-h-[78vh] w-full max-w-6xl flex-col justify-center px-4 pb-16 pt-28 sm:pt-32">
        <div className="mx-auto w-full max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary shadow-[0_0_0_1px_rgba(18,145,142,0.1)] backdrop-blur"
          >
            <Sparkles className="h-4 w-4 text-primary" />
            ICT • Fiber • Cloud • Security
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-balance bg-gradient-to-br from-primary via-primary to-primary/80 bg-clip-text text-4xl font-semibold tracking-tight text-transparent sm:text-6xl"
          >
            Converge ICT Solutions Inc.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-7 text-zinc-200/90 sm:text-lg"
          >
            Powering Digital Connectivity Beyond Internet
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Link
              href="#solutions"
              className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-500 px-7 text-sm font-bold text-slate-950 shadow-[0_18px_60px_rgba(56,189,248,0.35)] transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-cyan-300/70 focus:ring-offset-2 focus:ring-offset-slate-950 sm:w-auto"
            >
              Explore Solutions
            </Link>
            <Link
              href="#company"
              className="inline-flex h-12 w-full items-center justify-center rounded-xl border border-white/15 bg-white/5 px-7 text-sm font-semibold text-white/90 backdrop-blur transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-fuchsia-300/50 focus:ring-offset-2 focus:ring-offset-slate-950 sm:w-auto"
            >
              Company Overview
            </Link>
          </motion.div>
        </div>

        <motion.div
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.25 }}
          className="mx-auto mt-14 w-full max-w-5xl"
        >
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-4 shadow-[0_30px_120px_rgba(0,0,0,0.45)] backdrop-blur-xl">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 via-transparent to-fuchsia-500/10" />
            <div className="relative grid gap-4 sm:grid-cols-3">
              {[
                { k: "Network", v: "Fiber-first architecture" },
                { k: "Enterprise", v: "Mission-critical delivery" },
                { k: "Cloud", v: "Scalable digital infrastructure" },
              ].map((item) => (
                <div
                  key={item.k}
                  className="rounded-2xl border border-white/10 bg-black/20 p-4"
                >
                  <p className="text-xs font-semibold text-cyan-200/90">
                    {item.k}
                  </p>
                  <p className="mt-2 text-sm font-medium text-white/90">
                    {item.v}
                  </p>
                </div>
              ))}
            </div>
            <div className="relative mt-4 rounded-2xl border border-white/10 bg-gradient-to-br from-slate-950/40 to-slate-950/10 p-6">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-semibold text-white/70">
                    Abstract tech graphic (placeholder)
                  </p>
                  <p className="mt-2 text-sm text-white/80">
                    Replace this panel with a hero image or motion graphic later.
                  </p>
                </div>
                <div className="text-xs text-white/60">16:9 recommended</div>
              </div>
              <div className="mt-5 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/0">
                <div className="h-full w-full opacity-40 [background-image:linear-gradient(120deg,rgba(255,255,255,0.18)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.12)_50%,rgba(255,255,255,0.12)_75%,transparent_75%,transparent)] [background-size:28px_28px]" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
