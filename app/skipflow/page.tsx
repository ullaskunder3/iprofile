"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ZoomableImage from "../components/ZoomableImage";
import { useI18n } from "@/i18n/context";

type Locale = "en" | "es" | "fr" | "zh";

const COPY: Record<
  Locale,
  {
    badge: string;
    title: string;
    subtitle: string;
    desc: string;
    ctaSoon: string;
    ctaPrivacy: string;
    whyTitle: string;
    whyBody1: string;
    whyBody2: string;
    howTitle: string;
    bullets: string[];
  }
> = {
  en: {
    badge: "Coming Soon — Chrome Web Store",
    title: "SkipFlow",
    subtitle: "Keyboard fast-forward and rewind for HTML5 video.",
    desc: "Use Left and Right arrow keys to skip forward or back on any HTML5 video player, including embedded players and iframes.",
    ctaSoon: "Coming Soon to Chrome",
    ctaPrivacy: "Privacy Policy",
    whyTitle: "Why I built it",
    whyBody1:
      "A lot of streaming sites and embedded players either ignore Left/Right arrow keys, trap focus on the Play button, or put the video inside an iframe where normal shortcuts don't reach.",
    whyBody2:
      "Most existing extensions are built around playback speed and cover the video with extra overlays. I just wanted reliable arrow-key seeking that works everywhere.",
    howTitle: "What it does",
    bullets: [
      "Left / Right arrow keys seek backward and forward (5s default).",
      "Custom skip interval from 0.5s to 600s and rebindable shortcuts.",
      "Works across iframes, open shadow DOMs, and native video controls.",
      "Optional on-screen indicator (OSD) and storage-only permissions.",
    ],
  },
  es: {
    badge: "Próximamente — Chrome Web Store",
    title: "SkipFlow",
    subtitle: "Avance y retroceso por teclado para video HTML5.",
    desc: "Usa las flechas izquierda y derecha para saltar hacia adelante o atrás en cualquier reproductor HTML5, incluidos reproductores incrustados e iframes.",
    ctaSoon: "Próximamente en Chrome",
    ctaPrivacy: "Privacidad",
    whyTitle: "Por qué existe",
    whyBody1:
      "Muchos sitios de streaming y reproductores incrustados ignoran las flechas, dejan el foco atrapado en el botón Play o meten el video dentro de un iframe.",
    whyBody2:
      "La mayoría de extensiones se centran en la velocidad de reproducción y añaden paneles encima del video. SkipFlow solo busca que las flechas funcionen siempre.",
    howTitle: "Qué hace",
    bullets: [
      "Flechas izquierda y derecha para retroceder y avanzar (5s por defecto).",
      "Intervalo configurable de 0.5s a 600s y teclas personalizables.",
      "Funciona en iframes, shadow DOM y controles nativos.",
      "Indicador opcional en pantalla y solo permiso de almacenamiento.",
    ],
  },
  fr: {
    badge: "Bientôt — Chrome Web Store",
    title: "SkipFlow",
    subtitle: "Avance et retour clavier pour vidéo HTML5.",
    desc: "Utilisez les flèches gauche et droite pour avancer ou reculer sur n'importe quel lecteur HTML5, y compris les lecteurs intégrés et iframes.",
    ctaSoon: "Bientôt sur Chrome",
    ctaPrivacy: "Confidentialité",
    whyTitle: "Pourquoi",
    whyBody1:
      "Beaucoup de lecteurs intégrés ignorent les flèches gauche/droite, bloquent le focus sur le bouton Play ou placent la vidéo dans un iframe.",
    whyBody2:
      "La plupart des extensions ciblent la vitesse de lecture avec des menus en superposition. SkipFlow se concentre uniquement sur la navigation au clavier.",
    howTitle: "Fonctionnalités",
    bullets: [
      "Flèches gauche / droite pour reculer et avancer (5s par défaut).",
      "Pas personnalisable de 0,5s à 600s et raccourcis modifiables.",
      "Fonctionne dans les iframes, shadow DOM et contrôles natifs.",
      "Indicateur discret à l'écran et permission storage uniquement.",
    ],
  },
  zh: {
    badge: "即将上线 — Chrome 应用商店",
    title: "SkipFlow",
    subtitle: "HTML5 视频键盘快进与快退。",
    desc: "在任意 HTML5 视频播放器（包括嵌套播放器与 iframe）中使用左右方向键快进或快退。",
    ctaSoon: "即将上线 Chrome 商店",
    ctaPrivacy: "隐私政策",
    whyTitle: "为什么做这个扩展",
    whyBody1:
      "很多视频网站和第三方播放器会屏蔽左右方向键，或点击播放后焦点卡在播放按钮上，导致无法键盘跳转。",
    whyBody2:
      "大多数扩展主打倍速播放，会在画面上加很多浮层。我只想要一个在任何网页都能稳定工作的方向键快进快退工具。",
    howTitle: "功能特点",
    bullets: [
      "左右方向键快退与快进（默认 5 秒）。",
      "支持 0.5s – 600s 自定义步长与快捷键重设。",
      "支持 iframe、Shadow DOM 以及原生视频控件。",
      "可选屏幕提示 (OSD)，仅使用本地存储权限。",
    ],
  },
};

export default function SkipFlowLanding() {
  const { locale } = useI18n();
  const c = COPY[(locale as Locale) in COPY ? (locale as Locale) : "en"];

  return (
    <div className="bg-white text-black min-h-screen font-sans selection:bg-black selection:text-white">
      <Header />

      <main className="pt-24 pb-16">
        <section className="max-w-5xl mx-auto px-6 flex flex-col items-center text-center gap-6 pb-16 border-b-2 border-black">
          <div className="border-2 border-black px-4 py-1 text-xs font-bold uppercase tracking-widest bg-black text-white">
            {c.badge}
          </div>

          <Image
            src="/img/skipflow/icon128.png"
            alt="SkipFlow"
            width={88}
            height={88}
          />

          <h1 className="text-5xl md:text-6xl font-serif font-black tracking-tight">
            {c.title}
          </h1>

          <p className="text-xl md:text-2xl font-medium text-gray-900">
            {c.subtitle}
          </p>

          <p className="text-base md:text-lg max-w-2xl mx-auto leading-relaxed text-gray-700">
            {c.desc}
          </p>

          <div className="mt-4 flex flex-wrap justify-center gap-4">
            <span className="inline-block border-2 border-black px-6 py-3 text-sm font-bold uppercase tracking-wider bg-gray-100 text-black">
              {c.ctaSoon}
            </span>
            <Link
              href="/skipflow/privacy"
              className="inline-block border-2 border-black px-6 py-3 text-sm font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors duration-200"
            >
              {c.ctaPrivacy}
            </Link>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-14 border-b-2 border-black">
          <div className="border-2 border-black w-full overflow-hidden bg-[#0E1013]">
            <ZoomableImage
              src="/img/skipflow/hero.png"
              alt="SkipFlow extension preview"
            />
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-14 border-b-2 border-black">
          <div className="flex flex-col gap-5">
            <h2 className="text-2xl font-serif font-bold uppercase border-b-2 border-black pb-3">
              {c.whyTitle}
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-gray-800">
              {c.whyBody1}
            </p>
            <p className="text-base md:text-lg leading-relaxed text-gray-800">
              {c.whyBody2}
            </p>
          </div>

          <div className="flex flex-col gap-5">
            <h2 className="text-2xl font-serif font-bold uppercase border-b-2 border-black pb-3">
              {c.howTitle}
            </h2>
            <ul className="text-base md:text-lg leading-relaxed list-disc list-outside pl-5 space-y-3 text-gray-800">
              {c.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-14">
          <div className="border-2 border-black w-full overflow-hidden bg-[#0E1013]">
            <ZoomableImage
              src="/img/skipflow/features.png"
              alt="SkipFlow custom seek intervals and keybindings"
            />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
