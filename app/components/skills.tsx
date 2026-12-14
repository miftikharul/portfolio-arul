
"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Server,
  Palette,
  Database,
  GitBranch,
  Layers,
  Globe,
  Workflow,
  TestTube2,
  ClipboardCheck,
  Bug,
  Play,
  FileCheck,
  Terminal,
  GitPullRequest,
} from "lucide-react";

const skillCategories = [
  {
    title: "Frontend & Design",
    icon: Code2,
    description: "Building responsive and user-friendly interfaces.",
    items: [
      "Next.js & React",
      "Tailwind CSS",
      "Figma (UI/UX)",
      "HTML & JavaScript",
    ],
  },
  {
    title: "Backend & Tools",
    icon: Server,
    description: "Developing application logic and data management.",
    items: [
      "Laravel (PHP)",
      "MySQL & PostgreSQL",
      "GitHub / Version Control",
      "RESTful API Development",
    ],
  },
];

const qaSkills = [
  {
    title: "Manual Testing",
    icon: ClipboardCheck,
    items: [
      "Functional Testing",
      "UI Testing",
      "Test Scenario & Test Case Design",
      "Positive & Negative Testing",
      "Test Execution",
    ],
  },
  {
    title: "Bug Management",
    icon: Bug,
    items: [
      "Bug Finding & Reporting",
      "Severity & Priority",
      "Retesting",
      "Regression Testing",
      "STLC Fundamentals",
    ],
  },
  {
    title: "Automation Testing",
    icon: Play,
    items: [
      "Playwright with TypeScript",
      "Locators & Assertions",
      "Test Hooks",
      "Page Object Model (POM)",
      "Reusable Fixtures",
    ],
  },
];

const techIcons = [
  { name: "Figma", icon: Palette },
  { name: "HTML & CSS", icon: Globe },
  { name: "MySQL", icon: Database },
  { name: "Laravel", icon: Server },
  { name: "Next.js", icon: Layers },
  { name: "React", icon: Code2 },
  { name: "PostgreSQL", icon: Database },
  { name: "Git & GitHub", icon: GitBranch },
  { name: "Tailwind CSS", icon: Palette },
  { name: "Draw.io", icon: Workflow },
  { name: "Playwright", icon: TestTube2 },
  { name: "TypeScript", icon: Terminal },
  { name: "GitHub Actions", icon: GitPullRequest },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#080e19] px-6 py-20 md:py-24"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-40 top-10 h-80 w-80 rounded-full bg-blue-500/[0.06] blur-[100px]" />
      <div className="pointer-events-none absolute -left-40 bottom-10 h-80 w-80 rounded-full bg-cyan-500/[0.04] blur-[100px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
            My Expertise
          </p>

          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
            Technical <span className="gradient-text">Skills</span>
          </h2>

          <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-blue-500" />

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-400">
            Skills and technologies I have developed through hands-on
            projects, application development, and software testing practice.
          </p>
        </motion.div>

        {/* Development Skills */}
        <div className="mb-10">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-white">
              Development Skills
            </h3>

            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Frontend, UI/UX, backend development, and database management.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {skillCategories.map((category, index) => {
              const Icon = category.icon;

              return (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="rounded-3xl border border-blue-400/10 bg-white/[0.035] p-6 backdrop-blur-sm transition-colors duration-300 hover:border-blue-400/25"
                >
                  {/* Card Header */}
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-400/10 text-blue-400">
                      <Icon size={19} />
                    </div>

                    <h4 className="text-sm font-bold text-white">
                      {category.title}
                    </h4>
                  </div>

                  {/* Description */}
                  <p className="mb-5 text-xs leading-5 text-slate-400">
                    {category.description}
                  </p>

                  {/* Skill List */}
                  <ul className="space-y-3">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs leading-5 text-slate-400"
                      >
                        <FileCheck
                          size={14}
                          className="mt-0.5 shrink-0 text-blue-400"
                        />

                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Software Quality Assurance */}
        <div className="mb-16">
          <div className="mb-6">
            <div className="mb-2 flex items-center gap-2">
              <TestTube2 size={18} className="text-cyan-400" />

              <h3 className="text-lg font-bold text-white">
                Software Quality Assurance
              </h3>
            </div>

            <p className="text-xs text-slate-500 sm:text-sm">
              Manual and automation testing skills developed through practical
              testing projects.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {qaSkills.map((category, index) => {
              const Icon = category.icon;

              return (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="rounded-3xl border border-cyan-400/10 bg-white/[0.035] p-6 backdrop-blur-sm transition-colors duration-300 hover:border-cyan-400/25"
                >
                  {/* Card Header */}
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-400">
                      <Icon size={19} />
                    </div>

                    <h4 className="text-sm font-bold text-white">
                      {category.title}
                    </h4>
                  </div>

                  {/* Skill List */}
                  <ul className="space-y-3">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs leading-5 text-slate-400"
                      >
                        <FileCheck
                          size={14}
                          className="mt-0.5 shrink-0 text-cyan-400"
                        />

                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Technologies */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-8 text-center">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
              My Tech Stack
            </p>

            <h3 className="text-lg font-bold text-white sm:text-xl">
              Technologies & Tools
            </h3>

            <p className="mt-2 text-xs text-slate-500 sm:text-sm">
              Development and testing tools used in my projects and practice.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {techIcons.map((tech, index) => {
              const Icon = tech.icon;

              return (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.04,
                  }}
                  whileHover={{ y: -5 }}
                  className="group flex flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.035] px-3 py-6 transition-colors duration-300 hover:border-blue-400/30 hover:bg-blue-400/[0.05]"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition-transform duration-300 group-hover:scale-110">
                    <Icon size={20} />
                  </div>

                  <span className="text-center text-xs font-semibold text-slate-400 transition-colors group-hover:text-white">
                    {tech.name}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
