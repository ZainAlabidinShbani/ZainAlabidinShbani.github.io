import { HERO_LOCATION, HERO_NAME, HERO_ROLE } from "./hero-constants";
import { CONTACT_EMAIL, MY_SOCIALS } from "./social-constants";

/**
 * Set NEXT_PUBLIC_SITE_URL to the live domain before deploying.
 * The fallback only makes local builds work.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://zainalabidinshbani.github.io"
).replace(/\/$/, "");

export const absoluteUrl = (path: string) =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

export const SITE_NAME = `${HERO_NAME} | Robotics Portfolio`;

export const SITE_TITLE = `${HERO_NAME} | ${HERO_ROLE}`;

export const SITE_DESCRIPTION =
  "Zain Alabidin Shbani studies Artificial Perception and Robotics at Université Clermont Auvergne. Explore projects in computer vision, trustworthy AI and autonomous robotics.";
export const SITE_TAGLINE =
  "Computer Vision, Trustworthy AI & Autonomous Robotics";
export const OG_LOCALE = "en_US";
export const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "";
export const SITE_KEYWORDS = [
  HERO_NAME,
  HERO_LOCATION,
  "Computer vision",
  "Trustworthy AI",
  "Autonomous robotics",
  "ROS 2",
];
export const HOME_TITLE = SITE_TITLE;
export const HOME_DESCRIPTION = SITE_DESCRIPTION;
export const SITE_SECTIONS = [
  ["home", "Home"],
  ["about", "About"],
  ["news", "Highlights"],
  ["focus", "Research interests"],
  ["work", "Projects"],
  ["experience", "Experience"],
  ["education", "Education"],
  ["honours", "Honours and competitions"],
  ["skills", "Skills and certificates"],
  ["contact", "Contact"],
].map(([id, name]) => ({ hash: "#" + id, name, description: name }));
export const SOCIAL_PROFILES = MY_SOCIALS.map((social) => social.href);
export const CONTACT_POINT_EMAIL = CONTACT_EMAIL;
export const HERO_ROLE_FR =
  "Étudiant en master 2 de perception artificielle et robotique";
export const SITE_NAME_FR = HERO_NAME + " | Portfolio robotique";
export const SITE_TITLE_FR = HERO_NAME + " | " + HERO_ROLE_FR;
export const SITE_DESCRIPTION_FR =
  "Zain Alabidin Shbani, étudiant à l’Université Clermont Auvergne. Projets de vision par ordinateur, d’IA de confiance et de robotique autonome.";
export const SITE_TAGLINE_FR =
  "Vision par ordinateur, IA de confiance et robotique autonome";
export const OG_LOCALE_FR = "fr_FR";
export const SITE_KEYWORDS_FR = [HERO_NAME, HERO_LOCATION, SITE_TAGLINE_FR];
export const LANGUAGE_ALTERNATES = { en: "/", fr: "/fr/", "x-default": "/" };
