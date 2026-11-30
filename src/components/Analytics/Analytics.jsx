"use client";

import { useEffect } from "react";
import Cookies from "js-cookie";
import { GA_ID, captureAttribution, gtag, track } from "@/lib/analytics";

const CONSENT_COOKIE = "cookie_consent";
export const CONSENT_EVENT = "asc:cookie-consent";

// Paths whose links count as a consultation CTA.
const CONSULTATION_PATHS = ["/contact", "/book-a-consultation", "/sample/enquiry"];
const PROFILE_PATTERN = /company[-_]?profile/i;

// Loads gtag.js once the visitor has accepted cookies. The script is created
// from this bundled module rather than an inline <script>, so the nonce-based
// CSP allows it through 'strict-dynamic' (see src/middleware.ts).
function loadGoogleAnalytics() {
  if (!GA_ID || window.__ascGaLoaded) return;
  window.__ascGaLoaded = true;
  if (typeof window.gtag !== "function") window.gtag = gtag;
  window.gtag("js", new Date());
  // GA4 enhanced measurement records App Router navigations as page views
  // (Admin > Data streams > "Page changes based on browser history events").
  window.gtag("config", GA_ID, { anonymize_ip: true });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(script);
}

function linkPath(anchor) {
  try {
    const url = new URL(anchor.href, window.location.href);
    return url.origin === window.location.origin ? url.pathname : null;
  } catch {
    return null;
  }
}

function label(element) {
  return (element.getAttribute("aria-label") || element.textContent || "").trim().replace(/\s+/g, " ").slice(0, 100);
}

// Site-wide click tracking, by event delegation, so no CTA component needs its
// own handler. An element can also opt in with data-track="<event name>".
function handleClick(event) {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;

  const tagged = target.closest("[data-track]");
  if (tagged) {
    track(tagged.getAttribute("data-track"), { cta_text: label(tagged) });
    return;
  }

  const anchor = target.closest("a[href]");
  if (!anchor) return;
  const href = anchor.getAttribute("href") || "";

  if (href.startsWith("tel:")) {
    track("phone_click", { link_text: label(anchor), phone: href.slice(4) });
  } else if (href.startsWith("mailto:")) {
    track("email_click", { link_text: label(anchor), email: href.slice(7).split("?")[0] });
  } else if (PROFILE_PATTERN.test(href) || (anchor.hasAttribute("download") && PROFILE_PATTERN.test(label(anchor)))) {
    track("company_profile_download", { file_url: href, link_text: label(anchor) });
  } else {
    const path = linkPath(anchor);
    if (path && CONSULTATION_PATHS.some((p) => path === p || path.startsWith(`${p}/`))) {
      track("consultation_click", { cta_text: label(anchor), cta_destination: path, cta_type: "link" });
    }
  }
}

// form_start: the first time a visitor focuses a field in a given form on this
// page view. Forms are named by data-form, id or name.
const startedForms = new WeakSet();
function handleFocusIn(event) {
  const form = event.target instanceof Element ? event.target.closest("form") : null;
  if (!form || startedForms.has(form)) return;
  startedForms.add(form);
  track("form_start", {
    form_id: form.getAttribute("data-form") || form.id || form.getAttribute("name") || "unnamed",
  });
}

// Calendly's embed posts messages to the page; event_scheduled means a booking
// was completed.
function handleMessage(event) {
  if (!/^https:\/\/([a-z0-9-]+\.)?calendly\.com$/.test(event.origin)) return;
  if (event.data?.event === "calendly.event_scheduled") {
    track("meeting_booking", { booking_tool: "calendly" });
  }
}

export default function Analytics() {
  useEffect(() => {
    captureAttribution();
    if (Cookies.get(CONSENT_COOKIE) === "accepted") loadGoogleAnalytics();

    const onConsent = (event) => {
      if (event.detail === "accepted") loadGoogleAnalytics();
    };

    document.addEventListener("click", handleClick, { capture: true });
    document.addEventListener("focusin", handleFocusIn);
    window.addEventListener("message", handleMessage);
    window.addEventListener(CONSENT_EVENT, onConsent);
    return () => {
      document.removeEventListener("click", handleClick, { capture: true });
      document.removeEventListener("focusin", handleFocusIn);
      window.removeEventListener("message", handleMessage);
      window.removeEventListener(CONSENT_EVENT, onConsent);
    };
  }, []);

  return null;
}
