"use client";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { useState } from "react";
import { projectCategories, projects, type ProjectCategory } from "@/content/projects";
import { ProjectCard } from "./ProjectCard";

export function Portfolio() {
  const [filter, setFilter] = useState<ProjectCategory | "All">("All");
  const count = (c: ProjectCategory | "All") => (c === "All" ? projects.length : projects.filter((p) => p.categories.includes(c)).length);
  const shown = projects.filter((p) => filter === "All" || p.categories.includes(filter));
  return (
    <div className="wrap py-14 sm:py-20">
      <div role="group" aria-label="Filter projects" className="mb-12 flex flex-wrap gap-2.5">
        {(["All", ...projectCategories] as const).map((c) => (
          <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)} className="min-h-12 border border-dusty px-5 font-medium transition-colors hover:border-cream aria-pressed:bg-wine aria-pressed:text-cream">{c} <span className="font-medium">{count(c)}</span></button>
        ))}
      </div>
      <h2 className="sr-only">Projects</h2>
      <p className="sr-only" role="status">{shown.length} projects shown</p>
      <ul className="grid gap-x-8 gap-y-16 md:grid-cols-2 lg:gap-x-12">
        <MotionConfig reducedMotion="user"><AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p, i) => (
            <motion.li key={p.slug} layout exit={{ opacity: 0 }} transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }} className={i % 2 ? "md:mt-20" : ""}><ProjectCard project={p} priority={i < 2} /></motion.li>
          ))}
        </AnimatePresence></MotionConfig>
      </ul>
    </div>
  );
}
