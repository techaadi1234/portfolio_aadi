"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { usePortfolioTheme } from "./ThemeProvider";
import { useSound } from "./SoundProvider";
import { profile } from "@/data/portfolio";

export function CommandPalette() {
  const { cmdOpen, setCmdOpen, theme, toggleTheme } = usePortfolioTheme();
  const { enabled: soundOn, toggle: toggleSound } = useSound();
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (!cmdOpen) setQuery("");
  }, [cmdOpen]);

  if (!cmdOpen) return null;

  const items = [
    {
      label: "home — editorial overview",
      hint: "/",
      action: () => router.push("/"),
    },
    {
      label: "desk — skills, profile & notes",
      hint: "/desk",
      action: () => router.push("/desk"),
    },
    {
      label: "projects — all featured builds",
      hint: "/desk?tab=projects",
      action: () => router.push("/desk?tab=projects"),
    },
    {
      label: "experience — roles & campus lead",
      hint: "/desk?tab=experience",
      action: () => router.push("/desk?tab=experience"),
    },
    {
      label: "achievements — hackathons & milestones",
      hint: "/desk?tab=achievements",
      action: () => router.push("/desk?tab=achievements"),
    },
    {
      label: "notes — short technical writeups",
      hint: "/desk?tab=notes",
      action: () => router.push("/desk?tab=notes"),
    },
    {
      label: `switch theme to ${theme === "ink" ? "warm paper" : "matte ink"}`,
      hint: "theme",
      action: () => toggleTheme(),
    },
    {
      label: soundOn ? "mute interface sounds" : "unmute interface sounds",
      hint: "sound",
      action: () => toggleSound(),
    },
    {
      label: "open resume pdf",
      hint: "pdf ↗",
      action: () => window.open(profile.links.resume, "_blank", "noopener,noreferrer"),
    },
    {
      label: "github profile",
      hint: "external ↗",
      action: () => window.open(profile.links.github, "_blank", "noopener,noreferrer"),
    },
    {
      label: "copy email address",
      hint: profile.links.emailAddress,
      action: () => {
        void navigator.clipboard?.writeText(profile.links.emailAddress);
      },
    },
    {
      label: "send an email",
      hint: "mailto",
      action: () => {
        window.location.href = profile.links.email;
      },
    },
  ].filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4"
      style={{
        backgroundColor: "rgba(8, 8, 10, 0.62)",
        backdropFilter: "blur(6px)",
      }}
      onClick={() => setCmdOpen(false)}
    >
      <div
        className="w-full max-w-md rounded-2xl border shadow-2xl overflow-hidden animate-rise"
        style={{
          backgroundColor: "var(--surface)",
          borderColor: "var(--border-strong)",
          color: "var(--text)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center justify-between gap-2 px-4 py-3 border-b text-xs"
          style={{ borderColor: "var(--border)" }}
        >
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="jump anywhere..."
            className="w-full bg-transparent outline-none text-sm placeholder:text-[var(--muted)]"
          />
          <button
            type="button"
            onClick={() => setCmdOpen(false)}
            className="px-2 py-0.5 rounded-md text-xs cursor-pointer shrink-0"
            style={{
              backgroundColor: "var(--surface-alt)",
              color: "var(--muted)",
            }}
          >
            esc
          </button>
        </div>

        <div className="p-2 space-y-1 max-h-72 overflow-y-auto">
          {items.length === 0 ? (
            <div className="px-3 py-4 text-xs text-center text-[var(--muted)]">
              nothing matches &ldquo;{query}&rdquo;
            </div>
          ) : (
            items.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  item.action();
                  setCmdOpen(false);
                }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs transition hover:bg-[var(--surface-alt)] cursor-pointer"
              >
                <span>{item.label}</span>
                <span className="text-[var(--muted)]">{item.hint}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
