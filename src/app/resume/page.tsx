"use client";

import React from "react";
import Link from "next/link";
import {
  experiences,
  milestones,
  profile,
  projects,
  skillsByCategory,
} from "@/data/portfolio";

export default function ResumePage() {
  return (
    <div className="min-h-screen px-4 sm:px-8 py-8">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Top Controls (hidden when printing) */}
        <div className="flex items-center justify-between text-xs print:hidden">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-[var(--muted)] hover:text-[var(--text)]">
              ← home
            </Link>
            <Link href="/desk" className="text-[var(--muted)] hover:text-[var(--text)]">
              desk
            </Link>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="px-3 py-1.5 rounded-lg cursor-pointer transition hover:opacity-90"
            style={{
              backgroundColor: "var(--pill-desk-bg)",
              color: "var(--pill-desk-fg)",
            }}
          >
            print / save pdf
          </button>
        </div>

        {/* Printable Resume Sheet */}
        <article
          className="rounded-2xl border p-6 sm:p-8 space-y-6 print:border-0 print:p-0"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <header
            className="pb-4 border-b flex flex-col sm:flex-row sm:items-end justify-between gap-3"
            style={{ borderColor: "var(--border)" }}
          >
            <div>
              <h1 className="text-xl font-semibold">{profile.displayName}</h1>
              <p className="text-xs text-[var(--muted)] mt-1">
                {profile.college} · {profile.degree} ({profile.batch}) · {profile.city}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs text-[var(--muted)]">
              <span>{profile.links.phone}</span>
              <a href={profile.links.email} className="hover:underline">
                {profile.links.emailAddress}
              </a>
              <a href={profile.links.github} className="hover:underline">
                github
              </a>
              <a href={profile.links.linkedin} className="hover:underline">
                linkedin
              </a>
              <a href={profile.links.leetcode} className="hover:underline">
                leetcode
              </a>
              <a href={profile.links.codechef} className="hover:underline">
                codechef
              </a>
            </div>
          </header>

          <section className="space-y-2">
            <h2 className="text-xs uppercase tracking-wider text-[var(--muted)]">
              education
            </h2>
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">
                {profile.collegeFull}
              </span>
              <span className="text-xs text-[var(--muted)]">{profile.batch}</span>
            </div>
            <p className="text-xs text-[var(--muted)]">
              {profile.coursework}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xs uppercase tracking-wider text-[var(--muted)]">
              experience &amp; leadership
            </h2>
            {experiences.map((exp) => (
              <div key={exp.id} className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">
                    {exp.role} · <span className="font-normal text-[var(--muted)]">{exp.org}</span>
                  </span>
                  <span className="text-xs text-[var(--muted)]">{exp.period}</span>
                </div>
                <ul className="list-disc pl-4 text-xs text-[var(--muted)] space-y-1">
                  {exp.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="space-y-3">
            <h2 className="text-xs uppercase tracking-wider text-[var(--muted)]">
              featured projects
            </h2>
            {projects.slice(0, 5).map((proj) => (
              <div key={proj.id} className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">
                    {proj.name}{" "}
                    <span className="text-xs font-normal text-[var(--muted)]">
                      ({proj.stack.join(", ")})
                    </span>
                  </span>
                  <span className="text-xs text-[var(--muted)]">{proj.year}</span>
                </div>
                <ul className="list-disc pl-4 text-xs text-[var(--muted)] space-y-1">
                  {proj.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="space-y-2">
            <h2 className="text-xs uppercase tracking-wider text-[var(--muted)]">
              achievements &amp; coding profiles
            </h2>
            <ul className="list-disc pl-4 text-xs text-[var(--muted)] space-y-1">
              {milestones.map((m) => (
                <li key={m.id}>
                  <span className="font-medium text-[var(--text)]">
                    {m.title}
                  </span>{" "}
                  — {m.subtitle} ({m.description})
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-1.5">
            <h2 className="text-xs uppercase tracking-wider text-[var(--muted)]">
              technical skills
            </h2>
            <p className="text-xs text-[var(--muted)] leading-relaxed">
              {skillsByCategory.All.join(" · ")}
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
