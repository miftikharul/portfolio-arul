
"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  ArrowUpRight,
  MessageSquare,
} from "lucide-react";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/miftikharul",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.23-1.63-1.23-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.71-1.49-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3.01 0 4.27-2.6 5.21-5.08 5.49.4.35.75 1.02.75 2.06v3.09c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/miftikharul",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.75H4.97V9.2h2.96v9.55ZM6.45 7.9a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.3 10.85H15.8V14.1c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.5V9.2h2.84v1.3h.04c.4-.75 1.36-1.55 2.8-1.55 3 0 3.57 1.98 3.57 4.55v5.25Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/mhmmd.iftikharul?igsh=MXVnc2x1YXAyeDI3eQ%3D%3D&utm_source=qr",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#070b12] px-6 py-20 md:py-24"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute left-1/4 top-1/3 h-96 w-96 -translate-y-1/2 rounded-full bg-blue-500/[0.07] blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-cyan-500/[0.05] blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
            Get In Touch
          </p>

          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
            Let's <span className="gradient-text">Connect</span>
          </h2>

          <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-blue-500" />

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-400">
            Have an opportunity, project, or collaboration in mind?
            I'd be happy to connect and discuss how we can work together.
          </p>
        </motion.div>

        {/* Main Connect Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] p-7 shadow-2xl backdrop-blur-sm sm:p-10 md:p-12"
        >
          {/* Card Decoration */}
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-blue-500/[0.08] blur-[80px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-cyan-500/[0.06] blur-[80px]" />

          <div className="relative grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14">
            {/* Left Content */}
            <div>
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-400/10 text-blue-400">
                <MessageSquare size={25} />
              </div>

              <h3 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
                Let's Build Something{" "}
                <span className="gradient-text">Great Together.</span>
              </h3>

              <p className="mt-5 text-sm leading-7 text-slate-400">
                I'm open to opportunities and collaborations in Full-Stack
                Development, Frontend Development, and Software Quality
                Assurance. Feel free to reach out if you have something
                interesting to discuss.
              </p>

              {/* Availability */}
              <div className="mt-7 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.6)]" />

                <span className="text-xs font-semibold text-emerald-400">
                  Open to Opportunities
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full border border-blue-400/20 bg-blue-400/[0.08] px-3 py-1.5 text-[10px] font-semibold text-blue-300">
                  Full-Stack Developer
                </span>

                <span className="rounded-full border border-blue-400/20 bg-blue-400/[0.08] px-3 py-1.5 text-[10px] font-semibold text-blue-300">
                  Frontend Developer
                </span>

                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/[0.08] px-3 py-1.5 text-[10px] font-semibold text-cyan-300">
                  Software QA
                </span>
              </div>
            </div>

            {/* Right Contact Details */}
            <div className="space-y-5">
              {/* Email */}
              <a
                href="mailto:m.iftikharul.r@gmail.com"
                className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/30 hover:bg-blue-400/[0.05]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-400/10 text-blue-400">
                  <Mail size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-500">
                    Email Me
                  </p>

                  <p className="mt-1 break-all text-sm font-semibold text-white">
                    miftikharul@gmail.com
                  </p>
                </div>

                <ArrowUpRight
                  size={18}
                  className="shrink-0 text-slate-500 transition-colors group-hover:text-blue-400"
                />
              </a>

              {/* Location */}
              <div className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-400/10 text-blue-400">
                  <MapPin size={21} />
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-500">
                    Location
                  </p>

                  <p className="mt-1 text-sm font-semibold text-white">
                    Jakarta, Indonesia
                  </p>
                </div>
              </div>

              {/* Social Links */}
              <div className="border-t border-white/10 pt-6">
                <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-500">
                  Find Me On
                </p>

                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      title={social.name}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/30 hover:bg-blue-400/10 hover:text-blue-400"
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Closing Text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-8 text-center text-xs leading-6 text-slate-500"
        >
          Thank you for taking the time to explore my portfolio.
          I look forward to connecting with you!
        </motion.p>
      </div>
    </section>
  );
}
