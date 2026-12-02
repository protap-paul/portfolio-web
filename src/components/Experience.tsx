
"use client";

import { useState } from "react";
import { portfolioData } from "@/data/portfolioData";
import {
  Compass,
  GraduationCap,
  Calendar,
  MapPin,
  CheckCircle2,
  Zap,
} from "lucide-react";

export default function Experience() {
  const [activeTab, setActiveTab] = useState<"journey" | "education">(
    "journey"
  );

  return (
    <section
      id="experience"
      className="py-24 relative overflow-hidden bg-slate-950"
    >
      {/* Decorative Blur */}
      <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-purple-600/10 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>LEARNING PATHWAY</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Journey &{" "}
            <span className="text-gradient-emerald">Education</span>
          </h2>

          <p className="mt-4 text-slate-400 max-w-2xl text-base sm:text-lg">
            My journey of academic learning and software development through
            continuous learning, practical projects, and personal growth.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-16">
          <div className="inline-flex flex-wrap justify-center p-1.5 rounded-2xl bg-slate-900 border border-slate-800 gap-1">
            <button
              onClick={() => setActiveTab("journey")}
              className={`flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${activeTab === "journey"
                  ? "bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md shadow-indigo-500/20"
                  : "text-slate-400 hover:text-white"
                }`}
            >
              <Compass className="w-4 h-4" />
              Learning Journey
            </button>

            <button
              onClick={() => setActiveTab("education")}
              className={`flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${activeTab === "education"
                  ? "bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md shadow-indigo-500/20"
                  : "text-slate-400 hover:text-white"
                }`}
            >
              <GraduationCap className="w-4 h-4" />
              Education
            </button>
          </div>
        </div>

        {/* Timeline Content */}
        <div className="max-w-4xl mx-auto">
          {activeTab === "journey" ? (
            <div className="relative pl-6 sm:pl-8 border-l-2 border-slate-800 space-y-12">
              {portfolioData.journeyMilestones.map((item) => (
                <div key={item.id} className="relative group">
                  {/* Timeline Node */}
                  <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 h-4 w-4 rounded-full bg-slate-950 border-2 border-cyan-400 group-hover:bg-cyan-400 group-hover:scale-125 transition-all shadow-[0_0_12px_rgba(6,182,212,0.6)]" />

                  <div className="glass-card p-6 sm:p-7 rounded-2xl transition-all duration-300 hover:border-cyan-500/30">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                          {item.title}
                        </h3>

                        <p className="text-sm font-medium text-indigo-400 mt-1">
                          {item.subtitle}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 font-mono">
                        <span className="flex items-center gap-1 bg-slate-800/80 px-2.5 py-1 rounded-md">
                          <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                          {item.period}
                        </span>

                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-500" />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    {/* Description */}
                    <ul className="space-y-2.5 mb-5 text-sm text-slate-300">
                      {item.description.map((desc, dIdx) => (
                        <li
                          key={dIdx}
                          className="flex items-start gap-2.5"
                        >
                          <span className="text-cyan-400 mt-1">
                            &bull;
                          </span>
                          <span className="leading-relaxed">{desc}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-800/60">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded text-xs font-mono bg-slate-800/80 text-slate-300 border border-slate-700/50"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="relative pl-6 sm:pl-8 border-l-2 border-slate-800 space-y-12">
              {portfolioData.education.map((item) => (
                <div key={item.id} className="relative group">
                  {/* Timeline Node */}
                  <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 h-4 w-4 rounded-full bg-slate-950 border-2 border-indigo-400 group-hover:bg-indigo-400 group-hover:scale-125 transition-all shadow-[0_0_12px_rgba(99,102,241,0.6)]" />

                  <div className="glass-card p-6 sm:p-7 rounded-2xl transition-all duration-300 hover:border-indigo-500/30">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                          {item.degree}
                        </h3>

                        <p className="text-sm font-medium text-cyan-400 mt-1">
                          {item.institution}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 font-mono">
                        <span className="flex items-center gap-1 bg-slate-800/80 px-2.5 py-1 rounded-md">
                          <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                          {item.period}
                        </span>

                        {item.score && (
                          <span className="text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20">
                            {item.score}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Why Hire Me Section */}
        <div className="mt-24">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-2">
              <Zap className="w-3.5 h-3.5" />
              <span>CANDIDATE ADVANTAGE</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Why Consider Me For Your Team?
            </h3>

            <p className="text-sm text-slate-400 mt-2 max-w-xl mx-auto">
              A continuous learner with practical project experience,
              self-discipline, and a passion for building meaningful
              software solutions.
            </p>
          </div>

          {/* Advantage Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {portfolioData.whyHireMe.map((item, idx) => (
              <div
                key={idx}
                className="glass-card p-6 rounded-2xl flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-cyan-500/30"
              >
                <div>
                  <span className="inline-block px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-slate-800 text-cyan-300 border border-slate-700 mb-3">
                    {item.badge}
                  </span>

                  <h4 className="text-base font-bold text-white mb-2">
                    {item.title}
                  </h4>

                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Ready to deliver
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
