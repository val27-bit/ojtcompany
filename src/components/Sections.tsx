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
  LogOut,
  User,
} from "lucide-react";

import { GlowCard, ImagePlaceholder } from "@/components/Card";
import { logout } from "@/app/login/actions";

function ExpandableCompanyCard() {
  const [expanded, setExpanded] = useState(false);
  const shortDescription =
    "Converge ICT Solutions, Inc. is the fastest-growing broadband service and technology provider in the Philippines.";
  const fullDescription =
    "Converge ICT Solutions Inc. is a leading fiber broadband and ICT provider in the Philippines, operating an end-to-end pure fiber network delivering fast, reliable, and scalable connectivity for homes and businesses nationwide.";

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group relative flex h-full min-h-[520px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/10 shadow-lg shadow-slate-900/10 backdrop-blur-md transition duration-300 hover:border-primary/20"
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

        <AnimatePresence>
          {expanded ? (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="mt-3 max-w-[35rem] text-sm leading-7 text-slate-700"
            >
              {fullDescription}
            </motion.p>
          ) : null}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:bg-primary/90"
        >
          {expanded ? "Show Less" : "Read More"}
          <ChevronDown className={`ml-2 h-4 w-4 text-white transition-transform duration-300 ${expanded ? "rotate-180" : "rotate-0"}`} />
        </button>
      </div>

      <div className="flex-1 overflow-hidden min-h-[240px]">
        <div
          className="h-full w-full bg-cover bg-center"
          style={{ backgroundImage: "url('/converge_uy_pic.jpg')" }}
        >
          <div className="h-full w-full bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        </div>
      </div>
    </motion.div>
  );
}

function ExpandableBusinessCard() {
  const [expanded, setExpanded] = useState(false);
  const shortDescription =
    "Telecommunications and ICT solutions provider offering fiber internet, enterprise networking, cloud services, and digital infrastructure.";
  const fullDescription =
    "A telecommunications and information and communications technology (ICT) company that delivers high-speed fiber-optic broadband, enterprise connectivity, cloud computing, data center services, and cybersecurity solutions for residential and business customers.";

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group relative flex h-full min-h-[520px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/10 shadow-lg shadow-slate-900/10 backdrop-blur-md transition duration-300 hover:border-primary/20"
    >
      <div className="absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-white/70 to-transparent" />

      <div className="relative p-6">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-slate-900 shadow-sm shadow-slate-900/10 backdrop-blur-sm ring-1 ring-white/30">
          <BriefcaseBusiness className="h-4 w-4 text-primary" />
          Business: Telecommunications &amp; ICT
        </div>

        <h3 className="mt-6 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          Nature of Business
        </h3>

        <p className="mt-4 max-w-[35rem] text-sm leading-7 text-slate-700">
          {shortDescription}
        </p>

        <AnimatePresence>
          {expanded ? (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="mt-3 max-w-[35rem] text-sm leading-7 text-slate-700"
            >
              {fullDescription}
            </motion.p>
          ) : null}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:bg-primary/90"
        >
          {expanded ? "Show Less" : "Read More"}
          <ChevronDown className={`ml-2 h-4 w-4 text-white transition-transform duration-300 ${expanded ? "rotate-180" : "rotate-0"}`} />
        </button>
      </div>

      <div className="flex-1 overflow-hidden min-h-[240px]">
        <div className="h-full w-full bg-cover bg-center" style={{ backgroundImage: "url('/image.jpg')" }}>
          <div className="h-full w-full bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        </div>
      </div>
    </motion.div>
  );
}

function ExpandableLocationCard() {
  const [expanded, setExpanded] = useState(false);
  const locations = [
    { city: "Pasig City", description: "Reliance IT Center (Head Office)" },
    { city: "Makati City" },
    { city: "Quezon City" },
    { city: "Cebu City" },
    { city: "Davao City" },
  ];

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group relative flex h-full min-h-[520px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/10 shadow-lg shadow-slate-900/10 backdrop-blur-md transition duration-300 hover:border-primary/20"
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

        <p className="mt-4 max-w-[35rem] text-sm leading-7 text-slate-700">
          E. Rodriguez Jr. Ave., Pasig City, Philippines
        </p>

        <AnimatePresence>
          {expanded ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="mt-4"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-primary/70">
                Other Locations
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {locations.slice(1).map((location) => (
                  <div
                    key={location.city}
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 ring-1 ring-primary/20"
                  >
                    <MapPin className="h-3 w-3 text-primary" />
                    <span className="text-xs font-medium text-slate-900">
                      {location.city}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs leading-5 text-slate-500">
                Regional offices nationwide serving customers across the Philippines.
              </p>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:bg-primary/90"
        >
          {expanded ? "Show Less" : "View Locations"}
          <ChevronDown className={`ml-2 h-4 w-4 text-white transition-transform duration-300 ${expanded ? "rotate-180" : "rotate-0"}`} />
        </button>
      </div>

      <div className="flex-1 overflow-hidden min-h-[240px]">
        <div className="h-full w-full bg-cover bg-center" style={{ backgroundImage: "url('/location2.jpg')" }}>
          <div className="h-full w-full bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        </div>
      </div>
    </motion.div>
  );
}

export function TopNav() {
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <div className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-6xl px-4 pt-4">
        <div className="flex items-center justify-between rounded-2xl border border-primary/10 bg-white/80 px-4 py-3 shadow-[0_18px_60px_rgba(18,145,142,0.15)] backdrop-blur-xl">
          <Link href="/" className="text-sm font-semibold tracking-tight text-primary">
            Converge ICT Solutions Inc.
          </Link>
          <div className="hidden items-center gap-5 md:flex">
            <nav className="flex items-center gap-5 text-sm text-zinc-600">
              <a className="transition hover:text-primary" href="#company">
                Company
              </a>
              <a className="transition hover:text-primary" href="#solutions">
                Solutions
              </a>
              <a className="transition hover:text-primary" href="#showcase">
                Milestones
              </a>
              <a className="transition hover:text-primary" href="#about">
                My Role
              </a>
              <a className="transition hover:text-primary" href="#projects">
                Projects
              </a>
            </nav>

            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((prev) => !prev)}
                className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-primary text-xs font-bold text-white shadow-md transition hover:brightness-110"
                aria-label="Profile menu"
              >
                VD
              </button>

              <AnimatePresence>
                {profileOpen ? (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.15, ease: "easeOut" }}
                    className="absolute right-0 top-12 w-64 overflow-hidden rounded-xl border border-primary/10 bg-white p-1 shadow-xl"
                  >
                    <div className="border-b border-slate-100 px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                          VD
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-zinc-900">
                            Val rie L. Dumadigo
                          </p>
                          <p className="truncate text-xs text-zinc-500">
                            p.valrie.dumadigo@convergeict.com
                          </p>
                        </div>
                      </div>
                    </div>
                    <form action={logout}>
                      <button
                        type="submit"
                        className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
                      >
                        <LogOut className="h-4 w-4" />
                        Sign Out
                      </button>
                    </form>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </div>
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

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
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
    image: "/fiber.png",
  },
  {
    title: "Enterprise Networking",
    description:
      "Resilient WAN/LAN designs, segmentation, and observability for modern operations.",
    icon: <Network className="h-5 w-5" />,
    image: "/enterprise.png",
  },
  {
    title: "Data Center & Cloud",
    description:
      "Hybrid-ready platforms with elastic capacity and operational excellence.",
    icon: <Server className="h-5 w-5" />,
    image: "/data center.png",
  },
  {
    title: "Cybersecurity",
    description:
      "Defense-in-depth controls, monitoring, and incident readiness for critical workloads.",
    icon: <ShieldCheck className="h-5 w-5" />,
    image: "/cybersecurity.png",
  },
  {
    title: "Digital Content Services",
    description:
      "Distribution, delivery, and engagement layers for premium digital experiences.",
    icon: <Film className="h-5 w-5" />,
    image: "/digital.png",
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

                <div className="mt-5 overflow-hidden rounded-xl">
                  <img
                    src={s.image}
                    alt={s.title}
                    className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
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
  const images = [
    "/image1.png",
    "/image2.png",
    "/image3.png",
    "/image4.png",
    "/image5.png",
    "/image6.png",
    "/image7.png",
    "/image8.png",
  ];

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
          Milestones &amp; Achievements
        </h2>
      </motion.div>

      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {images.map((src, i) => (
          <motion.div
            key={src}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.55,
              delay: (i % 4) * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ scale: 1.03 }}
            className="group overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-[0_18px_60px_rgba(18,145,142,0.15)] backdrop-blur-xl"
          >
            <img
              src={src}
              alt={`Converge milestone ${i + 1}`}
              className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function AboutSection() {
  const [activeProject, setActiveProject] = useState<number | null>(null);

  const projects = [
    {
      name: "Jira Follow-Up Auto-Responder",
      status: "Completed",
      statusColor: "bg-emerald-100 text-emerald-700 ring-emerald-200",
      description:
        "Automated bot that detects follow-up comments on Jira tickets, acknowledges them instantly, and notifies the assignee via Jira and email.",
      fullDescription:
        "Built an automation workflow using n8n integrated with Jira\u0027s ticketing system. When a follow-up comment is detected on any ticket, the bot automatically posts a reply acknowledging the follow-up, then notifies the assigned engineer both through a Jira mention and a direct email alert. This eliminated the need for manual follow-up tracking and significantly reduced response times for ticket resolution.",
      tech: ["n8n", "Jira", "Email SMTP", "Webhooks"],
      workflowImage: "/followupworkflow.png",
      outputs: [
        { label: "Email Notification", image: "/followupemail.png" },
        { label: "Jira Auto-Reply", image: "/followupjira.png" },
      ],
    },
    {
      name: "UAM License Report",
      status: "Completed",
      statusColor: "bg-emerald-100 text-emerald-700 ring-emerald-200",
      description:
        "Automated license audit across Jira Software, JSM, and Confluence—calculates user inactivity, builds a Google Sheets dashboard, and emails a PDF report bi-monthly.",
      fullDescription:
        "This automation workflow audits active license usage across Jira Software, Jira Service Management, and Confluence. It automatically calculates user inactivity, builds a live Google Sheets dashboard, and emails a finalized PDF report to management on the 15th and 30th of every month. This streamlined license management, giving leadership real-time visibility into usage patterns and helping optimize costs by identifying inactive accounts.",
      tech: ["n8n", "Jira", "Confluence", "Google Sheets", "Email SMTP"],
      workflowImage: "/uamworkflow.png",
      outputs: [
        { label: "Dashboard Sample Output", image: "/uamsampleoutput.png" },
        { label: "Email Report", image: "/sampleoutputemail.png" },
      ],
    },
    {
      name: "Automated Runbooks",
      status: "Completed",
      statusColor: "bg-emerald-100 text-emerald-700 ring-emerald-200",
      description:
        "11 automated runbooks built with n8n to handle repetitive Jira and Slack tasks—from user group management to channel provisioning—eliminating manual processing.",
      fullDescription:
        "Developed 11 automation runbooks using n8n to streamline recurring IT operations tasks across CTS-UAM and CTS-HD teams. These include automated Jira user group membership management, adding/removing users to service portals via API, creating and deleting Jira groups on request, archiving/unarchiving Slack channels based on Jira tickets, and automating public Slack channel creation. Each runbook triggers from a Jira request, processes the action automatically, and updates the ticket status—significantly reducing manual workload and turnaround time.",
      tech: ["n8n", "Jira", "Slack API", "REST API", "Webhooks"],
      workflowImages: ["/runbooks1.png", "/runbooks2.png"],
      workflowImage: "",
      outputs: [],
    },
    {
      name: "Rovo AI Chatbot",
      status: "Launched",
      statusColor: "bg-violet-100 text-violet-700 ring-violet-200",
      description:
        "AI-powered chatbot integrated into Jira that enables users to follow up, create, and resolve tickets through natural conversation—streamlining IT support.",
      fullDescription:
        "Rovo is an AI chatbot deployed within the Jira ticketing system used by Converge ICT. It allows users to follow up on existing tickets, create new tickets, and even resolve common IT support concerns through conversational interaction. The bot leverages AI to understand user intent, route requests appropriately, and provide instant responses—reducing wait times and freeing up the support team to focus on complex issues. Rovo was recently launched and is now live for all users.",
      tech: ["Jira", "Rovo AI", "Atlassian Intelligence", "Automation"],
      workflowImage: "/rovoworkflow.png",
      outputs: [
        { label: "Chatbot Sample Interaction", image: "/rovosample.png" },
      ],
    },
    {
      name: "Visitor Management System",
      status: "In Progress",
      statusColor: "bg-amber-100 text-amber-700 ring-amber-200",
      description:
        "A web-based VMS that allows guests with confirmed meetings to gain access to Guest Wi-Fi via QR code—streamlining visitor check-in and network access.",
      fullDescription:
        "Developing a Visitor Management System (VMS) that automates the guest check-in process at Converge ICT. When a visitor has a confirmed meeting, the system generates a QR code that grants them access to the Guest Wi-Fi network. The frontend is built with Google Apps Script, the backend automation is handled by n8n, and Google Sheets serves as the database for visitor records, meeting schedules, and access logs.",
      tech: ["Apps Script", "n8n", "Google Sheets", "QR Code", "Web App"],
      workflowImages: ["/vmsfrontend.png", "/vmsbackend.png"],
      workflowImage: "",
      outputs: [
        { label: "VMS Interface", image: "/vmsoutput.png" },
      ],
    },
    {
      name: "F2F Technical Support Queue System",
      status: "In Progress",
      statusColor: "bg-amber-100 text-amber-700 ring-amber-200",
      description:
        "A queuing system for face-to-face IT support on the 6F area — integrates with Jira tickets, manages support group queues, and provides real-time dashboards with automated notifications.",
      fullDescription:
        "This system streamlines face-to-face technical support interactions within the 6F area, piloted with the Helpdesk team and architected for expansion to UAM and IT Technical support. Queue numbers are generated only for users with existing support tickets. Support groups have a dashboard to mark sessions as complete, transfer users to other queues, or declare no-shows. A central queuing dashboard displays real-time status including now serving and in-queue counts. The system sends automated email notifications when a user\u0027s turn is next, resets all queues daily, and generates reports on total users supported, no-shows, and breakdowns by support group.",
      tech: ["Figma", "Apps Script", "n8n", "Google Sheets"],
      workflowImages: ["/figmadraft.png", "/queuebackend.png"],
      workflowImage: "",
      outputs: [
        { label: "Queue Dashboard", image: "/samplequeue.png" },
      ],
    },
  ];

  return (
    <section id="about" className="mx-auto w-full max-w-6xl px-4 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-3xl text-center"
      >
        <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
          My Role &amp; Projects
        </h2>
        <p className="mt-3 text-sm leading-6 text-zinc-600 sm:text-base">
          My on-the-job training experience at Converge ICT Solutions Inc.
        </p>
      </motion.div>

      {/* Role Card */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="mt-10 overflow-hidden rounded-3xl border border-primary/10 bg-white p-6 shadow-[0_30px_120px_rgba(18,145,142,0.15)] backdrop-blur-2xl sm:p-10"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              OJT / Intern
            </p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
              Val rie L. Dumadigo
            </h3>
            <p className="mt-1 text-base font-medium text-primary">
              Automation Engineer Intern
            </p>
            <p className="mt-4 text-sm leading-7 text-zinc-600 sm:text-base">
              Part of the Automation Team at Converge ICT, focused on streamlining IT operations through automation. The team identifies opportunities to automate repetitive tasks, develops scripts and workflows, integrates solutions with existing systems, and ensures reliable performance—driving efficiency, reducing errors, cutting costs, and accelerating service delivery across the organization.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                { k: "Department", v: "Automation Team" },
                { k: "Focus Area", v: "IT Process Automation" },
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
            <div className="relative overflow-hidden rounded-3xl border border-primary/10 bg-gradient-to-br from-primary/5 to-primary/10 p-6 sm:p-8">
              <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Organizational Structure
              </p>

              {/* IT Operations - Top */}
              <div className="mt-5 flex justify-center">
                <div className="rounded-xl border border-primary/20 bg-white px-5 py-2.5 text-center shadow-sm">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-primary/60">Division</p>
                  <p className="text-sm font-semibold text-zinc-900">IT Operations</p>
                </div>
              </div>

              {/* Connector line */}
              <div className="mx-auto h-6 w-px bg-primary/20" />

              {/* Two branches */}
              <div className="grid grid-cols-2 gap-4">
                {/* IT OPS Branch */}
                <div className="flex flex-col items-center">
                  <div className="w-full rounded-xl border border-primary/15 bg-white/80 px-4 py-2 text-center shadow-sm">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-primary/60">Group</p>
                    <p className="text-sm font-semibold text-zinc-900">IT OPS</p>
                  </div>
                  <div className="h-4 w-px bg-primary/20" />
                  <div className="flex w-full flex-col gap-1.5">
                    {["SysAd", "IT Cloud", "IT SAP", "IT Network"].map((team) => (
                      <div
                        key={team}
                        className="rounded-lg border border-zinc-200 bg-white/60 px-3 py-1.5 text-center text-xs font-medium text-zinc-600"
                      >
                        {team}
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTS Branch */}
                <div className="flex flex-col items-center">
                  <div className="w-full rounded-xl border border-primary/15 bg-white/80 px-4 py-2 text-center shadow-sm">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-primary/60">Group</p>
                    <p className="text-sm font-semibold text-zinc-900">CTS</p>
                  </div>
                  <div className="h-4 w-px bg-primary/20" />
                  <div className="flex w-full flex-col gap-1.5">
                    {["Helpdesk", "Technical Team", "UAM", "Automation"].map((team) => (
                      <div
                        key={team}
                        className={`rounded-lg border px-3 py-1.5 text-center text-xs font-medium transition ${team === "Automation"
                          ? "border-primary bg-primary/10 font-bold text-primary ring-2 ring-primary/20"
                          : "border-zinc-200 bg-white/60 text-zinc-600"
                          }`}
                      >
                        {team === "Automation" ? "✦ Automation" : team}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </motion.div>

      {/* Projects Grid */}
      <div id="projects" className="mt-8 scroll-mt-24">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold uppercase tracking-[0.2em] text-primary"
        >
          Current Projects
        </motion.p>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {projects.map((project, idx) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4 }}
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-primary/10 bg-white p-6 shadow-[0_18px_60px_rgba(18,145,142,0.12)] backdrop-blur-xl transition-shadow hover:shadow-[0_24px_80px_rgba(18,145,142,0.2)]"
              onClick={() => setActiveProject(idx)}
            >
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5" />
              </div>

              <div className="relative">
                <div className="flex items-start justify-between gap-3">
                  <h4 className="text-lg font-semibold tracking-tight text-zinc-900">
                    {project.name}
                  </h4>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ${project.statusColor}`}
                  >
                    {project.status}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-primary/10 bg-primary/5 px-2.5 py-0.5 text-[11px] font-semibold text-primary"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <p className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary transition group-hover:gap-2">
                  View Details
                  <ChevronDown className="h-3.5 w-3.5 -rotate-90" />
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeProject !== null ? (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 px-4 py-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-8 shadow-2xl"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span
                    className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ${projects[activeProject].statusColor}`}
                  >
                    {projects[activeProject].status}
                  </span>
                  <h4 className="mt-3 text-2xl font-semibold text-slate-950">
                    {projects[activeProject].name}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200"
                  aria-label="Close details"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {projects[activeProject].tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-primary/10 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  Project Details
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-700">
                  {projects[activeProject].fullDescription}
                </p>
              </div>

              {/* Workflow Section */}
              <div className="mt-8">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  Workflow
                </p>
                {projects[activeProject].workflowImages && projects[activeProject].workflowImages.length > 0 ? (
                  <div className="mt-3 grid grid-cols-1 gap-4">
                    {projects[activeProject].workflowImages.map((img, i) => (
                      <div key={img} className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                        <img
                          src={img}
                          alt={`Workflow ${i + 1}`}
                          className="w-full object-contain"
                        />
                      </div>
                    ))}
                  </div>
                ) : projects[activeProject].workflowImage ? (
                  <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                    <img
                      src={projects[activeProject].workflowImage}
                      alt="Workflow diagram"
                      className="w-full object-contain"
                    />
                  </div>
                ) : (
                  <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                    <div className="flex aspect-[16/9] items-center justify-center p-8">
                      <div className="text-center">
                        <Network className="mx-auto h-10 w-10 text-slate-300" />
                        <p className="mt-2 text-sm text-slate-400">
                          Workflow screenshot placeholder
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Sample Output Section */}
              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  Sample Output
                </p>
                {projects[activeProject].outputs.length > 0 ? (
                  <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {projects[activeProject].outputs.map((output) => (
                      <div key={output.label} className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                        <img
                          src={output.image}
                          alt={output.label}
                          className="w-full object-contain"
                        />
                        <div className="border-t border-slate-200 px-4 py-2">
                          <p className="text-xs font-semibold text-slate-600">{output.label}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                    <div className="flex aspect-[16/9] items-center justify-center p-8">
                      <div className="text-center">
                        <NotebookPen className="mx-auto h-10 w-10 text-slate-300" />
                        <p className="mt-2 text-sm text-slate-400">
                          Sample output screenshots will be added here
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-8 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="rounded-full bg-slate-950 px-5 py-2 text-sm font-semibold text-white transition hover:bg-slate-900"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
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
            The fastest-growing fiber broadband and ICT provider in the Philippines.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-10">
          <div>
            <p className="text-xs font-semibold text-primary">Quick Links</p>
            <ul className="mt-3 space-y-2 text-sm text-zinc-600">
              <li>
                <a className="transition hover:text-primary" href="#company">
                  Company
                </a>
              </li>
              <li>
                <a className="transition hover:text-primary" href="#solutions">
                  Solutions
                </a>
              </li>
              <li>
                <a className="transition hover:text-primary" href="#showcase">
                  Milestones
                </a>
              </li>
              <li>
                <a className="transition hover:text-primary" href="#about">
                  About
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold text-primary">Social</p>
            <div className="mt-3 flex items-center gap-3 text-primary">
              <a
                href="https://www.facebook.com/ConvergePH"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-10 w-10 place-items-center rounded-xl border border-primary/10 bg-primary/5 transition hover:bg-primary/10 focus:outline-none focus:ring-2 focus:ring-primary/60"
                aria-label="Facebook"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/company/convergeict"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-10 w-10 place-items-center rounded-xl border border-primary/10 bg-primary/5 transition hover:bg-primary/10 focus:outline-none focus:ring-2 focus:ring-primary/60"
                aria-label="LinkedIn"
              >
                <Share2 className="h-5 w-5" />
              </a>
              <a
                href="https://www.convergeict.com"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-10 w-10 place-items-center rounded-xl border border-primary/10 bg-primary/5 transition hover:bg-primary/10 focus:outline-none focus:ring-2 focus:ring-primary/60"
                aria-label="Website"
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
          © {new Date().getFullYear()} Converge ICT Solutions Inc. All rights reserved.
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
