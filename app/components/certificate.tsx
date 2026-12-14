
"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, ExternalLink, ShieldCheck } from "lucide-react";

const certData = [
  {
    title: "Maganghub - Internship Program",
    issuer: "Kementerian Ketenagakerjaan Republik Indonesia",
    year: "2026",
    icon: "💼",
    link: "https://drive.google.com/file/d/1LE2dMYGWB_TRRnuS7qx7hHHA8NbK_wI0/view?usp=drive_link",
  },
  {
    title: "Revou - Intro to Software Engineering",
    issuer: "Revou",
    year: "2026",
    icon: "🚀",
    link: "https://drive.google.com/file/d/1MbtbyB5lnT_WY-beRsiadAQTFH3Fr0x9/view",
  },
  {
    title: "Microsoft Office Desktop Application",
    issuer: "Trust Training Partners",
    year: "2025",
    icon: "📊",
    link: "https://drive.google.com/file/d/1zdZJ6gPshOF25oVqUP354d9DWA0d1uis/view",
  },
  {
    title: "BNSP - Junior Web Developer",
    issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
    year: "2024",
    icon: "💻",
    link: "https://drive.google.com/file/d/1AR1JYMv9AvrwVBfTYLRS-PW84QTfGPkw/view",
  },
];

export default function Certificate() {
  return (
    <section
      id="certificates"
      className="relative overflow-hidden bg-[#080e19] px-6 py-20 md:py-24"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-40 top-10 h-80 w-80 rounded-full bg-blue-500/[0.06] blur-[100px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-cyan-500/[0.04] blur-[100px]" />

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
            Achievements & Credentials
          </p>

          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
            My <span className="gradient-text">Certifications</span>
          </h2>

          <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-blue-500" />

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-400">
            Certifications and learning achievements that reflect my
            commitment to continuous learning and professional development.
          </p>
        </motion.div>

        {/* Certificate Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {certData.map((cert, index) => (
            <motion.a
              key={cert.title}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.12,
              }}
              whileHover={{ y: -5 }}
              className="group relative flex min-h-[180px] items-center gap-5 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] p-6 shadow-xl backdrop-blur-sm transition-colors duration-300 hover:border-blue-400/40 hover:bg-blue-400/[0.04] sm:p-7"
            >
              {/* Decorative Glow */}
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blue-500/[0.05] blur-3xl transition-colors group-hover:bg-blue-500/[0.12]" />

              {/* Certificate Icon */}
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-400/10 text-3xl transition-transform duration-300 group-hover:scale-110">
                {cert.icon}
              </div>

              {/* Certificate Information */}
              <div className="relative min-w-0 flex-1">
                <div className="mb-2 flex items-center gap-2">
                  <Award size={14} className="shrink-0 text-blue-400" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-blue-400">
                    Certificate
                  </span>
                </div>

                <h3 className="text-sm font-bold leading-snug text-white transition-colors group-hover:text-blue-400 sm:text-base">
                  {cert.title}
                </h3>

                <p className="mt-2 text-xs leading-5 text-slate-400">
                  {cert.issuer}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-blue-400/15 bg-blue-400/[0.08] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-300">
                    Issued: {cert.year}
                  </span>

                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 transition-colors group-hover:text-blue-400">
                    View Certificate
                    <ExternalLink size={12} />
                  </span>
                </div>
              </div>

              {/* Verified Decoration */}
              <div className="relative hidden shrink-0 text-blue-400/50 transition-colors group-hover:text-blue-400 sm:block">
                <ShieldCheck size={23} />
              </div>
            </motion.a>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex items-center justify-center gap-2 text-center"
        >
          <Award size={15} className="shrink-0 text-blue-400" />
          <p className="text-xs leading-6 text-slate-500">
            Continuously learning, growing, and expanding my technical knowledge.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
