"use client";
import React, { useRef, useState } from "react";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import { PROJECT_CATEGORIES, projectsData } from "@/data/projects";
import { motion, useInView } from "framer-motion";

const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const filteredProjects =
    activeCategory === "all"
      ? projectsData
      : projectsData.filter((project) => project.categories?.includes(activeCategory));

  return (
    <section id="work" className="scroll-mt-24 border-b border-line py-20 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-xs text-blush">02</span>
            <h2 className="text-3xl font-medium tracking-tight text-paper sm:text-4xl">
              Projets sélectionnés{" "}
              <span className="text-blush" aria-hidden="true">
                ✦
              </span>
            </h2>
          </div>
          <p className="hidden font-mono text-xs uppercase tracking-widest text-paper-faint sm:block">
            {filteredProjects.length} projet{filteredProjects.length > 1 ? "s" : ""}
          </p>
        </div>
        <p className="mb-8 max-w-2xl text-paper-dim">
          Une sélection de projets applicatifs récents — solutions web full-stack,
          applications mobiles, projets IA &amp; Business Intelligence et logiciels de bureau.
          Cliquez sur un projet ou sur &laquo;&nbsp;En savoir plus&nbsp;&raquo; pour explorer ses captures et fonctionnalités.
        </p>

        {/* Category Filter */}
        <div
          className="mb-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filtrer les projets par catégorie"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-widest transition-all ${
                  isActive
                    ? "border-blush bg-blush/15 text-blush"
                    : "border-line text-paper-dim hover:border-blush/50 hover:text-paper"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <ul ref={ref}>
          {filteredProjects.map((project, index) => (
            <motion.li
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: index * 0.06,
                ease: "easeOut",
              }}
            >
              <ProjectCard
                index={index + 1}
                project={project}
                onSelect={setSelectedProject}
              />
            </motion.li>
          ))}
        </ul>
      </motion.div>

      {/* Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default ProjectsSection;
