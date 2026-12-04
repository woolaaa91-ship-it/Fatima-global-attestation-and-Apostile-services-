import React from "react";
import { Info } from "lucide-react";

interface DisclaimerBoxProps {
  text?: string;
  className?: string;
  compact?: boolean;
}

export const DisclaimerBox: React.FC<DisclaimerBoxProps> = ({
  text = "Fatima Global Attestation is a private assistance agency. We are not a government department or embassy. Government fees and timelines apply. Our charges are separate for the coordination and logistics support provided.",
  className = "",
  compact = false,
}) => {
  return (
    <div
      role="note"
      aria-label="Private Agency Disclaimer"
      className={`rounded-xl bg-slate-50 border border-slate-200/90 text-slate-600 ${
        compact ? "px-3.5 py-2.5 text-xs" : "p-3.5 sm:p-4 text-xs sm:text-[13px]"
      } ${className}`}
    >
      <div className="flex items-start gap-2.5 sm:gap-3">
        <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
        <p className="font-medium text-slate-600 leading-relaxed min-w-0">
          {text}
        </p>
      </div>
    </div>
  );
};
