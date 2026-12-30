"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Award,
  BookOpen,
  Briefcase,
  Code2,
  FileText,
  FolderKanban,
  GitBranch,
  GitPullRequest,
  GraduationCap,
  Home,
  LayoutGrid,
  List,
  Mail,
  MapPin,
  MessageSquare,
  Moon,
  Search,
  Sparkles,
  Sun,
  Terminal,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  detailedSkills,
  experiences,
  milestones,
  notes,
  profile,
  projects,
  type NoteItem,
  type ProjectCategory,
  type ProjectItem,
  type SkillItem,
} from "@/data/portfolio";
import { useGithubActivity } from "@/hooks/useGithubActivity";
import { DotFieldCanvas } from "./DotFieldCanvas";
import { ProjectPreviewCard } from "./ProjectPreviewCard";
import { usePortfolioTheme } from "./ThemeProvider";
import { useSound } from "./SoundProvider";

type DeskTab = "overview" | "projects" | "experience" | "achievements" | "notes";
type SkillGroupFilter = "All" | SkillItem["category"];

function WindowFrame({
  title,
  rightSlot,
  children,
  className = "",
}: {
  title: string;
  rightSlot?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`rounded-[14px] border overflow-hidden flex flex-col shadow-xl ${className}`}
      style={{
        backgroundColor: "var(--surface)",
        borderColor: "var(--border)",
      }}
    >
      <div
        className="flex items-center justify-between px-3 h-8 border-b text-[11.5px] select-none shrink-0"
        style={{
          backgroundColor: "var(--surface-alt)",
          borderColor: "var(--border)",
        }}
      >
        <div className="flex items-center gap-1.5 w-12">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]/90" />
        </div>
        <span className="font-medium text-[var(--text)]/90 tracking-tight truncate">
          {title}
        </span>
        <div className="w-12 text-right text-[11px] text-[var(--muted)]">
          {rightSlot ?? null}
        </div>
      </div>
      <div className="flex-1 flex flex-col min-h-0">{children}</div>
    </section>
  );
}

export function DeskView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { theme, toggleTheme, setCmdOpen } = usePortfolioTheme();
  const { enabled: soundEnabled, toggle: toggleSound } = useSound();

  const tabParam = searchParams?.get("tab");
  const projectParam = searchParams?.get("project");

  const activeTab: DeskTab =
    tabParam === "projects" ||
    tabParam === "experience" ||
    tabParam === "achievements" ||
    tabParam === "notes"
      ? tabParam
      : "overview";

  const [skillFilter, setSkillFilter] = useState<SkillGroupFilter>("All");
  const [projectFilter, setProjectFilter] = useState<"All" | ProjectCategory>(
    "All"
  );
  const [projectSearch, setProjectSearch] = useState("");
  const [projectViewMode, setProjectViewMode] = useState<"grid" | "list">(
    "grid"
  );
  const [selectedExpId, setSelectedExpId] = useState<string>(
    experiences[0]?.id ?? ""
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [selectedNote, setSelectedNote] = useState<NoteItem | null>(null);
  const [noteSearch, setNoteSearch] = useState("");
  const [taglineIdx, setTaglineIdx] = useState(0);
  const [fadingWord, setFadingWord] = useState(false);
  const [now, setNow] = useState<Date | null>(null);

  const {
    matrix,
    months: contributionMonths,
    total: liveTotal,
  } = useGithubActivity();
  const matrixCols = matrix[0]?.length || 53;

  useEffect(() => {
    if (projectParam) {
      const found = projects.find((p) => p.id === projectParam);
      if (found) setSelectedProject(found);
    }
  }, [projectParam]);

  useEffect(() => {
    const tagTimer = setInterval(() => {
      setFadingWord(true);
      setTimeout(() => {
        setTaglineIdx((i) => (i + 1) % profile.taglines.length);
        setFadingWord(false);
      }, 260);
    }, 2600);
    return () => clearInterval(tagTimer);
  }, []);

  useEffect(() => {
    setNow(new Date());
    const clockTimer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(clockTimer);
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  const setTab = (tab: DeskTab) => {
    setSelectedNote(null);
    setSelectedProject(null);
    router.push(tab === "overview" ? "/desk" : `/desk?tab=${tab}`);
  };

  const visibleSkills = useMemo(
    () =>
      skillFilter === "All"
        ? detailedSkills
        : detailedSkills.filter((s) => s.category === skillFilter),
    [skillFilter]
  );

  const skillCategoriesInOrder = useMemo(() => {
    const order: SkillItem["category"][] = [
      "Languages",
      "Web",
      "Databases & Tools",
      "AI/ML & GenAI",
    ];
    return order
      .map((cat) => ({
        category: cat,
        items: visibleSkills.filter((s) => s.category === cat),
      }))
      .filter((g) => g.items.length > 0);
  }, [visibleSkills]);

  const filteredProjects = useMemo(() => {
    const q = projectSearch.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesCat =
        projectFilter === "All" || p.category === projectFilter;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.oneLiner.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [projectFilter, projectSearch]);

  const filteredNotes = useMemo(() => {
    const q = noteSearch.trim().toLowerCase();
    return notes.filter(
      (n) =>
        !q ||
        n.title.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q) ||
        n.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [noteSearch]);

  const activeExperience =
    experiences.find((e) => e.id === selectedExpId) ?? experiences[0];

  const menuDate = now
    ? now.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        timeZone: "Asia/Kolkata",
      })
    : "";
  const menuTime = now
    ? now.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
        timeZone: "Asia/Kolkata",
      })
    : "";
  const secondsClock = now
    ? now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
        timeZone: "Asia/Kolkata",
      })
    : "";

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[var(--bg)] text-[var(--text)]">
      {/* Slim macOS-Style Top Menu Bar */}
      <header
        className="sticky top-0 z-20 flex items-center justify-between gap-2 px-3 sm:px-4 h-7 border-b text-[12px] backdrop-blur-md select-none"
        style={{
          backgroundColor:
            theme === "ink"
              ? "rgba(14, 14, 16, 0.86)"
              : "rgba(250, 249, 246, 0.88)",
          borderColor: "var(--border)",
        }}
      >
        <nav className="flex items-center gap-3.5 overflow-x-auto no-scrollbar">
          <Link
            href="/"
            className="px-1.5 py-0.5 rounded bg-[#0a7cff] text-white font-medium text-[11px] hover:brightness-110 transition shrink-0"
          >
            Home
          </Link>
          {(
            [
              ["overview", "Desk"],
              ["projects", "Projects"],
              ["experience", "Experience"],
              ["achievements", "Achievements"],
              ["notes", "Notes"],
            ] as [DeskTab, string][]
          ).map(([tab, label]) => (
            <button
              key={tab}
              type="button"
              onClick={() => setTab(tab)}
              className={`cursor-pointer transition shrink-0 ${
                activeTab === tab
                  ? "font-semibold text-[var(--text-bright)]"
                  : "text-[var(--muted)] hover:text-[var(--text)]"
              }`}
            >
              {label}
            </button>
          ))}
          <a
            href={profile.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--muted)] hover:text-[var(--text)] transition shrink-0"
          >
            Resume
          </a>
        </nav>

        <div className="flex items-center gap-2.5 shrink-0 text-[var(--muted)]">
          <button
            type="button"
            onClick={toggleSound}
            data-sound="toggle"
            title={soundEnabled ? "Mute interface sounds" : "Enable interface sounds"}
            className="p-1 rounded hover:text-[var(--text)] cursor-pointer transition"
            aria-label={soundEnabled ? "Mute sounds" : "Unmute sounds"}
          >
            {soundEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            data-sound="toggle"
            title={theme === "ink" ? "Switch to Warm Paper" : "Switch to Matte Ink"}
            className="p-1 rounded hover:text-[var(--text)] cursor-pointer transition"
            aria-label="Toggle color theme"
          >
            {theme === "ink" ? <Sun size={13} /> : <Moon size={13} />}
          </button>
          <button
            type="button"
            onClick={() => setCmdOpen(true)}
            data-sound="open"
            title="Command Palette (⌘K)"
            className="p-1 rounded hover:text-[var(--text)] cursor-pointer transition"
            aria-label="Open command palette"
          >
            <Search size={13} />
          </button>
          {menuTime && (
            <span className="hidden sm:inline text-[11.5px] text-[var(--text)]/90 tabular-nums">
              {menuDate} &nbsp;{menuTime}
            </span>
          )}
        </div>
      </header>

      {/* Main Workspace — Exact 0.9fr : 1.85fr : 0.85fr Proportions */}
      <main className="flex-1 mx-auto w-full max-w-[1400px] px-3 py-3 sm:px-5 sm:py-4">
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 items-start gap-3 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.85fr)_minmax(0,0.85fr)] animate-rise">
            {/* Left Column: Skills Window */}
            <WindowFrame
              title="Skills"
              rightSlot={`${visibleSkills.length}`}
              className="order-3 lg:order-1"
            >
              <div className="flex min-h-0 min-w-0 flex-1 flex-col sm:flex-row">
                <aside
                  className="shrink-0 border-b p-1.5 sm:w-[112px] sm:border-b-0 sm:border-r"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--surface-alt)",
                  }}
                >
                  <div className="flex gap-1 overflow-x-auto no-scrollbar sm:flex-col">
                    {(
                      [
                        "All",
                        "Languages",
                        "Web",
                        "Databases & Tools",
                        "AI/ML & GenAI",
                      ] as SkillGroupFilter[]
                    ).map((cat) => {
                      const active = skillFilter === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setSkillFilter(cat)}
                          data-sound="click"
                          className="px-2.5 py-1.5 rounded-md text-left text-[12px] whitespace-nowrap cursor-pointer transition"
                          style={{
                            backgroundColor: active ? "#0a7cff" : "transparent",
                            color: active ? "#ffffff" : "var(--muted)",
                            fontWeight: active ? 500 : 400,
                          }}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </aside>

                <div className="min-w-0 flex-1 space-y-3.5 p-3">
                  {skillCategoriesInOrder.map((group) => (
                    <div key={group.category}>
                      <h3 className="mb-2 text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--muted)]">
                        {group.category}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((skill) => (
                          <span
                            key={skill.name}
                            role="button"
                            tabIndex={0}
                            data-sound="tick"
                            className="flex select-none items-center gap-1.5 rounded-full border px-2 py-[3px] text-[11.5px] font-medium cursor-pointer transition-transform duration-150 hover:-translate-y-0.5 active:scale-95"
                            style={{
                              backgroundColor: "var(--surface-alt)",
                              borderColor: "var(--border)",
                            }}
                          >
                            <span
                              className="w-2 h-2 rounded-full shrink-0"
                              style={{ backgroundColor: skill.accent }}
                            />
                            <span>{skill.name}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </WindowFrame>

            {/* Center Column: Profile + Desk Window */}
            <div className="order-1 flex min-w-0 flex-col gap-3 lg:order-2">
              <WindowFrame title={`${profile.firstName} | profile`}>
                <div className="p-3.5 sm:p-4">
                  <div className="flex items-start gap-3.5">
                    <div className="relative shrink-0">
                      <img
                        src={profile.avatar}
                        alt={profile.displayName}
                        className="h-[60px] w-[60px] rounded-full object-cover ring-1 ring-white/10"
                      />
                      <span
                        className="absolute bottom-0.5 right-0.5 h-3 w-3 rounded-full border-2 bg-emerald-500"
                        style={{ borderColor: "var(--surface)" }}
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-2">
                        <h1 className="text-[21px] font-semibold leading-none tracking-tight text-[var(--text-bright)]">
                          {profile.displayName}
                        </h1>
                        <span className="text-[12px] text-[var(--muted)]">
                          {profile.handle}
                        </span>
                      </div>

                      <p className="mt-2 text-[15px] leading-snug">
                        I build{" "}
                        <span
                          className={`inline-block font-semibold text-[#51a2ff] transition-all duration-300 ${
                            fadingWord
                              ? "-translate-y-1 opacity-0"
                              : "translate-y-0 opacity-100"
                          }`}
                        >
                          {profile.taglines[taglineIdx]}
                        </span>
                      </p>

                      <p className="mt-1 text-[12.5px] leading-relaxed text-[var(--muted)]">
                        {profile.deskBio}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[11px]">
                        <span
                          className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[var(--muted)]"
                          style={{
                            backgroundColor: "var(--surface-alt)",
                            borderColor: "var(--border)",
                          }}
                        >
                          <MapPin size={10} /> India · IST
                        </span>
                        <span
                          className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5"
                          style={{
                            backgroundColor: "var(--pill-campus-bg)",
                            borderColor: "var(--border)",
                            color: "var(--pill-campus-fg)",
                          }}
                        >
                          <Sparkles size={10} /> {profile.college} ·{" "}
                          {profile.degree}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div
                    className="my-3 h-px"
                    style={{ backgroundColor: "var(--border)" }}
                  />

                  <div className="flex items-center justify-between text-[11.5px] text-[var(--muted)]">
                    <span className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-breathe" />
                      {profile.availability}
                    </span>
                    <span className="font-mono tabular-nums">
                      {secondsClock}
                    </span>
                  </div>
                </div>
              </WindowFrame>

              {/* Center Bottom: Desk Window */}
              <WindowFrame title="Desk">
                <div className="flex min-h-0 min-w-0 flex-1 flex-col sm:flex-row">
                  {/* Left App Rail */}
                  <aside
                    className="shrink-0 border-b p-1.5 sm:w-[52px] sm:border-b-0 sm:border-r"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--surface-alt)",
                    }}
                  >
                    <div className="flex flex-row gap-1.5 overflow-x-auto no-scrollbar sm:flex-col">
                      {[
                        {
                          label: "Projects",
                          bg: "#0a7cff",
                          fg: "#ffffff",
                          icon: <FolderKanban size={16} />,
                          onClick: () => setTab("projects"),
                        },
                        {
                          label: "Terminal",
                          bg: "#ea580c",
                          fg: "#ffffff",
                          icon: <Terminal size={16} />,
                          onClick: () => setTab("projects"),
                        },
                        {
                          label: "Achievements",
                          bg: "#16a34a",
                          fg: "#ffffff",
                          icon: <Award size={16} />,
                          onClick: () => setTab("achievements"),
                        },
                        {
                          label: "Experience",
                          bg: "#27272a",
                          fg: "#f4f4f5",
                          icon: <Briefcase size={16} />,
                          onClick: () => setTab("experience"),
                        },
                        {
                          label: "Notes",
                          bg: "#e11d48",
                          fg: "#ffffff",
                          icon: <BookOpen size={16} />,
                          onClick: () => setTab("notes"),
                        },
                        {
                          label: "GitHub",
                          bg: "#3f3f46",
                          fg: "#ffffff",
                          icon: <GitPullRequest size={16} />,
                          href: profile.links.github,
                        },
                        {
                          label: "Resume",
                          bg: "#6366f1",
                          fg: "#ffffff",
                          icon: <FileText size={16} />,
                          href: profile.links.resume,
                        },
                      ].map((item) =>
                        item.href ? (
                          <a
                            key={item.label}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={item.label}
                            data-sound="tick"
                            className="w-8 h-8 rounded-[9px] flex items-center justify-center shrink-0 transition-transform duration-150 hover:-translate-y-0.5 active:scale-95 shadow-sm"
                            style={{
                              backgroundColor: item.bg,
                              color: item.fg,
                            }}
                          >
                            {item.icon}
                          </a>
                        ) : (
                          <button
                            key={item.label}
                            type="button"
                            onClick={item.onClick}
                            title={item.label}
                            data-sound="tick"
                            className="w-8 h-8 rounded-[9px] flex items-center justify-center shrink-0 cursor-pointer transition-transform duration-150 hover:-translate-y-0.5 active:scale-95 shadow-sm"
                            style={{
                              backgroundColor: item.bg,
                              color: item.fg,
                            }}
                          >
                            {item.icon}
                          </button>
                        )
                      )}
                    </div>
                  </aside>

                  {/* Desk Inner Widgets */}
                  <div className="min-w-0 flex-1 p-2.5 sm:p-3">
                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="col-span-2">
                        <DotFieldCanvas className="h-[66px] sm:h-[76px]" />
                      </div>

                      {/* Stats Strip */}
                      <div
                        className="col-span-2 rounded-xl border p-2.5"
                        style={{
                          backgroundColor: "var(--surface-alt)",
                          borderColor: "var(--border)",
                        }}
                      >
                        <div className="grid grid-cols-4 divide-x divide-white/10">
                          {profile.deskStats.map((st) => (
                            <div
                              key={st.label}
                              className="px-1 text-center first:pl-0 last:pr-0"
                            >
                              <div className="text-[17px] font-semibold tabular-nums leading-none tracking-tight text-[var(--text-bright)]">
                                {st.label === "Contributions"
                                  ? liveTotal.toLocaleString("en-US")
                                  : st.value}
                              </div>
                              <div className="mt-1 text-[10px] leading-none text-[var(--muted)]">
                                {st.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* 2x2 NavCards */}
                      <button
                        type="button"
                        onClick={() => setTab("notes")}
                        data-sound="open"
                        className="min-w-0 rounded-xl border p-2.5 text-left flex items-center gap-2.5 cursor-pointer transition-colors hover:bg-white/[0.04] active:scale-[0.99]"
                        style={{
                          backgroundColor: "var(--surface-alt)",
                          borderColor: "var(--border)",
                        }}
                      >
                        <span className="w-8 h-8 rounded-[9px] bg-amber-500 text-white flex items-center justify-center shrink-0 shadow">
                          <BookOpen size={16} />
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-[13.5px] font-medium leading-tight text-[var(--text-bright)]">
                            Notes
                          </div>
                          <div className="truncate text-[11.5px] leading-tight text-[var(--muted)]">
                            notes &amp; deep dives
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setTab("experience")}
                        data-sound="open"
                        className="min-w-0 rounded-xl border p-2.5 text-left flex items-center gap-2.5 cursor-pointer transition-colors hover:bg-white/[0.04] active:scale-[0.99]"
                        style={{
                          backgroundColor: "var(--surface-alt)",
                          borderColor: "var(--border)",
                        }}
                      >
                        <span className="w-8 h-8 rounded-[9px] bg-zinc-700 text-white flex items-center justify-center shrink-0 shadow">
                          <Briefcase size={16} />
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-[13.5px] font-medium leading-tight text-[var(--text-bright)]">
                            Experience
                          </div>
                          <div className="truncate text-[11.5px] leading-tight text-[var(--muted)]">
                            {profile.batch}
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setTab("achievements")}
                        data-sound="open"
                        className="min-w-0 rounded-xl border p-2.5 text-left flex items-center gap-2.5 cursor-pointer transition-colors hover:bg-white/[0.04] active:scale-[0.99]"
                        style={{
                          backgroundColor: "var(--surface-alt)",
                          borderColor: "var(--border)",
                        }}
                      >
                        <span className="w-8 h-8 rounded-[9px] bg-sky-500 text-white flex items-center justify-center shrink-0 shadow">
                          <Award size={16} />
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-[13.5px] font-medium leading-tight text-[var(--text-bright)]">
                            Achievements
                          </div>
                          <div className="truncate text-[11.5px] leading-tight text-[var(--muted)]">
                            wins &amp; finals
                          </div>
                        </div>
                      </button>

                      <a
                        href={profile.links.resume}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-sound="success"
                        className="min-w-0 rounded-xl border p-2.5 text-left flex items-center gap-2.5 transition-colors hover:bg-white/[0.04] active:scale-[0.99]"
                        style={{
                          backgroundColor: "var(--surface-alt)",
                          borderColor: "var(--border)",
                        }}
                      >
                        <span className="w-8 h-8 rounded-[9px] bg-zinc-200 text-zinc-900 flex items-center justify-center shrink-0 shadow">
                          <FileText size={16} />
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-[13.5px] font-medium leading-tight text-[var(--text-bright)]">
                            Resume
                          </div>
                          <div className="truncate text-[11.5px] leading-tight text-[var(--muted)]">
                            view / download PDF
                          </div>
                        </div>
                      </a>

                      {/* Contributions Graph Strip inside Desk */}
                      <div
                        className="col-span-2 rounded-xl border p-2.5"
                        style={{
                          backgroundColor: "var(--surface-alt)",
                          borderColor: "var(--border)",
                        }}
                      >
                        <div className="mb-1.5 flex items-center justify-between">
                          <span className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--muted)]">
                            <GitBranch size={11} /> Contributions
                          </span>
                          <span className="text-[10px] text-[var(--muted)]">
                            last 12 months
                          </span>
                        </div>

                        <div className="overflow-x-auto no-scrollbar">
                          <div className="min-w-[420px]">
                            <div
                              className="grid text-[9px] text-[var(--muted)] mb-1 pl-6"
                              style={{
                                gridTemplateColumns: `repeat(${matrixCols}, minmax(0, 1fr))`,
                              }}
                            >
                              {Array.from({ length: matrixCols }).map((_, col) => {
                                const m = contributionMonths.find(
                                  (item) => item.col === col
                                );
                                return <span key={col}>{m ? m.label : ""}</span>;
                              })}
                            </div>
                            <div className="flex items-center gap-1.5">
                              <div className="flex flex-col justify-between text-[8.5px] text-[var(--muted)] h-[58px] py-0.5 shrink-0">
                                <span>Mon</span>
                                <span>Wed</span>
                                <span>Fri</span>
                              </div>
                              <div
                                className="grid gap-[2px] flex-1"
                                style={{
                                  gridTemplateColumns: `repeat(${matrixCols}, minmax(0, 1fr))`,
                                }}
                              >
                                {matrix.map((row, rIdx) =>
                                  row.map((cell, cIdx) => (
                                    <span
                                      key={`${rIdx}-${cIdx}`}
                                      className="aspect-square rounded-[2px]"
                                      style={{
                                        backgroundColor:
                                          cell.isFuture || !cell.dateLabel
                                            ? "transparent"
                                            : cell.level === 0
                                            ? theme === "ink"
                                              ? "#1e1e22"
                                              : "#e5e4de"
                                            : `var(--dot-${cell.level})`,
                                      }}
                                      title={
                                        cell.dateLabel
                                          ? `${cell.count} contributions on ${cell.dateLabel}`
                                          : undefined
                                      }
                                    />
                                  ))
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </WindowFrame>
            </div>

            {/* Right Column: Links + Projects + Notes */}
            <div className="order-2 flex min-w-0 flex-col gap-3 lg:order-3">
              <WindowFrame title="Links">
                <div className="grid grid-cols-3 gap-2 p-2.5">
                  {[
                    {
                      label: "GitHub",
                      href: profile.links.github,
                      bg: "#2b2b30",
                      fg: "#ffffff",
                      icon: <GitPullRequest size={17} />,
                    },
                    {
                      label: "LeetCode",
                      href: profile.links.leetcode,
                      bg: "#232327",
                      fg: "#facc15",
                      icon: <Code2 size={16} />,
                    },
                    {
                      label: "Mail",
                      href: profile.links.email,
                      bg: "#38383d",
                      fg: "#ffffff",
                      icon: <Mail size={17} />,
                    },
                    {
                      label: "IIIT-B",
                      href: "/desk?tab=experience",
                      bg: "#6366f1",
                      fg: "#ffffff",
                      icon: <GraduationCap size={17} />,
                      internal: true,
                    },
                    {
                      label: "LinkedIn",
                      href: profile.links.linkedin,
                      bg: "#0a66c2",
                      fg: "#ffffff",
                      icon: <Briefcase size={17} />,
                    },
                    {
                      label: "CodeChef",
                      href: profile.links.codechef,
                      bg: "#14b8a6",
                      fg: "#ffffff",
                      icon: <MessageSquare size={16} />,
                    },
                  ].map((tile) =>
                    tile.internal ? (
                      <Link
                        key={tile.label}
                        href={tile.href}
                        data-sound="tick"
                        className="group flex flex-col items-center gap-1 rounded-xl p-1.5 transition-colors hover:bg-white/[0.05]"
                      >
                        <span
                          className="w-9 h-9 rounded-[10px] flex items-center justify-center shadow transition-transform duration-150 group-hover:-translate-y-0.5 group-active:scale-95"
                          style={{ backgroundColor: tile.bg, color: tile.fg }}
                        >
                          {tile.icon}
                        </span>
                        <span className="text-[10.5px] leading-none text-[var(--muted)] group-hover:text-[var(--text)]">
                          {tile.label}
                        </span>
                      </Link>
                    ) : (
                      <a
                        key={tile.label}
                        href={tile.href}
                        target={tile.href.startsWith("mailto:") ? undefined : "_blank"}
                        rel="noopener noreferrer"
                        data-sound="tick"
                        className="group flex flex-col items-center gap-1 rounded-xl p-1.5 transition-colors hover:bg-white/[0.05]"
                      >
                        <span
                          className="w-9 h-9 rounded-[10px] flex items-center justify-center shadow transition-transform duration-150 group-hover:-translate-y-0.5 group-active:scale-95"
                          style={{ backgroundColor: tile.bg, color: tile.fg }}
                        >
                          {tile.icon}
                        </span>
                        <span className="text-[10.5px] leading-none text-[var(--muted)] group-hover:text-[var(--text)]">
                          {tile.label}
                        </span>
                      </a>
                    )
                  )}
                </div>
              </WindowFrame>

              <WindowFrame title="Projects">
                <div className="p-3 space-y-2.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setTab("projects")}
                    data-sound="open"
                    className="w-full p-2.5 rounded-xl border flex items-center justify-between gap-2 text-left cursor-pointer hover:bg-white/[0.04] transition"
                    style={{
                      backgroundColor: "var(--surface-alt)",
                      borderColor: "var(--border)",
                    }}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-8 h-8 rounded-[9px] bg-amber-500 text-white flex items-center justify-center shrink-0">
                        <FolderKanban size={16} />
                      </span>
                      <div className="min-w-0">
                        <div className="font-medium text-[13px] text-[var(--text-bright)] truncate">
                          Project Library
                        </div>
                        <div className="text-[11px] text-[var(--muted)] truncate">
                          {projects.length} items · AI &amp; full-stack
                        </div>
                      </div>
                    </div>
                    <span className="text-[var(--muted)] shrink-0">↗</span>
                  </button>

                  <div className="space-y-0.5">
                    {projects.slice(0, 3).map((pr) => (
                      <button
                        key={pr.id}
                        type="button"
                        onClick={() => setSelectedProject(pr)}
                        data-sound="tick"
                        className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-white/[0.04] text-left cursor-pointer transition"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#51a2ff] shrink-0" />
                        <span className="text-[12.5px] text-[var(--text)] truncate">
                          {pr.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </WindowFrame>

              <WindowFrame title="Notes">
                <div className="p-3 space-y-2.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setTab("notes")}
                    data-sound="open"
                    className="w-full p-2.5 rounded-xl border flex items-center justify-between gap-2 text-left cursor-pointer hover:bg-white/[0.04] transition"
                    style={{
                      backgroundColor: "var(--surface-alt)",
                      borderColor: "var(--border)",
                    }}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-8 h-8 rounded-[9px] bg-amber-500 text-white flex items-center justify-center shrink-0">
                        <BookOpen size={16} />
                      </span>
                      <div className="min-w-0">
                        <div className="font-medium text-[13px] text-[var(--text-bright)] truncate">
                          Writing
                        </div>
                        <div className="text-[11px] text-[var(--muted)] truncate">
                          {notes.length} notes published
                        </div>
                      </div>
                    </div>
                    <span className="text-[var(--muted)] shrink-0">↗</span>
                  </button>

                  <div className="space-y-2 px-1">
                    {notes.map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => {
                          setTab("notes");
                          setSelectedNote(n);
                        }}
                        data-sound="tick"
                        className="block text-left w-full cursor-pointer hover:text-[var(--text-bright)] transition"
                      >
                        <div className="text-[12.5px] font-medium text-[var(--text)] truncate">
                          {n.title}
                        </div>
                        <div className="text-[11px] text-[var(--muted)]">
                          {n.date}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </WindowFrame>
            </div>
          </div>
        )}

        {activeTab === "projects" && (
          <WindowFrame
            title="Projects"
            rightSlot={`${filteredProjects.length} items`}
          >
            <div className="p-4 sm:p-5 space-y-5 animate-rise">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5 text-xs">
                  {(
                    [
                      "All",
                      "AI/ML",
                      "Full-Stack",
                      "Developer Tool",
                      "Frontend",
                      "DSA",
                    ] as const
                  ).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setProjectFilter(cat)}
                      className="px-3 py-1 rounded-lg border cursor-pointer transition"
                      style={{
                        backgroundColor:
                          projectFilter === cat
                            ? "#0a7cff"
                            : "var(--surface-alt)",
                        color:
                          projectFilter === cat ? "#ffffff" : "var(--muted)",
                        borderColor: "var(--border)",
                      }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <div
                    className="flex items-center gap-2 px-3 py-1 rounded-lg border text-xs"
                    style={{
                      backgroundColor: "var(--surface-alt)",
                      borderColor: "var(--border)",
                    }}
                  >
                    <Search size={13} className="text-[var(--muted)]" />
                    <input
                      type="text"
                      value={projectSearch}
                      onChange={(e) => setProjectSearch(e.target.value)}
                      placeholder="Search projects..."
                      className="bg-transparent outline-none w-36 sm:w-44 text-[var(--text)] placeholder:text-[var(--muted)]"
                    />
                  </div>
                  <div
                    className="flex items-center rounded-lg border p-0.5"
                    style={{
                      backgroundColor: "var(--surface-alt)",
                      borderColor: "var(--border)",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setProjectViewMode("grid")}
                      className="p-1 rounded-md cursor-pointer"
                      style={{
                        backgroundColor:
                          projectViewMode === "grid"
                            ? "var(--surface)"
                            : "transparent",
                        color:
                          projectViewMode === "grid"
                            ? "var(--text)"
                            : "var(--muted)",
                      }}
                      aria-label="Grid view"
                    >
                      <LayoutGrid size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setProjectViewMode("list")}
                      className="p-1 rounded-md cursor-pointer"
                      style={{
                        backgroundColor:
                          projectViewMode === "list"
                            ? "var(--surface)"
                            : "transparent",
                        color:
                          projectViewMode === "list"
                            ? "var(--text)"
                            : "var(--muted)",
                      }}
                      aria-label="List view"
                    >
                      <List size={14} />
                    </button>
                  </div>
                </div>
              </div>

              {filteredProjects.length === 0 ? (
                <div className="py-12 text-center text-xs text-[var(--muted)]">
                  No projects match &ldquo;{projectSearch}&rdquo;.
                </div>
              ) : projectViewMode === "grid" ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {filteredProjects.map((project, idx) => (
                    <div
                      key={project.id}
                      className="rounded-2xl border overflow-hidden flex flex-col justify-between transition hover:border-[var(--border-strong)]"
                      style={{
                        backgroundColor: "var(--surface-alt)",
                        borderColor: "var(--border)",
                      }}
                    >
                      <div className="p-3 pb-0">
                        <ProjectPreviewCard
                          project={project}
                          index={idx}
                          highlighted
                          onSelect={setSelectedProject}
                        />
                      </div>
                      <div className="p-4 space-y-3">
                        <p className="text-xs leading-relaxed text-[var(--muted)]">
                          {project.oneLiner}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 rounded-md text-[11px] border text-[var(--muted)]"
                              style={{ borderColor: "var(--border)" }}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center justify-between pt-1 text-xs">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="text-[#51a2ff] hover:underline cursor-pointer"
                          >
                            inspect details ↗
                          </button>
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[var(--muted)] hover:text-[var(--text)]"
                          >
                            code ↗
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {filteredProjects.map((project) => (
                    <div
                      key={project.id}
                      onClick={() => setSelectedProject(project)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedProject(project);
                        }
                      }}
                      className="rounded-xl border p-4 flex flex-wrap items-center justify-between gap-4 cursor-pointer hover:border-[var(--border-strong)] transition"
                      style={{
                        backgroundColor: "var(--surface-alt)",
                        borderColor: "var(--border)",
                      }}
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm text-[var(--text-bright)]">
                            {project.name}
                          </span>
                          <span
                            className="px-2 py-0.5 rounded-md text-[11px]"
                            style={{
                              backgroundColor: project.accentBg,
                              color: project.accent,
                            }}
                          >
                            {project.category}
                          </span>
                        </div>
                        <p className="text-xs text-[var(--muted)]">
                          {project.oneLiner}
                        </p>
                      </div>
                      <span className="text-xs text-[#51a2ff]">inspect ↗</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </WindowFrame>
        )}

        {activeTab === "experience" && activeExperience && (
          <WindowFrame
            title="Experience"
            rightSlot={`${experiences.length} roles`}
          >
            <div className="grid grid-cols-1 md:grid-cols-[270px_minmax(0,1fr)] flex-1 animate-rise">
              <div
                className="p-3 border-b md:border-b-0 md:border-r space-y-1.5"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface-alt)",
                }}
              >
                {experiences.map((exp) => {
                  const active = exp.id === activeExperience.id;
                  return (
                    <button
                      key={exp.id}
                      type="button"
                      onClick={() => setSelectedExpId(exp.id)}
                      className="w-full p-3 rounded-xl text-left cursor-pointer transition"
                      style={{
                        backgroundColor: active ? "#0a7cff" : "transparent",
                        color: active ? "#ffffff" : "var(--text)",
                      }}
                    >
                      <div className="text-xs font-semibold truncate">
                        {exp.org}
                      </div>
                      <div
                        className="text-[11px] truncate mt-0.5"
                        style={{
                          color: active
                            ? "rgba(255,255,255,0.82)"
                            : "var(--muted)",
                        }}
                      >
                        {exp.role}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="p-6 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h1 className="text-lg font-semibold text-[var(--text-bright)]">
                      {activeExperience.role}
                    </h1>
                    <p
                      className="text-xs mt-1"
                      style={{ color: "var(--pill-campus-fg)" }}
                    >
                      {activeExperience.org} · {activeExperience.location}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span
                      className="px-2.5 py-0.5 rounded-full"
                      style={{
                        backgroundColor: "var(--pill-desk-bg)",
                        color: "var(--pill-desk-fg)",
                      }}
                    >
                      {activeExperience.badge}
                    </span>
                    <span className="text-[var(--muted)]">
                      {activeExperience.period}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2 text-sm text-[var(--muted)] list-disc pl-5 leading-relaxed">
                  {activeExperience.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-2">
                  {activeExperience.stack.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 rounded-lg border text-xs"
                      style={{
                        backgroundColor: "var(--surface-alt)",
                        borderColor: "var(--border)",
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </WindowFrame>
        )}

        {activeTab === "achievements" && (
          <WindowFrame
            title="Achievements"
            rightSlot={`${milestones.length} highlights`}
          >
            <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4 animate-rise">
              {milestones.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border p-5 space-y-2.5"
                  style={{
                    backgroundColor: "var(--surface-alt)",
                    borderColor: "var(--border)",
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-semibold text-sm sm:text-base text-[var(--text-bright)]">
                      {item.title}
                    </h2>
                    <span
                      className="px-2.5 py-0.5 rounded-full text-xs"
                      style={{
                        backgroundColor: item.bg,
                        color: item.tint,
                      }}
                    >
                      {item.status}
                    </span>
                  </div>
                  <div className="text-xs" style={{ color: item.tint }}>
                    {item.subtitle}
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-[var(--muted)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </WindowFrame>
        )}

        {activeTab === "notes" && (
          <WindowFrame title="Notes" rightSlot={`${filteredNotes.length} notes`}>
            <div className="p-5 space-y-4 animate-rise">
              {selectedNote ? (
                <article className="max-w-3xl space-y-4">
                  <button
                    type="button"
                    onClick={() => setSelectedNote(null)}
                    className="text-xs text-[var(--muted)] hover:text-[var(--text)] cursor-pointer"
                  >
                    ← back to all notes
                  </button>
                  <div className="space-y-1">
                    <h1 className="text-xl font-semibold text-[var(--text-bright)]">
                      {selectedNote.title}
                    </h1>
                    <div className="text-xs text-[var(--muted)]">
                      {selectedNote.date} · {selectedNote.readTime}
                    </div>
                  </div>
                  <div className="space-y-3 text-sm leading-relaxed text-[var(--muted)]">
                    {selectedNote.content.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                </article>
              ) : (
                <>
                  <div
                    className="flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs max-w-sm"
                    style={{
                      backgroundColor: "var(--surface-alt)",
                      borderColor: "var(--border)",
                    }}
                  >
                    <Search size={13} className="text-[var(--muted)]" />
                    <input
                      type="text"
                      value={noteSearch}
                      onChange={(e) => setNoteSearch(e.target.value)}
                      placeholder="Filter notes..."
                      className="bg-transparent outline-none w-full text-[var(--text)] placeholder:text-[var(--muted)]"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredNotes.map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => setSelectedNote(n)}
                        className="text-left rounded-2xl border p-5 space-y-2 cursor-pointer transition hover:border-[var(--border-strong)]"
                        style={{
                          backgroundColor: "var(--surface-alt)",
                          borderColor: "var(--border)",
                        }}
                      >
                        <div className="flex items-center justify-between gap-2 text-sm font-semibold text-[var(--text-bright)]">
                          <span>{n.title}</span>
                          <span className="text-xs font-normal text-[var(--muted)] shrink-0">
                            {n.date}
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-[var(--muted)]">
                          {n.summary}
                        </p>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </WindowFrame>
        )}
      </main>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center p-4"
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.72)",
            backdropFilter: "blur(6px)",
          }}
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border p-6 space-y-4 shadow-2xl animate-rise"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border-strong)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-semibold text-[var(--text-bright)]">
                    {selectedProject.name}
                  </h2>
                  <span
                    className="px-2 py-0.5 rounded-md text-xs"
                    style={{
                      backgroundColor: selectedProject.accentBg,
                      color: selectedProject.accent,
                    }}
                  >
                    {selectedProject.category}
                  </span>
                </div>
                <p className="text-xs text-[var(--muted)] mt-1">
                  {selectedProject.year}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                data-sound="close"
                className="px-2.5 py-1 rounded-lg text-xs cursor-pointer"
                style={{
                  backgroundColor: "var(--surface-alt)",
                  color: "var(--muted)",
                }}
              >
                close
              </button>
            </div>

            <p className="text-sm leading-relaxed text-[var(--text)]/90">
              {selectedProject.description}
            </p>

            <ul className="space-y-1.5 text-xs text-[var(--muted)] list-disc pl-4">
              {selectedProject.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5">
              {selectedProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-0.5 rounded-md text-xs border text-[var(--muted)]"
                  style={{ borderColor: "var(--border)" }}
                >
                  {tech}
                </span>
              ))}
            </div>

            <div
              className="flex items-center gap-3 pt-3 border-t text-xs"
              style={{ borderColor: "var(--border)" }}
            >
              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg transition hover:brightness-110"
                style={{
                  backgroundColor: "var(--pill-git-bg)",
                  color: "var(--pill-git-fg)",
                }}
              >
                source code ↗
              </a>
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg transition hover:brightness-110"
                  style={{
                    backgroundColor: "var(--pill-desk-bg)",
                    color: "var(--pill-desk-fg)",
                  }}
                >
                  live demo ↗
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* macOS-Style Squircle App Dock */}
      <footer className="pb-3 pt-1 px-4 flex justify-center sticky bottom-0 z-20 pointer-events-none">
        <div
          className="pointer-events-auto inline-flex items-center gap-1.5 px-2 py-1.5 rounded-2xl border shadow-2xl backdrop-blur-xl overflow-x-auto max-w-full no-scrollbar"
          style={{
            backgroundColor:
              theme === "ink"
                ? "rgba(24, 24, 28, 0.72)"
                : "rgba(255, 255, 255, 0.78)",
            borderColor: "var(--border-strong)",
          }}
        >
          <Link
            href="/"
            title="Home"
            data-sound="pop"
            className="w-9 h-9 rounded-xl bg-sky-500 text-white flex items-center justify-center shrink-0 transition-transform duration-150 hover:-translate-y-1.5 hover:scale-110 active:scale-95 shadow"
          >
            <Home size={18} />
          </Link>

          <button
            type="button"
            onClick={() => setTab("overview")}
            title="Desk"
            data-sound="pop"
            className={`w-9 h-9 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 cursor-pointer transition-transform duration-150 hover:-translate-y-1.5 hover:scale-110 active:scale-95 shadow ${
              activeTab === "overview" ? "ring-2 ring-white/50" : ""
            }`}
          >
            <LayoutGrid size={18} />
          </button>

          <button
            type="button"
            onClick={() => setTab("projects")}
            title="Projects"
            data-sound="pop"
            className={`w-9 h-9 rounded-xl bg-orange-500 text-white flex items-center justify-center shrink-0 cursor-pointer transition-transform duration-150 hover:-translate-y-1.5 hover:scale-110 active:scale-95 shadow ${
              activeTab === "projects" ? "ring-2 ring-white/50" : ""
            }`}
          >
            <FolderKanban size={18} />
          </button>

          <button
            type="button"
            onClick={() => setTab("experience")}
            title="Experience"
            data-sound="pop"
            className={`w-9 h-9 rounded-xl bg-zinc-700 text-white flex items-center justify-center shrink-0 cursor-pointer transition-transform duration-150 hover:-translate-y-1.5 hover:scale-110 active:scale-95 shadow ${
              activeTab === "experience" ? "ring-2 ring-white/50" : ""
            }`}
          >
            <Briefcase size={18} />
          </button>

          <button
            type="button"
            onClick={() => setTab("achievements")}
            title="Achievements"
            data-sound="pop"
            className={`w-9 h-9 rounded-xl bg-blue-500 text-white flex items-center justify-center shrink-0 cursor-pointer transition-transform duration-150 hover:-translate-y-1.5 hover:scale-110 active:scale-95 shadow ${
              activeTab === "achievements" ? "ring-2 ring-white/50" : ""
            }`}
          >
            <Award size={18} />
          </button>

          <button
            type="button"
            onClick={() => setTab("notes")}
            title="Notes"
            data-sound="pop"
            className={`w-9 h-9 rounded-xl bg-rose-500 text-white flex items-center justify-center shrink-0 cursor-pointer transition-transform duration-150 hover:-translate-y-1.5 hover:scale-110 active:scale-95 shadow ${
              activeTab === "notes" ? "ring-2 ring-white/50" : ""
            }`}
          >
            <BookOpen size={18} />
          </button>

          <span
            className="w-px h-6 mx-1 shrink-0"
            style={{ backgroundColor: "var(--border)" }}
          />

          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub"
            data-sound="pop"
            className="w-9 h-9 rounded-xl bg-zinc-800 text-white flex items-center justify-center shrink-0 transition-transform duration-150 hover:-translate-y-1.5 hover:scale-110 active:scale-95 shadow"
          >
            <GitPullRequest size={17} />
          </a>

          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn"
            data-sound="pop"
            className="w-9 h-9 rounded-xl bg-[#0a66c2] text-white flex items-center justify-center shrink-0 transition-transform duration-150 hover:-translate-y-1.5 hover:scale-110 active:scale-95 shadow"
          >
            <Briefcase size={17} />
          </a>

          <a
            href={profile.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            title="Resume"
            data-sound="pop"
            className="w-9 h-9 rounded-xl bg-zinc-200 text-zinc-900 flex items-center justify-center shrink-0 transition-transform duration-150 hover:-translate-y-1.5 hover:scale-110 active:scale-95 shadow"
          >
            <FileText size={17} />
          </a>
        </div>
      </footer>
    </div>
  );
}
