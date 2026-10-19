"use client";

import { useState } from "react";
import { portfolioData } from "@/data/portfolioData";
import type { SimpleIcon } from "simple-icons";
import {
  siCss,
  siExpress,
  siFigma,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siReact,
  siTailwindcss,
  siTypescript,
  siVercel,
} from "simple-icons";
import { Code2, Cpu, Fingerprint, Route, ShieldCheck, Sparkles, Workflow, Zap } from "lucide-react";

type ToolMark = { brand: SimpleIcon } | { icon: typeof Code2 };

const toolMarks: Record<string, ToolMark[]> = {
  "React / Next.js": [{ brand: siReact }, { brand: siNextdotjs }],
  "TypeScript": [{ brand: siTypescript }],
  "JavaScript (ES6+)": [{ brand: siJavascript }],
  "Tailwind CSS": [{ brand: siTailwindcss }],
  "HTML5 & CSS3": [{ brand: siHtml5 }, { brand: siCss }],
  "Node.js & Express": [{ brand: siNodedotjs }, { brand: siExpress }],
  "Authentication": [{ icon: ShieldCheck }],
  "RESTful API Design": [{ icon: Workflow }],
  "MongoDB & Mongoose": [{ brand: siMongodb }],
  "Git & GitHub": [{ brand: siGit }, { brand: siGithub }],
  "Vercel & Deployment": [{ brand: siVercel }],
  "VS Code & Debugging": [{ icon: Code2 }],
  "Figma to Code": [{ brand: siFigma }],
  "Next.js 16": [{ brand: siNextdotjs }],
  "React 19": [{ brand: siReact }],
  "Tailwind 4": [{ brand: siTailwindcss }],
  "Turbopack": [{ icon: Zap }],
  "TypeScript 5": [{ brand: siTypescript }],
  "App Router": [{ icon: Route }],
};

function ToolMarks({ name }: { name: string }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1" aria-hidden="true">
      {(toolMarks[name] ?? [{ icon: Code2 }]).map((mark, index) =>
        "brand" in mark ? (
          <svg
            key={`${name}-${index}`}
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill={`#${mark.brand.hex}`}
          >
            <path d={mark.brand.path} />
          </svg>
        ) : (
          <mark.icon key={`${name}-${index}`} className="h-4 w-4 text-cyan-300" />
        )
      )}
    </span>
  );
}

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...portfolioData.skillCategories.map((c) => c.name)];

  const displayedSkills =
    selectedCategory === "All"
      ? portfolioData.skillCategories.flatMap((c) =>
        c.skills.map((s) => ({ ...s, category: c.name }))
      )
      : portfolioData.skillCategories
        .find((c) => c.name === selectedCategory)
        ?.skills.map((s) => ({ ...s, category: selectedCategory })) || [];

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-slate-950">
      {/* Background Decorative Mesh */}
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>TECH STACK & CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Skills & <span className="text-gradient-cyan">Technologies</span>
          </h2>
          <p className="mt-4 text-slate-400 max-w-2xl text-base sm:text-lg">
            A battle-tested stack honed through production deployments, real-time architectures, and scalable web engineering.
          </p>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer ${selectedCategory === category
                ? "bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md shadow-indigo-500/20 scale-105"
                : "bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800"
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayedSkills.map((skill, index) => (
            <div
              key={`${skill.name}-${index}`}
              className="glass-card p-5 rounded-2xl relative group transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <ToolMarks name={skill.name} />
                  <h3 className="font-semibold text-white text-base tracking-tight">
                    {skill.name}
                  </h3>
                </div>
                <span className="text-xs font-mono font-medium text-cyan-300 px-2 py-0.5 rounded-md bg-cyan-950/60 border border-cyan-800/40">
                  {skill.level}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-800/80 h-2 rounded-full overflow-hidden mb-3">
                <div
                  className="h-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500 rounded-full transition-all duration-700 ease-out"
                  style={{ width: `${skill.level}%` }}
                />
              </div>

              {/* Bottom Tag / Note */}
              {skill.highlight && (
                <div className="flex items-center justify-between text-xs text-slate-400 mt-2">
                  <span className="text-slate-500 font-mono text-[11px]">{skill.category}</span>
                  <span className="text-slate-300 bg-slate-800/50 px-2 py-0.5 rounded text-[11px]">
                    {skill.highlight}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Quick Tech Badges Strip */}
        <div className="mt-16 p-6 rounded-2xl glass-panel border border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3 text-center md:text-left">
            <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white">Always Expanding & Adapting</h4>
              <p className="text-sm text-slate-400">
                Comfortable picking up new frameworks, libraries, and cloud services on demand.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 justify-center">
            {["Next.js 16", "React 19", "Tailwind 4", "Turbopack", "TypeScript 5", "App Router"].map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-lg text-xs font-mono font-medium bg-slate-900 text-slate-300 border border-slate-700/80"
              >
                <ToolMarks name={tech} />
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

