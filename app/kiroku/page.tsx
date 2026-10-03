import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import KirokuClient from "./KirokuClient";

export const metadata = {
  title: "Kiroku — Minimalist Living Library & Distraction-Free Workspace",
  description:
    "A minimalist, high-speed living library for writing, organization, and ideas. No clutter. Instant markdown rendering, KaTeX math, and seamless edge persistence. Try free at app.kiroku.xyz.",
};

export default function KirokuLanding() {
  return (
    <div className="bg-white text-black min-h-screen font-sans selection:bg-black selection:text-white">
      <Header />
      <KirokuClient />
      <Footer />
    </div>
  );
}
