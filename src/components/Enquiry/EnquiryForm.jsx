"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { NAV_SERVICE_COLUMNS } from "@/components/Navbar/menuLinks";

// Service of interest: every service in the navbar menu, grouped by category.
const SERVICE_GROUPS = NAV_SERVICE_COLUMNS.flat().map((group) => ({
    name: group.name,
    items: group.items.map((item) => item.name),
}));

const COUNTRIES = [
    "Saudi Arabia",
    "United Arab Emirates",
    "Qatar",
    "Kuwait",
    "Bahrain",
    "Oman",
    "Egypt",
    "India",
    "United Kingdom",
    "United States",
    "Other",
];

// Personal mailbox domains rejected by the "Business email" field.
const FREE_EMAIL_DOMAINS = new Set([
    "gmail.com", "googlemail.com", "yahoo.com", "ymail.com", "hotmail.com", "outlook.com",
    "live.com", "msn.com", "icloud.com", "me.com", "aol.com", "proton.me", "protonmail.com",
    "gmx.com", "mail.com", "yandex.com", "zoho.com",
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MESSAGE_MAX = 1000;

const INITIAL_VALUES = {
    fullName: "",
    email: "",
    company: "",
    jobTitle: "",
    country: "",
    areaOfInterest: "",
    message: "",
    privacy: false,
};

function validate(values) {
    const errors = {};
    if (!values.fullName.trim()) errors.fullName = "Please enter your full name.";
    const email = values.email.trim().toLowerCase();
    if (!email) errors.email = "Please enter your business email.";
    else if (!EMAIL_REGEX.test(email)) errors.email = "Please enter a valid email address.";
    else if (FREE_EMAIL_DOMAINS.has(email.split("@")[1])) errors.email = "Please use your company email address.";
    if (!values.company.trim()) errors.company = "Please enter your company name.";
    if (!values.jobTitle.trim()) errors.jobTitle = "Please enter your job title.";
    if (!values.country) errors.country = "Please select your country.";
    if (!values.areaOfInterest) errors.areaOfInterest = "Please select a service.";
    if (!values.message.trim()) errors.message = "Please describe your business challenge.";
    if (!values.privacy) errors.privacy = "Please confirm you have read the Privacy Policy.";
    return errors;
}

const fieldBase =
    "peer w-full rounded-ui-sm border pl-11 pr-4 py-3 text-base font-light placeholder:text-[#9AA1A9] outline-none transition-[border-color,background-color,box-shadow] duration-200 hover:border-[#AEB8C3] focus:bg-white focus:border-[#2D8EC5] focus:ring-4 focus:ring-[#2D8EC5]/10";

// muted: a select still showing its placeholder option.
const fieldClass = (hasError, muted = false) =>
    `${fieldBase} ${hasError ? "border-[#D14343] bg-[#FDF6F6]" : "border-[#D3DAE2] bg-[#F7F9FB]"} ${muted ? "text-[#9AA1A9]" : "text-[#2E3033]"}`;

// Stroke icons (24px grid) shown inside each field, left aligned.
const ICONS = {
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.5 6.5L12 13l8.5-6.5" /></>,
    building: <><path d="M4 21V5a1 1 0 011-1h9a1 1 0 011 1v16" /><path d="M15 9h4a1 1 0 011 1v11" /><path d="M8 8h3M8 12h3M8 16h3M3 21h18" /></>,
    briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2M3 13h18" /></>,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9z" /></>,
    layers: <><path d="M12 3l9 5-9 5-9-5 9-5z" /><path d="M3 13l9 5 9-5" /></>,
    message: <><path d="M4 5h16a1 1 0 011 1v10a1 1 0 01-1 1H9l-5 4V6a1 1 0 011-1z" /><path d="M8 10h8M8 13h5" /></>,
};

function FieldIcon({ name, top = false }) {
    return (
        <svg
            viewBox="0 0 24 24"
            aria-hidden
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`pointer-events-none absolute left-4 h-[18px] w-[18px] text-[#8A9099] transition-colors peer-focus:text-[#2D8EC5] ${top ? "top-[15px]" : "top-1/2 -translate-y-1/2"}`}
        >
            {ICONS[name]}
        </svg>
    );
}

function Field({ id, label, error, hint, icon, top, children }) {
    return (
        <div className="flex flex-col gap-1.5">
            <label htmlFor={id} className="text-sm font-normal text-[#2E3033]">
                {label} <span className="text-[#D14343]">*</span>
            </label>
            <div className="relative">
                {children}
                <FieldIcon name={icon} top={top} />
            </div>
            {error ? (
                <p id={`${id}-error`} className="text-sm text-[#D14343]">{error}</p>
            ) : hint ? (
                <p className="text-sm font-light text-[#8A9099]">{hint}</p>
            ) : null}
        </div>
    );
}

function Chevron() {
    return (
        <svg viewBox="0 0 20 20" aria-hidden className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#55595E]" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M5 7.5l5 5 5-5" />
        </svg>
    );
}

export default function EnquiryForm() {
    const [values, setValues] = useState(INITIAL_VALUES);
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState("");
    const [sent, setSent] = useState(false);

    const handleChange = (event) => {
        const { name, value, type, checked } = event.target;
        setValues((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        const found = validate(values);
        setErrors(found);
        if (Object.keys(found).length) {
            document.getElementById(Object.keys(found)[0])?.focus();
            return;
        }

        setSubmitting(true);
        setSubmitError("");
        try {
            const { privacy, ...payload } = values;
            const response = await fetch("/api/contact-us", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            const data = await response.json().catch(() => ({}));
            if (!response.ok) throw new Error(data.error || "Something went wrong. Please try again.");
            setSent(true);
            setValues(INITIAL_VALUES);
        } catch (error) {
            setSubmitError(error.message);
        } finally {
            setSubmitting(false);
        }
    };

    const describedBy = (name) => (errors[name] ? `${name}-error` : undefined);

    if (sent) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                role="status"
                className="flex flex-col items-start gap-4 py-10"
            >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF4FA] text-[#2D8EC5]">
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                </span>
                <h3 className="text-[#2E3033] text-2xl font-semibold">Thank you. Your enquiry has been received.</h3>
                <p className="text-[#55595E] text-base sm:text-lg font-light leading-[1.5] max-w-[520px]">
                    A member of our team will review the details and contact you at the email address you provided.
                </p>
                <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="text-base text-[#2D8EC5] underline underline-offset-4 hover:text-[#2479AB]"
                >
                    Send another enquiry
                </button>
            </motion.div>
        );
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field id="fullName" label="Full name" icon="user" error={errors.fullName}>
                    <input id="fullName" name="fullName" type="text" autoComplete="name" placeholder="e.g. Sarah Al-Harbi" value={values.fullName} onChange={handleChange}
                        aria-invalid={!!errors.fullName} aria-describedby={describedBy("fullName")} className={fieldClass(errors.fullName)} />
                </Field>
                <Field id="email" label="Business email" icon="mail" error={errors.email}>
                    <input id="email" name="email" type="email" autoComplete="email" placeholder="name@company.com" value={values.email} onChange={handleChange}
                        aria-invalid={!!errors.email} aria-describedby={describedBy("email")} className={fieldClass(errors.email)} />
                </Field>
                <Field id="company" label="Company name" icon="building" error={errors.company}>
                    <input id="company" name="company" type="text" autoComplete="organization" placeholder="Your organisation" value={values.company} onChange={handleChange}
                        aria-invalid={!!errors.company} aria-describedby={describedBy("company")} className={fieldClass(errors.company)} />
                </Field>
                <Field id="jobTitle" label="Job title" icon="briefcase" error={errors.jobTitle}>
                    <input id="jobTitle" name="jobTitle" type="text" autoComplete="organization-title" placeholder="e.g. Head of IT" value={values.jobTitle} onChange={handleChange}
                        aria-invalid={!!errors.jobTitle} aria-describedby={describedBy("jobTitle")} className={fieldClass(errors.jobTitle)} />
                </Field>
                <Field id="country" label="Country" icon="globe" error={errors.country}>
                    <>
                        <select id="country" name="country" autoComplete="country-name" value={values.country} onChange={handleChange}
                            aria-invalid={!!errors.country} aria-describedby={describedBy("country")}
                            className={`${fieldClass(errors.country, !values.country)} appearance-none pr-10`}>
                            <option value="">Select country</option>
                            {COUNTRIES.map((c) => <option key={c} value={c} className="text-[#2E3033]">{c}</option>)}
                        </select>
                        <Chevron />
                    </>
                </Field>
                <Field id="areaOfInterest" label="Service of interest" icon="layers" error={errors.areaOfInterest}>
                    <>
                        <select id="areaOfInterest" name="areaOfInterest" value={values.areaOfInterest} onChange={handleChange}
                            aria-invalid={!!errors.areaOfInterest} aria-describedby={describedBy("areaOfInterest")}
                            className={`${fieldClass(errors.areaOfInterest, !values.areaOfInterest)} appearance-none pr-10`}>
                            <option value="">Select a service</option>
                            {SERVICE_GROUPS.map((group) => (
                                <optgroup key={group.name} label={group.name} className="text-[#2E3033]">
                                    {group.items.map((item) => <option key={item} value={item}>{item}</option>)}
                                </optgroup>
                            ))}
                            <option value="Not sure yet" className="text-[#2E3033]">Not sure yet</option>
                        </select>
                        <Chevron />
                    </>
                </Field>
            </div>

            <Field
                id="message"
                label="Short description of the business challenge"
                icon="message"
                top
                error={errors.message}
                hint={`${values.message.length}/${MESSAGE_MAX} characters`}
            >
                <textarea id="message" name="message" rows={5} maxLength={MESSAGE_MAX} value={values.message} onChange={handleChange}
                    placeholder="What are you trying to solve, and what does success look like?"
                    aria-invalid={!!errors.message} aria-describedby={describedBy("message")}
                    className={`${fieldClass(errors.message)} resize-y min-h-[140px]`} />
            </Field>

            <div className="flex flex-col gap-1.5">
                <label htmlFor="privacy" className="flex items-start gap-3 cursor-pointer">
                    <input id="privacy" name="privacy" type="checkbox" checked={values.privacy} onChange={handleChange}
                        aria-invalid={!!errors.privacy} aria-describedby={describedBy("privacy")}
                        className="mt-1 h-4 w-4 shrink-0 accent-[#2D8EC5] cursor-pointer" />
                    <span className="text-sm sm:text-base font-light leading-[1.5] text-[#55595E]">
                        I have read the{" "}
                        <Link href="/legal/privacy/" target="_blank" className="text-[#2D8EC5] underline underline-offset-2 hover:text-[#2479AB]">
                            Privacy Policy
                        </Link>{" "}
                        and agree to Ascendus processing my details to respond to this enquiry.{" "}
                        <span className="text-[#D14343]">*</span>
                    </span>
                </label>
                {errors.privacy && <p id="privacy-error" className="text-sm text-[#D14343] pl-7">{errors.privacy}</p>}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
                <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 rounded-ui-sm bg-[#2D8EC5] px-8 py-3.5 text-base text-white transition-colors hover:bg-[#2479AB] disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {submitting ? "Sending..." : "Submit Enquiry"}
                </button>
                {submitError && <p role="alert" className="text-sm text-[#D14343]">{submitError}</p>}
            </div>
        </form>
    );
}
