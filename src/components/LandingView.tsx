"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  milestones,
  profile,
  projects,
  type MilestoneItem,
  type ProjectItem,
} from "@/data/portfolio";
import { useGithubActivity } from "@/hooks/useGithubActivity";
import { ProjectPreviewCard } from "./ProjectPreviewCard";
import { usePortfolioTheme } from "./ThemeProvider";

function MilestoneEmblem({ icon }: { icon: MilestoneItem["icon"] }) {
  if (icon === "award") {
    return (
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="8" fill="#1b2a1e" />
        <circle
          cx="16"
          cy="12.5"
          r="6.5"
          fill="#fbbf24"
          opacity="0.25"
          stroke="#fbbf24"
          strokeWidth="1.8"
        />
        <path
          d="M12.5 18.2L10.5 26l5.5-2.8L21.5 26l-2-7.8"
          stroke="#f59e0b"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="16" cy="12.5" r="2.5" fill="#fde68a" />
      </svg>
    );
  }
  if (icon === "git") {
    return (
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="8" fill="#239660" />
        <circle cx="16" cy="16" r="9.5" stroke="#ffffff" strokeWidth="1.5" opacity="0.9" />
        <ellipse cx="16" cy="16" rx="4.5" ry="9.5" stroke="#ffffff" strokeWidth="1.4" opacity="0.85" />
        <line x1="6.5" y1="16" x2="25.5" y2="16" stroke="#ffffff" strokeWidth="1.4" opacity="0.85" />
      </svg>
    );
  }
  if (icon === "campus") {
    return (
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="8" fill="#1c1938" />
        <polygon points="16,5 25,10 25,22 16,27 7,22 7,10" fill="#4f46e5" opacity="0.45" stroke="#818cf8" strokeWidth="1.6" />
        <path d="M13 11v10M13 16l6-5M13 16l6 5" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (icon === "trophy") {
    return (
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="8" fill="#2b2118" />
        <path
          d="M11 8h10v6a5 5 0 0 1-10 0V8z"
          fill="#fbbf24"
          opacity="0.28"
          stroke="#fbbf24"
          strokeWidth="1.6"
        />
        <path
          d="M11 10H8.5a2 2 0 0 0 0 4H11M21 10h2.5a2 2 0 0 1 0 4H21M16 19v4M12.5 23h7"
          stroke="#f59e0b"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (icon === "spark") {
    return (
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="8" fill="#182820" />
        <path
          d="M16 6l2.4 6.6L25 15l-6.6 2.4L16 24l-2.4-6.6L7 15l6.6-2.4L16 6z"
          fill="#34d399"
          opacity="0.3"
          stroke="#6ee7b7"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (icon === "code") {
    return (
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="8" fill="#2b2614" />
        <path
          d="M12.5 11.5L8 16l4.5 4.5M19.5 11.5L24 16l-4.5 4.5M17.5 10l-3 12"
          stroke="#facc15"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
      <rect width="32" height="32" rx="8" fill="#0d2638" />
      <circle cx="16" cy="16" r="9" fill="#0ea5e9" opacity="0.22" stroke="#38bdf8" strokeWidth="1.8" />
      <circle cx="16" cy="11" r="2" fill="#7dd3fc" />
      <circle cx="11.5" cy="18.5" r="2" fill="#7dd3fc" />
      <circle cx="20.5" cy="18.5" r="2" fill="#7dd3fc" />
    </svg>
  );
}

export function LandingView() {
  const router = useRouter();
  const { theme } = usePortfolioTheme();
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);
  const [inspectProject, setInspectProject] = useState<ProjectItem | null>(
    null
  );
  const [hoveredDotText, setHoveredDotText] = useState<string | null>(null);
  const [marqueePaused, setMarqueePaused] = useState(false);

  useEffect(() => {
    if (!inspectProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setInspectProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [inspectProject]);

  const {
    matrix,
    months: contributionMonths,
    total: liveTotal,
    updatedAt: liveUpdatedAt,
  } = useGithubActivity();
  const matrixCols = matrix[0]?.length || 53;
  const galleryProjects = useMemo(() => projects.slice(0, 6), []);
  const dotReadout =
    hoveredDotText ?? `Through ${liveUpdatedAt} · public GitHub activity`;

  return (
    <main className="min-h-screen w-full overflow-x-hidden [@media(min-width:1001px)_and_(min-height:700px)]:h-[100svh] [@media(min-width:1001px)_and_(min-height:700px)]:overflow-hidden">
      <div className="max-w-[1800px] mx-auto w-full h-full grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(260px,23%)] lg:gap-[7%] px-[26px] pt-[55px] pb-[45px] lg:pt-0 lg:pb-0 lg:pl-[clamp(36px,4vw,75px)] lg:pr-[clamp(28px,3vw,55px)]">
        {/* Left Editorial Column — Exact Proportions & Spacing */}
        <section className="editorial-column min-w-0 flex flex-col lg:h-full lg:pt-[clamp(24px,4vh,42px)] lg:pb-[14px]">
          {/* Avatar */}
          <div className="focus-visual w-[70px] h-[70px] lg:w-[50px] lg:h-[50px] mb-[25px] lg:mb-[16px] rounded-full overflow-hidden shrink-0 bg-[#242424]">
            <img
              src={profile.avatar}
              alt={profile.displayName}
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Introduction — Exact Line Hierarchy + Text-Only Spotlight Hover */}
          <div className="max-w-[840px] text-[clamp(20px,5.2vw,27px)] lg:text-[clamp(16px,1.3vw,20px)] leading-[1.55] lg:leading-[1.45] font-normal">
            <h1 className="focus-line mb-[33px] lg:mb-[clamp(10px,1.8vh,18px)]">
              <span className="focus-text-seg">
                hello, i&apos;m {profile.firstName}. a software developer from{" "}
              </span>
              <span className="focus-pill" style={{ color: "#f27c79" }}>
                india
              </span>
              <span className="focus-text-seg">, {profile.bioIntro}</span>
            </h1>

            <p className="focus-line mb-[33px] lg:mb-[clamp(10px,1.8vh,18px)]">
              <span className="focus-text-seg text-[#999]">
                currently studying at{" "}
              </span>
              <Link
                href="/desk"
                className="focus-pill inline px-[0.25em] pt-[0.05em] pb-[0.1em] rounded-[0.23em] transition hover:brightness-125"
                style={{
                  backgroundColor: "var(--pill-campus-bg)",
                  color: "var(--pill-campus-fg)",
                }}
              >
                {profile.collegeLower}
              </Link>
              <span className="focus-text-seg text-[#999]">, building </span>
              <span className="focus-text-seg text-[#e4e4e4]">
                {profile.currentFocus}
              </span>
            </p>

            <p className="focus-line mb-[33px] lg:mb-[clamp(10px,1.8vh,18px)]">
              <span className="focus-text-seg">
                {profile.sideFocus} find me on{" "}
              </span>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-pill inline px-[0.25em] pt-[0.05em] pb-[0.1em] rounded-[0.23em] transition hover:brightness-125"
                style={{
                  backgroundColor: "var(--pill-git-bg)",
                  color: "var(--pill-git-fg)",
                }}
              >
                github
              </a>
              <span className="focus-text-seg">, </span>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-pill inline px-[0.25em] pt-[0.05em] pb-[0.1em] rounded-[0.23em] transition hover:brightness-125"
                style={{
                  backgroundColor: "var(--pill-lin-bg)",
                  color: "var(--pill-lin-fg)",
                }}
              >
                linkedin
              </a>
              <span className="focus-text-seg">, and </span>
              <a
                href={profile.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-pill inline px-[0.25em] pt-[0.05em] pb-[0.1em] rounded-[0.23em] transition hover:brightness-125"
                style={{
                  backgroundColor: "var(--pill-cf-bg)",
                  color: "var(--pill-cf-fg)",
                }}
              >
                leetcode
              </a>
              <span className="focus-text-seg">.</span>
            </p>

            <p className="focus-line mb-[33px] lg:mb-[clamp(10px,1.8vh,18px)]">
              <span className="focus-text-seg text-[#8e8e8e]">
                got something in mind?{" "}
              </span>
              <a
                href={profile.links.email}
                className="focus-pill inline px-[0.25em] pt-[0.05em] pb-[0.1em] rounded-[0.23em] transition hover:brightness-125"
                style={{
                  backgroundColor: "var(--pill-mail-bg)",
                  color: "var(--pill-mail-fg)",
                }}
              >
                work with me
              </a>
            </p>
          </div>

          {/* Some Things I Built */}
          <section className="mt-[60px] lg:mt-[clamp(8px,1.4vh,18px)]">
            <h2 className="focus-text handwriting text-[19px] lg:text-[17px] text-[#8a8a8a]">
              some things i built
              <span className="inline-block ml-[5px] font-sans not-italic text-[23px] font-light">
                ⤵
              </span>
            </h2>
            <ul className="mt-[20px] lg:mt-[10px] grid gap-[14px] lg:gap-[6px] text-[15px] lg:text-[13px] leading-[1.55] text-[#aaaaaa]">
              {projects.slice(0, 3).map((project) => (
                <li key={project.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredProjectId(project.id)}
                    onMouseLeave={() => setHoveredProjectId(null)}
                    onClick={() => setInspectProject(project)}
                    className="focus-text group text-left cursor-pointer transition hover:text-white"
                  >
                    <span>{project.name}</span>
                    <span className="hidden sm:inline text-[#818181] group-hover:text-white transition">
                      {" "}
                      / {project.oneLiner}
                    </span>
                    <span className="text-[#858585] group-hover:text-white whitespace-nowrap transition">
                      {" "}
                      ↗
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>

          {/* Mobile Horizontal Gallery */}
          <div className="lg:hidden mt-[64px]">
            <div className="flex items-center justify-between mb-[22px]">
              <h2 className="handwriting text-[19px] text-[#8a8a8a]">
                more of my work
                <span className="inline-block ml-[5px] font-sans not-italic text-[23px] font-light">
                  ⤵
                </span>
              </h2>
              <button
                type="button"
                onClick={() => setMarqueePaused((p) => !p)}
                className="grid place-items-center w-8 h-8 rounded-full border border-[#393939] text-[#aaa] hover:text-white hover:border-[#888] cursor-pointer"
                aria-label={marqueePaused ? "Play gallery" : "Pause gallery"}
              >
                {marqueePaused ? "▶" : "❚❚"}
              </button>
            </div>
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-3">
              {galleryProjects.map((project, idx) => (
                <div key={project.id} className="min-w-[min(78vw,330px)]">
                  <ProjectPreviewCard
                    project={project}
                    index={idx}
                    onSelect={setInspectProject}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Out In The Open */}
          <section className="mt-[64px] lg:mt-[clamp(16px,2.5vh,28px)]">
            <div className="flex items-baseline justify-between flex-wrap gap-3">
              <h2 className="focus-text handwriting text-[19px] lg:text-[17px] text-[#8a8a8a]">
                out in the open
              </h2>
              <Link
                href="/desk?tab=experience"
                className="focus-text text-[12px] tracking-normal text-[#929292] hover:text-white transition"
              >
                all contributions ↗
              </Link>
            </div>

            <ul className="focus-visual visual-shelf flex flex-wrap gap-[12px] lg:gap-[10px] mt-[15px] lg:mt-[10px]">
              {milestones.map((item) => (
                <li key={item.id} className="relative group">
                  <button
                    type="button"
                    onClick={() => router.push("/desk?tab=experience")}
                    className="visual-tile w-[56px] h-[56px] lg:w-[46px] lg:h-[46px] rounded-[15px] lg:rounded-[12px] border border-[#353535] bg-[#161616] grid place-items-center relative cursor-pointer transition hover:-translate-y-[3px] hover:border-[#666]"
                    style={{
                      boxShadow: "inset 0 1px 0 #ffffff12, 0 2px 4px #0006",
                    }}
                    aria-label={`${item.title}: ${item.description}`}
                  >
                    <MilestoneEmblem icon={item.icon} />
                    <span
                      className="w-[12px] h-[12px] rounded-full absolute -top-[3px] -right-[3px] border-[3px] border-black"
                      style={{ backgroundColor: item.tint }}
                    />
                  </button>

                  {/* Floating Tooltip */}
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute left-0 bottom-[calc(100%+12px)] w-[240px] p-[12px] rounded-[10px] border border-[#333] bg-[#151515] text-[#ddd] text-[12px] leading-[1.5] tracking-normal opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-opacity duration-150 z-30 shadow-[0_8px_24px_#0008]"
                  >
                    <strong className="block text-white">{item.title}</strong>
                    <span className="block mt-1 text-[#aaa]">
                      {item.description}
                    </span>
                    <small
                      className="block mt-[7px] text-[10px]"
                      style={{ color: item.tint }}
                    >
                      {item.subtitle}
                    </small>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* A Little, Every Day — Exact Layout With Dashed Rule & Hollow Future Cells */}
          <section className="mt-[58px] lg:mt-[clamp(18px,3vh,32px)] min-w-0">
            <div className="relative pt-[7px] border-t border-dashed border-[#282828] tracking-normal">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="focus-text handwriting text-[19px] lg:text-[13px] lg:leading-[16px] text-[#9b9b9b]">
                  a little, every day
                </h2>
                <div className="flex items-baseline gap-4">
                  <p className="focus-text text-[12px] lg:text-[9px] text-[#777] hidden sm:block">
                    {liveTotal.toLocaleString("en-US")} contributions in the displayed period
                  </p>
                  <a
                    href={profile.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-text text-[12px] lg:text-[10px] text-[#9b9b9b] hover:text-white transition"
                  >
                    {profile.handle} ↗
                  </a>
                </div>
              </div>

              <div className="focus-visual overflow-x-auto lg:overflow-x-hidden px-[3px]">
                <div className="min-w-[980px] lg:min-w-0 w-full">
                  <div
                    className="grid mt-[3px] h-[22px] lg:h-[17px] text-[11px] lg:text-[10px] font-mono text-[#929292]"
                    style={{
                      gridTemplateColumns: `repeat(${matrixCols}, minmax(0, 1fr))`,
                    }}
                  >
                    {Array.from({ length: matrixCols }).map((_, col) => {
                      const month = contributionMonths.find(
                        (m) => m.col === col
                      );
                      return <span key={col}>{month ? month.label : ""}</span>;
                    })}
                  </div>

                  <div
                    className="grid gap-[2px]"
                    style={{
                      gridTemplateColumns: `repeat(${matrixCols}, minmax(0, 1fr))`,
                    }}
                  >
                    {matrix.map((row, rIdx) =>
                      row.map((cell, cIdx) => {
                        if (cell.isFuture) {
                          return (
                            <span
                              key={`${rIdx}-${cIdx}`}
                              className="w-[15px] h-[15px] lg:w-[clamp(10px,1vw,13px)] lg:h-[clamp(10px,1vw,13px)] justify-self-center rounded-full border border-[#222]"
                              aria-hidden="true"
                            />
                          );
                        }
                        if (!cell.dateLabel) {
                          return (
                            <span
                              key={`${rIdx}-${cIdx}`}
                              className="w-[15px] h-[15px] lg:w-[clamp(10px,1vw,13px)] lg:h-[clamp(10px,1vw,13px)] justify-self-center"
                              aria-hidden="true"
                            />
                          );
                        }
                        return (
                          <button
                            key={`${rIdx}-${cIdx}`}
                            type="button"
                            onMouseEnter={() =>
                              setHoveredDotText(
                                `${cell.count} ${cell.count === 1 ? "contribution" : "contributions"} on ${cell.dateLabel}${cell.repoHint ? ` · New repo: ${cell.repoHint}` : ""}`
                              )
                            }
                            onMouseLeave={() => setHoveredDotText(null)}
                            onFocus={() =>
                              setHoveredDotText(
                                `${cell.count} ${cell.count === 1 ? "contribution" : "contributions"} on ${cell.dateLabel}${cell.repoHint ? ` · New repo: ${cell.repoHint}` : ""}`
                              )
                            }
                            onBlur={() => setHoveredDotText(null)}
                            className="w-[15px] h-[15px] lg:w-[clamp(10px,1vw,13px)] lg:h-[clamp(10px,1vw,13px)] justify-self-center rounded-full grid place-items-center p-0 border-0 cursor-pointer transition-transform duration-150 hover:scale-125 hover:outline hover:outline-1 hover:outline-white hover:z-10"
                            style={{
                              background: cell.isMilestone
                                ? "transparent"
                                : `var(--dot-${cell.level})`,
                              color: cell.isMilestone
                                ? "#f8ba65"
                                : cell.level > 1
                                ? "#06101c"
                                : "#e4efff",
                              font: cell.isMilestone
                                ? "400 15px/11px Arial, sans-serif"
                                : "600 7px Arial, sans-serif",
                            }}
                            aria-label={`${cell.count} contributions on ${cell.dateLabel}`}
                          >
                            {cell.isMilestone
                              ? "✳"
                              : cell.count > 0
                              ? cell.count
                              : ""}
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 mt-[5px] text-[10px] lg:text-[9px] font-mono text-[#929292]">
                <div className="focus-text leading-[13px]">{dotReadout}</div>
                <div className="focus-visual flex items-center gap-[6px] leading-[13px]">
                  <span>Less</span>
                  {[0, 1, 2, 3, 4].map((lvl) => (
                    <i
                      key={lvl}
                      className="w-[8px] h-[8px] rounded-full inline-block"
                      style={{ background: `var(--dot-${lvl})` }}
                    />
                  ))}
                  <span>More</span>
                  <span className="inline-flex items-center gap-[5px] ml-[8px]">
                    <b className="text-[#f8ba65] text-[13px] font-normal">✳</b>{" "}
                    New repo
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Footer — Exact Match */}
          <footer className="mt-[60px] lg:mt-[26px] pb-[35px] lg:pb-0 text-[18px] leading-[1.4] text-[#8d8d8d]">
            <p className="focus-text mb-[8px]">
              there&apos;s more to explore <span aria-hidden="true">⤵</span>
            </p>
            <div className="flex items-center flex-wrap gap-[12px]">
              <Link
                href="/desk"
                className="focus-pill inline px-[0.25em] pt-[0.05em] pb-[0.1em] rounded-[0.23em] transition hover:brightness-125"
                style={{
                  backgroundColor: "var(--pill-desk-bg)",
                  color: "var(--pill-desk-fg)",
                }}
              >
                open my desk ↗
              </Link>
              <a
                href={profile.links.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-pill inline px-[0.25em] pt-[0.05em] pb-[0.1em] rounded-[0.23em] transition hover:brightness-125"
                style={{
                  backgroundColor: "var(--pill-git-bg)",
                  color: "var(--pill-git-fg)",
                }}
              >
                resume ↗
              </a>
            </div>
            <p className="focus-text mt-[10px] text-[14px] text-[#717171]">
              a little desktop i made for everything else.
            </p>
          </footer>
        </section>

        {/* Right Visual Gallery Column — 100svh & Exact Annotation Placement */}
        <aside className="hidden lg:block relative min-w-0 h-[100svh]">
          <span className="handwriting absolute z-10 top-[30%] right-[calc(100%+15px)] whitespace-nowrap text-[13px] text-[#8a8a8a]">
            some visual stuff{" "}
            <span className="inline-block ml-[12px] font-sans not-italic text-[24px]">
              ⟶
            </span>
          </span>

          <div
            className={`marquee-wrap gallery-mask h-full overflow-hidden ${
              marqueePaused || hoveredProjectId ? "marquee-paused" : ""
            }`}
          >
            <div className="marquee-track">
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  aria-hidden={copy === 1 ? true : undefined}
                  className="flex flex-col gap-[24px] px-[12px] pt-[12px] pb-[36px]"
                >
                  {galleryProjects.map((project, idx) => (
                    <ProjectPreviewCard
                      key={`${copy}-${project.id}`}
                      project={project}
                      index={idx}
                      highlighted={hoveredProjectId === project.id}
                      onSelect={setInspectProject}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Interactive Quick-Inspect Modal */}
      {inspectProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.75)",
            backdropFilter: "blur(6px)",
          }}
          onClick={() => setInspectProject(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border p-6 space-y-4 shadow-2xl animate-rise"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border-strong)",
              color: "var(--text)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-semibold">
                    {inspectProject.name}
                  </h2>
                  <span
                    className="px-2 py-0.5 rounded-md text-xs"
                    style={{
                      backgroundColor: inspectProject.accentBg,
                      color: inspectProject.accent,
                    }}
                  >
                    {inspectProject.category}
                  </span>
                </div>
                <p className="text-xs text-[var(--muted)] mt-1">
                  {inspectProject.year}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setInspectProject(null)}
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
              {inspectProject.description}
            </p>

            <ul className="space-y-1.5 text-xs text-[var(--muted)] list-disc pl-4">
              {inspectProject.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5">
              {inspectProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-0.5 rounded-md text-xs border text-[var(--text)]/85"
                  style={{ borderColor: "var(--border)" }}
                >
                  {tech}
                </span>
              ))}
            </div>

            <div
              className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t text-xs"
              style={{ borderColor: "var(--border)" }}
            >
              <div className="flex items-center gap-2">
                <a
                  href={inspectProject.repoUrl}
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
                {inspectProject.liveUrl && (
                  <a
                    href={inspectProject.liveUrl}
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
              <button
                type="button"
                onClick={() => {
                  const id = inspectProject.id;
                  setInspectProject(null);
                  router.push(`/desk?tab=projects&project=${id}`);
                }}
                className="text-[var(--muted)] hover:text-[var(--text)] cursor-pointer transition"
              >
                open in desk ↗
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
