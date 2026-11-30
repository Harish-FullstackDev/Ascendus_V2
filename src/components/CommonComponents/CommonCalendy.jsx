"use client";

import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import { track } from "@/lib/analytics";

// react-calendly is loaded only when the modal first opens, so the dozens of
// pages that include a booking CTA don't ship it in their initial bundle.
const InlineWidget = dynamic(() => import("react-calendly").then((m) => m.InlineWidget), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <span aria-hidden className="h-8 w-8 animate-spin rounded-full border-2 border-[#0061af] border-t-transparent" />
    </div>
  ),
});

/**
 * Reusable Calendly Modal Component
 * 
 * @param {boolean} isOpen - Controls modal visibility
 * @param {function} onClose - Callback function to close the modal
 * @param {string} calendlyUrl - Your Calendly scheduling URL
 * @param {object} pageSettings - Optional Calendly page settings (colors, etc.)
 */
export default function CalendlyModal({
  isOpen,
  onClose,
  // To use this Calendly modal, first create an account at https://calendly.com,
  // set up your meeting event (e.g., 30-minute call), and then replace the calendlyUrl
  // with your own Calendly link (for example: https://calendly.com/your-username/30min).
  calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/pdhanoosh-isupportz/new-meeting",
  pageSettings = {
    backgroundColor: "ffffff",
    primaryColor: "#0061af",
    textColor: "#0061af",
  }
}) {
  useEffect(() => {
    if (isOpen) {
      // Every "book a call" CTA opens this modal, so opening it counts as a
      // consultation click. The completed booking is tracked separately
      // (meeting_booking, in components/Analytics/Analytics.jsx).
      track("consultation_click", { cta_type: "calendly_modal" });
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[999] flex items-center justify-center p-4">
      <div className="bg-white rounded-ui-lg shadow-2xl w-full max-w-5xl h-[90vh] max-h-[800px] relative flex flex-col">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-600 hover:text-black z-50 text-xl bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-md hover:shadow-lg transition-all"
          aria-label="Close modal"
        >
          ✕
        </button>

        {/* Calendly Widget Container - Full Height with Internal Scrolling */}
        <div className="flex-1 overflow-hidden rounded-ui-lg">
          <InlineWidget
            url={calendlyUrl}
            styles={{
              height: "100%",
              width: "100%",
              minHeight: "100%"
            }}
            pageSettings={pageSettings}
          />
        </div>
      </div>
    </div>
  );
}

