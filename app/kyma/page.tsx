"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ZoomableImage from "../components/ZoomableImage";
import { useI18n } from "@/i18n/context";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  FlaskConical,
  Waves,
  Sparkles,
  Smartphone,
} from "lucide-react";

type Locale = "en" | "es" | "fr" | "zh";

const COPY: Record<
  Locale,
  {
    statusTag: string;
    stageBadge: string;
    title: string;
    subtitle: string;
    desc: string;
    metrics: { label: string; value: string }[];
    videoHeader: string;
    videoBadge: string;
    overviewTitle: string;
    overviewBody1: string;
    overviewBody2: string;
    featuresTitle: string;
    bullets: string[];
    galleryTitle: string;
    gallerySubtitle: string;
    testingTitle: string;
    testingBody: string;
    optInLabel: string;
    playStoreLabel: string;
    studentNoteTitle: string;
    studentNoteBody: string;
    privacyLink: string;
    screens: { src: string; label: string; alt: string }[];
  }
> = {
  en: {
    statusTag: "Closed Beta · Test Release",
    stageBadge: "Google Play Closed Beta",
    title: "KYMA",
    subtitle: "Every line sings. A tactile falling-block arcade game.",
    desc: "Stack glossy squircle blocks, chain multi-line clears, and climb through endless 5-level phase shifts powered by real-time procedural Web Audio synthesis.",
    metrics: [
      { label: "Stage", value: "Closed Beta" },
      { label: "Release Track", value: "Test Release" },
      { label: "Platform", value: "Android (Capacitor)" },
      { label: "Audio Engine", value: "Web Audio API" },
    ],
    videoHeader: "kyma_promo.mp4",
    videoBadge: "Gameplay Preview",
    overviewTitle: "Crafted for the flow state",
    overviewBody1:
      "KYMA pairs classic endless line-clearing arcade mechanics with a live procedural synthesizer. Every move, rotation, hard drop, and line clear generates real-time FM and filtered-noise audio with zero external sound files.",
    overviewBody2:
      "Every 5 levels unlocks a new visual palette and deterministic Phase Modifier, shifting gravity curves, lock delays, and scoring bonuses as you climb from Drift to Zenith.",
    featuresTitle: "Core Mechanics & Tech",
    bullets: [
      "6 Endless Phase Tiers: Drift, Pulse, Resonance, Prism, Solaris, and Zenith.",
      "100% procedural Web Audio API sound engine with FM synthesis and zero sample assets.",
      "2×2 block shatter VFX, additive light streaks, and canvas score popups.",
      "Native Android wrapper via Capacitor 7 with tactile haptic feedback and score sharing.",
    ],
    galleryTitle: "Phase Progression Showcase",
    gallerySubtitle:
      "Each 5-level milestone transforms the board palette, side glows, and active scoring rules.",
    testingTitle: "Early Test Release — Join the Closed Beta",
    testingBody:
      "This is an early test release before our main xforbes.game title. Play around, test frame pacing and audio latency across Android devices, and share your honest feedback to help us improve.",
    optInLabel: "1. Opt in on Web →",
    playStoreLabel: "2. Get on Google Play ↗",
    studentNoteTitle: "Students & Aspiring Devs (Optional)",
    studentNoteBody:
      "Open to everyone — and if you're a student, it's a great way to build hands-on QA experience to add to your resume.",
    privacyLink: "Privacy Policy",
    screens: [
      {
        src: "/img/kyma/01_drift.png",
        label: "Lv 1–4 · Drift",
        alt: "KYMA Level 1 Drift phase gameplay",
      },
      {
        src: "/img/kyma/02_pulse.png",
        label: "Lv 5–9 · Pulse",
        alt: "KYMA Level 5 Pulse phase gameplay",
      },
      {
        src: "/img/kyma/04_resonance.png",
        label: "Lv 10–14 · Resonance",
        alt: "KYMA Level 10 Resonance phase gameplay",
      },
      {
        src: "/img/kyma/05_prism.png",
        label: "Lv 15–19 · Prism",
        alt: "KYMA Level 15 Prism phase gameplay",
      },
      {
        src: "/img/kyma/06_solaris.png",
        label: "Lv 20–24 · Solaris",
        alt: "KYMA Level 20 Solaris phase gameplay",
      },
      {
        src: "/img/kyma/07_zenith.png",
        label: "Lv 25+ · Zenith",
        alt: "KYMA Level 25 Zenith phase gameplay",
      },
    ],
  },
  es: {
    statusTag: "Etapa de Despliegue de Prueba · Closed Testing",
    stageBadge: "Prueba Cerrada en Google Play",
    title: "KYMA",
    subtitle: "Cada línea canta. Un arcade táctil de bloques.",
    desc: "Apila bloques brillantes, encadena limpiezas múltiples y asciende por fases cada 5 niveles con síntesis procedural Web Audio en tiempo real.",
    metrics: [
      { label: "Estado", value: "Despliegue de Prueba" },
      { label: "Canal", value: "Closed Testing" },
      { label: "Plataforma", value: "Android (Capacitor)" },
      { label: "Audio", value: "Web Audio API" },
    ],
    videoHeader: "kyma_promo.mp4",
    videoBadge: "Vista Previa",
    overviewTitle: "Diseñado para el estado de flujo",
    overviewBody1:
      "KYMA combina mecánicas arcade clásicas con un sintetizador procedural en vivo. Cada movimiento, rotación y caída genera audio en tiempo real sin archivos de sonido externos.",
    overviewBody2:
      "Cada 5 niveles desbloquea una nueva paleta visual y un modificador de fase determinista desde Drift hasta Zenith.",
    featuresTitle: "Mecánicas y Tecnología",
    bullets: [
      "6 Fases infinitas: Drift, Pulse, Resonance, Prism, Solaris y Zenith.",
      "Motor de sonido 100% procedural con Web Audio API y síntesis FM.",
      "Efectos de partículas 2×2, estelas de luz y puntuación flotante en canvas.",
      "Empaquetado nativo en Android con Capacitor 7 y vibración háptica.",
    ],
    galleryTitle: "Galería de Fases",
    gallerySubtitle:
      "Cada hito de 5 niveles transforma la paleta del tablero y las reglas de puntuación.",
    testingTitle: "Lanzamiento de Prueba Temprano — Beta Cerrada",
    testingBody:
      "Esta es una versión de prueba temprana antes de nuestro título principal xforbes.game. Prueba las funciones en Android y comparte tus comentarios para ayudarnos a mejorar.",
    optInLabel: "1. Registrarse en la Web →",
    playStoreLabel: "2. Obtener en Google Play ↗",
    studentNoteTitle: "Estudiantes y Devs (Opcional)",
    studentNoteBody:
      "Abierto a todos; si eres estudiante, es una excelente forma de ganar experiencia práctica en QA para tu currículum.",
    privacyLink: "Política de Privacidad",
    screens: [
      { src: "/img/kyma/01_drift.png", label: "Nv 1–4 · Drift", alt: "KYMA Drift" },
      { src: "/img/kyma/02_pulse.png", label: "Nv 5–9 · Pulse", alt: "KYMA Pulse" },
      { src: "/img/kyma/04_resonance.png", label: "Nv 10–14 · Resonance", alt: "KYMA Resonance" },
      { src: "/img/kyma/05_prism.png", label: "Nv 15–19 · Prism", alt: "KYMA Prism" },
      { src: "/img/kyma/06_solaris.png", label: "Nv 20–24 · Solaris", alt: "KYMA Solaris" },
      { src: "/img/kyma/07_zenith.png", label: "Nv 25+ · Zenith", alt: "KYMA Zenith" },
    ],
  },
  fr: {
    statusTag: "Phase de Déploiement Test · Closed Testing",
    stageBadge: "Test Fermé Google Play",
    title: "KYMA",
    subtitle: "Chaque ligne chante. Jeu d'arcade tactile.",
    desc: "Empilez des blocs brillants, enchaînez les lignes et progressez à travers des phases évolutives propulsées par la synthèse Web Audio en temps réel.",
    metrics: [
      { label: "Phase", value: "Déploiement Test" },
      { label: "Canal", value: "Closed Testing" },
      { label: "Plateforme", value: "Android (Capacitor)" },
      { label: "Audio", value: "Web Audio API" },
    ],
    videoHeader: "kyma_promo.mp4",
    videoBadge: "Aperçu Vidéo",
    overviewTitle: "Conçu pour l'état de flow",
    overviewBody1:
      "KYMA associe le gameplay arcade classique à un synthétiseur procédural en direct. Chaque action génère un son FM en temps réel sans aucun fichier audio externe.",
    overviewBody2:
      "Tous les 5 niveaux, une nouvelle palette visuelle et un modificateur de phase déterministe se débloquent, de Drift à Zenith.",
    featuresTitle: "Mécaniques & Architecture",
    bullets: [
      "6 Paliers sans fin : Drift, Pulse, Resonance, Prism, Solaris et Zenith.",
      "Moteur sonore 100 % procédural via Web Audio API et synthèse FM.",
      "Effets visuels d'éclats 2×2 et scores flottants sur canvas.",
      "Application Android via Capacitor 7 avec retour haptique natif.",
    ],
    galleryTitle: "Aperçu des Phases",
    gallerySubtitle:
      "Chaque palier de 5 niveaux transforme les couleurs du plateau et les bonus.",
    testingTitle: "Version de Test Anticipée — Bêta Fermée",
    testingBody:
      "Il s'agit d'une version de test anticipée avant notre titre principal xforbes.game. Testez les fonctionnalités sur Android et partagez vos retours pour nous aider à l'améliorer.",
    optInLabel: "1. S'inscrire sur le Web →",
    playStoreLabel: "2. Télécharger sur Google Play ↗",
    studentNoteTitle: "Étudiants & Devs (Optionnel)",
    studentNoteBody:
      "Ouvert à tous — et si vous êtes étudiant, c'est un excellent moyen d'acquérir une expérience pratique en QA pour votre CV.",
    privacyLink: "Politique de Confidentialité",
    screens: [
      { src: "/img/kyma/01_drift.png", label: "Niv 1–4 · Drift", alt: "KYMA Drift" },
      { src: "/img/kyma/02_pulse.png", label: "Niv 5–9 · Pulse", alt: "KYMA Pulse" },
      { src: "/img/kyma/04_resonance.png", label: "Niv 10–14 · Resonance", alt: "KYMA Resonance" },
      { src: "/img/kyma/05_prism.png", label: "Niv 15–19 · Prism", alt: "KYMA Prism" },
      { src: "/img/kyma/06_solaris.png", label: "Niv 20–24 · Solaris", alt: "KYMA Solaris" },
      { src: "/img/kyma/07_zenith.png", label: "Niv 25+ · Zenith", alt: "KYMA Zenith" },
    ],
  },
  zh: {
    statusTag: "测试部署阶段 · 封闭测试 (Closed Testing)",
    stageBadge: "Google Play 封闭测试",
    title: "KYMA",
    subtitle: "每一行都在歌唱，触感十足的方块街机游戏。",
    desc: "堆叠光泽方块、连续消行，并在实时程序化 Web Audio 合成音效的驱动下，穿越每 5 级一次的阶段视觉蜕变。",
    metrics: [
      { label: "当前阶段", value: "测试部署中" },
      { label: "测试渠道", value: "封闭测试 (Closed Testing)" },
      { label: "目标平台", value: "Android (Capacitor)" },
      { label: "音频引擎", value: "Web Audio API" },
    ],
    videoHeader: "kyma_promo.mp4",
    videoBadge: "实机预览",
    overviewTitle: "为心流状态而打造",
    overviewBody1:
      "KYMA 将经典无尽消行玩法与实时程序化合成器相结合。每次移动、旋转、硬降与消行都由 FM 合成与滤波噪声实时生成，零外部音频文件。",
    overviewBody2:
      "每提升 5 级都会解锁全新的视觉主题与阶段机制修正，从 Drift 一路攀升至 Zenith。",
    featuresTitle: "核心玩法与技术",
    bullets: [
      "6 大无尽阶段主题：Drift、Pulse、Resonance、Prism、Solaris 与 Zenith。",
      "100% 程序化 Web Audio API 音效引擎，零外部音频资源。",
      "2×2 方块破碎粒子特效、光束拖尾与画布实时得分弹出。",
      "基于 Capacitor 7 打包 Android 原生应用，支持触觉震动反馈。",
    ],
    galleryTitle: "阶段视觉展示",
    gallerySubtitle: "每 5 级里程碑都会重塑棋盘配色、侧边光效与得分规则。",
    testingTitle: "早期测试版 — 加入封闭测试 (Closed Beta)",
    testingBody:
      "这是我们主游戏 xforbes.game 发布前的早期测试版本。欢迎在 Android 设备上体验各项功能并反馈建议，帮助我们不断完善。",
    optInLabel: "1. 网页端加入测试 →",
    playStoreLabel: "2. 前往 Google Play 下载 ↗",
    studentNoteTitle: "学生与准开发者（可选）",
    studentNoteBody:
      "面向所有人开放——如果你是在校学生，这也是积累实战 QA 测试经验并写入简历的好机会。",
    privacyLink: "隐私政策",
    screens: [
      { src: "/img/kyma/01_drift.png", label: "Lv 1–4 · Drift", alt: "KYMA Drift" },
      { src: "/img/kyma/02_pulse.png", label: "Lv 5–9 · Pulse", alt: "KYMA Pulse" },
      { src: "/img/kyma/04_resonance.png", label: "Lv 10–14 · Resonance", alt: "KYMA Resonance" },
      { src: "/img/kyma/05_prism.png", label: "Lv 15–19 · Prism", alt: "KYMA Prism" },
      { src: "/img/kyma/06_solaris.png", label: "Lv 20–24 · Solaris", alt: "KYMA Solaris" },
      { src: "/img/kyma/07_zenith.png", label: "Lv 25+ · Zenith", alt: "KYMA Zenith" },
    ],
  },
};

export default function KymaProfilePage() {
  const { locale } = useI18n();
  const c = COPY[(locale as Locale) in COPY ? (locale as Locale) : "en"];

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  return (
    <div className="bg-white text-black min-h-screen font-sans selection:bg-black selection:text-white">
      <Header />

      <main className="pt-24 md:pt-32 pb-20">
        {/* HERO */}
        <section className="max-w-5xl mx-auto px-6 flex flex-col items-center text-center gap-6 pb-16 border-b-2 border-black">
          <div className="inline-flex items-center gap-2 border-2 border-black px-4 py-1.5 text-xs font-mono font-bold uppercase tracking-widest bg-amber-300 text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
            <FlaskConical className="w-3.5 h-3.5" />
            <span>{c.statusTag}</span>
          </div>

          <Image
            src="/img/kyma/icon.png"
            alt="KYMA App Icon"
            width={88}
            height={88}
          />

          <h1 className="text-5xl md:text-7xl font-serif font-black tracking-tight m-0">
            {c.title}
          </h1>

          <p className="text-xl md:text-2xl font-medium text-neutral-900 m-0">
            {c.subtitle}
          </p>

          <p className="text-base md:text-lg max-w-2xl mx-auto leading-relaxed text-neutral-700 m-0">
            {c.desc}
          </p>

          {/* Closed Beta Action Links */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-1">
            <a
              href="https://play.google.com/apps/testing/com.xforbs.kyma"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-black bg-black text-white px-5 py-2.5 text-xs font-mono font-bold uppercase tracking-wider shadow-[4px_4px_0px_0px_rgba(0,0,0,0.25)] hover:bg-neutral-800 transition-colors"
            >
              {c.optInLabel}
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.xforbs.kyma"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-black bg-white text-black px-5 py-2.5 text-xs font-mono font-bold uppercase tracking-wider shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-black hover:text-white transition-colors"
            >
              {c.playStoreLabel}
            </a>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-3xl mt-2 text-left">
            {c.metrics.map((m) => (
              <div key={m.label} className="border-2 border-black p-3 bg-neutral-50">
                <div className="text-[11px] font-mono uppercase text-neutral-500 font-bold">
                  {m.label}
                </div>
                <div className="font-bold text-sm text-black">{m.value}</div>
              </div>
            ))}
          </div>
        </section>

        {/* VIDEO PREVIEW */}
        <section className="max-w-5xl mx-auto px-6 py-14 border-b-2 border-black">
          <div className="border-2 border-black bg-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 bg-neutral-950 border-b-2 border-black text-white font-mono text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
                <span>{c.videoHeader}</span>
              </div>
              <span className="uppercase tracking-widest text-neutral-400">
                {c.videoBadge}
              </span>
            </div>

            <div className="relative w-full bg-[#070b14] group flex justify-center">
              <video
                ref={videoRef}
                src="/kyma-promo.mp4"
                autoPlay
                loop
                muted={isMuted}
                playsInline
                className="w-full max-h-[620px] object-contain"
              />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4 flex items-center justify-between opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                <div className="flex items-center gap-3">
                  <button
                    onClick={togglePlay}
                    className="w-9 h-9 rounded-full bg-white/20 backdrop-blur flex items-center justify-center hover:bg-white/40 transition-colors cursor-pointer"
                    aria-label={isPlaying ? "Pause video" : "Play video"}
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4 text-white" />
                    ) : (
                      <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                    )}
                  </button>
                  <button
                    onClick={toggleMute}
                    className="w-9 h-9 rounded-full bg-white/20 backdrop-blur flex items-center justify-center hover:bg-white/40 transition-colors cursor-pointer"
                    aria-label={isMuted ? "Unmute video" : "Mute video"}
                  >
                    {isMuted ? (
                      <VolumeX className="w-4 h-4 text-white" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-white" />
                    )}
                  </button>
                </div>
                <span className="font-mono text-xs text-white/80 uppercase tracking-wider">
                  {c.stageBadge}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* OVERVIEW & MECHANICS */}
        <section className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-14 border-b-2 border-black">
          <div className="flex flex-col gap-5">
            <h2 className="text-2xl font-serif font-bold uppercase border-b-2 border-black pb-3 flex items-center gap-2">
              <Waves className="w-5 h-5" />
              <span>{c.overviewTitle}</span>
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-neutral-800 m-0">
              {c.overviewBody1}
            </p>
            <p className="text-base md:text-lg leading-relaxed text-neutral-800 m-0">
              {c.overviewBody2}
            </p>
          </div>

          <div className="flex flex-col gap-5">
            <h2 className="text-2xl font-serif font-bold uppercase border-b-2 border-black pb-3 flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              <span>{c.featuresTitle}</span>
            </h2>
            <ul className="text-base md:text-lg leading-relaxed list-disc list-outside pl-5 space-y-3 text-neutral-800 m-0">
              {c.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* SHOWCASE GALLERY */}
        <section className="max-w-6xl mx-auto px-6 py-16 border-b-2 border-black">
          <div className="mb-10">
            <h2 className="text-3xl md:text-4xl font-serif font-black uppercase tracking-tight m-0">
              {c.galleryTitle}
            </h2>
            <p className="text-neutral-600 mt-2 text-base m-0">
              {c.gallerySubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {c.screens.map((screen) => (
              <div
                key={screen.src}
                className="border-2 border-black bg-[#070b14] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden flex flex-col"
              >
                <div className="px-3 py-2 bg-white border-b-2 border-black font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-between">
                  <span>{screen.label}</span>
                  <span className="text-neutral-400">PNG</span>
                </div>
                <div className="w-full overflow-hidden">
                  <ZoomableImage src={screen.src} alt={screen.alt} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CLOSED TESTING NOTICE */}
        <section className="max-w-4xl mx-auto px-6 pt-16">
          <div className="border-2 border-black bg-amber-50 p-6 md:p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col sm:flex-row items-start gap-4">
            <div className="w-11 h-11 border-2 border-black bg-amber-300 flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5 text-black" />
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-amber-900">
                {c.statusTag}
              </span>
              <h3 className="text-xl font-serif font-bold text-black m-0">
                {c.testingTitle}
              </h3>
              <p className="text-sm md:text-base text-neutral-800 leading-relaxed m-0">
                {c.testingBody}
              </p>

              <div className="border-l-4 border-black bg-white/80 px-3.5 py-2.5 mt-1">
                <div className="font-mono text-xs font-bold uppercase tracking-wider text-black">
                  {c.studentNoteTitle}
                </div>
                <p className="text-xs md:text-sm text-neutral-700 leading-relaxed m-0 mt-0.5">
                  {c.studentNoteBody}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="https://play.google.com/apps/testing/com.xforbs.kyma"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block border-2 border-black bg-black text-white px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider hover:bg-neutral-800 transition-colors"
                >
                  {c.optInLabel}
                </a>
                <a
                  href="https://play.google.com/store/apps/details?id=com.xforbs.kyma"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block border-2 border-black bg-white text-black px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
                >
                  {c.playStoreLabel}
                </a>
                <Link
                  href="/kyma/privacy"
                  className="inline-block border-2 border-black bg-white px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
                >
                  {c.privacyLink}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
