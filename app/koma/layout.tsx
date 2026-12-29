import React from "react";

export const metadata = {
  title: "KOMA - Stack Pulse | Musical Falling-Block Puzzle",
  description:
    "KOMA - Stack Pulse is a tactile falling-block arcade game with procedural Web Audio synthesis, 5-level phase modifiers, and haptic feedback.",
};

export default function KomaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
