import React from "react";
import { AboutPage } from "./AboutPage";

interface WhyChooseUsComparisonPageProps {
  onNavigate: (path: string) => void;
}

/**
 * Thin compatibility wrapper: About Us & Why Choose Us are unified in AboutPage
 * with zero duplicate content. Navigating to /why-choose-us opens the unified
 * page focused directly on the Advisory vs. Submission Counters section.
 */
export const WhyChooseUsComparisonPage: React.FC<
  WhyChooseUsComparisonPageProps
> = ({ onNavigate }) => {
  return (
    <AboutPage
      onNavigate={onNavigate}
      initialFocusSection="advisory-vs-counters"
    />
  );
};

export default WhyChooseUsComparisonPage;
