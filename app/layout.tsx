import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Structure Drafting — project scaffolds, drawn to scale",
  description:
    "Pick a stack, pick an architecture, get a folder tree drawn like a blueprint — and a real zip to build from.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-blueprint-800 bg-grid bg-grid text-blueprint-paper font-sans antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
