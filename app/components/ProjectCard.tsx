// Server Component — pure display, no client state needed.

import React from "react";
import Link from "next/link";

interface ProjectCardProps {
  id: string;
  title: string;
  tagline: string;
  description: string;
  year: number;
  role: string;
  status: "live" | "coming-soon" | "in-review";
  liveUrl: string | null;
  optInUrl?: string;
  repoUrl: string | null;
  repoStatus?: string;
  achievements: string[];
  technologies: string[];
  details: string;
  index: number;
  stats?: string;
  featured?: boolean;
  // Translated labels
  labels: {
    liveRelease: string;
    sourceCode: string;
    sneakPeek: string;
    inProgress: string;
    inReview: string;
    comingSoon: string;
    live: string;
    featuredByGoogle: string;
  };
}

export default function ProjectCard({
  title,
  tagline,
  description,
  year,
  role,
  status,
  liveUrl,
  optInUrl,
  repoUrl,
  repoStatus,
  technologies,
  details,
  index,
  stats,
  featured,
  labels,
}: ProjectCardProps) {
  const delay = 300 + index * 150;

  const statusLabel =
    status === "live"
      ? labels.live
      : status === "in-review"
      ? labels.inReview
      : labels.comingSoon;

  return (
    <article
      style={{
        animationDelay: `${delay}ms`,
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-lg)",
        transition: "var(--transition-base)",
      }}
      className="glass animate-in p-6 sm:p-8 md:p-[var(--space-xl)]"
    >
      {/* Header */}
      <header style={{ display: "flex", flexDirection: "column", gap: "var(--space-sm)" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "var(--space-sm)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "var(--space-sm)" }}>
            <span style={{ fontSize: "var(--text-xs)", fontFamily: "var(--font-mono, monospace)", color: "var(--text-muted)" }}>
              {year}
            </span>
            <span style={{ color: "var(--text-muted)" }}>·</span>
            <span style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", letterSpacing: "0.02em" }}>
              {role}
            </span>
          </div>

          <span
            className={status === "live" ? "badge badge--live" : status === "in-review" ? "badge" : "badge badge--coming-soon"}
            style={{
              borderColor: status === "in-review" ? "rgba(124, 58, 237, 0.3)" : undefined,
              background: status === "in-review" ? "rgba(124, 58, 237, 0.1)" : undefined,
              color: status === "in-review" ? "#7c3aed" : undefined,
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: status === "live" ? "var(--success)" : status === "in-review" ? "#7c3aed" : "var(--warning)",
                display: "inline-block",
                animation: status === "live" ? undefined : "pulse 2s infinite",
              }}
            />
            {statusLabel}
          </span>
        </div>

        {(stats || featured) && (
          <div style={{ marginTop: "0.25rem", marginBottom: "0.25rem", display: "flex", flexWrap: "wrap", gap: "0.5rem", alignItems: "center" }}>
            {featured && (
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.35rem",
                  padding: "0.25rem 0.75rem",
                  borderRadius: "9999px",
                  background: "rgba(234, 179, 8, 0.12)",
                  color: "#b45309",
                  fontSize: "var(--text-xs)",
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  border: "1px solid rgba(234, 179, 8, 0.4)",
                  textTransform: "uppercase",
                }}
              >
                <svg width="11" height="11" viewBox="0 0 24 24" fill="#eab308" stroke="#eab308" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                {labels.featuredByGoogle}
              </span>
            )}
            {stats && (
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.25rem",
                  padding: "0.25rem 0.75rem",
                  borderRadius: "9999px",
                  background: "var(--accent)",
                  color: "var(--bg-primary)",
                  fontSize: "var(--text-xs)",
                  fontWeight: 600,
                  letterSpacing: "0.02em",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
                {stats}
              </span>
            )}
          </div>
        )}

        <h2 className="gradient-text" style={{ fontSize: "clamp(1.5rem, 6vw, var(--text-2xl))", fontWeight: 700, lineHeight: 1.2, margin: 0 }}>
          {title}
        </h2>
        <p style={{ fontSize: "var(--text-md)", color: "var(--text-primary)", opacity: 0.9, fontWeight: 500, margin: 0 }}>
          {tagline}
        </p>
      </header>

      {/* Description */}
      <p style={{ fontSize: "var(--text-base)", color: "var(--text-secondary)", lineHeight: 1.7, margin: 0, maxWidth: "65ch" }}>
        {description}
      </p>

      {/* Details */}
      <p style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", lineHeight: 1.7, margin: 0, maxWidth: "65ch", borderLeft: "2px solid rgba(0, 0, 0, 0.1)", paddingLeft: "var(--space-md)" }}>
        {details}
      </p>

      {/* Technologies */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-xs)" }}>
        {technologies.map((tech) => (
          <span className="pill" key={tech}>{tech}</span>
        ))}
      </div>

      {/* Actions */}
      <div style={{ display: "flex", gap: "var(--space-sm)", flexWrap: "wrap", marginTop: "auto" }}>
        {liveUrl && status === "live" && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ padding: "0.5rem 1.25rem", fontSize: "var(--text-xs)", minWidth: "160px", justifyContent: "center" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
            {labels.liveRelease}
          </a>
        )}
        {repoUrl && (
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            style={{ padding: "0.5rem 1.25rem", fontSize: "var(--text-xs)", minWidth: "160px", justifyContent: "center" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6.02 0c2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.21.7.82.58A12.01 12.01 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
            {labels.sourceCode}
          </a>
        )}
        {!repoUrl && repoStatus && (
          <span
            className="btn-outline"
            style={{ cursor: "default", opacity: 0.75, padding: "0.5rem 1.25rem", fontSize: "var(--text-xs)", justifyContent: "center" }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            {repoStatus}
          </span>
        )}
        {(status === "coming-soon" || status === "in-review") && liveUrl && (
          <Link
            href={liveUrl}
            className="btn-primary"
            style={{ padding: "0.5rem 1.25rem", fontSize: "var(--text-xs)", minWidth: "160px", justifyContent: "center" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            {labels.sneakPeek}
          </Link>
        )}
        {optInUrl && (
          <a
            href={optInUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            style={{ padding: "0.5rem 1.25rem", fontSize: "var(--text-xs)", minWidth: "160px", justifyContent: "center" }}
          >
            Opt in on Web →
          </a>
        )}
        {(status === "coming-soon" || status === "in-review") && !liveUrl && (
          <span
            className="btn-outline"
            style={{ cursor: "default", opacity: 0.6, padding: "0.5rem 1.25rem", fontSize: "var(--text-xs)", minWidth: "160px", justifyContent: "center" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            {status === "in-review" ? labels.inReview : labels.inProgress}
          </span>
        )}
      </div>
    </article>
  );
}
