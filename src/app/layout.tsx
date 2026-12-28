import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SoundProvider } from "@/components/SoundProvider";
import { CommandPalette } from "@/components/CommandPalette";
import { profile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `${profile.displayName} — Software Developer`,
  description: `${profile.bioIntro} Studying at ${profile.college}.`,
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="ink" suppressHydrationWarning>
      <body className="min-h-screen antialiased selection:bg-white/15">
        <ThemeProvider>
          <SoundProvider>
            {children}
            <CommandPalette />
          </SoundProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
