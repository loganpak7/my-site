"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Linkedin,
  Github,
  Mail,
  FileDown,
  Briefcase,
  BookOpenCheck,
  PieChart as PieChartIcon,
  X,
  ImageIcon,
} from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as ReTooltip } from "recharts";

/**
 * Requirements:
 *   npm i framer-motion recharts lucide-react
 * Files:
 *   /public/resume.pdf   (viewer + download)
 *   /public/Logan.jpg    (optional headshot)
 *   /public/gallery/*    (optional)
 */

// ===== Editable data (from your resume) =====
const NAME = "Logan Pak";
const TAGLINE = "Boston University (Class of 2027) – Business Administration Major (Finance Concentration) • Computer Science Minor • Seeking Internships (2025–26)";
const LOCATION = "Boston, MA";
const GPA = "3.45 / 4.00";
const EMAIL = "loganpak7@gmail.com";
const PHONE = "646-421-7290";
const LINKEDIN_URL = "https://www.linkedin.com/in/logan-pak-50b36325a/";
const RESUME_URL = "Logan Pak 2025 Resume copy.docx.pdf";
const HEADSHOT_URL = "/IMG_5371-Picsart-AiImageEnhancer.JPG";

const LINKS = [
  { icon: <Linkedin className="size-4" />, label: "LinkedIn", href: LINKEDIN_URL },
  { icon: <Github className="size-4" />, label: "GitHub", href: "https://github.com/loganpak7" },
  { icon: <Mail className="size-4" />, label: EMAIL, href: `mailto:${EMAIL}` },
];

const SKILLS = [
  "Financial Modeling (3-stmt, DCF, LBO, M&A)",
  "Valuation (comps, precedents, sensitivity)",
  "Excel & VBA automation",
  "Java • Python • C • HTML/CSS",
  "Strong communication & problem-solving skills",
  "Familiar with Git & agile workflows",
  "Spanish (intermediate)",
  "Korean (intermediate)",
];

const CLUBS = [

  {
    title: "Alternative Investments Group — TMT LBO Modeling",
    dates: "Sep 2025 – Present",
    bullets: [
      "Analyze TMT market trends, precedents, and value drivers to set revenue growth, margin, and capex assumptions.",
      "Build a fully integrated LBO in Excel with operating projections, debt schedules across tranches, and return metrics (IRR, MoIC, cash-on-cash).",
      "Run scenarios and sensitivities on financing mix, exit multiples, and operations; synthesize a thesis with specific risk/upsides and levers.",
    ],
  },
  {
    title: "Finance & Investments Club — Junior Analyst",
    dates: "Sep 2024 – Present",
    bullets: [
      "Due diligence on TMT names; created stock pitches in software & semiconductors.",
      "Evaluated risks, competitive positioning, and market strength using filings & industry benchmarks.",
    ],
  },
  {
    title: "Financial Modeling — Member",
    dates: "Jan 2025 – Present",
    bullets: [
      "Built 3-statement models and DCFs; ran M&A accretion/dilution.",
      "Modeled LBOs (IRR, debt schedules); applied MPT and Black-Scholes/derivatives.",
    ],
  },
  {
    title: "Stock Trading Club — Member",
    dates: "Sep 2023 – Present",
    bullets: [
      "Researched equities; tracked performance using fundamental & technical analysis.",
      "Collaborated on portfolio ideas and risk management approaches.",
    ],
  },
];

const EXPERIENCES = [

  {
    role: "M&A Sourcing Intern",
    org: "Deal Weaver Consultants LLC (Remote)",
    dates: "Sep 2025 – Present",
    bullets: [
      "Identify and initiate contact with med spa owners and executives to uncover potential acquisition opportunities, conducting cold calls and consistent follow-ups to qualify leads and gauge seller interest.",
      "Research and maintain a pipeline of target businesses, tracking key metrics and market trends to support the M&A deal team’s sourcing strategy.",
    ],
  },
  {
    role: "Market Research Analyst",
    org: "BeProduct (Remote)",
    dates: "Jun 2025 – Aug 2025",
    bullets: [
      "Researched leading email marketing platforms to inform SaaS product strategy.",
      "Authored report & deck on pricing, features, and UX; presented roadmap suggestions to CEO/founder.",
      "Assessed marketing automation trends and potential integrations for differentiation.",
    ],
  },
  {
    role: "Head Lifeguard",
    org: "Edgewood Country Club (River Vale, NJ)",
    dates: "July 2022 – August 2025",
    bullets: [
      "Supervised and trained a team of lifeguards, ensuring adherence to safety protocols and a hospitable experience to members by accommodating their requests, including setting up poolside amenities, managing cleanliness, and providing attentive, personalized service to enhance their overall experience",
    ],
  },
  {
    role: "Busser",
    org: "Sofia Restaurant (Englewood, NJ)",
    dates: "Jun 2025 – Aug 2025",
    bullets: [
      "Supported high-volume front-of-house ops; ensured fast turns and guest satisfaction.",
      "Upheld cleanliness standards; assisted server/kitchen coordination during peak hours.",
    ],
  },
];

const PROJECTS = [
  {
    title: "Finance Tracker (Django + Plotly)",
    desc: "Personal analytics app with asset allocation and income/expense breakdowns.",
    href: "https://finance-tracker-logan-app-03b6eafc2328.herokuapp.com/project/login/?next=/project/",
  },
  {
    title: "Arbitrage Odds (Django)",
    desc: "Aggregates sportsbook odds to surface potential arbitrage opportunities.",
    href: "https://arbitrage-yisl.onrender.com",
  },
];

const GALLERY = ["/IMG_9430.jpeg", "/IMG_3952.JPG", "/IMG_7054_Original.JPG", "/IMG_1692.jpeg"];


// ===== Portfolio (latest weights; sum = 100%) =====
const PORTFOLIO = [
  { ticker: "UNH", name: "UnitedHealth Group", weight: 8 },
  { ticker: "OSS", name: "One Stop Systems", weight: 18 },
  { ticker: "FICO", name: "Fair Isaac (FICO)", weight: 7 },
  { ticker: "TTWO", name: "Take-Two Interactive Software", weight: 6 },
  { ticker: "GOOGL", name: "Alphabet (Google)", weight: 11 },
  { ticker: "WFC", name: "Wells Fargo", weight: 3 },
  { ticker: "AMZN", name: "Amazon", weight: 18 },
  { ticker: "ASML", name: "ASML Holding", weight: 4 },
  { ticker: "CRWV", name: "CoreWeave", weight: 4 },
  { ticker: "PLTR", name: "Palantir", weight: 6 },
  { ticker: "COST", name: "Costco", weight: 4 },
  { ticker: "DUOL", name: "Duolingo", weight: 4 },
  { ticker: "DLO", name: "DLocal", weight: 7 },
];

// ===== Chart palette (legend colors match slices) =====
const COLORS = [
  "#60a5fa", "#34d399", "#fbbf24", "#f472b6", "#a78bfa",
  "#f87171", "#22d3ee", "#c084fc", "#fb7185", "#4ade80",
  "#f59e0b", "#93c5fd", "#fca5a5",
];

// ===== Helpers =====
const fadeIn = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const TABS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience", icon: <Briefcase className="size-4" /> },
  { id: "portfolio", label: "Portfolio", icon: <PieChartIcon className="size-4" /> },
  { id: "projects", label: "Projects", icon: <BookOpenCheck className="size-4" /> },
];

// ===== UI =====
export default function Home() {
  const [active, setActive] = useState("about");
  const [resumeOpen, setResumeOpen] = useState(false);

  const pieCells = useMemo(
    () =>
      PORTFOLIO.map((_, i) => (
        <Cell key={`cell-${i}`} fill={COLORS[i % COLORS.length]} stroke="transparent" />
      )),
    []
  );

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      {/* Header */}
      <header className="relative">
        <div className="mx-auto max-w-6xl px-4">
          <nav className="flex items-center justify-between py-6">
            <a href="#top" className="text-xl font-semibold tracking-tight">
              {NAME}
            </a>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setResumeOpen(true)}
                className="inline-flex items-center rounded-2xl bg-neutral-200 px-3 py-2 text-sm font-medium text-neutral-900 transition hover:opacity-90"
              >
                <FileDown className="mr-2 size-4" />
                Resume
              </button>
            </div>
          </nav>
        </div>

        <div className="mx-auto max-w-6xl px-4 pb-8 pt-4">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="show"
            className="grid items-center gap-8 md:grid-cols-[1fr_340px]"
          >
            <div>
              <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Hi, I&apos;m {NAME}.</h1>
              <p className="mt-3 max-w-2xl text-neutral-300">{TAGLINE}</p>

              <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-neutral-300">
                <span className="rounded-full border border-neutral-700 px-3 py-1">{LOCATION}</span>
                <span className="rounded-full border border-neutral-700 px-3 py-1">GPA {GPA}</span>
                <span className="rounded-full border border-neutral-700 px-3 py-1">{PHONE}</span>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                {LINKS.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-2xl border border-neutral-700 px-3 py-2 text-sm text-neutral-200 hover:bg-neutral-900/60"
                  >
                    {l.icon}
                    <span className="truncate max-w-[240px]">{l.label}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="order-first md:order-last">
              <div className="mx-auto aspect-square max-w-[340px] overflow-hidden rounded-3xl bg-gradient-to-br from-neutral-800 to-neutral-900 shadow-2xl ring-1 ring-neutral-800">
                {HEADSHOT_URL ? (
                  <Image
                    src={HEADSHOT_URL}
                    alt={`${NAME} headshot`}
                    width={800}
                    height={800}
                    className="h-full w-full object-cover"
                    priority
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-neutral-400">
                    <ImageIcon className="size-8" />
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-6xl px-4 pb-24">
        {/* Tabs */}
        <div className="mt-8 rounded-2xl bg-neutral-900/50 p-1">
          <div className="grid grid-cols-4">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setActive(t.id)}
                className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm transition ${
                  active === t.id ? "bg-neutral-800 text-white" : "text-neutral-300 hover:bg-neutral-800/40"
                }`}
              >
                {t.icon}
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* About */}
        {active === "about" && (
          <section className="mt-6 rounded-3xl border border-neutral-800 bg-neutral-900/40">
            <div className="border-b border-neutral-800 px-6 py-4">
              <h2 className="text-lg font-semibold">About Me</h2>
            </div>
            <div className="grid gap-6 p-6 md:grid-cols-2">
              <div className="space-y-4">
                <p>
                  I&apos;m a junior at Boston University, majoring in Business Administration with a Finance concentration in the Questrom School of Business.
                  I also am pursuing a minor in Computer Science in the College of Arts & Sciences.
                  I love researching and analyzing businesses, while also staying active with jiu-jitsu, muay thai, lifting, skiing, and soccer.
                </p>
                <p>
                  Recently, I&apos;ve focused on financial modeling, valuation, and full-stack development. I enjoy
                  blending rigorous analysis with practical, user-friendly tools.
                </p>
                <div className="flex flex-wrap gap-2 text-sm">
                  {SKILLS.map((s) => (
                    <span key={s} className="rounded-full border border-neutral-700 px-3 py-1 text-neutral-300">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              {/* Gallery */}
              <div className="grid grid-cols-2 gap-3">
                {GALLERY.map((src, i) => (
                  <Image
                    key={i}
                    src={src}
                    alt={`gallery ${i + 1}`}
                    width={640}
                    height={360}
                    className="aspect-video w-full rounded-2xl object-cover ring-1 ring-neutral-800"
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Experience + Leadership */}
        {active === "experience" && (
          <>
            <section className="mt-6 grid gap-4 md:grid-cols-2">
              {EXPERIENCES.map((x, idx) => (
                <div key={idx} className="rounded-3xl border border-neutral-800 bg-neutral-900/40">
                  <div className="border-b border-neutral-800 px-6 py-4">
                    <h3 className="text-lg font-semibold">{x.role}</h3>
                    <div className="text-sm text-neutral-400">
                      {x.org} • {x.dates}
                    </div>
                  </div>
                  <div className="p-6">
                    <ul className="list-disc space-y-2 pl-5 text-sm text-neutral-300">
                      {x.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </section>

            <section className="mt-6 rounded-3xl border border-neutral-800 bg-neutral-900/40">
              <div className="border-b border-neutral-800 px-6 py-4">
                <h3 className="text-lg font-semibold">Leadership & Professional Development</h3>
              </div>
              <div className="p-6 grid gap-4 md:grid-cols-2">
                {CLUBS.map((c, i) => (
                  <div key={i} className="rounded-2xl border border-neutral-800 p-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">{c.title}</h4>
                      <span className="text-sm text-neutral-400">{c.dates}</span>
                    </div>
                    <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-neutral-300">
                      {c.bullets.map((b, j) => (
                        <li key={j}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {/* Portfolio */}
        {active === "portfolio" && (
          <section className="mt-6 grid gap-6 md:grid-cols-[1.1fr_1fr]">
            {/* Donut card */}
            <div className="rounded-3xl border border-neutral-800 bg-neutral-900/40">
              <div className="border-b border-neutral-800 px-6 py-4">
                <h3 className="text-lg font-semibold">Holdings Allocation</h3>
              </div>

              <div className="p-4">
                {/* shorter chart height */}
                <div className="h-[220px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart margin={{ top: 0, right: 8, bottom: 0, left: 8 }}>
                      <Pie
                        dataKey="weight"
                        data={PORTFOLIO}
                        innerRadius={70}
                        outerRadius={100} // thinner ring
                        paddingAngle={2}
                        stroke="transparent"
                      >
                        {pieCells}
                      </Pie>

                      <ReTooltip
                        formatter={(value, _name, props) => [
                          `${value}%`,
                          props?.payload?.name ?? props?.payload?.ticker ?? "Weight",
                        ]}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                {/* custom legend under the chart */}
                <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-neutral-300">
                  {PORTFOLIO.map((p, i) => (
                    <div key={p.ticker + p.name} className="flex items-center gap-2">
                      <span
                        className="inline-block size-2 rounded-[2px]"
                        style={{ backgroundColor: COLORS[i % COLORS.length] }}
                      />
                      <span className="truncate max-w-[160px]">{p.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="rounded-3xl border border-neutral-800 bg-neutral-900/40">
              <div className="border-b border-neutral-800 px-6 py-4">
                <h3 className="text-lg font-semibold">Positions</h3>
              </div>
              <div className="p-4">
                <div className="overflow-hidden rounded-2xl ring-1 ring-neutral-800">
                  <table className="min-w-full divide-y divide-neutral-800">
                    <thead className="bg-neutral-900/60">
                      <tr>
                        {["Ticker", "Company", "Weight %"].map((h) => (
                          <th
                            key={h}
                            className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wider text-neutral-400"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-900">
                      {PORTFOLIO.map((p) => (
                        <tr key={p.ticker + p.name} className="hover:bg-neutral-900/40">
                          <td className="px-4 py-2 font-medium">{p.ticker}</td>
                          <td className="px-4 py-2 text-neutral-300">{p.name}</td>
                          <td className="px-4 py-2">{p.weight}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-3 text-xs text-neutral-400">
                  Note: This is a personal portfolio for demonstration purposes only and does not constitute financial advice.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Projects */}
        {active === "projects" && (
          <section className="mt-6 grid gap-4 md:grid-cols-3">
            {PROJECTS.map((p, i) => (
              <div
                key={i}
                className="group rounded-3xl border border-neutral-800 bg-neutral-900/40 transition hover:shadow-xl hover:ring-1 hover:ring-neutral-700"
              >
                <div className="border-b border-neutral-800 px-6 py-4">
                  <h3 className="text-base font-semibold">{p.title}</h3>
                </div>
                <div className="p-6">
                  <p className="text-sm text-neutral-300">{p.desc}</p>
                  <div className="pt-3">
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex rounded-2xl bg-neutral-200 px-3 py-2 text-sm font-medium text-neutral-900 transition hover:opacity-90"
                    >
                      View
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Contact */}
        <motion.section
          variants={fadeIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-12 rounded-3xl border border-neutral-800 bg-gradient-to-br from-neutral-900 to-neutral-900/40 p-6"
        >
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h3 className="text-xl font-semibold">Say hello</h3>
              <p className="mt-1 text-neutral-300">I read every message! Reach me for internships, projects, or collaborations.</p>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center rounded-2xl bg-neutral-200 px-3 py-2 text-sm font-medium text-neutral-900 transition hover:opacity-90"
              >
                <Mail className="mr-2 size-4" />
                Email me
              </a>
              <a
                href={RESUME_URL}
                download
                className="inline-flex items-center rounded-2xl border border-neutral-700 px-3 py-2 text-sm text-neutral-200 hover:bg-neutral-900/60"
              >
                <FileDown className="mr-2 size-4" />
                Download resume
              </a>
            </div>
          </div>
        </motion.section>
      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-900 py-8">
        <div className="mx-auto max-w-6xl px-4 text-sm text-neutral-500">
          © {new Date().getFullYear()} {NAME}. Built with Next.js + Tailwind.
        </div>
      </footer>

      {/* Resume Modal */}
      {resumeOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-w-4xl w-full rounded-2xl bg-neutral-950 ring-1 ring-neutral-800">
            <div className="flex items-center justify-between border-b border-neutral-800 px-4 py-3">
              <h4 className="font-semibold">{NAME} — Resume</h4>
              <button
                onClick={() => setResumeOpen(false)}
                className="rounded-xl p-2 text-neutral-300 hover:bg-neutral-800"
                aria-label="Close"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="p-4">
              <div className="aspect-video w-full overflow-hidden rounded-xl bg-neutral-900">
                <iframe src={RESUME_URL} className="h-[70vh] w-full" />
              </div>
              <div className="mt-3 flex justify-end gap-2">
                <a
                  href={RESUME_URL}
                  download
                  className="inline-flex items-center rounded-xl bg-white px-3 py-2 text-sm font-medium text-neutral-900 transition hover:opacity-90"
                >
                  <FileDown className="mr-2 size-4" />
                  Download PDF
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}