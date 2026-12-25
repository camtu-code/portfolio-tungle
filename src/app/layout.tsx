import type { Metadata } from "next";
import { PROFILE } from "@/data/profile";
import { Inter } from "next/font/google";
import "./globals.css";
import "./portfolio.css";
import { Suspense } from "react";
import PageViewTracker from "@/components/PageViewTracker";
import SmoothScroll from "@/components/SmoothScroll";
import ThemeToggle from "@/components/ThemeToggle";
import MobileNav from "@/components/MobileNav";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tungledev.id.vn"),
  title: {
    default: "Le Thanh Tung | AI Application & Backend Developer",
    template: "%s | Lê Thanh Tùng (TungLeDev)",
  },
  description:
    "AI application and backend developer in Hanoi. Carevia policy guardrails, agent reliability, operational telemetry and user-facing backend services. Explore dated engineering evidence and selected source code.",
  keywords: [
    "Lê Thanh Tùng",
    "Le Thanh Tung",
    "Tung Le",
    "TungLeDev",
    "tungledev.id.vn",
    "S2G",
    "S2G Study",
    "S2G Study Together",
    "Admin S2G",
    "Admin S2G Study Together",
    "Tác giả S2G",
    "Founder S2G",
    "s2gstudy.com",
    "S2G StudyStream",
    "Phòng học trực tuyến S2G",
    "Study Together Vietnam",
    "Lê Thanh Tùng S2G",
    "Lập trình viên Fullstack",
    "Fullstack Software Engineer",
    "AI Engineer Vietnam",
    "Carevia",
    "VinUni AI Thực Chiến",
    "CogniAssess",
    "cna.io.vn",
    "Next.js Developer Vietnam",
    "Lập trình viên Hà Nội",
  ],
  authors: [{ name: "Lê Thanh Tùng", url: "https://tungledev.id.vn" }],
  creator: "Lê Thanh Tùng",
  publisher: "Lê Thanh Tùng",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "https://tungledev.id.vn",
  },
  openGraph: {
    type: "profile",
    firstName: "Tùng",
    lastName: "Lê Thanh",
    username: "tungledev",
    gender: "male",
    locale: "en_US",
    url: "https://tungledev.id.vn",
    title: "Le Thanh Tung | AI Application & Backend Developer",
    description:
      "Carevia agent reliability and policy guardrails, S2G realtime infrastructure, and selected engineering work with dated evidence.",
    siteName: "TungLeDev - Admin S2G Study Together",
    images: [
      {
        url: "/logo.png",
        width: 1405,
        height: 378,
        alt: "Lê Thanh Tùng (TungLeDev) - Admin S2G Study Together & Fullstack Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Le Thanh Tung | AI Application & Backend Developer",
    description:
      "AI applications, policy guardrails and backend systems. Carevia Lab case study, selected source code and current CV.",
    images: ["/logo.png"],
    creator: "@tungledev",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
    shortcut: "/favicon.ico",
  },
  verification: {
    google: "HMGUbvZwqyZSQxVKguq0d8YvE32AJHIZmFAiZP1o5aU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`} data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var t=localStorage.getItem('theme-preference');document.documentElement.dataset.theme=t==='light'||t==='dark'?t:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}catch(e){document.documentElement.dataset.theme=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}})()` }} />
        {/* JSON-LD Schema Structured Data for Google Knowledge Graph & Rich Snippets */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  "@id": "https://tungledev.id.vn/#person",
                  "name": "Lê Thanh Tùng",
                  "alternateName": ["Tung Le", "TungLeDev", "Admin S2G", "Admin S2G Study Together", "Tác giả S2G"],
                  "jobTitle": "AI Application & Backend Developer",
                  "url": "https://tungledev.id.vn",
                  "image": "https://tungledev.id.vn/logo.png",
                  "sameAs": [
                    "https://s2gstudy.com",
                    PROFILE.github,
                    PROFILE.linkedin
                  ],
                  "address": {
                    "@type": "PostalAddress",
                    "addressLocality": "Hà Nội",
                    "addressCountry": "VN"
                  },
                  "alumniOf": [
                    {
                      "@type": "EducationalOrganization",
                      "name": "Đại học Giao thông Vận tải (UTC)"
                    },
                    {
                      "@type": "EducationalOrganization",
                      "name": "Cao đẳng Bách khoa Việt Nam"
                    }
                  ],
                  "knowsAbout": [
                    "S2G Study Together",
                    "Phòng học trực tuyến S2G",
                    "Fullstack Development",
                    "Next.js",
                    "React",
                    "Node.js",
                    "FastAPI",
                    "Python",
                    "LangGraph",
                    "Artificial Intelligence",
                    "Oracle Cloud VPS",
                    "MariaDB"
                  ]
                },
                {
                  "@type": "WebApplication",
                  "@id": "https://s2gstudy.com/#webapp",
                  "name": "S2G Study Together",
                  "alternateName": ["S2G Study", "S2G StudyStream", "S2G"],
                  "applicationCategory": "EducationalApplication",
                  "operatingSystem": "All",
                  "url": "https://s2gstudy.com",
                  "author": { "@id": "https://tungledev.id.vn/#person" },
                  "creator": { "@id": "https://tungledev.id.vn/#person" },
                  "maintainer": { "@id": "https://tungledev.id.vn/#person" },
                  "description": "Nền tảng phòng học ảo Study Together kết nối học sinh, sinh viên tự học trực tuyến với hơn 1.000 thành viên."
                },
                {
                  "@type": "WebSite",
                  "@id": "https://tungledev.id.vn/#website",
                  "url": "https://tungledev.id.vn",
                  "name": "TungLeDev - Admin S2G Study Together & Portfolio Lê Thanh Tùng",
                  "description": "Portfolio & Blog của Lê Thanh Tùng (TungLeDev), Admin S2G Study Together, lập trình viên Fullstack & AI tại Hà Nội.",
                  "publisher": { "@id": "https://tungledev.id.vn/#person" },
                  "inLanguage": "en"
                }
              ]
            }),
          }}
        />
      </head>
      <body className="antialiased min-h-screen relative">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SmoothScroll>
          <Suspense fallback={null}>
            <PageViewTracker />
          </Suspense>
          
          <header className="site-header">
            <div className="site-header-inner">
              <a href="/#home" className="wordmark" aria-label="TungLeDev home"><span className="wordmark-symbol" aria-hidden="true">tl.</span><span>TungLe<span className="wordmark-accent">Dev</span></span></a>
              <div className="header-actions"><MobileNav /><ThemeToggle /></div>
            </div>
          </header>
          <main id="main-content" tabIndex={-1} className="site-main">
            {children}
          </main>
        </SmoothScroll>
      </body>
    </html>
  );
}
