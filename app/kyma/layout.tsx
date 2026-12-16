import React from "react";

export const metadata = {
  title: "KYMA – Every Line Sings | Test Deployment & Closed Testing",
  description:
    "KYMA is a tactile falling-block arcade game with procedural Web Audio synthesis, 5-level phase modifiers, and haptic feedback. Currently in Test Deployment Stage (Closed Testing).",
};

export default function KymaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
