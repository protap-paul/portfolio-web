"use client";

import { useState, useEffect } from "react";
import { portfolioData } from "@/data/portfolioData";
import {
  ArrowRight,
  Download,
  Mail,
  Sparkles,
  Code,
} from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/SocialIcons";
import Image from "next/image";

const ROLES = [
  "Junior Full-Stack Developer",
  "Frontend Engineer (Next.js & React)",
  "Passionate Web Builder",
  "Quick Learner & Problem Solver",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [fadeState, setFadeState] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFadeState(false);
      setTimeout(() => {
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
        setFadeState(true);
      }, 300);
    }, 3200);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden">
      {/* Background Decorative Mesh & Glows */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-cyan-500/20 via-indigo-600/20 to-purple-600/15 rounded-full blur-[130px] pointer-events-none animate-pulse-glow" />
      <div className="absolute -top-12 left-10 w-72 h-72 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Main 2-Column Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center mb-16">
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/70 shadow-inner mb-6 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-xs font-medium text-slate-300">
                {portfolioData.personal.availability}
              </span>
              <span className="text-slate-600">|</span>
              <span className="text-xs text-cyan-400 font-mono flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Ready to build
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.14]">
              Building Modern Web Apps With{" "}
              <span className="text-gradient block sm:inline">Clean Code</span> & Passion.
            </h1>

            {/* Dynamic Role Subtitle */}
            <div className="mt-5 flex items-center justify-center lg:justify-start gap-2 text-lg sm:text-2xl font-mono text-slate-300 min-h-[36px]">
              <span className="text-cyan-400 font-bold">&gt;</span>
              <span
                className={`transition-all duration-300 font-semibold text-slate-100 ${fadeState
                  ? "opacity-100 transform-none"
                  : "opacity-0 translate-y-2"
                  }`}
              >
                {ROLES[roleIndex]}
              </span>
              <span className="inline-block w-2 h-5 bg-cyan-400 animate-pulse" />
            </div>

            {/* Description */}
            <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              Hi, I&apos;m <span className="text-white font-semibold">{portfolioData.personal.name}</span>.
              An ambitious web developer driven by curiosity and craft. I build responsive, performant web applications using Next.js, React, TypeScript, and modern best practices.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4 w-full sm:w-auto">
              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 text-white font-semibold shadow-lg shadow-indigo-500/25 hover:shadow-cyan-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white font-medium border border-slate-700/80 backdrop-blur-md transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>Contact Me</span>
              </a>

              <a
                href={portfolioData.personal.resumeUrl}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900/60 hover:bg-slate-800/80 text-slate-300 hover:text-white font-medium border border-slate-800 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Download className="w-4 h-4 text-purple-400" />
                <span>Resume</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex items-center gap-3">
              <a
                href={portfolioData.personal.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800 transition-all hover:-translate-y-0.5"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
              <a
                href={portfolioData.personal.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900/80 text-slate-400 hover:text-cyan-400 hover:bg-slate-800 border border-slate-800 transition-all hover:-translate-y-0.5"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>
              <a
                href={portfolioData.personal.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900/80 text-slate-400 hover:text-sky-400 hover:bg-slate-800 border border-slate-800 transition-all hover:-translate-y-0.5"
                aria-label="Twitter Profile"
              >
                <TwitterIcon className="w-5 h-5" />
              </a>
              <a
                href={portfolioData.personal.social.email}
                className="p-2.5 rounded-xl bg-slate-900/80 text-slate-400 hover:text-purple-400 hover:bg-slate-800 border border-slate-800 transition-all hover:-translate-y-0.5"
                aria-label="Email Me"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Right Column: Hero Portrait Photo Showcase */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            {/* Ambient Background Aura */}
            <div className="absolute w-72 sm:w-80 h-72 sm:h-80 bg-gradient-to-tr from-cyan-500/30 via-indigo-600/30 to-purple-600/30 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />

            {/* Photo Card Container with Floating Animation */}
            <div className="relative animate-float">
              {/* Outer Gradient Rim */}
              <div className="relative p-2 rounded-3xl bg-gradient-to-br from-cyan-500/40 via-indigo-500/30 to-purple-500/40 backdrop-blur-xl shadow-2xl shadow-indigo-950/50">
                {/* Photo Frame */}
                <div className="relative w-64 sm:w-72 md:w-80 aspect-[4/5] rounded-2xl overflow-hidden bg-slate-900 border border-slate-700/60 group">
                  <Image
                    src={portfolioData.personal.avatarUrl || "/hero-logo.jpg"}
                    alt={portfolioData.personal.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    width={400}
                    height={500}
                    priority
                  />

                  {/* Gradient Overlay at Bottom of Photo */}
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent flex items-end p-4">
                    <div>
                      <p className="text-white font-bold text-sm">
                        {portfolioData.personal.name}
                      </p>
                      <p className="text-xs text-cyan-300 font-mono">
                        Junior Full-Stack Developer
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Badge 1: Top-Right */}
              <div className="absolute -top-3 -right-3 sm:-right-5 glass-panel px-3.5 py-2 rounded-2xl shadow-xl flex items-center gap-2 border border-cyan-500/30 animate-bounce [animation-duration:4s]">
                <span className="text-base">⚛️</span>
                <span className="text-xs font-semibold text-white tracking-wide">
                  Next.js & React
                </span>
              </div>

              {/* Floating Badge 2: Bottom-Left */}
              <div className="absolute -bottom-4 -left-3 sm:-left-6 glass-panel px-3.5 py-2 rounded-2xl shadow-xl flex items-center gap-2 border border-indigo-500/30">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-xs font-semibold text-slate-200">
                  MERN Stack Builder
                </span>
              </div>

              {/* Floating Badge 3: Top-Left */}
              <div className="hidden sm:flex absolute top-1/2 -left-8 -translate-y-1/2 glass-panel p-2.5 rounded-2xl shadow-lg border border-purple-500/30">
                <Code className="w-5 h-5 text-purple-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Stats Bento Strip Across Full Width */}
        <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-5xl mx-auto">
          {portfolioData.personal.stats.map((stat, idx) => (
            <div
              key={idx}
              className="glass-card p-4 sm:p-5 rounded-2xl flex flex-col items-center justify-center text-center transition-transform hover:-translate-y-1 duration-200"
            >
              <span className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 font-mono">
                {stat.value}
              </span>
              <span className="mt-1 text-xs sm:text-sm text-slate-400 font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
