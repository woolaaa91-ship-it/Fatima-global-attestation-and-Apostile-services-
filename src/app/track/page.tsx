import React from "react";
import { ApostilleTrackingPage } from "../../components/ApostilleTrackingPage";

export const metadata = {
  title: "Track Document Status | Fatima Global Attestation",
  description:
    "Track your Fatima Global Attestation document status (Received, HRD, MEA, Embassy, Dispatched) using your FGA Tracking ID.",
};

interface NextTrackPageProps {
  onNavigate?: (path: string) => void;
}

export default function NextTrackPage({ onNavigate }: NextTrackPageProps) {
  const handleNavigate =
    onNavigate ||
    ((path: string) => {
      if (typeof window !== "undefined") {
        window.location.href = path;
      }
    });

  return <ApostilleTrackingPage onNavigate={handleNavigate} />;
}
