import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { SmoothScroll } from "@/components/providers/SmoothScroll";

const display = Cormorant_Garamond({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const sans = Montserrat({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} – Studio cưới Cần Thơ`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    title: `${site.name} – Studio cưới Cần Thơ`,
    description: site.description,
    type: "website",
    locale: "vi_VN",
    images: [{ url: "/og.jpg" }],
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#fbf7ef", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  image: `${site.url}/og.jpg`,
  telephone: site.phoneDisplay,
  email: site.email,
  address: { "@type": "PostalAddress", streetAddress: "71–73 Ung Văn Khiêm, P. Tân An", addressLocality: "Cần Thơ", addressCountry: "VN" },
  openingHours: "Mo-Su 09:00-21:00",
  sameAs: [site.social.facebook],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${display.variable} ${sans.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
