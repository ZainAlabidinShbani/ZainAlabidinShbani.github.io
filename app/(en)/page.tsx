import { type Metadata } from "next";
import { HomePage } from "@/components/portfolio/home-page";
import {
  HOME_DESCRIPTION,
  HOME_TITLE,
  LANGUAGE_ALTERNATES,
  OG_LOCALE,
  SITE_NAME,
  SITE_URL,
} from "@/constants/seo-constants";

export const metadata: Metadata = {
  title: {
    absolute: HOME_TITLE,
  },
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: "/",
    languages: LANGUAGE_ALTERNATES,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "profile",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: HOME_TITLE,
    images: [{ url: "/images/social-en.png", width: 1200, height: 630, alt: HOME_TITLE }],
    description: HOME_DESCRIPTION,
    locale: OG_LOCALE,
    firstName: "Zain Alabidin",
    lastName: "Shbani",
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    images: [{ url: "/images/social-en.png", width: 1200, height: 630, alt: HOME_TITLE }],
    description: HOME_DESCRIPTION,
  },
};

export default function Home() {
  return <HomePage locale="en" />;
}
