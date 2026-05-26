import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AppProvider } from "../context/AppContext";
import Navbar from "../components/Navbar";
import CursorGlow from "../components/CursorGlow";
import SearchModal from "../components/SearchModal";
import MobileDrawer from "../components/MobileDrawer";
import ReadingProgressBar from "../components/ReadingProgressBar";
import BackToTop from "../components/BackToTop";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "600", "700"],
  display: "swap",
  preload: true,
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["600", "700"],
  display: "swap",
  preload: true,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "RajnishDocs - Docs You'll Actually Enjoy Reading 📚",
  description: "Learn coding so simply, even a 6th grader gets it! Mac-friendly programming guides written for complete beginners by Rajnish Kumar.",
  metadataBase: new URL("https://rajnish-docs.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "RajnishDocs - Docs You'll Actually Enjoy Reading 📚",
    description: "Learn coding so simply, even a 6th grader gets it! Mac-friendly programming guides written for complete beginners by Rajnish Kumar.",
    url: "https://rajnish-docs.vercel.app",
    siteName: "RajnishDocs",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "RajnishDocs - Docs You'll Actually Enjoy Reading 📚",
    description: "Learn coding so simply, even a 6th grader gets it! Mac-friendly programming guides written for complete beginners by Rajnish Kumar.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><linearGradient id="g" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="%237c3aed"/><stop offset="50%" stop-color="%2306b6d4"/><stop offset="100%" stop-color="%2310b981"/></linearGradient></defs><path d="M5 6C5 6 10 8.5 16 8.5C22 8.5 27 6 27 6V23C27 23 22 25.5 16 25.5C10 25.5 5 23 5 23V6Z" stroke="url(%23g)" stroke-width="2" fill="none"/><path d="M16 8.5C11 8.5 6 6 6 6V22C6 22 11 24.5 16 24.5V8.5Z" fill="url(%23g)" opacity="0.6"/><path d="M16 8.5C21 8.5 26 6 26 6V22C26 22 21 24.5 16 24.5V8.5Z" fill="url(%23g)" opacity="0.6"/><path d="M16 5V26.5" stroke="%23ffffff" stroke-width="2.5"/></svg>',
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased font-sans bg-slate-50 dark:bg-brand-darkBg text-slate-800 dark:text-brand-textDark transition-colors duration-300 min-h-screen flex flex-col`}
      >
        <AppProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-violet-600 focus:text-white focus:rounded-xl focus:font-bold focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-violet-500"
          >
            Skip to content
          </a>
          <ReadingProgressBar />
          <Navbar />
          <main id="main-content" className="flex-grow pt-20">
            {children}
          </main>
          <CursorGlow />
          <SearchModal />
          <MobileDrawer />
          <BackToTop />
        </AppProvider>
      </body>
    </html>
  );
}
