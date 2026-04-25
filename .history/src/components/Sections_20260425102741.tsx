"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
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
  ChevronDown,
  X,
} from "lucide-react";

import { GlowCard, ImagePlaceholder } from "@/components/Card";

function ExpandableCompanyCard() {
  const [showModal, setShowModal] = useState(false);
  const shortDescription =
    "Converge ICT Solutions, Inc. is the fastest-growing broadband service and technology provider in the Philippines.";
  const fullDescription =
    "Converge ICT Solutions Inc. is a leading fiber broadband and ICT provider in the Philippines, operating an end-to-end pure fiber network delivering fast, reliable, and scalable connectivity for homes and businesses nationwide.";

  return (
    <>
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/10 shadow-lg shadow-slate-900/10 backdrop-blur-md transition duration-300 hover:border-primary/20"
      >
        <div className="absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-white/70 to-transparent" />

        <div className="relative p-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-slate-900 shadow-sm shadow-slate-900/10 backdrop-blur-sm ring-1 ring-white/30">
            <Building2 className="h-4 w-4 text-primary" />
            Company: Converge ICT Solutions Inc.
          </div>

          <h3 className="mt-6 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Converge ICT Solutions Inc.
          </h3>

          <p className="mt-4 max-w-[35rem] text-sm leading-7 text-slate-700">
            {shortDescription}
          </p>

          <button
            type="button"
            onClick={() => setShowModal((prev) => !prev)}
            className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:bg-primary/90"
          >
            {showModal ? "Show Less" : "Read More"}
            <ChevronDown className={`ml-2 h-4 w-4 text-white transition-transform duration-300 ${showModal ? "rotate-180" : "rotate-0"}`} />
          </button>
        </div>

        <div className="flex-1 overflow-hidden">
          <div
            className="h-full bg-cover bg-center"
            style={{ backgroundImage: "url('/converge_uy_pic.jpg')" }}
          >
            <div className="h-full w-full bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {showModal ? (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 px-4 py-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="w-full max-w-2xl rounded-3xl bg-white p-8 shadow-2xl"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary">
                    Company Details
                  </p>
                  <h4 className="mt-3 text-2xl font-semibold text-slate-950">
                    Converge ICT Solutions Inc.
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200"
                  aria-label="Close details"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-6 text-sm leading-7 text-slate-700">
                {fullDescription}
              </p>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-full bg-slate-950 px-5 py-2 text-sm font-semibold text-white transition hover:bg-slate-900"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function ExpandableBusinessCard() {
  const [showModal, setShowModal] = useState(false);
  const shortDescription =
    "Telecommunications and ICT solutions provider offering fiber internet, enterprise networking, cloud services, and digital infrastructure.";
  const fullDescription =
    "A telecommunications and information and communications technology (ICT) company that delivers high-speed fiber-optic broadband, enterprise connectivity, cloud computing, data center services, and cybersecurity solutions for residential and business customers.";

  return (
    <>
      <motion.div
        whileHover={{ scale: 1.03 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/10 shadow-lg shadow-slate-900/10 backdrop-blur-md transition duration-300 hover:border-primary/20"
      >
        <div className="absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-white/70 to-transparent" />

        <div className="relative p-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-slate-900 shadow-sm shadow-slate-900/10 backdrop-blur-sm ring-1 ring-white/30">
            <BriefcaseBusiness className="h-4 w-4 text-primary" />
            Business: Telecommunications & ICT
          </div>

          <h3 className="mt-6 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Nature of Business
          </h3>

          <p className="mt-4 max-w-[35rem] text-sm leading-7 text-slate-700 line-clamp-2">
            {shortDescription}
          </p>

          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:bg-primary/90"
          >
            {showModal ? "Show Less" : "Read More"}
            <ChevronDown className={`ml-2 h-4 w-4 text-white transition-transform duration-300 ${showModal ? "rotate-180" : "rotate-0"}`} />
          </button>
        </div>

        <div className="flex-1 overflow-hidden">
          <div className="h-full bg-cover bg-center" style={{ backgroundImage: "url('/image.jpg')" }}>
            <div className="h-full w-full bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {showModal ? (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 px-4 py-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="w-full max-w-2xl rounded-3xl bg-white p-8 shadow-2xl"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary">
                    Business Details
                  </p>
                  <h4 className="mt-3 text-2xl font-semibold text-slate-950">
                    Nature of Business
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200"
                  aria-label="Close details"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-6 text-sm leading-7 text-slate-700">
                {fullDescription}
              </p>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-full bg-slate-950 px-5 py-2 text-sm font-semibold text-white transition hover:bg-slate-900"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function ExpandableLocationCard() {
  const [showModal, setShowModal] = useState(false);
  const locations = [
    { city: "Pasig City", description: "Reliance IT Center (Head Office)" },
    { city: "Makati City" },
    { city: "Quezon City" },
    { city: "Cebu City" },
    { city: "Davao City" },
  ];

  return (
    <>
      <motion.div
        whileHover={{ scale: 1.03 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/10 shadow-lg shadow-slate-900/10 backdrop-blur-md transition duration-300 hover:border-primary/20"
      >
        <div className="absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-white/70 to-transparent" />

        <div className="relative p-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-slate-900 shadow-sm shadow-slate-900/10 backdrop-blur-sm ring-1 ring-white/30">
            <MapPin className="h-4 w-4 text-primary" />
            Location: Head Office
          </div>

          <h3 className="mt-6 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Reliance IT Center, Pasig City
          </h3>

          <p className="mt-4 max-w-[35rem] text-sm leading-7 text-slate-700 line-clamp-2">
            E. Rodriguez Jr. Ave., Pasig City, Philippines
          </p>

          <button
            type="button"
            onClick={() => setShowModal((prev) => !prev)}
            className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:bg-primary/90"
          >
            {showModal ? "Show Less" : "View Locations"}
            <ChevronDown className={`ml-2 h-4 w-4 text-white transition-transform duration-300 ${showModal ? "rotate-180" : "rotate-0"}`} />
          </button>
        </div>

        <div className="flex-1 overflow-hidden">
          <div className="h-full bg-cover bg-center" style={{ backgroundImage: "url('/location2.jpg')" }}>
            <div className="h-full w-full bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {showModal ? (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 px-4 py-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="w-full max-w-2xl rounded-3xl bg-white p-8 shadow-2xl"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary">
                    Our Locations
                  </p>
                  <h4 className="mt-3 text-2xl font-semibold text-slate-950">
                    Office Locations
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200"
                  aria-label="Close details"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-600">
                  Head Office
                </p>
                <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="text-sm font-semibold text-slate-950">
                    Reliance IT Center, Pasig City
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    E. Rodriguez Jr. Ave., Pasig City, Philippines
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-600">
                  Other Locations
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {locations.slice(1).map((location) => (
                    <div
                      key={location.city}
                      className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-2 ring-1 ring-primary/20"
                    >
                      <MapPin className="h-3.5 w-3.5 text-primary" />
                      <span className="text-sm font-medium text-slate-900">
                        {location.city}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-4 text-sm text-slate-600">
                <p>
                  We maintain regional offices nationwide to serve customers across the
                  Philippines.
                </p>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-full bg-slate-950 px-5 py-2 text-sm font-semibold text-white transition hover:bg-slate-900"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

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

      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
        <ExpandableCompanyCard />
        <ExpandableBusinessCard />
        <ExpandableLocationCard />
      </div>
    </section>
  );
}

const solutions = [
  {
    title: "Fiber Connectivity",
    description:
      "High-performance fiber access engineered for reliability, speed, and scale.",
    icon: <Radio className="h-5 w-5" />,
    image: "/fiber.jpg",
  },
  {
    title: "Enterprise Networking",
    description:
      "Resilient WAN/LAN designs, segmentation, and observability for modern operations.",
    icon: <Network className="h-5 w-5" />,
    image: "/enterprise.jpg",
  },
  {
    title: "Data Center & Cloud",
    description:
      "Hybrid-ready platforms with elastic capacity and operational excellence.",
    icon: <Server className="h-5 w-5" />,
    image: "/data center.jpg",
  },
  {
    title: "Cybersecurity",
    description:
      "Defense-in-depth controls, monitoring, and incident readiness for critical workloads.",
    icon: <ShieldCheck className="h-5 w-5" />,
    image: "/cybersecurity.jpg",
  },
  {
    title: "Digital Content Services",
    description:
      "Distribution, delivery, and engagement layers for premium digital experiences.",
    icon: <Film className="h-5 w-5" />,
    image: "/digital.jpg",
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

                <div className="mt-5 h-[160px] overflow-hidden rounded-lg">
                  <div
                    className="h-full bg-cover bg-center"
                    style={{ backgroundImage: `url('${s.image}')` }}
                  >
                    <div className="h-full w-full bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  </div>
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
