import React from "react";
import { AdminPage } from "../../components/AdminPage";

export const metadata = {
  title: "Admin Login | Fatima Global Attestation",
  description:
    "Authorized Admin Portal for Fatima Global Attestation order tracking and status updates.",
  robots: "noindex, nofollow",
};

interface NextAdminPageProps {
  onNavigate?: (path: string) => void;
}

export default function NextAdminPage({ onNavigate }: NextAdminPageProps) {
  const handleNavigate =
    onNavigate ||
    ((path: string) => {
      if (typeof window !== "undefined") {
        window.location.href = path;
      }
    });

  return <AdminPage onNavigate={handleNavigate} />;
}
