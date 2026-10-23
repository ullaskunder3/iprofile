"use client";

import React from "react";
import siteData from "../data/site.json";
import LanguageSwitcher from "./LanguageSwitcher";
import { useI18n } from "@/i18n/context";

interface HeaderProps {
  bookCallLabel?: string;
}

export default function Header({ bookCallLabel }: HeaderProps) {
  const { t } = useI18n();
  const label = bookCallLabel ?? t("common.actions.bookCall");

  return (
    <header className="animate-in fixed top-0 left-0 md:left-[64px] right-0 z-40 flex items-center justify-end px-4 md:px-8 py-3 md:py-4 bg-transparent pointer-events-none transition-[left] duration-300">
      <div className="flex items-center gap-2 md:gap-4 pointer-events-auto">
        {/* LanguageSwitcher handles live locale switching */}
        <LanguageSwitcher />

        <a
          href="https://cal.com/ullaskunder"
          className="btn-primary hidden md:inline-flex"
          style={{ padding: "0.5rem 1rem", fontSize: "0.75rem" }}
        >
          {label} →
        </a>

        <a
          href={siteData.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline flex items-center justify-center gap-2"
          style={{ padding: "0.5rem 1rem", fontSize: "0.75rem" }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6.02 0c2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.21.7.82.58A12.01 12.01 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
          </svg>
          <span className="hidden sm:inline">GitHub</span>
        </a>
      </div>
    </header>
  );
}
