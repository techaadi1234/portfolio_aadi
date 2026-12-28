"use client";

import React from "react";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectPreviewCardProps {
  project: ProjectItem;
  index: number;
  highlighted?: boolean;
  onSelect?: (project: ProjectItem) => void;
}

export function ProjectPreviewCard({
  project,
  index,
  highlighted = false,
  onSelect,
}: ProjectPreviewCardProps) {
  const tilt = index % 2 === 0 ? "-2deg" : "2deg";

  return (
    <div
      onClick={() => onSelect?.(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect?.(project);
        }
      }}
      className="group relative w-full aspect-[1.65/1] rounded-[16px] border overflow-hidden cursor-pointer transition-all duration-300 select-none"
      style={{
        transform: highlighted
          ? "rotate(0deg) scale(1.03)"
          : `rotate(${tilt})`,
        borderColor: highlighted ? "#666" : "#333",
        backgroundColor: "#202020",
      }}
    >
      {/* Floating Top-Right Pill on Hover */}
      <span className="pointer-events-none absolute top-[12px] right-[12px] z-20 px-[11px] py-[5px] border border-[#525252] rounded-full bg-[#242424e8] text-[#e8e8e8] text-[12px] leading-[1.4] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        {project.name} ↗
      </span>

      {/* Card 1: Agentic Honey-Pot API */}
      {project.previewType === "honeypot" && (
        <div
          className="w-full h-full p-4 flex flex-col justify-between text-xs transition duration-300 group-hover:scale-[1.03]"
          style={{
            background:
              "radial-gradient(circle at 85% 15%, rgba(245,158,11,0.18), transparent 52%), #0c0d10",
            color: "#f3f3f5",
          }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span className="font-semibold tracking-tight text-sm">
                Agentic Honey-Pot
              </span>
            </div>
            <span className="px-2 py-0.5 rounded-full font-mono text-[10px] bg-amber-500/15 text-amber-300 border border-amber-400/25">
              GPT-4 · Redis
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.08]">
              <div className="text-[10px] text-zinc-400">Detection</div>
              <div className="font-mono text-xs text-rose-300 mt-0.5">
                Scam Flag
              </div>
            </div>
            <div className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.08]">
              <div className="text-[10px] text-zinc-400">Session TTL</div>
              <div className="font-mono text-xs text-amber-300 mt-0.5">
                24 hrs
              </div>
            </div>
            <div className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.08]">
              <div className="text-[10px] text-zinc-400">Intel Queue</div>
              <div className="font-mono text-xs text-emerald-300 mt-0.5">
                Retry OK
              </div>
            </div>
          </div>

          <div className="rounded-lg p-2.5 font-mono text-[10px] space-y-0.5 bg-black/75 border border-white/[0.08]">
            <div>
              <span className="text-sky-400">POST</span> /api/honeypot/engage
            </div>
            <div className="text-zinc-400">
              extracted UPI &amp; phishing URL → Redis queue
            </div>
          </div>
        </div>
      )}

      {/* Card 2: KHATA-VERSE (Bright Crisp Light Screen) */}
      {project.previewType === "khataverse" && (
        <div
          className="w-full h-full p-4 flex flex-col justify-between text-xs transition duration-300 group-hover:scale-[1.03]"
          style={{
            background: "linear-gradient(155deg, #ffffff 0%, #f4f3ee 100%)",
            color: "#111114",
          }}
        >
          <div className="flex items-center justify-between text-[10px] text-zinc-500">
            <span className="font-semibold text-zinc-900">khata-verse · pwa</span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-medium">
              live socket.io
            </span>
          </div>

          <div className="text-center space-y-1">
            <div className="text-[17px] font-semibold tracking-tight leading-tight text-zinc-950">
              Campus canteen tabs,
              <br />
              split in real time.
            </div>
            <p className="text-[10px] text-zinc-500">
              12+ JWT endpoints · live inventory sync
            </p>
          </div>

          <div className="flex items-center justify-center gap-1.5">
            <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-800 text-[10px] font-medium">
              MongoDB
            </span>
            <span className="px-2 py-0.5 rounded-md bg-sky-500/15 text-sky-800 text-[10px] font-medium">
              React PWA
            </span>
            <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-900 text-[10px] font-medium">
              Node + JWT
            </span>
          </div>
        </div>
      )}

      {/* Card 3: ChandraAlignn — Deep Vision & Lunar Registration */}
      {project.previewType === "chandra" && (
        <div
          className="w-full h-full p-4 flex flex-col justify-between text-xs transition duration-300 group-hover:scale-[1.03]"
          style={{
            background:
              "radial-gradient(circle at 20% 20%, rgba(168,85,247,0.2), transparent 55%), #0d0c12",
            color: "#f3f3f5",
          }}
        >
          <div className="flex items-center justify-between">
            <span className="font-semibold text-sm">ChandraAlignn</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-300 border border-violet-400/25">
              PyTorch U-Net
            </span>
          </div>

          <svg
            viewBox="0 0 240 86"
            className="w-full h-24 rounded-xl border border-white/[0.08]"
            style={{ backgroundColor: "#08080c" }}
          >
            <path
              d="M44 43 C 80 43, 84 22, 118 22"
              fill="none"
              stroke="#a78bfa"
              strokeWidth="1.8"
              opacity="0.75"
            />
            <path
              d="M44 43 C 80 43, 84 64, 118 64"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="1.8"
              opacity="0.75"
            />
            <path
              d="M118 22 C 155 22, 160 43, 196 43"
              fill="none"
              stroke="#34d399"
              strokeWidth="1.8"
              opacity="0.75"
            />
            <circle cx="44" cy="43" r="11" fill="#2e1065" stroke="#c4b5fd" strokeWidth="1.8" />
            <circle cx="118" cy="22" r="10" fill="#0c4a6e" stroke="#7dd3fc" strokeWidth="1.8" />
            <circle cx="118" cy="64" r="10" fill="#064e3b" stroke="#6ee7b7" strokeWidth="1.8" />
            <circle cx="196" cy="43" r="11" fill="#451a03" stroke="#fcd34d" strokeWidth="1.8" />
          </svg>

          <div className="flex items-center justify-between text-[10px] text-zinc-400">
            <span>Lunar crater landmark fusion</span>
            <span className="text-emerald-400">OpenCV + U-Net</span>
          </div>
        </div>
      )}

      {/* Card 4: Vanaspati AI */}
      {project.previewType === "vanaspati" && (
        <div
          className="w-full h-full p-4 flex flex-col justify-between text-xs transition duration-300 group-hover:scale-[1.03]"
          style={{
            background:
              "radial-gradient(circle at 80% 15%, rgba(16,185,129,0.22), transparent 55%), #091310",
            color: "#f3f3f5",
          }}
        >
          <div className="flex items-center justify-between">
            <span className="font-semibold text-sm">{project.name}</span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/25 text-[10px]">
              AYUSH Garden
            </span>
          </div>
          <div className="space-y-1">
            <div className="text-xs font-medium text-white">
              Virtual Medicinal Plant Explorer
            </div>
            <div className="text-[10px] text-emerald-200/75">
              Uses · plant parts · preparation · precautions
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, 3).map((s) => (
              <span
                key={s}
                className="px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/[0.08] text-[10px]"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Card 5: Terminal / Tools / DSA */}
      {project.previewType === "terminal" && (
        <div
          className="w-full h-full p-4 flex flex-col justify-between text-xs transition duration-300 group-hover:scale-[1.03]"
          style={{
            background:
              "radial-gradient(circle at 85% 15%, rgba(129,140,248,0.2), transparent 52%), #0c0d12",
            color: "#f3f3f5",
          }}
        >
          <div className="flex items-center justify-between">
            <span className="font-semibold text-sm">{project.name}</span>
            <span className="px-2 py-0.5 rounded-full font-mono text-[10px] bg-indigo-500/20 text-indigo-300 border border-indigo-400/25">
              {project.category}
            </span>
          </div>
          <div className="rounded-lg p-2.5 font-mono text-[10px] space-y-1 bg-black/75 border border-white/[0.08]">
            <div>
              <span className="text-sky-400">$</span> git status · {project.year}
            </div>
            <div className="text-zinc-400 truncate">{project.oneLiner}</div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, 3).map((s) => (
              <span
                key={s}
                className="px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/[0.08] text-[10px]"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Card 6: Web / Full-Stack Metrics */}
      {project.previewType === "metrics" && (
        <div
          className="w-full h-full p-4 flex flex-col justify-between text-xs transition duration-300 group-hover:scale-[1.03]"
          style={{
            background:
              "radial-gradient(circle at 80% 10%, rgba(59,130,246,0.32), transparent 55%), #090d16",
            color: "#f3f3f5",
          }}
        >
          <div className="flex items-center justify-between">
            <span className="font-semibold text-sm">{project.name}</span>
            <span className="px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-400/25 text-[10px]">
              {project.category}
            </span>
          </div>

          <div className="space-y-0.5">
            <div className="text-xs font-medium text-white truncate">
              {project.oneLiner}
            </div>
            <div className="text-[10px] text-sky-200/75">
              {project.stack.join(" · ")}
            </div>
          </div>

          <div className="flex items-end gap-1.5 h-12">
            <div className="flex-1 rounded-t bg-sky-900/70" style={{ height: "42%" }} />
            <div className="flex-1 rounded-t bg-sky-700/80" style={{ height: "68%" }} />
            <div className="flex-1 rounded-t bg-sky-600/85" style={{ height: "54%" }} />
            <div className="flex-1 rounded-t bg-sky-500" style={{ height: "88%" }} />
            <div className="flex-1 rounded-t bg-cyan-400" style={{ height: "74%" }} />
            <div className="flex-1 rounded-t bg-emerald-400" style={{ height: "98%" }} />
          </div>
        </div>
      )}
    </div>
  );
}
