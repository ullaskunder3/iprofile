"use client";

import React, { useState, useRef } from "react";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  ArrowRight,
  Check,
  Zap,
  Shield,
  Feather,
  Layers,
  Brain,
  Mic,
  Server,
} from "lucide-react";

export default function KirokuClient() {
  // Video State
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <main className="pt-24 pb-16">
      {/* --- HERO SECTION --- */}
      <section className="max-w-5xl mx-auto px-6 flex flex-col items-center text-center gap-8 pb-16 border-b-2 border-black">
        {/* Live Badge */}
        <div className="border-2 border-black px-4 py-1 text-sm font-bold uppercase tracking-widest bg-black text-white flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
          Live — Free to Use
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-7xl font-serif font-black leading-tight uppercase tracking-tighter">
          Kiroku.
          <br />
          <span className="italic font-normal text-3xl md:text-5xl block mt-2 text-gray-700">
            Where speed meets serenity for your writing.
          </span>
        </h1>

        <p className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-medium text-gray-800">
          A minimalist, high-speed living library for writing, organization, and
          ideas. No clutter. No redundant popups. Instant markdown rendering and
          seamless edge persistence.
        </p>

        {/* Product Hunt Badge */}
        <a
          href="https://www.producthunt.com/products/kiroku-2?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-kiroku-2"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:opacity-90 transition-opacity"
        >
          <img
            src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1244708&theme=light"
            alt="Kiroku on Product Hunt"
            className="h-12 w-auto"
          />
        </a>

        {/* CTA Buttons */}
        <div className="mt-2 flex flex-wrap justify-center gap-4">
          <a
            href="https://app.kiroku.xyz"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 border-2 border-black px-8 py-4 text-base font-bold uppercase tracking-wider bg-black text-white hover:bg-gray-800 transition-colors duration-200 min-w-[220px]"
          >
            <span>Start Writing Free</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="https://www.kiroku.xyz"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 border-2 border-black px-8 py-4 text-base font-bold uppercase tracking-wider bg-white text-black hover:bg-gray-100 transition-colors duration-200 min-w-[220px]"
          >
            <span>Learn More</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <p className="text-xs text-gray-500 font-mono">
          Free Sandbox · No credit card or account needed
        </p>

        {/* Feature Pills */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-mono text-gray-600">
          {["Typewriter Focus", "KaTeX Math", "Edge Sync", "1-Click Export"].map(
            (f) => (
              <span key={f} className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                {f}
              </span>
            )
          )}
        </div>
      </section>

      {/* --- VIDEO DEMO SHOWCASE --- */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <div className="border-2 border-black bg-black overflow-hidden shadow-lg">
          {/* Top Window Bar */}
          <div className="bg-gray-900 border-b border-gray-800 px-4 py-2.5 flex items-center justify-between text-xs text-gray-400 font-mono">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-yellow-500 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-green-500 inline-block"></span>
              <span className="ml-2 font-sans text-gray-300 font-medium">
                Kiroku Canvas Preview
              </span>
            </div>
            <div className="flex items-center gap-2 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Live Preview</span>
            </div>
          </div>

          {/* Video Container */}
          <div className="relative aspect-[16/10] w-full bg-black group">
            <video
              ref={videoRef}
              src="/kiroku-demo.mp4"
              autoPlay
              loop
              muted={isMuted}
              playsInline
              className="w-full h-full object-cover"
            />

            {/* Overlay Controls */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4 pointer-events-none">
              <div className="flex items-center justify-between text-white pointer-events-auto">
                <div className="flex items-center gap-3">
                  <button
                    onClick={togglePlay}
                    className="w-9 h-9 rounded-full bg-white/20 backdrop-blur flex items-center justify-center hover:bg-white/40 transition-colors"
                    title={isPlaying ? "Pause" : "Play"}
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4 text-white" />
                    ) : (
                      <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                    )}
                  </button>
                  <button
                    onClick={toggleMute}
                    className="w-9 h-9 rounded-full bg-white/20 backdrop-blur flex items-center justify-center hover:bg-white/40 transition-colors"
                    title={isMuted ? "Unmute" : "Mute"}
                  >
                    {isMuted ? (
                      <VolumeX className="w-4 h-4 text-white" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-white" />
                    )}
                  </button>
                </div>
                <a
                  href="https://app.kiroku.xyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono bg-white text-black px-4 py-2 border border-black font-bold uppercase hover:bg-gray-200 transition-colors flex items-center gap-1.5"
                >
                  <span>Open App</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FEATURES --- */}
      <section className="max-w-5xl mx-auto px-6 py-12 border-t-2 border-black">
        <div className="text-center mb-10">
          <span className="font-mono text-xs uppercase tracking-widest text-gray-500 font-semibold">
            Distraction-Free Engineering
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-black uppercase tracking-tight mt-2">
            Crafted for Uninterrupted Thought
          </h2>
          <p className="text-sm text-gray-600 mt-2 max-w-xl mx-auto">
            Every interaction is calibrated for high-speed responsiveness and
            quiet elegance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              icon: <Feather className="w-5 h-5" />,
              title: "Fluid Typography Rhythm",
              desc: "Carefully tuned line-height, optical tracking, and responsive layout for effortless reading and natural writing flow.",
              tags: "Optical tracking · Adaptive margins · Serene contrast",
            },
            {
              icon: <Zap className="w-5 h-5" />,
              title: "Effortless, Fast Writing",
              desc: "Instant markdown preview, interactive math and live code blocks with zero lag and instant keystroke response.",
              tags: "Sub-millisecond latency · KaTeX formulas · Live syntax",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="p-6 border-2 border-black bg-white hover:bg-gray-50 transition-colors"
            >
              <div className="w-10 h-10 border-2 border-black flex items-center justify-center mb-4">
                {f.icon}
              </div>
              <h3 className="text-lg font-serif font-bold mb-2">{f.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                {f.desc}
              </p>
              <div className="font-mono text-[11px] text-emerald-700 border-t border-gray-200 pt-3">
                ✓ {f.tags}
              </div>
            </div>
          ))}

          {/* Trust Card - Full Width */}
          <div className="md:col-span-2 p-6 border-2 border-black bg-white hover:bg-gray-50 transition-colors">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-xl">
                <div className="w-10 h-10 border-2 border-black flex items-center justify-center mb-4">
                  <Shield className="w-5 h-5" />
                </div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-emerald-700 font-semibold mb-1">
                  Trust + Control
                </div>
                <h3 className="text-xl font-serif font-bold mb-2">
                  Your notes. Your choice. Always.
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Start writing locally. When you're ready to back up to the
                  cloud, flip a switch. Change your mind? Your local draft stays
                  safe. Never lose work, never feel locked in.
                </p>
              </div>
              <div className="bg-gray-50 border-2 border-black p-5 lg:w-80 shrink-0 space-y-2.5 font-mono text-xs">
                {[
                  "Write offline, sync anytime",
                  "Keep a local copy even after syncing",
                  "Unsync without losing a word",
                  "Resume syncing whenever you want",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- KNOWLEDGE HIERARCHY --- */}
      <section className="max-w-5xl mx-auto px-6 py-12 border-t-2 border-black">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 border-2 border-black px-3 py-1 font-mono text-xs font-semibold mb-3 uppercase tracking-widest">
            <Layers className="w-3.5 h-3.5" />
            <span>Clean Hierarchy</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-black uppercase tracking-tight">
            Structured 4-Tier Knowledge Tree
          </h2>
          <p className="text-sm text-gray-600 mt-2 max-w-xl mx-auto">
            Simple, intuitive organization for your notes, guides, books, and
            personal knowledge base.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              level: "Level 01 · Root",
              title: "Library",
              desc: "Company or personal root workspace. Houses your complete ecosystem of books.",
            },
            {
              level: "Level 02 · Module",
              title: "Book",
              desc: "Dedicated subject or project module with custom title and brand accent color.",
            },
            {
              level: "Level 03 · Group",
              title: "Chapter",
              desc: "Logical folder grouping to organize documents into coherent topics.",
            },
            {
              level: "Level 04 · Document",
              title: "Page",
              desc: "Distraction-free canvas with markdown, math formulas, live code, and media.",
              active: true,
            },
          ].map((tier) => (
            <div
              key={tier.title}
              className={`p-5 border-2 ${tier.active ? "border-black bg-black text-white" : "border-black bg-white hover:bg-gray-50"} transition-colors`}
            >
              <div
                className={`font-mono text-[10px] font-bold tracking-widest uppercase mb-3 ${tier.active ? "text-emerald-400" : "text-gray-500"}`}
              >
                {tier.level}
              </div>
              <h3
                className={`font-serif font-bold text-lg mb-1 ${tier.active ? "text-white" : "text-black"}`}
              >
                {tier.title}
              </h3>
              <p
                className={`text-xs leading-relaxed ${tier.active ? "text-gray-300" : "text-gray-600"}`}
              >
                {tier.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 p-4 border-2 border-black flex flex-col md:flex-row items-center justify-between gap-3 font-mono text-xs text-gray-600">
          <span className="font-semibold text-black">Path Hierarchy:</span>
          <div className="flex flex-wrap items-center gap-2">
            {["Library", "Book", "Chapter", "Page"].map((item, i, arr) => (
              <React.Fragment key={item}>
                <span className="border border-black px-2.5 py-1 font-medium text-black text-[11px]">
                  {item}
                </span>
                {i < arr.length - 1 && (
                  <span className="text-gray-400">›</span>
                )}
              </React.Fragment>
            ))}
          </div>
          <span className="text-gray-500">Bi-directional Breadcrumbs</span>
        </div>
      </section>

      {/* --- FUTURE ROADMAP --- */}
      <section className="max-w-5xl mx-auto px-6 py-12 border-t-2 border-black">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 border-2 border-black px-3 py-1 font-mono text-xs font-semibold mb-3 uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>In Active Development · Future Horizons</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-black uppercase tracking-tight">
            Big Architecture. Zero Bloat.
          </h2>
          <p className="text-sm text-gray-600 mt-2 max-w-xl mx-auto">
            Engineered on lean foundations. Powered by early subscriber backing
            to scale dedicated AWS edge infrastructure and visual tools.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Mind Canvas */}
          <div className="lg:col-span-2 border-2 border-black p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 border-2 border-black flex items-center justify-center">
                  <Brain className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base">
                    Mind Canvas
                  </h3>
                  <p className="text-[11px] text-gray-500 font-mono">
                    Bi-directional Node Graph & Visual Mapping
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-mono px-2.5 py-0.5 border border-black font-semibold uppercase">
                In Development
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                {
                  label: "NODE 01",
                  title: "Core Thought",
                  sub: "Raw markdown capture",
                },
                {
                  label: "NODE 02",
                  title: "LaTeX & Proofs",
                  sub: "Interactive equations",
                  active: true,
                },
                {
                  label: "NODE 03",
                  title: "Vault Release",
                  sub: "Multi-device sync",
                },
              ].map((node) => (
                <div
                  key={node.label}
                  className={`p-3 border-2 ${node.active ? "border-black bg-black text-white" : "border-gray-300"}`}
                >
                  {node.active && (
                    <div className="text-[8px] font-mono font-bold text-emerald-400 mb-0.5">
                      ACTIVE
                    </div>
                  )}
                  <div
                    className={`text-[9px] font-mono font-bold mb-1 ${node.active ? "text-emerald-400" : "text-gray-500"}`}
                  >
                    {node.label}
                  </div>
                  <div
                    className={`font-semibold text-xs ${node.active ? "text-white" : "text-black"}`}
                  >
                    {node.title}
                  </div>
                  <div
                    className={`text-[10px] mt-0.5 ${node.active ? "text-gray-300" : "text-gray-500"}`}
                  >
                    {node.sub}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px] font-mono text-gray-500 pt-3 border-t border-gray-200">
              <span>
                Connects notes, formulas & diagrams into infinite visual boards
              </span>
              <span className="text-emerald-700 font-semibold">
                Zero Surcharge for Backers
              </span>
            </div>
          </div>

          {/* Rich Media Hub */}
          <div className="border-2 border-black p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 border-2 border-black flex items-center justify-center">
                  <Mic className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base">
                    Rich Media Hub
                  </h3>
                  <p className="text-[11px] text-gray-500 font-mono">
                    Audio & Voice Memos
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-mono px-2.5 py-0.5 border border-black font-semibold uppercase">
                Upcoming
              </span>
            </div>
            <div className="p-4 border border-gray-200 space-y-3">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="font-semibold">Voice Memo Stream</span>
                <span className="text-gray-500">02:14 / 04:30</span>
              </div>
              <div className="flex items-center gap-0.5 h-8">
                {Array.from({ length: 20 }, (_, i) => (
                  <span
                    key={i}
                    className="w-1 bg-black animate-pulse rounded-sm"
                    style={{
                      height: `${8 + Math.random() * 20}px`,
                      animationDelay: `${i * 0.06}s`,
                    }}
                  />
                ))}
              </div>
            </div>
            <div className="text-[11px] font-mono text-gray-500 pt-3 border-t border-gray-200">
              Native audio waveform players & 16:9 video embeds
            </div>
          </div>

          {/* Infrastructure Roadmap - Full Width */}
          <div className="lg:col-span-3 border-2 border-black p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-black flex items-center justify-center">
                  <Server className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base">
                    Infrastructure Roadmap & Bring Your Own Keys
                  </h3>
                  <p className="text-[11px] text-gray-500 font-mono">
                    From lean local foundation to dedicated enterprise AWS scale
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-mono px-3 py-1 border-2 border-black font-bold uppercase shrink-0">
                Scaling with Supporter Backing
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
              {[
                {
                  num: "01 / Current Engine",
                  title: "Local-First & SQLite Edge",
                  desc: "Zero-bloat local persistence, sub-millisecond response, and complete privacy.",
                },
                {
                  num: "02 / Dedicated AWS Scaling",
                  title: "AWS S3 & Media CDN",
                  desc: "Scaling high-speed S3 asset storage and distributed multi-region sync for subscribers.",
                  featured: true,
                },
                {
                  num: "03 / Bring Your Own Key (BYOK)",
                  title: "Direct Private API Keys",
                  desc: "Plug in private OpenAI, Claude, or custom S3 buckets with zero markup.",
                },
              ].map((item) => (
                <div
                  key={item.num}
                  className={`p-4 border-2 ${item.featured ? "border-black" : "border-gray-300"} space-y-1.5`}
                >
                  <div className="font-bold text-[11px] text-gray-500 uppercase">
                    {item.num}
                  </div>
                  <div className="font-sans font-bold text-sm text-black">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-gray-600 font-sans leading-relaxed">
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-600 pt-3 border-t border-gray-200">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-black"></span>
                <span>
                  Early Lite Power subscribers unlock all future infrastructure
                  upgrades at zero surcharge.
                </span>
              </div>
              <div className="font-mono text-[11px] text-emerald-700 font-semibold">
                Privacy-First · Zero Middleman Markup
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- PRICING --- */}
      <section className="max-w-5xl mx-auto px-6 py-12 border-t-2 border-black">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 border-2 border-black px-3 py-1 font-mono text-xs font-semibold mb-3 uppercase tracking-widest">
            Transparent Pricing
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-black uppercase tracking-tight">
            Marketable Pricing Structure
          </h2>
          <p className="text-sm text-gray-600 mt-2">
            Start writing in your serene sandbox for free, or power up with
            infinite scale and cloud backup.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Free Tier */}
          <div className="border-2 border-black p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs uppercase tracking-wider text-gray-500 font-semibold">
                  Tier 1
                </span>
                <span className="border border-black px-2.5 py-0.5 font-mono text-[11px] font-medium">
                  Free Sandbox
                </span>
              </div>
              <h3 className="text-2xl font-serif font-bold mb-1">
                Serene Sandbox
              </h3>
              <p className="text-xs text-gray-600 mb-6">
                For solo thinkers, students, and casual note-takers.
              </p>
              <div className="mb-6 pb-6 border-b-2 border-black">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-serif font-black">$0.00</span>
                  <span className="text-sm text-gray-500 font-mono">
                    / forever
                  </span>
                </div>
                <p className="text-[11px] font-mono text-emerald-700 mt-1 font-medium">
                  ✓ No credit card or account required
                </p>
              </div>
              <ul className="space-y-2.5 text-xs text-gray-700 mb-8">
                {[
                  "Unlimited Local Notes: Write freely on your device",
                  "Full Markdown & KaTeX Math rendering",
                  "Instant auto-save to browser storage",
                  "4-Tier Knowledge Hierarchy (Library → Book → Chapter → Page)",
                  "Mermaid Diagram support",
                  "1-Click Markdown & JSON Export",
                  "Typewriter Focus Mode",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>{item.split(":")[0]}</strong>
                      {item.includes(":") ? `: ${item.split(":")[1]}` : ""}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href="https://app.kiroku.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border-2 border-black px-6 py-3 text-sm font-bold uppercase tracking-wider bg-white text-black hover:bg-gray-100 transition-colors"
            >
              Start Writing Free <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Pro Tier */}
          <div className="border-2 border-black p-6 bg-black text-white flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs uppercase tracking-wider text-gray-400 font-semibold">
                  Tier 2
                </span>
                <span className="border border-emerald-500 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-400">
                  Lite Power (Early Access)
                </span>
              </div>
              <h3 className="text-2xl font-serif font-bold mb-1">
                Lite Power
              </h3>
              <p className="text-xs text-gray-400 mb-6">
                For power users who want cloud sync, unlimited scale & advanced
                features.
              </p>
              <div className="mb-6 pb-6 border-b border-gray-700">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-serif font-black">$5</span>
                  <span className="text-sm text-gray-400 font-mono">
                    / month
                  </span>
                </div>
                <p className="text-[11px] font-mono text-emerald-400 mt-1 font-medium">
                  ✓ Early backer price — locked in forever
                </p>
              </div>
              <ul className="space-y-2.5 text-xs text-gray-300 mb-8">
                {[
                  "Everything in Serene Sandbox",
                  "Cloud Sync & Multi-Device Access",
                  "Unlimited Cloud Storage",
                  "PDF Export (Watermark-Free)",
                  "Priority support",
                  "All future features at zero surcharge",
                  "Mind Canvas & Rich Media Hub (when live)",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href="https://app.kiroku.xyz/sign-up"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border-2 border-white px-6 py-3 text-sm font-bold uppercase tracking-wider bg-white text-black hover:bg-gray-200 transition-colors"
            >
              Get Lite Power <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* --- BOTTOM CTA BANNER --- */}
      <section className="max-w-5xl mx-auto px-6 py-12 text-center">
        <div className="border-2 border-black p-8 md:p-12 bg-black text-white space-y-6">
          <div className="inline-flex items-center gap-2 border border-emerald-500 px-3 py-1 text-xs font-mono text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>LIVE — START FOR FREE</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold uppercase tracking-tight">
            "Less noise. More clarity."
          </h2>
          <p className="text-gray-300 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            When your tools get out of the way, your ideas come alive. No
            account needed to start. Try Kiroku free today.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <a
              href="https://app.kiroku.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 border-2 border-white px-8 py-4 text-base font-bold uppercase tracking-wider bg-white text-black hover:bg-gray-200 transition-colors duration-200 min-w-[220px]"
            >
              <span>Start Writing Free</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="https://www.kiroku.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 border-2 border-gray-600 px-8 py-4 text-base font-bold uppercase tracking-wider bg-transparent text-white hover:border-white transition-colors duration-200 min-w-[220px]"
            >
              <span>View Full Site</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
