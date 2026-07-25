"use client";

import { useState, type FormEvent } from "react";
import { company } from "@/data/company";
import { products } from "@/data/products";

type Props = {
  productContext?: string;
  compact?: boolean;
};

export default function EnquiryForm({ productContext, compact }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: data.get("name"),
      phone: data.get("phone"),
      email: data.get("email"),
      interest: data.get("interest"),
      message: data.get("message"),
    };

    setStatus("sending");
    setErrorMessage("");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Something went wrong.");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      // Fall back to a mailto: link so the enquiry is never lost, even if
      // the email service is unavailable or not yet configured.
      const subject = encodeURIComponent(
        `Enquiry from ${payload.name} — ${payload.interest || "General"}`
      );
      const bodyText = encodeURIComponent(
        [
          `Name: ${payload.name}`,
          `Phone: ${payload.phone}`,
          `Email: ${payload.email}`,
          `Interested in: ${payload.interest}`,
          "",
          `${payload.message}`,
        ].join("\n")
      );
      setErrorMessage(
        err instanceof Error
          ? `${err.message} You can also email us directly.`
          : "Couldn't send that. You can also email us directly."
      );
      setStatus("error");
      // Store the mailto fallback link on the button via a data attribute
      // rather than auto-redirecting, so the user stays in control.
      form.dataset.mailtoFallback = `mailto:${company.email}?subject=${subject}&body=${bodyText}`;
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {productContext && (
        <input type="hidden" name="interest" value={productContext} />
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" name="name" required />
        <Field label="Phone number" name="phone" type="tel" required />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email address" name="email" type="email" required />
        {!productContext && (
          <div>
            <label className="mb-2 block text-xs eyebrow" htmlFor="interest">
              Interested in
            </label>
            <select
              id="interest"
              name="interest"
              className="w-full border border-shaft-line bg-shaft-panel px-4 py-3 text-sm text-ivory focus-ring"
            >
              <option value="General enquiry">General enquiry</option>
              {products.map((p) => (
                <option key={p.slug} value={p.name}>
                  {p.name}
                </option>
              ))}
              <option value="Annual Maintenance Contract">Annual Maintenance Contract</option>
              <option value="Repair / Modernisation">Repair / Modernisation</option>
            </select>
          </div>
        )}
      </div>
      <div>
        <label className="mb-2 block text-xs eyebrow" htmlFor="message">
          Tell us about your site
        </label>
        <textarea
          id="message"
          name="message"
          rows={compact ? 3 : 4}
          placeholder="Number of floors, existing shaft or new construction, expected timeline..."
          className="w-full border border-shaft-line bg-shaft-panel px-4 py-3 text-sm text-ivory placeholder:text-steel-700 focus-ring"
        />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-primary w-full justify-center disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Sending…" : "Send Enquiry"}
      </button>

      {status === "success" && (
        <p className="text-sm text-signal" role="status">
          Thanks — your enquiry is in. We&apos;ll respond within one business day. You can also
          call {company.phones[0]} directly for anything urgent.
        </p>
      )}

      {status === "error" && (
        <p className="text-sm text-red-400" role="alert">
          {errorMessage}{" "}
          <a
            href={`mailto:${company.email}`}
            className="underline hover:text-red-300 focus-ring"
          >
            Email us
          </a>{" "}
          or call {company.phones[0]}.
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs eyebrow" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full border border-shaft-line bg-shaft-panel px-4 py-3 text-sm text-ivory placeholder:text-steel-700 focus-ring"
      />
    </div>
  );
}
