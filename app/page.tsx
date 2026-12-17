"use client";

import Header from "./components/Header";
import Hero from "./components/Hero";
import ProjectCard from "./components/ProjectCard";
import Footer from "./components/Footer";
import projects from "./data/projects.json";
import { useI18n } from "@/i18n/context";

export default function Home() {
  const { t } = useI18n();

  // Convenience labels object for ProjectCard
  const cardLabels = {
    liveRelease:      t("common.actions.liveRelease"),
    sourceCode:       t("common.actions.sourceCode"),
    sneakPeek:        t("common.actions.sneakPeek"),
    inProgress:       t("common.actions.inProgress"),
    inReview:         t("common.actions.inReview"),
    comingSoon:       t("common.actions.comingSoon"),
    live:             t("common.actions.live"),
    featuredByGoogle: t("home.hero.featuredTag"),
  };

  return (
    <>
      {/* Subtle noise overlay */}
      <div className="noise-overlay" />

      <Header bookCallLabel={t("common.actions.bookCall")} />

      <main id="main-content" style={{ paddingBottom: "var(--space-4xl)" }}>
        {/* Hero + Stats + Selected Works + Journal */}
        <Hero />

        {/* Projects section (Our Tools) */}
        <section
          id="all-projects"
          className="px-4 md:px-12"
          style={{
            maxWidth: "72rem",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "var(--space-xl)",
          }}
        >
          <div
            className="animate-in delay-200"
            style={{ display: "flex", flexDirection: "column", gap: "var(--space-sm)" }}
          >
            <span
              style={{
                fontSize: "var(--text-xs)",
                fontWeight: 600,
                color: "var(--accent)",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
              }}
            >
              {t("home.projects.sectionTag")}
            </span>
            <h2
              style={{
                fontSize: "var(--text-2xl)",
                fontWeight: 700,
                color: "var(--text-primary)",
                margin: 0,
                letterSpacing: "-0.02em",
              }}
            >
              {t("home.projects.sectionTitle")}
            </h2>
            <p
              style={{
                fontSize: "var(--text-base)",
                color: "var(--text-secondary)",
                margin: 0,
                maxWidth: "50ch",
                textWrap: "balance",
              }}
            >
              {t("home.projects.sectionDesc")}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            {projects.map((project, index) => {
              const taglineKey = `home.projects.items.${project.id}.tagline`;
              const translatedTagline = t(taglineKey);
              const displayTagline =
                translatedTagline !== taglineKey ? translatedTagline : project.tagline;

              const descKey = `home.projects.items.${project.id}.desc`;
              const translatedDesc = t(descKey);
              const displayDesc =
                translatedDesc !== descKey ? translatedDesc : project.description;

              const detailsKey = `home.projects.items.${project.id}.details`;
              const translatedDetails = t(detailsKey);
              const displayDetails =
                translatedDetails !== detailsKey ? translatedDetails : project.details;

              const roleKey = `home.projects.roles.${project.role}`;
              const translatedRole = t(roleKey);
              const displayRole =
                translatedRole !== roleKey ? translatedRole : project.role;

              return (
                <ProjectCard
                  key={project.id}
                  {...project}
                  tagline={displayTagline}
                  description={displayDesc}
                  details={displayDetails}
                  role={displayRole}
                  status={project.status as "live" | "coming-soon" | "in-review"}
                  index={index}
                  labels={cardLabels}
                />
              );
            })}
          </div>
        </section>

        {/* Connect / Conversion CTA Band */}
        <section
          id="connect"
          className="px-4 md:px-12 mt-16 md:mt-24"
          style={{ maxWidth: "72rem", marginInline: "auto" }}
        >
          <div className="border-2 border-black bg-neutral-50 p-6 sm:p-10 md:p-12 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-neutral-600">
                {t("common.footer.connect")} · {t("common.actions.bookCall")}
              </span>
              <h2 className="font-display text-3xl md:text-5xl tracking-tighter uppercase m-0 text-black">
                Let&apos;s build or test something together.
              </h2>
              <p className="font-serif text-base md:text-lg text-neutral-700 max-w-2xl leading-relaxed m-0">
                Have an idea, want to collaborate on a focused tool, or want to join our early beta testing team for KYMA? Pick the fastest way to connect.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://cal.com/ullaskunder"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ padding: "0.75rem 1.5rem", fontSize: "0.75rem" }}
              >
                {t("common.actions.bookCall")} →
              </a>
              <a
                href="/kyma"
                className="btn-outline"
                style={{ padding: "0.75rem 1.5rem", fontSize: "0.75rem" }}
              >
                Join KYMA Closed Beta →
              </a>
              <a
                href="https://www.linkedin.com/in/ullaskunder/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
                style={{ padding: "0.75rem 1.5rem", fontSize: "0.75rem" }}
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer
        tagline={t("common.footer.tagline")}
        portfolioLabel={t("common.actions.portfolio")}
        githubLabel={t("common.actions.viewGitHub")}
        rightsLabel={t("common.footer.rights")}
      />
    </>
  );
}
