import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { GlobalShaderLayer } from "@/components/canvas/GlobalShaderLayer";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display-face",
  weight: ["500", "600", "700"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://melston-portfolio.vercel.app"),
  title: {
    default: "Melston Jaisel Sequeira — Full-Stack Developer & AI/ML Engineer",
    template: "%s | Melston Jaisel Sequeira",
  },
  description:
    "Portfolio of Melston Jaisel Sequeira — Full-Stack Developer, Software Engineer, Data Engineer, and AI/ML Developer pursuing MCA at PES University, Bengaluru.",
  keywords: [
    "Melston Jaisel Sequeira",
    "Full-Stack Developer",
    "Software Engineer",
    "Data Engineer",
    "AI ML Developer",
    "Next.js Portfolio",
    "PES University MCA",
    "Bengaluru Developer",
  ],
  authors: [{ name: "Melston Jaisel Sequeira" }],
  creator: "Melston Jaisel Sequeira",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://melston-portfolio.vercel.app",
    siteName: "Melston Jaisel Sequeira",
    title: "Melston Jaisel Sequeira — Full-Stack Developer & AI/ML Engineer",
    description:
      "Building digital experiences through code and intelligence. Explore full-stack applications, multi-tenant data platforms, and applied AI/ML systems.",
    images: [
      {
        url: "/images/melston-portrait.png",
        width: 1200,
        height: 1500,
        alt: "Melston Jaisel Sequeira",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Melston Jaisel Sequeira — Full-Stack Developer & AI/ML Engineer",
    description:
      "Full-Stack Developer, Software Engineer, Data Engineer, and AI/ML Builder at PES University.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#060204",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-[#060204] text-[#FAF7F7] antialiased selection:bg-[#9F1239]/45 selection:text-white">
        {/* Persistent GPU Fluid-Aurora Shader Background Across Route Transitions */}
        <GlobalShaderLayer />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
