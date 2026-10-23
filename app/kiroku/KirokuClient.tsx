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
import { useI18n } from "@/i18n/context";

const WAVEFORM_HEIGHTS = [
  12, 24, 16, 28, 14, 22, 10, 26, 18, 12, 25, 20, 15, 27, 19, 11, 23, 17, 26, 14,
];

export default function KirokuClient() {
  const { t: contextT } = useI18n();

  const t = (path: string, params?: Record<string, string | number>) => {
    const fullPath =
      path.startsWith("kiroku.") || path.startsWith("common.")
        ? path
        : `kiroku.${path}`;
    return contextT(fullPath, params);
  };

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

  const featurePills = [
    t("hero.features.typewriter"),
    t("hero.features.katex"),
    t("hero.features.edgeSync"),
    t("hero.features.oneClickExport"),
  ];

  const trustItems = [
    t("features.trustItem1"),
    t("features.trustItem2"),
    t("features.trustItem3"),
    t("features.trustItem4"),
  ];

  const tiers = [
    {
      level: t("hierarchy.level1.level"),
      title: t("hierarchy.level1.title"),
      desc: t("hierarchy.level1.desc"),
    },
    {
      level: t("hierarchy.level2.level"),
      title: t("hierarchy.level2.title"),
      desc: t("hierarchy.level2.desc"),
    },
    {
      level: t("hierarchy.level3.level"),
      title: t("hierarchy.level3.title"),
      desc: t("hierarchy.level3.desc"),
    },
    {
      level: t("hierarchy.level4.level"),
      title: t("hierarchy.level4.title"),
      desc: t("hierarchy.level4.desc"),
      active: true,
    },
  ];

  const breadcrumbs = [
    t("hierarchy.level1.title"),
    t("hierarchy.level2.title"),
    t("hierarchy.level3.title"),
    t("hierarchy.level4.title"),
  ];

  const nodes = [
    {
      label: t("roadmap.node1.label"),
      title: t("roadmap.node1.title"),
      sub: t("roadmap.node1.sub"),
    },
    {
      label: t("roadmap.node2.label"),
      title: t("roadmap.node2.title"),
      sub: t("roadmap.node2.sub"),
      active: true,
    },
    {
      label: t("roadmap.node3.label"),
      title: t("roadmap.node3.title"),
      sub: t("roadmap.node3.sub"),
    },
  ];

  const infraItems = [
    {
      num: t("roadmap.infraItem1.num"),
      title: t("roadmap.infraItem1.title"),
      desc: t("roadmap.infraItem1.desc"),
    },
    {
      num: t("roadmap.infraItem2.num"),
      title: t("roadmap.infraItem2.title"),
      desc: t("roadmap.infraItem2.desc"),
      featured: true,
    },
    {
      num: t("roadmap.infraItem3.num"),
      title: t("roadmap.infraItem3.title"),
      desc: t("roadmap.infraItem3.desc"),
    },
  ];

  const tier1Items = [
    t("pricing.tier1.item1"),
    t("pricing.tier1.item2"),
    t("pricing.tier1.item3"),
    t("pricing.tier1.item4"),
    t("pricing.tier1.item5"),
    t("pricing.tier1.item6"),
    t("pricing.tier1.item7"),
  ];

  const tier2Items = [
    t("pricing.tier2.item1"),
    t("pricing.tier2.item2"),
    t("pricing.tier2.item3"),
    t("pricing.tier2.item4"),
    t("pricing.tier2.item5"),
    t("pricing.tier2.item6"),
    t("pricing.tier2.item7"),
  ];

  return (
    <main className="pt-24 pb-16">
      {/* --- HERO SECTION --- */}
      <section className="max-w-5xl mx-auto px-6 flex flex-col items-center text-center gap-8 pb-16 border-b-2 border-black">
        {/* Live Badge */}
        <div className="border-2 border-black px-4 py-1 text-sm font-bold uppercase tracking-widest bg-black text-white flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
          {t("hero.liveBadge")}
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-7xl font-serif font-black leading-tight uppercase tracking-tighter">
          {t("hero.title")}
          <br />
          <span className="italic font-normal text-3xl md:text-5xl block mt-2 text-gray-700">
            {t("hero.subtitle")}
          </span>
        </h1>

        <p className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-medium text-gray-800">
          {t("hero.description")}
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
            <span>{t("hero.ctaPrimary")}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="https://www.kiroku.xyz"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 border-2 border-black px-8 py-4 text-base font-bold uppercase tracking-wider bg-white text-black hover:bg-gray-100 transition-colors duration-200 min-w-[220px]"
          >
            <span>{t("hero.ctaSecondary")}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <p className="text-xs text-gray-500 font-mono">
          {t("hero.sandboxNote")}
        </p>

        {/* Feature Pills */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-mono text-gray-600">
          {featurePills.map((f) => (
            <span key={f} className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              {f}
            </span>
          ))}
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
                {t("videoDemo.canvasTitle")}
              </span>
            </div>
            <div className="flex items-center gap-2 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>{t("videoDemo.livePreview")}</span>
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
                  <span>{t("videoDemo.openApp")}</span>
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
            {t("features.tag")}
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-black uppercase tracking-tight mt-2">
            {t("features.heading")}
          </h2>
          <p className="text-sm text-gray-600 mt-2 max-w-xl mx-auto">
            {t("features.subtext")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 border-2 border-black bg-white hover:bg-gray-50 transition-colors">
            <div className="w-10 h-10 border-2 border-black flex items-center justify-center mb-4">
              <Feather className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-serif font-bold mb-2">{t("features.card1Title")}</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              {t("features.card1Desc")}
            </p>
            <div className="font-mono text-[11px] text-emerald-700 border-t border-gray-200 pt-3">
              ✓ {t("features.card1Tags")}
            </div>
          </div>

          <div className="p-6 border-2 border-black bg-white hover:bg-gray-50 transition-colors">
            <div className="w-10 h-10 border-2 border-black flex items-center justify-center mb-4">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-serif font-bold mb-2">{t("features.card2Title")}</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              {t("features.card2Desc")}
            </p>
            <div className="font-mono text-[11px] text-emerald-700 border-t border-gray-200 pt-3">
              ✓ {t("features.card2Tags")}
            </div>
          </div>

          {/* Trust Card - Full Width */}
          <div className="md:col-span-2 p-6 border-2 border-black bg-white hover:bg-gray-50 transition-colors">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-xl">
                <div className="w-10 h-10 border-2 border-black flex items-center justify-center mb-4">
                  <Shield className="w-5 h-5" />
                </div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-emerald-700 font-semibold mb-1">
                  {t("features.trustTag")}
                </div>
                <h3 className="text-xl font-serif font-bold mb-2">
                  {t("features.trustTitle")}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {t("features.trustDesc")}
                </p>
              </div>
              <div className="bg-gray-50 border-2 border-black p-5 lg:w-80 shrink-0 space-y-2.5 font-mono text-xs">
                {trustItems.map((item) => (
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
            <span>{t("hierarchy.tag")}</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-black uppercase tracking-tight">
            {t("hierarchy.heading")}
          </h2>
          <p className="text-sm text-gray-600 mt-2 max-w-xl mx-auto">
            {t("hierarchy.subtext")}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {tiers.map((tier) => (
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
          <span className="font-semibold text-black">{t("hierarchy.pathHierarchy")}</span>
          <div className="flex flex-wrap items-center gap-2">
            {breadcrumbs.map((item, i, arr) => (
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
          <span className="text-gray-500">{t("hierarchy.breadcrumbs")}</span>
        </div>
      </section>

      {/* --- FUTURE ROADMAP --- */}
      <section className="max-w-5xl mx-auto px-6 py-12 border-t-2 border-black">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 border-2 border-black px-3 py-1 font-mono text-xs font-semibold mb-3 uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>{t("roadmap.tag")}</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-black uppercase tracking-tight">
            {t("roadmap.heading")}
          </h2>
          <p className="text-sm text-gray-600 mt-2 max-w-xl mx-auto">
            {t("roadmap.subtext")}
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
                    {t("roadmap.mindCanvasTitle")}
                  </h3>
                  <p className="text-[11px] text-gray-500 font-mono">
                    {t("roadmap.mindCanvasSub")}
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-mono px-2.5 py-0.5 border border-black font-semibold uppercase">
                {t("roadmap.mindCanvasStatus")}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {nodes.map((node) => (
                <div
                  key={node.label}
                  className={`p-3 border-2 ${node.active ? "border-black bg-black text-white" : "border-gray-300"}`}
                >
                  {node.active && (
                    <div className="text-[8px] font-mono font-bold text-emerald-400 mb-0.5">
                      {t("roadmap.activeBadge")}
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
                {t("roadmap.mindCanvasFooter")}
              </span>
              <span className="text-emerald-700 font-semibold">
                {t("roadmap.mindCanvasBacker")}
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
                    {t("roadmap.richMediaTitle")}
                  </h3>
                  <p className="text-[11px] text-gray-500 font-mono">
                    {t("roadmap.richMediaSub")}
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-mono px-2.5 py-0.5 border border-black font-semibold uppercase">
                {t("roadmap.richMediaStatus")}
              </span>
            </div>
            <div className="p-4 border border-gray-200 space-y-3">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="font-semibold">{t("roadmap.voiceMemoStream")}</span>
                <span className="text-gray-500">{t("roadmap.voiceMemoTime")}</span>
              </div>
              <div className="flex items-center gap-0.5 h-8">
                {WAVEFORM_HEIGHTS.map((h, i) => (
                  <span
                    key={i}
                    className="w-1 bg-black animate-pulse rounded-sm"
                    style={{
                      height: `${h}px`,
                      animationDelay: `${i * 0.06}s`,
                    }}
                  />
                ))}
              </div>
            </div>
            <div className="text-[11px] font-mono text-gray-500 pt-3 border-t border-gray-200">
              {t("roadmap.richMediaFooter")}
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
                    {t("roadmap.infraTitle")}
                  </h3>
                  <p className="text-[11px] text-gray-500 font-mono">
                    {t("roadmap.infraSub")}
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-mono px-3 py-1 border-2 border-black font-bold uppercase shrink-0">
                {t("roadmap.infraTag")}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
              {infraItems.map((item) => (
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
                  {t("roadmap.subscriberNote")}
                </span>
              </div>
              <div className="font-mono text-[11px] text-emerald-700 font-semibold">
                {t("roadmap.privacyNote")}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- PRICING --- */}
      <section className="max-w-5xl mx-auto px-6 py-12 border-t-2 border-black">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 border-2 border-black px-3 py-1 font-mono text-xs font-semibold mb-3 uppercase tracking-widest">
            {t("pricing.tag")}
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-black uppercase tracking-tight">
            {t("pricing.heading")}
          </h2>
          <p className="text-sm text-gray-600 mt-2">
            {t("pricing.subtext")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Free Tier */}
          <div className="border-2 border-black p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs uppercase tracking-wider text-gray-500 font-semibold">
                  {t("pricing.tier1.tier")}
                </span>
                <span className="border border-black px-2.5 py-0.5 font-mono text-[11px] font-medium">
                  {t("pricing.tier1.badge")}
                </span>
              </div>
              <h3 className="text-2xl font-serif font-bold mb-1">
                {t("pricing.tier1.title")}
              </h3>
              <p className="text-xs text-gray-600 mb-6">
                {t("pricing.tier1.desc")}
              </p>
              <div className="mb-6 pb-6 border-b-2 border-black">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-serif font-black">{t("pricing.tier1.price")}</span>
                  <span className="text-sm text-gray-500 font-mono">
                    {t("pricing.tier1.period")}
                  </span>
                </div>
                <p className="text-[11px] font-mono text-emerald-700 mt-1 font-medium">
                  {t("pricing.tier1.guarantee")}
                </p>
              </div>
              <ul className="space-y-2.5 text-xs text-gray-700 mb-8">
                {tier1Items.map((item) => {
                  const colonMatch = item.match(/^([^:：]+)[:：]\s*(.*)$/);
                  return (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>
                        {colonMatch ? (
                          <>
                            <strong>{colonMatch[1]}</strong>: {colonMatch[2]}
                          </>
                        ) : (
                          item
                        )}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
            <a
              href="https://app.kiroku.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border-2 border-black px-6 py-3 text-sm font-bold uppercase tracking-wider bg-white text-black hover:bg-gray-100 transition-colors"
            >
              {t("pricing.tier1.cta")} <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Pro Tier */}
          <div className="border-2 border-black p-6 bg-black text-white flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs uppercase tracking-wider text-gray-400 font-semibold">
                  {t("pricing.tier2.tier")}
                </span>
                <span className="border border-emerald-500 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-400">
                  {t("pricing.tier2.badge")}
                </span>
              </div>
              <h3 className="text-2xl font-serif font-bold mb-1">
                {t("pricing.tier2.title")}
              </h3>
              <p className="text-xs text-gray-400 mb-6">
                {t("pricing.tier2.desc")}
              </p>
              <div className="mb-6 pb-6 border-b border-gray-700">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-serif font-black">{t("pricing.tier2.price")}</span>
                  <span className="text-sm text-gray-400 font-mono">
                    {t("pricing.tier2.period")}
                  </span>
                </div>
                <p className="text-[11px] font-mono text-emerald-400 mt-1 font-medium">
                  {t("pricing.tier2.guarantee")}
                </p>
              </div>
              <ul className="space-y-2.5 text-xs text-gray-300 mb-8">
                {tier2Items.map((item) => (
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
              {t("pricing.tier2.cta")} <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* --- BOTTOM CTA BANNER --- */}
      <section className="max-w-5xl mx-auto px-6 py-12 text-center">
        <div className="border-2 border-black p-8 md:p-12 bg-black text-white space-y-6">
          <div className="inline-flex items-center gap-2 border border-emerald-500 px-3 py-1 text-xs font-mono text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>{t("bottomCta.badge")}</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold uppercase tracking-tight">
            {t("bottomCta.heading")}
          </h2>
          <p className="text-gray-300 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            {t("bottomCta.description")}
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <a
              href="https://app.kiroku.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 border-2 border-white px-8 py-4 text-base font-bold uppercase tracking-wider bg-white text-black hover:bg-gray-200 transition-colors duration-200 min-w-[220px]"
            >
              <span>{t("bottomCta.ctaPrimary")}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="https://www.kiroku.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 border-2 border-gray-600 px-8 py-4 text-base font-bold uppercase tracking-wider bg-transparent text-white hover:border-white transition-colors duration-200 min-w-[220px]"
            >
              <span>{t("bottomCta.ctaSecondary")}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
