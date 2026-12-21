import { Inter, Playfair_Display } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RegisterSW from "@/components/RegisterSW";
import { IMAGEM_OG_PADRAO, THEME_COLOR, siteUrl } from "@/config/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-playfair",
});

export const metadata = {
  title: "Missa em Teresina - Encontre sua celebração",
  description:
    "Encontre horários de missas, igrejas, confissões e celebrações católicas em Teresina.",
  authors: [{ name: "Primeira Classe - Desenvolvimento de Sistemas" }],
  keywords: [
    "missa em teresina",
    "horários de missa",
    "igrejas em teresina",
    "celebração católica",
    "paróquias em teresina",
  ],
  manifest: "/manifest.json",
  alternates: {
    canonical: siteUrl("/"),
  },
  verification: {
    google: "G7ojn3x3KGM5CgX3PX8uubYLal8LRVcM2g2kYcOanKE",
  },
  appleWebApp: {
    capable: true,
    title: "Horário de Missa",
  },
  icons: {
    icon: [
      { url: "/img/logo/favicon32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/img/logo/favicon192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/img/logo/favicon180x180.png",
  },
  openGraph: {
    type: "website",
    siteName: "Missa em Teresina",
    title: "Missa em Teresina - Encontre sua celebração",
    description:
      "Encontre horários de missas, igrejas, confissões e celebrações católicas em Teresina.",
    url: siteUrl("/"),
    locale: "pt_BR",
    images: [
      {
        url: IMAGEM_OG_PADRAO,
        width: 1200,
        height: 630,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@missaemteresina",
    title: "Missa em Teresina - Encontre sua celebração",
    description:
      "Encontre horários de missas, igrejas, confissões e celebrações católicas em Teresina.",
    images: [IMAGEM_OG_PADRAO],
  },
};

export const viewport = {
  themeColor: THEME_COLOR,
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br" data-scroll-behavior="smooth" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.3.0/css/all.min.css"
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <RegisterSW />
      </body>
    </html>
  );
}