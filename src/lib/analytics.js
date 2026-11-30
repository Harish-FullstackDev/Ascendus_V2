// Conversion analytics for the marketing site.
//
// Every event goes through track(). It pushes to window.dataLayer, which GA4
// (gtag.js) or Google Tag Manager reads once loaded. Nothing loads, and no
// cookies are set, until the visitor accepts cookies (see
// src/components/Analytics/Analytics.jsx). Events fired before that are kept in
// the dataLayer queue and sent if consent is given on the same page.
//
// Each event carries the session's attribution (landing page, referrer, UTM
// tags), so GA4 reports can break down enquiries by entry point and campaign.
// The same attribution is sent with enquiry submissions and stored on the lead
// in Supabase, which lets sales join qualified opportunities back to their
// source. Measure qualified enquiries and pipeline, not only raw traffic.
//
// Events:
//   consultation_click        consultation CTA clicked (link or Calendly modal)
//   form_start                first interaction with a form
//   contact_form_submit       any enquiry submitted successfully
//   sap_enquiry_submit        enquiry whose service of interest is SAP
//   einvoicing_enquiry_submit enquiry whose service of interest is E-Invoicing
//   meeting_booking           Calendly booking completed
//   company_profile_download  company profile downloaded
//   phone_click / email_click tel: / mailto: link clicked

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";

const ATTRIBUTION_KEY = "asc_attribution";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];

function storage() {
  try {
    return window.sessionStorage;
  } catch {
    return null; // Storage blocked (private mode, strict settings).
  }
}

// Records where this session began: the first page viewed, the external
// referrer and any UTM/click-id tags. Kept for the session in sessionStorage
// (first party, not sent anywhere on its own) so later events report the
// original entry point rather than the current page.
export function captureAttribution() {
  if (typeof window === "undefined") return;
  const store = storage();
  if (!store || store.getItem(ATTRIBUTION_KEY)) return;

  const params = new URLSearchParams(window.location.search);
  const data = { landing_page: window.location.pathname };
  const referrer = document.referrer;
  if (referrer && !referrer.startsWith(window.location.origin)) data.referrer = referrer;
  for (const key of [...UTM_KEYS, "gclid"]) {
    const value = params.get(key);
    if (value) data[key] = value.slice(0, 200);
  }
  store.setItem(ATTRIBUTION_KEY, JSON.stringify(data));
}

export function getAttribution() {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(storage()?.getItem(ATTRIBUTION_KEY) || "{}");
  } catch {
    return {};
  }
}

// The standard gtag stub: calls queue in window.dataLayer and gtag.js
// processes them once it loads.
export function gtag() {
  window.dataLayer = window.dataLayer || [];
  // gtag.js expects the Arguments object itself, not an array.
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

export function track(event, params = {}) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag !== "function") window.gtag = gtag;
  window.gtag("event", event, {
    ...getAttribution(),
    page_path: window.location.pathname,
    ...params,
  });
}

// Maps a service of interest to its lead type, for the SAP and E-Invoicing
// lead events.
export function leadTypeFor(service = "") {
  const name = service.toLowerCase();
  if (name.includes("invoic") || name.includes("zatca")) return "einvoicing";
  if (name.includes("sap") || name.includes("s/4hana") || name.includes("successfactors") || name.includes("ariba")) return "sap";
  return "general";
}

// Fires the submit events for an enquiry: contact_form_submit always, plus the
// SAP or E-Invoicing event when the service of interest matches.
export function trackEnquirySubmit({ form, service, serviceCategory, country, leadId }) {
  const leadType = leadTypeFor(`${serviceCategory || ""} ${service || ""}`);
  const params = {
    form_id: form,
    service_interest: service,
    service_category: serviceCategory,
    country,
    lead_type: leadType,
    lead_id: leadId,
  };
  track("contact_form_submit", params);
  if (leadType === "sap") track("sap_enquiry_submit", params);
  if (leadType === "einvoicing") track("einvoicing_enquiry_submit", params);
}
