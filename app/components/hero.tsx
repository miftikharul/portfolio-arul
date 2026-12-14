
"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  Code2,
  Terminal,
  Layers3,
} from "lucide-react";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/miftikharul",
    icon: "github",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/miftikharul",
    icon: "linkedin",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/mhmmd.iftikharul?igsh=MXVnc2x1YXAyeDI3eQ%3D%3D&utm_source=qr",
    icon: "instagram",
  },
];

const specialties = [
  {
    icon: Code2,
    label: "Full-Stack Developer",
  },
  {
    icon: Layers3,
    label: "Frontend Developer",
  },
  {
    icon: Terminal,
    label: "Software QA",
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-16 pt-32 md:pt-28"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-glow absolute inset-0 opacity-40" />

        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />

        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-indigo-600/10 blur-[120px]" />

        <div className="absolute right-[15%] top-[20%] h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_25px_5px_rgba(59,130,246,0.4)]" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="order-2 flex flex-col items-start lg:order-1"
        >
          {/* Intro Label */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/[0.07] px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-300">
              Welcome to my portfolio
            </span>
          </div>

          {/* Main Heading */}
          <div className="space-y-4">
            <p className="text-lg font-medium text-slate-400">
              Hi, I'm
            </p>

            <h1 className="max-w-3xl text-3xl font-bold leading-[1.2] tracking-tight text-white sm:text-4xl md:text-5xl">
              Muhammad
              <br />
              <span className="gradient-text">
                Iftikharul Ramadhan.
              </span>
            </h1>

            <h2 className="max-w-2xl text-base font-semibold leading-relaxed text-slate-300 sm:text-lg md:text-xl">
              Building Digital Experiences Through
              <span className="text-blue-400"> Code & Creativity.</span>
            </h2>
          </div>

          {/* Specialties */}
          <div className="mt-7 flex flex-wrap gap-2">
            {specialties.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.12 }}
                  className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2"
                >
                  <Icon size={15} className="text-blue-400" />

                  <span className="text-[11px] font-medium text-slate-300 sm:text-xs">
                    {item.label}
                  </span>
                </motion.div>
              );
            })}
          </div>

          {/* Description */}
          <p className="mt-6 max-w-xl text-sm leading-7 text-slate-400 md:text-[15px]">
            Fresh graduate from the Faculty of Information Technology at
            Brawijaya University with practical experience in the field of
            information systems. I am interested in computer science,
            communication, and UI/UX design, with a passion for building
            functional, user-friendly, and reliable digital solutions.
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex w-full flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-blue-500 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-400 hover:shadow-blue-500/30"
            >
              View My Projects

              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="/CV ATS Muhammad Iftikharul Ramadhan (PHOTO UPDATED).pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-blue-400/10"
            >
              <Download size={16} />
              View CV
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-10 flex flex-wrap items-center gap-5 border-t border-white/10 pt-7">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
              Connect with me
            </span>

            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-blue-400/10 hover:text-blue-400"
                >
                  {social.icon === "github" && (
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1.76 2.23 3.27 1.68.1-.73.4-1.23.71-1.51-2.48-.28-5.08-1.24-5.08-5.52 0-1.22.44-2.22 1.16-3-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.45 3.05-1.15 3.05-1.15.61 1.55.23 2.69.11 2.98.72.78 1.16 1.78 1.16 3 0 4.29-2.6 5.23-5.09 5.51.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                    </svg>
                  )}

                  {social.icon === "linkedin" && (
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8.08 18.75H5.1V9.17h2.98v9.58ZM6.59 7.86a1.73 1.73 0 1 1 0-3.46 1.73 1.73 0 0 1 0 3.46Zm12.16 10.89h-2.97v-4.66c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.74H9.47V9.17h2.85v1.31h.04c.4-.75 1.37-1.55 2.81-1.55 3 0 3.58 1.97 3.58 4.53v5.29Z" />
                    </svg>
                  )}

                  {social.icon === "instagram" && (
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle
                        cx="17.5"
                        cy="6.5"
                        r=".8"
                        fill="currentColor"
                        stroke="none"
                      />
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* RIGHT CONTENT - PROFILE IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
          className="order-1 flex justify-center lg:order-2 lg:justify-end"
        >
          <div className="relative w-full max-w-[340px] sm:max-w-[390px]">

            {/* Background Glow */}
            <div className="absolute -inset-8 rounded-full bg-blue-500/10 blur-[70px]" />

            {/* Decorative Frame */}
            <div className="absolute -right-4 -top-4 h-28 w-28 rounded-tr-[40px] border-r-2 border-t-2 border-blue-400/50" />

            <div className="absolute -bottom-4 -left-4 h-28 w-28 rounded-bl-[40px] border-b-2 border-l-2 border-blue-400/50" />

            {/* Profile Image */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-white/10 bg-[#101b2b] shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
              <img
                src="/foto1.jpg"
                alt="Muhammad Iftikharul Ramadhan"
                className="h-full w-full object-cover object-top transition duration-700 hover:scale-105"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src =
                    "https://via.placeholder.com/400x500?text=Foto+Arul";
                }}
              />

              {/* Image Overlay */}
              <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#070b12]/90 via-[#070b12]/20 to-transparent" />

              <div className="absolute bottom-6 left-6">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-blue-300">
                  Developer & Problem Solver
                </p>

                <p className="mt-1 text-lg font-bold text-white">
                  Muhammad Iftikharul
                </p>
              </div>
            </div>

            {/* Floating Development Badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -left-8 top-16 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#101b2b]/90 p-3 shadow-xl backdrop-blur-xl sm:flex"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                <Code2 size={20} />
              </div>

              <div>
                <p className="text-xs font-bold text-white">
                  Development
                </p>

                <p className="text-[10px] text-slate-400">
                  Build & Create
                </p>
              </div>
            </motion.div>

            {/* Floating QA Badge */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-7 bottom-28 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#101b2b]/90 p-3 shadow-xl backdrop-blur-xl sm:flex"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400">
                <Terminal size={20} />
              </div>

              <div>
                <p className="text-xs font-bold text-white">
                  Quality Assurance
                </p>

                <p className="text-[10px] text-slate-400">
                  Test & Improve
                </p>
              </div>
            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
