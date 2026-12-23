import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { profile } from "@/lib/data";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const title = `${profile.shortName} | ${profile.role}`;
const description = `${profile.name}, ${profile.role} in ${profile.location}. ${profile.bio}`;

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to your real domain when you deploy.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title,
  description,
  keywords: [
    profile.name,
    profile.shortName,
    profile.role,
    "React",
    "Next.js",
    "Laravel",
    "Node.js",
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    title,
    description,
    type: "website",
    ...(profile.image && {
      images: [{ url: profile.image, alt: profile.name }],
    }),
  },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = {
  themeColor: "#0b0f14",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
