
"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  Code2,
  Layers3,
  ArrowUpRight,
} from "lucide-react";

const experiences = [
  {
    id: 1,
    position: "Full-Stack Developer Intern",
    company: "PT Dwitunggal Jaya Pratama Maju (SG8 Group)",
    location: "Central Jakarta, Indonesia",
    period: "December 2025 – June 2026",
    category: "Full-Stack Development",
    description: [
      "Designed and implemented RESTful APIs using Laravel, supporting seamless data exchange between frontend and backend systems.",
      "Redesigned and developed responsive and user-friendly web interfaces using Next.js, improving usability through responsive UI design and optimized component structure.",
    ],
    technologies: ["Laravel", "Next.js", "RESTful API", "Responsive UI"],
  },
  {
    id: 2,
    position: "Web Developer Intern",
    company: "PT Gatraco Mitra Sejahtera",
    location: "Jakarta, Indonesia",
    period: "September 2024 – March 2025",
    category: "Web Development",
    description: [
      "Managed the end-to-end development of an online tutoring platform.",
      "Collaborated on UI/UX improvements to ensure the platform met educational accessibility standards.",
    ],
    technologies: ["Web Development", "UI/UX Design"],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#070b12] px-6 py-20 md:py-24"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute left-0 top-1/3 h-80 w-80 rounded-full bg-blue-500/[0.06] blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-cyan-500/[0.05] blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
            Career Journey
          </p>

          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
            Work <span className="gradient-text">Experience</span>
          </h2>

          <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-blue-500" />

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-400">
            My professional journey, internship experiences, and contributions
            in web development.
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute bottom-8 left-[19px] top-8 w-px bg-gradient-to-b from-blue-500/70 via-cyan-500/40 to-transparent md:left-[23px]" />

          <div className="space-y-10">
            {experiences.map((experience, index) => (
              <motion.div
                key={experience.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                className="relative pl-12 md:pl-16"
              >
                {/* Timeline Icon */}
                <div className="absolute left-0 top-7 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-blue-400/30 bg-[#0d1728] text-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.12)] md:h-12 md:w-12">
                  {index === 0 ? (
                    <Code2 size={19} />
                  ) : (
                    <BriefcaseBusiness size={19} />
                  )}
                </div>

                {/* Experience Card */}
                <div className="group rounded-2xl border border-white/10 bg-white/[0.035] p-6 shadow-xl backdrop-blur-sm transition-all duration-300 hover:border-blue-400/30 hover:bg-white/[0.05] sm:p-8">
                  {/* Category and Period */}
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-blue-400">
                      {experience.category}
                    </span>

                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <CalendarDays size={14} className="text-blue-400" />
                      {experience.period}
                    </div>
                  </div>

                  {/* Position */}
                  <h3 className="text-lg font-bold text-white transition-colors group-hover:text-blue-300 sm:text-xl">
                    {experience.position}
                  </h3>

                  {/* Company */}
                  <p className="mt-2 text-sm font-semibold text-blue-400">
                    {experience.company}
                  </p>

                  {/* Location */}
                  <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                    <MapPin size={14} />
                    {experience.location}
                  </div>

                  {/* Divider */}
                  <div className="my-6 h-px bg-white/[0.07]" />

                  {/* Responsibilities */}
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
                      Key Responsibilities
                    </h4>

                    {experience.description.map((item, itemIndex) => (
                      <div
                        key={itemIndex}
                        className="flex items-start gap-3"
                      >
                        <ArrowUpRight
                          size={15}
                          className="mt-1 shrink-0 text-blue-400"
                        />

                        <p className="text-xs leading-7 text-slate-400 sm:text-sm">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Technologies */}
                  <div className="mt-7">
                    <div className="mb-3 flex items-center gap-2">
                      <Layers3 size={14} className="text-blue-400" />
                      <h4 className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
                        Technologies & Skills
                      </h4>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {experience.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-medium text-slate-300 transition-colors hover:border-blue-400/30 hover:text-blue-300"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
