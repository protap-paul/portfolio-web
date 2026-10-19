"use client";

import { useState } from "react";
import { portfolioData } from "@/data/portfolioData";
import {
  Code2,
  Zap,
  Layout,
  ShieldCheck,
  Copy,
  Check,
  MapPin,
  Clock,
  Sparkles,
  Layers,
  GraduationCap,
} from "lucide-react";

export default function About() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(portfolioData.codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Code2":
        return <Code2 className="w-5 h-5 text-cyan-400" />;
      case "Zap":
        return <Zap className="w-5 h-5 text-amber-400" />;
      case "Layout":
        return <Layout className="w-5 h-5 text-indigo-400" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-5 h-5 text-emerald-400" />;
      default:
        return <Sparkles className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-950/70 border-t border-slate-900">
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ABOUT ME</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Engineering Precision With{" "}
            <span className="text-gradient">Creative Design</span>
          </h2>
          <p className="mt-4 text-slate-400 max-w-2xl text-base sm:text-lg">
            A look into how I think, write software, and help forward-thinking teams create memorable digital products.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Code Terminal Card & Quick Details */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Terminal Mockup */}
            <div className="rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden font-mono text-xs sm:text-sm">
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-950/80 border-b border-slate-800/80">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-slate-400 text-xs font-sans">developer.ts</span>
                </div>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition-colors"
                  title="Copy Code"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Code Content */}
              <div className="p-4 sm:p-5 text-slate-300 leading-relaxed overflow-x-auto bg-slate-950/50">
                <pre>
                  <code>
                    <span className="text-slate-500">// Developer Profile</span>
                    {"\n"}
                    <span className="text-purple-400">const</span>{" "}
                    <span className="text-cyan-300">developer</span>:{" "}
                    <span className="text-amber-300">JuniorDeveloper</span> = &#123;
                    {"\n"}  <span className="text-rose-400">name</span>:{" "}
                    <span className="text-emerald-300">&quot;{portfolioData.personal.name}&quot;</span>,
                    {"\n"}  <span className="text-rose-400">title</span>:{" "}
                    <span className="text-emerald-300">&quot;Junior Full-Stack Developer&quot;</span>,
                    {"\n"}  <span className="text-rose-400">stack</span>: [
                    {"\n"}    <span className="text-emerald-300">&quot;Next.js&quot;</span>,{" "}
                    <span className="text-emerald-300">&quot;TypeScript&quot;</span>,{" "}
                    <span className="text-emerald-300">&quot;React&quot;</span>,
                    {"\n"}    <span className="text-emerald-300">&quot;Node.js&quot;</span>,{" "}
                    <span className="text-emerald-300">&quot;TailwindCSS&quot;</span>,{" "}
                    <span className="text-emerald-300">&quot;MongoDB&quot;</span>
                    {"\n"}  ],
                    {"\n"}  <span className="text-rose-400">focus</span>:{" "}
                    <span className="text-emerald-300">&quot;Clean Code, Growth & UX&quot;</span>,
                    {"\n"}  <span className="text-rose-400">location</span>:{" "}
                    <span className="text-emerald-300">&quot;{portfolioData.personal.location}&quot;</span>,
                    {"\n"}  <span className="text-rose-400">status</span>:{" "}
                    <span className="text-emerald-300">&quot;🚀 Open to Junior Roles & Internships&quot;</span>
                    {"\n"}&#125;;
                  </code>
                </pre>
              </div>
            </div>

            {/* Quick Specs Cards */}
            <div className="grid grid-cols-2 gap-3">
              <div className="glass-card p-4 rounded-xl flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Location</p>
                  <p className="text-sm font-semibold text-white">{portfolioData.personal.location}</p>
                </div>
              </div>

              <div className="glass-card p-4 rounded-xl flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Career Stage</p>
                  <p className="text-sm font-semibold text-white">Entry-Level / Fresher</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Bio & Core Engineering Pillars */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
                Passionate about turning complex ideas into streamlined web reality.
              </h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                {portfolioData.personal.bio}
              </p>
              <p className="text-slate-300 leading-relaxed">
                Whether creating scalable multi-tenant SaaS dashboards, building real-time collaboration engines, or fine-tuning micro-animations for peak delight, I treat every project as an opportunity to push code quality and performance to the highest standard.
              </p>
            </div>

            {/* 4 Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {portfolioData.aboutHighlights.map((pillar, idx) => (
                <div
                  key={idx}
                  className="glass-card p-5 rounded-2xl transition-all duration-200 hover:-translate-y-1"
                >
                  <div className="mb-3.5 p-2.5 w-fit rounded-xl bg-slate-900 border border-slate-800">
                    {getIcon(pillar.icon)}
                  </div>
                  <h4 className="text-base font-bold text-white mb-1.5">
                    {pillar.title}
                  </h4>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

