import type { Metadata } from "next";
import Script from "next/script";
import { Nunito } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { COMPANY_INFO } from "@/data/corporate";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY_INFO.domain),
  title: {
    default: "Mayora Solutions — vision to VALUE",
    template: "%s | Mayora Solutions",
  },
  icons: {
    icon: [{ url: "/images/mayora-mark.png", type: "image/png" }],
    shortcut: "/images/mayora-mark.png",
    apple: "/images/mayora-mark.png",
  },
  description:
    "Mayora Solutions builds modular websites, Android applications, managed cloud hosting, and technical SEO optimization. vision to VALUE.",
  keywords: [
    "Mayora Solutions",
    "Modular Software Engineering",
    "Business Website Development",
    "Android Application Development",
    "Managed Cloud Hosting",
    "Technical SEO Optimization",
  ],
  openGraph: {
    title: "Mayora Solutions — vision to VALUE",
    description:
      "Modular business websites, Android applications, cloud hosting, and technical SEO built cleanly from vision to VALUE.",
    type: "website",
    siteName: "Mayora Solutions",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mayora Solutions — vision to VALUE",
    description:
      "Clean websites, Android apps, managed hosting, and technical SEO engineered with modular precision.",
  },
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
        },
      }
    : {}),
};

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: COMPANY_INFO.name,
  slogan: COMPANY_INFO.quote,
  url: COMPANY_INFO.domain,
  email: COMPANY_INFO.email,
  description: COMPANY_INFO.positioning,
  serviceType: [
    "Website Development",
    "Android Application Development",
    "Cloud Hosting & Deployment",
    "Technical SEO Optimization",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#0A0A0A] font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${GA_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
