import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header/Header";
import { Footer } from "@/components/layout/Footer/Footer";
import { ZaloChat } from "@/components/shared/ZaloChat";
import { BackToTop } from "@/components/shared/BackToTop";
import { PhoneFloat } from "@/components/shared/PhoneFloat";
import { siteConfig } from "@/data/siteConfig";

const font = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-primary",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.seo.defaultTitle,
    template: siteConfig.seo.titleTemplate,
  },
  description: siteConfig.seo.defaultDescription,
  keywords: siteConfig.seo.defaultKeywords,
  icons: {
    icon: "/images/logo/logo.png",
    shortcut: "/images/logo/logo.png",
    apple: "/images/logo/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [{ url: siteConfig.seo.ogImage }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi" className={font.variable}>
      <body className="font-primary antialiased bg-white text-gray-900">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />

        {/* Floating widgets */}
        <ZaloChat phone={siteConfig.contact.zalo} />
        <PhoneFloat phone={siteConfig.contact.hotline} />
        <BackToTop />
      </body>
    </html>
  );
}