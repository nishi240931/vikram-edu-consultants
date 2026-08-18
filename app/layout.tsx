import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar/Navbar";
import { Footer } from "@/components/footer/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vikrameduconsultants.com"),
  title: {
    default: "Vikram Edu Consultants | International Education & Study Abroad Guidance",
    template: "%s | Vikram Edu Consultants",
  },
  description:
    "International study abroad education consultancy in Vijayawada. Profile-based counselling, university shortlisting, and application & visa support for USA, UK, Europe, Australia, Ireland, South Korea, Japan, and New Zealand.",
  keywords: [
    "study abroad consultancy",
    "study abroad consultants",
    "study abroad consultants in Vijayawada",
    "study in USA",
    "study in UK",
    "study in Europe",
    "study in Australia",
    "study in Ireland",
    "study in South Korea",
    "study in Japan",
    "study in New Zealand",
    "overseas education counselling",
    "Vikram Edu Consultants",
  ],
  authors: [{ name: "Vikram Edu Consultants" }],
  creator: "Vikram Edu Consultants",
  publisher: "Vikram Edu Consultants",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://vikrameduconsultants.com",
    title: "Vikram Edu Consultants | Study Abroad Consultancy in Vijayawada",
    description:
      "Find the right country, course & university based on your profile. Free personalized counselling for USA, UK, Europe, Australia & more.",
    siteName: "Vikram Edu Consultants",
    images: [
      {
        url: "/images/logo.png",
        width: 800,
        height: 800,
        alt: "Vikram Edu Consultants Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vikram Edu Consultants | Study Abroad Guidance",
    description: "Personalized counselling for international higher education. USA, UK, Europe, Australia, and more.",
    images: ["/images/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/images/logo.png",
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Vikram Edu Consultants",
    url: "https://vikrameduconsultants.com",
    logo: "https://vikrameduconsultants.com/images/logo.png",
    telephone: "+91-98852-98821",
    email: "info@vikrameduconsultants.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "FF 1, Seetharama Residency, Yenamalakuduru",
      addressLocality: "Vijayawada",
      postalCode: "520007",
      addressCountry: "IN",
    },
    description:
      "International education consultancy assisting students with overseas higher education, profile evaluation, university shortlisting, and visa guidance.",
    areaServed: "India",
  };

  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-ivory-100 text-navy-800 antialiased selection:bg-gold-500 selection:text-navy-950">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
