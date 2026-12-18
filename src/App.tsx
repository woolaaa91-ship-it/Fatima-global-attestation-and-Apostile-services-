/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  useCallback,
  useTransition,
  Suspense,
} from "react";
import dynamic from "next/dynamic";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { DisclaimerBox } from "./components/DisclaimerBox";
import { OfficialVerificationNotice } from "./components/OfficialVerificationNotice";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { QuickEnquiryTab } from "./components/QuickEnquiryTab";
import { GlobalFloatingPaperPlane } from "./components/GlobalFloatingPaperPlane";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { NotFoundPage } from "./app/not-found";
import {
  LoadingFallback,
  CountryCardsSkeleton,
  VisaChecklistSkeleton,
  ServicesGridSkeleton,
  DocumentSafetySkeleton,
  RouteFinderSkeleton,
  SampleGallerySkeleton,
  ProcessStepsSkeleton,
  TestimonialsSkeleton,
  QuoteFormSkeleton,
  FaqSectionSkeleton,
  FooterSkeleton,
  PageSkeleton,
} from "./components/LoadingFallback";
import { ServicePathwaySwitcher } from "./components/ServicePathwaySwitcher";
import { StickyPageTabs } from "./components/StickyPageTabs";
import { CustomerPainPointsSection } from "./components/CustomerPainPointsSection";
import { GlobalSchemaScript } from "./components/GlobalSchemaScript";
import { BreadcrumbSchema } from "./components/BreadcrumbSchema";
import { GoogleAnalytics } from "./components/GoogleAnalytics";
import type { QuotePrefillDetails } from "./components/QuoteForm";
import { resolveLegalPolicyByPath } from "./data/legalPolicies";
import { useMobileKeyboardFocusAssist } from "./utils/mobileKeyboardScroll";
import { GlobalModalFocusTrap } from "./hooks/useFocusTrap";
import { BookPriorityCallModal } from "./components/BookPriorityCallModal";
import {
  subscribeGlobalPriorityCallModal,
  type PriorityCallOpenPayload,
} from "./utils/priorityCallBus";
import { hasOpenOverlayInStack } from "./utils/overlayBackStack";

// Dynamic imports via next/dynamic for below-the-fold sections, Route Finder, Testimonials & Footer
// Uses exact-dimension high-fidelity Skeleton Loaders to eliminate Cumulative Layout Shift (CLS = 0)
const ServicesGrid = dynamic(
  () => import("./components/ServicesGrid").then((m) => ({ default: m.ServicesGrid })),
  {
    deferUntilInView: true,
    rootMargin: "450px 0px",
    sectionId: "services",
    loading: () => <ServicesGridSkeleton />,
  }
);

const DocumentSafetyTrustSection = dynamic(
  () =>
    import("./components/DocumentSafetyTrustSection").then((m) => ({
      default: m.DocumentSafetyTrustSection,
    })),
  {
    deferUntilInView: true,
    rootMargin: "450px 0px",
    sectionId: "document-safety-protocol",
    loading: () => <DocumentSafetySkeleton />,
  }
);

const RouteFinder = dynamic(
  () =>
    import("./components/RouteFinder").then((m) => ({
      default: m.RouteFinder,
    })),
  {
    deferUntilInView: true,
    rootMargin: "480px 0px",
    sectionId: "route-finder",
    loading: () => <RouteFinderSkeleton />,
  }
);

const SampleEvidenceGallery = dynamic(
  () =>
    import("./components/SampleEvidenceGallery").then((m) => ({
      default: m.SampleEvidenceGallery,
    })),
  {
    deferUntilInView: true,
    rootMargin: "420px 0px",
    sectionId: "proof-gallery",
    loading: () => <SampleGallerySkeleton />,
  }
);

const RealClientJourneysSection = dynamic(
  () =>
    import("./components/ClientJourneyCard").then((m) => ({
      default: m.RealClientJourneysSection,
    })),
  {
    deferUntilInView: true,
    rootMargin: "420px 0px",
    sectionId: "real-client-journeys",
    loading: () => <TestimonialsSkeleton />,
  }
);

const ZeroRiskSendSection = dynamic(
  () =>
    import("./components/ZeroRiskSendSection").then((m) => ({
      default: m.ZeroRiskSendSection,
    })),
  {
    deferUntilInView: true,
    rootMargin: "420px 0px",
    sectionId: "zero-risk-process",
    loading: () => <ProcessStepsSkeleton />,
  }
);

const HowItWorks = dynamic(
  () =>
    import("./components/HowItWorks").then((m) => ({
      default: m.HowItWorks,
    })),
  {
    deferUntilInView: true,
    rootMargin: "420px 0px",
    sectionId: "how-it-works",
    loading: () => <ProcessStepsSkeleton />,
  }
);

const WhyChooseUs = dynamic(
  () =>
    import("./components/WhyChooseUs").then((m) => ({
      default: m.WhyChooseUs,
    })),
  {
    deferUntilInView: true,
    rootMargin: "420px 0px",
    sectionId: "why-choose-us",
    loading: () => <TestimonialsSkeleton />,
  }
);

const UrgentAttestationSection = dynamic(
  () =>
    import("./components/UrgentAttestationSection").then((m) => ({
      default: m.UrgentAttestationSection,
    })),
  {
    deferUntilInView: true,
    rootMargin: "420px 0px",
    sectionId: "urgent-fast-track",
    loading: () => <TestimonialsSkeleton />,
  }
);

const FeeTransparencyMatrix = dynamic(
  () =>
    import("./components/FeeTransparencyMatrix").then((m) => ({
      default: m.FeeTransparencyMatrix,
    })),
  {
    deferUntilInView: true,
    rootMargin: "420px 0px",
    sectionId: "fee-transparency",
    loading: () => <TestimonialsSkeleton />,
  }
);

const DelhiNcrAndPanIndiaHub = dynamic(
  () =>
    import("./components/DelhiNcrAndPanIndiaHub").then((m) => ({
      default: m.DelhiNcrAndPanIndiaHub,
    })),
  {
    deferUntilInView: true,
    rootMargin: "420px 0px",
    sectionId: "delhi-ncr-pan-india-hub",
    loading: () => <TestimonialsSkeleton />,
  }
);

const QuoteForm = dynamic(
  () =>
    import("./components/QuoteForm").then((m) => ({
      default: m.QuoteForm,
    })),
  {
    deferUntilInView: true,
    rootMargin: "420px 0px",
    loading: () => <QuoteFormSkeleton />,
  }
);

const TellUsYourNeedAndFeedback = dynamic(
  () =>
    import("./components/TellUsYourNeedAndFeedback").then((m) => ({
      default: m.TellUsYourNeedAndFeedback,
    })),
  {
    deferUntilInView: true,
    rootMargin: "420px 0px",
    sectionId: "tell-us-your-need",
    loading: () => <FaqSectionSkeleton />,
  }
);

const FaqSection = dynamic(
  () =>
    import("./components/FaqSection").then((m) => ({
      default: m.FaqSection,
    })),
  {
    deferUntilInView: true,
    rootMargin: "420px 0px",
    sectionId: "faqs",
    loading: () => <FaqSectionSkeleton />,
  }
);

const Footer = dynamic(
  () => import("./components/Footer").then((m) => ({ default: m.Footer })),
  {
    deferUntilInView: true,
    rootMargin: "500px 0px",
    loading: () => <FooterSkeleton />,
  }
);

const CareersPage = dynamic(
  () => import("./app/careers/page"),
  { loading: () => <PageSkeleton /> }
);

const AdminPage = dynamic(
  () => import("./app/admin/page"),
  { loading: () => <PageSkeleton /> }
);

const LegalPage = dynamic(
  () =>
    import("./components/LegalPage").then((m) => ({
      default: m.LegalPage,
    })),
  { loading: () => <PageSkeleton /> }
);

const B2BPartnersPage = dynamic(
  () =>
    import("./components/B2BPartnersPage").then((m) => ({
      default: m.B2BPartnersPage,
    })),
  { loading: () => <PageSkeleton /> }
);

const HagueCountriesDirectoryPage = dynamic(
  () =>
    import("./components/HagueCountriesDirectoryPage").then((m) => ({
      default: m.HagueCountriesDirectoryPage,
    })),
  { loading: () => <PageSkeleton /> }
);

const UgcFakeUniversitiesPage = dynamic(
  () =>
    import("./components/UgcFakeUniversitiesPage").then((m) => ({
      default: m.UgcFakeUniversitiesPage,
    })),
  { loading: () => <PageSkeleton /> }
);

const GulfPccKuwaitVisaPage = dynamic(
  () =>
    import("./components/GulfPccKuwaitVisaPage").then((m) => ({
      default: m.GulfPccKuwaitVisaPage,
    })),
  { loading: () => <PageSkeleton /> }
);

// Dynamic Subpages and Route Chunks with High-Fidelity Skeleton Loaders
const DocumentRouteFinderPage = dynamic(
  () =>
    import("./components/DocumentRouteFinderPage").then((m) => ({
      default: m.DocumentRouteFinderPage,
    })),
  { loading: () => <RouteFinderSkeleton /> }
);
const ServicePage = dynamic(
  () =>
    import("./components/ServicePage").then((m) => ({
      default: m.ServicePage,
    })),
  { loading: () => <PageSkeleton /> }
);
const ApostilleServicesPage = dynamic(
  () =>
    import("./components/ApostilleServicesPage").then((m) => ({
      default: m.ApostilleServicesPage,
    })),
  { loading: () => <PageSkeleton /> }
);
const DegreeCertificateApostillePage = dynamic(
  () =>
    import("./components/DegreeCertificateApostillePage").then((m) => ({
      default: m.DegreeCertificateApostillePage,
    })),
  { loading: () => <PageSkeleton /> }
);
const UaeMofaAttestationPage = dynamic(
  () =>
    import("./components/UaeMofaAttestationPage").then((m) => ({
      default: m.UaeMofaAttestationPage,
    })),
  { loading: () => <PageSkeleton /> }
);
const SaudiArabiaAttestationPage = dynamic(
  () =>
    import("./components/SaudiArabiaAttestationPage").then((m) => ({
      default: m.SaudiArabiaAttestationPage,
    })),
  { loading: () => <PageSkeleton /> }
);
const CommercialDocumentAttestationPage = dynamic(
  () =>
    import("./components/CommercialDocumentAttestationPage").then((m) => ({
      default: m.CommercialDocumentAttestationPage,
    })),
  { loading: () => <PageSkeleton /> }
);
const EmbassyLegalizationPage = dynamic(
  () =>
    import("./components/EmbassyLegalizationPage").then((m) => ({
      default: m.EmbassyLegalizationPage,
    })),
  { loading: () => <PageSkeleton /> }
);
const LaminationRemovalGuidePage = dynamic(
  () =>
    import("./components/LaminationRemovalGuidePage").then((m) => ({
      default: m.LaminationRemovalGuidePage,
    })),
  { loading: () => <PageSkeleton /> }
);
const StateRacDirectoryPage = dynamic(
  () =>
    import("./components/StateRacDirectoryPage").then((m) => ({
      default: m.StateRacDirectoryPage,
    })),
  { loading: () => <PageSkeleton /> }
);
const DocumentationProblemsGuidePage = dynamic(
  () =>
    import("./components/DocumentationProblemsGuidePage").then((m) => ({
      default: m.DocumentationProblemsGuidePage,
    })),
  { loading: () => <PageSkeleton /> }
);
const ProblemGuidePage = dynamic(
  () =>
    import("./components/ProblemGuidePage").then((m) => ({
      default: m.ProblemGuidePage,
    })),
  { loading: () => <PageSkeleton /> }
);
const ESanadGuidePage = dynamic(
  () =>
    import("./components/ESanadGuidePage").then((m) => ({
      default: m.ESanadGuidePage,
    })),
  { loading: () => <PageSkeleton /> }
);
const DocumentTranslationPage = dynamic(
  () =>
    import("./components/DocumentTranslationPage").then((m) => ({
      default: m.DocumentTranslationPage,
    })),
  { loading: () => <PageSkeleton /> }
);
const NotaryPublicAttestationPage = dynamic(
  () =>
    import("./components/NotaryPublicAttestationPage").then((m) => ({
      default: m.NotaryPublicAttestationPage,
    })),
  { loading: () => <PageSkeleton /> }
);
const SaudiDeathClaimPage = dynamic(
  () =>
    import("./components/SaudiDeathClaimPage").then((m) => ({
      default: m.SaudiDeathClaimPage,
    })),
  { loading: () => <PageSkeleton /> }
);
const MofaAttestationPage = dynamic(
  () =>
    import("./components/MofaAttestationPage").then((m) => ({
      default: m.MofaAttestationPage,
    })),
  { loading: () => <PageSkeleton /> }
);
const CityLandingPage = dynamic(
  () =>
    import("./components/CityLandingPage").then((m) => ({
      default: m.CityLandingPage,
    })),
  { loading: () => <PageSkeleton /> }
);
const DedicatedSeoPage = dynamic(
  () =>
    import("./components/DedicatedSeoPage").then((m) => ({
      default: m.DedicatedSeoPage,
    })),
  { loading: () => <PageSkeleton /> }
);
const ContactPage = dynamic(
  () =>
    import("./components/ContactPage").then((m) => ({
      default: m.ContactPage,
    })),
  { loading: () => <PageSkeleton /> }
);
const ThankYouPage = dynamic(
  () =>
    import("./components/ThankYouPage").then((m) => ({
      default: m.ThankYouPage,
    })),
  { loading: () => <PageSkeleton /> }
);
const AboutPage = dynamic(
  () =>
    import("./components/AboutPage").then((m) => ({
      default: m.AboutPage,
    })),
  { loading: () => <PageSkeleton /> }
);
const PricingPage = dynamic(
  () =>
    import("./components/PricingPage").then((m) => ({
      default: m.PricingPage,
    })),
  { loading: () => <PageSkeleton /> }
);
const CostCalculatorPage = dynamic(
  () =>
    import("./components/CostCalculatorPage").then((m) => ({
      default: m.CostCalculatorPage,
    })),
  { loading: () => <PageSkeleton /> }
);
const BlogList = dynamic(
  () =>
    import("./components/BlogList").then((m) => ({
      default: m.BlogList,
    })),
  { loading: () => <PageSkeleton /> }
);
const BlogPostView = dynamic(
  () =>
    import("./components/BlogPostView").then((m) => ({
      default: m.BlogPostView,
    })),
  { loading: () => <PageSkeleton /> }
);
const BlogCMS = dynamic(
  () =>
    import("./components/BlogCMS").then((m) => ({
      default: m.BlogCMS,
    })),
  { loading: () => <PageSkeleton /> }
);
const KnowledgeAdmin = dynamic(
  () =>
    import("./components/KnowledgeAdmin").then((m) => ({
      default: m.KnowledgeAdmin,
    })),
  { loading: () => <PageSkeleton /> }
);
const TrackVerifyHubPage = dynamic(
  () =>
    import("./components/TrackVerifyHubPage").then((m) => ({
      default: m.TrackVerifyHubPage,
    })),
  { loading: () => <PageSkeleton /> }
);
const TrackDocumentPage = dynamic(
  () =>
    import("./components/TrackDocumentPage").then((m) => ({
      default: m.TrackDocumentPage,
    })),
  { loading: () => <PageSkeleton /> }
);
const ApostilleVerificationGuidePage = dynamic(
  () =>
    import("./components/ApostilleVerificationGuidePage").then((m) => ({
      default: m.ApostilleVerificationGuidePage,
    })),
  { loading: () => <PageSkeleton /> }
);
const ApostilleTrackingPage = dynamic(
  () =>
    import("./components/ApostilleTrackingPage").then((m) => ({
      default: m.ApostilleTrackingPage,
    })),
  { loading: () => <PageSkeleton /> }
);
const MofaVerificationPage = dynamic(
  () =>
    import("./components/MofaVerificationPage").then((m) => ({
      default: m.MofaVerificationPage,
    })),
  { loading: () => <PageSkeleton /> }
);
const TrackingAdminPage = dynamic(
  () =>
    import("./components/TrackingAdminPage").then((m) => ({
      default: m.TrackingAdminPage,
    })),
  { loading: () => <PageSkeleton /> }
);
const AdminTrackingManagePage = dynamic(
  () => import("./app/admin/tracking-manage/page"),
  { loading: () => <PageSkeleton /> }
);
const CountryDetailPage = dynamic(
  () =>
    import("./components/CountryDetailPage").then((m) => ({
      default: m.CountryDetailPage,
    })),
  { loading: () => <CountryCardsSkeleton count={4} /> }
);
const ExploreCountriesPage = dynamic(
  () =>
    import("./components/ExploreCountriesPage").then((m) => ({
      default: m.ExploreCountriesPage,
    })),
  { loading: () => <CountryCardsSkeleton count={4} /> }
);
const LanguageTranslationDetailPage = dynamic(
  () =>
    import("./components/LanguageTranslationDetailPage").then((m) => ({
      default: m.LanguageTranslationDetailPage,
    })),
  { loading: () => <PageSkeleton /> }
);
const VisaChecklistHubPage = dynamic(
  () => import("./app/visa-checklist/page"),
  { loading: () => <VisaChecklistSkeleton rows={6} /> }
);
const VisaChecklistSlugPage = dynamic(
  () => import("./app/visa-checklist/[slug]/page"),
  { loading: () => <VisaChecklistSkeleton rows={6} /> }
);
const LocationStatePage = dynamic(
  () => import("./app/locations/[state]/page"),
  { loading: () => <PageSkeleton /> }
);
const DocumentDetailPage = dynamic(
  () =>
    import("./components/DocumentDetailPage").then((m) => ({
      default: m.DocumentDetailPage,
    })),
  { loading: () => <PageSkeleton /> }
);
const CorporateHrServicesPage = dynamic(
  () =>
    import("./components/CorporateHrServicesPage").then((m) => ({
      default: m.CorporateHrServicesPage,
    })),
  { loading: () => <PageSkeleton /> }
);
const SchedulePickupPage = dynamic(
  () =>
    import("./components/SchedulePickupPage").then((m) => ({
      default: m.SchedulePickupPage,
    })),
  { loading: () => <PageSkeleton /> }
);
const NriServicesPage = dynamic(
  () =>
    import("./components/NriServicesPage").then((m) => ({
      default: m.NriServicesPage,
    })),
  { loading: () => <PageSkeleton /> }
);
const EmbassyHolidaysPage = dynamic(
  () =>
    import("./components/EmbassyHolidaysPage").then((m) => ({
      default: m.EmbassyHolidaysPage,
    })),
  { loading: () => <PageSkeleton /> }
);
const DownloadsTemplatesPage = dynamic(
  () =>
    import("./components/DownloadsTemplatesPage").then((m) => ({
      default: m.DownloadsTemplatesPage,
    })),
  { loading: () => <PageSkeleton /> }
);
const DataflowWesPage = dynamic(
  () =>
    import("./components/DataflowWesPage").then((m) => ({
      default: m.DataflowWesPage,
    })),
  { loading: () => <PageSkeleton /> }
);
const AffidavitSingleStatusPage = dynamic(
  () =>
    import("./components/AffidavitSingleStatusPage").then((m) => ({
      default: m.AffidavitSingleStatusPage,
    })),
  { loading: () => <PageSkeleton /> }
);
const SaudiVisaWakalaPage = dynamic(
  () =>
    import("./components/SaudiVisaWakalaPage").then((m) => ({
      default: m.SaudiVisaWakalaPage,
    })),
  { loading: () => <PageSkeleton /> }
);
import { SERVICES, ServiceItem } from "./data/services";
import {
  getDedicatedPageByPath,
  resolveLocationRoute,
  DedicatedSeoPageData,
} from "./data/dedicatedPages";
import { getCountryBySlug, CountryDirectoryEntry } from "./data/countryDirectory";
import { getAllBlogPosts, BlogPost } from "./data/blog";
import {
  shouldIgnoreAppPopState,
  scrollToPageTop,
  scrollToSectionById,
} from "./utils/modalHistory";
import {
  getLanguageTranslationByPath,
  type LanguageTranslationPageData,
} from "./data/languageTranslations";
import {
  getVisaChecklistByPath,
  type VisaChecklistData,
} from "./data/visaChecklists";
import {
  getDocumentByPath,
  type DocumentOption,
} from "./data/documentCatalog";
import {
  getProblemGuideByPath,
  type ProblemGuideData,
} from "./data/problemGuides";
import {
  registerAppNavigateHandler,
  incrementNavigationSignalCount,
} from "./navigation/useRouter";
import { registerRoutePreloader } from "./navigation/routePreloader";
import {
  initializeSmartNavigationHistory,
  recordCurrentPageScrollPosition,
  pushSmartNavigationState,
  syncSmartNavigationOnPopState,
  consumePendingSmartBackScrollY,
} from "./utils/smartBackNavigation";
import {
  useScrollRestoration,
  isListOrDirectoryRoute,
} from "./hooks/useScrollRestoration";
import { SmartBackBar } from "./components/SmartBackBar";
import {
  TopRouteProgressBar,
  triggerTopProgressBar,
} from "./components/TopRouteProgressBar";
import { ReadingProgressBar } from "./components/ReadingProgressBar";
import {
  KEYBOARD_TAP_HAPTIC_MS,
  triggerHaptic,
  triggerCheckboxHaptic,
  recordHapticTouchStart,
  recordHapticTouchMove,
  recordHapticTouchCancel,
  isCleanTapForHaptic,
} from "./utils/haptics";

function preloadChunkForRoute(path: string): void {
  if (!path || path === "/") {
    ServicesGrid.preload?.();
    DocumentSafetyTrustSection.preload?.();
    RouteFinder.preload?.();
    return;
  }

  if (path === "/services/apostille" || path === "/apostille-services-india") {
    ApostilleServicesPage.preload?.();
    return;
  }
  if (
    path === "/services/degree-certificate-apostille" ||
    path === "/educational-document-attestation"
  ) {
    DegreeCertificateApostillePage.preload?.();
    return;
  }
  if (
    path === "/personal-document-attestation" ||
    path === "/services/personal-document-attestation" ||
    path === "/sdm-apostille-services"
  ) {
    ServicePage.preload?.();
    return;
  }
  if (path === "/document-safety" || path === "/services/document-safety") {
    DocumentSafetyTrustSection.preload?.();
    return;
  }
  if (
    path === "/guides/remove-lamination" ||
    path === "/remove-lamination-from-degree" ||
    path === "/lamination-removal-attestation"
  ) {
    LaminationRemovalGuidePage.preload?.();
    return;
  }
  if (
    path === "/guides/state-rac-hrd-directory" ||
    path === "/state-hrd-directory" ||
    path === "/rac-directory"
  ) {
    StateRacDirectoryPage.preload?.();
    return;
  }
  if (
    path === "/guides/hague-convention-apostille-countries-list" ||
    path === "/hague-apostille-countries" ||
    path === "/hague-convention-countries" ||
    path === "/non-hague-countries"
  ) {
    HagueCountriesDirectoryPage.preload?.();
    return;
  }
  if (
    path === "/guides/ugc-fake-universities-hrd-attestation-india" ||
    path === "/ugc-fake-universities" ||
    path === "/fake-universities-india"
  ) {
    UgcFakeUniversitiesPage.preload?.();
    return;
  }
  if (
    path === "/guides/gulf-pcc-and-kuwait-visa-stamping-india" ||
    path === "/gulf-pcc-from-india" ||
    path === "/kuwait-visa-stamping" ||
    path === "/kuwait-visa-stamping-india"
  ) {
    GulfPccKuwaitVisaPage.preload?.();
    return;
  }
  if (
    path === "/services/commercial-document-attestation" ||
    path === "/commercial-document-attestation" ||
    path === "/chamber-of-commerce-apostille" ||
    path === "/chamber-of-commerce-mea-attestation"
  ) {
    CommercialDocumentAttestationPage.preload?.();
    return;
  }
  if (
    path === "/services/embassy-legalization" ||
    path === "/embassy-legalisation-india" ||
    path === "/embassy-legalization-services" ||
    path === "/embassy-legalization-all-countries"
  ) {
    EmbassyLegalizationPage.preload?.();
    return;
  }
  if (
    path === "/services/document-translation" ||
    path === "/services/translation" ||
    path === "/document-translation-services" ||
    path === "/services/language-translation" ||
    path === "/language-translation-services"
  ) {
    DocumentTranslationPage.preload?.();
    return;
  }
  if (
    path === "/services/notary-public" ||
    path === "/notary-attestation-india" ||
    path === "/notary-public-attestation"
  ) {
    NotaryPublicAttestationPage.preload?.();
    return;
  }
  if (
    path === "/guides/e-sanad" ||
    path === "/e-sanad-guide" ||
    path === "/e-sanad-status" ||
    path === "/e-sanad-paper-documents"
  ) {
    ESanadGuidePage.preload?.();
    return;
  }
  if (
    path === "/services/saudi-arabia-death-claim" ||
    path === "/services/saudi-death-claim" ||
    path === "/saudi-arabia-death-claim-assistance" ||
    path === "/saudi-death-claim-assistance" ||
    path === "/saudi-death-compensation-documents"
  ) {
    SaudiDeathClaimPage.preload?.();
    return;
  }
  if (
    path === "/services/mofa-attestation" ||
    path === "/mofa-attestation" ||
    path === "/mofa-attestation-services" ||
    path === "/gulf-mofa-attestation"
  ) {
    MofaAttestationPage.preload?.();
    return;
  }
  if (
    path === "/countries/uae-mofa-attestation" ||
    path === "/uae-attestation-services" ||
    path === "/services/uae-mofa-attestation"
  ) {
    UaeMofaAttestationPage.preload?.();
    return;
  }
  if (
    path === "/countries/saudi-arabia-attestation" ||
    path === "/saudi-arabia-attestation-services" ||
    path === "/services/saudi-arabia-attestation"
  ) {
    SaudiArabiaAttestationPage.preload?.();
    return;
  }
  if (path === "/countries") {
    ExploreCountriesPage.preload?.();
    return;
  }
  if (path.startsWith("/countries/") || path.startsWith("/country/")) {
    CountryDetailPage.preload?.();
    return;
  }
  if (path === "/visa-checklist" || path === "/visa-checklists") {
    VisaChecklistHubPage.preload?.();
    return;
  }
  if (path.startsWith("/visa-checklist/")) {
    VisaChecklistSlugPage.preload?.();
    return;
  }
  if (path.startsWith("/documents/")) {
    DocumentDetailPage.preload?.();
    return;
  }
  if (path.startsWith("/locations/")) {
    LocationStatePage.preload?.();
    return;
  }
  if (path === "/document-route-finder" || path === "/route-finder") {
    DocumentRouteFinderPage.preload?.();
    return;
  }
  if (path === "/track-and-verify") {
    TrackVerifyHubPage.preload?.();
    return;
  }
  if (
    path === "/track-document" ||
    path === "/track" ||
    path === "/track-order" ||
    path === "/verify-document"
  ) {
    TrackDocumentPage.preload?.();
    return;
  }
  if (path === "/verify/apostille-certificate") {
    ApostilleVerificationGuidePage.preload?.();
    return;
  }
  if (path === "/apostille-tracking") {
    ApostilleTrackingPage.preload?.();
    return;
  }
  if (
    path === "/verify/uae-mofa-attestation" ||
    path === "/mofa-verification" ||
    path === "/mofa-tracking" ||
    path === "/verify-mofa" ||
    path === "/guides/mofa-verification"
  ) {
    MofaVerificationPage.preload?.();
    return;
  }
  if (path === "/blog") {
    BlogList.preload?.();
    return;
  }
  if (path.startsWith("/blog/")) {
    BlogPostView.preload?.();
    return;
  }
  if (
    path === "/pricing" ||
    path === "/fees" ||
    path === "/attestation-charges" ||
    path === "/apostille-fees"
  ) {
    PricingPage.preload?.();
    return;
  }
  if (
    path === "/apostille-attestation-cost-calculator" ||
    path === "/cost-calculator" ||
    path === "/attestation-cost-calculator" ||
    path === "/apostille-cost-calculator" ||
    path === "/processing-time-calculator"
  ) {
    CostCalculatorPage.preload?.();
    return;
  }
  if (path === "/contact-us" || path === "/contact") {
    ContactPage.preload?.();
    return;
  }
  if (path === "/about-us" || path === "/about" || path === "/why-choose-us") {
    AboutPage.preload?.();
    return;
  }
  if (
    path === "/b2b-partners" ||
    path === "/b2b" ||
    path === "/corporate-partners" ||
    path === "/agency-partners"
  ) {
    B2BPartnersPage.preload?.();
    return;
  }
  if (path === "/corporate-hr-services") {
    CorporateHrServicesPage.preload?.();
    return;
  }
  if (path === "/book-pickup" || path === "/schedule-pickup") {
    SchedulePickupPage.preload?.();
    return;
  }
  if (path === "/nri-services") {
    NriServicesPage.preload?.();
    return;
  }
  if (path === "/mea-embassy-holidays" || path === "/embassy-holidays") {
    EmbassyHolidaysPage.preload?.();
    return;
  }
  if (path === "/downloads") {
    DownloadsTemplatesPage.preload?.();
    return;
  }
  if (path === "/services/dataflow-wes-transcript-verification") {
    DataflowWesPage.preload?.();
    return;
  }
  if (path === "/services/affidavit-single-status-magistrate") {
    AffidavitSingleStatusPage.preload?.();
    return;
  }
  if (path === "/services/saudi-visa-stamping-wakala") {
    SaudiVisaWakalaPage.preload?.();
    return;
  }
  if (
    path === "/guides/documentation-problems-solutions" ||
    path === "/guides/pre-submission-checklists" ||
    path === "/guides/common-documentation-problems" ||
    path === "/guides/name-mismatch-attestation" ||
    path === "/guides/original-vs-photocopy-attestation" ||
    path === "/guides/translation-before-or-after-attestation"
  ) {
    DocumentationProblemsGuidePage.preload?.();
    return;
  }
  if (path.startsWith("/guides/")) {
    ProblemGuidePage.preload?.();
    return;
  }
  if (path.startsWith("/services/")) {
    DedicatedSeoPage.preload?.();
    ServicePage.preload?.();
    return;
  }
  if (path === "/faqs") {
    FaqSection.preload?.();
    return;
  }
  if (path === "/careers") {
    CareersPage.preload?.();
    return;
  }
  if (getLanguageTranslationByPath(path)) {
    LanguageTranslationDetailPage.preload?.();
    return;
  }
  if (resolveLegalPolicyByPath(path)) {
    LegalPage.preload?.();
    return;
  }
  if (getDedicatedPageByPath(path)) {
    DedicatedSeoPage.preload?.();
    return;
  }
  if (SERVICES.some((s) => s.slug === path)) {
    ServicePage.preload?.();
  }
}

registerRoutePreloader(preloadChunkForRoute);

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    const raw = window.location.pathname || "/";
    return raw === "/" ? "/" : raw.replace(/\/+$/, "") || "/";
  });
  const [isPendingRoute, startRouteTransition] = useTransition();

  const [quotePrefill, setQuotePrefill] = useState<QuotePrefillDetails | null>(null);
  const [globalPriorityCall, setGlobalPriorityCall] = useState<{
    isOpen: boolean;
    defaultDocument?: string;
    defaultNote?: string;
  }>({ isOpen: false });
  const activeLegalPolicy = resolveLegalPolicyByPath(currentPath);

  // Subscribe to global Priority Call modal triggers from any page/pathway/tool
  useEffect(() => {
    return subscribeGlobalPriorityCallModal((payload: PriorityCallOpenPayload) => {
      setGlobalPriorityCall({
        isOpen: true,
        defaultDocument: payload.defaultDocument || "",
        defaultNote: payload.defaultNote || "",
      });
    });
  }, []);

  // Non-intrusive long-text copy attribution (>= 260 chars of article/guide copy only;
  // never alters phone numbers, emails, addresses, tracking IDs, or form inputs)
  useEffect(() => {
    const handleLongTextCopy = (event: ClipboardEvent) => {
      const activeEl = document.activeElement as HTMLElement | null;
      if (
        activeEl &&
        (activeEl.tagName === "INPUT" ||
          activeEl.tagName === "TEXTAREA" ||
          activeEl.isContentEditable)
      ) {
        return;
      }
      const selection = window.getSelection();
      const selectedText = selection ? selection.toString() : "";
      if (!selectedText || selectedText.trim().length < 260) {
        return;
      }
      if (!event.clipboardData) return;
      const canonicalHref =
        document
          .querySelector<HTMLLinkElement>('link[rel="canonical"]')
          ?.getAttribute("href") ||
        `https://fatimaglobalattestation.com${window.location.pathname}`;
      const attributed = `${selectedText.trim()}\n\nSource: Fatima Global Attestation & Apostille Services — ${canonicalHref}`;
      event.preventDefault();
      event.clipboardData.setData("text/plain", attributed);
    };
    document.addEventListener("copy", handleLongTextCopy);
    return () => document.removeEventListener("copy", handleLongTextCopy);
  }, []);

  // Track pending anchor target or history popstate scroll restoration across route transitions
  const pendingAnchorRef = useRef<string | null>(null);
  const pendingPopScrollYRef = useRef<number | null>(null);
  const isInitialMountRef = useRef<boolean>(true);
  const isRouteTransitioningRef = useRef<boolean>(false);

  // Smart Hardware Back Button (Scroll-to-top ONLY ONCE per page visit)
  const currentPathRef = useRef<string>(currentPath);
  currentPathRef.current = currentPath;
  const hasPushedState = useRef<boolean>(false);
  const hasTriggeredScrollTopOnceThisVisit = useRef<boolean>(false);

  // Unified Amazon-style Smart Scroll Restoration hook (sessionStorage + History State + ResizeObserver)
  const {
    commitScrollBeforePushState,
    restoreScrollTo,
    cancelPendingRestore,
    resolvePopStateScrollY,
  } = useScrollRestoration({
    pathname: currentPath,
    isTransitioningRef: isRouteTransitioningRef,
  });

  // Sync the one-time scroll-to-top hardware back state whenever the user navigates to a new page
  useEffect(() => {
    const activeState =
      typeof window !== "undefined" &&
      window.history.state &&
      typeof window.history.state === "object"
        ? (window.history.state as Record<string, unknown>)
        : null;
    hasPushedState.current =
      currentPath === "/" && Boolean(activeState?.__fgaHomeScrollSentinel);
    hasTriggeredScrollTopOnceThisVisit.current = false;
  }, [currentPath]);

  // 1-time Hardware Back Scroll-to-Top ONLY on the root Homepage ("/") when scrolled far down
  // Commits scroll state before pushing the sentinel so hardware Back never loses scroll accuracy
  useEffect(() => {
    if (currentPath !== "/" || typeof window === "undefined") return;

    const handleRootScrollGuard = () => {
      if (isRouteTransitioningRef.current || hasOpenOverlayInStack()) return;
      const y = window.scrollY || 0;
      if (
        y > 650 &&
        !hasPushedState.current &&
        !hasTriggeredScrollTopOnceThisVisit.current
      ) {
        const st =
          window.history.state && typeof window.history.state === "object"
            ? window.history.state
            : {};
        if (!st.__fgaHomeScrollSentinel) {
          commitScrollBeforePushState("/", y);
          const refreshedState =
            window.history.state && typeof window.history.state === "object"
              ? window.history.state
              : st;
          try {
            window.history.pushState(
              {
                ...refreshedState,
                __fgaHomeScrollSentinel: true,
                __fgaRouteScrollY: y,
                __fgaScrollSaved: true,
              },
              "",
              window.location.href
            );
            hasPushedState.current = true;
          } catch {}
        }
      }
    };

    window.addEventListener("scroll", handleRootScrollGuard, { passive: true });
    return () => window.removeEventListener("scroll", handleRootScrollGuard);
  }, [currentPath, commitScrollBeforePushState]);

  // Global mobile keyboard-safe focus assist so no search bar or form input hides behind soft keyboards
  useMobileKeyboardFocusAssist();

  // Global keyboard-style haptic tick delegation for EVERY clickable element across the entire website
  // Uses passive capture-phase click listener so modals/dropdowns calling stopPropagation() still feel crisp,
  // while never firing on touchstart or scroll gestures and never interfering with any click handler.
  useEffect(() => {
    const INTERACTIVE_SELECTOR = [
      "button",
      "a",
      "summary",
      "select",
      "label",
      "input",
      "textarea",
      '[role="button"]',
      '[role="link"]',
      '[role="tab"]',
      '[role="option"]',
      '[role="menuitem"]',
      '[role="switch"]',
      '[role="radio"]',
      '[role="checkbox"]',
      '[role="combobox"]',
      '[tabindex]:not([tabindex="-1"])',
      ".fga-clickable-card",
      ".cursor-pointer",
    ].join(", ");

    const handleTouchStartTrack = (e: TouchEvent) => {
      if (e.touches && e.touches.length > 0) {
        recordHapticTouchStart(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const handleTouchMoveTrack = (e: TouchEvent) => {
      if (e.touches && e.touches.length > 0) {
        recordHapticTouchMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const handleTouchCancelTrack = () => {
      recordHapticTouchCancel();
    };

    const handleInteractiveClickFeedback = (e: MouseEvent) => {
      if (!isCleanTapForHaptic()) return;
      const rawTarget = e.target as Node | null;
      const target =
        rawTarget instanceof Element
          ? rawTarget
          : rawTarget?.parentElement ?? null;
      if (!target || typeof target.closest !== "function") return;
      if (target.closest('[data-haptic="off"]')) return;

      // 1. Interactive document checklist cards (`role="checkbox"`) across ALL service & guide pages
      const checkboxEl = target.closest('[role="checkbox"]');
      const innerInteractive = target.closest("button, a");
      if (checkboxEl && (!innerInteractive || !checkboxEl.contains(innerInteractive))) {
        const isNowChecked = checkboxEl.getAttribute("aria-checked") === "true";
        triggerCheckboxHaptic(isNowChecked);
        return;
      }

      // 2. All clickable buttons, links, tabs, options, inputs, cards, summaries, and pointer controls
      const interactiveEl = target.closest(INTERACTIVE_SELECTOR);
      if (!interactiveEl) return;
      if (
        interactiveEl.hasAttribute("disabled") ||
        interactiveEl.getAttribute("aria-disabled") === "true"
      ) {
        return;
      }
      // Do not vibrate on full-screen modal backdrop divs
      if (
        interactiveEl.tagName === "DIV" &&
        interactiveEl.classList.contains("fixed") &&
        interactiveEl.classList.contains("inset-0")
      ) {
        return;
      }

      triggerHaptic(KEYBOARD_TAP_HAPTIC_MS);
    };

    window.addEventListener("touchstart", handleTouchStartTrack, {
      passive: true,
    });
    window.addEventListener("touchmove", handleTouchMoveTrack, {
      passive: true,
    });
    window.addEventListener("touchcancel", handleTouchCancelTrack, {
      passive: true,
    });
    window.addEventListener("click", handleInteractiveClickFeedback, {
      capture: true,
      passive: true,
    });
    return () => {
      window.removeEventListener("touchstart", handleTouchStartTrack);
      window.removeEventListener("touchmove", handleTouchMoveTrack);
      window.removeEventListener("touchcancel", handleTouchCancelTrack);
      window.removeEventListener("click", handleInteractiveClickFeedback, {
        capture: true,
      });
    };
  }, []);

  // Smart idle background preloading of the top core service routes so navigating feels instantaneous (0ms skeleton)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;

    const topChunks: Array<() => void> = [
      () => ServicePage.preload?.(),
      () => ApostilleServicesPage.preload?.(),
      () => DegreeCertificateApostillePage.preload?.(),
      () => EmbassyLegalizationPage.preload?.(),
      () => DocumentSafetyTrustSection.preload?.(),
      () => ExploreCountriesPage.preload?.(),
    ];

    const timers: number[] = [];
    const startTimer = window.setTimeout(() => {
      topChunks.forEach((preloadFn, idx) => {
        timers.push(
          window.setTimeout(() => {
            if ("requestIdleCallback" in window) {
              (window as unknown as { requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => void }).requestIdleCallback(
                () => preloadFn(),
                { timeout: 1200 }
              );
            } else {
              preloadFn();
            }
          }, idx * 220)
        );
      });
    }, 500);

    return () => {
      window.clearTimeout(startTimer);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  // Sync React route state with browser hardware Back/Forward (`popstate`) navigation
  // Passive scroll persistence is owned exclusively by `useScrollRestoration` (zero replaceState spam).
  useEffect(() => {
    initializeSmartNavigationHistory();

    const handlePopState = (event: PopStateEvent) => {
      if (shouldIgnoreAppPopState()) {
        return;
      }

      const rawBrowserPath = window.location.pathname || "/";
      const normalizedBrowserPath =
        rawBrowserPath === "/"
          ? "/"
          : rawBrowserPath.replace(/\/+$/, "") || "/";

      // 1-time hardware Back scroll-to-top ONLY when already on the root Homepage ("/")
      // Never triggers when returning back from /countries or any subpage to "/"
      if (currentPathRef.current === "/" && normalizedBrowserPath === "/") {
        const currentY = window.scrollY || 0;
        if (
          !hasTriggeredScrollTopOnceThisVisit.current &&
          (hasPushedState.current ||
            (event.state && !event.state.__fgaHomeScrollSentinel)) &&
          currentY > 400
        ) {
          hasPushedState.current = false;
          hasTriggeredScrollTopOnceThisVisit.current = true;
          scrollToPageTop("smooth");
          return;
        }
        // If user already manually scrolled back near the top after sentinel was pushed
        // (including after returning from a subpage to a sentinel Homepage entry),
        // avoid snapping them downward to an old saved scrollY on sentinel pop.
        if (
          currentY <= 400 &&
          (hasPushedState.current ||
            (event.state && !event.state.__fgaHomeScrollSentinel))
        ) {
          hasPushedState.current = false;
          hasTriggeredScrollTopOnceThisVisit.current = true;
          return;
        }
      }

      const { restoredScrollY, restoredUrl, restoredPathname } =
        syncSmartNavigationOnPopState(event.state);

      const raw = restoredPathname || normalizedBrowserPath;
      const nextPath = raw === "/" ? "/" : raw.replace(/\/+$/, "") || "/";

      // Resolve exact scrollY prioritizing per-history-entry ID, stamped history.state, and sessionStorage URL
      const currentFullUrl = `${normalizedBrowserPath}${window.location.search || ""}`;
      const effectiveRestoreY = resolvePopStateScrollY(
        event.state as Record<string, unknown> | null | undefined,
        currentFullUrl,
        nextPath,
        restoredScrollY
      );

      pendingAnchorRef.current = null;
      pendingPopScrollYRef.current = effectiveRestoreY;
      isRouteTransitioningRef.current = true;

      // Only normalize pathname mismatch — NEVER strip query parameters (?search=...&filter=...)!
      if (normalizedBrowserPath !== nextPath && restoredUrl) {
        try {
          window.history.replaceState(
            event.state || {},
            "",
            restoredUrl
          );
        } catch {}
      }

      triggerTopProgressBar();
      // Synchronous route commit on Back/Forward navigation so the previous page
      // paints instantaneously on frame 0 with zero deferred transition delay.
      setCurrentPath((prev) => {
        if (prev === nextPath) {
          const restoreY = pendingPopScrollYRef.current ?? 0;
          pendingPopScrollYRef.current = null;
          restoreScrollTo(restoreY, {
            preferSmooth: false,
            maxWaitMs: 900,
            onDone: () => {
              isRouteTransitioningRef.current = false;
            },
          });
          return prev;
        }
        return nextPath;
      });
    };

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [restoreScrollTo, resolvePopStateScrollY]);

  // Deterministic post-render scroll management whenever currentPath changes
  useLayoutEffect(() => {
    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      const initialHash = (window.location.hash || "").replace(/^#/, "").trim();
      const initialFullUrl = `${window.location.pathname}${window.location.search || ""}`;
      const initialSavedScrollY = resolvePopStateScrollY(
        window.history.state as Record<string, unknown> | null | undefined,
        initialFullUrl,
        currentPath,
        0
      );

      if (initialSavedScrollY > 0) {
        restoreScrollTo(initialSavedScrollY, {
          preferSmooth: false,
          maxWaitMs: 900,
        });
      } else if (initialHash) {
        requestAnimationFrame(() => {
          scrollToSectionById(initialHash, "instant");
        });
      } else {
        scrollToPageTop("instant");
      }
      return;
    }

    if (pendingAnchorRef.current) {
      const targetAnchor = pendingAnchorRef.current;
      pendingAnchorRef.current = null;
      pendingPopScrollYRef.current = null;
      cancelPendingRestore();
      scrollToPageTop("instant");

      let cancelled = false;
      const cancelRealign = () => {
        cancelled = true;
      };
      const interactionEvents: Array<keyof WindowEventMap> = [
        "wheel",
        "touchstart",
        "pointerdown",
        "keydown",
      ];
      interactionEvents.forEach((evt) =>
        window.addEventListener(evt, cancelRealign, { passive: true, once: true })
      );

      const rafId = requestAnimationFrame(() => {
        if (!cancelled) {
          scrollToSectionById(targetAnchor, "instant");
        }
        isRouteTransitioningRef.current = false;
      });
      const timer1 = window.setTimeout(() => {
        if (!cancelled) {
          scrollToSectionById(targetAnchor, "instant");
        }
      }, 180);
      const timer2 = window.setTimeout(() => {
        if (!cancelled) {
          scrollToSectionById(targetAnchor, "instant");
        }
      }, 420);

      return () => {
        cancelled = true;
        cancelAnimationFrame(rafId);
        window.clearTimeout(timer1);
        window.clearTimeout(timer2);
        interactionEvents.forEach((evt) =>
          window.removeEventListener(evt, cancelRealign)
        );
        isRouteTransitioningRef.current = false;
      };
    }

    if (pendingPopScrollYRef.current !== null) {
      const restoreY = pendingPopScrollYRef.current;
      pendingPopScrollYRef.current = null;
      const isDirectory = isListOrDirectoryRoute(currentPath);

      restoreScrollTo(restoreY, {
        preferSmooth: false,
        maxWaitMs: isDirectory ? 1100 : 800,
        onDone: () => {
          isRouteTransitioningRef.current = false;
        },
      });
      return;
    }

    // Standard SPA forward page navigation: always open cleanly at the very top of the destination page
    cancelPendingRestore();
    scrollToPageTop("instant");
    const rafTop = requestAnimationFrame(() => {
      scrollToPageTop("instant");
      isRouteTransitioningRef.current = false;
    });
    return () => {
      cancelAnimationFrame(rafTop);
      isRouteTransitioningRef.current = false;
    };
  }, [currentPath, restoreScrollTo, cancelPendingRestore, resolvePopStateScrollY]);

  const navigateTo = useCallback(
    (path: string) => {
      if (!path) return;
      incrementNavigationSignalCount();

      const activePath = currentPathRef.current;

      // Check if this navigation was triggered by Smart Back / Back to Home
      const smartBackScrollY = consumePendingSmartBackScrollY();
      if (smartBackScrollY !== null) {
        const cleanBackPath =
          !path || path === "/"
            ? "/"
            : path.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
        pendingAnchorRef.current = null;
        pendingPopScrollYRef.current = smartBackScrollY;
        isRouteTransitioningRef.current = true;

        if (cleanBackPath !== activePath) {
          triggerTopProgressBar();
          setCurrentPath(cleanBackPath);
        } else {
          restoreScrollTo(smartBackScrollY, {
            preferSmooth: false,
            maxWaitMs: 900,
            onDone: () => {
              isRouteTransitioningRef.current = false;
            },
          });
        }
        return;
      }

      // 1. In-page or homepage section hash navigation (e.g. "#services", "/#services", "#all-core-services", "/#route-finder")
      if (path.startsWith("#") || path.startsWith("/#")) {
        const cleanId = path.replace(/^\/?#/, "").trim();
        if (!cleanId) return;

        // If it's a pure "#anchor" that already exists on the currently rendered non-home page (e.g. "#service-quote" or "#country-directory")
        if (path.startsWith("#") && activePath !== "/") {
          const localElem = document.getElementById(cleanId);
          if (localElem) {
            commitScrollBeforePushState();
            requestAnimationFrame(() => {
              scrollToSectionById(cleanId, "smooth");
            });
            return;
          }
        }

        // Target section is on the Homepage ("/")
        if (activePath === "/") {
          commitScrollBeforePushState();
          requestAnimationFrame(() => {
            scrollToSectionById(cleanId, "smooth");
          });
        } else {
          cancelPendingRestore();
          commitScrollBeforePushState();
          isRouteTransitioningRef.current = true;
          pushSmartNavigationState("/", cleanId);
          pendingAnchorRef.current = cleanId;
          pendingPopScrollYRef.current = null;
          triggerTopProgressBar();
          startRouteTransition(() => {
            setCurrentPath("/");
          });
        }
        return;
      }

      // 2. Full route navigation (with optional query string or #hash)
      const [pathAndQuery, hashPart] = path.split("#");
      const [rawPathOnly, queryPart] = (pathAndQuery || "/").split("?");
      const normalizedPath =
        !rawPathOnly || rawPathOnly === "/"
          ? "/"
          : rawPathOnly.replace(/\/+$/, "") || "/";
      const querySuffix = queryPart ? `?${queryPart}` : "";
      const fullUrlToPush = `${normalizedPath}${querySuffix}`;
      const currentFullUrl = `${activePath}${window.location.search || ""}`;

      // Atomically commit current scrollY into window.history.state & sessionStorage
      // BEFORE window.history.pushState pushes the next entry
      cancelPendingRestore();
      commitScrollBeforePushState(currentFullUrl);

      if (normalizedPath !== activePath) {
        isRouteTransitioningRef.current = true;
        pushSmartNavigationState(fullUrlToPush, hashPart || null);
      } else if (fullUrlToPush !== currentFullUrl) {
        // Same pathname with updated query string (e.g. clearing filters on /countries)
        pushSmartNavigationState(fullUrlToPush, hashPart || null);
      } else {
        recordCurrentPageScrollPosition();
      }

      if (hashPart) {
        if (normalizedPath === activePath) {
          requestAnimationFrame(() => {
            scrollToSectionById(hashPart, "smooth");
          });
        } else {
          pendingAnchorRef.current = hashPart;
          pendingPopScrollYRef.current = null;
          triggerTopProgressBar();
          startRouteTransition(() => {
            setCurrentPath(normalizedPath);
          });
        }
        return;
      }

      pendingAnchorRef.current = null;
      pendingPopScrollYRef.current = null;

      if (normalizedPath !== activePath) {
        triggerTopProgressBar();
        startRouteTransition(() => {
          setCurrentPath(normalizedPath);
        });
      } else {
        scrollToPageTop("smooth");
      }
    },
    [commitScrollBeforePushState, restoreScrollTo, cancelPendingRestore]
  );

  useEffect(() => {
    registerAppNavigateHandler(navigateTo);
  }, [navigateTo]);

  // Find if current path is a dedicated SEO page (/services/*, /countries/*, /guides/*, /locations/*)
  const activeDedicatedPage: DedicatedSeoPageData | undefined =
    getDedicatedPageByPath(currentPath);

  // Find if current path is one of the 26 dedicated Language Translation SEO pages (/translation/*)
  const activeTranslationPage: LanguageTranslationPageData | undefined =
    currentPath.startsWith("/translation/")
      ? getLanguageTranslationByPath(currentPath)
      : undefined;

  // Find if current path is a specific Country + Visa Type Checklist page (/visa-checklist/[slug])
  const activeVisaChecklist: VisaChecklistData | undefined =
    currentPath.startsWith("/visa-checklist/") ||
    currentPath.startsWith("/visa-checklists/")
      ? getVisaChecklistByPath(currentPath)
      : undefined;

  // Find if current path is one of the 69 dedicated Document SEO pages (/documents/[slug])
  const activeDocumentPage: DocumentOption | undefined =
    currentPath.startsWith("/documents/")
      ? getDocumentByPath(currentPath)
      : undefined;

  // Find if current path is a dedicated fact-checked Problem-Solution SEO guide (/guides/*)
  const activeProblemGuide: ProblemGuideData | undefined =
    currentPath.startsWith("/guides/")
      ? getProblemGuideByPath(currentPath)
      : undefined;

  // Normalize legacy plural /visa-checklists/* and common hub shortcut paths cleanly
  // Listen for SPA navigation requests dispatched from deeply nested components (e.g., QuoteForm -> /thank-you)
  useEffect(() => {
    const handleCustomNavigate = (event: Event) => {
      const customEvt = event as CustomEvent<{ path?: string }>;
      const targetPath = customEvt.detail?.path;
      if (typeof targetPath === "string" && targetPath.startsWith("/")) {
        navigateTo(targetPath);
      }
    };
    window.addEventListener("fga:navigate", handleCustomNavigate);
    return () => {
      window.removeEventListener("fga:navigate", handleCustomNavigate);
    };
  }, [navigateTo]);

  useEffect(() => {
    const HUB_SHORTCUTS: Record<string, string> = {
      "/visa-checklists": "/visa-checklist",
      "/faq": "/faqs",
      "/services": "/apostille-services-india",
      "/documents": "/apostille-services-india",
      "/locations": "/locations/delhi",
      "/guides": "/blog",
      "/translation": "/services/document-translation",
      "/verify": "/track-and-verify",
    };

    const shortcutTarget = HUB_SHORTCUTS[currentPath];
    if (shortcutTarget) {
      try {
        window.history.replaceState(
          window.history.state || {},
          "",
          shortcutTarget
        );
      } catch {}
      setCurrentPath(shortcutTarget);
    } else if (
      currentPath.startsWith("/visa-checklists/") &&
      activeVisaChecklist &&
      currentPath !== activeVisaChecklist.slug
    ) {
      try {
        window.history.replaceState(
          window.history.state || {},
          "",
          activeVisaChecklist.slug
        );
      } catch {}
      setCurrentPath(activeVisaChecklist.slug);
    }
  }, [activeVisaChecklist, currentPath]);

  // Find if current path is a city/state location landing page
  const activeLocationRoute = resolveLocationRoute(currentPath);

  // Find if current path is a service page (supporting /services/personal-document-attestation alias)
  const normalizedServiceSlug =
    currentPath === "/services/personal-document-attestation"
      ? "/personal-document-attestation"
      : currentPath;
  const activeService: ServiceItem | undefined = SERVICES.find(
    (s) => s.slug === normalizedServiceSlug
  );

  // Find if current path is a country detail page (/countries/:slug or /country/:slug)
  const isCountryRoute =
    ((currentPath.startsWith("/countries/") &&
      currentPath !== "/countries/uae-mofa-attestation" &&
      currentPath !== "/countries/saudi-arabia-attestation") ||
      (currentPath.startsWith("/country/") && currentPath !== "/country"));
  const activeCountry: CountryDirectoryEntry | undefined = isCountryRoute
    ? getCountryBySlug(currentPath)
    : undefined;

  // Find if current path is a blog post (merging built-in guides with live Firestore published posts)
  const isBlogPost = currentPath.startsWith("/blog/") && currentPath !== "/blog";
  const postSlug = isBlogPost ? currentPath.replace("/blog/", "") : "";
  const [cloudBlogPosts, setCloudBlogPosts] = useState<BlogPost[]>([]);
  const [isLoadingCloudBlog, setIsLoadingCloudBlog] = useState<boolean>(false);

  useEffect(() => {
    if (!isBlogPost || !postSlug) return;
    const localFound = getAllBlogPosts().find((p) => p.slug === postSlug);
    if (localFound) return;
    let cancelled = false;
    setIsLoadingCloudBlog(true);
    void import("./services/firestoreDataService")
      .then((m) => m.fetchPublishedBlogPostsFromFirestore())
      .then((posts) => {
        if (!cancelled) {
          setCloudBlogPosts(posts);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setIsLoadingCloudBlog(false);
      });
    return () => {
      cancelled = true;
    };
  }, [isBlogPost, postSlug]);

  const activePost: BlogPost | undefined = isBlogPost
    ? cloudBlogPosts.find((p) => p.slug === postSlug) ||
      getAllBlogPosts().find((p) => p.slug === postSlug)
    : undefined;

  // Synchronize per-page title, meta description, canonical URL, OpenGraph, robots, and JSON-LD
  // Loaded dynamically so initial Homepage render skips parsing the 309KB SEO/schema registry
  // (server.ts & SSG already inject complete head metadata into the initial HTML).
  useEffect(() => {
    let cancelled = false;
    void import("./utils/seo")
      .then(({ applyRouteSEO }) => {
        if (cancelled) return;
        applyRouteSEO(currentPath);
        if (isBlogPost && activePost && typeof document !== "undefined") {
          document.title =
            activePost.seoTitle ||
            `${activePost.title} | Fatima Global Attestation`;
          const metaDesc = document.querySelector('meta[name="description"]');
          if (metaDesc && (activePost.metaDescription || activePost.excerpt)) {
            metaDesc.setAttribute(
              "content",
              activePost.metaDescription || activePost.excerpt
            );
          }
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [currentPath, isBlogPost, activePost]);

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-white text-slate-800 font-sans selection:bg-teal-600 selection:text-white">
      {/* Skip to Main Content link for keyboard & screen reader users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-[#0A192F] focus:text-white focus:text-sm focus:font-bold focus:shadow-xl focus:ring-2 focus:ring-teal-400 focus:outline-none"
      >
        Skip to main content
      </a>

      {/* Global Focus Trap & Opener Focus Restoration across all open dialogs/modals */}
      <GlobalModalFocusTrap />

      {/* Global Ambient Watermark Paper Plane (persistent across all routes & scroll, strictly non-blocking) */}
      <GlobalFloatingPaperPlane />

      {/* Instant Top Teal Progress Bar (zero page slide/fade transition) */}
      <TopRouteProgressBar isPending={isPendingRoute} routeKey={currentPath} />

      {/* Compositor-only Reading Progress Hairline on long inner guides, countries & service pages */}
      <ReadingProgressBar currentPath={currentPath} />

      {/* Global LocalBusiness (ProfessionalService) JSON-LD Schema */}
      <GlobalSchemaScript />

      {/* Dynamic Semantic BreadcrumbList JSON-LD Schema across all Service, Country, Location & Guide pages */}
      <BreadcrumbSchema pathname={currentPath} />

      {/* Google Analytics 4 (GA4) Pageview & Conversion Event Tracker */}
      <GoogleAnalytics currentPath={currentPath} />

      {/* Top Navigation */}
      <Header currentPath={currentPath} onNavigate={navigateTo} />

      {/* Main Page Routing (instant swap — no slide/fade transition wrapper, pure white canvas) */}
      <ErrorBoundary>
        <Suspense fallback={<LoadingFallback type="page" />}>
          <div
            id="main-content"
            tabIndex={-1}
            className="flex-1 w-full max-w-full min-w-0 bg-white pt-[50px] sm:pt-[64px] md:pt-[68px] focus:outline-none"
          >
            {currentPath !== "/" && (
              <SmartBackBar
                currentPath={currentPath}
                onNavigate={navigateTo}
              />
            )}
            {((currentPath.startsWith("/services/") &&
              currentPath !== "/services/personal-document-attestation") ||
              currentPath === "/guides/e-sanad" ||
              currentPath === "/e-sanad-guide" ||
              currentPath === "/e-sanad-status" ||
              currentPath === "/e-sanad-paper-documents" ||
              currentPath === "/countries/uae-mofa-attestation" ||
              currentPath === "/uae-attestation-services" ||
              currentPath === "/countries/saudi-arabia-attestation" ||
              currentPath === "/saudi-arabia-attestation-services" ||
              currentPath === "/apostille-services-india" ||
              currentPath === "/educational-document-attestation" ||
              currentPath === "/commercial-document-attestation" ||
              currentPath === "/chamber-of-commerce-apostille" ||
              currentPath === "/chamber-of-commerce-mea-attestation" ||
              currentPath === "/embassy-legalisation-india" ||
              currentPath === "/embassy-legalization-services" ||
              currentPath === "/embassy-legalization-all-countries" ||
              currentPath === "/document-translation-services" ||
              currentPath === "/notary-attestation-india" ||
              currentPath === "/saudi-arabia-death-claim-assistance" ||
              currentPath === "/mofa-attestation" ||
              currentPath === "/about-us" ||
              currentPath === "/about" ||
              currentPath === "/why-choose-us" ||
              currentPath === "/document-safety" ||
              currentPath === "/services/document-safety" ||
              currentPath === "/guides/remove-lamination" ||
              currentPath === "/remove-lamination-from-degree" ||
              currentPath === "/lamination-removal-attestation" ||
              currentPath === "/guides/state-rac-hrd-directory" ||
              currentPath === "/state-hrd-directory" ||
              currentPath === "/rac-directory" ||
              currentPath === "/guides/hague-convention-apostille-countries-list" ||
              currentPath === "/hague-apostille-countries" ||
              currentPath === "/hague-convention-countries" ||
              currentPath === "/non-hague-countries" ||
              currentPath === "/guides/ugc-fake-universities-hrd-attestation-india" ||
              currentPath === "/ugc-fake-universities" ||
              currentPath === "/fake-universities-india" ||
              currentPath === "/guides/gulf-pcc-and-kuwait-visa-stamping-india" ||
              currentPath === "/gulf-pcc-from-india" ||
              currentPath === "/kuwait-visa-stamping" ||
              currentPath === "/kuwait-visa-stamping-india" ||
              currentPath === "/guides/documentation-problems-solutions" ||
              currentPath === "/guides/pre-submission-checklists" ||
              currentPath === "/guides/common-documentation-problems" ||
              currentPath === "/guides/name-mismatch-attestation" ||
              currentPath === "/guides/original-vs-photocopy-attestation" ||
              currentPath === "/guides/translation-before-or-after-attestation" ||
              Boolean(activeProblemGuide)) && (
              <ServicePathwaySwitcher
                currentPath={currentPath}
                onNavigate={navigateTo}
                variant="light"
              />
            )}
            {currentPath === "/services/apostille" ||
        currentPath === "/apostille-services-india" ? (
          <ApostilleServicesPage onNavigate={navigateTo} />
        ) : currentPath === "/services/degree-certificate-apostille" ||
          currentPath === "/educational-document-attestation" ? (
          <DegreeCertificateApostillePage onNavigate={navigateTo} />
        ) : currentPath === "/countries/uae-mofa-attestation" ||
          currentPath === "/uae-attestation-services" ||
          currentPath === "/services/uae-mofa-attestation" ? (
          <UaeMofaAttestationPage onNavigate={navigateTo} />
        ) : currentPath === "/countries/saudi-arabia-attestation" ||
          currentPath === "/saudi-arabia-attestation-services" ||
          currentPath === "/services/saudi-arabia-attestation" ? (
          <SaudiArabiaAttestationPage onNavigate={navigateTo} />
        ) : currentPath === "/services/commercial-document-attestation" ||
          currentPath === "/commercial-document-attestation" ||
          currentPath === "/chamber-of-commerce-apostille" ||
          currentPath === "/chamber-of-commerce-mea-attestation" ? (
          <CommercialDocumentAttestationPage onNavigate={navigateTo} />
        ) : currentPath === "/services/embassy-legalization" ||
          currentPath === "/embassy-legalisation-india" ||
          currentPath === "/embassy-legalization-services" ||
          currentPath === "/embassy-legalization-all-countries" ? (
          <EmbassyLegalizationPage onNavigate={navigateTo} />
        ) : currentPath === "/guides/e-sanad" ||
          currentPath === "/e-sanad-guide" ||
          currentPath === "/e-sanad-status" ||
          currentPath === "/e-sanad-paper-documents" ? (
          <ESanadGuidePage onNavigate={navigateTo} />
        ) : currentPath === "/guides/remove-lamination" ||
          currentPath === "/remove-lamination-from-degree" ||
          currentPath === "/lamination-removal-attestation" ? (
          <LaminationRemovalGuidePage onNavigate={navigateTo} />
        ) : currentPath === "/guides/state-rac-hrd-directory" ||
          currentPath === "/state-hrd-directory" ||
          currentPath === "/rac-directory" ? (
          <StateRacDirectoryPage onNavigate={navigateTo} />
        ) : currentPath === "/guides/hague-convention-apostille-countries-list" ||
          currentPath === "/hague-apostille-countries" ||
          currentPath === "/hague-convention-countries" ||
          currentPath === "/non-hague-countries" ? (
          <HagueCountriesDirectoryPage onNavigate={navigateTo} />
        ) : currentPath === "/guides/ugc-fake-universities-hrd-attestation-india" ||
          currentPath === "/ugc-fake-universities" ||
          currentPath === "/fake-universities-india" ? (
          <UgcFakeUniversitiesPage onNavigate={navigateTo} />
        ) : currentPath === "/guides/gulf-pcc-and-kuwait-visa-stamping-india" ||
          currentPath === "/gulf-pcc-from-india" ||
          currentPath === "/kuwait-visa-stamping" ||
          currentPath === "/kuwait-visa-stamping-india" ? (
          <GulfPccKuwaitVisaPage onNavigate={navigateTo} />
        ) : currentPath === "/guides/pre-submission-checklists" ? (
          <DocumentationProblemsGuidePage
            onNavigate={navigateTo}
            mode="checklists"
          />
        ) : currentPath === "/guides/documentation-problems-solutions" ||
          currentPath === "/guides/common-documentation-problems" ||
          currentPath === "/guides/name-mismatch-attestation" ||
          currentPath === "/guides/original-vs-photocopy-attestation" ||
          currentPath === "/guides/translation-before-or-after-attestation" ? (
          <DocumentationProblemsGuidePage
            onNavigate={navigateTo}
            mode="guides"
          />
        ) : activeProblemGuide ? (
          <ProblemGuidePage
            guide={activeProblemGuide}
            onNavigate={navigateTo}
          />
        ) : currentPath === "/document-safety" ||
          currentPath === "/services/document-safety" ? (
          <main className="bg-slate-50 min-h-screen">
            <div className="bg-white border-b border-slate-200 py-2.5">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <nav
                  aria-label="Breadcrumb"
                  className="flex flex-nowrap items-center gap-1.5 text-xs text-slate-500 overflow-x-auto whitespace-nowrap min-w-0"
                >
                  <a
                    href="/"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo("/");
                    }}
                    className="hover:text-[#0A192F] transition-colors shrink-0"
                  >
                    Home
                  </a>
                  <span aria-hidden="true" className="text-slate-400 shrink-0">/</span>
                  <span
                    aria-current="page"
                    className="text-[#0A192F] font-semibold shrink-0"
                  >
                    Document Safety &amp; Security Protocol
                  </span>
                </nav>
              </div>
            </div>
            <DocumentSafetyTrustSection
              onNavigate={navigateTo}
              hideZeroRiskSend={false}
              badgeText="100% Safe Original Document Guarantee · New Delhi Desk"
              heading="Your Documents Are Irreplaceable. Here Is How We Protect Them."
              subheading="Every original degree, birth, and marriage certificate received at our Mayur Vihar Phase 1, New Delhi office is protected by a 4-step physical safety protocol, CCTV unboxing video on WhatsApp, and live FGA barcode tracking."
            />
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
              <OfficialVerificationNotice />
            </div>
          </main>
        ) : currentPath === "/services/document-translation" ||
          currentPath === "/services/translation" ||
          currentPath === "/document-translation-services" ||
          currentPath === "/services/language-translation" ||
          currentPath === "/language-translation-services" ? (
          <DocumentTranslationPage onNavigate={navigateTo} />
        ) : activeTranslationPage ? (
          <LanguageTranslationDetailPage
            key={activeTranslationPage.slug}
            page={activeTranslationPage}
            onNavigate={navigateTo}
          />
        ) : currentPath === "/services/notary-public" ||
          currentPath === "/notary-attestation-india" ||
          currentPath === "/notary-public-attestation" ? (
          <NotaryPublicAttestationPage onNavigate={navigateTo} />
        ) : currentPath === "/services/saudi-arabia-death-claim" ||
          currentPath === "/services/saudi-death-claim" ||
          currentPath === "/saudi-arabia-death-claim-assistance" ||
          currentPath === "/saudi-death-claim-assistance" ||
          currentPath === "/saudi-death-compensation-documents" ? (
          <SaudiDeathClaimPage onNavigate={navigateTo} />
        ) : currentPath === "/services/dataflow-wes-transcript-verification" ? (
          <DataflowWesPage onNavigate={navigateTo} />
        ) : currentPath === "/services/affidavit-single-status-magistrate" ? (
          <AffidavitSingleStatusPage onNavigate={navigateTo} />
        ) : currentPath === "/services/saudi-visa-stamping-wakala" ? (
          <SaudiVisaWakalaPage onNavigate={navigateTo} />
        ) : currentPath === "/services/mofa-attestation" ||
          currentPath === "/mofa-attestation" ||
          currentPath === "/mofa-attestation-services" ||
          currentPath === "/gulf-mofa-attestation" ? (
          <MofaAttestationPage onNavigate={navigateTo} />
        ) : currentPath === "/visa-checklist" ||
          currentPath === "/visa-checklists" ? (
          <VisaChecklistHubPage onNavigate={navigateTo} />
        ) : activeVisaChecklist ? (
          <VisaChecklistSlugPage
            key={activeVisaChecklist.slugParam}
            params={{ slug: activeVisaChecklist.slugParam }}
            onNavigate={navigateTo}
          />
        ) : activeLocationRoute ? (
          <LocationStatePage
            key={activeLocationRoute.slug}
            params={{
              state: activeLocationRoute.slug.replace(/^\/locations\//, ""),
            }}
            onNavigate={navigateTo}
          />
        ) : currentPath === "/countries" ? (
          <ExploreCountriesPage onNavigate={navigateTo} />
        ) : activeCountry ? (
          <CountryDetailPage
            key={activeCountry.slug}
            country={activeCountry}
            onNavigate={navigateTo}
          />
        ) : activeDocumentPage ? (
          <DocumentDetailPage
            key={activeDocumentPage.slug}
            document={activeDocumentPage}
            onNavigate={navigateTo}
          />
        ) : activeDedicatedPage ? (
          <DedicatedSeoPage
            key={activeDedicatedPage.slug}
            page={activeDedicatedPage}
            onNavigate={navigateTo}
          />
        ) : activeService ? (
          <ServicePage
            key={activeService.slug}
            service={activeService}
            onNavigate={navigateTo}
          />
        ) : isBlogPost && activePost ? (
          <BlogPostView
            key={activePost.slug}
            post={activePost}
            onNavigate={navigateTo}
          />
        ) : isBlogPost && isLoadingCloudBlog ? (
          <PageSkeleton />
        ) : currentPath === "/blog" ? (
          <BlogList onNavigate={navigateTo} />
        ) : currentPath === "/track-and-verify" ? (
          <TrackVerifyHubPage onNavigate={navigateTo} />
        ) : currentPath === "/track-document" ||
          currentPath === "/track" ||
          currentPath === "/track-order" ||
          currentPath === "/verify-document" ? (
          <TrackDocumentPage onNavigate={navigateTo} />
        ) : currentPath === "/document-route-finder" ||
          currentPath === "/route-finder" ? (
          <DocumentRouteFinderPage onNavigate={navigateTo} />
        ) : currentPath === "/verify/apostille-certificate" ? (
          <ApostilleVerificationGuidePage onNavigate={navigateTo} />
        ) : currentPath === "/apostille-tracking" ? (
          <ApostilleTrackingPage onNavigate={navigateTo} />
        ) : currentPath === "/verify/uae-mofa-attestation" ||
          currentPath === "/mofa-verification" ||
          currentPath === "/mofa-tracking" ||
          currentPath === "/verify-mofa" ||
          currentPath === "/guides/mofa-verification" ? (
          <MofaVerificationPage onNavigate={navigateTo} />
        ) : currentPath === "/admin" ? (
          <AdminPage onNavigate={navigateTo} />
        ) : currentPath === "/admin/tracking-manage" ? (
          <AdminTrackingManagePage onNavigate={navigateTo} />
        ) : currentPath === "/tracking-admin" ? (
          <TrackingAdminPage onNavigate={navigateTo} />
        ) : currentPath === "/blog-manage" ? (
          <BlogCMS onNavigate={navigateTo} />
        ) : currentPath === "/knowledge-admin" ? (
          <KnowledgeAdmin onNavigate={navigateTo} />
        ) : currentPath === "/pricing" ||
          currentPath === "/fees" ||
          currentPath === "/attestation-charges" ||
          currentPath === "/apostille-fees" ? (
          <PricingPage onNavigate={navigateTo} />
        ) : currentPath === "/apostille-attestation-cost-calculator" ||
          currentPath === "/cost-calculator" ||
          currentPath === "/attestation-cost-calculator" ||
          currentPath === "/apostille-cost-calculator" ||
          currentPath === "/processing-time-calculator" ? (
          <CostCalculatorPage onNavigate={navigateTo} />
        ) : currentPath === "/contact-us" || currentPath === "/contact" ? (
          <ContactPage onNavigate={navigateTo} />
        ) : currentPath === "/thank-you" ? (
          <ThankYouPage onNavigate={navigateTo} />
        ) : currentPath === "/about-us" ||
          currentPath === "/about" ||
          currentPath === "/why-choose-us" ? (
          <AboutPage
            onNavigate={navigateTo}
            initialFocusSection={
              currentPath === "/why-choose-us"
                ? "advisory-vs-counters"
                : undefined
            }
          />
        ) : activeLegalPolicy ? (
          <LegalPage
            key={activeLegalPolicy.key}
            policyKey={activeLegalPolicy.key}
            onNavigate={navigateTo}
          />
        ) : currentPath === "/b2b-partners" ||
          currentPath === "/b2b" ||
          currentPath === "/corporate-partners" ||
          currentPath === "/agency-partners" ? (
          <B2BPartnersPage onNavigate={navigateTo} />
        ) : currentPath === "/corporate-hr-services" ? (
          <CorporateHrServicesPage onNavigate={navigateTo} />
        ) : currentPath === "/book-pickup" ||
          currentPath === "/schedule-pickup" ? (
          <SchedulePickupPage onNavigate={navigateTo} />
        ) : currentPath === "/nri-services" ? (
          <NriServicesPage onNavigate={navigateTo} />
        ) : currentPath === "/mea-embassy-holidays" ||
          currentPath === "/embassy-holidays" ? (
          <EmbassyHolidaysPage onNavigate={navigateTo} />
        ) : currentPath === "/downloads" ? (
          <DownloadsTemplatesPage onNavigate={navigateTo} />
        ) : currentPath === "/careers" ? (
          <CareersPage onNavigate={navigateTo} />
        ) : currentPath === "/faqs" ? (
          <main className="bg-white min-h-screen">
            <div className="bg-white border-b border-slate-200 py-2.5">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <nav
                  aria-label="Breadcrumb"
                  className="flex flex-nowrap items-center gap-1.5 text-xs text-slate-500 overflow-x-auto whitespace-nowrap min-w-0"
                >
                  <a
                    href="/"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo("/");
                    }}
                    className="hover:text-[#0A192F] transition-colors shrink-0"
                  >
                    Home
                  </a>
                  <span aria-hidden="true" className="text-slate-400 shrink-0">/</span>
                  <span
                    aria-current="page"
                    className="text-[#0A192F] font-semibold shrink-0"
                  >
                    FAQs
                  </span>
                </nav>
              </div>
            </div>
            <div className="py-6">
              <FaqSection isStandalonePage={true} />
            </div>
          </main>
        ) : currentPath === "/" ? (
          /* Homepage View */
          <main>
            {/* Hero Section (includes authentic MEA Apostille specimen) */}
            <Hero
              onExploreServices={() => {
                scrollToSectionById("services", "smooth");
              }}
              onRequestQuote={() => {
                scrollToSectionById("route-finder", "smooth");
              }}
            />

            {/* Sticky On-Page Navigation Bar Right Below Hero */}
            <StickyPageTabs />

            {/* Do You Face These Problems? + 4-Card Problems We Solve Grid */}
            <CustomerPainPointsSection onNavigate={navigateTo} />

            {/* 1. Core Services & Destination Countries Placed First (Main Data Top Priority) */}
            <ServicesGrid onSelectService={navigateTo} />

            {/* 2. Document Safety Protocol ("Your Documents Are Irreplaceable. Here Is How We Protect Them.") */}
            <Suspense fallback={<DocumentSafetySkeleton />}>
              <DocumentSafetyTrustSection
                onNavigate={navigateTo}
                hideZeroRiskSend={true}
              />
            </Suspense>

            {/* 3. Interactive Document Route Finder ("Find the Right Attestation Process for Your Document") */}
            <RouteFinder
              onSelectService={navigateTo}
              onRequestQuoteWithDetails={(details) => setQuotePrefill(details)}
            />

            {/* 4. Real Authentication Proof & Specimens Gallery ("Attestation & Apostille Reference Samples") */}
            <Suspense fallback={<SampleGallerySkeleton />}>
              <SampleEvidenceGallery />
            </Suspense>

            {/* 4b. Human-Touching Anonymized Real Client Journeys */}
            <Suspense fallback={<TestimonialsSkeleton />}>
              <RealClientJourneysSection onNavigate={navigateTo} />
            </Suspense>

            {/* 5. Zero-Risk Sending & Safe Home Return ("Not Sure How to Send Your Documents? We Make It Risk-Free.") */}
            <Suspense fallback={<ProcessStepsSkeleton />}>
              <ZeroRiskSendSection
                onNavigate={navigateTo}
                standaloneSection={true}
              />
            </Suspense>

            {/* 6. How It Works Section ("The 4 Official Stages of Document Legalization") */}
            <Suspense fallback={<ProcessStepsSkeleton />}>
              <HowItWorks
                onRequestQuote={() => {
                  scrollToSectionById("home-quote", "smooth");
                }}
              />
            </Suspense>

            {/* 7. Why Choose Us Section */}
            <Suspense fallback={<TestimonialsSkeleton />}>
              <WhyChooseUs onNavigate={navigateTo} />
            </Suspense>

            {/* 7-urgent. Urgent Document Attestation (Fast-Track Service) */}
            <Suspense fallback={<TestimonialsSkeleton />}>
              <UrgentAttestationSection onNavigate={navigateTo} />
            </Suspense>

            {/* 7a. New Delhi HQ & Delhi NCR Same-Day Pickup + Pan-India Coverage Hub */}
            <Suspense fallback={<TestimonialsSkeleton />}>
              <DelhiNcrAndPanIndiaHub onNavigate={navigateTo} />
            </Suspense>

            {/* 7b. Transparent 4-Layer Fee Matrix (Simplified Homepage View) */}
            <Suspense fallback={<TestimonialsSkeleton />}>
              <FeeTransparencyMatrix variant="compact" onNavigate={navigateTo} />
            </Suspense>

            {/* Home Quote Request Section */}
            <section id="home-quote" className="py-6 sm:py-10 bg-white border-b border-slate-200 overflow-x-clip scroll-mt-20">
              <div className="max-w-5xl mx-auto px-3.5 sm:px-6 lg:px-8 box-border">
                <Suspense fallback={<QuoteFormSkeleton />}>
                  <QuoteForm
                    title="Request a Detailed Quotation & Guidance"
                    subtitle="Provide your document details and destination country. We check the official rules and respond with transparent procedural estimates."
                    prefillDetails={quotePrefill}
                  />
                </Suspense>
              </div>
            </section>

            {/* Tell Us About Your Need + Real Client Feedback & Google Reviews (Directly Above FAQs) */}
            <Suspense fallback={<FaqSectionSkeleton />}>
              <TellUsYourNeedAndFeedback onNavigate={navigateTo} />
            </Suspense>

            {/* FAQs Section */}
            <Suspense fallback={<FaqSectionSkeleton />}>
              <FaqSection />
            </Suspense>

            {/* Subtle Private Agency Disclaimer at Bottom of Homepage */}
            <div className="bg-white border-b border-slate-200 py-4">
              <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <DisclaimerBox />
              </div>
            </div>
          </main>
        ) : (
          /* Custom Professional 404 Not Found Page (prevents soft-404 duplicate homepage rendering) */
          <NotFoundPage onNavigate={navigateTo} />
        )}
          </div>
        </Suspense>
      </ErrorBoundary>

      {/* Footer (Lazy-loaded via next/dynamic below the fold) */}
      <Footer onNavigate={navigateTo} />

      {/* Floating WhatsApp & Back-to-Top / Homepage Fake-Agent Guide Action Button */}
      <FloatingWhatsApp currentPath={currentPath} onNavigate={navigateTo} />

      {/* Floating Glassmorphism "Quick Enquiry" Right-Edge Side Tab */}
      <QuickEnquiryTab currentPath={currentPath} />

      {/* Global Shared Priority Call Popup (reused across all Route Finders, Services & Pathways) */}
      <BookPriorityCallModal
        isOpen={globalPriorityCall.isOpen}
        onClose={() =>
          setGlobalPriorityCall((prev) => ({ ...prev, isOpen: false }))
        }
        defaultDocument={globalPriorityCall.defaultDocument}
        defaultNote={globalPriorityCall.defaultNote}
      />
    </div>
  );
}
