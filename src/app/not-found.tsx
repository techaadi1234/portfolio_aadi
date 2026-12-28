import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-3 px-6 text-center">
      <h1 className="text-xl font-medium">page not found</h1>
      <Link
        href="/"
        className="px-3 py-1.5 rounded-md text-sm transition hover:brightness-125"
        style={{
          backgroundColor: "var(--pill-desk-bg)",
          color: "var(--pill-desk-fg)",
        }}
      >
        back home ↗
      </Link>
    </main>
  );
}
