"use client";

import React, { useEffect, useRef } from "react";
import { usePortfolioTheme } from "./ThemeProvider";

export function DotFieldCanvas({
  className = "h-[76px]",
}: {
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -999,
    y: -999,
    active: false,
  });
  const { theme } = usePortfolioTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const render = (time: number) => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const gap = 14;
      const cols = Math.floor((w - 16) / gap);
      const rows = Math.floor((h - 14) / gap);
      const offsetX = (w - (cols - 1) * gap) / 2;
      const offsetY = (h - (rows - 1) * gap) / 2;

      const ptr = pointerRef.current;
      const isDark = theme === "ink";

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * gap;
          const y = offsetY + r * gap;

          let boost = 0;
          if (ptr.active) {
            const dx = x - ptr.x;
            const dy = y - ptr.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 78) {
              boost = 1 - dist / 78;
            }
          } else {
            const wave = Math.sin(time * 0.0018 + c * 0.35 + r * 0.25);
            if (wave > 0.72) {
              boost = (wave - 0.72) * 1.4;
            }
          }

          const radius = 1.2 + boost * 1.2;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);

          if (boost > 0.08) {
            ctx.fillStyle = isDark
              ? `rgba(81, 162, 255, ${0.28 + boost * 0.65})`
              : `rgba(37, 99, 235, ${0.25 + boost * 0.65})`;
          } else {
            ctx.fillStyle = isDark
              ? "rgba(255, 255, 255, 0.14)"
              : "rgba(17, 17, 20, 0.14)";
          }
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          active: true,
        };
      }}
      onMouseLeave={() => {
        pointerRef.current.active = false;
      }}
      className={`w-full rounded-xl border block cursor-crosshair ${className}`}
      style={{
        backgroundColor: theme === "ink" ? "#09090b" : "#f4f2ec",
        borderColor: "var(--border)",
      }}
      aria-label="Interactive ambient dot grid"
    />
  );
}
