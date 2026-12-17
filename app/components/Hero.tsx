"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import projectsData from "../data/projects.json";
import { useI18n } from "@/i18n/context";

// Journals are static content — titles intentionally not translated
// (they are proper names of blog posts). Only UI chrome is translated.
const journals = [
  {
    title: "Shipping PhysDaily: A Solo Engineer's Blueprint",
    url: "http://ullaskunder.com/blogs/shipping-physdaily-a-solo-engineer-s-blueprint-for-ai-powered-mobile-apps",
    date: "Apr 23, 2026",
  },
  {
    title: "Building Pin-Tube: How I Created a Chrome Extension to Pin YouTube Videos and Stop Doomscrolling",
    url: "https://www.ullaskunder.com/blogs/building-pin-tube-how-i-created-a-chrome-extension-to-pin-youtube-videos-and-stop-doomscrolling",
    date: "Jun 1, 2026",
  },
];

const FEATURED_PROJECTS = ["kyma", "pin-tube", "mypropad", "kanade"];

export default function Hero() {
  const { t: contextT } = useI18n();

  // Helper that prefixes with "home." if not already prefixed
  const t = (path: string, params?: Record<string, string | number>) => {
    const fullPath = path.startsWith("home.") || path.startsWith("common.") ? path : `home.${path}`;
    return contextT(fullPath, params);
  };

  const featured = projectsData.filter((p) => FEATURED_PROJECTS.includes(p.id));

  return (
    <div className="w-full bg-white text-black font-serif relative">
      <div className="texture-noise" />
      <div className="texture-lines" />

      {/* ═══ HERO ═══ */}
      <section
        id="hero"
        className="relative w-full min-h-[78vh] flex flex-col pt-24 md:pt-28 pb-12 px-6 md:px-12 max-w-7xl mx-auto z-10"
      >
        <div className="w-full flex items-center gap-4 mb-8 md:mb-10">
          <div className="h-1 w-full bg-black" />
          <div className="w-4 h-4 border-2 border-black flex-shrink-0" />
        </div>

        <div className="flex-1 flex flex-col justify-center">
          {/* Featured badge */}
          <a
            href="/pin-tube"
            className="group inline-flex items-center gap-3 mb-6 md:mb-8 self-start"
            style={{ textDecoration: "none" }}
          >
            <span className="flex items-center gap-2 bg-black text-white font-mono text-xs tracking-widest uppercase px-3 py-1.5">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="#eab308" stroke="#eab308" strokeWidth="1">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              {t("hero.featuredTag")}
            </span>
            <span className="font-mono text-xs tracking-widest uppercase text-gray-500 border-b border-transparent group-hover:border-black transition-all duration-100">
              {t("hero.featuredLink")}
            </span>
          </a>

          {/* Oversized heading */}
          <h1 className="font-display leading-[0.85] tracking-tighter uppercase mb-8 md:mb-10 w-full">
            <div className="text-[clamp(2rem,6.5vw,5rem)] mb-2 md:mb-4">{t("hero.titleLine1")}</div>
            <div className="text-[clamp(2.5rem,11vw,9rem)]">{t("hero.titleLine2")}</div>
            {t("hero.titleLine3") ? (
              <div className="text-[clamp(2.5rem,11vw,9rem)]">{t("hero.titleLine3")}</div>
            ) : null}
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_1.618fr] gap-8 md:gap-12 border-t-2 border-black pt-6 md:pt-8">
            <div className="flex items-start">
              <span className="font-mono text-sm uppercase tracking-widest border border-black px-2 py-1">
                {t("hero.badge")}
              </span>
            </div>
            <div className="flex flex-col items-start gap-6 md:gap-8">
              <p className="text-xl md:text-2xl leading-relaxed max-w-2xl font-serif text-pretty">
                {t("hero.description")}
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 md:gap-5 w-full sm:w-auto">
                <Link href="#projects" className="btn-primary w-full sm:w-[220px] text-center justify-center">
                  {t("hero.exploreBtn")}
                </Link>
                <a
                  href="https://cal.com/ullaskunder"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline w-full sm:w-[220px] text-center justify-center"
                >
                  {t("common.actions.bookCall")} →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ STATS ═══ */}
      <section className="w-full bg-black text-white py-10 md:py-12 px-6 md:px-12 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 1px, #fff 1px, #fff 2px)",
            backgroundSize: "4px 100%",
          }}
        />
        <div className="w-full z-10 relative grid grid-cols-1 md:grid-cols-3 border-t-4 border-white pt-10">
          <div className="flex flex-col gap-1 pr-8 md:pr-12 pb-8 md:pb-0">
            <span className="font-mono text-xs tracking-widest uppercase text-gray-400">{t("stats.installsLabel")}</span>
            <span className="font-display text-[clamp(4rem,6vw,5.5rem)] tracking-tighter leading-none mt-2">132</span>
            <span className="font-mono text-xs tracking-widest text-gray-300 mt-2">{t("stats.installsSub")}</span>
          </div>
          <div className="flex flex-col gap-1 px-8 md:px-12 border-t-2 md:border-t-0 md:border-l-2 border-white border-opacity-20 py-8 md:py-0">
            <span className="font-mono text-xs tracking-widest uppercase text-gray-400">{t("stats.activeLabel")}</span>
            <span className="font-display text-[clamp(4rem,6vw,5.5rem)] tracking-tighter leading-none mt-2">29</span>
            <span className="font-mono text-xs tracking-widest text-gray-300 mt-2">{t("stats.activeSub")}</span>
          </div>
          <div className="flex flex-col gap-1 pl-8 md:pl-12 border-t-2 md:border-t-0 md:border-l-2 border-white border-opacity-20 pt-8 md:pt-0">
            <span className="font-mono text-xs tracking-widest uppercase text-gray-400">{t("stats.newLabel")}</span>
            <span className="font-display text-[clamp(4rem,6vw,5.5rem)] tracking-tighter leading-none mt-2">44</span>
            <span className="font-mono text-xs tracking-widest text-gray-300 mt-2">{t("stats.newSub")}</span>
          </div>
        </div>
      </section>

      {/* ═══ SELECTED WORKS ═══ */}
      <section id="projects" className="w-full py-20 md:py-24 px-6 md:px-12 max-w-7xl mx-auto bg-white">
        <div className="w-full border-t-4 border-black mb-10 md:mb-12 pt-4 flex justify-between items-end">
          <h2 className="font-display text-5xl md:text-7xl tracking-tighter uppercase">
            {t("works.heading")}
          </h2>
          <span className="font-mono text-sm tracking-widest uppercase hidden md:block border-b-2 border-black pb-1">
            {t("works.counter")}
          </span>
        </div>

        <div className="flex flex-col gap-12">
          {featured.map((project, index) => {
            const itemDescKey = `works.items.${project.id}.desc`;
            const translatedDesc = t(itemDescKey);
            const displayDesc =
              translatedDesc !== `home.${itemDescKey}` && translatedDesc !== itemDescKey
                ? translatedDesc
                : project.description;

            return (
              <Link
                key={project.id}
                href={`/${project.id}`}
                className="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-12 items-stretch group cursor-pointer"
              >
                <div className="lg:col-span-8 w-full min-w-0 border-2 border-black p-2 bg-white transition-colors duration-100 group-hover:bg-black overflow-hidden relative aspect-[4/3] md:aspect-video mb-4 lg:mb-0">
                  <Image
                    src={project.gallery?.[0]?.src ?? "/img/placeholder.png"}
                    alt={`${project.title} Preview`}
                    fill
                    priority={index === 0}
                    className="object-cover grayscale transition-all duration-300 group-hover:scale-105 group-hover:grayscale-0"
                  />
                </div>

                <div className="lg:col-span-4 min-w-0 flex flex-col justify-between border-2 border-black p-6 xl:p-8 overflow-hidden transition-colors duration-100 group-hover:bg-black group-hover:text-white">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-8">
                      <span className="font-mono text-xs tracking-widest uppercase border border-current px-2 py-1 inline-block">
                        0{index + 1} {"//"} {project.technologies[0]}
                      </span>
                      {"stats" in project && typeof project.stats === "string" && (
                        <span className="font-mono text-xs tracking-widest uppercase bg-black text-white px-2 py-1 inline-block border border-black group-hover:bg-white group-hover:text-black transition-colors duration-100">
                          {project.stats}
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-3xl sm:text-4xl xl:text-5xl tracking-tighter uppercase mt-4 mb-6 break-words">
                      {project.title}
                    </h3>
                    <p className="font-serif text-lg leading-relaxed line-clamp-3">
                      {displayDesc}
                    </p>
                  </div>

                  <div className="mt-12 font-mono text-sm uppercase tracking-widest flex items-center justify-between border-t border-current pt-4">
                    <span>{t("works.viewProject")}</span>
                    <span className="text-xl group-hover:translate-x-2 transition-transform duration-100">→</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ═══ JOURNAL ═══ */}
      <section id="journal" className="w-full py-20 px-6 md:px-12 bg-white border-t-8 border-black">
        <div className="max-w-7xl mx-auto">
          <div className="w-full border-b-2 border-black pb-4 mb-10 flex justify-between items-end">
            <h2 className="font-display text-5xl tracking-tighter uppercase">{t("journal.heading")}</h2>
            <a
              href="https://ullaskunder.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm tracking-widest uppercase hover:underline"
            >
              {t("journal.viewAll")}
            </a>
          </div>

          <div className="grid grid-cols-1 gap-0">
            {journals.map((journal, i) => {
              const journalDate = t(`journal.items.${i}.date`);
              const displayDate =
                journalDate !== `home.journal.items.${i}.date` &&
                journalDate !== `journal.items.${i}.date`
                  ? journalDate
                  : journal.date;

              const journalTitle = t(`journal.items.${i}.title`);
              const displayTitle =
                journalTitle !== `home.journal.items.${i}.title` &&
                journalTitle !== `journal.items.${i}.title`
                  ? journalTitle
                  : journal.title;

              return (
                <Link
                  key={i}
                  href={journal.url}
                  className="group flex flex-col md:flex-row gap-6 md:gap-12 items-start md:items-center py-8 border-b-2 border-black hover:bg-black hover:text-white transition-colors duration-100 px-4 md:px-8 -mx-4 md:-mx-8"
                >
                  <div className="font-mono text-sm tracking-widest uppercase w-48 shrink-0">
                    {displayDate}
                  </div>
                  <h3 className="font-display text-3xl md:text-4xl tracking-tighter leading-tight flex-1">
                    {displayTitle}
                  </h3>
                  <div className="font-mono text-2xl group-hover:translate-x-4 transition-transform duration-100">
                    →
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
