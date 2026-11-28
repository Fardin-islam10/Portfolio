import type { Metadata, Viewport } from "next";
import { DM_Mono, DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import { MotionProviders } from "@/components/providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { profile, profileDescription, profileTitle } from "@/data/profile";
import { hasResume } from "@/lib/files";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const themeScript = `(function(){
  try {
    var stored = localStorage.getItem("theme");
    var theme = stored
      ? stored === "dark" ? "dark" : "light"
      : window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "light");
  }
})();`;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FBF6F0" },
    { media: "(prefers-color-scheme: dark)", color: "#1B1410" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: profileTitle,
    template: `%s | ${profile.name}`,
  },
  description: profileDescription,
  keywords: [
    "S M Fardin Islam",
    "Frontend Engineer",
    "Frontend Developer",
    "Web Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Accessibility",
    "Node.js",
    "Computer Science",
    "AIUB",
    "Portfolio",
  ],
  authors: [{ name: profile.name, url: profile.github }],
  creator: profile.name,
  openGraph: {
    type: "website",
    url: profile.siteUrl,
    siteName: profile.name,
    title: profileTitle,
    description: profileDescription,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: profileTitle,
    description: profileDescription,
    creator: profile.githubHandle,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/icon.svg",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  description: profileDescription,
  email: `mailto:${profile.email}`,
  url: profile.siteUrl,
  sameAs: [profile.github, profile.linkedin],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: profile.university,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const resumeAvailable = hasResume();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${dmSans.variable} ${dmMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="relative flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only z-[100] rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <MotionProviders>
          <noscript>
            <div
              style={{
                maxWidth: "64rem",
                margin: "0 auto",
                padding: "6rem 1.25rem 2rem",
              }}
            >
              <h1>{profile.name}</h1>
              <p>{profile.title}</p>
              <p>{profile.tagline}</p>
              <ul>
                <li>
                  Email:{" "}
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </li>
                <li>
                  GitHub:{" "}
                  <a href={profile.github} rel="noreferrer noopener">
                    {profile.github}
                  </a>
                </li>
                <li>
                  LinkedIn:{" "}
                  <a href={profile.linkedin} rel="noreferrer noopener">
                    {profile.linkedin}
                  </a>
                </li>
              </ul>
            </div>
          </noscript>
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 bg-noise opacity-[0.035]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[560px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,var(--color-glow-top),transparent_70%)]"
          />
          <Navbar hasResume={resumeAvailable} />
          <main id="main" className="z-10 flex-1">
            {children}
          </main>
          <Footer />
        </MotionProviders>
      </body>
    </html>
  );
}