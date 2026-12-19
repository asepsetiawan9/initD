import type { Metadata } from "next";
import {
  Space_Grotesk,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { Preloader } from "@/components/organisms/Preloader";
import { CustomCursor } from "@/components/atoms/CustomCursor";
import { Navbar } from "@/components/organisms/Navbar";
import { Footer } from "@/components/organisms/Footer";
import { getSiteData } from "@/services/api/site";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export async function generateMetadata(): Promise<Metadata> {
  const { site, raw } = await getSiteData();
  const seoTitle = raw?.settings?.seo?.default_title;
  const seoDesc = raw?.settings?.seo?.default_description;
  const defaultTitle =
    typeof seoTitle === "string" && seoTitle.length > 0
      ? seoTitle
      : `${site.shortName} — Digital Systems & Procurement Studio`;

  return {
    title: {
      default: defaultTitle,
      template: site.seoTitleTemplate,
    },
    description:
      typeof seoDesc === "string" && seoDesc.length > 0
        ? seoDesc
        : site.heroSubtitle ||
          "Company profile & portfolio of Init D Skalaloka (INITIAL DHIQ SKALALOKA). Build Web & Android systems and integrated IT / CCTV procurement.",
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { site } = await getSiteData();

  return (
    <html
      lang="id"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="bg-noise min-h-screen flex flex-col bg-[#090B09] text-[#F4F7F3]">
        <SmoothScrollProvider>
          <Preloader />
          <CustomCursor />
          <Navbar
            links={site.navbarLinks}
            ctaLabel={site.heroPrimaryCtaLabel}
            ctaHref={site.heroPrimaryCtaTarget}
            brandAriaLabel={site.shortName}
          />
          <div className="flex-1">{children}</div>
          <Footer
            fullName={site.fullName}
            socials={site.socials}
            links={site.footerLinks}
            copyrightYear={site.copyrightYear}
          />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
