"use client";

// Free market analysis request. The fields are the ones their current site asks
// for (statewidemio.com/market.htm). Their "Buildings or no buildings" is
// asked as "What's on the property?" (Chris, 2026-11-26). DEMO: nothing is sent anywhere; submitting
// shows the confirmation only. Hook this to email when the site goes live.

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { statewide } from "@/lib/statewide";

type Fields = { owner: string; street: string; buildings: "Home or buildings" | "Vacant land" | ""; phone: string; email: string; mailing: string };
type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { owner: "", street: "", buildings: "", phone: "", email: "", mailing: "" };

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (!f.owner.trim()) e.owner = "Enter the property owner's name.";
  if (!f.street.trim()) e.street = "Enter the property's street address.";
  if (!f.buildings) e.buildings = "Choose home or buildings, or vacant land.";
  if (f.phone.replace(/\D/g, "").length < 10) e.phone = "Enter a phone number with area code.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Enter an email address like name@example.com.";
  if (!f.mailing.trim()) e.mailing = "Enter your mailing address.";
  return e;
}

function Field({
  id,
  label,
  error,
  ...input
}: { id: keyof Fields; label: string; error?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[15px] font-bold text-ink">
        {label}
      </label>
      <input
        id={id}
        name={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`h-[54px] w-full rounded-xl border-2 bg-white px-4 text-[17px] text-ink outline-none transition-colors placeholder:text-slate/70 focus:border-navy ${error ? "border-[var(--error-red)]" : "border-rule"}`}
        {...input}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[14px] font-semibold text-[var(--error-red)]">
          {error}
        </p>
      )}
    </div>
  );
}

export default function MarketAnalysisForm() {
  const [f, setF] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const done = useRef<HTMLDivElement>(null);

  // The form is long on phones; bring the confirmation into view.
  useEffect(() => {
    if (sent) done.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [sent]);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setF((prev) => ({ ...prev, [k]: e.target.value }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(f);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(first === "buildings" ? "buildings-yes" : first)?.focus();
      return;
    }
    setSent(true);
  };

  if (sent) {
    return (
      <div ref={done} className="rounded-[22px] bg-white p-8 shadow-[0_30px_60px_-30px_rgba(11,29,46,0.4)] md:p-10" role="status">
        <span className="rider inline-block">Request received</span>
        <h2 className="display mt-6 text-[36px] text-ink">Free Market Analysis</h2>
        <dl className="mt-6 divide-y divide-rule border-y border-rule">
          {[
            ["Property owner", f.owner],
            ["Property", `${f.street} · ${f.buildings}`],
            ["Phone", f.phone],
            ["Email", f.email],
            ["Mailing address", f.mailing],
          ].map(([k, v]) => (
            <div key={k} className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3">
              <dt className="text-slate">{k}</dt>
              <dd className="font-bold text-ink">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 flex flex-wrap gap-5 pl-2">
          <a href={statewide.phoneHref} className="btn btn-primary">
            Call {statewide.phone}
          </a>
          <Link href="/listings" className="btn btn-outline">
            See Listings
          </Link>
        </div>
      </div>
    );
  }

  const choice = (value: Fields["buildings"], id: string) => (
    <button
      type="button"
      id={id}
      role="radio"
      aria-checked={f.buildings === value}
      onClick={() => {
        setF((prev) => ({ ...prev, buildings: value }));
        if (errors.buildings) setErrors((prev) => ({ ...prev, buildings: undefined }));
      }}
      className={`h-[50px] flex-1 rounded-[10px] text-[16px] font-bold transition-colors ${f.buildings === value ? "bg-navy text-white" : "text-ink hover:bg-haze"}`}
    >
      {value}
    </button>
  );

  return (
    <form noValidate onSubmit={submit} className="rounded-[22px] bg-white p-7 shadow-[0_30px_60px_-30px_rgba(11,29,46,0.4)] md:p-10">
      <fieldset>
        <legend className="label">Subject Property Info</legend>
        <div className="mt-5 space-y-5">
          <Field id="owner" label="Name of property owner" autoComplete="name" value={f.owner} onChange={set("owner")} error={errors.owner} />
          <Field id="street" label="Street address of property" autoComplete="street-address" value={f.street} onChange={set("street")} error={errors.street} />
          <div>
            <span id="buildings-label" className="mb-2 block text-[15px] font-bold text-ink">
              What&rsquo;s on the property?
            </span>
            <div
              role="radiogroup"
              aria-labelledby="buildings-label"
              className={`flex flex-col gap-1.5 rounded-xl border-2 bg-white p-1 min-[420px]:flex-row ${errors.buildings ? "border-[var(--error-red)]" : "border-rule"}`}
            >
              {choice("Home or buildings", "buildings-yes")}
              {choice("Vacant land", "buildings-no")}
            </div>
            {errors.buildings && <p className="mt-1.5 text-[14px] font-semibold text-[var(--error-red)]">{errors.buildings}</p>}
          </div>
        </div>
      </fieldset>

      <fieldset className="mt-9 border-t border-rule pt-8">
        <legend className="label float-left w-full">Your Info</legend>
        <div className="clear-both space-y-5 pt-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="phone" label="Phone Number" type="tel" inputMode="tel" autoComplete="tel" value={f.phone} onChange={set("phone")} error={errors.phone} />
            <Field id="email" label="Email Address" type="email" inputMode="email" autoComplete="email" value={f.email} onChange={set("email")} error={errors.email} />
          </div>
          <Field id="mailing" label="Mailing Address" autoComplete="street-address" value={f.mailing} onChange={set("mailing")} error={errors.mailing} />
        </div>
      </fieldset>

      <div className="mt-9 pl-2">
        <button type="submit" className="btn btn-primary w-full sm:w-auto">
          Request a Free Market Analysis
        </button>
      </div>
    </form>
  );
}
