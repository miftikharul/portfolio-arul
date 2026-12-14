
"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Monitor,
  Server,
  Database,
  ArrowDown,
  BriefcaseBusiness,
  Rocket,
  Award,
} from "lucide-react";

import { projectData } from "../data/projects";

const architecture = [
  {
    title: "Client / UI Layer",
    description: "Next.js & Tailwind CSS • Responsive Interface",
    icon: Monitor,
    color: "blue",
  },
  {
    title: "RESTful API Layer",
    description: "Laravel Framework • Secure Request Handling",
    icon: Server,
    color: "purple",
  },
  {
    title: "Data Store",
    description: "MySQL • Database Management",
    icon: Database,
    color: "cyan",
  },
] as const;

const colorStyles = {
  blue: {
    icon: "bg-blue-500/10 text-blue-400",
    hover: "hover:border-blue-400/30",
    line: "from-blue-400/60 to-purple-400/60",
  },
  purple: {
    icon: "bg-purple-500/10 text-purple-400",
    hover: "hover:border-purple-400/30",
    line: "from-purple-400/60 to-cyan-400/60",
  },
  cyan: {
    icon: "bg-cyan-500/10 text-cyan-400",
    hover: "hover:border-cyan-400/30",
    line: "",
  },
};

export default function About() {
  const statistics = [
    {
      label: "Experience",
      value: "Internship",
      icon: BriefcaseBusiness,
    },
    {
      label: "Projects",
      value: projectData.length.toString(),
      icon: Rocket,
    },
    {
      label: "Certified",
      value: "BNSP",
      icon: Award,
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#080e19] px-6 py-20 md:py-24"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-500/[0.06] blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-indigo-500/[0.06] blur-[100px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
            About Me
          </p>

          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
            Know More{" "}
            <span className="gradient-text">About Me</span>
          </h2>

          <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-blue-500" />

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-400">
            A little introduction about my background, experience, and
            approach to building digital solutions.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left: System Architecture */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="surface relative overflow-hidden rounded-3xl border border-white/10 bg-[#0d1523]/80 p-6 shadow-2xl sm:p-8">
              {/* Card Header */}
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-white">
                    Application Architecture
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    How digital systems work together
                  </p>
                </div>

                <div className="rounded-xl border border-blue-400/20 bg-blue-400/10 p-2.5 text-blue-400">
                  <Server size={19} />
                </div>
              </div>

              {/* Architecture Flow */}
              <div className="space-y-2">
                {architecture.map((item, index) => {
                  const Icon = item.icon;
                  const styles = colorStyles[item.color];

                  return (
                    <React.Fragment key={item.title}>
                      <motion.div
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.2 }}
                        className={`group flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 transition-colors ${styles.hover}`}
                      >
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${styles.icon}`}
                        >
                          <Icon size={20} />
                        </div>

                        <div className="min-w-0">
                          <h3 className="text-sm font-semibold text-slate-100">
                            {item.title}
                          </h3>

                          <p className="mt-1 text-[11px] leading-relaxed text-slate-500 sm:text-xs">
                            {item.description}
                          </p>
                        </div>

                        <div className="ml-auto hidden h-2 w-2 shrink-0 rounded-full bg-blue-400/60 sm:block" />
                      </motion.div>

                      {index !== architecture.length - 1 && (
                        <div className="flex justify-center py-0.5">
                          <div
                            className={`flex h-7 items-center justify-center bg-gradient-to-b ${styles.line}`}
                          >
                            <ArrowDown
                              size={15}
                              className="text-blue-300"
                            />
                          </div>
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              {/* Card Footer */}
              <div className="mt-7 flex items-center gap-2 border-t border-white/[0.07] pt-5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />

                <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-slate-500">
                  System Development Overview
                </p>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -bottom-3 -right-3 -z-10 h-24 w-24 rounded-br-3xl border-b border-r border-blue-400/30" />
            <div className="absolute -left-3 -top-3 -z-10 h-24 w-24 rounded-tl-3xl border-l border-t border-blue-400/30" />
          </motion.div>

          {/* Right: Professional Content */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-blue-400">
                Who I Am
              </p>

              <h3 className="text-xl font-bold leading-snug text-white sm:text-2xl">
                Passionate About{" "}
                <span className="gradient-text">
                  Building & Improving
                </span>{" "}
                Digital Solutions
              </h3>
            </div>

            <div className="space-y-4 text-justify text-sm leading-7 text-slate-400">
              <p>
                I am an Information Technology graduate from{" "}
                <span className="font-medium text-slate-200">
                  Brawijaya University
                </span>{" "}
                with a strong focus on building functional and scalable
                information systems. My academic background in vocational
                studies has equipped me with a practical approach to solving
                digital problems through efficient code.
              </p>

              <p>
                During my internships as a{" "}
                <span className="font-medium text-slate-200">
                  Full-Stack Developer at SG8 Group
                </span>{" "}
                and{" "}
                <span className="font-medium text-slate-200">
                  Web Developer at PT Gatraco
                </span>
                , I managed end-to-end application lifecycles. I specialize
                in architecting{" "}
                <span className="font-medium text-blue-400">
                  RESTful APIs using Laravel
                </span>{" "}
                and crafting seamless user interfaces with{" "}
                <span className="font-medium text-blue-400">
                  Next.js and Tailwind CSS
                </span>
                .
              </p>

              <p>
                I am deeply committed to{" "}
                <span className="italic text-slate-200">
                  clean code principles
                </span>{" "}
                and optimized database management. Whether it's a complex
                enterprise system or a refined UI/UX design in{" "}
                <span className="font-medium text-slate-200">Figma</span>,
                I aim to deliver meaningful digital experiences that align
                with both user expectations and business goals.
              </p>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-3 gap-3 border-t border-white/10 pt-6">
              {statistics.map((stat) => {
                const Icon = stat.icon;

                return (
                  <motion.div
                    key={stat.label}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-3 text-center transition-colors hover:border-blue-400/30 sm:p-4"
                  >
                    <Icon
                      size={18}
                      className="mx-auto mb-3 text-blue-400"
                    />

                    <p className="text-sm font-bold text-white sm:text-base">
                      {stat.value}
                    </p>

                    <p className="mt-1 text-[9px] font-semibold uppercase tracking-wider text-slate-500 sm:text-[10px]">
                      {stat.label}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
