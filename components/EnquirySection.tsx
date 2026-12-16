"use client";

import React, { useRef, useState } from "react";
import { PROJECT_OVERVIEW, PROPERTY_UNITS } from "@/data/propertyData";
import { getSupabaseClient } from "@/lib/supabase";
import type { UnitId } from "@/types/property";

interface EnquirySectionProps {
  selectedUnitId: UnitId;
}

interface FormValues {
  name: string;
  email: string;
  phone: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues | "unitType", string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values: FormValues, unitType: string): FormErrors {
  const errors: FormErrors = {};

  const trimmedName = values.name.trim();
  if (!trimmedName) {
    errors.name = "Please enter your full name.";
  } else if (trimmedName.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = "Enter a valid email address (e.g., name@example.com).";
  }

  const cleanDigits = values.phone.replace(/[\s\-().+]/g, "");
  if (!values.phone.trim()) {
    errors.phone = "Please enter a contact phone number.";
  } else if (!/^\d{10,15}$/.test(cleanDigits)) {
    errors.phone =
      "Enter a valid 10-digit mobile number or international number (10–15 digits).";
  }

  if (!unitType.trim()) {
    errors.unitType = "Please choose a residence unit type.";
  }

  if (values.message.trim().length > 1000) {
    errors.message = "Message must be 1,000 characters or fewer.";
  }

  return errors;
}

export function EnquirySection({ selectedUnitId }: EnquirySectionProps) {
  const activeUnitName =
    PROPERTY_UNITS.find((u) => u.id === selectedUnitId)?.name ??
    PROPERTY_UNITS[0].name;

  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [unitOverride, setUnitOverride] = useState<{
    forUnitId: UnitId;
    value: string;
  } | null>(null);

  const selectedUnitType =
    unitOverride && unitOverride.forUnitId === selectedUnitId
      ? unitOverride.value
      : activeUnitName;

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    unitType: string;
  } | null>(null);

  const submittingRef = useRef(false);
  const lastSubmittedFingerprintRef = useRef<string | null>(null);

  const handleChange = (field: keyof FormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (status === "error") {
      setStatus("idle");
      setServerError(null);
    }
  };

  const handleUnitTypeChange = (nextUnitType: string) => {
    setUnitOverride({ forUnitId: selectedUnitId, value: nextUnitType });
    if (errors.unitType) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy.unitType;
        return copy;
      });
    }
    if (status === "error") {
      setStatus("idle");
      setServerError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (submittingRef.current) return;

    const validationErrors = validateForm(values, selectedUnitType);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload = {
      name: values.name.trim(),
      email: values.email.trim().toLowerCase(),
      phone: values.phone.trim(),
      unit_type: selectedUnitType.trim(),
      message: values.message.trim() || null,
    };

    const fingerprint = JSON.stringify(payload);
    if (lastSubmittedFingerprintRef.current === fingerprint) {
      setStatus("error");
      setServerError(
        "This exact enquiry has already been submitted. Update your details or click 'Submit another enquiry' to send a new request."
      );
      return;
    }

    submittingRef.current = true;
    setStatus("submitting");
    setServerError(null);

    try {
      const supabase = getSupabaseClient();
      const { error } = await supabase.from("leads").insert([payload]);

      if (error) {
        setStatus("error");
        setServerError(
          `Unable to save your enquiry right now (${error.message}). Please verify your details and try again.`
        );
        return;
      }

      lastSubmittedFingerprintRef.current = fingerprint;
      setSubmittedSummary({
        name: payload.name,
        unitType: payload.unit_type,
      });
      setStatus("success");
      setValues({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
      setUnitOverride(null);
      setErrors({});
    } catch (err) {
      const fallbackMessage =
        err instanceof Error ? err.message : "Unexpected network error.";
      setStatus("error");
      setServerError(
        `Could not connect to the enquiry service (${fallbackMessage}). Please try again.`
      );
    } finally {
      submittingRef.current = false;
    }
  };

  const handleResetAfterSuccess = () => {
    setStatus("idle");
    setSubmittedSummary(null);
    setServerError(null);
  };

  return (
    <section
      id="enquiry"
      aria-labelledby="enquiry-heading"
      className="scroll-mt-20 border-t border-stone-200 bg-[#F7F5F0] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Column: Context & Shared Amenities */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-900">
              Schedule a Site Visit
            </span>
            <h2
              id="enquiry-heading"
              className="mt-3 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl"
            >
              Arrange a Private Property Walkthrough
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              Finished exploring the 3D walkthrough and floor plans? Submit your
              preferred residence type and contact details to request an
              in-person tour or sample floorplate brochure.
            </p>

            <div className="mt-6 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                Included Community Amenities
              </p>
              <ul className="mt-3 space-y-3">
                {PROJECT_OVERVIEW.sharedAmenities.map((item) => (
                  <li key={item.name} className="text-sm">
                    <p className="font-semibold text-stone-900">{item.name}</p>
                    <p className="text-xs text-stone-600">{item.detail}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-stone-100 pt-3 text-xs text-stone-500">
                {PROJECT_OVERVIEW.disclaimer}
              </p>
            </div>
          </div>

          {/* Right Column: Supabase-Backed Lead Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
              {status === "success" && submittedSummary ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 text-emerald-950"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-700 text-sm font-bold text-white">
                      ✓
                    </span>
                    <h3 className="text-lg font-semibold">
                      Enquiry Recorded Successfully
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-emerald-900">
                    Thank you,{" "}
                    <span className="font-semibold">
                      {submittedSummary.name}
                    </span>
                    . Your interest in{" "}
                    <span className="font-semibold">
                      {submittedSummary.unitType}
                    </span>{" "}
                    has been securely saved to our enquiry register.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetAfterSuccess}
                    className="mt-5 rounded-lg bg-emerald-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-800 cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="lead-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-stone-700"
                      >
                        Full Name <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="lead-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={values.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        placeholder="e.g., Aarav Sharma"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? "lead-name-error" : undefined
                        }
                        className={`mt-1.5 w-full rounded-xl border bg-stone-50/50 px-3.5 py-2.5 text-sm text-stone-900 outline-none transition focus:bg-white focus:ring-2 ${
                          errors.name
                            ? "border-rose-500 focus:ring-rose-200"
                            : "border-stone-300 focus:border-stone-900 focus:ring-stone-200"
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="lead-name-error"
                          className="mt-1 text-xs font-medium text-rose-600"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="lead-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-stone-700"
                      >
                        Email Address <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="lead-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={values.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        placeholder="e.g., aarav@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? "lead-email-error" : undefined
                        }
                        className={`mt-1.5 w-full rounded-xl border bg-stone-50/50 px-3.5 py-2.5 text-sm text-stone-900 outline-none transition focus:bg-white focus:ring-2 ${
                          errors.email
                            ? "border-rose-500 focus:ring-rose-200"
                            : "border-stone-300 focus:border-stone-900 focus:ring-stone-200"
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="lead-email-error"
                          className="mt-1 text-xs font-medium text-rose-600"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="lead-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-stone-700"
                      >
                        Phone Number <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="lead-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        value={values.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        placeholder="e.g., +91 98765 43210"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? "lead-phone-error" : undefined
                        }
                        className={`mt-1.5 w-full rounded-xl border bg-stone-50/50 px-3.5 py-2.5 text-sm text-stone-900 outline-none transition focus:bg-white focus:ring-2 ${
                          errors.phone
                            ? "border-rose-500 focus:ring-rose-200"
                            : "border-stone-300 focus:border-stone-900 focus:ring-stone-200"
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="lead-phone-error"
                          className="mt-1 text-xs font-medium text-rose-600"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Unit Type */}
                    <div>
                      <label
                        htmlFor="lead-unit"
                        className="block text-xs font-semibold uppercase tracking-wider text-stone-700"
                      >
                        Preferred Unit Type{" "}
                        <span className="text-rose-600">*</span>
                      </label>
                      <select
                        id="lead-unit"
                        name="unit_type"
                        value={selectedUnitType}
                        onChange={(e) => handleUnitTypeChange(e.target.value)}
                        aria-invalid={Boolean(errors.unitType)}
                        className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50/50 px-3.5 py-2.5 text-sm text-stone-900 outline-none transition focus:border-stone-900 focus:bg-white focus:ring-2 focus:ring-stone-200"
                      >
                        {PROPERTY_UNITS.map((unit) => (
                          <option key={unit.id} value={unit.name}>
                            {unit.name} ({unit.priceDisplay})
                          </option>
                        ))}
                        <option value="General Enquiry / Compare All Units">
                          General Enquiry / Compare All Units
                        </option>
                      </select>
                      {errors.unitType && (
                        <p className="mt-1 text-xs font-medium text-rose-600">
                          {errors.unitType}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="lead-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-stone-700"
                    >
                      Questions or Preferred Visit Window
                    </label>
                    <textarea
                      id="lead-message"
                      name="message"
                      rows={3}
                      value={values.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      placeholder="Share preferred visit dates, floor preferences, or questions about the sample unit..."
                      aria-invalid={Boolean(errors.message)}
                      className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50/50 px-3.5 py-2.5 text-sm text-stone-900 outline-none transition focus:bg-white focus:border-stone-900 focus:ring-2 focus:ring-stone-200"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs font-medium text-rose-600">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Server Error Banner */}
                  {status === "error" && serverError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800"
                    >
                      {serverError}
                    </div>
                  )}

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-stone-500">
                      Your enquiry is stored securely for site-visit scheduling.
                    </p>
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-stone-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                    >
                      {status === "submitting" && (
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      )}
                      <span>
                        {status === "submitting"
                          ? "Submitting Enquiry..."
                          : "Book Site Visit / Enquire"}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
