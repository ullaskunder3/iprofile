import React from "react";

export const metadata = {
  title: "Plumb - UI Symmetry Checker & Alignment Grid",
  description:
    "Inspect columns, baselines, symmetry, rule of thirds, and golden ratio overlays on any live webpage with auto-detected layout grids.",
};

export default function PlumbLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
