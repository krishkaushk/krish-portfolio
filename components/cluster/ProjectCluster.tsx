"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import AlbumCard from "./AlbumCard";
import ProjectDetailScreen from "@/components/ui/ProjectDetailScreen";
import { PROJECTS } from "@/data/portfolio";

interface ProjectClusterProps {
  category: "personal" | "professional";
  label: string;
  /** Spacing around the row; the last row on the page needs more room below. */
  className?: string;
}

export default function ProjectCluster({ category, label, className = "pt-8 pb-4" }: ProjectClusterProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const visibleProjects = PROJECTS.filter(
    (p) => !p.hidden && (p.category ?? "personal") === category
  );
  const activeProject = visibleProjects.find((p) => p.id === openId);

  // Deep link from the About page: /?project=<id> opens that project's detail
  // screen. Each row only opens ids from its own category, so exactly one
  // row responds. Read from window (not useSearchParams) to keep the home
  // page statically rendered without a Suspense boundary.
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("project");
    if (id && visibleProjects.some((p) => p.id === id)) setOpenId(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const close = () => {
    setOpenId(null);
    // Drop ?project= so a refresh or Back doesn't reopen the screen.
    if (window.location.search.includes("project=")) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  };

  return (
    <div className={`relative ${className}`}>
      <div className="px-6 max-w-5xl mx-auto w-full">
        <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-highlight">{label}</p>
      </div>

      {/*
        Mobile: a static 2-column grid (no scrolling) — a lone last card in
        an odd-length list spans both columns so it sits centered instead of
        stranded on the left.
        Desktop (md+): single row, never wraps — scrolls horizontally if it
        doesn't fit. overflow-x-auto forces overflow-y to auto too (CSS spec
        quirk), so generous vertical padding here keeps the hover lift/shadow
        from getting clipped at the scroll container's edges.
      */}
      <div className="md:overflow-x-auto py-8">
        <div className="grid grid-cols-2 justify-items-center gap-x-3 gap-y-10 px-6 max-w-5xl mx-auto md:flex md:flex-nowrap md:items-center md:justify-center md:gap-x-6 md:w-full">
          {visibleProjects.map((project, i) => {
            const isLastOdd = visibleProjects.length % 2 === 1 && i === visibleProjects.length - 1;
            return (
              <div key={project.id} className={isLastOdd ? "col-span-2" : undefined}>
                <AlbumCard project={project} index={i} onOpen={() => setOpenId(project.id)} />
              </div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {activeProject && (
          <ProjectDetailScreen project={activeProject} onClose={close} />
        )}
      </AnimatePresence>
    </div>
  );
}
