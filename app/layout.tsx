import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "RILLIX | Creative Studio", description: "Podcasting, launch videos and tech media by RILLIX." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

