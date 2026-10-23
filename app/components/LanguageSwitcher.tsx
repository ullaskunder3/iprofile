"use client";

import React, { useState, useRef, useEffect } from "react";
import { useI18n } from "@/i18n/context";
import { Locale, localeConfigs } from "@/i18n/config";

interface LanguageSwitcherProps {
  className?: string;
  variant?: "compact" | "full";
}

export default function LanguageSwitcher({
  className = "",
  variant = "compact",
}: LanguageSwitcherProps) {
  const { locale, locales, setLocale, isPending, t } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Close dropdown on Escape key
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setIsOpen(false);
    }
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (code: Locale) => {
    setIsOpen(false);
    if (code !== locale) {
      setLocale(code);
    }
  };

  const currentConfig = localeConfigs[locale];

  return (
    <div
      ref={containerRef}
      className={`relative inline-block text-left ${className}`}
      style={{ zIndex: 50 }}
    >
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label={t("common.actions.selectLanguage")}
        className="btn-outline flex items-center gap-1.5 cursor-pointer select-none transition-all duration-150"
        style={{
          padding: "0.45rem 0.75rem",
          fontSize: "0.75rem",
          letterSpacing: "0.05em",
          opacity: isPending ? 0.7 : 1,
        }}
      >
        {/* Globe icon */}
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="shrink-0"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>

        <span className="font-mono uppercase font-medium">
          {variant === "full" ? currentConfig.nativeName : currentConfig.code.toUpperCase()}
        </span>

        {/* Small arrow */}
        <svg
          width="10"
          height="10"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={`transition-transform duration-150 ${isOpen ? "rotate-180" : ""}`}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          role="listbox"
          className="absolute right-0 mt-1.5 w-40 bg-white border border-black shadow-lg py-1 z-50 animate-in fade-in zoom-in-95 duration-100"
          style={{
            boxShadow: "3px 3px 0px rgba(0,0,0,1)",
          }}
        >
          {locales.map((code) => {
            const config = localeConfigs[code];
            const isSelected = code === locale;

            return (
              <button
                key={code}
                role="option"
                aria-selected={isSelected}
                onClick={() => handleSelect(code)}
                className={`w-full flex items-center justify-between px-3 py-2 text-left font-mono text-xs transition-colors duration-100 cursor-pointer ${
                  isSelected
                    ? "bg-black text-white font-semibold"
                    : "text-black hover:bg-neutral-100"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span>{config.flag}</span>
                  <span className="font-serif text-sm">{config.nativeName}</span>
                </div>
                <span
                  className={`text-[10px] tracking-widest uppercase ${
                    isSelected ? "text-gray-300" : "text-gray-500"
                  }`}
                >
                  {config.code}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
