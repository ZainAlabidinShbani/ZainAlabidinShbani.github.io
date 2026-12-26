import { SIMPLE_ICONS } from "@/constants/simple-icons";

type SimpleIconSlug = keyof typeof SIMPLE_ICONS;

/** A tech logo: a Simple Icons path, or an image in public/logos. */
export type TechLogo =
  | { kind: "icon"; slug: SimpleIconSlug }
  | { kind: "image"; src: string; title: string };

const icon = (slug: SimpleIconSlug): TechLogo => ({ kind: "icon", slug });
const image = (src: string, title: string): TechLogo => ({ kind: "image", src, title });

/**
 * Skill name (as written in skills-constants.ts) → logo. Names without an
 * entry show no logo. Gazebo and MATLAB are not in
 * Simple Icons: their marks come from the projects' own sites / Wikimedia.
 */
export const TECH_LOGOS: Record<string, TechLogo> = {
  "ROS 2": icon("ros"),
  PyTorch: icon("pytorch"),
  OpenCV: icon("opencv"),
  Python: icon("python"),
  "C++": icon("cplusplus"),
  C: icon("c"),
  Git: icon("git"),
  LaTeX: icon("latex"),
  Linux: icon("ubuntu"),
  "Linux (Ubuntu)": icon("ubuntu"),
  SolidWorks: icon("dassaultsystemes"),
  "CATIA V5": icon("dassaultsystemes"),
  Gazebo: image("/logos/gazebo-mark.png", "Gazebo"),
  MATLAB: image("/logos/matlab.png", "MATLAB"),
};
