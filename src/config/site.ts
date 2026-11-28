import { brand } from "./brand";

export const siteConfig = {
  name: brand.name,
  description: brand.description,
  url: brand.url,
  ogImage: "/images/og-image.jpg",
  keywords: [
    "cleaning services",
    "professional cleaning",
    "residential cleaning",
    "commercial cleaning",
    "laundry services",
    "upholstery cleaning",
    "concierge services",
    "home organisation",
    "Alexis and Co",
  ],
};

export const defaultMetadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${brand.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website" as const,
    locale: "en_GB",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" as const },
  },
};
