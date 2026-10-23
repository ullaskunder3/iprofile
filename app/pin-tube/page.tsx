"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ZoomableImage from "../components/ZoomableImage";
import { useI18n } from "@/i18n/context";

export default function PinTubeLanding() {
  const { t: contextT } = useI18n();

  const t = (path: string, params?: Record<string, string | number>) => {
    const fullPath =
      path.startsWith("pin-tube.") || path.startsWith("common.")
        ? path
        : `pin-tube.${path}`;
    return contextT(fullPath, params);
  };

  return (
    <div className="bg-white text-black min-h-screen font-sans selection:bg-black selection:text-white">
      <Header />

      <main className="pt-24 pb-16">
        {/* --- HERO SECTION --- */}
        <section className="max-w-5xl mx-auto px-6 flex flex-col items-center text-center gap-8 pb-16 border-b-2 border-black">
          <div className="border-2 border-black px-4 py-1 text-sm font-bold uppercase tracking-widest bg-black text-white flex items-center gap-2">
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            {t("hero.tag")}
          </div>

          <Image
            src="/img/pin-tube/icon128.png"
            alt="Pin-Tube Logo"
            width={96}
            height={96}
            className="border-2 border-black"
          />

          <h1 className="text-5xl md:text-7xl font-serif font-black leading-tight uppercase tracking-tighter">
            {t("hero.title")}
            <br />
            <span className="italic">{t("hero.subtitle")}</span>
          </h1>

          <p className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-medium">
            {t("hero.description")}
          </p>

          <div className="mt-8">
            <a
              href="https://chromewebstore.google.com/detail/pin-tube/oehonkhbilmcmmpcnbpocpoomldofejd"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border-2 border-black px-8 py-4 text-lg font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors duration-200"
            >
              {t("hero.cta")}
            </a>
          </div>
        </section>

        {/* --- WIDE HERO BANNER --- */}
        <section className="max-w-7xl mx-auto px-6 py-16 border-b-2 border-black">
          <div className="border-2 border-black w-full overflow-hidden bg-gray-100 relative">
            <ZoomableImage
              src="/img/pin-tube/first.png"
              alt="Pin-Tube Extension Interface"
            />
          </div>
        </section>

        {/* --- THE PROBLEM & PLAN --- */}
        <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-16 border-b-2 border-black">
          <div className="flex flex-col gap-6">
            <h3 className="text-3xl font-serif font-bold uppercase border-b-2 border-black pb-4">
              {t("frustration.title")}
            </h3>
            <p className="text-lg leading-relaxed">
              <strong>{t("frustration.lostVideosTitle")} </strong>
              {t("frustration.lostVideosDesc")}
              <br />
              <br />
              <strong>{t("frustration.doomscrollingTitle")} </strong>
              {t("frustration.doomscrollingDesc")}
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <h3 className="text-3xl font-serif font-bold uppercase border-b-2 border-black pb-4">
              {t("plan.title")}
            </h3>
            <ul className="text-lg leading-relaxed list-disc list-outside pl-6 space-y-4 font-medium">
              <li>{t("plan.item1")}</li>
              <li>{t("plan.item2")}</li>
              <li>{t("plan.item3")}</li>
              <li>{t("plan.item4")}</li>
            </ul>
          </div>
        </section>

        {/* --- FEATURE HIGHLIGHT 1 --- */}
        <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center border-b-2 border-black">
          <div className="border-2 border-black overflow-hidden bg-gray-100">
            <ZoomableImage
              src="/img/pin-tube/second.png"
              alt="Seamless UI Integration"
            />
          </div>

          <div className="flex flex-col gap-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold uppercase leading-tight mb-4">
                {t("feature1.seamlessUiTitle1")}
                <br />
                {t("feature1.seamlessUiTitle2")}
              </h2>
              <p className="text-lg leading-relaxed">
                {t("feature1.seamlessUiDesc")}
              </p>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold uppercase leading-tight mb-4 pt-8 border-t-2 border-black">
                {t("feature1.gridParityTitle")}
              </h2>
              <p className="text-lg leading-relaxed">
                {t("feature1.gridParityDesc")}
              </p>
            </div>
          </div>
        </section>

        {/* --- FEATURE HIGHLIGHT 2 --- */}
        <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center border-b-2 border-black">
          <div className="flex flex-col gap-8 lg:order-1 order-2">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold uppercase leading-tight mb-4">
                {t("feature2.smartResumeTitle1")}
                <br />
                {t("feature2.smartResumeTitle2")}
              </h2>
              <p className="text-lg leading-relaxed">
                {t("feature2.smartResumeDesc")}
              </p>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold uppercase leading-tight mb-4 pt-8 border-t-2 border-black">
                {t("feature2.distractionTitle")}
              </h2>
              <p className="text-lg leading-relaxed">
                {t("feature2.distractionDesc")}
              </p>
            </div>
          </div>

          <div className="border-2 border-black overflow-hidden bg-gray-100 lg:order-2 order-1">
            <ZoomableImage
              src="/img/pin-tube/third.png"
              alt="Distraction Blocking and Popup Menu"
            />
          </div>
        </section>

        {/* --- EXTRA FEATURES --- */}
        <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-16 border-b-2 border-black">
          <div className="flex flex-col gap-6">
            <div className="border-2 border-black overflow-hidden bg-gray-100">
              <ZoomableImage
                src="/img/pin-tube/forth.png"
                alt="Management Dashboard"
              />
            </div>
            <h3 className="text-2xl font-serif font-bold uppercase border-b-2 border-black pb-4">
              {t("extra.tabMgmtTitle")}
            </h3>
            <p className="text-lg leading-relaxed">
              {t("extra.tabMgmtDesc")}
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <div className="border-2 border-black overflow-hidden bg-gray-100">
              <ZoomableImage
                src="/img/pin-tube/fifth.png"
                alt="Onboarding and Dashboard"
              />
            </div>
            <h3 className="text-2xl font-serif font-bold uppercase border-b-2 border-black pb-4">
              {t("extra.onboardingTitle")}
            </h3>
            <p className="text-lg leading-relaxed">
              {t("extra.onboardingDesc")}
            </p>
          </div>
        </section>

        {/* --- LEGAL FINE PRINT --- */}
        <div className="max-w-7xl mx-auto px-6 pt-16 flex justify-center">
          <Link
            href="/pin-tube/privacy"
            className="text-sm font-bold uppercase tracking-widest border-b-2 border-transparent hover:border-black transition-colors"
          >
            {t("privacy")}
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
