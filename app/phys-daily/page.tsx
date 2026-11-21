import React from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PlayStoreStatus from "../components/PlayStoreStatus";
import ZoomableImage from "../components/ZoomableImage";
import {
  Sparkles,
  Clock,
  Smartphone,
  Database,
  ShieldCheck,
  Zap,
  ArrowRight,
  Flame,
  CheckCircle2,
  RefreshCw,
  Layers,
} from "lucide-react";

export const metadata = {
  title: "PhysDaily — The Daily Physics Challenge | Product & Architecture Flow",
  description:
    "Explore how PhysDaily works: a tactile, Wordle-inspired daily physics challenge app. Complete architecture flow from content pipeline to Cloud Firestore and Flutter mobile UI.",
};

export default function PhysDailyLanding() {
  return (
    <div className="bg-white text-black min-h-screen font-sans selection:bg-black selection:text-white">
      <Header />

      <main className="pt-24 md:pt-32 pb-24 overflow-hidden">
        {/* ========================================================================= */}
        {/* HERO SECTION */}
        {/* ========================================================================= */}
        <section className="max-w-5xl mx-auto px-6 flex flex-col items-center text-center gap-6">
          <div className="border-2 border-black bg-black text-white px-4 py-1 text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2">
            <Zap className="w-3.5 h-3.5 text-yellow-400" />
            Live on Google Play
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-black leading-tight tracking-tight text-black m-0">
            PhysDaily
            <br />
            <span className="font-sans text-2xl md:text-3xl font-bold block mt-2 text-neutral-700">
              One Daily Challenge. Sharpen Your Analytical Mind.
            </span>
          </h1>

          <p className="text-base md:text-lg text-neutral-700 max-w-2xl mx-auto leading-relaxed">
            A tactile, Wordle-inspired daily physics challenge. Solve one carefully crafted problem every day at 7 PM, build your streak, and feel the thrill of pure deduction.
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-3xl my-2 text-left">
            <div className="border-2 border-black p-3 bg-neutral-50">
              <div className="text-[11px] font-mono uppercase text-neutral-500 font-bold">Platform</div>
              <div className="font-bold text-sm text-black">Flutter (Android)</div>
            </div>
            <div className="border-2 border-black p-3 bg-neutral-50">
              <div className="text-[11px] font-mono uppercase text-neutral-500 font-bold">Cloud</div>
              <div className="font-bold text-sm text-black">Cloud Firestore</div>
            </div>
            <div className="border-2 border-black p-3 bg-neutral-50">
              <div className="text-[11px] font-mono uppercase text-neutral-500 font-bold">App Size</div>
              <div className="font-bold text-sm text-black">&lt; 10 MB (Ultra-lean)</div>
            </div>
            <div className="border-2 border-black p-3 bg-neutral-50">
              <div className="text-[11px] font-mono uppercase text-neutral-500 font-bold">Privacy</div>
              <div className="font-bold text-sm text-black">100% Offline Streak</div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-sm sm:max-w-md mx-auto mt-2">
            <a
              href="https://play.google.com/store/apps/details?id=com.iprofilelabs.physdaily"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-[210px] h-[54px] border-2 border-black bg-black text-white hover:bg-neutral-800 transition-colors flex items-center justify-center px-4 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
            >
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 flex-shrink-0 fill-current text-white" viewBox="0 0 24 24">
                  <path d="M3.5 2.5C3.2 2.8 3 3.3 3 4v16c0 .7.2 1.2.5 1.5l.1.1 9-9v-.2l-9-9-.1.1z"/>
                  <path d="M16 15.5l-3.4-3.4v-.2L16 8.5l.1.1 4 2.3c1.1.6 1.1 1.6 0 2.2l-4.1 2.4z"/>
                  <path d="M12.6 12.1L3.5 21.2c.4.4 1 .4 1.7 0l10.8-6.1-3.4-3z"/>
                  <path d="M12.6 11.9l3.4-3-10.8-6.1c-.7-.4-1.3-.4-1.7 0l9.1 9.1z"/>
                </svg>
                <div className="text-left leading-none">
                  <span className="block text-[9px] font-mono uppercase tracking-widest text-neutral-300 mb-0.5">GET IT ON</span>
                  <span className="block text-sm font-bold text-white tracking-wide">Google Play</span>
                </div>
              </div>
            </a>

            <a
              href="http://ullaskunder.com/contact"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-[210px] h-[54px] border-2 border-black bg-white text-black hover:bg-neutral-100 transition-colors flex items-center justify-center gap-2 px-4 font-bold text-sm uppercase tracking-wider shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4 text-black" />
            </a>
          </div>

          <div className="max-w-2xl w-full mt-4">
            <PlayStoreStatus />
          </div>
        </section>

        {/* ========================================================================= */}
        {/* HERO SHOWCASE BANNER */}
        {/* ========================================================================= */}
        <section className="max-w-6xl mx-auto my-16 px-6">
          <div className="border-2 border-black p-2 bg-neutral-100 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <div className="border-2 border-black relative bg-white">
              <ZoomableImage
                src="/img/phys-daily/mockup3.png"
                alt="PhysDaily Complete Mobile App Flow"
              />
            </div>
          </div>
          <p className="text-center text-xs font-mono text-neutral-500 mt-4 uppercase tracking-wider">
            Complete App Flow: Daily Dashboard &bull; Countdown to 7 PM &bull; Clue Solving &bull; Success &amp; Streak Tracking
          </p>
        </section>

        <hr className="border-black max-w-6xl mx-auto my-16" />

        {/* ========================================================================= */}
        {/* FLOW MIND MAP: HOW DATA AND UI WORK TOGETHER */}
        {/* ========================================================================= */}
        <section className="max-w-6xl mx-auto px-6 my-16">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="border-2 border-black px-3 py-1 text-xs font-mono font-bold uppercase tracking-widest bg-black text-white">
              Mind Map
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-black tracking-tight text-black mt-3 mb-3">
              How the Data &amp; UI Flow Works
            </h2>
            <p className="text-base text-neutral-700 leading-relaxed">
              A clean look at how questions are generated, sent through the cloud, and rendered into a tactile mobile experience.
            </p>
          </div>

          {/* Visual Step-by-Step Flow */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {/* Step 1 */}
            <div className="border-2 border-black p-6 bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
              <div>
                <div className="w-8 h-8 rounded-full border-2 border-black bg-black text-white flex items-center justify-center font-mono font-bold text-sm mb-4">
                  1
                </div>
                <div className="text-xs font-mono font-bold uppercase text-neutral-500 mb-1">Content Layer</div>
                <h3 className="font-serif font-bold text-xl mb-2 text-black">Lightweight CMS</h3>
                <p className="text-xs md:text-sm text-neutral-700 leading-relaxed">
                  Daily puzzles are staged in a simple, structured JSON file. Questions have topic hints that subtly tease the next day&apos;s answer category.
                </p>
              </div>
              <div className="border-t border-neutral-200 pt-3 mt-4 text-[11px] font-mono text-neutral-600">
                &bull; Zero duplicate answers<br />
                &bull; 5-letter answer limits
              </div>
            </div>

            {/* Step 2 */}
            <div className="border-2 border-black p-6 bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
              <div>
                <div className="w-8 h-8 rounded-full border-2 border-black bg-black text-white flex items-center justify-center font-mono font-bold text-sm mb-4">
                  2
                </div>
                <div className="text-xs font-mono font-bold uppercase text-neutral-500 mb-1">Cloud Layer</div>
                <h3 className="font-serif font-bold text-xl mb-2 text-black">Cloud Firestore</h3>
                <p className="text-xs md:text-sm text-neutral-700 leading-relaxed">
                  Puzzles sync directly into Firestore. The moment they are deployed, every user gets them instantly worldwide — no app store update needed.
                </p>
              </div>
              <div className="border-t border-neutral-200 pt-3 mt-4 text-[11px] font-mono text-neutral-600">
                &bull; Real-time push delivery<br />
                &bull; Zero backend server maintenance
              </div>
            </div>

            {/* Step 3 */}
            <div className="border-2 border-black p-6 bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
              <div>
                <div className="w-8 h-8 rounded-full border-2 border-black bg-black text-white flex items-center justify-center font-mono font-bold text-sm mb-4">
                  3
                </div>
                <div className="text-xs font-mono font-bold uppercase text-neutral-500 mb-1">Client Engine</div>
                <h3 className="font-serif font-bold text-xl mb-2 text-black">The 7 PM Unlock</h3>
                <p className="text-xs md:text-sm text-neutral-700 leading-relaxed">
                  A new puzzle unlocks every day at 7 PM. The app computes the countdown ticker and displays today&apos;s clue on a clean, distraction-free screen.
                </p>
              </div>
              <div className="border-t border-neutral-200 pt-3 mt-4 text-[11px] font-mono text-neutral-600">
                &bull; Daily synchronous event<br />
                &bull; Prevents session replays
              </div>
            </div>

            {/* Step 4 */}
            <div className="border-2 border-black p-6 bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
              <div>
                <div className="w-8 h-8 rounded-full border-2 border-black bg-black text-white flex items-center justify-center font-mono font-bold text-sm mb-4">
                  4
                </div>
                <div className="text-xs font-mono font-bold uppercase text-neutral-500 mb-1">Interaction &amp; State</div>
                <h3 className="font-serif font-bold text-xl mb-2 text-black">Tactile Play &amp; Streak</h3>
                <p className="text-xs md:text-sm text-neutral-700 leading-relaxed">
                  Players type using the custom virtual keyboard. On victory, the streak is saved locally on the device so progress is never lost even offline.
                </p>
              </div>
              <div className="border-t border-neutral-200 pt-3 mt-4 text-[11px] font-mono text-neutral-600">
                &bull; Haptic key feedback<br />
                &bull; 100% offline streak safety
              </div>
            </div>
          </div>
        </section>

        <hr className="border-black max-w-6xl mx-auto my-16" />

        {/* ========================================================================= */}
        {/* THE UI & USER EXPERIENCE */}
        {/* ========================================================================= */}
        <section className="max-w-6xl mx-auto px-6 my-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-6">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-neutral-500 border-b-2 border-black pb-1 self-start">
                User Experience
              </span>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-black m-0 tracking-tight leading-tight">
                Designed for Tactile Satisfaction
              </h2>
              <p className="text-base text-neutral-800 leading-relaxed">
                Rather than using a generic mobile keyboard that covers half the screen, PhysDaily features a bespoke on-screen QWERTY keyboard crafted specifically for word deduction.
              </p>

              <div className="space-y-4 text-sm text-neutral-800">
                <div className="border-2 border-black p-4 bg-neutral-50">
                  <div className="font-bold text-black mb-1 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600" /> Instant Tile Feedback
                  </div>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Letters animate in real time with color-coded verification (correct, misplaced, wrong) as soon as an answer is submitted.
                  </p>
                </div>

                <div className="border-2 border-black p-4 bg-neutral-50">
                  <div className="font-bold text-black mb-1 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-amber-600" /> Haptic &amp; Sound Micro-Interactions
                  </div>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Every keypress produces crisp micro-haptic vibrations, giving the feel of a physical mechanical keypad right on glass.
                  </p>
                </div>

                <div className="border-2 border-black p-4 bg-neutral-50">
                  <div className="font-bold text-black mb-1 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-blue-600" /> Complete User Privacy
                  </div>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    No sign-in, no passwords, and no personal data tracking. Your streaks and game history stay strictly on your phone.
                  </p>
                </div>
              </div>
            </div>

            <div className="w-full border-2 border-black p-2 bg-neutral-100 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <div className="border-2 border-black relative bg-white">
                <ZoomableImage
                  src="/img/phys-daily/mockup2.png"
                  alt="PhysDaily Tactile Virtual Keyboard"
                />
              </div>
              <p className="text-center text-xs font-mono text-neutral-500 mt-2">
                Custom in-app keyboard with responsive haptic feedback and tile shaders.
              </p>
            </div>
          </div>
        </section>

        <hr className="border-black max-w-6xl mx-auto my-16" />

        {/* ========================================================================= */}
        {/* HOW DATA MOVES (CLEAN DIAGRAM) */}
        {/* ========================================================================= */}
        <section className="max-w-6xl mx-auto px-6 my-16">
          <div className="border-2 border-black p-8 md:p-12 bg-neutral-50 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-neutral-500 block mb-2">
              Architecture Overview
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-black text-black mb-6">
              How Data Moves Across the System
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border-2 border-black p-5 bg-white flex flex-col justify-between">
                <div>
                  <div className="font-mono text-xs font-bold uppercase text-neutral-500 mb-2 flex items-center gap-1.5">
                    <Database className="w-4 h-4 text-black" /> 1. Question Store
                  </div>
                  <h4 className="font-serif font-bold text-lg mb-2">puzzles.json</h4>
                  <p className="text-xs text-neutral-700 leading-relaxed">
                    Questions are organized by date (<code>YYYY-MM-DD</code>). Each item contains the clue question, the 5-letter answer, and the chained topic that hints at tomorrow.
                  </p>
                </div>
              </div>

              <div className="border-2 border-black p-5 bg-white flex flex-col justify-between">
                <div>
                  <div className="font-mono text-xs font-bold uppercase text-neutral-500 mb-2 flex items-center gap-1.5">
                    <RefreshCw className="w-4 h-4 text-black" /> 2. Real-Time Push
                  </div>
                  <h4 className="font-serif font-bold text-lg mb-2">Firebase Firestore</h4>
                  <p className="text-xs text-neutral-700 leading-relaxed">
                    The JSON syncs with Firestore in seconds. Firestore pushes the daily document to devices in real time with minimal data overhead.
                  </p>
                </div>
              </div>

              <div className="border-2 border-black p-5 bg-white flex flex-col justify-between">
                <div>
                  <div className="font-mono text-xs font-bold uppercase text-neutral-500 mb-2 flex items-center gap-1.5">
                    <Smartphone className="w-4 h-4 text-black" /> 3. Flutter Game Loop
                  </div>
                  <h4 className="font-serif font-bold text-lg mb-2">Mobile Client</h4>
                  <p className="text-xs text-neutral-700 leading-relaxed">
                    The Flutter app reads today&apos;s question, manages the 7 PM daily unlock countdown, validates answers, and tracks user streaks locally.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* DOWNLOAD / CTA SECTION */}
        {/* ========================================================================= */}
        <section
          id="download"
          className="max-w-4xl mx-auto my-20 px-6 text-center flex flex-col items-center gap-6 border-2 border-black py-16 bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
        >
          <div className="border-2 border-black p-2 bg-neutral-50">
            <Image
              src="/img/phys-daily/logo.png"
              alt="PhysDaily App Logo"
              width={76}
              height={76}
              className="border-2 border-black"
            />
          </div>

          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-widest text-neutral-500 mb-1">
              Available on Google Play
            </div>
            <h2 className="text-3xl md:text-5xl font-serif font-black m-0 mb-3 text-black tracking-tight">
              Ready to Solve Today&apos;s Puzzle?
            </h2>

            <p className="text-base text-neutral-700 max-w-lg mx-auto leading-relaxed">
              Download PhysDaily on your Android phone and start building your streak with today&apos;s analytical challenge.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-sm sm:max-w-md mx-auto mt-2">
            <a
              href="https://play.google.com/store/apps/details?id=com.iprofilelabs.physdaily"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-[210px] h-[54px] border-2 border-black bg-black text-white hover:bg-neutral-800 transition-colors flex items-center justify-center px-4 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
            >
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 flex-shrink-0 fill-current text-white" viewBox="0 0 24 24">
                  <path d="M3.5 2.5C3.2 2.8 3 3.3 3 4v16c0 .7.2 1.2.5 1.5l.1.1 9-9v-.2l-9-9-.1.1z"/>
                  <path d="M16 15.5l-3.4-3.4v-.2L16 8.5l.1.1 4 2.3c1.1.6 1.1 1.6 0 2.2l-4.1 2.4z"/>
                  <path d="M12.6 12.1L3.5 21.2c.4.4 1 .4 1.7 0l10.8-6.1-3.4-3z"/>
                  <path d="M12.6 11.9l3.4-3-10.8-6.1c-.7-.4-1.3-.4-1.7 0l9.1 9.1z"/>
                </svg>
                <div className="text-left leading-none">
                  <span className="block text-[9px] font-mono uppercase tracking-widest text-neutral-300 mb-0.5">GET IT ON</span>
                  <span className="block text-sm font-bold text-white tracking-wide">Google Play</span>
                </div>
              </div>
            </a>

            <a
              href="http://ullaskunder.com/contact"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-[210px] h-[54px] border-2 border-black bg-white text-black hover:bg-neutral-100 transition-colors flex items-center justify-center gap-2 px-4 font-bold text-sm uppercase tracking-wider shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4 text-black" />
            </a>
          </div>

          <p className="text-xs text-neutral-500 italic font-mono m-0 mt-2">
            No ads &bull; No sign-in &bull; Lightweight under 10MB
          </p>
        </section>

        {/* ========================================================================= */}
        {/* LEGAL LINKS */}
        {/* ========================================================================= */}
        <div className="mb-8 flex justify-center items-center gap-6 text-xs font-mono font-bold uppercase tracking-wider text-neutral-500">
          <Link
            href="/phys-daily/privacy"
            className="hover:text-black border-b border-transparent hover:border-black transition-colors"
          >
            Privacy Policy
          </Link>
          <div className="w-1.5 h-1.5 bg-black rounded-full" />
          <Link
            href="/phys-daily/terms"
            className="hover:text-black border-b border-transparent hover:border-black transition-colors"
          >
            Terms &amp; Conditions
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
