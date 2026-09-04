"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import {
  validateField,
  type FieldErrors,
  type LeadInput,
} from "@/lib/validation";
import { form, hero, finalCta, registerPage, offerPage } from "@/lib/content";
import { cn } from "@/lib/cn";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import PaymentBadges from "@/components/ui/PaymentBadges";

type LeadFormProps = {
  source: "hero" | "cta_band" | "register" | "offer";
  className?: string;
};

type Status = "idle" | "submitting" | "success" | "error";

const MIN_SUBMIT_MS = 2000;

const INITIAL: LeadInput = {
  fname: "",
  lname: "",
  email: "",
  fullphone: "",
  phone_country: form.phone.defaultCode,
  language: "",
  only_countries: "",
  subid: "",
  form_token: "",
  website: "",
  utm_source: "",
  utm_medium: "",
  utm_campaign: "",
  utm_term: "",
  utm_content: "",
  referrer: "",
};

const REQUIRED_FIELDS = ["fname", "lname", "email", "fullphone"] as const;

const HIDDEN_FIELDS: Array<keyof LeadInput> = [
  "language",
  "only_countries",
  "subid",
  "form_token",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "referrer",
];

export default function LeadForm({ source, className }: LeadFormProps) {
  const copy =
    source === "hero"
      ? hero.form
      : source === "register"
        ? registerPage.form
        : source === "offer"
          ? offerPage.form
          : finalCta.form;
  const [status, setStatus] = useState<Status>("idle");
  const [formError, setFormError] = useState<string | null>(null);
  const [values, setValues] = useState<LeadInput>(INITIAL);
  const [errors, setErrors] = useState<FieldErrors>({});
  const startedAtRef = useRef<number>(Date.now());

  const setField = (name: keyof LeadInput, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    // Once a field has an error, re-validate live so it clears as the user types.
    setErrors((e) => {
      if (!e[name]) return e;
      const msg = validateField(name, value);
      const next = { ...e };
      if (msg) next[name] = msg;
      else delete next[name];
      return next;
    });
  };

  const blurField = (name: keyof LeadInput) => {
    const msg = validateField(name, values[name]);
    setErrors((e) => {
      const next = { ...e };
      if (msg) next[name] = msg;
      else delete next[name];
      return next;
    });
  };

  // Capture UTM params, referrer, and affiliate tokens from the URL once.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const patch: Partial<LeadInput> = {};
    const set = (name: keyof LeadInput, value: string | null) => {
      if (value) patch[name] = value;
    };

    set("utm_source", params.get("utm_source"));
    set("utm_medium", params.get("utm_medium"));
    set("utm_campaign", params.get("utm_campaign"));
    set("utm_term", params.get("utm_term"));
    set("utm_content", params.get("utm_content"));
    set("language", params.get("language"));
    set("subid", params.get("subid"));
    set("form_token", params.get("form_token"));
    set("only_countries", params.get("only_countries"));
    set("referrer", document.referrer || null);

    if (Object.keys(patch).length > 0) {
      setValues((v) => ({ ...v, ...patch }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;

    // Validate all required fields before submitting.
    const nextErrors: FieldErrors = {};
    for (const name of REQUIRED_FIELDS) {
      const msg = validateField(name, values[name]);
      if (msg) nextErrors[name] = msg;
    }
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const first = REQUIRED_FIELDS.find((n) => nextErrors[n]);
      if (first) {
        const id =
          first === "fullphone"
            ? "lead-phone"
            : first === "email"
              ? "lead-email"
              : first === "lname"
                ? "lead-lname"
                : "lead-fname";
        document.getElementById(id)?.focus();
      }
      return;
    }

    if (Date.now() - startedAtRef.current < MIN_SUBMIT_MS) {
      setStatus("error");
      setFormError(form.errors.tooFast);
      return;
    }

    setStatus("submitting");
    setFormError(null);

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, form_source: source }),
      });
      const data = await res.json();

      if (data?.ok) {
        setStatus("success");
      } else {
        setStatus("error");
        setFormError(data?.error ?? form.errors.submitFailed);
      }
    } catch {
      setStatus("error");
      setFormError(form.errors.submitFailed);
    }
  };

  if (status === "success") {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-center gap-4 rounded-card border border-line bg-surface px-6 py-12 text-center",
          className,
        )}
        role="status"
      >
        <span className="grid h-14 w-14 place-items-center rounded-full bg-brand/15 text-brand">
          <CheckCircle2 className="h-8 w-8" aria-hidden />
        </span>
        <div className="flex flex-col gap-2">
          <p className="text-h3 text-ink">{copy.successTitle}</p>
          <p className="text-body text-ink-muted">{copy.successBody}</p>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className={cn(
        "flex flex-col gap-4 rounded-card border border-line bg-surface p-6 shadow-card-lg",
        className,
      )}
    >
      <p className="text-h3 text-ink">{copy.heading}</p>

      {/* Honeypot — hidden from humans, filled by bots. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={values.website}
        onChange={(e) => setField("website", e.target.value)}
        className="absolute -left-[9999px] h-px w-px opacity-0"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          id="lead-fname"
          name="fname"
          label={form.fields.fname.label}
          placeholder={form.fields.fname.placeholder}
          autoComplete="given-name"
          value={values.fname}
          onChange={(e) => setField("fname", e.target.value)}
          onBlur={() => blurField("fname")}
          error={errors.fname}
        />
        <Input
          id="lead-lname"
          name="lname"
          label={form.fields.lname.label}
          placeholder={form.fields.lname.placeholder}
          autoComplete="family-name"
          value={values.lname}
          onChange={(e) => setField("lname", e.target.value)}
          onBlur={() => blurField("lname")}
          error={errors.lname}
        />
      </div>

      <Input
        id="lead-email"
        name="email"
        type="email"
        label={form.fields.email.label}
        placeholder={form.fields.email.placeholder}
        autoComplete="email"
        value={values.email}
        onChange={(e) => setField("email", e.target.value)}
        onBlur={() => blurField("email")}
        error={errors.email}
      />

      <div className="flex flex-col gap-1.5">
        <label htmlFor="lead-phone" className="text-small font-medium text-ink-muted">
          {form.fields.fullphone.label}
        </label>
        <div className="flex gap-2">
          <div
            className={cn(
              "flex items-center rounded-control border bg-base/60 px-2 transition-colors focus-within:border-brand",
              errors.fullphone ? "border-danger/70" : "border-line",
            )}
          >
            <label htmlFor="lead-phone-country" className="sr-only">
              {form.phone.countryLabel}
            </label>
            <select
              id="lead-phone-country"
              name="phone_country"
              aria-label={form.phone.countryLabel}
              value={values.phone_country}
              onChange={(e) => setField("phone_country", e.target.value)}
              className="h-12 w-[6.5rem] bg-transparent text-body text-ink focus:outline-none"
            >
              {form.phone.codes.map((c) => (
                <option key={c.code} value={c.code} className="bg-surface text-ink">
                  {c.flag} {c.code}
                </option>
              ))}
            </select>
          </div>
          <div
            className={cn(
              "flex flex-1 items-center rounded-control border bg-base/60 px-3.5 transition-colors focus-within:border-brand",
              errors.fullphone ? "border-danger/70" : "border-line",
            )}
          >
            <input
              id="lead-phone"
              name="fullphone"
              type="tel"
              placeholder={form.fields.fullphone.placeholder}
              autoComplete="tel-national"
              value={values.fullphone}
              onChange={(e) => setField("fullphone", e.target.value)}
              onBlur={() => blurField("fullphone")}
              aria-invalid={errors.fullphone ? true : undefined}
              aria-describedby={errors.fullphone ? "lead-phone-error" : undefined}
              className="h-12 w-full bg-transparent text-body text-ink placeholder:text-ink-faint focus:outline-none"
            />
          </div>
        </div>
        {errors.fullphone ? (
          <p id="lead-phone-error" className="text-small text-danger" role="alert">
            {errors.fullphone}
          </p>
        ) : null}
      </div>

      {/* Hidden forwarding fields */}
      {HIDDEN_FIELDS.map((name) => (
        <input
          key={name}
          type="hidden"
          name={name}
          value={values[name]}
          onChange={(e) => setField(name, e.target.value)}
        />
      ))}

      {formError ? (
        <p
          className="rounded-control border border-danger/30 bg-danger/10 px-3.5 py-2.5 text-small text-danger"
          role="alert"
        >
          {formError}
        </p>
      ) : null}

      <Button
        type="submit"
        size="lg"
        className="w-full"
        disabled={status === "submitting"}
        icon={
          status === "submitting" ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
          ) : undefined
        }
      >
        {status === "submitting" ? "Submitting…" : copy.button}
      </Button>

      {/* Trust signals adjacent to the form */}
      <div className="flex flex-col gap-3 border-t border-line pt-4">
        <PaymentBadges compact={false} eager className="justify-center" />
        <p className="text-small leading-relaxed text-ink-faint">
          {form.legal.prefix}{" "}
          <a
            href={form.legal.privacy.href}
            className="font-medium text-ink-muted underline underline-offset-2 transition-colors hover:text-ink"
          >
            {form.legal.privacy.label}
          </a>{" "}
          {form.legal.and}{" "}
          <a
            href={form.legal.terms.href}
            className="font-medium text-ink-muted underline underline-offset-2 transition-colors hover:text-ink"
          >
            {form.legal.terms.label}
          </a>
          .
        </p>
      </div>
    </form>
  );
}
