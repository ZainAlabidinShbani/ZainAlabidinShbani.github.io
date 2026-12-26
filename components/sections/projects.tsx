"use client";

import { useEffect, useState, type FC } from "react";
import { useMediaQuery } from "react-responsive";
import { ProjectDetails } from "@/components/portfolio/project-details";
import { PinnedShowcase } from "@/components/projects/pinned-showcase";
import { ProjectsHeader } from "@/components/projects/projects-header";
import { MoreProjects } from "@/components/projects/more-projects";
import { VerticalProjects } from "@/components/projects/vertical-projects";
import { useContent } from "@/components/i18n/locale-provider";
import { useHasMounted } from "@/hooks/use-has-mounted";
import { type Project } from "@/types/portfolio-types";

export const Projects: FC = () => {
  const compactLayout = useMediaQuery({
    query: "(max-width: 1023px), (max-height: 719px)",
  });
  const mounted = useHasMounted();
  const [active, setActive] = useState<Project | null>(null);
  const { projects } = useContent();

  // Old project permalinks open the matching case study after hydration.
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("project");
    const project = projects.find((item) => String(item.id) === id);
    if (!project) return;
    const frame = requestAnimationFrame(() => {
      setActive(project);
      window.history.replaceState(window.history.state, "", "#work");
    });
    return () => cancelAnimationFrame(frame);
  }, [projects]);

  const pinned = mounted && !compactLayout;

  return (
    <section id="work" className="relative">
      <ProjectsHeader total={projects.length} />

      {pinned ? (
        <PinnedShowcase onOpen={setActive} />
      ) : (
        <div className="c-space">
          <VerticalProjects onOpen={setActive} />
        </div>
      )}

      <MoreProjects />

      {active && (
        <ProjectDetails {...active} closeModal={() => setActive(null)} />
      )}
    </section>
  );
};
