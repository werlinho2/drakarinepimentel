import type { Metadata } from "next";
import { Bodoni_Moda, Poppins } from "next/font/google";
import "./globals.css";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://drakarinepimentel.com.br"),
  title: {
    default: "Dra. Karine Pimentel | Ortodontia de Alta Performance em Vitória, ES",
    template: "%s | Dra. Karine Pimentel",
  },
  description: "Ortodontia humanizada e estética avançada em Vitória, Espírito Santo. Especialista em Ortodontia e Invisalign Doctor. Agende sua avaliação para transformar seu sorriso.",
  keywords: ["Ortodontista Vitória", "Invisalign Doctor Vitória", "Aparelho Estético", "Dentista Vitória ES", "Karine Pimentel", "Ortopedia Infantil", "Aparelho Fixo", "Bruxismo"],
  authors: [{ name: "Dra. Karine Pimentel" }],
  creator: "Dra. Karine Pimentel",
  openGraph: {
    title: "Dra. Karine Pimentel | Especialista em Ortodontia",
    description: "Ortodontia humanizada, Invisalign e estética avançada em Vitória, ES. Agende sua avaliação para transformar seu sorriso.",
    url: "https://drakarinepimentel.com.br",
    siteName: "Dra. Karine Pimentel Ortodontia",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/dra-karine.png",
        width: 800,
        height: 600,
        alt: "Dra. Karine Pimentel - Ortodontista em Vitória",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dra. Karine Pimentel | Especialista em Ortodontia",
    description: "Ortodontia humanizada, Invisalign e estética avançada em Vitória, ES.",
    images: ["/dra-karine.png"],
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
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  "name": "Dra. Karine Pimentel Ortodontia",
  "image": "https://drakarinepimentel.com.br/dra-karine.png",
  "@id": "https://drakarinepimentel.com.br",
  "url": "https://drakarinepimentel.com.br",
  "telephone": "+5527997718589",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "R. Fortunato Ramos, 245 - sala 1203 - Santa Lúcia",
    "addressLocality": "Vitória",
    "addressRegion": "ES",
    "postalCode": "29055-290",
    "addressCountry": "BR"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": -20.3015,
    "longitude": -40.2985
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday"
    ],
    "opens": "08:00",
    "closes": "18:00"
  },
  "sameAs": [
    "https://www.instagram.com/drakarinepimentel"
  ],
  "priceRange": "$$"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`h-full antialiased scroll-smooth ${bodoni.variable} ${poppins.variable}`}
    >
      <body className="min-h-full flex flex-col bg-background text-text-main font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <main className="flex-1 flex flex-col">
          {children}
        </main>
      </body>
    </html>
  );
}
