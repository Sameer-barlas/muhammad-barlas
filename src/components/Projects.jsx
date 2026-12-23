import { useState, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";

const filterTabs = [
  { id: "all", label: "All Work" },
  { id: "flagship", label: "Flagship" },
  { id: "problem-solving", label: "Real-World" },
  { id: "tools", label: "Tools & Utilities" },
  { id: "fun", label: "Fun & Games" },
];

const projects = [
  // === TIER 1: FLAGSHIP / BIG PROJECTS ===
  {
    id: "padhakoo",
    tier: "flagship",
    groupLabel: "Real-World • EdTech PWA",
    title: "Padhakoo",
    subtitle: "Calm study timer & installable PWA with Padhakoo AI coach",
    description:
      "Study companion with 8 focus modes, spaced repetition, Bonus XP, and 4x daily Web Push check-ins.",
    domain: "padhakoo.vercel.app",
    liveUrl: "https://padhakoo.vercel.app",
    githubUrl: "https://github.com/Sameer-barlas/padhakoo",
    image: "/projects/padhakoo.jpg?v=2",
    accent: "amber",
    categories: ["flagship", "problem-solving", "tools"],
    tags: ["React", "TypeScript", "MongoDB", "Express", "PWA"],
    badge: "Flagship • PWA",
    stats: "8 Study Modes • Cross-Device Sync",
    previewVariant: "image",
  },
  {
    id: "fytrova",
    tier: "flagship",
    groupLabel: "Real-World • RAG AI + MERN",
    title: "Fytrova",
    subtitle: "AI workout planner & RAG fitness coach (formerly FitVerse)",
    description:
      "MERN platform with Coach Alex RAG retrieval over 76 exercises and 36 deterministic plans by BMI & age.",
    domain: "fytrova.vercel.app",
    liveUrl: "https://fytrova.vercel.app",
    githubUrl: "https://github.com/Sameer-barlas/fitverse",
    image: "/projects/fitverse.png",
    accent: "emerald",
    categories: ["flagship", "problem-solving"],
    tags: ["React 19", "Node.js", "MongoDB", "RAG AI", "Gemini"],
    badge: "RAG AI • Live",
    stats: "76 Exercises • 36 Plans",
    previewVariant: "image",
  },
  {
    id: "rentza",
    tier: "flagship",
    groupLabel: "Real-World • Marketplace",
    title: "Rentza",
    subtitle: "Full-stack property rental & booking platform",
    description:
      "Express 5 & MySQL/TiDB Cloud booking app with HTTP-only JWT auth, Guest/Host/Admin RBAC, and uploads.",
    domain: "rentza.vercel.app",
    liveUrl: "https://rentza.vercel.app",
    githubUrl: "https://github.com/Sameer-barlas/airbnbclone-adbms-",
    image: "/projects/rentza.png",
    accent: "cyan",
    categories: ["flagship", "problem-solving"],
    tags: ["Node.js", "Express 5", "MySQL/TiDB", "EJS", "RBAC"],
    badge: "Full-Stack • Live",
    stats: "3-Tier RBAC • TiDB Cloud",
    previewVariant: "image",
  },

  // === TIER 2: FOCUSED TOOLS, SECURITY & BACKEND ===
  {
    id: "fusevault",
    tier: "medium",
    groupLabel: "Real-World • Security",
    title: "FuseVault",
    subtitle: "Protected Linux folder & explorer landing platform",
    description:
      "Automatic version history, recycle bin, point-in-time snapshots, ransomware guard, and integrity checks for Linux directories.",
    domain: "fusevault-web.vercel.app",
    liveUrl: "https://fusevault-web.vercel.app",
    githubUrl: "https://github.com/Sameer-barlas/fusevault-web",
    image: null,
    accent: "teal",
    categories: ["problem-solving", "tools"],
    tags: ["React", "Vite", "Linux Security", "Snapshots"],
    badge: "Systems",
    previewVariant: "fusevault",
  },
  {
    id: "redoo",
    tier: "medium",
    groupLabel: "Real-World • Privacy",
    title: "Redoo (FolioVault)",
    subtitle: "Private & secure digital book reader",
    description:
      "Private reader with single-device session locking, anti-leak safeguards, and IndexedDB offline sync.",
    domain: "redoo.vercel.app",
    liveUrl: "https://redoo.vercel.app",
    githubUrl: "https://github.com/Sameer-barlas/foliovault",
    image: "/projects/redoo.png",
    accent: "indigo",
    categories: ["problem-solving", "tools"],
    tags: ["React", "Tailwind", "Client Security", "IndexedDB"],
    badge: "Secure Reader",
    previewVariant: "image",
  },
  {
    id: "lms-api",
    tier: "medium",
    groupLabel: "Real-World • Backend API",
    title: "Enterprise LMS API",
    subtitle: "Scalable RESTful learning backend microservice",
    description:
      "Role-based access control, rotating JWT auth, course endpoints, and sub-45ms average latency.",
    domain: "api.lms-platform/v1",
    liveUrl: null,
    githubUrl: "https://github.com/Sameer-barlas",
    image: "/projects/lms-api.jpg",
    accent: "violet",
    categories: ["problem-solving"],
    tags: ["Node.js", "Express", "MongoDB", "JWT", "Swagger"],
    badge: "REST API",
    previewVariant: "image",
  },

  // === TIER 3: FUN, GAMES & EVERYDAY UTILITIES ===
  {
    id: "flapzo",
    tier: "small",
    groupLabel: "Fun & Games • PWA",
    title: "Flapzo",
    subtitle: "3D Flappy Bird Evolution with 5 biomes & 10 unlockable birds",
    description:
      "Zero-framework arcade PWA with dynamic parallax biomes, Web Audio SFX, progressive difficulty, and 124 KB optimized 3D sprites.",
    domain: "flapzo.vercel.app",
    liveUrl: "https://flapzo.vercel.app",
    githubUrl: "https://github.com/Sameer-barlas/myflappybird",
    image: null,
    accent: "pink",
    categories: ["fun"],
    tags: ["JavaScript", "HTML5 Canvas", "PWA", "Web Audio"],
    badge: "Game • PWA",
    previewVariant: "flapzo",
  },
  {
    id: "chronomate",
    tier: "small",
    groupLabel: "Fun & Utilities • PWA",
    title: "ChronoMate",
    subtitle: "Drift-free offline tournament chess clock",
    description:
      "One-tap Bullet/Blitz/Rapid presets, Fischer increments, millisecond delta timing, and audio-haptic turn feedback.",
    domain: "chessss.vercel.app",
    liveUrl: "https://chessss.vercel.app",
    githubUrl: "https://github.com/Sameer-barlas/chronomate",
    image: "/projects/chronomate.png",
    accent: "sky",
    categories: ["fun", "tools"],
    tags: ["TypeScript", "React", "PWA", "Delta Timers"],
    badge: "Offline Tool",
    previewVariant: "image",
  },
  {
    id: "barlas-calculator",
    tier: "small",
    groupLabel: "Utility • Micro-App",
    title: "Barlas Calculator",
    subtitle: "Fast, clean web calculator built for instant daily math",
    description:
      "Minimal, responsive browser calculator with crisp keyboard-friendly interaction and zero bloat.",
    domain: "barlaswears.vercel.app",
    liveUrl: "https://barlaswears.vercel.app",
    githubUrl: "https://github.com/Sameer-barlas/barlas-calculator",
    image: null,
    accent: "slate",
    categories: ["tools", "fun"],
    tags: ["React", "Vite", "CSS"],
    badge: "Utility",
    previewVariant: "calculator",
  },
];

const accentStyles = {
  amber: {
    border: "hover:border-amber-400/50",
    glow: "rgba(251, 191, 36, 0.18)",
    pill: "bg-slate-950/85 text-amber-300 border-amber-400/40",
    dot: "bg-amber-400",
    btn: "from-amber-400 to-orange-300 text-slate-950 shadow-amber-500/25",
    titleHover: "group-hover:text-amber-200",
  },
  emerald: {
    border: "hover:border-emerald-400/50",
    glow: "rgba(52, 211, 153, 0.18)",
    pill: "bg-slate-950/85 text-emerald-300 border-emerald-400/40",
    dot: "bg-emerald-400",
    btn: "from-emerald-400 to-teal-300 text-slate-950 shadow-emerald-500/25",
    titleHover: "group-hover:text-emerald-200",
  },
  cyan: {
    border: "hover:border-cyan-400/50",
    glow: "rgba(34, 211, 238, 0.18)",
    pill: "bg-slate-950/85 text-cyan-300 border-cyan-400/40",
    dot: "bg-cyan-400",
    btn: "from-cyan-400 to-sky-300 text-slate-950 shadow-cyan-500/25",
    titleHover: "group-hover:text-cyan-200",
  },
  teal: {
    border: "hover:border-teal-400/50",
    glow: "rgba(45, 212, 191, 0.18)",
    pill: "bg-slate-950/85 text-teal-300 border-teal-400/40",
    dot: "bg-teal-400",
    btn: "from-teal-400 to-emerald-300 text-slate-950 shadow-teal-500/25",
    titleHover: "group-hover:text-teal-200",
  },
  indigo: {
    border: "hover:border-indigo-400/50",
    glow: "rgba(129, 140, 248, 0.2)",
    pill: "bg-slate-950/85 text-indigo-300 border-indigo-400/40",
    dot: "bg-indigo-400",
    btn: "from-indigo-400 to-violet-300 text-slate-950 shadow-indigo-500/25",
    titleHover: "group-hover:text-indigo-200",
  },
  violet: {
    border: "hover:border-violet-400/50",
    glow: "rgba(167, 139, 250, 0.2)",
    pill: "bg-slate-950/85 text-violet-300 border-violet-400/40",
    dot: "bg-violet-400",
    btn: "from-violet-400 to-fuchsia-300 text-slate-950 shadow-violet-500/25",
    titleHover: "group-hover:text-violet-200",
  },
  pink: {
    border: "hover:border-pink-400/50",
    glow: "rgba(244, 114, 182, 0.2)",
    pill: "bg-slate-950/85 text-pink-300 border-pink-400/40",
    dot: "bg-pink-400",
    btn: "from-pink-400 to-amber-300 text-slate-950 shadow-pink-500/25",
    titleHover: "group-hover:text-pink-200",
  },
  sky: {
    border: "hover:border-sky-400/50",
    glow: "rgba(56, 189, 248, 0.18)",
    pill: "bg-slate-950/85 text-sky-300 border-sky-400/40",
    dot: "bg-sky-400",
    btn: "from-sky-400 to-cyan-300 text-slate-950 shadow-sky-500/25",
    titleHover: "group-hover:text-sky-200",
  },
  slate: {
    border: "hover:border-slate-300/45",
    glow: "rgba(148, 163, 184, 0.18)",
    pill: "bg-slate-950/85 text-slate-200 border-slate-400/35",
    dot: "bg-slate-300",
    btn: "from-slate-200 to-cyan-200 text-slate-950 shadow-slate-400/20",
    titleHover: "group-hover:text-white",
  },
};

/* Bespoke animated visual previews for projects without static screenshots */
function StyledPreview({ variant, title }) {
  if (variant === "padhakoo") {
    return (
      <div className="relative w-full h-full overflow-hidden bg-gradient-to-br from-[#1f1609] via-[#121826] to-[#0b1f1a] flex flex-col items-center justify-center p-4 select-none">
        <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-amber-400/20 blur-2xl" />
        <div className="absolute -bottom-8 -left-8 w-28 h-28 rounded-full bg-emerald-400/15 blur-2xl" />
        <div className="relative z-10 flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-black/45 border border-amber-400/25 shadow-[0_8px_30px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:scale-105">
          <div className="w-11 h-11 rounded-full border-2 border-amber-400/80 border-t-emerald-300 flex items-center justify-center bg-amber-500/10">
            <span className="font-mono text-[11px] font-bold text-amber-200">25:00</span>
          </div>
          <div className="text-left">
            <p className="text-xs font-display font-bold text-white leading-tight">Padhakoo</p>
            <p className="text-[10px] font-mono text-emerald-300 mt-0.5">+30 Bonus XP Ready</p>
          </div>
        </div>
        <div className="relative z-10 mt-3 flex items-center gap-1.5">
          {["Pomodoro", "Deep Work", "Feynman"].map((mode) => (
            <span
              key={mode}
              className="px-2 py-0.5 rounded-full text-[9px] font-mono bg-white/[0.06] border border-white/10 text-amber-100/80"
            >
              {mode}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (variant === "fusevault") {
    return (
      <div className="relative w-full h-full overflow-hidden bg-gradient-to-br from-[#071915] via-[#09121e] to-[#0a0f1d] flex items-center justify-center p-4 select-none">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(45,212,191,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(45,212,191,0.06)_1px,transparent_1px)] bg-[size:18px_18px]" />
        <div className="relative z-10 flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-black/55 border border-teal-400/30 shadow-lg transition-transform duration-500 group-hover:scale-105">
          <div className="w-9 h-9 rounded-lg bg-teal-500/15 border border-teal-400/40 flex items-center justify-center text-teal-300">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 3l7 4v5c0 5-3.5 7.5-7 9-3.5-1.5-7-4-7-9V7l7-4z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12l2 2 4-4" />
            </svg>
          </div>
          <div className="text-left">
            <p className="font-mono text-[10px] text-teal-300 uppercase tracking-wider">Snapshot Guard</p>
            <p className="text-xs font-semibold text-white">Protected Linux Vault</p>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "flapzo") {
    return (
      <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#1e1b4b] via-[#581c87] to-[#db2777]/70 flex items-center justify-center p-4 select-none">
        <div className="absolute right-6 top-0 h-full w-6 bg-gradient-to-r from-emerald-500/80 to-emerald-700/80 border-x border-emerald-200/30 opacity-60 transform translate-y-12" />
        <div className="absolute left-6 top-0 h-16 w-6 bg-gradient-to-r from-emerald-500/80 to-emerald-700/80 border-x border-emerald-200/30 opacity-60" />
        <div className="relative z-10 flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-black/35 border border-white/20 backdrop-blur-sm transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105">
          <span className="text-xl" aria-hidden="true">🐦</span>
          <div className="text-left">
            <p className="font-display font-bold text-xs text-white leading-tight">{title} 3D</p>
            <p className="font-mono text-[9px] text-amber-200">5 Biomes • 10 Birds</p>
          </div>
        </div>
      </div>
    );
  }

  // calculator
  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#020617] flex items-center justify-center p-4 select-none">
      <div className="w-28 rounded-xl bg-white/[0.04] border border-white/15 p-2 shadow-xl transition-transform duration-500 group-hover:scale-105">
        <div className="h-5 rounded bg-black/60 border border-white/10 px-1.5 flex items-center justify-end font-mono text-[9px] text-cyan-300 mb-1.5">
          1,024.0
        </div>
        <div className="grid grid-cols-4 gap-1">
          {["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", "0", ".", "=", "+"].map((k) => (
            <span
              key={k}
              className={`h-3.5 rounded-[4px] flex items-center justify-center text-[7px] font-mono ${
                ["÷", "×", "−", "+", "="].includes(k)
                  ? "bg-cyan-500/25 text-cyan-200"
                  : "bg-white/[0.07] text-slate-300"
              }`}
            >
              {k}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function GithubIcon({ className = "w-3.5 h-3.5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

/* Interactive cursor-spotlight wrapper card */
function ProjectCard({ project, size = "flagship", index = 0 }) {
  const reduceMotion = useReducedMotion();
  const cardRef = useRef(null);
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, opacity: 0 });
  const accent = accentStyles[project.accent] || accentStyles.cyan;
  const isFlagship = size === "flagship";

  const handleMouseMove = (e) => {
    if (!cardRef.current || reduceMotion) return;
    const rect = cardRef.current.getBoundingClientRect();
    setSpotlight({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setSpotlight((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <motion.article
      ref={cardRef}
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.24,
        delay: Math.min(index * 0.03, 0.12),
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-b from-[#0e1426]/90 to-[#070a14]/95 backdrop-blur-xl shadow-[0_14px_40px_-14px_rgba(0,0,0,0.75)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_50px_-12px_rgba(0,0,0,0.85)] ${accent.border}`}
    >
      {/* Cursor-tracking spotlight glow */}
      <div
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          opacity: spotlight.opacity,
          background: `radial-gradient(280px circle at ${spotlight.x}px ${spotlight.y}px, ${accent.glow}, transparent 68%)`,
        }}
        aria-hidden="true"
      />

      {/* Preview Media Header */}
      <div
        className={`relative w-full overflow-hidden border-b border-white/[0.07] bg-[#060913] ${
          isFlagship ? "aspect-[16/9]" : "aspect-[16/7.5]"
        }`}
      >
        {project.previewVariant === "image" && project.image ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <StyledPreview variant={project.previewVariant} title={project.title} />
        )}

        {/* Subtle bottom fade */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090d1a] via-transparent to-black/20" />

        {/* Top-left Live dot + domain */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 z-20">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/65 border border-white/15 backdrop-blur-md text-[10px] font-mono text-slate-200 truncate max-w-[68%]">
            <span className="relative flex h-1.5 w-1.5 shrink-0">
              {project.liveUrl && (
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${accent.dot} opacity-75`} />
              )}
              <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${project.liveUrl ? accent.dot : "bg-slate-400"}`} />
            </span>
            <span className="truncate">{project.domain}</span>
          </span>

          <span className={`shrink-0 px-2 py-0.5 rounded-full border backdrop-blur-md text-[10px] font-mono font-medium ${accent.pill}`}>
            {project.badge}
          </span>
        </div>

        {/* Hover overlay quick launch */}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} live`}
            className="absolute inset-0 z-30 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-250 backdrop-blur-[1.5px]"
          >
            <span className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r ${accent.btn} text-[11px] font-display font-bold shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-250`}>
              Visit Live <span aria-hidden="true">↗</span>
            </span>
          </a>
        )}
      </div>

      {/* Compact Content Body */}
      <div className={`relative z-20 flex flex-col flex-1 justify-between ${isFlagship ? "p-5" : "p-4"}`}>
        <div>
          <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-400">
            {project.groupLabel}
          </p>

          <div className="mt-1 flex items-start justify-between gap-2">
            <h3 className={`font-display font-bold tracking-tight text-white transition-colors ${accent.titleHover} ${isFlagship ? "text-lg" : "text-base"}`}>
              {project.title}
            </h3>
            {project.stats && isFlagship && (
              <span className="shrink-0 mt-1 text-[10px] font-mono text-slate-400 hidden sm:inline">
                {project.stats}
              </span>
            )}
          </div>

          <p className={`mt-1.5 text-slate-300/90 leading-relaxed ${isFlagship ? "text-[13px]" : "text-xs"}`}>
            {project.description}
          </p>

          {/* Compact tech pills */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.tags.slice(0, isFlagship ? 5 : 4).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-white/[0.04] border border-white/[0.08] text-slate-300 group-hover:border-white/20 transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Proof Links Row (Live + GitHub) */}
        <div className="mt-4 pt-3 border-t border-white/[0.07] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-to-r ${accent.btn} text-[11px] font-display font-bold shadow-md transition-transform duration-200 hover:-translate-y-0.5`}
              >
                Live Demo <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <a
                href="#contact"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/[0.08] border border-white/15 text-[11px] font-display font-semibold text-white hover:bg-white/[0.14] transition-colors"
              >
                API Specs <span aria-hidden="true">→</span>
              </a>
            )}

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono text-slate-300 hover:text-white hover:border-white/25 hover:bg-white/[0.08] transition-all"
              aria-label={`View ${project.title} source code on GitHub`}
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>Code</span>
            </a>
          </div>

          <span className="text-[10px] font-mono text-slate-500 group-hover:text-slate-300 transition-colors">
            Verified
          </span>
        </div>
      </div>
    </motion.article>
  );
}

function Projects() {
  const [activeTab, setActiveTab] = useState("all");

  const getCount = (id) =>
    id === "all"
      ? projects.length
      : projects.filter((p) => p.categories.includes(id)).length;

  const flagshipProjects = projects.filter((p) => p.tier === "flagship");
  const secondaryProjects = projects.filter((p) => p.tier === "medium");
  const smallProjects = projects.filter((p) => p.tier === "small");
  const filteredProjects = projects.filter((p) => p.categories.includes(activeTab));

  return (
    <section id="projects" className="section-shell section-anchor scroll-mt-28">
      {/* Background ambient glow */}
      <div className="ambient-glow ambient-glow--violet -top-32 right-8 opacity-15" aria-hidden="true" />
      <div className="ambient-glow ambient-glow--cyan bottom-0 -left-24 opacity-12" aria-hidden="true" />

      <div className="section-container">
        {/* Header + Animated Filter Bar */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-6 border-b border-white/10">
            <div>
              <p className="eyebrow">03 / Shipped Projects</p>
              <h2 className="section-title">
                Real builds, <span className="gradient-text">live proof.</span>
              </h2>
              <p className="section-lede mt-3 max-w-2xl">
                Every flagship platform, tool, and experiment below is deployed live on Vercel with linked source code on GitHub.
              </p>
            </div>

            {/* Interactive Category Filter Tabs */}
            <div className="flex flex-wrap lg:flex-nowrap items-center gap-1 p-1.5 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md shrink-0">
              {filterTabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative px-3 py-1.5 rounded-full text-xs font-mono font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                      isActive ? "text-slate-950" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeProjectFilter"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 to-teal-300 shadow-[0_0_20px_rgba(34,211,238,0.4)]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                    <span
                      className={`relative z-10 text-[10px] px-1.5 rounded-full ${
                        isActive ? "bg-black/15 text-slate-900" : "bg-white/10 text-slate-300"
                      }`}
                    >
                      {getCount(tab.id)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Tiered Hierarchy View (Default: All Work) */}
        {activeTab === "all" ? (
          <motion.div
            key="tiered-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className="mt-10 space-y-12"
          >
              {/* Tier 1: Flagship / Big Projects */}
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                    <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-slate-200 font-semibold">
                      Flagship Platforms
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono text-slate-500">
                    Full-Stack • AI • Production
                  </span>
                </div>
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {flagshipProjects.map((project, idx) => (
                    <ProjectCard key={project.id} project={project} size="flagship" index={idx} />
                  ))}
                </div>
              </div>

              {/* Tier 2: Real-World Tools, Security & Backend */}
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-indigo-400 shadow-[0_0_10px_rgba(129,140,248,0.8)]" />
                    <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-slate-200 font-semibold">
                      Security, Privacy & Backend
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono text-slate-500">
                    Problem-Solving Systems
                  </span>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {secondaryProjects.map((project, idx) => (
                    <ProjectCard key={project.id} project={project} size="compact" index={idx} />
                  ))}
                </div>
              </div>

              {/* Tier 3: Fun, Games & Compact Utilities */}
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-pink-400 shadow-[0_0_10px_rgba(244,114,182,0.8)]" />
                    <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-slate-200 font-semibold">
                      Fun, Games & Everyday Utilities
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono text-slate-500">
                    Lightweight PWAs & Micro-Apps
                  </span>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {smallProjects.map((project, idx) => (
                    <ProjectCard key={project.id} project={project} size="compact" index={idx} />
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22 }}
              className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredProjects.map((project, idx) => (
                <ProjectCard
                  key={`${activeTab}-${project.id}`}
                  project={project}
                  size={project.tier === "flagship" ? "flagship" : "compact"}
                  index={idx}
                />
              ))}
            </motion.div>
          )}

        {/* Bottom GitHub proof strip */}
        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 px-5 py-4 rounded-2xl border border-white/[0.08] bg-white/[0.02]">
            <p className="text-xs text-slate-400 text-center sm:text-left">
              Want to inspect commits, tests, and architecture across all repositories?
            </p>
            <a
              href="https://github.com/Sameer-barlas?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.06] border border-white/15 text-xs font-mono text-white hover:bg-cyan-500/15 hover:border-cyan-400/40 hover:text-cyan-200 transition-all"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>Browse GitHub Proof</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Projects;
