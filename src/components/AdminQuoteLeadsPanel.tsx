import React, { useState, useEffect, useCallback } from "react";
import {
  RefreshCw,
  Trash2,
  CheckCircle2,
  Clock,
  Inbox,
  Mail,
  MapPin,
  Globe2,
  FileText,
  Save,
  AlertCircle,
  ShieldCheck,
} from "lucide-react";
import {
  fetchQuoteLeadsFromFirestore,
  updateQuoteLeadInFirestore,
  deleteQuoteLeadFromFirestore,
  type QuoteLeadRecord,
  type QuoteLeadStatus,
} from "../services/firestoreDataService";
import { getWhatsAppUrl } from "../config/business";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface AdminQuoteLeadsPanelProps {
  isFirebaseAdminSignedIn: boolean;
  onRequestGoogleSignIn: () => Promise<void>;
  onToast: (message: string, variant?: "success" | "warning") => void;
}

const STATUS_BADGES: Record<QuoteLeadStatus, { label: string; className: string }> = {
  new: {
    label: "New Lead",
    className: "bg-amber-50 text-amber-800 border-amber-200",
  },
  contacted: {
    label: "Contacted",
    className: "bg-sky-50 text-sky-800 border-sky-200",
  },
  converted: {
    label: "Converted",
    className: "bg-emerald-50 text-emerald-800 border-emerald-200",
  },
  closed: {
    label: "Closed",
    className: "bg-slate-100 text-slate-600 border-slate-200",
  },
};

export const AdminQuoteLeadsPanel: React.FC<AdminQuoteLeadsPanelProps> = ({
  isFirebaseAdminSignedIn,
  onRequestGoogleSignIn,
  onToast,
}) => {
  const [leads, setLeads] = useState<QuoteLeadRecord[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<"all" | QuoteLeadStatus>("all");
  const [editingNotes, setEditingNotes] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);

  const loadLeads = useCallback(async () => {
    if (!isFirebaseAdminSignedIn) return;
    setIsLoading(true);
    setErrorMsg(null);
    try {
      const data = await fetchQuoteLeadsFromFirestore();
      setLeads(data);
      const nextNotes: Record<string, string> = {};
      data.forEach((l) => {
        nextNotes[l.id] = l.adminNotes || "";
      });
      setEditingNotes(nextNotes);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? "Unable to fetch leads from Firestore. Please confirm you are signed in with your authorized Google Admin email."
          : "Failed to load leads."
      );
    } finally {
      setIsLoading(false);
    }
  }, [isFirebaseAdminSignedIn]);

  useEffect(() => {
    void loadLeads();
  }, [loadLeads]);

  const handleUpdateLead = async (lead: QuoteLeadRecord, nextStatus: QuoteLeadStatus) => {
    setSavingId(lead.id);
    try {
      const notes = editingNotes[lead.id] ?? lead.adminNotes ?? "";
      await updateQuoteLeadInFirestore(lead.id, nextStatus, notes);
      setLeads((prev) =>
        prev.map((item) =>
          item.id === lead.id
            ? { ...item, status: nextStatus, adminNotes: notes, updatedAt: new Date().toISOString() }
            : item
        )
      );
      onToast(`Lead "${lead.fullName}" updated to ${STATUS_BADGES[nextStatus].label}`, "success");
    } catch {
      onToast("Could not update lead status in Firestore.", "warning");
    } finally {
      setSavingId(null);
    }
  };

  const handleDeleteLead = async (lead: QuoteLeadRecord) => {
    setSavingId(lead.id);
    try {
      await deleteQuoteLeadFromFirestore(lead.id);
      setLeads((prev) => prev.filter((item) => item.id !== lead.id));
      onToast(`Removed lead "${lead.fullName}"`, "success");
    } catch {
      onToast("Could not delete lead from Firestore.", "warning");
    } finally {
      setSavingId(null);
    }
  };

  if (!isFirebaseAdminSignedIn) {
    return (
      <section className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8 text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center mx-auto text-[#0F766E]">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <div className="max-w-md mx-auto space-y-1.5">
          <h2 className="text-lg font-extrabold text-[#0B2545] font-display">
            Connect Google Admin Account to View Saved Quote Leads
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Every Quote Form submission is automatically saved to your encrypted Firebase Firestore vault so zero leads are ever lost. Sign in with your verified Google Admin account to access customer leads.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void onRequestGoogleSignIn()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B2545] hover:bg-[#13335d] text-white text-xs sm:text-sm font-bold shadow-xs cursor-pointer transition-colors"
        >
          <span>Sign In with Google Admin</span>
        </button>
      </section>
    );
  }

  const filteredLeads =
    statusFilter === "all" ? leads : leads.filter((l) => l.status === statusFilter);

  const newCount = leads.filter((l) => l.status === "new").length;

  return (
    <section className="space-y-5">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E] block">
            Zero-Lead-Loss Firestore CRM
          </span>
          <h2 className="text-lg font-extrabold text-[#0B2545] font-display">
            Saved Quote Form Enquiries ({leads.length})
            {newCount > 0 && (
              <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 text-xs font-extrabold">
                {newCount} New
              </span>
            )}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(["all", "new", "contacted", "converted", "closed"] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                statusFilter === st
                  ? "bg-[#0B2545] text-white border-[#0B2545]"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              {st === "all" ? "All" : STATUS_BADGES[st].label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => void loadLeads()}
            disabled={isLoading}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-50 hover:bg-teal-100 text-[#0F766E] border border-teal-200 text-xs font-bold cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs sm:text-sm text-rose-800 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {filteredLeads.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-2">
          <Inbox className="w-8 h-8 text-slate-400 mx-auto" />
          <p className="text-sm font-bold text-slate-700">
            {isLoading ? "Loading quote leads from Firestore..." : "No quote enquiries in this filter yet."}
          </p>
          <p className="text-xs text-slate-500">
            Every time a visitor submits the website Quote Form, it is automatically saved here before opening WhatsApp or Email.
          </p>
        </div>
      ) : (
        <div className="space-y-3.5">
          {filteredLeads.map((lead) => {
            const badge = STATUS_BADGES[lead.status] || STATUS_BADGES.new;
            const replyMsg = `Hello ${lead.fullName}, thank you for contacting Fatima Global Attestation regarding ${lead.services} for ${lead.destinationCountry} (${lead.documentDetails}). Our New Delhi desk has reviewed your request—please share a clear photo of your document so we can confirm the exact steps and fee.`;
            return (
              <div
                key={lead.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-4 sm:p-5 space-y-3.5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm sm:text-base font-extrabold text-[#0B2545]">
                        {lead.fullName}
                      </h3>
                      <span
                        className={`px-2 py-0.5 rounded-md border text-[11px] font-bold ${badge.className}`}
                      >
                        {badge.label}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-semibold">
                        {lead.channel === "whatsapp" ? (
                          <WhatsAppIcon className="w-3 h-3 text-[#25D366]" />
                        ) : (
                          <Mail className="w-3 h-3 text-slate-600" />
                        )}
                        <span>{lead.channel === "whatsapp" ? "WhatsApp" : "Email"}</span>
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-teal-700" />
                        {lead.cityState}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Globe2 className="w-3.5 h-3.5 text-teal-700" />
                        {lead.destinationCountry} ({lead.purpose})
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {new Date(lead.createdAt).toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={getWhatsAppUrl(replyMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#25D366] hover:bg-[#1fb858] text-white text-xs font-bold transition-colors"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                      <span>Follow Up</span>
                    </a>
                    <button
                      type="button"
                      disabled={savingId === lead.id}
                      onClick={() => void handleDeleteLead(lead)}
                      className="p-2 rounded-lg border border-slate-200 hover:bg-rose-50 hover:border-rose-200 text-slate-500 hover:text-rose-700 cursor-pointer"
                      aria-label={`Delete lead ${lead.fullName}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs bg-slate-50 rounded-xl p-3 border border-slate-200/80">
                  <div>
                    <span className="font-bold text-slate-500 uppercase text-[10px] block">
                      Service Requested
                    </span>
                    <span className="font-semibold text-slate-900">{lead.services}</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-500 uppercase text-[10px] block">
                      Document Details
                    </span>
                    <span className="font-semibold text-slate-900 inline-flex items-start gap-1">
                      <FileText className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" />
                      <span>{lead.documentDetails}</span>
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  <input
                    type="text"
                    maxLength={500}
                    value={editingNotes[lead.id] ?? ""}
                    onChange={(e) =>
                      setEditingNotes((prev) => ({
                        ...prev,
                        [lead.id]: e.target.value,
                      }))
                    }
                    placeholder="Add internal follow-up note (e.g., quoted ₹3,500 SDM route, waiting for scan)..."
                    className="flex-1 px-3 py-2 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:bg-white"
                  />
                  <div className="flex flex-wrap items-center gap-1.5">
                    <select
                      aria-label={`Status for ${lead.fullName}`}
                      value={lead.status}
                      disabled={savingId === lead.id}
                      onChange={(e) =>
                        void handleUpdateLead(lead, e.target.value as QuoteLeadStatus)
                      }
                      className="px-2.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-800 cursor-pointer"
                    >
                      <option value="new">New Lead</option>
                      <option value="contacted">Contacted</option>
                      <option value="converted">Converted</option>
                      <option value="closed">Closed</option>
                    </select>
                    <button
                      type="button"
                      disabled={savingId === lead.id}
                      onClick={() => void handleUpdateLead(lead, lead.status)}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-[#0B2545] hover:bg-[#13335d] text-white text-xs font-bold cursor-pointer"
                    >
                      {savingId === lead.id ? (
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Save className="w-3.5 h-3.5" />
                      )}
                      <span>Save Note</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
