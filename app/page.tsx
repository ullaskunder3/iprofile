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

          <div style={{ display: "grid", gap: "var(--space-xl)", gridTemplateColumns: "1fr" }}>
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
