"use client";

import { ArrowRight, CircleAlert, CircleCheck, LoaderCircle, Phone, RotateCcw } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { business, links, serviceOptions, whatsappWith } from "@/data/site";
import {
  emptyEnquiry,
  enquiryToText,
  validateEnquiry,
  validateField,
  type EnquiryErrors,
  type EnquiryField,
  type EnquiryInput,
} from "@/lib/enquiry";
import { SELECT_SERVICE_EVENT } from "./EnquireLink";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import styles from "./Order.module.css";

type Status =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success" }
  | { state: "error"; message: string };

const fieldOrder: EnquiryField[] = ["name", "phone", "email", "service", "quantity", "details"];

export function OrderForm() {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<EnquiryInput>(emptyEnquiry);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [touched, setTouched] = useState<Partial<Record<EnquiryField, boolean>>>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });

  const fid = (f: EnquiryField) => `${uid}-${f}`;
  const eid = (f: EnquiryField) => `${uid}-${f}-error`;

  // arriving from a service card on another page: /contact?service=…#order
  useEffect(() => {
    const service = new URLSearchParams(window.location.search).get("service");
    if (service) setValues((v) => ({ ...v, service }));
  }, []);

  // "Enquire now" links on service cards pre-select the service
  useEffect(() => {
    const onSelect = (e: Event) => {
      const service = (e as CustomEvent<string>).detail;
      if (!service) return;
      setValues((v) => ({ ...v, service }));
      setErrors((er) => ({ ...er, service: undefined }));
      if (status.state === "success") setStatus({ state: "idle" });
    };
    window.addEventListener(SELECT_SERVICE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_SERVICE_EVENT, onSelect);
  }, [status.state]);

  const update = (field: EnquiryField, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (touched[field] || errors[field]) {
      setErrors((er) => ({ ...er, [field]: validateField(field, value) }));
    }
    if (status.state === "error") setStatus({ state: "idle" });
  };

  const blur = (field: EnquiryField) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors((er) => ({ ...er, [field]: validateField(field, values[field]) }));
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status.state === "submitting") return;

    const found = validateEnquiry(values);
    setErrors(found);
    setTouched(Object.fromEntries(fieldOrder.map((f) => [f, true])));
    const firstInvalid = fieldOrder.find((f) => found[f]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(fid(firstInvalid))}`)?.focus();
      return;
    }

    const honeypot = (formRef.current?.elements.namedItem("company_website") as HTMLInputElement | null)?.value ?? "";

    setStatus({ state: "submitting" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, company_website: honeypot }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; errors?: EnquiryErrors };

      if (res.ok && data.ok) {
        setStatus({ state: "success" });
        setValues(emptyEnquiry);
        setTouched({});
        setErrors({});
      } else {
        if (data.errors) setErrors(data.errors);
        setStatus({
          state: "error",
          message: data.message || "Something went wrong while sending your enquiry.",
        });
      }
    } catch {
      setStatus({
        state: "error",
        message: "We couldn't reach the server. Please check your connection.",
      });
    }
  };

  // Move focus to the result so screen-reader and keyboard users hear it
  useEffect(() => {
    if (status.state === "success" || status.state === "error") statusRef.current?.focus();
  }, [status.state]);

  if (status.state === "success") {
    return (
      <div className={styles.success} ref={statusRef} tabIndex={-1} role="status">
        <span className={styles.successIcon}>
          <CircleCheck size={34} strokeWidth={1.75} aria-hidden="true" />
        </span>
        <h3>Thank you — your enquiry has been sent.</h3>
        <p>
          We&rsquo;ve received your requirements and will contact you shortly with pricing and timelines. For urgent
          orders, call us on <a href={links.tel}>{business.phoneDisplay}</a>.
        </p>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => setStatus({ state: "idle" })}>
          <RotateCcw size={16} aria-hidden="true" /> Send another enquiry
        </button>
      </div>
    );
  }

  const submitting = status.state === "submitting";
  const fieldProps = (f: EnquiryField) => ({
    id: fid(f),
    name: f,
    value: values[f],
    "aria-invalid": errors[f] ? true : undefined,
    "aria-describedby": errors[f] ? eid(f) : undefined,
    onBlur: () => blur(f),
    disabled: submitting,
  });

  const fieldError = (field: EnquiryField) =>
    errors[field] ? (
      <p id={eid(field)} className={styles.error}>
        <CircleAlert size={14} aria-hidden="true" /> {errors[field]}
      </p>
    ) : null;

  return (
    <form ref={formRef} className={styles.form} onSubmit={onSubmit} noValidate aria-describedby={`${uid}-note`}>
      <div className={styles.formHead}>
        <h3 className={styles.formTitle}>Request a quote</h3>
        <p id={`${uid}-note`} className={styles.formNote}>
          All fields are required.
        </p>
      </div>

      <div className={styles.fields}>
        <div className={`${styles.field} ${errors.name ? styles.invalid : ""}`}>
          <label htmlFor={fid("name")}>Full Name</label>
          <input
            {...fieldProps("name")}
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            onChange={(e) => update("name", e.target.value)}
          />
          {fieldError("name")}
        </div>

        <div className={`${styles.field} ${errors.phone ? styles.invalid : ""}`}>
          <label htmlFor={fid("phone")}>Phone Number</label>
          <input
            {...fieldProps("phone")}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            onChange={(e) => update("phone", e.target.value)}
          />
          {fieldError("phone")}
        </div>

        <div className={`${styles.field} ${styles.full} ${errors.email ? styles.invalid : ""}`}>
          <label htmlFor={fid("email")}>Email</label>
          <input
            {...fieldProps("email")}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@company.com"
            onChange={(e) => update("email", e.target.value)}
          />
          {fieldError("email")}
        </div>

        <div className={`${styles.field} ${errors.service ? styles.invalid : ""}`}>
          <label htmlFor={fid("service")}>Required Printing Service</label>
          <div className={styles.selectWrap}>
            <select
              {...fieldProps("service")}
              className={values.service ? undefined : styles.placeholderSelect}
              onChange={(e) => update("service", e.target.value)}
            >
              <option value="" disabled>
                Select a service
              </option>
              {serviceOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
          {fieldError("service")}
        </div>

        <div className={`${styles.field} ${errors.quantity ? styles.invalid : ""}`}>
          <label htmlFor={fid("quantity")}>Quantity</label>
          <input
            {...fieldProps("quantity")}
            type="number"
            inputMode="numeric"
            min={1}
            step={1}
            placeholder="e.g. 500"
            onChange={(e) => update("quantity", e.target.value)}
          />
          {fieldError("quantity")}
        </div>

        <div className={`${styles.field} ${styles.full} ${errors.details ? styles.invalid : ""}`}>
          <label htmlFor={fid("details")}>Description / Requirements</label>
          <textarea
            {...fieldProps("details")}
            rows={4}
            placeholder="Size, paper, colours, finishing, delivery date…"
            onChange={(e) => update("details", e.target.value)}
          />
          {fieldError("details")}
        </div>

        {/* Honeypot — hidden from people, tempting to bots */}
        <div className={styles.honeypot} aria-hidden="true">
          <label htmlFor={`${uid}-website`}>Company website</label>
          <input id={`${uid}-website`} name="company_website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      {status.state === "error" && (
        <div className={styles.alert} ref={statusRef} tabIndex={-1} role="alert">
          <CircleAlert size={20} aria-hidden="true" className={styles.alertIcon} />
          <div>
            <p className={styles.alertTitle}>Your enquiry was not sent.</p>
            <p>
              {status.message} Please send it on WhatsApp or call us — your details will be included.
            </p>
            <div className={styles.alertActions}>
              <a
                href={whatsappWith(`Hello ${business.name}, I'd like a quote.\n\n${enquiryToText(values)}`)}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.alertLink}
              >
                <WhatsAppIcon size={16} aria-hidden="true" /> Send on WhatsApp
              </a>
              <a href={links.tel} className={styles.alertLink}>
                <Phone size={16} aria-hidden="true" /> Call {business.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}

      <button type="submit" className={`btn btn-primary btn-block ${styles.submit}`} disabled={submitting}>
        {submitting ? (
          <>
            <LoaderCircle size={18} className={styles.spin} aria-hidden="true" /> Sending your request…
          </>
        ) : (
          <>
            Request a Quote <ArrowRight size={18} aria-hidden="true" />
          </>
        )}
      </button>
      <p className={styles.privacy}>We only use your details to respond to this enquiry.</p>
    </form>
  );
}
