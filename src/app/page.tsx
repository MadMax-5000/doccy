"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  ArrowUp,
  ChevronDown,
  ChevronRight,
  Box,
  Cpu,
  Terminal,
  Layers,
  Zap,
  Brain,
  Check,
  Command,
  Sparkles,
  Hash
} from "lucide-react";
import { ClaudeAI, Nextjs, OpenAI, Python, ReactIcon, Rust } from "@/lib/icons";

// --- CONFIGURATION ---
const ACCENT_COLOR = "#FF9770";

// Data - STRIPPED OF COLOR (Monochrome)
const FRAMEWORKS = [
  {
    id: "python",
    label: "Python",
    icon: <Python className="w-3.5 h-3.5" />,
    versions: ["3.12.1", "3.11.0", "Legacy 2.7"]
  },
  {
    id: "nextjs",
    label: "Next.js",
    icon: <Nextjs className="w-3.5 h-3.5" />,
    versions: ["14.1 App", "13.5 Pages", "12.0"]
  },
  {
    id: "react",
    label: "React",
    icon: <ReactIcon className="w-3.5 h-3.5" />,
    versions: ["19.0 RC", "18.2.0", "17.0.1"]
  },
  {
    id: "rust",
    label: "Rust",
    icon: <Rust className="w-3.5 h-3.5" />,
    versions: ["1.76 Stable", "Nightly"]
  },
];
  
const MODELS = [
  { id: "gpt4", label: "GPT-4 Turbo", icon: <OpenAI className="w-3.5 h-3.5" /> },
  { id: "claude3", label: "Claude 3 Opus", icon: <ClaudeAI className="w-3.5 h-3.5" /> },
];

const PLACEHOLDERS = [
  "generate a responsive grid layout in Tailwind...",
  "explain the borrow checker in Rust to a beginner...",
  "write a Python script to scrape financial data...",
  "create a Server Action for form handling in Next.js...",
];

export default function Home() {
  // State
  const [activeFw, setActiveFw] = useState(FRAMEWORKS[1]);
  const [activeVersion, setActiveVersion] = useState(FRAMEWORKS[1].versions[0]);
  const [activeModel, setActiveModel] = useState(MODELS[0]);

  const [input, setInput] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [openMenu, setOpenMenu] = useState<"fw" | "version" | "model" | null>(null);

  // Typewriter
  const [placeholder, setPlaceholder] = useState("");
  const [phIndex, setPhIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setActiveVersion(activeFw.versions[0]);
  }, [activeFw]);

  useEffect(() => {
    const currentText = PLACEHOLDERS[phIndex];
    let timer: NodeJS.Timeout;
    const speed = isDeleting ? 30 : 60;

    if (isDeleting) {
      timer = setTimeout(() => {
        setPlaceholder(currentText.substring(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      }, speed);
    } else {
      timer = setTimeout(() => {
        setPlaceholder(currentText.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      }, speed);
    }

    if (!isDeleting && charIndex === currentText.length) {
      setTimeout(() => setIsDeleting(true), 2500);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setPhIndex((prev) => (prev + 1) % PLACEHOLDERS.length);
    }

    return () => clearTimeout(timer);

  }, [charIndex, isDeleting, phIndex]);

  return (

    <main className="min-h-screen bg-[#030303] text-white flex flex-col font-sans selection:bg-[#FF9770] selection:text-black relative overflow-hidden">


      {/* 1. CINEMATIC BACKGROUND */}

      <div className="fixed inset-0 opacity-[0.04] pointer-events-none z-0 mix-blend-overlay"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
      />


      {/* Spotlight */}

      <div className={`
        fixed top-1/4 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] 
        bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] 
        transition-all duration-1000 ease-in-out pointer-events-none z-0
        ${isFocused ? 'from-[#FF9770]/10 via-[#030303]/40 to-[#030303]' : 'from-[#222]/10 via-[#030303]/50 to-[#030303]'}
      `} />

      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 z-0"></div>


      {/* --- NAVBAR --- */}

      <nav className="w-full fixed top-0 z-50 bg-transparent pt-6 pb-4">
        <div className="relative max-w-7xl mx-auto px-6 flex items-center">
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="w-8 h-8 flex items-center justify-center"></div>
            <span className="font-semibold text-xl tracking-tight text-white">Doccy</span>
          </div>
          <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-8 text-[14px] font-medium text-neutral-400">
            {['Resources', 'Documentation', 'Customers', 'Blog', 'Pricing'].map(link => (
              <a 
                key={link} 
                href={link === 'Documentation' ? '/docs' : '#'} 
                className="hover:text-white transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-6">
            <button className="hidden sm:block text-[14px] hover:cursor-pointer font-medium text-neutral-300 hover:text-white transition-colors">Contact sales</button>
            <button className="text-[14px] font-semibold bg-white text-black hover:cursor-pointer px-3 py-1.5 rounded-full hover:bg-neutral-200 transition-colors">Start for free</button>
          </div>
        </div>
      </nav>


      {/* --- HERO SECTION --- */}

      <div className="flex-1 flex flex-col items-center justify-center pt-32 pb-12 px-4 z-10 w-full relative">

        {/* PILL BADGE */}
        <div className="animate-[fadeIn_1s_ease-out] mb-6 cursor-pointer">
          <div className="group inline-flex items-center gap-3 pl-1 pr-3 py-1 rounded-full bg-white/5 border border-white/10 hover:border-white/20 transition-all backdrop-blur-sm">
            <span className="bg-[#FF9770] text-black text-[10px] font-bold px-2 py-0.5 rounded-full shadow-[0_0_10px_-3px_rgba(255,151,112,0.5)]">NEW</span>
            <span className="text-sm font-medium text-neutral-300 group-hover:text-white transition-colors flex items-center gap-1">
              Self-updating docs with agent suggestions
              <ChevronRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
            </span>
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-semibold tracking-tighter text-center mb-2 bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent pb-2 max-w-4xl mx-auto leading-[1.1]">
          Build software like <br className="hidden md:block" />
          <span className="italic font-serif font-light text-white/90">magic</span>, not manual labor.
        </h1>

        <p className="text-neutral-400 text-center max-w-xl mb-6 text-sm md:text-base font-light leading-relaxed">
          The first AI engineer that understands your entire codebase context.
          <br />Select your stack, pick your model, and start shipping.
        </p>

        {/* --- BRAND NEW "OBSIDIAN" CHATBOX --- */}
        <div className="w-full max-w-2xl relative z-20 group" ref={menuRef}>

          {/* Subtle Backlight */}
          <div className={`
            absolute -inset-[1px] rounded-[20px] bg-[#FF9770] blur-md opacity-0 transition-opacity duration-700
            ${isFocused ? 'opacity-20' : 'group-hover:opacity-5'}
          `} />

          {/* Main Container */}
          <div className={`
             relative bg-black flex flex-col
             border transition-all duration-300 rounded-[18px] overflow-visible
             shadow-[0_20px_50px_-20px_rgba(0,0,0,1)]
             ${isFocused ? 'border-[#FF9770]/40' : 'border-white/10'}
          `}>

            {/* Top: Input Field */}
            <div
              className="relative p-5 cursor-text min-h-[64px]"
              onClick={() => document.getElementById('obsidian-input')?.focus()}
            >
              {/* Typewriter */}
              <div className={`absolute top-5 left-5 pointer-events-none transition-opacity duration-200 ${input ? 'opacity-0' : 'opacity-100'}`}>
                <span className="text-lg text-neutral-600 font-light font-mono tracking-tight">
                  {placeholder}
                  <span className="ml-[1px] inline-block w-2 h-4 bg-[#FF9770] align-middle animate-pulse"></span>
                </span>
              </div>

              <textarea
                id="obsidian-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                className="w-full bg-transparent text-lg text-white placeholder-transparent resize-none focus:outline-none font-light leading-relaxed py-0"
                spellCheck="false"
                autoComplete="off"
              />
            </div>

            <div className="px-2 pb-2">
              <div className="flex items-center justify-between">

                {/* LEFT: Selector Pills - REDESIGNED */}
                <div className="flex items-center gap-2">

  {/* COMBINED FRAMEWORK & VERSION GROUP */}
  <div className="flex items-center h-7 p-0.5 rounded-lg border border-white/[0.08] bg-white/[0.02] hover:border-white/10 transition-colors shadow-sm">
    
    {/* FRAMEWORK SEGMENT */}
    <div className="relative h-full">
      <button
        onClick={() => setOpenMenu(openMenu === 'fw' ? null : 'fw')}
        className={`
          h-full pl-2 pr-2 rounded-md text-xs font-medium transition-all duration-200 flex items-center gap-1.5
          ${openMenu === 'fw'
            ? 'bg-white/[0.1] text-white shadow-sm'
            : 'text-neutral-400 hover:text-white hover:bg-white/[0.04]'
          }
        `}
      >
        <span className="opacity-80">{activeFw.icon}</span>
        <span>{activeFw.label}</span>
      </button>

      {openMenu === 'fw' && (
        <div className="absolute top-[calc(100%+6px)] left-0 w-44 bg-[#0A0A0A] border border-white/[0.08] rounded-lg shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200 ring-1 ring-white/5">
          <div className="p-1">
            <div className="px-2 py-1.5 text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">Framework</div>
            {FRAMEWORKS.map((fw) => (
              <button
                key={fw.id}
                onClick={() => { setActiveFw(fw); setOpenMenu(null); }}
                className={`
                  w-full flex items-center gap-2 px-2 py-1.5 rounded-md transition-all duration-200 text-left
                  ${activeFw.id === fw.id ? 'bg-white/[0.08] text-white' : 'text-neutral-400 hover:bg-white/[0.04] hover:text-neutral-200'}
                `}
              >
                <span className="text-sm">{fw.icon}</span>
                <span className="text-xs">{fw.label}</span>
                {activeFw.id === fw.id && <Check className="ml-auto w-3 h-3 text-[#FF9770]" />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>

    {/* VISUAL SEPARATOR */}
    <div className="w-[1px] h-3 bg-white/[0.06] mx-0.5" />

    {/* VERSION SEGMENT */}
    <div className="relative h-full">
      <button
        onClick={() => setOpenMenu(openMenu === 'version' ? null : 'version')}
        className={`
          h-full pl-2 pr-1.5 rounded-md text-xs font-mono transition-all duration-200 flex items-center gap-1
          ${openMenu === 'version'
            ? 'bg-white/[0.1] text-white shadow-sm'
            : 'text-neutral-400 hover:text-white hover:bg-white/[0.04]'
          }
        `}
      >
        <span className="tracking-tight">{activeVersion}</span>
        <ChevronDown className={`w-3 h-3 opacity-50 transition-transform duration-200 ${openMenu === 'version' ? 'rotate-180' : ''}`} />
      </button>

      {openMenu === 'version' && (
        <div className="absolute top-[calc(100%+6px)] left-0 w-32 bg-[#0A0A0A] border border-white/[0.08] rounded-lg shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200 ring-1 ring-white/5">
          <div className="p-1">
            <div className="px-2 py-1.5 text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">Version</div>
            {activeFw.versions.map((v) => (
              <button
                key={v}
                onClick={() => { setActiveVersion(v); setOpenMenu(null); }}
                className={`
                  w-full flex items-center justify-between px-2 py-1.5 rounded-md transition-all duration-200 text-left font-mono
                  ${activeVersion === v ? 'bg-white/[0.08] text-white' : 'text-neutral-400 hover:bg-white/[0.04] hover:text-neutral-200'}
                `}
              >
                <span className="text-xs">{v}</span>
                {activeVersion === v && <Check className="w-3 h-3 text-[#FF9770]" />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>

  </div>

  {/* MODEL SELECTOR (Kept separate but visually aligned) */}
  <div className="relative">
    <button
      onClick={() => setOpenMenu(openMenu === 'model' ? null : 'model')}
      className={`
        h-7 pl-2 pr-2.5 rounded-md text-xs font-medium border transition-all duration-200 flex items-center gap-1.5
        ${openMenu === 'model'
          ? 'bg-white/[0.08] border-white/20 text-white'
          : 'bg-white/[0.03] border-white/[0.06] text-neutral-400 hover:text-white hover:bg-white/[0.06] hover:border-white/10'
        }
      `}
    >
      <span className="opacity-80">{activeModel.icon}</span>
      <span className="hidden sm:inline">{activeModel.label}</span>
      <ChevronDown className={`w-3 h-3 opacity-50 ml-0.5 transition-transform duration-200 ${openMenu === 'model' ? 'rotate-180' : ''}`} />
    </button>

    {openMenu === 'model' && (
      <div className="absolute top-[calc(100%+8px)] right-0 sm:left-0 w-44 bg-[#0A0A0A] border border-white/[0.08] rounded-lg shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200 ring-1 ring-white/5">
        <div className="p-1">
          <div className="px-2 py-1.5 text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">Model</div>
          {MODELS.map((m) => (
            <button
              key={m.id}
              onClick={() => { setActiveModel(m); setOpenMenu(null); }}
              className={`
                w-full flex items-center gap-2 px-2 py-1.5 rounded-md transition-all duration-200 text-left
                ${activeModel.id === m.id ? 'bg-white/[0.08] text-white' : 'text-neutral-400 hover:bg-white/[0.04] hover:text-neutral-200'}
              `}
            >
              <span className="text-sm">{m.icon}</span>
              <span className="text-xs">{m.label}</span>
              {activeModel.id === m.id && <Check className="ml-auto w-3 h-3 text-[#FF9770]" />}
            </button>
          ))}
        </div>
      </div>
    )}
  </div>

</div>


                {/* RIGHT: Smart Submit Button */}
                <button
                  disabled={!input.trim()}
                  className={`
                    relative h-7 rounded-md flex items-center justify-center gap-1.5 transition-all duration-300 overflow-hidden 
                    ${input.trim()
                      ? 'bg-gradient-to-r from-[#FF9770] to-[#ff8c5e] text-black hover:shadow-lg hover:shadow-orange-500/30 hover:scale-110 active:scale-95 px-3'
                      : 'bg-white/[0.03] text-neutral-600 cursor-not-allowed w-7 border border-white/[0.06]'
                    }
                  `}
                >
                  <span className={`text-xs font-medium whitespace-nowrap transition-all duration-300 ${input.trim() ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4 absolute'}`}>
                    {input.toLowerCase().includes('explain') ? 'Explain' :
                      input.toLowerCase().includes('create') ? 'Create' :
                        input.toLowerCase().includes('build') ? 'Build' :
                          input.toLowerCase().includes('fix') ? 'Fix' :
                            input.toLowerCase().includes('help') ? 'Help' :
                              input.toLowerCase().includes('show') ? 'Show' :
                                input.toLowerCase().includes('write') ? 'Write' :
                                  'Send'}
                  </span>
                  <ArrowUp className={`w-3 h-3 stroke-[2.5] transition-all duration-300 ${input.trim() ? 'opacity-0 scale-50 rotate-45 absolute' : 'opacity-100 scale-100 rotate-0'}`} />
                </button>

              </div>
            </div>
          </div>
        </div>

        {/* --- SOCIAL PROOF (Untouched) --- */}
        <div className="mt-16 opacity-0 animate-[fadeIn_1s_ease-out_0.5s_forwards] flex flex-col items-center gap-6">
          <p className="text-[10px] text-neutral-600 font-bold uppercase tracking-[0.2em]">Trusted by builders at</p>
          <div className="flex items-center gap-10 opacity-30">
            {['Vercel', 'Linear', 'Raycast', 'Scale'].map(name => (
              <span key={name} className="text-sm font-bold text-white tracking-widest uppercase hover:text-[#FF9770] transition-colors cursor-default">{name}</span>
            ))}
          </div>
        </div>

      </div>

    </main>
  );
}