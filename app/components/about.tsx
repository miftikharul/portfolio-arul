"use client";

import React from "react";

export default function About() {
  return (
    <section id="about" className="py-24 px-6  bg-[#020408]">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <p className="text-blue-500 font-bold tracking-widest uppercase text-sm mb-2">About Me</p>
          <h2 className="text-white text-4xl md:text4xl font-bold">
            Know More <span className="text-blue-500">About Me</span>
          </h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Side: Profile Image */}
          {/* Left Side: System Architecture Flow */}
<div className="relative w-full bg-[#0b0f19]/40 border border-white/10 rounded-3xl p-8 flex flex-col justify-center space-y-6 shadow-2xl min-h-[420px] overflow-hidden">
  {/* Ambient background glow */}
  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/5 rounded-full blur-[80px] -z-10"></div>

  {/* Row 1: Frontend Client */}
  <div className="flex items-center space-x-4 p-4 bg-[#0d1321] border border-white/5 rounded-2xl hover:border-blue-500/30 transition-colors group">
    <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
      💻
    </div>
    <div>
      <h4 className="text-white font-semibold text-sm tracking-wide">Client / UI Layer</h4>
      <p className="text-gray-500 text-xs mt-0.5">Next.js & Tailwind CSS • Responsive Interface</p>
    </div>
  </div>

  {/* Connector Arrow 1 */}
  <div className="flex justify-center my-[-8px]">
    <div className="h-8 w-[2px] bg-gradient-to-b from-blue-500/50 to-purple-500/50 animate-pulse"></div>
  </div>

  {/* Row 2: API Gateway / Backend */}
  <div className="flex items-center space-x-4 p-4 bg-[#0d1321] border border-white/5 rounded-2xl hover:border-purple-500/30 transition-colors group">
    <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
      ⚙️
    </div>
    <div>
      <h4 className="text-white font-semibold text-sm tracking-wide">RESTful API Layer</h4>
      <p className="text-gray-500 text-xs mt-0.5">Laravel Framework • Secure Request Handling</p>
    </div>
  </div>

  {/* Connector Arrow 2 */}
  <div className="flex justify-center my-[-8px]">
    <div className="h-8 w-[2px] bg-gradient-to-b from-purple-500/50 to-cyan-500/50 animate-pulse"></div>
  </div>

  {/* Row 3: Database Storage */}
  <div className="flex items-center space-x-4 p-4 bg-[#0d1321] border border-white/5 rounded-2xl hover:border-cyan-500/30 transition-colors group">
    <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
      🗄️
    </div>
    <div>
      <h4 className="text-white font-semibold text-sm tracking-wide">Data Store</h4>
      <p className="text-gray-500 text-xs mt-0.5">MySQL • Optimized Queries & Indexing</p>
    </div>
  </div>
</div>  

          {/* Right Side: Professional Content from CV */}
          <div className="space-y-6">
            <h3 className="text-white text-2xl md:text-3xl font-bold">
              I'm a Passionate <span className="text-blue-500">Front End Developer </span>
            </h3>
            
            <div className="text-gray-400 space-y-4 leading-relaxed text-justify">
              <p>
                I am an Information Technology graduate from <span className="text-white font-medium">Brawijaya University </span> with a strong focus on building functional and scalable information systems. My academic background in vocational studies has equipped me with a practical approach to solving digital problems through efficient code.
              </p>
              <p>
                During my internships as a <span className="text-white">Full-Stack Developer at SG8 Group</span> and <span className="text-white">Web Developer at PT Gatraco</span>, I managed end-to-end application lifecycles. I specialize in architecting <span className="text-blue-400">RESTful APIs using Laravel</span> and crafting seamless user interfaces with <span className="text-blue-400">Next.js and Tailwind CSS</span>.
              </p>
              <p>
                I am deeply committed to <span className="text-white italic">clean code principles</span> and optimized database management. Whether it's a complex enterprise system or a refined UI/UX design in <span className="text-white">Figma</span>, I aim to deliver meaningful digital experiences that align with both user expectations and business goals.
              </p>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              {[
                { label: "Experience", value: "Internship", icon: "💼" },
                { label: "Projects", value: "10+", icon: "🚀" },
                { label: "Certified", value: "BNSP", icon: "🏅" }
              ].map((stat, idx) => (
                <div key={idx} className="bg-white/5 border border-white/10 p-4 rounded-2xl text-center hover:border-blue-500/50 transition-colors">
                  <div className="text-2xl mb-2">{stat.icon}</div>
                  <div className="text-white font-bold text-lg leading-tight">{stat.value}</div>
                  <div className="text-gray-500 text-[10px] uppercase tracking-tighter mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}