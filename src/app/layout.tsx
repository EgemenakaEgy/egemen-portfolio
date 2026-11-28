import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

// Domain: egemendemir.de. Per NEXT_PUBLIC_SITE_URL überschreibbar (z. B. für Preview-Deployments).
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://egemendemir.de";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Egemen Demir",
  url: siteUrl,
  sameAs: [
    "https://github.com/EgemenakaEgy",
    "https://www.linkedin.com/in/egemen-demir",
  ],
  jobTitle: "Student Digital Media Systems",
  description:
    "Student Digital Media Systems (THM) und staatlich geprüfter kaufmännischer Assistent mit IT-Praxis. Sucht Werkstudenten- und Teilzeitstellen an der Schnittstelle von IT, Wirtschaft und Management.",
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Technische Hochschule Mittelhessen",
    url: "https://www.thm.de",
  },
  alumniOf: [
    { "@type": "EducationalOrganization", name: "Theodor-Heuss-Schule Offenbach am Main" },
    { "@type": "EducationalOrganization", name: "Bethmannschule Frankfurt am Main" },
  ],
  knowsAbout: [
    "Webentwicklung",
    "Webseitenpflege",
    "IT-Support",
    "Projektmanagement",
    "Betriebswirtschaftslehre",
    "Microsoft Office",
  ],
};

const title = "Egemen Demir — IT, Wirtschaft & Management";
const description =
  "Student Digital Media Systems (THM), kaufmännischer Assistent mit IT-Praxis. Sucht Werkstudenten- und Teilzeitstellen in IT, Wirtschaft und Management.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s — Egemen Demir",
  },
  description,
  keywords: [
    "Egemen Demir",
    "Werkstudent",
    "Teilzeit",
    "IT-Projektmanagement",
    "Projektmanagement",
    "Digital Business Management",
    "Business Development",
    "Prozessmanagement",
    "Digitalisierungsmanagement",
    "IT-Administration",
    "IT-Support",
    "Webentwicklung",
    "Digital Media Systems",
    "Technische Hochschule Mittelhessen",
  ],
  authors: [{ name: "Egemen Demir" }],
  creator: "Egemen Demir",
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    locale: "de_DE",
    title,
    description,
    siteName: "Egemen Demir",
    url: siteUrl,
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${jakartaSans.variable} antialiased`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-blue-600 focus:text-white focus:text-[14px] focus:font-semibold focus:px-4 focus:py-2.5 focus:rounded-lg focus:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-600"
        >
          Zum Hauptinhalt springen
        </a>
        {children}
      </body>
    </html>
  );
}
