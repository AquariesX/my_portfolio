import type { Metadata } from "next";
import "@fontsource/jetbrains-mono/300.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import "@fontsource/jetbrains-mono/700.css";
import "./globals.css";
import MotionProvider from "@/components/ui/MotionProvider";

export const metadata: Metadata = {
  title: "Qasim | Software Engineer & Flutter Developer",
  description:
    "Portfolio of Qasim - Software Engineer specializing in Flutter mobile development, full-stack web development, and UI/UX design.",
  keywords: [
    "Flutter Developer",
    "Software Engineer",
    "Next.js",
    "React",
    "Full-Stack",
    "Mobile Developer",
  ],
  authors: [{ name: "Qasim" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="bg-night text-white antialiased"
        style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
      >
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
