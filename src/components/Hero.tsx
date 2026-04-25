"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export function Hero() {
  const [showAbout, setShowAbout] = useState(false);

  return (
    <section className="relative isolate overflow-hidden">
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{ backgroundImage: "url('/landingpagepic.png')" }}
      />
      <div className="absolute inset-0 -z-15 bg-white/70" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(1200px_circle_at_20%_10%,rgba(18,145,142,0.12),transparent_55%),radial-gradient(900px_circle_at_80%_20%,rgba(18,145,142,0.1),transparent_55%),radial-gradient(900px_circle_at_50%_90%,rgba(18,145,142,0.08),transparent_55%)]" />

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
            className="mt-6 text-balance text-4xl font-semibold tracking-tight text-primary drop-shadow-[0_8px_20px_rgba(0,0,0,0.16)] sm:text-6xl"
          >
            Converge ICT Solutions Inc.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Link
              href="#solutions"
              className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-primary px-7 text-sm font-bold text-white shadow-[0_18px_60px_rgba(18,145,142,0.35)] transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-primary/70 focus:ring-offset-2 focus:ring-offset-white sm:w-auto"
            >
              Explore Solutions
            </Link>
            <button
              type="button"
              onClick={() => setShowAbout((prev) => !prev)}
              className="inline-flex h-12 w-full items-center justify-center rounded-xl border border-primary/20 bg-white px-7 text-sm font-semibold text-primary backdrop-blur transition hover:bg-primary/5 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-white sm:w-auto"
            >
              Company Overview
            </button>
          </motion.div>
          {showAbout ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.02 }}
              className="mx-auto mt-8 max-w-3xl rounded-3xl border border-primary/10 bg-white/85 p-6 text-left text-sm leading-7 text-zinc-700 shadow-[0_16px_40px_rgba(15,23,42,0.08)] backdrop-blur"
            >
              <p className="font-semibold text-primary">About Converge ICT Solutions, Inc.</p>
              <p className="mt-3">
                Converge ICT Solutions, Inc. is the fastest-growing broadband service and technology provider in the Philippines. We are the first to operate an end-to-end pure fiber internet network in the country, delivering fast, reliable, and tailor-fit connectivity to Filipinos across all major islands.
              </p>
            </motion.div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
