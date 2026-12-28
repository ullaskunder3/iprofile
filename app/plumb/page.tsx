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
    badge: "Chrome & Firefox Extension",
    title: "Plumb",
    subtitle: "UI symmetry checker and alignment grid overlay.",
    desc: "Inspect columns, baselines, symmetry axes, rule of thirds, and golden ratio proportions on any live webpage with a clean sidebar inspector.",
    ctaSoon: "Coming Soon to Chrome",
    ctaPrivacy: "Privacy Policy",
    whyTitle: "Why I built it",
    whyBody1:
      "Checking whether a live webpage actually lines up with a design system usually means opening DevTools on every container or eyeballing spacing by hand.",
    whyBody2:
      "Plumb puts a crisp, click-through SVG grid directly over any page, auto-detects layout margins and CSS Grids, and adapts as you resize your browser.",
    howTitle: "What it does",
    bullets: [
      "Columns, row bands, 4px/8px baseline grid, symmetry axes, rule of thirds, golden ratio, and safe areas.",
      "Auto-detects page containers and CSS Grids with responsive breakpoint adaptation on resize.",
      "Minimal toolbar popup switch paired with a full Chrome Side Panel inspector.",
      "Built-in UI/UX design-principle references and fast Alt+G / Esc keyboard shortcuts.",
    ],
  },
  es: {
    badge: "Extensión Chrome y Firefox",
    title: "Plumb",
    subtitle: "Inspector de simetría UI y cuadrícula de alineación.",
    desc: "Inspecciona columnas, líneas base, ejes de simetría, regla de tercios y proporción áurea en cualquier página web desde un panel lateral limpio.",
    ctaSoon: "Próximamente en Chrome",
    ctaPrivacy: "Política de Privacidad",
    whyTitle: "Por qué existe",
    whyBody1:
      "Comprobar si una web real respeta un sistema de diseño suele requerir abrir DevTools en cada contenedor o medir espacios a ojo.",
    whyBody2:
      "Plumb superpone una cuadrícula SVG nítida sin bloquear clics, detecta márgenes y CSS Grids automáticamente y se adapta al cambiar el tamaño de la ventana.",
    howTitle: "Qué hace",
    bullets: [
      "Columnas, filas, cuadrícula base, ejes de simetría, regla de tercios, proporción áurea y áreas seguras.",
      "Detección automática de contenedores y CSS Grids con adaptación responsiva.",
      "Interruptor minimalista en el popup y panel lateral completo en Chrome.",
      "Referencias integradas de principios UI/UX y atajos Alt+G / Esc.",
    ],
  },
  fr: {
    badge: "Extension Chrome & Firefox",
    title: "Plumb",
    subtitle: "Vérificateur de symétrie UI et grille d'alignement.",
    desc: "Inspectez colonnes, lignes de base, axes de symétrie, règle des tiers et nombre d'or sur n'importe quelle page web via un panneau latéral épuré.",
    ctaSoon: "Bientôt sur Chrome",
    ctaPrivacy: "Confidentialité",
    whyTitle: "Pourquoi",
    whyBody1:
      "Vérifier qu'une page en ligne respecte un design system oblige souvent à inspecter chaque bloc dans DevTools ou à juger les espacements à l'œil.",
    whyBody2:
      "Plumb affiche une grille SVG nette et transparente aux clics, détecte automatiquement les conteneurs et s'adapte au redimensionnement.",
    howTitle: "Fonctionnalités",
    bullets: [
      "Colonnes, bandes, grille de base, axes de symétrie, règle des tiers, nombre d'or et zones sûres.",
      "Détection automatique des conteneurs et CSS Grids avec adaptation responsive.",
      "Popup minimaliste avec interrupteur et panneau latéral complet.",
      "Principes UI/UX intégrés et raccourcis Alt+G / Esc.",
    ],
  },
  zh: {
    badge: "Chrome 与 Firefox 扩展",
    title: "Plumb",
    subtitle: "UI 对称性检查与对齐网格工具。",
    desc: "在任意网页上叠加栏栅格、基线网格、对称轴、三分法与黄金比例参考线，并通过侧边栏实时调整。",
    ctaSoon: "即将上线 Chrome 商店",
    ctaPrivacy: "隐私政策",
    whyTitle: "为什么做这个扩展",
    whyBody1:
      "检查上线网页是否严格对齐设计规范，通常需要反复打开 DevTools 查看边距或靠肉眼估算。",
    whyBody2:
      "Plumb 在页面上方渲染不挡点击的 SVG 参考线，自动识别页面容器与 CSS Grid，并在窗口缩放时自适应断点。",
    howTitle: "功能特点",
    bullets: [
      "支持栏栅格、行带、基线网格、对称轴、三分法、黄金比例与安全区域。",
      "自动检测页面容器与 CSS Grid，并支持响应式断点自适应。",
      "简洁的弹窗开关搭配完整的 Chrome 侧边栏检视器。",
      "内置 UI/UX 设计原理说明与 Alt+G / Esc 快捷键。",
    ],
  },
};

export default function PlumbLanding() {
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
            src="/img/plumb/icon128.png"
            alt="Plumb"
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
              href="/plumb/privacy"
              className="inline-block border-2 border-black px-6 py-3 text-sm font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors duration-200"
            >
              {c.ctaPrivacy}
            </Link>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-14 border-b-2 border-black">
          <div className="border-2 border-black w-full overflow-hidden bg-[#1e1e1e]">
            <ZoomableImage
              src="/img/plumb/hero.png"
              alt="Plumb alignment grid and sidebar inspector"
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

        <section className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="border-2 border-black w-full overflow-hidden bg-[#1e1e1e]">
            <ZoomableImage
              src="/img/plumb/popup.png"
              alt="Plumb minimal popup toggle"
            />
          </div>
          <div className="border-2 border-black w-full overflow-hidden bg-[#1e1e1e]">
            <ZoomableImage
              src="/img/plumb/features.png"
              alt="Plumb responsive grid overlay"
            />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
