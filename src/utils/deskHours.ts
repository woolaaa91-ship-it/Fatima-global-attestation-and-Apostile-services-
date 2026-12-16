import { useEffect, useState } from "react";

export interface DelhiDeskStatus {
  /** True during Mon–Sat 09:30–18:30 IST */
  isOpen: boolean;
  /** True during Mon–Sat 09:30–16:30 IST (same-day Delhi NCR executive pickup cutoff) */
  isSameDayPickupOpen: boolean;
  /** Short truthful status badge copy */
  shortLabel: string;
  /** Calm expectation-setting detail line */
  detailLine: string;
  /** Same-day pickup window note for urgent/pickup flows */
  pickupWindowNote: string;
}

/**
 * Computes real-time New Delhi (IST / Asia/Kolkata) desk availability.
 * Office hours: Monday–Saturday, 9:30 AM – 6:30 PM IST. Closed Sundays.
 * Same-day Delhi NCR executive pickup booking cutoff: 4:30 PM IST (Mon–Sat).
 */
export function computeDelhiDeskStatus(now: Date = new Date()): DelhiDeskStatus {
  try {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

    const parts = formatter.formatToParts(now);
    const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
    const rawHour = Number(parts.find((p) => p.type === "hour")?.value ?? "12");
    const hour = rawHour === 24 ? 0 : rawHour;
    const minute = Number(parts.find((p) => p.type === "minute")?.value ?? "0");
    const minutesOfDay = hour * 60 + minute;

    const OPEN_MINUTES = 9 * 60 + 30; // 09:30 IST
    const PICKUP_CUTOFF_MINUTES = 16 * 60 + 30; // 16:30 IST
    const CLOSE_MINUTES = 18 * 60 + 30; // 18:30 IST

    const isSunday = weekday === "Sun";
    const isSaturday = weekday === "Sat";

    if (!isSunday && minutesOfDay >= OPEN_MINUTES && minutesOfDay < CLOSE_MINUTES) {
      const isSameDayPickupOpen = minutesOfDay < PICKUP_CUTOFF_MINUTES;
      return {
        isOpen: true,
        isSameDayPickupOpen,
        shortLabel: "New Delhi Desk Open Now (IST)",
        detailLine:
          "Mon–Sat 9:30 AM–6:30 PM IST · Typical WhatsApp scan audit: ~15 mins",
        pickupWindowNote: isSameDayPickupOpen
          ? "Same-day Delhi NCR pickup slots open today (until 4:30 PM IST)."
          : isSaturday
            ? "Desk open until 6:30 PM IST · New pickups scheduled for Monday morning 10:00 AM."
            : "Desk open until 6:30 PM IST · New pickups scheduled for tomorrow morning 10:00 AM.",
      };
    }

    if (isSunday || (isSaturday && minutesOfDay >= CLOSE_MINUTES)) {
      return {
        isOpen: false,
        isSameDayPickupOpen: false,
        shortLabel: "Reopens Monday 9:30 AM IST",
        detailLine:
          "Send your WhatsApp scan anytime — reviewed first in Monday's priority queue",
        pickupWindowNote:
          "Desk closed Sunday · Book now to lock Monday's first 10:00 AM Delhi NCR pickup slot.",
      };
    }

    if (!isSunday && minutesOfDay < OPEN_MINUTES) {
      return {
        isOpen: false,
        isSameDayPickupOpen: true,
        shortLabel: "Desk Opens Today at 9:30 AM IST",
        detailLine:
          "Send your document scan now for today's first priority review queue",
        pickupWindowNote:
          "Desk opens 9:30 AM IST · Book now for today's morning Delhi NCR pickup slot.",
      };
    }

    // Weekday evening after 6:30 PM IST
    return {
      isOpen: false,
      isSameDayPickupOpen: false,
      shortLabel: "Desk Opens Tomorrow 9:30 AM IST",
      detailLine:
        "Send your WhatsApp scan now — reviewed first in tomorrow's 9:30 AM priority queue",
      pickupWindowNote:
        "Desk closed for the evening · Book now to lock tomorrow's 10:00 AM pickup slot.",
    };
  } catch {
    // Graceful fallback if Intl timezone data is unavailable
    return {
      isOpen: true,
      isSameDayPickupOpen: true,
      shortLabel: "New Delhi Desk · Mon–Sat 9:30 AM–6:30 PM IST",
      detailLine:
        "WhatsApp scan pre-check before courier · Transparent fee & route guidance",
      pickupWindowNote:
        "Same-day Delhi NCR pickup (Mon–Sat) & insured Pan-India BlueDart/DTDC pickup.",
    };
  }
}

/**
 * SSR-safe hook that hydrates real-time IST desk availability on the client
 * without ever causing SSR hydration mismatches, updating once per minute.
 */
export function useDelhiDeskStatus(): DelhiDeskStatus | null {
  const [status, setStatus] = useState<DelhiDeskStatus | null>(null);

  useEffect(() => {
    setStatus(computeDelhiDeskStatus());
    const interval = window.setInterval(() => {
      setStatus(computeDelhiDeskStatus());
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  return status;
}
