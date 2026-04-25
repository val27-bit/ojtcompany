"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Building2,
  BriefcaseBusiness,
  MapPin,
  NotebookPen,
  Network,
  Server,
  ShieldCheck,
  Radio,
  Film,
  MessageCircle,
  Share2,
  Rss,
} from "lucide-react";

import { GlowCard, ImagePlaceholder } from "@/components/Card";

export function TopNav() {
  return (
    <div className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-6xl px-4 pt-4">
        <div className="flex items-center justify-between rounded-2xl border border-primary/10 bg-white/80 px-4 py-3 shadow-[0_18px_60px_rgba(18,145,142,0.15)] backdrop-blur-xl">
          <Link href="/" className="text-sm font-semibold tracking-tight text-primary">
            Converge ICT Solutions Inc.
          </Link>
          <nav className="hidden items-center gap-5 text-sm text-zinc-600 md:flex">
            <a className="hover:text-primary" href="#company">
              Company
            </a>
            <a className="hover:text-primary" href="#solutions">
              Solutions
            </a>
            <a className="hover:text-primary" href="#showcase">
              Showcase
            </a>
            <a className="hover:text-primary" href="#about">
              About
            </a>
          </nav>
        </div>
      </div>
    </div>
  );
}

export function CompanyInformationSection() {
  return (
    <section id="company" className="mx-auto w-full max-w-6xl px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-3xl text-center"
      >
        <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
          Company Information
        </h2>
      </motion.div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <ImagePlaceholder label="Company image" className="rounded-3xl" />
        <div className="rounded-3xl border border-primary/10 bg-white/90 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Converge ICT Solutions, Inc.
          </p>
          <p className="mt-4 text-sm leading-7 text-zinc-700">
            Converge ICT Solutions, Inc. is the fastest-growing broadband service and technology provider in the Philippines. We are the first to operate an end-to-end pure fiber internet network in the country, delivering fast, reliable, and tailor-fit connectivity to Filipinos across all major islands.
          </p>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
        <GlowCard
          delay={0.05}
          title="Name of the Company"
          description="Converge ICT Solutions Inc."
          icon={<Building2 className="h-5 w-5" />}
          imagePlaceholder={<ImagePlaceholder label="Logo / brand image" />}
        />
        <GlowCard
          delay={0.12}
          title="Nature of Business"
          description="Telecommunications and ICT solutions provider offering fiber internet, enterprise networking, cloud, and data services."
          icon={<BriefcaseBusiness className="h-5 w-5" />}
          imagePlaceholder={<ImagePlaceholder label="Business imagery" />}
        />
        <GlowCard
          delay={0.18}
          title="Address"
          description="Reliance IT Center, E. Rodriguez Jr. Ave., Pasig City, Philippines"
          icon={<MapPin className="h-5 w-5" />}
          imagePlaceholder={<ImagePlaceholder label="Location / map graphic" />}
        />
        <GlowCard
          delay={0.24}
          title="Description"
          description="A leading fiber internet and ICT solutions provider in the Philippines delivering high-speed connectivity, enterprise solutions, and digital infrastructure for businesses and homes."
          icon={<NotebookPen className="h-5 w-5" />}
          imagePlaceholder={<ImagePlaceholder label="Corporate photography" />}
        />
      </div>
      {showConvergeInfo ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mt-8 rounded-3xl border border-primary/10 bg-white/90 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)]"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Converge Overview
          </p>
          <p className="mt-4 text-sm leading-7 text-zinc-700">
            Converge ICT Solutions, Inc. is the fastest-growing broadband service and
            technology provider in the Philippines. We are the first to operate an end-to-end
            pure fiber internet network in the country, delivering fast, reliable, and
            tailor-fit connectivity to Filipinos across all major islands.
          </p>
        </motion.div>
      ) : null}
    </section>
  );
}

const solutions = [
  {
    title: "Fiber Connectivity",
    description:
      "High-performance fiber access engineered for reliability, speed, and scale.",
    icon: <Radio className="h-5 w-5" />,
  },
  {
    title: "Enterprise Networking",
    description:
      "Resilient WAN/LAN designs, segmentation, and observability for modern operations.",
    icon: <Network className="h-5 w-5" />,
  },
  {
    title: "Data Center & Cloud",
    description:
      "Hybrid-ready platforms with elastic capacity and operational excellence.",
    icon: <Server className="h-5 w-5" />,
  },
  {
    title: "Cybersecurity",
    description:
      "Defense-in-depth controls, monitoring, and incident readiness for critical workloads.",
    icon: <ShieldCheck className="h-5 w-5" />,
  },
  {
    title: "Digital Content Services",
    description:
      "Distribution, delivery, and engagement layers for premium digital experiences.",
    icon: <Film className="h-5 w-5" />,
  },
] as const;

export function SolutionsSection() {
  return (
    <section id="solutions" className="relative py-16">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="mx-auto w-full max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
            Solutions
          </h2>
          <p className="mt-3 text-sm leading-6 text-zinc-600 sm:text-base">
            A highlight grid—lift on hover, gradient border glow, and motion
            reveals on scroll.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s, idx) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl border border-primary/10 bg-white p-6 shadow-[0_18px_60px_rgba(18,145,142,0.15)] backdrop-blur-xl"
            >
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-primary/5 to-primary/5" />
                <div className="absolute inset-0 [box-shadow:inset_0_0_0_1px_rgba(18,145,142,0.10)]" />
              </div>

              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div className="grid h-11 w-11 place-items-center rounded-xl border border-primary/10 bg-primary/10 text-primary">
                    {s.icon}
                  </div>
                  <div className="rounded-full border border-primary/10 bg-primary/5 px-2 py-1 text-[11px] font-semibold text-primary">
                    Featured
                  </div>
                </div>

                <h3 className="mt-5 text-lg font-semibold tracking-tight text-zinc-900">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  {s.description}
                </p>

                <div className="mt-5">
                  <ImagePlaceholder label="Solution visual" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ShowcaseSection() {
  const tiles = Array.from({ length: 8 }, (_, i) => i);
  return (
    <section id="showcase" className="mx-auto w-full max-w-6xl px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-3xl text-center"
      >
        <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
          Image Showcase
        </h2>
        <p className="mt-3 text-sm leading-6 text-zinc-600 sm:text-base">
          A responsive gallery grid—fade in on scroll, zoom on hover.
        </p>
      </motion.div>

      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {tiles.map((i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.55,
              delay: (i % 4) * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ scale: 1.03 }}
            className="overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-[0_18px_60px_rgba(18,145,142,0.15)] backdrop-blur-xl"
          >
            <ImagePlaceholder label={`Gallery ${i + 1}`} className="rounded-2xl" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="mx-auto w-full max-w-6xl px-4 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden rounded-3xl border border-primary/10 bg-white p-6 shadow-[0_30px_120px_rgba(18,145,142,0.15)] backdrop-blur-2xl sm:p-10"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-primary">
              ABOUT
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
              Built for connectivity—and what comes after it
            </h2>
            <p className="mt-4 text-sm leading-7 text-zinc-600 sm:text-base">
              A leading fiber internet and ICT solutions provider in the Philippines
              delivering high-speed connectivity, enterprise solutions, and digital
              infrastructure for businesses and homes.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { k: "Connectivity", v: "Fiber-first foundations" },
                { k: "Enterprise", v: "Networking + platforms" },
                { k: "Digital infra", v: "Cloud-ready operations" },
              ].map((x) => (
                <div
                  key={x.k}
                  className="rounded-2xl border border-primary/10 bg-primary/5 p-4"
                >
                  <p className="text-xs font-semibold text-primary">{x.k}</p>
                  <p className="mt-2 text-sm font-medium text-zinc-900">{x.v}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <ImagePlaceholder label="Side image / diagram" className="rounded-3xl" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-primary/10 bg-white/80 py-12 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-sm font-semibold text-primary">
            Converge ICT Solutions Inc.
          </p>
          <p className="mt-2 max-w-md text-sm leading-6 text-zinc-600">
            Footer scaffold with quick links and social placeholders—ready for your
            real content.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          <div>
            <p className="text-xs font-semibold text-primary">Quick links</p>
            <ul className="mt-3 space-y-2 text-sm text-zinc-600">
              <li>
                <a className="hover:text-primary" href="#company">
                  Company
                </a>
              </li>
              <li>
                <a className="hover:text-primary" href="#solutions">
                  Solutions
                </a>
              </li>
              <li>
                <a className="hover:text-primary" href="#showcase">
                  Showcase
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold text-primary">Resources</p>
            <ul className="mt-3 space-y-2 text-sm text-zinc-600">
              <li>
                <span className="text-zinc-400">Docs (placeholder)</span>
              </li>
              <li>
                <span className="text-zinc-400">Support (placeholder)</span>
              </li>
              <li>
                <span className="text-zinc-400">Careers (placeholder)</span>
              </li>
            </ul>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <p className="text-xs font-semibold text-primary">Social</p>
            <div className="mt-3 flex items-center gap-3 text-primary">
              <a
                href="#"
                className="grid h-10 w-10 place-items-center rounded-xl border border-primary/10 bg-primary/5 transition hover:bg-primary/10 focus:outline-none focus:ring-2 focus:ring-primary/60"
                aria-label="Social placeholder A"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="grid h-10 w-10 place-items-center rounded-xl border border-primary/10 bg-primary/5 transition hover:bg-primary/10 focus:outline-none focus:ring-2 focus:ring-primary/60"
                aria-label="Social placeholder B"
              >
                <Share2 className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="grid h-10 w-10 place-items-center rounded-xl border border-primary/10 bg-primary/5 transition hover:bg-primary/10 focus:outline-none focus:ring-2 focus:ring-primary/60"
                aria-label="Social placeholder C"
              >
                <Rss className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 w-full max-w-6xl px-4">
        <div className="h-px bg-gradient-to-r from-transparent via-primary/15 to-transparent" />
        <p className="mt-6 text-center text-xs text-zinc-500">
          © {new Date().getFullYear()} Portfolio build — placeholders only.
        </p>
      </div>
    </footer>
  );
}

export function FloatingParticles() {
  const dots = Array.from({ length: 18 }, (_, i) => i);
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {dots.map((i) => (
        <motion.span
          key={i}
          className="absolute h-1 w-1 rounded-full bg-primary/25"
          style={{
            left: `${(i * 53) % 100}%`,
            top: `${(i * 37) % 100}%`,
          }}
          animate={{ y: [0, -18, 0], opacity: [0.15, 0.45, 0.15] }}
          transition={{
            duration: 6 + (i % 5),
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.15,
          }}
        />
      ))}
    </div>
  );
}
