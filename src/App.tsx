import React, { useState, useEffect, useId, useRef } from "react";

function useTypewriter(words: string[], typeSpeed = 80, eraseSpeed = 40, delay = 1200) {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState(words[0]);
  const [isErasing, setIsErasing] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const currentWord = words[wordIndex];

    if (!isErasing && displayed.length < currentWord.length) {
      timeout = setTimeout(() => {
        setDisplayed(currentWord.slice(0, displayed.length + 1));
      }, typeSpeed);
    } else if (!isErasing && displayed.length === currentWord.length) {
      timeout = setTimeout(() => {
        setIsErasing(true);
      }, delay);
    } else if (isErasing && displayed.length > 0) {
      timeout = setTimeout(() => {
        setDisplayed(currentWord.slice(0, displayed.length - 1));
      }, eraseSpeed);
    } else if (isErasing && displayed.length === 0) {
      timeout = setTimeout(() => {
        setIsErasing(false);
        setWordIndex((i) => (i + 1) % words.length);
      }, typeSpeed);
    }
    return () => clearTimeout(timeout);
  }, [displayed, isErasing, wordIndex, words, typeSpeed, eraseSpeed, delay]);

  return displayed;
}

function TypewriterWords() {
  const word = useTypewriter(["Architecting", "Automating", "Securing"], 140, 80, 1800);
  return (
    <span className="text-teal-400" style={{ minWidth: "10ch", display: "inline-block" }}>{word}<span aria-hidden="true" className="inline-block w-[0.55ch] h-[0.12em] ml-0.5 bg-teal-400 animate-pulse" /></span>
  );
}
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Github,
  Linkedin,
  MessageCircle,
  Mail,
  Cpu,
  Shield,
  Boxes,
  ServerCog,
  KeyRound,
  Download,
  CheckCircle2,
  Menu,
  X,
  Pause,
  Play,
  ChevronLeft,
  ChevronRight,
  Zap,
  CalendarClock,
  Target,
  Rocket,
  LineChart as IconLineChart,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

// ---------- SIMPLE CONFIG (edit these) ----------
export const CONFIG = {
  github: "https://github.com/vijayshuklaHL",
  linkedin: "https://in.linkedin.com/in/vijay-shukla-108745223",
  email: "mailto:vijayshukla8416@gmail.com",
  emailAddress: "vijayshukla8416@gmail.com",
  whatsapp: "https://wa.me/+918416992273",
  profileImg: "/images/profile.webp",
  workshopImg: "/images/workshop.webp",
  company: "iDefender IT Services Pvt Ltd",
  role: "DevOps & Cloud Security Engineer", // personal headline; the current job title lives in Experience
  // Formspree form ID; if emptied, the form falls back to opening the visitor's email client.
  formspreeId: "xqpevrlj",
};

// ---------- Tiny runtime tests (run only in dev) ----------
function isValidHttpUrl(u: string) {
  try {
    return /^https?:\/\//.test(u);
  } catch {
    return false;
  }
}
function isMailto(u: string) {
  return /^mailto:/i.test(u);
}
function formatKpi(value: number | string, suffix = "") {
  return `${value}${suffix}`;
}

if (
  typeof window !== "undefined" &&
  typeof import.meta !== "undefined" &&
  (import.meta as any).env &&
  (import.meta as any).env.DEV
) {
  console.groupCollapsed("DEV TESTS");
  console.assert(isValidHttpUrl(CONFIG.github), "GitHub URL should be http(s)");
  console.assert(isValidHttpUrl(CONFIG.linkedin), "LinkedIn URL should be http(s)");
  console.assert(isMailto(CONFIG.email), "Email should be a mailto: link");
  console.assert(formatKpi(25, " min") === "25 min", "formatKpi basic");
  console.assert(formatKpi("30", " /wk") === "30 /wk", "formatKpi string");
  console.groupEnd();
}

// ---------- UI primitives ----------
export const SectionHeader = ({
  kicker,
  title,
  subtitle,
  level = 2,
}: {
  kicker?: string;
  title: string;
  subtitle?: string;
  level?: 1 | 2;
}) => {
  const Heading = level === 1 ? "h1" : "h2";
  return (
  <div className="max-w-3xl mx-auto text-center mb-10">
    {kicker && (
      <p className="text-sm uppercase tracking-widest text-teal-400/80 mb-2">
        {kicker}
      </p>
    )}
    <Heading className="text-3xl md:text-5xl font-semibold text-white mb-3">
      {title}
    </Heading>
    {subtitle && <p className="text-zinc-400 text-base md:text-lg">{subtitle}</p>}
  </div>
  );
};

const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="px-2.5 py-1 rounded-full bg-zinc-800/70 border border-zinc-700 text-zinc-300 text-xs tracking-wide">
    {children}
  </span>
);

const PillButton = ({
  children,
  href,
  ghost = false,
  disabled = false,
}: {
  children: React.ReactNode;
  href: string;
  ghost?: boolean;
  disabled?: boolean;
}) => (
  <a
    href={disabled ? undefined : href}
    aria-disabled={disabled}
    className={
      "inline-flex items-center gap-2 whitespace-nowrap rounded-2xl px-5 py-2.5 text-sm font-medium transition " +
      (ghost
        ? "border border-zinc-700 bg-transparent text-zinc-200 hover:bg-zinc-800/60"
        : "bg-teal-500/90 hover:bg-teal-400 text-zinc-900") +
      (disabled ? " opacity-50 pointer-events-none" : "")
    }
  >
    {children}
  </a>
);

// ---------- Navigation ----------
export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/projects/", label: "Projects" },
  { href: "/services/", label: "Services" },
  { href: "/contact/", label: "Contact" },
];

export const NavBar = ({ current }: { current: string }) => {
  const [open, setOpen] = useState(false);
  const linkClass = (href: string) =>
    href === current ? "text-teal-300" : "text-zinc-300 hover:text-white";
  return (
    <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-zinc-900/60 bg-zinc-900/80 border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="/" className="font-semibold tracking-tight text-white sm:whitespace-nowrap">Vijay Shukla</a>
        <nav aria-label="Main" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} aria-current={l.href === current ? "page" : undefined} className={linkClass(l.href)}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-0.5 sm:gap-3">
          <a href={CONFIG.github} aria-label="GitHub" className="p-1.5 sm:p-2 rounded-xl hover:bg-zinc-800"><Github className="h-5 w-5" /></a>
          <a href={CONFIG.linkedin} aria-label="LinkedIn" className="p-1.5 sm:p-2 rounded-xl hover:bg-zinc-800"><Linkedin className="h-5 w-5" /></a>
          <a href={CONFIG.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="p-1.5 sm:p-2 rounded-xl hover:bg-zinc-800">
            <FaWhatsapp className="h-5 w-5 text-green-500" />
          </a>
          <span className="hidden md:inline-flex">
            <PillButton href="/Vijay_Shukla_Resume.pdf">
              Resume <Download className="h-4 w-4" />
            </PillButton>
          </span>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="lg:hidden p-1.5 sm:p-2 rounded-xl text-zinc-200 hover:bg-zinc-800"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="lg:hidden border-t border-zinc-800 bg-zinc-950/95">
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex flex-col">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} aria-current={l.href === current ? "page" : undefined} className={"py-3 border-b border-zinc-800/70 " + linkClass(l.href)}>
                {l.label}
              </a>
            ))}
            <a href="/Vijay_Shukla_Resume.pdf" className="py-3 text-zinc-300 hover:text-white inline-flex items-center gap-2">
              Download Resume <Download className="h-4 w-4" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

// ---------- HERO: name and role first (who, what, why trust), portrait beside ----------
const CORE_SKILLS = ["AWS & Kubernetes", "CI/CD", "Observability", "DevSecOps", "Self-hosted AI"];

export const Hero = () => (
  <section id="home" className="relative py-14 md:py-24 lg:py-28 bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950">
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 grid lg:grid-cols-[1fr_auto] items-center gap-10 lg:gap-16">
      <div className="max-w-2xl">
        {/* On small screens a compact portrait sits beside the name so the name stays near the top. */}
        <div className="flex items-center gap-4 lg:block">
          <img
            src={CONFIG.profileImg}
            alt="Portrait of Vijay Shukla"
            width={480}
            height={480}
            className="lg:hidden h-20 w-20 sm:h-24 sm:w-24 shrink-0 rounded-2xl object-cover ring-2 ring-teal-400/50"
          />
          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">Vijay Shukla</h1>
            <p className="mt-2 text-lg sm:text-xl lg:text-2xl font-semibold text-teal-400">{CONFIG.role}</p>
          </div>
        </div>
        <p className="mt-6 text-zinc-300 text-lg md:text-xl leading-relaxed">
          I design and run secure, automated platforms across cloud, on-premise, and hybrid
          environments, and I stay hands-on from the first pipeline to launch-day support.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="/projects/" className="px-6 py-3 rounded-2xl bg-teal-500/90 hover:bg-teal-400 text-zinc-900 font-medium inline-flex items-center gap-2">
            View case studies <ArrowRight className="h-4 w-4" />
          </a>
          <a href="/contact/" className="px-6 py-3 rounded-2xl border border-zinc-700 text-zinc-200 hover:bg-zinc-800 inline-flex items-center gap-2">
            Contact
          </a>
        </div>
        <p className="mt-8 text-sm text-zinc-400">
          <TypewriterWords />{" "}across cloud, on-premise, and hybrid environments, so teams move faster and safer.
        </p>
        <ul aria-label="Core skills" className="mt-4 flex flex-wrap gap-2">
          {CORE_SKILLS.map((s) => (
            <li key={s} className="px-3 py-1 rounded-full border border-zinc-700 bg-zinc-900/60 text-zinc-300 text-xs">
              {s}
            </li>
          ))}
        </ul>
      </div>
      <div className="hidden lg:block">
        <img
          src={CONFIG.profileImg}
          alt="Portrait of Vijay Shukla"
          width={480}
          height={480}
          className="h-80 w-80 xl:h-96 xl:w-96 rounded-3xl object-cover border border-zinc-800 ring-1 ring-teal-500/30 shadow-2xl shadow-teal-900/20"
        />
      </div>
    </div>
  </section>
);

// ---------- Stats / Metrics band ----------
const stats = [
  { value: "3+", label: "Years in DevOps" },
  { value: "40%", label: "Downtime reduced" },
  { value: "PyPI", label: "Open-source tool, Session Pulse (MIT)" },
  { value: "AWS", label: "Production launch with post-launch support" },
];

export const Stats = () => (
  <section className="py-12 bg-zinc-950 border-t border-zinc-800">
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
      <ul aria-label="Proof points" className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {stats.map((s, i) => (
          <motion.li
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="rounded-3xl border-2 border-teal-500/40 bg-zinc-800/80 p-5 md:p-6 shadow-xl shadow-teal-900/30"
          >
            <p className="text-3xl md:text-4xl font-bold text-teal-400">{s.value}</p>
            <p className="mt-2 text-sm text-zinc-400">{s.label}</p>
          </motion.li>
        ))}
      </ul>
    </div>
  </section>
);

// ---------- About ----------
export const About = ({ level = 2, title = "Vijay Shukla" }: { level?: 1 | 2; title?: string }) => (
  <section className="py-16 bg-zinc-950/95 border-t border-zinc-800">
    <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 grid md:grid-cols-3 gap-8 items-center">
      <div className="md:col-span-2">
        <SectionHeader
          kicker="About"
          title={title}
          level={level}
          subtitle="DevOps & cloud security engineer — focused on automation, reliability, cost efficiency, and secure delivery."
        />
        <p className="text-zinc-300 leading-relaxed">
          Since February 2026 I’ve been Technical Lead — DevSecOps &amp; AI Operations at <span className="text-zinc-100 font-medium">{CONFIG.company}</span>, a DevOps, cloud, and security services company. In that role I’ve taken a B2B commerce platform to production on AWS, built a self-hosted AI assistant that works in Hindi and English, rolled out one HR system across <span className="font-medium text-zinc-100">five companies</span>, and moved the company’s own tooling onto a monitored, self-hosted stack. I also mentor interns and maintain an open-source developer tool, Session Pulse.
        </p>
        <p className="text-zinc-400 mt-3 text-sm">
          Before that, at ThinkSys Software (Aug 2023 – Feb 2026), I provisioned Amazon EKS with secure networking and GitOps, automated <span className="text-zinc-200">50+ iOS app</span> releases with Fastlane + GitHub Actions, built centralized observability with Prometheus/Grafana/Loki, and trained 10+ engineers on Kubernetes. Awards: “Hero of the Cluster” (×3), Customer Delight.
        </p>
      </div>
      <div>
        <div className="rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-900/60">
          <img
            src={CONFIG.workshopImg}
            alt="Workshop Kubernetes"
            className="w-full max-h-72 object-contain object-top"
          />
        <div className="p-4 text-sm text-zinc-400">
          Kubernetes workshop to colleagues — knowledge sharing is part of the job.
        </div>
</div>
      </div>
    </div>
  </section>
);

// ---------- Projects ----------
type Project = {
  slug: string;
  title: string;
  category: string;
  outcome: string; // one line, shown on compact cards
  challenge: string;
  solution: string;
  impact: string;
  tags: string[];
  link?: string; // external link (opens in a new tab)
  image?: string;
  video?: string; // short muted loop; `image` is its poster // optional: cards without media show their tags on a gradient
  alt?: string;
};

export const projects: Project[] = [
  {
    slug: "commerce-platform",
    title: "B2B Commerce Platform: Cloud Build-out & Production Launch",
    category: "Cloud & DevSecOps",
    outcome: "Taken to production on AWS, with a security audit that found 24 issues and a prioritized fix plan.",
    challenge: "A B2B retail distributor needed its CRM, mobile-app APIs, and legacy data moved onto a secure, observable cloud platform.",
    solution: "Built dev/staging/prod on AWS (RDS PostgreSQL, S3, ECR, CI pipelines), ran a phased legacy data migration, added daily AWS Backup, cAdvisor/Loki/Grafana monitoring, and Metabase dashboards exposed to AI tools via MCP behind Cloudflare Access.",
    impact: "Production launch with post-launch support; a security audit surfaced 24 findings (4 critical) with a prioritized fix plan; idle cloud resources cleaned up to cut spend.",
    tags: ["AWS", "RDS", "ECR", "CI/CD", "Grafana", "Loki", "Metabase", "Security Audit"],
    image: "/images/projects/commerce-platform.svg",
    alt: "Diagram: mobile app and CRM calling an API on AWS with RDS, S3, ECR, monitoring and a security audit",
  },
  {
    slug: "self-hosted-ai-assistant",
    title: "Self-hosted AI Assistant + WhatsApp Field-Ops Bot",
    category: "AI & Automation",
    outcome: "An on-premise LLM assistant and a WhatsApp bot that logs field requests straight into ERPNext.",
    challenge: "A construction group’s site teams needed quick answers and simple daily reporting—without sending company data to public AI services.",
    solution: "On-prem LLM assistant (vLLM on GPU, Qwen2.5-14B) with RAG over company handbooks inside the team chat, plus a Twilio WhatsApp bot that syncs staff KYC onboarding, payment and material requests, and daily site updates into ERPNext.",
    impact: "Standardized field reporting across sites in Hindi, Hinglish, and English, with sensitive data kept in-house.",
    tags: ["vLLM", "RAG", "LLM", "Node.js", "Twilio", "ERPNext", "Mattermost"],
    image: "/images/projects/ai-assistant.svg",
    alt: "Diagram: WhatsApp chat flowing to a self-hosted GPU LLM that uses handbooks and logs requests in the ERP",
  },
  {
    slug: "group-hrms",
    title: "Group-wide HRMS on ERPNext / Frappe HR",
    category: "ERP & HR Automation",
    outcome: "Monthly payroll runs end to end from a single HR system.",
    challenge: "Five group companies across several office locations needed one HR system with reliable attendance and payroll.",
    solution: "Frappe HR with biometric attendance sync, geo-fenced check-in, leave policies and approvals, payroll with salary-slip emails, per-company branding, and an employee self-service portal.",
    impact: "One HR platform for 5 companies; monthly payroll run end to end from a single system.",
    tags: ["ERPNext", "Frappe HR", "Biometric Sync", "Payroll", "Automation"],
    image: "/images/projects/hrms.svg",
    alt: "Diagram: several company offices connected to one HRMS for attendance, leave, payroll and self-service",
  },
  {
    slug: "internal-platform",
    title: "Self-hosted Internal Platform & Security Tooling",
    category: "Platform & Security",
    outcome: "Lower hosting spend and one monitored, auditable stack, published through tunnels instead of open ports.",
    challenge: "Cut hosting costs while getting visibility and control across the company’s internal services.",
    solution: "Moved team chat from EKS to an on-prem server; set up Prometheus/Grafana/Loki/Blackbox monitoring with chat alerting; self-hosted OpenProject, Snipe-IT asset inventory, and Strapi CMS on Docker behind Caddy and Cloudflare Tunnel; added SonarQube + DefectDojo for AppSec.",
    impact: "Lower hosting spend and one monitored, auditable stack, published through tunnels instead of open ports.",
    tags: ["Docker", "Cloudflare Tunnel", "Caddy", "Grafana", "Snipe-IT", "SonarQube", "DefectDojo"],
    image: "/images/projects/internal-platform.svg",
    alt: "Diagram: team reaching self-hosted Docker tools through a secure tunnel",
  },
  {
    slug: "session-pulse",
    title: "Open Source: Session Pulse for Claude Code",
    category: "Open Source",
    outcome: "Published on PyPI under MIT, with CI on Python 3.11–3.13.",
    challenge: "Developers running several AI coding sessions had no simple way to see what each was doing or where their time went.",
    solution: "A Python package with a local dashboard and tray indicator: live sessions, token use by model, active hours, a to-do board, and AI-generated follow-ups.",
    impact: "Published on PyPI under MIT, with CI on Python 3.11–3.13.",
    tags: ["Python", "PyPI", "GitHub Actions", "Open Source"],
    link: "https://github.com/vijayshuklaHL/sessionpulse",
    image: "/images/projects/session-pulse.webp",
    alt: "Session Pulse dashboard showing live sessions and token usage",
  },
  {
    slug: "eks-optimization-dr",
    title: "AWS EKS Infra Optimization + DR",
    category: "Kubernetes & DR",
    outcome: "Higher reliability and disaster-recovery readiness, with better observability.",
    challenge: "SaaS workloads needed reliable ingress, backups, and alerting on EKS.",
    solution: "Improved ingress, added Velero backups, tuned Prometheus/Alertmanager, GitLab CI pipelines.",
    impact: "Higher reliability and DR readiness with better observability.",
    tags: ["EKS", "Velero", "Prometheus", "Alertmanager", "GitLab CI"],
    image: "/images/projects/eks-dr-poster.webp",
    video: "/images/projects/eks-dr.mp4",
    alt: "Grafana/EKS visual with Velero backups",
  },
  {
    slug: "fastlane-ios-cicd",
    title: "Fastlane + GitHub Actions: 50+ iOS Apps to TestFlight",
    category: "CI/CD",
    outcome: "Release time went from hours to minutes, consistently across 50+ iOS apps.",
    challenge: "Manual deployment across 50+ apps was slow and error-prone.",
    solution: "End-to-end CI/CD with Fastlane, GitHub Actions, signed builds, lane conventions, reusable workflows.",
    impact: "Release time: hours → minutes. 100% consistency across apps.",
    tags: ["GitHub Actions", "Fastlane", "iOS", "CI/CD"],
    image: "/images/projects/fastlane-gha.webp",
    alt: "GitHub Actions run and Fastlane output to TestFlight",
  },
  {
    slug: "central-monitoring",
    title: "Company-wide Central Monitoring & Logging",
    category: "Observability",
    outcome: "Downtime down 40% and incident detection up 70%.",
    challenge: "Fragmented observability across servers and services.",
    solution: "Prometheus + Grafana + Loki + Promtail with exporters and SLO-based alerting.",
    impact: "Downtime −40%, incident detection +70%.",
    tags: ["Prometheus", "Grafana", "Loki", "Promtail"],
    image: "/images/projects/observability.webp",
    alt: "Grafana dashboard and Loki logs",
  },
  {
    slug: "vault-multi-cluster",
    title: "Multi-Cluster K8s Secret Management with Vault",
    category: "Secrets Management",
    outcome: "Simpler, audit-friendly secrets management and safer deploys.",
    challenge: "Secret sprawl and inconsistent auth across clusters.",
    solution: "Vault with multi-cluster auth, JWT/Kubernetes methods, standardized secret engines.",
    impact: "Simplified secrets mgmt; audit-friendly; safer deploys.",
    tags: ["Vault", "Kubernetes", "Security"],
    image: "/images/projects/vault-multicluster.webp",
    alt: "Vault UI with Kubernetes/JWT auth method",
  },
];

export const Projects = ({
  level = 2,
  featured = 0,
  title = "Selected Work",
}: {
  level?: 1 | 2;
  featured?: number; // >0: show only the first N cards, linking to the projects page
  title?: string;
}) => (
  <section id="projects" className="py-20 bg-zinc-950">
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
      <SectionHeader
        kicker="Case Studies"
        title={title}
        level={level}
        subtitle="Impact-driven projects across cloud, AI, automation, and security — each told as Challenge → Solution → Impact."
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {(featured ? projects.slice(0, featured) : projects).map((p) => {
          const href = p.link ?? (featured ? `/projects/#${p.slug}` : undefined);
          const Card: any = href ? motion.a : motion.article;
          return (
          <Card
            key={p.slug}
            id={featured ? undefined : p.slug}
            href={href}
            {...(p.link ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            whileHover={{ y: -4 }}
            className="group scroll-mt-24 flex flex-col rounded-3xl border-2 border-teal-500/40 bg-zinc-800/80 p-6 hover:border-teal-400 hover:bg-zinc-800/90 transition shadow-xl shadow-teal-900/30"
          >
            {/* Media per-project; cards without an image get a tag mosaic */}
            <div className="h-36 w-full rounded-2xl border border-zinc-800 mb-4 overflow-hidden bg-gradient-to-br from-teal-900/40 via-zinc-800 to-zinc-900">
              {p.video ? (
                <video
                  src={p.video}
                  poster={p.image}
                  aria-label={p.alt}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
              ) : p.image ? (
                <img
                  src={p.image}
                  alt={p.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    // fallback to gradient card text if file missing
                    const el = e.currentTarget;
                    const parent = el.parentElement;
                    if (parent) parent.innerHTML = '<div class="h-full w-full flex items-center justify-center text-zinc-400 text-sm">Project Preview</div>';
                  }}
                />
              ) : (
                <div className="h-full w-full p-4 flex flex-wrap content-center justify-center gap-2">
                  {p.tags.slice(0, 5).map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded-lg bg-zinc-900/70 border border-teal-500/30 text-teal-300 text-xs font-mono">
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <p className="text-xs uppercase tracking-widest text-teal-400/80 mb-1">{p.category}</p>
            <h3 className="text-lg font-semibold text-white group-hover:text-teal-300">
              {p.title}
            </h3>
            {featured ? (
              <>
                <p className="mt-2 text-zinc-300 text-sm leading-relaxed">{p.outcome}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.slice(0, 3).map((t) => (
                    <Badge key={t}>{t}</Badge>
                  ))}
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-teal-300 group-hover:text-teal-200">
                  {p.link ? "View on GitHub" : "Read more"} <ArrowRight className="h-4 w-4" />
                </span>
              </>
            ) : (
              <>
                <p className="mt-2 text-emerald-300/90 text-sm font-medium">{p.outcome}</p>
                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="text-xs uppercase tracking-widest text-zinc-500">Challenge</dt>
                    <dd className="mt-1 text-zinc-400">{p.challenge}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-widest text-zinc-500">What I built</dt>
                    <dd className="mt-1 text-zinc-300">{p.solution}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-widest text-zinc-500">Impact</dt>
                    <dd className="mt-1 text-zinc-300">{p.impact}</dd>
                  </div>
                </dl>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <Badge key={t}>{t}</Badge>
                  ))}
                </div>
              </>
            )}
          </Card>
          );
        })}
      </div>
      {featured > 0 && (
        <div className="mt-10 text-center">
          <a href="/projects/" className="inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-medium border border-zinc-700 text-zinc-200 hover:bg-zinc-800">
            View all projects <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      )}
    </div>
  </section>
);

// ---------- Skills ----------
export const Skills = () => (
  <section id="skills" className="py-20 bg-zinc-950/95 border-t border-zinc-800">
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
      <SectionHeader
        kicker="Capabilities"
        title="Skills as Systems"
        subtitle="Strength Score across Cloud, CI/CD, Observability, Security, and AI & Platforms."
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {[
          { name: "Cloud & Infra", items: ["AWS (EC2, S3, RDS, ECR, VPC, IAM)", "Terraform", "Kubernetes/EKS", "Docker & Compose", "Caddy", "Cloudflare Tunnel"] },
          { name: "CI/CD", items: ["GitHub Actions", "GitLab CI", "TeamCity", "ArgoCD", "Fastlane", "Jenkins"] },
          { name: "Observability", items: ["Prometheus", "Grafana", "Loki", "Promtail", "cAdvisor", "Blackbox Exporter"] },
          { name: "Security & DevSecOps", items: ["Vault", "KMS & IAM Policies", "Cloudflare Access", "SonarQube", "DefectDojo", "Security Audits"] },
          { name: "AI & Platforms", items: ["vLLM & Self-hosted LLMs", "RAG", "MCP", "ERPNext / Frappe HR", "Metabase", "Twilio WhatsApp"] },
        ].map((col) => (
          <div key={col.name} className="group relative rounded-3xl bg-zinc-800/80 border-2 border-teal-500/40 p-6 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_24px_rgba(20,184,166,0.18)] overflow-hidden shadow-xl shadow-teal-900/30">
            {/* Shine effect */}
            <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-40 group-hover:animate-shine" />

            <div className="relative z-10">
              <h4 className="text-white font-medium mb-3">{col.name}</h4>
              <ul className="space-y-2 text-zinc-300 text-sm">
                {col.items.map((it) => (
                  <li key={it} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-teal-400/90" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ---------- Experience Timeline ----------
const experience = [
  {
    role: "Technical Lead — DevSecOps & AI Operations",
    org: "iDefender IT Services Pvt Ltd",
    period: "Feb 2026 – Present",
    current: true,
    points: [
      "Lead the company's DevOps, cloud, AI, and security practice across group companies and client engagements, setting technical direction and delivery standards.",
      "Took a B2B commerce platform to production on AWS: environments, legacy data migration, backups, monitoring, and a 24-finding security audit.",
      "Built a self-hosted AI assistant (vLLM + RAG) and a WhatsApp-to-ERPNext bot for construction field operations.",
      "Rolled out one ERPNext / Frappe HR system for 5 companies: biometric attendance, payroll, and an employee self-service portal.",
      "Run the intern program and the in-house stack (monitoring, OpenProject, Snipe-IT, SonarQube/DefectDojo); open-sourced Session Pulse on PyPI.",
    ],
    tags: ["Leadership", "DevSecOps", "AWS", "Self-hosted AI", "ERPNext"],
  },
  {
    role: "DevOps Engineer",
    org: "ThinkSys Software",
    period: "Aug 2023 – Feb 2026",
    current: false,
    points: [
      "Provisioned Amazon EKS with secure networking and GitOps; automated 50+ iOS releases with Fastlane + GitHub Actions.",
      "Built centralized observability (Prometheus/Grafana/Loki) and AWS-wide backups with OU policies and DR runbooks.",
      "Trained 10+ engineers on Kubernetes and mentored juniors. Awards: “Hero of the Cluster” (×3), Customer Delight.",
    ],
    tags: ["EKS", "CI/CD", "Observability", "AWS Backup"],
  },
  {
    role: "Cybersecurity & Systems Foundations",
    org: "IBM Cybersecurity Analyst Professional Certificate",
    period: "2023",
    current: false,
    points: [
      "Threat intelligence, network security, SIEM, and incident response fundamentals that underpin a security-first approach to infrastructure.",
    ],
    tags: ["Security", "SIEM", "Incident Response"],
  },
];

export const Experience = () => (
  <section id="experience" className="py-20 bg-zinc-950 border-t border-zinc-800">
    <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
      <SectionHeader
        kicker="Career"
        title="Experience"
        subtitle="From hands-on DevOps delivery to leading DevSecOps and AI operations — a security-first track record."
      />
      <div className="relative border-l border-zinc-800 ml-3 md:ml-4">
        {experience.map((job, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: i * 0.05 }}
            className="relative pl-8 md:pl-10 pb-10 last:pb-0"
          >
            {/* Dot */}
            <span
              className={
                "absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 " +
                (job.current
                  ? "bg-teal-400 border-teal-300 shadow-[0_0_12px_rgba(20,184,166,0.8)]"
                  : "bg-zinc-700 border-zinc-600")
              }
            />
            <div className="rounded-3xl border-2 border-teal-500/40 bg-zinc-800/80 p-6 shadow-xl shadow-teal-900/30">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold text-white">{job.role}</h3>
                <span className="text-xs uppercase tracking-widest text-teal-400/90">
                  {job.period}
                </span>
              </div>
              <p className="text-teal-300/90 text-sm mt-1">{job.org}</p>
              <ul className="mt-3 space-y-2 text-zinc-300 text-sm">
                {job.points.map((pt, j) => (
                  <li key={j} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-400/90 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {job.tags.map((t) => (
                  <Badge key={t}>{t}</Badge>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// ---------- Skills Metrics (Grafana style) ----------
// const SkillsMetrics = () => {
//   const skills = [
//     { name: "Kubernetes", value: 92 },
//     { name: "GitHub Actions", value: 95 },
//     { name: "Prometheus/Grafana", value: 90 },
//     { name: "Vault", value: 86 },
//     { name: "Terraform", value: 88 },
//     { name: "AWS", value: 93 },
//   ];

//   const GaugeCard = ({ name, value }: { name: string; value: number }) => (
//     <div className="group relative rounded-3xl bg-zinc-900/60 border border-zinc-800 p-5 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(0,255,255,0.5)] overflow-hidden">
//       {/* Shine effect */}
//       <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-40 group-hover:animate-shine" />

//       <div className="relative z-10">
//         <div className="h-32 relative">
//           <ResponsiveContainer width="100%" height="100%">
//             <RadialBarChart data={[{ name, value }]} innerRadius="60%" outerRadius="90%" startAngle={90} endAngle={-270}>
//               <PolarAngleAxis type="number" domain={[0, 100]} dataKey="value" tick={false} />
//               <RadialBar dataKey="value" cornerRadius={999} background={{ fill: "#27272a" }} fill="#14b8a6" />
//             </RadialBarChart>
//           </ResponsiveContainer>
//           <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
//             <div className="text-center">
//               <p className="text-2xl font-bold text-white">{value}%</p>
//             </div>
//           </div>
//         </div>
//         <div className="text-center mt-3">
//           <p className="text-xs uppercase tracking-widest text-zinc-400">{name}</p>
//         </div>
//       </div>
//     </div>
//   );

//   const kpis = [
//     { title: "Deploy Frequency (weekly)", value: "30", suffix: " /wk", data: [{x:1,y=12},{x:2,y=18},{x:3,y=22},{x:4,y=28},{x:5,y=30}] },
//     { title: "MTTR", value: "25", suffix: " min", data: [{x:1,y=40},{x:2,y=35},{x:3,y=28},{x:4,y=25},{x:5,y=22}] },
//     { title: "Alert Noise", value: "12", suffix: "%", data: [{x:1,y=20},{x:2,y=18},{x:3,y=16},{x:4,y=14},{x:5,y=12}] },
//   ];

//   return (
//     <section id="skills-metrics" className="py-20 bg-zinc-950">
//       <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
//         <SectionHeader kicker="Proof" title="Skills" subtitle="Strength Score & live-style KPIs (demo)." />
//         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {skills.map((s) => (<GaugeCard key={s.name} name={s.name} value={s.value} />))}
//         </div>
//         <div className="mt-10 grid md:grid-cols-3 gap-6">
//           {kpis.map((kpi, i) => (
//             <div key={i} className="rounded-3xl bg-zinc-900/60 border border-zinc-800 p-5">
//               <div className="flex items-baseline gap-2"><p className="text-3xl font-bold text-white">{kpi.value}</p><span className="text-zinc-400">{kpi.suffix}</span></div>
//               <p className="text-sm text-zinc-400 mb-2">{kpi.title}</p>
//               <div className="h-24">
//                 <ResponsiveContainer width="100%" height="100%">
//                   <ReLineChart data={kpi.data}><Line type="monotone" dataKey="y" dot={false} strokeWidth={2} /></ReLineChart>
//                 </ResponsiveContainer>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// ---------- Showcase ----------
export const Showcase = () => {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);
  const [isHovered, setIsHovered] = React.useState(false);

  // Respect "reduce motion": start paused for visitors who asked for less animation.
  React.useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) setIsPaused(true);
  }, []);

  const showcaseItems = [
    {
      title: "Grafana Dashboard Excellence",
      description: "Centralized monitoring with SLO-based alerting that reduced downtime by 40%",
      image: "/images/showcase/grafana-dashboard.webp",
      alt: "Grafana dashboard showing system metrics and alerts"
    },
    {
      title: "ArgoCD GitOps Pipeline",
      description: "Automated deployment pipeline with drift detection and rollback capabilities",
      image: "/images/showcase/argocd-sync.webp", 
      alt: "ArgoCD interface showing successful sync status"
    },
    {
      title: "Gitlab DevSecOps Automation",
      description: "End-to-end CI/CD pipeline that reduced release time from hours to minutes",
      image: "/images/showcase/gitlab-pipeline.webp",
      alt: "Gitlab DevSecOps Pipeline workflow run with successful deployment"
    }
  ];

  // Auto-rotate carousel
  React.useEffect(() => {
    if (isPaused || isHovered) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % showcaseItems.length);
    }, 4000); // Change every 4 seconds

    return () => clearInterval(interval);
  }, [isPaused, isHovered, showcaseItems.length]);


  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % showcaseItems.length);
  };
  const goToPrev = () => {
    setActiveIndex((prev) => (prev - 1 + showcaseItems.length) % showcaseItems.length);
  };
  // Arrow keys switch slides only while the carousel has focus, so they still scroll the page elsewhere.
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goToNext();
    }
  };

  return (
    <section id="showcase" className="py-20 bg-zinc-950 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <SectionHeader 
          kicker="Proof" 
          title="Showcase" 
          subtitle="Visual demonstrations of my work and achievements." 
        />
        
        <div
          className="relative h-[520px] md:h-[640px] flex items-center justify-center group rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-teal-400/70"
          role="region"
          aria-roledescription="carousel"
          aria-label="Showcase screenshots"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsHovered(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node)) setIsHovered(false);
          }}
        >
          {/* Background depth pattern */}
          <div className="absolute inset-0 pointer-events-none opacity-20">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(20,184,166,0.1)_0%,transparent_50%)]"></div>
          </div>
          
          {/* Depth indicator lines */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute left-1/2 top-20 w-px h-32 bg-gradient-to-b from-teal-400/20 to-transparent"></div>
            <div className="absolute left-1/2 bottom-20 w-px h-32 bg-gradient-to-t from-teal-400/20 to-transparent"></div>
          </div>
          {/* Auto-play indicator */}
          <div className="absolute top-4 right-4 z-[100]">
            <motion.button
              onClick={() => setIsPaused((prev) => !prev)}
              className="p-2 rounded-full bg-zinc-800/80 border border-zinc-700 text-zinc-300 hover:text-white hover:bg-zinc-700/80 transition-colors cursor-pointer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
              aria-pressed={isPaused}
              title={isPaused ? "Play" : "Pause"}
            >
              {isPaused ? <Play className="h-5 w-5" /> : <Pause className="h-5 w-5" />}
            </motion.button>
          </div>

          {/* Navigation arrows */}
          <motion.button
            onClick={goToPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-[90] p-3 rounded-full bg-zinc-800/80 border border-zinc-700 text-zinc-300 hover:text-white hover:bg-zinc-700/80 transition-colors cursor-pointer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Previous slide"
            title="Previous"
          >
            <ChevronLeft className="h-5 w-5" />
          </motion.button>

          <motion.button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-[90] p-3 rounded-full bg-zinc-800/80 border border-zinc-700 text-zinc-300 hover:text-white hover:bg-zinc-700/80 transition-colors cursor-pointer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Next slide"
            title="Next"
          >
            <ChevronRight className="h-5 w-5" />
          </motion.button>

          {/* Showcase cards */}
          {showcaseItems.map((item, index) => {
            const isActive = index === activeIndex;
            const isNext = index === (activeIndex + 1) % showcaseItems.length;
            const isPrev = index === (activeIndex - 1 + showcaseItems.length) % showcaseItems.length;
            
            let zIndex, scale, y, opacity, rotateY, x;
            
            if (isActive) {
              zIndex = 30;
              scale = 1;
              y = 0;
              x = 0;
              opacity = 1;
              rotateY = 0;
            } else if (isNext) {
              zIndex = 20;
              scale = 0.85;
              y = 40;
              x = 60;
              opacity = 0.7;
              rotateY = 15;
            } else if (isPrev) {
              zIndex = 20;
              scale = 0.85;
              y = 40;
              x = -60;
              opacity = 0.7;
              rotateY = -15;
            } else {
              zIndex = 10;
              scale = 0.7;
              y = 80;
              x = 0;
              opacity = 0.4;
              rotateY = 0;
            }

            return (
              <motion.div
                key={index}
                className="absolute inset-0 flex items-center justify-center"
                style={{ zIndex }}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${showcaseItems.length}: ${item.title}`}
                aria-hidden={!isActive}
                animate={{
                  scale,
                  y,
                  x,
                  opacity,
                  rotateY,
                }}
                transition={{ 
                  type: "spring", 
                  stiffness: 200, 
                  damping: 25,
                  duration: 0.6
                }}
              >
                <motion.div
                  className="w-full max-w-4xl"
                  whileHover={{ scale: isActive ? 1.02 : 1.05 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                >
                  <div 
                    className="rounded-3xl bg-zinc-800/80 border-2 border-teal-500/40 backdrop-blur-sm p-6 shadow-xl shadow-teal-900/30"
                    style={{
                      transform: `perspective(1000px) rotateY(${rotateY}deg)`,
                    }}
                  >
                    <div className="h-52 sm:h-64 md:h-80 rounded-2xl bg-zinc-800/70 border border-zinc-700 overflow-hidden mb-4">
                      {/* Showcase image with fallback */}
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          // Fallback to placeholder if image fails to load
                          const el = e.currentTarget;
                          el.style.display = 'none';
                          const parent = el.parentElement;
                          if (parent) {
                            parent.innerHTML = `
                              <div class="h-full w-full flex items-center justify-center text-zinc-400">
                                <div class="text-center">
                                  <p class="text-lg">Image not found</p>
                                  <p class="text-sm text-zinc-500 mt-2">${item.alt}</p>
                                </div>
                              </div>
                            `;
                          }
                        }}
                      />
                    </div>
                    <div className="text-center">
                      <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                      <p className="text-zinc-300 text-sm">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Enhanced navigation dots with progress */}
        <div className="flex justify-center gap-3 mt-8">
          {showcaseItems.map((item, index) => (
            <motion.button
              key={index}
              type="button"
              aria-label={`Show slide ${index + 1}: ${item.title}`}
              aria-current={index === activeIndex ? "true" : undefined}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === activeIndex ? 'bg-teal-400' : 'bg-zinc-600'
              }`}
              onClick={() => setActiveIndex(index)}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </div>

        {/* Keyboard hint: only useful with a keyboard, so hidden on small screens */}
        <p className="hidden md:block text-center mt-4 text-zinc-500 text-sm">
          Pauses while you hover. Click the slideshow, then use the arrow keys to switch slides.
        </p>
      </div>
    </section>
  );
};

// ---------- Blog ----------
// const Blog = () => (
//   <section id="blog" className="py-20 bg-zinc-950/95 border-t border-zinc-800">
//     <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
//       <SectionHeader kicker="Insights" title="From the War Room" subtitle="Deep dives into automation, reliability, and scaling." />
//       <div className="grid md:grid-cols-3 gap-6">
//         {[
//           { title: "Automating 50+ iOS Deployments with Fastlane + GitHub Actions", blurb: "How reusable workflows and lanes slashed release times." },
//           { title: "Centralized Monitoring That Actually Helps Ops", blurb: "SLOs, alert fatigue fixes, and dashboards that matter." },
//           { title: "Vault Across Clusters: A Practical Guide", blurb: "JWT auth, engines, and guardrails for teams." },
//         ].map((p, i) => (
//           <a key={i} href="#" className="group rounded-3xl border border-zinc-800 bg-zinc-900/60 p-6 hover:border-zinc-700 hover:bg-zinc-900/80 transition">
//             <div className="h-32 rounded-2xl bg-gradient-to-br from-zinc-800 to-zinc-900 border border-zinc-800 mb-4" />
//             <h3 className="text-white font-semibold group-hover:text-teal-300">{p.title}</h3>
//             <p className="mt-2 text-zinc-400 text-sm">{p.blurb}</p>
//             <span className="mt-4 inline-flex items-center gap-2 text-teal-300/90 text-sm font-medium">
//               <ArrowRight className="h-4 w-4" /> Read post
//             </span>
//           </a>
//         ))}
//       </div>
//     </div>
//   </section>
// );

// ---------- Testimonials + Awards/Certs ----------
// const Testimonials = () => (
//   <section className="py-20 bg-zinc-950">
//     <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
//       <SectionHeader kicker="What People Say" title="Testimonials" />
//       <div className="grid md:grid-cols-3 gap-6">
//         {[
//           { quote: "Vijay automated our pipeline, reducing release cycles by 70%.", author: "Engineering Manager" },
//           { quote: "Thanks to his monitoring stack, we never miss downtime alerts.", author: "CTO" },
//           { quote: "Rock-solid, security-first approach to infrastructure.", author: "Head of Platform" },
//         ].map((t, i) => (
//           <div key={i} className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-6">
//             <p className="text-zinc-200">“{t.quote}”</p>
//             <p className="mt-4 text-zinc-400 text-sm">— {t.author}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   </section>
// );
// ---------- Testimonials ----------
const testimonials = [
  {
    quote:
      "You’re a super star ⭐. All tickets have been closed and everyone is so excited. The Confluence pages are master class.",
    author: "Client, DevOps & AI training engagement",
  },
];

export const Testimonials = () => (
  <section className="py-16 bg-zinc-950">
    <div className="max-w-5xl mx-auto px-4 md:px-6 lg:px-8">
      <SectionHeader kicker="What People Say" title="Testimonials" />

      <div className="grid md:grid-cols-2 gap-6">
        {testimonials.map((t, i) => (
          <figure
            key={i}
            className="rounded-3xl border-2 border-teal-500/40 bg-zinc-800/80 p-6 flex flex-col justify-center hover:border-teal-400 hover:bg-zinc-800/90 transition shadow-xl shadow-teal-900/30"
          >
            <span aria-hidden className="text-5xl leading-none text-teal-400/60 font-serif">“</span>
            <blockquote className="text-zinc-100 text-lg leading-relaxed -mt-2">{t.quote}</blockquote>
            <figcaption className="mt-4 text-zinc-400 text-sm">— {t.author}</figcaption>
          </figure>
        ))}

        {/* LinkedIn recognition: compact horizontal card */}
        <a
          href="https://www.linkedin.com/posts/thinksys-inc_employeerecognition-devops-automation-activity-7374064774873014272-9KfY?utm_source=share&utm_medium=member_desktop&rcm=ACoAADgsKlgBaJpuJGJra0UVSFys5jcP7EwPiYM"
          target="_blank"
          rel="noopener noreferrer"
          className="group rounded-3xl border-2 border-teal-500/40 bg-zinc-800/80 p-5 flex gap-5 items-center hover:border-teal-400 hover:bg-zinc-800/90 transition shadow-xl shadow-teal-900/30"
        >
          <img
            src="/images/showcase/linkedin-testimonial.webp"
            alt="ThinkSys Employee Spotlight post recognising Vijay Shukla"
            loading="lazy"
            className="w-28 sm:w-36 shrink-0 rounded-xl border border-zinc-700"
          />
          <div>
            <p className="text-xs uppercase tracking-widest text-teal-400/80 mb-1">ThinkSys · Employee Spotlight</p>
            <p className="text-zinc-200 text-sm leading-relaxed">
              Formally recognised for outstanding performance, ownership, and reliability as a DevOps Engineer.
            </p>
            <p className="mt-2 text-zinc-400 text-sm">— Vikas S., DevOps Manager</p>
            <span className="mt-3 inline-flex items-center gap-2 text-teal-300 group-hover:text-teal-200 text-sm font-medium">
              <Linkedin className="h-4 w-4" /> View on LinkedIn
            </span>
          </div>
        </a>
      </div>
    </div>
  </section>
);


const certificates = [
  {
    title: "IBM Cybersecurity Analyst Professional Certificate",
    image: "/images/certificates/ibm-cybersecurity-analyst.webp",
    description: "Earned in 2023. Covers threat intelligence, network security, SIEM, and incident response.",
    link: "https://www.coursera.org/account/accomplishments/professional-cert/2XU8WBTMXPHD"
  },
  // {
  //   title: "AWS Certified Solutions Architect Associate",
  //   image: "/images/certificates/aws-solutions-architect.png",
  //   description: "Validated expertise in designing and deploying scalable AWS systems.",
  //   link: "https://www.credly.com/badges/aws-solutions-architect-associate"
  // },
  // Add more certificates as needed
];

export const AwardsCerts = () => (
  <section className="py-16 bg-zinc-950/95 border-t border-zinc-800">
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
      <SectionHeader kicker="Recognition" title="Awards & Certifications" />
      <div className="grid md:grid-cols-2 gap-6 mb-10">
  <div className="rounded-3xl border-2 border-teal-500/40 bg-zinc-800/80 p-6 shadow-xl shadow-teal-900/30">
          <h4 className="text-white font-medium mb-2">Awards</h4>
          <ul className="text-zinc-300 text-sm list-disc ml-5 space-y-1">
            <li>Customer Delight Award for successful PoCs and client satisfaction.</li>
          </ul>
        </div>
      </div>
      {/* Certificates Gallery */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {certificates.map((cert, i) => (
          <a
            key={i}
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-3xl border-2 border-teal-500/40 bg-zinc-800/80 p-4 hover:border-teal-400 hover:shadow-xl hover:bg-zinc-800/90 transition shadow-xl shadow-teal-900/30"
          >
            <div className="h-40 w-full rounded-xl overflow-hidden bg-zinc-800 flex items-center justify-center mb-4">
              <img
                src={cert.image}
                alt={cert.title}
                className="object-contain h-full w-full"
                onError={e => { e.currentTarget.style.display = 'none'; }}
              />
            </div>
            <h5 className="text-white font-semibold mb-2 text-base group-hover:text-teal-300">{cert.title}</h5>
            <p className="text-zinc-400 text-sm">{cert.description}</p>
          </a>
        ))}
      </div>
    </div>
  </section>
);

// ---------- Services ----------
const serviceOfferings = [
  {
    icon: <ServerCog className="h-6 w-6" />,
    title: "Cloud & Infrastructure",
    description: "AWS, Kubernetes/EKS, and Terraform. Design and run resilient, cost-efficient platforms.",
    who: "Teams moving to AWS or Kubernetes, or running a mix of cloud and on-premise servers.",
    included: "AWS (EC2, S3, RDS, ECR, VPC, IAM), Terraform, Kubernetes/EKS, Docker & Compose, Caddy, Cloudflare Tunnel.",
    deliverables: "Dev, staging and production environments; phased data migration; daily backups; Velero backups for EKS; clean-up of idle cloud resources.",
  },
  {
    icon: <Boxes className="h-6 w-6" />,
    title: "CI/CD Automation",
    description: "GitHub Actions, GitLab CI, ArgoCD, Fastlane. Ship faster with reliable, repeatable pipelines.",
    who: "Teams whose releases are slow, manual or error-prone.",
    included: "GitHub Actions, GitLab CI, ArgoCD, Fastlane, TeamCity, Jenkins.",
    deliverables: "Reusable workflows, signed builds, lane conventions, GitOps deployment. On one project, release time went from hours to minutes.",
  },
  {
    icon: <IconLineChart className="h-6 w-6" />,
    title: "Observability & SRE",
    description: "Prometheus, Grafana, Loki with SLO-based alerting that cuts downtime and noise.",
    who: "Teams with fragmented monitoring who learn about incidents late.",
    included: "Prometheus, Grafana, Loki, Promtail, cAdvisor, Blackbox Exporter.",
    deliverables: "Central monitoring and logging, SLO-based alerting, chat alerts, dashboards. Downtime reduced by 40% on one engagement.",
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: "DevSecOps & Security",
    description: "Vault, IAM, zero-trust networking, and WAF — security baked into every stage of delivery.",
    who: "Teams that need security built into delivery, or an independent look at what they run today.",
    included: "Vault, KMS and IAM policies, Cloudflare Access, zero-trust networking, WAF, SonarQube, DefectDojo, security audits.",
    deliverables: "Security audit with a prioritized fix plan; multi-cluster secret management with Vault; code scanning and vulnerability tracking.",
  },
];

// Answers use only facts already on the site. Pricing and start time are left out until Vijay supplies them.
export const SERVICE_FAQ = [
  {
    q: "Which engagement models do you offer?",
    a: "Four: hourly (on-demand work), retainer packages (part-time weekly or monthly support), a dedicated full-time engagement, and fixed-scope projects.",
  },
  {
    q: "What kind of work do you take on?",
    a: "Cloud and infrastructure, CI/CD automation, observability and SRE, and DevSecOps. I have also built self-hosted AI assistants and ERP/HR automation; see the case studies.",
  },
  {
    q: "Can you build AI tools without sending our data to public AI services?",
    a: "Yes. For a construction group I built an on-premise assistant (vLLM on a GPU, with RAG over company handbooks) so sensitive data stayed in-house.",
  },
  {
    q: "Can you review the security of what we already run?",
    a: "Yes. On a B2B commerce platform, a security audit surfaced 24 findings, 4 of them critical, with a prioritized fix plan.",
  },
  {
    q: "Do you stay on after launch?",
    a: "On the B2B commerce platform I supported the production launch and the period after it. Ongoing support can also run as a retainer.",
  },
];

const engagementModels = [
  {
    title: "Hourly Engagement",
    subtitle: "(on-demand work)",
    description: "Quick fixes, troubleshooting, and one-off tasks",
    icon: <Zap className="h-6 w-6" />,
  },
  {
    title: "Retainer Packages",
    subtitle: "(part-time weekly/monthly support)",
    description: "Ongoing support and maintenance",
    icon: <CalendarClock className="h-6 w-6" />,
  },
  {
    title: "Dedicated Engagement",
    subtitle: "(full-time contract)",
    description: "Complete DevOps ownership and management",
    icon: <Target className="h-6 w-6" />,
  },
  {
    title: "Project-Based Work",
    subtitle: "(fixed scope)",
    description: "Specific project deliverables and timelines",
    icon: <Rocket className="h-6 w-6" />,
  },
];

export const Services = ({ level = 2, compact = false, title = "Services" }: { level?: 1 | 2; compact?: boolean; title?: string }) => (
  <section id="services" className="py-20 bg-zinc-950/95 border-t border-zinc-800">
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
      <SectionHeader
        kicker="What I Offer"
        title={title}
        level={level}
        subtitle="DevOps, cloud, and security expertise — delivered through the engagement model that fits your team."
      />

      {/* Capabilities: short cards on the home page, full who/what/deliverables rows on /services/ */}
      {!compact && (
        <div className="divide-y divide-zinc-800 border-y border-zinc-800">
          {serviceOfferings.map((s) => (
            <article key={s.title} className="grid gap-6 py-8 lg:grid-cols-[minmax(0,1.1fr)_repeat(3,minmax(0,1fr))]">
              <div>
                <div className="inline-flex items-center justify-center h-11 w-11 rounded-2xl bg-teal-500/10 text-teal-400 mb-3">{s.icon}</div>
                <h3 className="text-white text-lg font-semibold">{s.title}</h3>
              </div>
              {[
                ["Who it is for", s.who],
                ["What’s included", s.included],
                ["Typical deliverables", s.deliverables],
              ].map(([label, text]) => (
                <div key={label}>
                  <p className="text-xs uppercase tracking-widest text-teal-400/90 font-semibold">{label}</p>
                  <p className="mt-2 text-sm text-zinc-300 leading-relaxed">{text}</p>
                </div>
              ))}
            </article>
          ))}
        </div>
      )}
      {compact && (
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {serviceOfferings.map((s) => (
          <div
            key={s.title}
            className="group relative rounded-3xl border-2 border-teal-500/40 bg-zinc-800/80 p-6 transition-all duration-300 hover:scale-105 hover:border-teal-400 hover:shadow-[0_0_24px_rgba(20,184,166,0.18)] overflow-hidden shadow-xl shadow-teal-900/30"
          >
            <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-40 group-hover:animate-shine" />
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-2xl bg-teal-500/10 text-teal-400 mb-4">
                {s.icon}
              </div>
              <h3 className="text-white font-semibold mb-2">{s.title}</h3>
              <p className="text-zinc-300 text-sm">{s.description}</p>
            </div>
          </div>
        ))}
      </div>
      )}

      {compact ? (
        <div className="mt-10 text-center">
          <a href="/services/" className="inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-medium border border-zinc-700 text-zinc-200 hover:bg-zinc-800">
            Services &amp; engagement models <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      ) : (
      <>
      {/* Engagement models */}
      <h2 className="text-white text-2xl md:text-3xl font-semibold mt-16 mb-2">Engagement models</h2>
      <p className="text-zinc-400 mb-6">Pick the shape that fits your team. If you are not sure, tell me what you need and I’ll suggest one.</p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {engagementModels.map((service, i) => (
          <div
            key={i}
            className="group relative rounded-3xl border-2 border-teal-500/40 bg-zinc-800/80 p-6 transition-all duration-300 hover:scale-105 hover:border-teal-400 hover:bg-zinc-800/90 hover:shadow-[0_0_24px_rgba(20,184,166,0.18)] overflow-hidden shadow-xl shadow-teal-900/30"
          >
            <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-40 group-hover:animate-shine" />
            <div className="relative z-10 text-center">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-2xl bg-teal-500/10 text-teal-400 mb-3">{service.icon}</div>
              <h3 className="text-lg font-semibold text-white mb-1">{service.title}</h3>
              <p className="text-sm text-teal-400 mb-3">{service.subtitle}</p>
              <p className="text-zinc-300 text-sm">{service.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* FAQ: native <details>, works without JavaScript */}
      <h2 className="text-white text-2xl md:text-3xl font-semibold mt-16 mb-6">Frequently asked questions</h2>
      <div className="space-y-3">
        {SERVICE_FAQ.map((f) => (
          <details key={f.q} className="group rounded-2xl border border-zinc-700 bg-zinc-800/70 open:border-teal-500/50">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-white font-medium [&::-webkit-details-marker]:hidden">
              {f.q}
              <ChevronRight aria-hidden className="h-4 w-4 shrink-0 text-teal-400 transition-transform group-open:rotate-90" />
            </summary>
            <p className="px-5 pb-5 text-sm text-zinc-300 leading-relaxed">{f.a}</p>
          </details>
        ))}
      </div>
      </>
      )}
    </div>
  </section>
);

// ---------- Contact & Footer ----------
// const Contact = () => (
//   <section id="contact" data-contact-form className="py-20 bg-zinc-950/95 border-t border-zinc-800">
//     <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8 text-center">
//       <SectionHeader kicker="Let’s Talk" title="Ready to scale your infrastructure with confidence?" subtitle="Tell me about your challenges. I’ll bring the automation, reliability, and speed." />
//       <div className="flex flex-wrap items-center justify-center gap-3">
//         <PillButton href={CONFIG.email}><Mail className="h-4 w-4" /> Email Me</PillButton>
//       </div>
//     </div>
//   </section>
// );

export const ContactForm = ({ source = "contact-page", rows = 5 }: { source?: string; rows?: number }) => {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const uid = useId(); // unique per form, so several forms can share a page

  const inputClass =
    "w-full rounded-2xl bg-zinc-900/70 border border-zinc-700 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/50 transition";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const message = String(data.get("message") || "");
    const phone = String(data.get("phone") || "").trim();

    // No Formspree ID configured yet → fall back to the visitor's email client.
    if (!CONFIG.formspreeId) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email}${phone ? `, ${phone}` : ""})`);
      window.location.href = `mailto:${CONFIG.emailAddress}?subject=${subject}&body=${body}`;
      return;
    }

    try {
      setStatus("submitting");
      const res = await fetch(`https://formspree.io/f/${CONFIG.formspreeId}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      setStatus(res.ok ? "success" : "error");
      if (res.ok) form.reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-3xl border-2 border-teal-500/40 bg-zinc-800/80 p-8 text-center shadow-xl shadow-teal-900/30">
        <CheckCircle2 className="h-10 w-10 text-teal-400 mx-auto mb-3" aria-hidden />
        <h3 className="text-white font-semibold text-lg">Thanks — message sent!</h3>
        <p className="text-zinc-400 text-sm mt-2">I’ll get back to you shortly.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border-2 border-teal-500/40 bg-zinc-800/80 p-6 md:p-8 text-left shadow-xl shadow-teal-900/30 space-y-4"
    >
      {/* Tells you which form on the site the enquiry came from. */}
      <input type="hidden" name="source" value={source} />
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${uid}-name`} className="block text-sm text-zinc-300 mb-1.5">Name</label>
          <input id={`${uid}-name`} name="name" autoComplete="name" type="text" required placeholder="Your name" className={inputClass} />
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className="block text-sm text-zinc-300 mb-1.5">Email</label>
          <input id={`${uid}-email`} name="email" autoComplete="email" type="email" required placeholder="you@company.com" className={inputClass} />
        </div>
      </div>
      <div>
        <label htmlFor={`${uid}-phone`} className="block text-sm text-zinc-300 mb-1.5">
          Contact number <span className="text-zinc-500">(optional)</span>
        </label>
        <input
          id={`${uid}-phone`}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          pattern="[0-9+\(\)\-\s]{7,20}"
          title="Digits, spaces, +, - and brackets only"
          placeholder="+91 98765 43210"
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor={`${uid}-message`} className="block text-sm text-zinc-300 mb-1.5">Message</label>
        <textarea id={`${uid}-message`} name="message" required rows={rows} placeholder="Tell me about your infrastructure challenge…" className={inputClass} />
      </div>
      {status === "error" && (
        <p className="text-sm text-red-400">Something went wrong. Please email me directly at {CONFIG.emailAddress}.</p>
      )}
      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-medium bg-teal-500/90 hover:bg-teal-400 text-zinc-900 transition disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : (<>Send Message <ArrowRight className="h-4 w-4" /></>)}
      </button>
    </form>
  );
};

export const Contact = ({ level = 2 }: { level?: 1 | 2 }) => (
  <section id="contact" className="py-20 bg-zinc-950/95 border-t border-zinc-800">
    <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8 text-center">
      <SectionHeader level={level} kicker="Let’s Talk" title="Ready to scale your infrastructure with confidence?" subtitle="Tell me about your challenges. I’ll bring the automation, reliability, and speed." />
      <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
        <PillButton href={CONFIG.email}><Mail className="h-4 w-4" /> Email Me</PillButton>
        <a
          href={CONFIG.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-medium transition bg-teal-500/90 hover:bg-teal-400 text-zinc-900"
        >
          <FaWhatsapp className="h-5 w-5 text-green-500" /> WhatsApp Me
        </a>
      </div>

      <ContactForm />
    </div>
  </section>
);

export const Footer = () => (
  <footer className="py-10 bg-zinc-950 border-t border-zinc-800">
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
      <p className="text-zinc-500 text-sm text-center md:text-left">© {new Date().getFullYear()} Vijay Shukla. All rights reserved.</p>
      <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-zinc-400">
        {NAV_LINKS.map((l) => (
          <a key={l.href} href={l.href} className="hover:text-white">{l.label}</a>
        ))}
        <a href={CONFIG.github} className="hover:text-white">GitHub</a>
        <a href={CONFIG.linkedin} className="hover:text-white">LinkedIn</a>
        <a href={CONFIG.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-green-500">WhatsApp</a>
      </nav>
    </div>
  </footer>
);

// ---------- Call to action band ----------
export const CallToAction = () => (
  <section id="get-in-touch" data-contact-form className="py-16 md:py-20 bg-gradient-to-b from-zinc-950 to-zinc-900 border-t border-zinc-800">
    <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 grid lg:grid-cols-5 gap-10 items-start">
      <div className="lg:col-span-2 text-center lg:text-left lg:pt-4">
        <p className="text-sm uppercase tracking-widest text-teal-400/80 mb-2">Get in touch</p>
        <h2 className="text-2xl md:text-4xl font-semibold text-white mb-3">Have an infrastructure, AI, or security project in mind?</h2>
        <p className="text-zinc-400 mb-6">Tell me what you’re building and I’ll reply with how I’d approach it.</p>
        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
          <PillButton href={CONFIG.whatsapp} ghost>
            <FaWhatsapp className="h-4 w-4 text-green-500" /> WhatsApp
          </PillButton>
          <PillButton href={CONFIG.email} ghost>
            <Mail className="h-4 w-4" /> {CONFIG.emailAddress}
          </PillButton>
        </div>
      </div>
      <div className="lg:col-span-3">
        <ContactForm source="call-to-action" rows={4} />
      </div>
    </div>
  </section>
);

// ---------- Contact prompt: slides in after some scrolling, opens the form in a dialog ----------
const PROMPT_KEY = "contactPromptDismissed";
const readDismissed = () => {
  try {
    return sessionStorage.getItem(PROMPT_KEY) === "1";
  } catch {
    return false;
  }
};
const rememberDismissed = () => {
  try {
    sessionStorage.setItem(PROMPT_KEY, "1");
  } catch {
    /* storage unavailable: the prompt may show again on the next page */
  }
};

export const ContactPrompt = () => {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const formInView = useRef(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (readDismissed()) return;
    // Show once the visitor has scrolled ~30% of the page, but not while an
    // on-page contact form is already on screen, and never after a dismissal.
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = max > 0 ? window.scrollY / max : 0;
      setVisible(scrolled > 0.3 && !formInView.current && !readDismissed());
    };
    const inView = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? inView.add(e.target) : inView.delete(e.target)));
      formInView.current = inView.size > 0;
      update();
    });
    document.querySelectorAll("[data-contact-form]").forEach((el) => io.observe(el));
    const onScroll = update;
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (open) dialogRef.current?.showModal();
  }, [open]);

  const dismiss = () => {
    rememberDismissed();
    setVisible(false);
  };
  const openForm = () => {
    rememberDismissed();
    setVisible(false);
    setOpen(true);
  };

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.aside
            aria-label="Contact Vijay"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.3 }}
            className="fixed z-50 bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 sm:w-96 rounded-3xl border-2 border-teal-500/50 bg-zinc-900/95 backdrop-blur p-5 shadow-2xl shadow-teal-900/40"
          >
            <button
              type="button"
              onClick={dismiss}
              aria-label="Dismiss"
              className="absolute top-3 right-3 p-1.5 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800"
            >
              <X className="h-4 w-4" />
            </button>
            <p className="text-white font-semibold pr-8">Have a project in mind?</p>
            <p className="text-zinc-400 text-sm mt-1 pr-6">Tell me what you’re building. Cloud, DevSecOps, CI/CD, or self-hosted AI.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={openForm}
                className="inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-medium bg-teal-500/90 hover:bg-teal-400 text-zinc-900"
              >
                <MessageCircle className="h-4 w-4" /> Send a message
              </button>
              <PillButton href={CONFIG.whatsapp} ghost>
                <FaWhatsapp className="h-4 w-4 text-green-500" /> WhatsApp
              </PillButton>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {open && (
        <dialog
          ref={dialogRef}
          aria-labelledby="contact-dialog-title"
          onClose={() => setOpen(false)}
          onClick={(e) => {
            // Click on the backdrop (outside the panel) closes the dialog.
            if (e.target === e.currentTarget) dialogRef.current?.close();
          }}
          className="w-[calc(100%-2rem)] max-w-xl max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-3xl border-0 bg-transparent p-0 text-zinc-200 backdrop:bg-black/70 backdrop:backdrop-blur-sm"
        >
          <div className="relative">
            <div className="flex items-start justify-between gap-4 px-1 pb-3">
              <div>
                <h2 id="contact-dialog-title" className="text-xl font-semibold text-white">Send me a message</h2>
                <p className="text-zinc-400 text-sm mt-1">I’ll reply by email, or on the number you leave.</p>
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close"
                className="p-2 rounded-xl text-zinc-300 hover:text-white hover:bg-zinc-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <ContactForm source="popup" rows={4} />
          </div>
        </dialog>
      )}
    </>
  );
};
