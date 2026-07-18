import { Sora, Inter } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://benjamindigital.netlify.app"),
  title: "Benjamin Digital Agency — Premium AI Web Development Agency",
  description:
    "Benjamin Digital Agency builds AI-powered websites, Shopify stores, WordPress sites, SEO systems, chatbots, and UI/UX design for brands that want to move fast and look premium.",
  keywords: [
    "Web Agency",
    "AI website development",
    "Shopify development",
    "WordPress development",
    "AI chatbots",
    "UI UX design",
    "SEO agency",
  ],
  openGraph: {
    title: "Benjamin Digital Agency — Premium AI Web Development Agency",
    description:
      "AI-powered websites, e-commerce, SEO, and chatbots — designed and shipped fast.",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable}`}>
      <body className="font-body antialiased bg-base-950 selection:bg-accent-500">
        {children}
      </body>
    </html>
  );
}
