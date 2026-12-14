
"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ExternalLink,
  FolderOpen,
  Code2,
  TestTube2,
  Layers3,
  ArrowUpRight,
} from "lucide-react";

import { projectData, type Project } from "../data/projects";

const filters = ["All", "Development", "QA", "Design"] as const;

function ProjectCard({ project }: { project: Project }) {
  const isQA = project.cat === "QA";

  const CoverIcon = isQA
    ? TestTube2
    : project.cat === "Design"
      ? Layers3
      : Code2;

  const hasGitHub = Boolean(project.github) && project.github !== "#";
  const hasDemo = Boolean(project.demo) && project.demo !== "#";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] shadow-xl backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-blue-400/40"
    >
      {/* Project Image / Cover */}
      <div className="relative aspect-video w-full overflow-hidden border-b border-white/5 bg-[#0b1422]">
        {project.img ? (
          <img
            src={project.img}
            alt={project.title}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#101e35] via-[#0b1422] to-[#080e19]">
            <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl" />
            <div className="absolute -bottom-16 -left-10 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl" />

            <div className="relative flex flex-col items-center gap-3">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-400/10 text-blue-400 shadow-lg shadow-blue-500/10">
                <CoverIcon size={32} />
              </div>

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
                {isQA ? "Quality Assurance" : "Full-Stack Development"}
              </span>
            </div>
          </div>
        )}

        {/* Category Badge */}
        <div className="absolute left-4 top-4">
          <span
            className={`rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md ${
              isQA
                ? "border-cyan-400/30 bg-cyan-400/10 text-cyan-300"
                : project.cat === "Design"
                  ? "border-purple-400/30 bg-purple-400/10 text-purple-300"
                  : "border-blue-400/30 bg-blue-400/10 text-blue-300"
            }`}
          >
            {project.cat === "Development" ? "Development" : project.cat}
          </span>
        </div>

        {/* Link Overlay */}
        {(hasGitHub || hasDemo) && (
          <div className="absolute inset-0 flex items-center justify-center gap-4 bg-[#020408]/80 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
            {hasDemo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-white p-3 text-blue-600 shadow-lg transition-transform hover:scale-110"
                title="Live Preview"
                aria-label={`Live preview of ${project.title}`}
              >
                <ExternalLink size={20} />
              </a>
            )}

            {hasGitHub && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-white p-3 text-blue-600 shadow-lg transition-transform hover:scale-110"
                title="Source Code"
                aria-label={`Source code of ${project.title}`}
              >
                <FolderOpen size={20} />
              </a>
            )}
          </div>
        )}
      </div>

      {/* Project Content */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div className="mb-5">
          <h3 className="mb-3 text-base font-bold leading-snug tracking-tight text-white transition-colors group-hover:text-blue-400 sm:text-lg">
            {project.title}
          </h3>

          <p className="line-clamp-4 text-xs leading-6 text-slate-400 sm:text-sm">
            {project.desc}
          </p>
        </div>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 border-t border-white/5 pt-4">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className={`rounded-md border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                isQA
                  ? "border-cyan-400/10 bg-cyan-400/[0.05] text-cyan-300"
                  : "border-white/5 bg-white/5 text-blue-400"
              }`}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Project Link */}
        {hasGitHub && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-slate-400 transition-colors hover:text-blue-400"
          >
            View Source Code
            <ArrowUpRight size={15} />
          </a>
        )}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<string>("All");

  const filtered =
    filter === "All"
      ? projectData
      : projectData.filter((project) => project.cat === filter);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#070b12] px-6 py-20 md:py-24"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-500/[0.05] blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-cyan-500/[0.04] blur-[100px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
            My Work
          </p>

          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
            Featured <span className="gradient-text">Projects</span>
          </h2>

          <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-blue-500" />

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-400">
            A collection of my development and software quality assurance
            projects, built through academic work and hands-on practice.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {filters.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`rounded-full border px-5 py-2 text-xs font-semibold transition-all duration-300 ${
                filter === category
                  ? "border-blue-500 bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.3)]"
                  : "border-white/10 bg-white/[0.035] text-slate-400 hover:border-blue-400/40 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </motion.div>

        {/* Bottom Note */}
        <p className="mt-10 text-center text-xs leading-6 text-slate-500">
          More projects and practical work will be added as I continue
          developing my skills.
        </p>
      </div>
    </section>
  );
}
