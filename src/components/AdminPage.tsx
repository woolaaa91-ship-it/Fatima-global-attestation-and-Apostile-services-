import React, { useState, useEffect, useRef } from "react";
import {
  Lock,
  Mail,
  KeyRound,
  Copy,
  Check,
  Sparkles,
  RefreshCw,
  Search,
  Trash2,
  ExternalLink,
  LogOut,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  User,
  FileCode2,
  Phone,
  ArrowRight,
  Clock,
  Settings,
  HelpCircle,
  AlertTriangle,
  LayoutDashboard,
  Edit3,
  X,
  Download,
  Globe2,
  Activity,
  Calendar,
  Inbox,
  Rocket,
  BookOpen,
  Cloud,
} from "lucide-react";
import { onAuthStateChanged } from "firebase/auth";
import {
  auth,
  signInAdminWithGoogle,
  signOutAdmin,
  verifyFirebaseAdminAccess,
} from "../lib/firebase";
import { AdminQuoteLeadsPanel } from "./AdminQuoteLeadsPanel";
import { LiveDeploymentReadinessPanel } from "./LiveDeploymentReadinessPanel";
import {
  type FgaWorkflowStatus,
  type FgaOrderRecord,
  type FgaAdminSecuritySettings,
  FGA_STATUS_DROPDOWN_GROUPS,
  isValidFgaIdFormat,
  mapStatusToMasterStage,
  generateRandomFgaId,
  normalizeFgaIdInput,
  getLocalFgaOrders,
  clearLocalFgaOrdersCache,
  upsertFgaOrderRecord,
  deleteFgaOrderRecord,
  syncAllFgaOrdersFromServer,
  getLocalAdminSettings,
  saveAdminSecuritySettings,
  syncAdminSettingsFromServer,
  setInMemoryFgaAdminToken,
  setupAdminCredentialsOnServer,
  loginAdminWithServer,
  verifyAdminRecoveryOnServer,
  resetAdminPasswordOnServer,
  buildAdminWhatsAppStatusMessage,
  buildCustomerWhatsAppNotifyUrl,
  exportOrdersToCsvFile,
} from "../utils/fgaTrackingStorage";
import {
  useHomepageLiveConfig,
  getStaticServiceMessages,
  saveStaticServiceMessages,
  DEFAULT_STATIC_SERVICE_MESSAGES,
  type StaticServiceMessages,
} from "../utils/liveHomepageConfig";
import { executeSmartBackNavigation } from "../utils/smartBackNavigation";
import {
  COUNTRY_DIRECTORY,
  PRIORITY_12_COUNTRIES,
} from "../data/countryDirectory";
import { VISA_CHECKLIST_COUNTRIES } from "../data/visaChecklists";
import { useClickThrottle, isBotSubmission } from "../utils/botProtection";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface AdminPageProps {
  onNavigate: (path: string) => void;
}

const QUICK_DELAY_REASONS = [
  "Government Holiday",
  "Sunday",
  "Awaiting Document",
  "University Verification Pending",
  "Embassy Closed Today",
];

const ADMIN_LOCKOUT_STORAGE_KEY = "fga_admin_lockout_until_v1";
const ADMIN_SESSION_EXPIRY_MS = 30 * 60 * 1000; // 30 minutes inactivity timeout
const MAX_FAILED_LOGIN_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 60 * 1000; // 60 seconds lockout after 5 failed attempts

export const AdminPage: React.FC<AdminPageProps> = React.memo(({ onNavigate }) => {
  // Admin Security & Settings State
  const [adminSettings, setAdminSettings] = useState<FgaAdminSecuritySettings>(
    () => getLocalAdminSettings()
  );

  // Authentication State (never blindly restored from sessionStorage)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const lastActivityRef = useRef<number>(Date.now());

  // Brute-Force Lockout State
  const [failedAttempts, setFailedAttempts] = useState<number>(0);
  const [lockoutSecondsLeft, setLockoutSecondsLeft] = useState<number>(0);

  // Anti-Bot Protection
  const [loginHoneypot, setLoginHoneypot] = useState<string>("");
  const loginMountedAtRef = useRef<number>(Date.now());
  const { allowClick } = useClickThrottle(1200);

  // Login, First-Run Setup & Forgot Password State
  const [emailInput, setEmailInput] = useState<string>("");
  const [passwordInput, setPasswordInput] = useState<string>("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginSuccessMessage, setLoginSuccessMessage] = useState<string | null>(
    null
  );
  const [isSubmittingAuth, setIsSubmittingAuth] = useState<boolean>(false);

  // First-Run Setup State (shown when server has no admin password configured yet)
  const [setupPassword, setSetupPassword] = useState<string>("");
  const [setupConfirmPassword, setSetupConfirmPassword] = useState<string>("");
  const [setupQuestion, setSetupQuestion] = useState<string>(
    "What is your favorite city?"
  );
  const [setupAnswer, setSetupAnswer] = useState<string>("");
  const [setupError, setSetupError] = useState<string | null>(null);

  const [isForgotPasswordOpen, setIsForgotPasswordOpen] =
    useState<boolean>(false);
  const [securityAnswerInput, setSecurityAnswerInput] = useState<string>("");
  const [recoveryResetToken, setRecoveryResetToken] = useState<string | null>(
    null
  );
  const [isSecurityQuestionVerified, setIsSecurityQuestionVerified] =
    useState<boolean>(false);
  const [resetNewPassword, setResetNewPassword] = useState<string>("");
  const [resetConfirmPassword, setResetConfirmPassword] = useState<string>("");
  const [forgotPasswordError, setForgotPasswordError] = useState<string | null>(
    null
  );

  // Firebase Cloud Admin Auth State (for Firestore Blog CMS, Tracking Orders & Quote Leads)
  const [isFirebaseAdmin, setIsFirebaseAdmin] = useState<boolean>(false);
  const [firebaseAdminEmail, setFirebaseAdminEmail] = useState<string | null>(null);

  // Clean Dashboard Tabs: "dashboard" | "leads" | "homepage" | "deployment" | "settings"
  const [activeTab, setActiveTab] = useState<
    "dashboard" | "leads" | "homepage" | "deployment" | "settings"
  >("dashboard");

  // Dashboard Orders State
  const [orders, setOrders] = useState<FgaOrderRecord[]>(() =>
    getLocalFgaOrders()
  );
  const [generatedFgaId, setGeneratedFgaId] = useState<string>("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Homepage Fixed 6-Country Grids Hook (Static Admin Curated — Zero Simulated Counters)
  const {
    fixedCountrySlugs,
    fixedVisaCountrySlugs,
    updateFixedCountrySlugs,
    updateFixedVisaCountrySlugs,
  } = useHomepageLiveConfig();

  const [selectedSixSlugs, setSelectedSixSlugs] = useState<string[]>(() =>
    fixedCountrySlugs.slice(0, 6)
  );
  const [selectedSixVisaSlugs, setSelectedSixVisaSlugs] = useState<string[]>(
    () => fixedVisaCountrySlugs.slice(0, 6)
  );

  useEffect(() => {
    setSelectedSixSlugs(fixedCountrySlugs.slice(0, 6));
  }, [fixedCountrySlugs]);

  useEffect(() => {
    setSelectedSixVisaSlugs(fixedVisaCountrySlugs.slice(0, 6));
  }, [fixedVisaCountrySlugs]);

  // Static Service Support Messages (Saudi Claim & Translation Desk)
  const [staticServiceMessages, setStaticServiceMessages] =
    useState<StaticServiceMessages>(() => getStaticServiceMessages());

  const handleSaveStaticServiceMessages = (e: React.FormEvent) => {
    e.preventDefault();
    const saved = saveStaticServiceMessages(staticServiceMessages);
    setStaticServiceMessages(saved);
    showToast("Static Service Support Messages Saved!", "success");
  };

  const handleResetStaticServiceMessages = () => {
    const saved = saveStaticServiceMessages(DEFAULT_STATIC_SERVICE_MESSAGES);
    setStaticServiceMessages(saved);
    showToast("Reset to Default Official Messages!", "success");
  };

  // Toast Notification (Success or Warning)
  const [toastNotification, setToastNotification] = useState<{
    message: string;
    variant: "success" | "warning";
  } | null>(null);

  // Update Order Status Form State (Non-editable FGA ID + Manual Name, DOB, Phone)
  const [fgaIdInput, setFgaIdInput] = useState<string>("");
  const [customerName, setCustomerName] = useState<string>("");
  const [customerDob, setCustomerDob] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [editingOrderId, setEditingOrderId] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<FgaWorkflowStatus>(
    "Received at Delhi Desk"
  );
  const [delayReasonInput, setDelayReasonInput] = useState<string>("");
  const [searchFilter, setSearchFilter] = useState<string>("");

  // Delete Confirmation Modal State
  const [orderToDelete, setOrderToDelete] = useState<FgaOrderRecord | null>(
    null
  );

  // Settings Tab Form State
  const [newPasswordInput, setNewPasswordInput] = useState<string>("");
  const [confirmNewPasswordInput, setConfirmNewPasswordInput] =
    useState<string>("");
  const [customSecurityQuestion, setCustomSecurityQuestion] = useState<string>(
    () => getLocalAdminSettings().securityQuestion
  );
  const [customSecurityAnswer, setCustomSecurityAnswer] = useState<string>("");
  const [settingsFeedback, setSettingsFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  // Save & WhatsApp Notification State
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [savedNotification, setSavedNotification] = useState<{
    customerName: string;
    fgaId: string;
    status: FgaWorkflowStatus;
    delayReason?: string;
    customerPhone?: string;
    whatsappUrl: string;
    messageText: string;
  } | null>(null);
  const [statusFeedback, setStatusFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  // Check brute-force lockout timer
  useEffect(() => {
    const checkLockout = () => {
      try {
        const until = Number(
          window.localStorage.getItem(ADMIN_LOCKOUT_STORAGE_KEY) || "0"
        );
        const remaining = Math.max(0, Math.ceil((until - Date.now()) / 1000));
        setLockoutSecondsLeft(remaining);
      } catch {}
    };
    checkLockout();
    const timer = window.setInterval(checkLockout, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Listen to Firebase Google Admin Auth state & sync Firestore Tracking Orders automatically
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      const ok = await verifyFirebaseAdminAccess(user);
      setIsFirebaseAdmin(ok);
      setFirebaseAdminEmail(ok ? user?.email || null : null);
      if (ok) {
        lastActivityRef.current = Date.now();
        setIsAuthenticated(true);
        const mergedOrders = await syncAllFgaOrdersFromServer();
        setOrders(mergedOrders);
      }
    });
    return () => unsub();
  }, []);

  const handleGoogleAdminSignIn = async () => {
    setLoginError(null);
    try {
      const user = await signInAdminWithGoogle();
      const ok = await verifyFirebaseAdminAccess(user);
      if (ok) {
        setIsFirebaseAdmin(true);
        setFirebaseAdminEmail(user.email || null);
        lastActivityRef.current = Date.now();
        setIsAuthenticated(true);
        const mergedOrders = await syncAllFgaOrdersFromServer();
        setOrders(mergedOrders);
        showToast("Connected to Firebase Cloud Database!", "success");
      } else {
        setLoginError(
          `Signed in as ${user.email || "unknown account"}, which is not authorized as an Admin.`
        );
      }
    } catch (err) {
      setLoginError(
        err instanceof Error
          ? err.message
          : "Google Admin Sign-In was cancelled."
      );
    }
  };

  // Auto-logout on 30-minute inactivity when authenticated
  useEffect(() => {
    if (!isAuthenticated) return;
    const refreshSessionActivity = () => {
      lastActivityRef.current = Date.now();
    };
    refreshSessionActivity();

    const checkInactivity = window.setInterval(() => {
      if (Date.now() - lastActivityRef.current > ADMIN_SESSION_EXPIRY_MS) {
        handleLogout();
      }
    }, 30000);

    window.addEventListener("mousemove", refreshSessionActivity, {
      passive: true,
    });
    window.addEventListener("keydown", refreshSessionActivity, {
      passive: true,
    });
    return () => {
      window.clearInterval(checkInactivity);
      window.removeEventListener("mousemove", refreshSessionActivity);
      window.removeEventListener("keydown", refreshSessionActivity);
    };
  }, [isAuthenticated]);

  // Sync non-sensitive Admin Settings metadata on mount
  useEffect(() => {
    let mounted = true;
    syncAdminSettingsFromServer().then((synced) => {
      if (mounted) {
        setAdminSettings(synced);
        setCustomSecurityQuestion(synced.securityQuestion);
        setSetupQuestion(synced.securityQuestion || "What is your favorite city?");
        setCustomSecurityAnswer("");
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Sync orders from Backend Server when logged in
  useEffect(() => {
    if (!isAuthenticated) return;
    let mounted = true;
    syncAllFgaOrdersFromServer().then((merged) => {
      if (mounted) {
        setOrders(merged);
      }
    });
    return () => {
      mounted = false;
    };
  }, [isAuthenticated]);

  const showToast = (
    message: string,
    variant: "success" | "warning" = "success"
  ) => {
    setToastNotification({ message, variant });
    setTimeout(() => {
      setToastNotification((prev) =>
        prev?.message === message ? null : prev
      );
    }, 3200);
  };

  const copyToClipboard = async (text: string, labelKey?: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }
    if (labelKey) {
      setCopiedId(labelKey);
      setTimeout(() => {
        setCopiedId((prev) => (prev === labelKey ? null : prev));
      }, 2000);
    }
  };

  const isFgaIdReady = isValidFgaIdFormat(fgaIdInput);
  const isFormCompleteForSave =
    isFgaIdReady &&
    customerName.trim().length > 0 &&
    customerDob.trim().length > 0 &&
    customerPhone.replace(/[^0-9]/g, "").length >= 8 &&
    (selectedStatus !== "On Hold / Delay Reason" ||
      delayReasonInput.trim().length > 0);

  // ==========================================================================
  // 1. SERVER-VERIFIED LOGIN, FIRST-RUN SETUP & PASSWORD RECOVERY HANDLERS
  // ==========================================================================
  const handleFirstRunSetupSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    if (isSubmittingAuth) return;
    setSetupError(null);

    const cleanPass = setupPassword.trim();
    const cleanConfirm = setupConfirmPassword.trim();
    const cleanQ = setupQuestion.trim();
    const cleanA = setupAnswer.trim();

    if (cleanPass.length < 8) {
      setSetupError("Please choose a strong password of at least 8 characters.");
      return;
    }
    if (cleanPass !== cleanConfirm) {
      setSetupError("Password and confirm password do not match.");
      return;
    }
    if (cleanQ.length < 3 || cleanA.length < 2) {
      setSetupError(
        "Please enter both a recovery security question and your private answer."
      );
      return;
    }

    setIsSubmittingAuth(true);
    try {
      const result = await setupAdminCredentialsOnServer({
        password: cleanPass,
        securityQuestion: cleanQ,
        securityAnswer: cleanA,
      });
      if (!result.ok) {
        setSetupError(result.error || "Unable to complete admin setup.");
        const refreshed = await syncAdminSettingsFromServer();
        setAdminSettings(refreshed);
        return;
      }
      if (result.settings) {
        setAdminSettings(result.settings);
        setCustomSecurityQuestion(result.settings.securityQuestion);
      }
      setSetupPassword("");
      setSetupConfirmPassword("");
      setSetupAnswer("");
      lastActivityRef.current = Date.now();
      setIsAuthenticated(true);
      showToast("Admin portal password created successfully!", "success");
    } finally {
      setIsSubmittingAuth(false);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmittingAuth) return;
    if (!allowClick(e)) return;
    if (isBotSubmission(loginHoneypot, loginMountedAtRef.current)) return;

    if (lockoutSecondsLeft > 0) {
      setLoginError(
        `Too many failed attempts. Please wait ${lockoutSecondsLeft}s before trying again.`
      );
      return;
    }

    const cleanEmail = emailInput.trim();
    const cleanPass = passwordInput;
    if (!cleanEmail || !cleanPass) {
      setLoginError("Please enter both Admin Email and Password.");
      return;
    }

    setIsSubmittingAuth(true);
    setLoginError(null);
    try {
      const result = await loginAdminWithServer(cleanEmail, cleanPass);
      if (result.ok) {
        setFailedAttempts(0);
        try {
          window.localStorage.removeItem(ADMIN_LOCKOUT_STORAGE_KEY);
        } catch {}
        if (result.settings) {
          setAdminSettings(result.settings);
          setCustomSecurityQuestion(result.settings.securityQuestion);
        }
        setLoginError(null);
        setLoginSuccessMessage(null);
        setPasswordInput("");
        lastActivityRef.current = Date.now();
        setIsAuthenticated(true);
        return;
      }

      if (result.needsSetup) {
        const refreshed = await syncAdminSettingsFromServer();
        setAdminSettings(refreshed);
        setLoginError(
          result.error || "Please complete first-run admin password setup."
        );
        return;
      }

      const nextFails = failedAttempts + 1;
      setFailedAttempts(nextFails);
      if (nextFails >= MAX_FAILED_LOGIN_ATTEMPTS) {
        const until = Date.now() + LOCKOUT_DURATION_MS;
        try {
          window.localStorage.setItem(ADMIN_LOCKOUT_STORAGE_KEY, String(until));
        } catch {}
        setLockoutSecondsLeft(60);
        setLoginError(
          "Maximum login attempts exceeded. Account locked for 60 seconds."
        );
      } else {
        setLoginError(result.error || "Invalid Email or Password.");
      }
    } finally {
      setIsSubmittingAuth(false);
    }
  };

  const handleVerifySecurityQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmittingAuth) return;
    const cleanAns = securityAnswerInput.trim();
    if (!cleanAns) {
      setForgotPasswordError("Please enter your security answer.");
      return;
    }

    setIsSubmittingAuth(true);
    setForgotPasswordError(null);
    try {
      const result = await verifyAdminRecoveryOnServer(cleanAns);
      if (result.ok && result.resetToken) {
        setRecoveryResetToken(result.resetToken);
        setIsSecurityQuestionVerified(true);
        setForgotPasswordError(null);
      } else {
        setForgotPasswordError(
          result.error || "Incorrect security answer. Please try again."
        );
      }
    } finally {
      setIsSubmittingAuth(false);
    }
  };

  const handleResetPasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmittingAuth) return;
    const cleanNew = resetNewPassword.trim();
    const cleanConfirm = resetConfirmPassword.trim();

    if (cleanNew.length < 8) {
      setForgotPasswordError(
        "Please enter a new password with at least 8 characters."
      );
      return;
    }
    if (cleanNew !== cleanConfirm) {
      setForgotPasswordError("New password and confirm password do not match.");
      return;
    }
    if (!recoveryResetToken) {
      setForgotPasswordError(
        "Verification session expired. Please verify your security question again."
      );
      setIsSecurityQuestionVerified(false);
      return;
    }

    setIsSubmittingAuth(true);
    setForgotPasswordError(null);
    try {
      const result = await resetAdminPasswordOnServer(
        recoveryResetToken,
        cleanNew
      );
      if (!result.ok) {
        setForgotPasswordError(
          result.error || "Unable to reset password. Please try again."
        );
        return;
      }
      if (result.settings) {
        setAdminSettings(result.settings);
        setEmailInput(result.settings.email);
      }
      setIsForgotPasswordOpen(false);
      setIsSecurityQuestionVerified(false);
      setRecoveryResetToken(null);
      setSecurityAnswerInput("");
      setResetNewPassword("");
      setResetConfirmPassword("");
      setPasswordInput("");
      setLoginError(null);
      setLoginSuccessMessage(
        "Password reset successfully! Enter your new password below to sign in."
      );
    } finally {
      setIsSubmittingAuth(false);
    }
  };

  const handleLogout = () => {
    setInMemoryFgaAdminToken(null);
    setRecoveryResetToken(null);
    setIsAuthenticated(false);
    setEmailInput("");
    setPasswordInput("");
    setSavedNotification(null);
    setEditingOrderId(null);
    if (isFirebaseAdmin) {
      void signOutAdmin().catch(() => {});
      setIsFirebaseAdmin(false);
      setFirebaseAdminEmail(null);
    }
  };

  // ==========================================================================
  // 2. INSTANT UNIQUE ID GENERATION (Clears Previous Customer Fields!)
  // ==========================================================================
  const handleGenerateFgaId = async () => {
    const newId = generateRandomFgaId(orders);
    setGeneratedFgaId(newId);
    setFgaIdInput(newId);

    // Explicitly clear previous customer Name, DOB, Phone, and Status so old data is NEVER reused
    setCustomerName("");
    setCustomerDob("");
    setCustomerPhone("");
    setSelectedStatus("Received at Delhi Desk");
    setDelayReasonInput("");
    setEditingOrderId(null);
    setSavedNotification(null);

    await copyToClipboard(newId, "generator-copy");
    showToast("ID Copied to Clipboard!", "success");

    setStatusFeedback({
      type: "success",
      message: `Generated Unique ID ${newId} (Copied to Clipboard). Now enter Customer Name, Date of Birth, and WhatsApp Number below.`,
    });
  };

  // ==========================================================================
  // 3. SAVE / UPDATE ORDER STATUS (Requires FGA ID + Name + DOB + Phone)
  // ==========================================================================
  const handleSaveStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    const normalizedId = normalizeFgaIdInput(fgaIdInput);
    const cleanName = customerName.trim();
    const cleanDob = customerDob.trim();
    const cleanPhone = customerPhone.trim();
    const cleanDelay =
      selectedStatus === "On Hold / Delay Reason" || delayReasonInput.trim()
        ? delayReasonInput.trim()
        : "";

    if (!isValidFgaIdFormat(normalizedId)) {
      setStatusFeedback({
        type: "error",
        message:
          "Please click 'Generate FGA Tracking ID' first or select an existing order to update.",
      });
      return;
    }

    if (!cleanName) {
      setStatusFeedback({
        type: "error",
        message: "Please enter the Customer Name.",
      });
      return;
    }

    if (!cleanDob) {
      setStatusFeedback({
        type: "error",
        message: "Please select the Customer's Date of Birth (DOB).",
      });
      return;
    }

    if (cleanPhone.replace(/[^0-9]/g, "").length < 8) {
      setStatusFeedback({
        type: "error",
        message: "Please enter a valid Customer WhatsApp Number.",
      });
      return;
    }

    if (selectedStatus === "On Hold / Delay Reason" && !cleanDelay) {
      setStatusFeedback({
        type: "error",
        message:
          "Please enter a Delay / On Hold Reason (e.g., Government Holiday, Sunday, Awaiting Document).",
      });
      return;
    }

    setIsSaving(true);
    setStatusFeedback(null);

    try {
      const isUpdatingExisting = orders.some(
        (o) => o.fgaId.toUpperCase() === normalizedId
      );

      const updated = await upsertFgaOrderRecord({
        fgaId: normalizedId,
        customerName: cleanName,
        customerDob: cleanDob,
        status: selectedStatus,
        delayReason: cleanDelay || undefined,
        customerPhone: cleanPhone,
      });

      setFgaIdInput(updated.fgaId);
      setEditingOrderId(updated.fgaId);

      // Update existing order in place without creating duplicates
      setOrders((prev) => {
        const existsIdx = prev.findIndex(
          (o) => o.fgaId.toUpperCase() === updated.fgaId.toUpperCase()
        );
        if (existsIdx >= 0) {
          const copy = [...prev];
          copy[existsIdx] = updated;
          return copy;
        }
        return [updated, ...prev];
      });

      const messageText = buildAdminWhatsAppStatusMessage(
        updated.customerName,
        updated.fgaId,
        updated.status,
        updated.delayReason
      );
      const whatsappUrl = buildCustomerWhatsAppNotifyUrl(
        updated.customerName,
        updated.fgaId,
        updated.status,
        updated.customerPhone,
        updated.delayReason
      );

      setSavedNotification({
        customerName: updated.customerName,
        fgaId: updated.fgaId,
        status: updated.status,
        delayReason: updated.delayReason,
        customerPhone: updated.customerPhone,
        whatsappUrl,
        messageText,
      });

      showToast(
        isUpdatingExisting
          ? `Order ${updated.fgaId} Updated!`
          : `Order ${updated.fgaId} Saved!`,
        "success"
      );

      setStatusFeedback({
        type: "success",
        message: isUpdatingExisting
          ? `Updated order ${updated.fgaId} for ${updated.customerName} (${updated.status}).`
          : `Saved new order ${updated.fgaId} for ${updated.customerName} (${updated.status}).`,
      });
    } catch (err: any) {
      setStatusFeedback({
        type: "error",
        message: err?.message || "Invalid FGA ID format.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleSelectExistingOrder = (order: FgaOrderRecord) => {
    setEditingOrderId(order.fgaId);
    setFgaIdInput(order.fgaId);
    setGeneratedFgaId(order.fgaId);
    setCustomerName(
      order.customerName === "Walk-in / Courier Client"
        ? ""
        : order.customerName
    );
    setCustomerDob(order.customerDob || "");
    setCustomerPhone(order.customerPhone || "");
    setSelectedStatus(order.status);
    setDelayReasonInput(order.delayReason || "");

    const messageText = buildAdminWhatsAppStatusMessage(
      order.customerName,
      order.fgaId,
      order.status,
      order.delayReason
    );
    const whatsappUrl = buildCustomerWhatsAppNotifyUrl(
      order.customerName,
      order.fgaId,
      order.status,
      order.customerPhone,
      order.delayReason
    );
    setSavedNotification({
      customerName: order.customerName,
      fgaId: order.fgaId,
      status: order.status,
      delayReason: order.delayReason,
      customerPhone: order.customerPhone,
      whatsappUrl,
      messageText,
    });
    setActiveTab("dashboard");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEditMode = () => {
    setEditingOrderId(null);
    setFgaIdInput("");
    setGeneratedFgaId("");
    setCustomerName("");
    setCustomerDob("");
    setCustomerPhone("");
    setSelectedStatus("Received at Delhi Desk");
    setDelayReasonInput("");
    setSavedNotification(null);
  };

  const handleConfirmDeleteOrder = async () => {
    if (!orderToDelete) return;
    const targetId = orderToDelete.fgaId;
    setOrderToDelete(null);

    await deleteFgaOrderRecord(targetId);
    setOrders((prev) =>
      prev.filter((o) => o.fgaId.toUpperCase() !== targetId.toUpperCase())
    );
    if (savedNotification?.fgaId === targetId) {
      setSavedNotification(null);
    }
    if (editingOrderId === targetId) {
      handleCancelEditMode();
    }
    showToast(`Deleted Order ${targetId}`, "success");
  };

  // ==========================================================================
  // 4. EXPORT ORDERS TO CSV HANDLER
  // ==========================================================================
  const handleExportCsvData = () => {
    const exportedCount = exportOrdersToCsvFile();
    if (exportedCount === 0) {
      showToast("No orders to export.", "warning");
      setStatusFeedback({
        type: "error",
        message: "No orders to export.",
      });
      return;
    }
    showToast("Orders exported successfully!", "success");
  };

  // ==========================================================================
  // 5. HOMEPAGE FIXED 6-COUNTRY GRID HANDLERS
  // ==========================================================================
  const handleCountrySlotChange = (slotIdx: number, newSlug: string) => {
    setSelectedSixSlugs((prev) => {
      const next = [...prev];
      next[slotIdx] = newSlug;
      return next;
    });
  };

  const handleSaveFixedCountries = (e: React.FormEvent) => {
    e.preventDefault();
    const saved = updateFixedCountrySlugs(selectedSixSlugs);
    setSelectedSixSlugs(saved);
    showToast("Saved 6 Fixed Attestation Countries!", "success");
  };

  const handleVisaCountrySlotChange = (slotIdx: number, newSlug: string) => {
    setSelectedSixVisaSlugs((prev) => {
      const next = [...prev];
      next[slotIdx] = newSlug;
      return next;
    });
  };

  const handleSaveFixedVisaCountries = (e: React.FormEvent) => {
    e.preventDefault();
    const saved = updateFixedVisaCountrySlugs(selectedSixVisaSlugs);
    setSelectedSixVisaSlugs(saved);
    showToast("Saved 6 Fixed Visa Checklist Countries!", "success");
  };

  // ==========================================================================
  // 6. SETTINGS TAB HANDLER (Change Password & Security Question)
  // ==========================================================================
  const handleSaveSettingsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsFeedback(null);

    const cleanNewPass = newPasswordInput.trim();
    const cleanConfirmPass = confirmNewPasswordInput.trim();
    const cleanQuestion = customSecurityQuestion.trim();
    const cleanAnswer = customSecurityAnswer.trim();

    if (cleanNewPass) {
      if (cleanNewPass.length < 8) {
        setSettingsFeedback({
          type: "error",
          message: "New password must be at least 8 characters long.",
        });
        return;
      }
      if (cleanNewPass !== cleanConfirmPass) {
        setSettingsFeedback({
          type: "error",
          message: "New password and confirmation password do not match.",
        });
        return;
      }
    }

    if (!cleanQuestion) {
      setSettingsFeedback({
        type: "error",
        message: "Security question cannot be empty.",
      });
      return;
    }

    const payload: {
      password?: string;
      securityQuestion?: string;
      securityAnswer?: string;
    } = {
      securityQuestion: cleanQuestion,
    };
    if (cleanNewPass) {
      payload.password = cleanNewPass;
    }
    if (cleanAnswer) {
      payload.securityAnswer = cleanAnswer;
    }

    const res = await saveAdminSecuritySettings(payload);
    if (!res.ok) {
      setSettingsFeedback({
        type: "error",
        message:
          res.error ||
          "Sign in with your Admin Email & Password to update server security settings.",
      });
      return;
    }

    if (res.settings) {
      setAdminSettings(res.settings);
      setCustomSecurityQuestion(res.settings.securityQuestion);
    }
    setNewPasswordInput("");
    setConfirmNewPasswordInput("");
    setCustomSecurityAnswer("");
    showToast("Admin Security Settings Saved!", "success");
    setSettingsFeedback({
      type: "success",
      message: "Admin security settings updated successfully.",
    });
  };

  const filteredOrders = orders.filter((o) => {
    if (!searchFilter.trim()) return true;
    const q = searchFilter.toLowerCase();
    return (
      o.fgaId.toLowerCase().includes(q) ||
      o.customerName.toLowerCase().includes(q) ||
      o.status.toLowerCase().includes(q) ||
      (o.customerDob || "").toLowerCase().includes(q) ||
      (o.delayReason || "").toLowerCase().includes(q) ||
      (o.customerPhone || "").toLowerCase().includes(q)
    );
  });

  const formatShortDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  // ==========================================================================
  // VIEW 1: SECURE ADMIN LOGIN & FORGOT PASSWORD SCREEN (/admin)
  // ==========================================================================
  if (!isAuthenticated) {
    const showFirstRunSetup = Boolean(adminSettings.needsSetup) && !isForgotPasswordOpen;
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full mx-auto bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
          <div className="bg-[#0B2545] px-6 py-7 text-white border-b border-slate-800">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold uppercase tracking-wider text-[#F3C969] mb-3">
              <Lock className="w-3.5 h-3.5 text-[#F3C969]" />
              <span>Protected Admin Portal</span>
            </div>
            <h1 className="text-2xl font-extrabold font-display tracking-tight text-white">
              {showFirstRunSetup
                ? "First-Time Admin Setup"
                : isForgotPasswordOpen
                ? "Reset Admin Password"
                : "Admin Portal Login"}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
              {showFirstRunSetup
                ? "Create a strong administrator password and recovery question before using the dashboard."
                : isForgotPasswordOpen
                ? "Answer your security recovery question to set a new admin password."
                : "Sign in with your administrator credentials to manage FGA Tracking IDs and customer updates."}
            </p>
          </div>

          {showFirstRunSetup ? (
            /* ONE-TIME FIRST-RUN ADMIN CREDENTIAL SETUP */
            <form
              onSubmit={handleFirstRunSetupSubmit}
              className="p-6 sm:p-7 space-y-4"
              noValidate
            >
              {setupError && (
                <div
                  role="alert"
                  className="p-3.5 rounded-xl bg-red-50 border border-red-200 flex items-center gap-2.5 text-xs sm:text-sm font-bold text-red-800"
                >
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>{setupError}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Administrator Email
                </label>
                <input
                  type="email"
                  value={adminSettings.email}
                  disabled
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-100 border border-slate-200 rounded-xl text-slate-600 font-semibold cursor-not-allowed"
                />
              </div>

              <div>
                <label
                  htmlFor="setup-admin-password"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                >
                  Create Admin Password (Min 8 Characters)
                </label>
                <input
                  id="setup-admin-password"
                  type="password"
                  value={setupPassword}
                  onChange={(e) => {
                    setSetupPassword(e.target.value);
                    if (setupError) setSetupError(null);
                  }}
                  placeholder="Enter a strong password"
                  autoComplete="new-password"
                  maxLength={64}
                  required
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="setup-confirm-password"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                >
                  Confirm Admin Password
                </label>
                <input
                  id="setup-confirm-password"
                  type="password"
                  value={setupConfirmPassword}
                  onChange={(e) => {
                    setSetupConfirmPassword(e.target.value);
                    if (setupError) setSetupError(null);
                  }}
                  placeholder="Re-enter your password"
                  autoComplete="new-password"
                  maxLength={64}
                  required
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="setup-security-question"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                >
                  Password Recovery Question
                </label>
                <input
                  id="setup-security-question"
                  type="text"
                  value={setupQuestion}
                  onChange={(e) => setSetupQuestion(e.target.value)}
                  placeholder="e.g. What is your favorite city?"
                  maxLength={150}
                  required
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="setup-security-answer"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                >
                  Private Recovery Answer
                </label>
                <input
                  id="setup-security-answer"
                  type="text"
                  value={setupAnswer}
                  onChange={(e) => {
                    setSetupAnswer(e.target.value);
                    if (setupError) setSetupError(null);
                  }}
                  placeholder="Enter a private recovery answer"
                  maxLength={80}
                  required
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:bg-white"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmittingAuth}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0B2545] hover:bg-[#0F766E] disabled:bg-slate-400 text-white text-sm font-bold shadow-sm transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-[#F3C969]" />
                <span>
                  {isSubmittingAuth
                    ? "Securing Admin Portal..."
                    : "Save Password & Open Dashboard"}
                </span>
              </button>

              <div className="relative flex items-center py-0.5">
                <div className="flex-grow border-t border-slate-200" />
                <span className="mx-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Or Firebase Cloud Admin
                </span>
                <div className="flex-grow border-t border-slate-200" />
              </div>

              <button
                type="button"
                onClick={() => void handleGoogleAdminSignIn()}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 text-[#0B2545] text-xs sm:text-sm font-extrabold transition-colors cursor-pointer"
              >
                <Cloud className="w-4 h-4 text-[#0F766E]" />
                <span>Sign In with Google Admin (Firestore Sync)</span>
              </button>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <button
                  type="button"
                  onClick={() => executeSmartBackNavigation("/admin", onNavigate)}
                  className="hover:text-[#0B2545] font-semibold transition-colors cursor-pointer"
                >
                  ← Back
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("/track-document")}
                  className="text-[#0F766E] hover:underline font-semibold cursor-pointer"
                >
                  Customer Tracking (/track) →
                </button>
              </div>
            </form>
          ) : !isForgotPasswordOpen ? (
            /* STANDARD LOGIN FORM */
            <form
              onSubmit={handleLoginSubmit}
              className="p-6 sm:p-7 space-y-5"
              noValidate
            >
              {/* Invisible Honeypot */}
              <input
                type="text"
                name="website_url"
                value={loginHoneypot}
                onChange={(e) => setLoginHoneypot(e.target.value)}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              {loginError && (
                <div
                  role="alert"
                  className="p-3.5 rounded-xl bg-red-50 border border-red-200 flex items-center gap-2.5 text-xs sm:text-sm font-bold text-red-800"
                >
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              {loginSuccessMessage && (
                <div
                  role="status"
                  className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-2.5 text-xs sm:text-sm font-bold text-emerald-900"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{loginSuccessMessage}</span>
                </div>
              )}

              <div>
                <label
                  htmlFor="admin-email-input"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                >
                  Admin Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    id="admin-email-input"
                    type="email"
                    value={emailInput}
                    onChange={(e) => {
                      setEmailInput(e.target.value);
                      if (loginError) setLoginError(null);
                    }}
                    placeholder="info@fatimaglobalattestation.com"
                    autoComplete="username"
                    maxLength={80}
                    required
                    disabled={lockoutSecondsLeft > 0 || isSubmittingAuth}
                    className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:bg-white disabled:opacity-60 transition-all"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="admin-password-input"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setIsForgotPasswordOpen(true);
                      setForgotPasswordError(null);
                      setLoginError(null);
                    }}
                    className="text-xs font-bold text-[#0F766E] hover:text-[#0B2545] underline cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    id="admin-password-input"
                    type="password"
                    value={passwordInput}
                    onChange={(e) => {
                      setPasswordInput(e.target.value);
                      if (loginError) setLoginError(null);
                    }}
                    placeholder="Enter Admin Password"
                    autoComplete="current-password"
                    maxLength={64}
                    required
                    disabled={lockoutSecondsLeft > 0 || isSubmittingAuth}
                    className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:bg-white disabled:opacity-60 transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={lockoutSecondsLeft > 0 || isSubmittingAuth}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0B2545] hover:bg-[#0F766E] disabled:bg-slate-400 text-white text-sm font-bold shadow-sm transition-colors cursor-pointer"
              >
                <Lock className="w-4 h-4 text-[#F3C969]" />
                <span>
                  {lockoutSecondsLeft > 0
                    ? `Locked (${lockoutSecondsLeft}s)`
                    : isSubmittingAuth
                    ? "Verifying..."
                    : "Login to Admin Dashboard"}
                </span>
              </button>

              <div className="relative flex items-center py-0.5">
                <div className="flex-grow border-t border-slate-200" />
                <span className="mx-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Or Firebase Cloud Admin
                </span>
                <div className="flex-grow border-t border-slate-200" />
              </div>

              <button
                type="button"
                onClick={() => void handleGoogleAdminSignIn()}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 text-[#0B2545] text-xs sm:text-sm font-extrabold transition-colors cursor-pointer"
              >
                <Cloud className="w-4 h-4 text-[#0F766E]" />
                <span>Sign In with Google Admin (Firestore Sync)</span>
              </button>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <button
                  type="button"
                  onClick={() => executeSmartBackNavigation("/admin", onNavigate)}
                  className="hover:text-[#0B2545] font-semibold transition-colors cursor-pointer"
                >
                  ← Back
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("/track-document")}
                  className="text-[#0F766E] hover:underline font-semibold cursor-pointer"
                >
                  Customer Tracking (/track) →
                </button>
              </div>
            </form>
          ) : (
            /* FORGOT PASSWORD SECURITY QUESTION & RESET FLOW */
            <div className="p-6 sm:p-7 space-y-5">
              {forgotPasswordError && (
                <div
                  role="alert"
                  className="p-3.5 rounded-xl bg-red-50 border border-red-200 flex items-center gap-2.5 text-xs font-bold text-red-800"
                >
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>{forgotPasswordError}</span>
                </div>
              )}

              {!isSecurityQuestionVerified ? (
                <form
                  onSubmit={handleVerifySecurityQuestion}
                  className="space-y-4"
                >
                  <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-950 space-y-1">
                    <span className="font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
                      <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>Security Question Verification</span>
                    </span>
                    <p className="text-sm font-extrabold text-[#0B2545] pt-0.5">
                      {adminSettings.securityQuestion}
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="security-answer-input"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Your Answer
                    </label>
                    <input
                      id="security-answer-input"
                      type="text"
                      value={securityAnswerInput}
                      onChange={(e) => {
                        setSecurityAnswerInput(e.target.value);
                        if (forgotPasswordError) setForgotPasswordError(null);
                      }}
                      placeholder="Enter your answer"
                      maxLength={60}
                      required
                      disabled={isSubmittingAuth}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:bg-white disabled:opacity-60"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmittingAuth}
                    className="w-full py-3 px-5 rounded-xl bg-[#0F766E] hover:bg-[#0B2545] disabled:bg-slate-400 text-white text-sm font-bold transition-colors cursor-pointer"
                  >
                    {isSubmittingAuth ? "Verifying..." : "Verify Answer"}
                  </button>
                </form>
              ) : (
                <form
                  onSubmit={handleResetPasswordSubmit}
                  className="space-y-4"
                >
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs font-bold text-emerald-900 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>
                      Security answer verified! Enter your new password below.
                    </span>
                  </div>

                  <div>
                    <label
                      htmlFor="reset-new-password"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      New Password
                    </label>
                    <input
                      id="reset-new-password"
                      type="password"
                      value={resetNewPassword}
                      onChange={(e) => setResetNewPassword(e.target.value)}
                      placeholder="Enter new password (min 8 characters)"
                      maxLength={64}
                      required
                      disabled={isSubmittingAuth}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:bg-white disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="reset-confirm-password"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Confirm New Password
                    </label>
                    <input
                      id="reset-confirm-password"
                      type="password"
                      value={resetConfirmPassword}
                      onChange={(e) => setResetConfirmPassword(e.target.value)}
                      placeholder="Confirm new password"
                      maxLength={64}
                      required
                      disabled={isSubmittingAuth}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:bg-white disabled:opacity-60"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmittingAuth}
                    className="w-full py-3 px-5 rounded-xl bg-[#0B2545] hover:bg-[#0F766E] disabled:bg-slate-400 text-white text-sm font-bold transition-colors cursor-pointer"
                  >
                    {isSubmittingAuth ? "Saving..." : "Save New Password"}
                  </button>
                </form>
              )}

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setIsForgotPasswordOpen(false);
                    setIsSecurityQuestionVerified(false);
                    setRecoveryResetToken(null);
                    setForgotPasswordError(null);
                  }}
                  className="text-slate-600 hover:text-[#0B2545] font-bold cursor-pointer"
                >
                  ← Back to Login
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ==========================================================================
  // VIEW 2: CLEAN, PROFESSIONAL ADMIN DASHBOARD
  // ==========================================================================
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pb-20">
      {/* Floating Toast Notification */}
      {toastNotification && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed top-20 right-4 sm:right-6 z-50 px-4 py-3 rounded-xl shadow-xl flex items-center gap-2.5 text-xs sm:text-sm font-extrabold border-2 ${
            toastNotification.variant === "warning"
              ? "bg-amber-950 text-white border-amber-400"
              : "bg-[#0B2545] text-white border-[#F3C969]"
          }`}
        >
          {toastNotification.variant === "warning" ? (
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0" />
          )}
          <span>{toastNotification.message}</span>
        </div>
      )}

      {/* DELETE WARNING CONFIRMATION POPUP MODAL */}
      {orderToDelete && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-order-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
        >
          <div className="max-w-md w-full bg-white rounded-2xl border-2 border-red-200 shadow-2xl overflow-hidden p-6 space-y-5">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3
                  id="delete-order-modal-title"
                  className="text-base sm:text-lg font-extrabold text-slate-900 font-display"
                >
                  Confirm Permanent Deletion
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-red-800 leading-relaxed">
                  Warning: This action will permanently delete this order. Are you sure?
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-semibold">FGA ID:</span>
                <span className="font-mono font-extrabold text-[#0B2545]">
                  {orderToDelete.fgaId}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-semibold">Customer:</span>
                <span className="font-bold text-slate-900">
                  {orderToDelete.customerName}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-semibold">Status:</span>
                <span className="font-semibold text-[#0F766E]">
                  {orderToDelete.status}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={() => setOrderToDelete(null)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDeleteOrder}
                className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer"
              >
                Yes, Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Top Executive Header */}
      <header className="bg-[#0B2545] text-white border-b border-slate-800 py-5 sm:py-7">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F3C969]">
              <ShieldCheck className="w-4 h-4 text-teal-300" />
              <span>Fatima Global Attestation · Admin Control Panel</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight text-white">
              Order &amp; Status Management
            </h1>
          </div>

          {/* Streamlined Navigation Tabs */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab("dashboard")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                activeTab === "dashboard"
                  ? "bg-[#F3C969] text-[#0B2545] shadow-xs"
                  : "bg-white/10 hover:bg-white/20 text-white border border-white/15"
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Orders Dashboard</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("leads")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                activeTab === "leads"
                  ? "bg-[#F3C969] text-[#0B2545] shadow-xs"
                  : "bg-white/10 hover:bg-white/20 text-white border border-white/15"
              }`}
            >
              <Inbox className="w-3.5 h-3.5" />
              <span>Quote Leads</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate("/blog-manage")}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#F3C969]" />
              <span>Blog CMS</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("homepage")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                activeTab === "homepage"
                  ? "bg-[#F3C969] text-[#0B2545] shadow-xs"
                  : "bg-white/10 hover:bg-white/20 text-white border border-white/15"
              }`}
            >
              <Globe2 className="w-3.5 h-3.5" />
              <span>Homepage</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("deployment")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                activeTab === "deployment"
                  ? "bg-[#F3C969] text-[#0B2545] shadow-xs"
                  : "bg-white/10 hover:bg-white/20 text-white border border-white/15"
              }`}
            >
              <Rocket className="w-3.5 h-3.5" />
              <span>Live Config</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("settings")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                activeTab === "settings"
                  ? "bg-[#F3C969] text-[#0B2545] shadow-xs"
                  : "bg-white/10 hover:bg-white/20 text-white border border-white/15"
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Settings</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate("/track-document")}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#F3C969]" />
              <span>/track</span>
            </button>

            <button
              type="button"
              onClick={() => {
                void signOutAdmin().catch(() => {});
                handleLogout();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-red-500/20 hover:bg-red-500/30 border border-red-400/30 text-red-100 text-xs font-bold transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 space-y-6">
        {/* Firebase Cloud Database Sync Bar */}
        <div
          className={`rounded-2xl border px-4 py-3 flex flex-wrap items-center justify-between gap-3 ${
            isFirebaseAdmin
              ? "bg-emerald-50/90 border-emerald-200 text-emerald-950"
              : "bg-amber-50/90 border-amber-200 text-amber-950"
          }`}
        >
          <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold">
            <Cloud
              className={`w-4 h-4 shrink-0 ${
                isFirebaseAdmin ? "text-emerald-700" : "text-amber-700"
              }`}
            />
            {isFirebaseAdmin ? (
              <span>
                <strong>Firebase Cloud Database Active</strong> ({firebaseAdminEmail}) — Tracking Orders, Quote Leads &amp; Blog CMS are permanently synced.
              </span>
            ) : (
              <span>
                <strong>Connect Google Admin</strong> to sync Tracking Orders permanently to Firestore and view saved Quote Form Leads.
              </span>
            )}
          </div>
          {!isFirebaseAdmin && (
            <button
              type="button"
              onClick={() => void handleGoogleAdminSignIn()}
              className="px-3.5 py-1.5 rounded-lg bg-[#0B2545] hover:bg-[#13335d] text-white text-xs font-extrabold cursor-pointer shrink-0"
            >
              Connect Google Admin
            </button>
          )}
        </div>

        {activeTab === "leads" ? (
          <AdminQuoteLeadsPanel
            isFirebaseAdminSignedIn={isFirebaseAdmin}
            onRequestGoogleSignIn={handleGoogleAdminSignIn}
            onToast={showToast}
          />
        ) : activeTab === "deployment" ? (
          <LiveDeploymentReadinessPanel />
        ) : activeTab === "homepage" ? (
          /* ==================================================================
             TAB 2: STATIC SERVICE DESK MESSAGES & FIXED 6-COUNTRY GRID
             ================================================================== */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Permanent Static Service Desk Messages (Saudi Claim & Translation Desk) */}
            <div className="lg:col-span-5 space-y-6">
              {/* Permanent Static Service Desk Messages (Saudi Claim & Translation Desk) */}
              <section className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                <div className="bg-[#0B2545] text-white px-5 py-4 border-b border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#F3C969] block">
                      100% Static · No Auto-Rotation
                    </span>
                    <h2 className="text-base sm:text-lg font-extrabold font-display">
                      Saudi Claim &amp; Translation Desk Static Banner
                    </h2>
                  </div>
                  <ShieldCheck className="w-5 h-5 text-teal-300 shrink-0" />
                </div>

                <form
                  onSubmit={handleSaveStaticServiceMessages}
                  className="p-5 sm:p-6 space-y-4"
                >
                  <div>
                    <label
                      htmlFor="saudi-claim-body-input"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1"
                    >
                      {staticServiceMessages.saudiClaimTitle} — Message
                    </label>
                    <textarea
                      id="saudi-claim-body-input"
                      rows={3}
                      value={staticServiceMessages.saudiClaimBody}
                      onChange={(e) =>
                        setStaticServiceMessages((prev) => ({
                          ...prev,
                          saudiClaimBody: e.target.value,
                        }))
                      }
                      className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="translation-desk-body-input"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1"
                    >
                      {staticServiceMessages.translationTitle} — Message
                    </label>
                    <textarea
                      id="translation-desk-body-input"
                      rows={3}
                      value={staticServiceMessages.translationBody}
                      onChange={(e) =>
                        setStaticServiceMessages((prev) => ({
                          ...prev,
                          translationBody: e.target.value,
                        }))
                      }
                      className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:bg-white"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <button
                      type="submit"
                      className="flex-1 py-2.5 px-4 rounded-xl bg-[#0F766E] hover:bg-[#0B2545] text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      Save Static Messages
                    </button>
                    <button
                      type="button"
                      onClick={handleResetStaticServiceMessages}
                      className="py-2.5 px-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
                    >
                      Reset Default
                    </button>
                  </div>
                </form>
              </section>
            </div>

            {/* Fixed 6-Country Homepage Grids Selector (Attestation + Visa Checklists) */}
            <div className="lg:col-span-7 space-y-6">
              {/* 1. 6 Fixed Attestation & Apostille Countries */}
              <section className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                <div className="bg-[#0B2545] text-white px-5 py-4 border-b border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#F3C969] block">
                      Homepage Attestation Country Grid Control
                    </span>
                    <h2 className="text-base sm:text-lg font-extrabold font-display">
                      Select 6 Fixed Attestation &amp; Apostille Countries
                    </h2>
                  </div>
                  <Globe2 className="w-5 h-5 text-teal-300 shrink-0" />
                </div>

                <form
                  onSubmit={handleSaveFixedCountries}
                  className="p-5 sm:p-6 space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[0, 1, 2, 3, 4, 5].map((slotIdx) => (
                      <div key={slotIdx}>
                        <label
                          htmlFor={`country-slot-${slotIdx}`}
                          className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                        >
                          Attestation Country #{slotIdx + 1}
                        </label>
                        <select
                          id={`country-slot-${slotIdx}`}
                          value={selectedSixSlugs[slotIdx] || ""}
                          onChange={(e) =>
                            handleCountrySlotChange(slotIdx, e.target.value)
                          }
                          className="w-full px-3.5 py-2.5 text-sm font-bold bg-slate-50 border border-slate-300 rounded-xl text-[#0B2545] focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:bg-white"
                        >
                          <optgroup label="— Priority Featured Countries —">
                            {PRIORITY_12_COUNTRIES.map((c) => (
                              <option key={`pri-${c.slug}`} value={c.slug}>
                                {c.name} ({c.isApostilleMember ? "Apostille" : "Embassy"})
                              </option>
                            ))}
                          </optgroup>
                          <optgroup label="— All 120+ Countries —">
                            {COUNTRY_DIRECTORY.map((c) => (
                              <option key={`all-${c.slug}`} value={c.slug}>
                                {c.name} ({c.isoCode})
                              </option>
                            ))}
                          </optgroup>
                        </select>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-2">
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-xl bg-[#0F766E] hover:bg-[#0B2545] text-white text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer"
                    >
                      Save 6 Fixed Attestation Countries
                    </button>
                  </div>
                </form>
              </section>

              {/* 2. 6 Fixed Visa Checklists (Student & Work Visa Document Guides) Countries */}
              <section className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                <div className="bg-[#0B2545] text-white px-5 py-4 border-b border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#F3C969] block">
                      Homepage Visa Checklists Grid Control (Fixed · No Auto-Rotation)
                    </span>
                    <h2 className="text-base sm:text-lg font-extrabold font-display">
                      Select 6 Fixed Visa Checklist Countries (Student &amp; Work Guides)
                    </h2>
                  </div>
                  <Globe2 className="w-5 h-5 text-teal-300 shrink-0" />
                </div>

                <form
                  onSubmit={handleSaveFixedVisaCountries}
                  className="p-5 sm:p-6 space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[0, 1, 2, 3, 4, 5].map((slotIdx) => (
                      <div key={slotIdx}>
                        <label
                          htmlFor={`visa-country-slot-${slotIdx}`}
                          className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                        >
                          Visa Checklist Country #{slotIdx + 1}
                        </label>
                        <select
                          id={`visa-country-slot-${slotIdx}`}
                          value={selectedSixVisaSlugs[slotIdx] || ""}
                          onChange={(e) =>
                            handleVisaCountrySlotChange(slotIdx, e.target.value)
                          }
                          className="w-full px-3.5 py-2.5 text-sm font-bold bg-slate-50 border border-slate-300 rounded-xl text-[#0B2545] focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:bg-white"
                        >
                          {VISA_CHECKLIST_COUNTRIES.map((c) => (
                            <option
                              key={`visa-${c.countrySlug}`}
                              value={c.countrySlug}
                            >
                              {c.countryName} ({c.isHagueMember ? "Apostille" : "Embassy"})
                            </option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveTab("dashboard")}
                      className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      ← Back to Orders
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-xl bg-[#0F766E] hover:bg-[#0B2545] text-white text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer"
                    >
                      Save 6 Fixed Visa Checklist Countries
                    </button>
                  </div>
                </form>
              </section>
            </div>
          </div>
        ) : activeTab === "settings" ? (
          /* ==================================================================
             TAB 3: ADMIN SECURITY & SETTINGS
             ================================================================== */
          <div className="max-w-2xl mx-auto space-y-6">
            <section className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
              <div className="bg-[#0B2545] text-white px-6 py-5 border-b border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#F3C969] block">
                    Admin Security &amp; Recovery
                  </span>
                  <h2 className="text-lg sm:text-xl font-extrabold font-display">
                    Change Password &amp; Security Question
                  </h2>
                </div>
                <Settings className="w-5 h-5 text-teal-300 shrink-0" />
              </div>

              <form
                onSubmit={handleSaveSettingsSubmit}
                className="p-6 space-y-5"
              >
                {settingsFeedback && (
                  <div
                    role="status"
                    className={`p-4 rounded-xl border text-xs sm:text-sm font-bold flex items-center gap-2.5 ${
                      settingsFeedback.type === "success"
                        ? "bg-emerald-50 border-emerald-200 text-emerald-950"
                        : "bg-red-50 border-red-200 text-red-900"
                    }`}
                  >
                    {settingsFeedback.type === "success" ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                    )}
                    <span>{settingsFeedback.message}</span>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Admin Email
                  </label>
                  <input
                    type="email"
                    value={adminSettings.email}
                    disabled
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-100 border border-slate-200 rounded-xl text-slate-600 font-semibold cursor-not-allowed"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                  <div>
                    <label
                      htmlFor="settings-new-password"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      New Password
                    </label>
                    <input
                      id="settings-new-password"
                      type="password"
                      value={newPasswordInput}
                      onChange={(e) => setNewPasswordInput(e.target.value)}
                      placeholder="Leave blank to keep current"
                      maxLength={64}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="settings-confirm-password"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Confirm New Password
                    </label>
                    <input
                      id="settings-confirm-password"
                      type="password"
                      value={confirmNewPasswordInput}
                      onChange={(e) =>
                        setConfirmNewPasswordInput(e.target.value)
                      }
                      placeholder="Confirm new password"
                      maxLength={64}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="space-y-4 pt-2 border-t border-slate-100">
                  <div>
                    <label
                      htmlFor="settings-sec-question"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Forgot Password Security Question
                    </label>
                    <input
                      id="settings-sec-question"
                      type="text"
                      value={customSecurityQuestion}
                      onChange={(e) =>
                        setCustomSecurityQuestion(e.target.value)
                      }
                      placeholder="What is your favorite city?"
                      maxLength={150}
                      required
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="settings-sec-answer"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      New Security Question Answer (Optional)
                    </label>
                    <input
                      id="settings-sec-answer"
                      type="text"
                      value={customSecurityAnswer}
                      onChange={(e) => setCustomSecurityAnswer(e.target.value)}
                      placeholder="Leave blank to keep existing answer"
                      maxLength={80}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      clearLocalFgaOrdersCache();
                      showToast("Local Browser Cache Cleared!", "success");
                    }}
                    className="px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-950 text-xs font-bold transition-colors cursor-pointer"
                  >
                    Clear Local Browser Cache
                  </button>

                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-[#0B2545] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer"
                  >
                    Save Security Settings
                  </button>
                </div>
              </form>
            </section>
          </div>
        ) : (
          /* ==================================================================
             TAB 1: STREAMLINED ORDERS DASHBOARD
             ================================================================== */
          <>
            {/* Status Feedback Banner */}
            {statusFeedback && (
              <div
                role="status"
                className={`rounded-2xl p-4 border flex items-center justify-between gap-3 text-xs sm:text-sm font-semibold shadow-2xs ${
                  statusFeedback.type === "success"
                    ? "bg-emerald-50 border-emerald-200 text-emerald-950"
                    : "bg-red-50 border-red-200 text-red-900"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {statusFeedback.type === "success" ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                  )}
                  <span>{statusFeedback.message}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setStatusFeedback(null)}
                  className="text-xs underline font-bold shrink-0 cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            )}

            {/* Top 2-Column Grid: 1. Generate Unique FGA ID | 2. Update Order Status */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* ==============================================================
                  CARD 1: INSTANT UNIQUE FGA ID GENERATOR
                 ============================================================== */}
              <section className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                <div className="bg-slate-900 text-white px-5 py-4 border-b border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#F3C969] block">
                      Step 1 · Unique ID Generator
                    </span>
                    <h2 className="text-base sm:text-lg font-extrabold font-display">
                      Generate FGA Tracking ID
                    </h2>
                  </div>
                  <Sparkles className="w-5 h-5 text-teal-400 shrink-0" />
                </div>

                <div className="p-5 space-y-4">
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Generates a 100% unique FGA Tracking ID, copies it to clipboard, and resets the customer form for a fresh entry.
                  </p>

                  <button
                    type="button"
                    onClick={handleGenerateFgaId}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#0F766E] hover:bg-[#0B2545] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-[#F3C969]" />
                    <span>Generate FGA Tracking ID</span>
                  </button>

                  {/* Generated ID Display Box with Copy Button */}
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                      Generated FGA Tracking ID
                    </span>
                    <div className="flex items-center justify-between gap-2 bg-white border border-slate-300 rounded-xl px-3.5 py-2.5">
                      <span className="font-mono text-sm sm:text-base font-extrabold text-[#0B2545] tracking-wider select-all">
                        {generatedFgaId || fgaIdInput || "Not Generated Yet"}
                      </span>
                      <button
                        type="button"
                        disabled={!generatedFgaId && !fgaIdInput}
                        onClick={async () => {
                          await copyToClipboard(
                            generatedFgaId || fgaIdInput,
                            "generator-copy"
                          );
                          showToast("ID Copied to Clipboard!", "success");
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B2545] hover:bg-slate-800 disabled:opacity-40 text-white text-xs font-bold transition-colors cursor-pointer shrink-0"
                      >
                        {copiedId === "generator-copy" ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-[#F3C969]" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </section>

              {/* ==============================================================
                  CARD 2: CLEAN, PROFESSIONAL ORDER STATUS FORM (NON-EDITABLE ID + DOB)
                 ============================================================== */}
              <section className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                <div className="bg-[#0B2545] text-white px-5 py-4 border-b border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#F3C969] block">
                      Step 2 · Customer Details &amp; Workflow Status
                    </span>
                    <h2 className="text-base sm:text-lg font-extrabold font-display">
                      {editingOrderId
                        ? `Update Existing Order: ${editingOrderId}`
                        : "Update Order Status"}
                    </h2>
                  </div>
                  {editingOrderId ? (
                    <button
                      type="button"
                      onClick={handleCancelEditMode}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-bold text-white cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>New Order</span>
                    </button>
                  ) : (
                    <WhatsAppIcon className="w-5 h-5 text-[#25D366] shrink-0" />
                  )}
                </div>

                <form
                  onSubmit={handleSaveStatus}
                  className="p-5 sm:p-6 space-y-5"
                  autoComplete="off"
                  noValidate
                >
                  {editingOrderId && (
                    <div className="rounded-xl bg-teal-50 border border-teal-200 px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs text-teal-950">
                      <span className="font-bold flex items-center gap-1.5">
                        <Edit3 className="w-3.5 h-3.5 text-[#0F766E]" />
                        <span>
                          Editing Order{" "}
                          <strong className="font-mono">{editingOrderId}</strong>
                        </span>
                      </span>
                      <button
                        type="button"
                        onClick={handleCancelEditMode}
                        className="text-[#0F766E] hover:underline font-bold shrink-0 cursor-pointer"
                      >
                        Cancel Edit
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Non-Editable (Read-Only) FGA ID Field */}
                    <div>
                      <label
                        htmlFor="order-fga-id"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        FGA Tracking ID * (Auto-Generated / Locked)
                      </label>
                      <div className="relative flex items-center">
                        <FileCode2
                          className={`w-4 h-4 absolute left-3.5 ${
                            isFgaIdReady ? "text-[#0F766E]" : "text-slate-400"
                          }`}
                        />
                        <input
                          id="order-fga-id"
                          type="text"
                          value={fgaIdInput}
                          readOnly
                          tabIndex={-1}
                          placeholder="Click 'Generate FGA Tracking ID'"
                          className={`w-full pl-10 pr-24 py-2.5 text-sm font-mono font-extrabold uppercase border rounded-xl select-all cursor-default focus:outline-none ${
                            isFgaIdReady
                              ? "border-[#0F766E] bg-teal-50/40 text-[#0B2545]"
                              : "border-slate-300 bg-slate-100 text-slate-500"
                          }`}
                        />
                        {isFgaIdReady ? (
                          <span className="absolute right-3 inline-flex items-center gap-1 text-[11px] font-bold text-[#0F766E]">
                            <CheckCircle2 className="w-4 h-4 text-[#0F766E]" />
                            <span>Locked</span>
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={handleGenerateFgaId}
                            className="absolute right-2 px-2.5 py-1 rounded-lg bg-[#0F766E] hover:bg-[#0B2545] text-white text-[11px] font-bold transition-colors cursor-pointer"
                          >
                            Generate
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Customer Name (Manual Entry Required) */}
                    <div>
                      <label
                        htmlFor="order-customer-name"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Customer Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                        <input
                          id="order-customer-name"
                          type="text"
                          name="fga_custom_client_name_off"
                          autoComplete="off"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="Enter Customer Full Name"
                          maxLength={80}
                          required
                          className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:bg-white"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Customer Date of Birth (DOB) - Required */}
                    <div>
                      <label
                        htmlFor="order-customer-dob"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Date of Birth (DOB) *
                      </label>
                      <div className="relative">
                        <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                        <input
                          id="order-customer-dob"
                          type="date"
                          name="fga_custom_client_dob_off"
                          autoComplete="off"
                          value={customerDob}
                          onChange={(e) => setCustomerDob(e.target.value)}
                          required
                          className="w-full pl-10 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:bg-white"
                        />
                      </div>
                    </div>

                    {/* Customer WhatsApp Number - Required */}
                    <div>
                      <label
                        htmlFor="order-customer-phone"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        WhatsApp Number *
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                        <input
                          id="order-customer-phone"
                          type="tel"
                          name="fga_custom_client_phone_off"
                          autoComplete="off"
                          value={customerPhone}
                          maxLength={16}
                          onChange={(e) =>
                            setCustomerPhone(
                              e.target.value
                                .replace(/[^0-9+]/g, "")
                                .slice(0, 16)
                            )
                          }
                          placeholder="e.g. 919876543210"
                          required
                          className="w-full pl-10 pr-3.5 py-2.5 text-sm font-mono bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:bg-white"
                        />
                      </div>
                    </div>

                    {/* Workflow Status Dropdown */}
                    <div>
                      <label
                        htmlFor="order-status-select"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Workflow Status *
                      </label>
                      <select
                        id="order-status-select"
                        value={selectedStatus}
                        onChange={(e) => {
                          const nextVal = e.target.value as FgaWorkflowStatus;
                          setSelectedStatus(nextVal);
                          if (nextVal !== "On Hold / Delay Reason") {
                            setDelayReasonInput("");
                          }
                        }}
                        className="w-full px-3.5 py-2.5 text-sm font-bold bg-slate-50 border border-slate-300 rounded-xl text-[#0B2545] focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:bg-white"
                      >
                        {FGA_STATUS_DROPDOWN_GROUPS.map((group) => (
                          <optgroup
                            key={group.groupLabel}
                            label={`— ${group.groupLabel} —`}
                          >
                            {group.options.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Conditional On Hold / Delay Reason Input Box */}
                  {selectedStatus === "On Hold / Delay Reason" && (
                    <div className="rounded-2xl bg-amber-50/90 border-2 border-amber-300 p-4 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor="delay-reason-input"
                          className="text-xs font-extrabold uppercase tracking-wider text-amber-950 flex items-center gap-1.5"
                        >
                          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                          <span>Enter On Hold / Delay Reason *</span>
                        </label>
                        <span className="text-[11px] font-semibold text-amber-800">
                          Displayed on /track
                        </span>
                      </div>

                      <input
                        id="delay-reason-input"
                        type="text"
                        value={delayReasonInput}
                        onChange={(e) => setDelayReasonInput(e.target.value)}
                        placeholder="e.g., Government Holiday, Sunday, Awaiting Document"
                        maxLength={200}
                        required
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-amber-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />

                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-bold text-amber-900 mr-1">
                          Quick Select:
                        </span>
                        {QUICK_DELAY_REASONS.map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setDelayReasonInput(preset)}
                            className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                              delayReasonInput === preset
                                ? "bg-amber-900 text-white border-amber-900"
                                : "bg-white hover:bg-amber-100 text-amber-950 border-amber-300"
                            }`}
                          >
                            {preset}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Save Status Button (Enabled only when FGA ID + Name + DOB + WhatsApp Phone are filled) */}
                  <button
                    type="submit"
                    disabled={isSaving || !isFormCompleteForSave}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0B2545] hover:bg-[#0F766E] disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed text-white text-sm font-bold shadow-sm transition-colors cursor-pointer"
                  >
                    {isSaving ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin text-teal-300" />
                        <span>Saving Order...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-[#F3C969]" />
                        <span>
                          {editingOrderId
                            ? `Save Updated Status (${editingOrderId})`
                            : "Save Status"}
                        </span>
                      </>
                    )}
                  </button>

                  {/* Notify Customer on WhatsApp Box */}
                  {savedNotification && (
                    <div className="rounded-2xl bg-emerald-50/90 border-2 border-[#25D366] p-4 sm:p-5 space-y-3.5 shadow-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-950 flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>Order Saved — Send WhatsApp Update</span>
                        </span>
                        <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-md bg-white border border-emerald-200 text-[#0B2545]">
                          {savedNotification.fgaId} → {savedNotification.status}
                        </span>
                      </div>

                      <div className="p-3 rounded-xl bg-white border border-emerald-200 text-xs sm:text-sm font-medium text-slate-800 font-mono break-words">
                        &ldquo;{savedNotification.messageText}&rdquo;
                      </div>

                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                        <a
                          href={savedNotification.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-extrabold shadow-md transition-colors cursor-pointer"
                        >
                          <WhatsAppIcon className="w-4 h-4 sm:w-5 sm:h-5 text-white shrink-0" />
                          <span>Notify Customer on WhatsApp</span>
                          <ArrowRight className="w-4 h-4 shrink-0" />
                        </a>

                        <button
                          type="button"
                          onClick={() =>
                            onNavigate(
                              `/track?id=${encodeURIComponent(
                                savedNotification.fgaId
                              )}`
                            )
                          }
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-3.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-[#0B2545] text-xs font-bold transition-colors cursor-pointer shrink-0"
                        >
                          <ExternalLink className="w-3.5 h-3.5 text-[#0F766E]" />
                          <span>Preview on /track</span>
                        </button>
                      </div>
                    </div>
                  )}
                </form>
              </section>
            </div>

            {/* ================================================================
                SAVED FGA TRACKING ORDERS + PROMINENT "EXPORT ORDERS TO CSV" BUTTON
               ================================================================ */}
            <section className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
              <div className="p-5 sm:p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-extrabold text-[#0B2545] font-display">
                    Saved FGA Tracking Orders ({orders.length})
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Click &ldquo;Edit / Update Status&rdquo; to update an order or &ldquo;Export Orders to CSV&rdquo; to download a backup.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleExportCsvData}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0B2545] text-white text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-[#F3C969] shrink-0" />
                    <span>Export Orders to CSV</span>
                  </button>

                  <div className="relative w-full sm:w-64">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
                    <input
                      type="text"
                      value={searchFilter}
                      onChange={(e) => setSearchFilter(e.target.value)}
                      placeholder="Search FGA ID, Name, Status..."
                      maxLength={50}
                      className="w-full pl-9 pr-3.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:bg-white"
                    />
                  </div>
                </div>
              </div>

              {filteredOrders.length === 0 ? (
                <div className="p-10 text-center space-y-3">
                  <p className="text-sm text-slate-500 font-medium">
                    {orders.length === 0
                      ? "No FGA Tracking IDs saved yet. Click 'Generate FGA Tracking ID' above, enter Customer Name, DOB, and WhatsApp Number, and click 'Save Status'."
                      : "No matching orders found for your search."}
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-slate-200">
                  {filteredOrders.map((order) => {
                    const waUrl = buildCustomerWhatsAppNotifyUrl(
                      order.customerName,
                      order.fgaId,
                      order.status,
                      order.customerPhone,
                      order.delayReason
                    );
                    const masterStage = mapStatusToMasterStage(
                      order.status,
                      order.history
                    );
                    const isDelayed =
                      order.status === "On Hold / Delay Reason" ||
                      Boolean(order.delayReason);
                    const isBeingEdited = editingOrderId === order.fgaId;

                    return (
                      <div
                        key={order.fgaId}
                        className={`p-4 sm:p-5 transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${
                          isBeingEdited
                            ? "bg-teal-50/60"
                            : "hover:bg-slate-50/80"
                        }`}
                      >
                        <div className="space-y-2 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-sm sm:text-base font-extrabold text-[#0B2545] bg-slate-100 border border-slate-300 px-3 py-1 rounded-lg">
                              {order.fgaId}
                            </span>
                            <button
                              type="button"
                              onClick={async () => {
                                await copyToClipboard(order.fgaId, order.fgaId);
                                showToast("ID Copied to Clipboard!", "success");
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-slate-200 hover:border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer"
                            >
                              {copiedId === order.fgaId ? (
                                <>
                                  <Check className="w-3 h-3 text-emerald-600" />
                                  <span className="text-emerald-700">
                                    Copied
                                  </span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3 h-3 text-slate-500" />
                                  <span>Copy ID</span>
                                </>
                              )}
                            </button>

                            <span className="text-sm font-bold text-slate-900">
                              {order.customerName}
                            </span>

                            {order.customerDob && (
                              <span className="text-xs text-slate-600 font-medium bg-slate-100 px-2 py-0.5 rounded">
                                DOB: {order.customerDob}
                              </span>
                            )}

                            {order.customerPhone && (
                              <span className="text-xs text-slate-600 font-mono bg-slate-100 px-2 py-0.5 rounded">
                                +{order.customerPhone.replace(/^\+/, "")}
                              </span>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                                isDelayed
                                  ? "bg-amber-100 text-amber-900 border border-amber-300"
                                  : "bg-teal-50 text-[#0F766E] border border-teal-200"
                              }`}
                            >
                              {order.status} (Stage: {masterStage})
                            </span>

                            {order.delayReason && (
                              <span className="text-xs font-bold text-amber-950 bg-amber-50 border border-amber-300 px-2.5 py-0.5 rounded-full">
                                Delay Reason: {order.delayReason}
                              </span>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3 h-3 text-teal-600" />
                              <span>
                                Updated: {formatShortDate(order.updatedAt)}
                              </span>
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onNavigate(
                                  `/track?id=${encodeURIComponent(order.fgaId)}`
                                )
                              }
                              className="text-slate-600 hover:text-[#0B2545] underline font-semibold cursor-pointer"
                            >
                              View on /track →
                            </button>
                          </div>
                        </div>

                        {/* Actions: Edit / Update Status + Notify Customer on WhatsApp + Delete with Confirmation */}
                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleSelectExistingOrder(order)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-[#0B2545] text-xs font-bold transition-colors cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5 text-[#0F766E]" />
                            <span>Edit / Update Status</span>
                          </button>

                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold shadow-2xs transition-colors"
                          >
                            <WhatsAppIcon className="w-3.5 h-3.5 text-white shrink-0" />
                            <span>Notify Customer on WhatsApp</span>
                          </a>

                          <button
                            type="button"
                            onClick={() => setOrderToDelete(order)}
                            aria-label={`Delete order ${order.fgaId}`}
                            className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 border border-transparent hover:border-red-200 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </>
        )}
      </main>
    </div>
  );
});

AdminPage.displayName = "AdminPage";
export default AdminPage;
