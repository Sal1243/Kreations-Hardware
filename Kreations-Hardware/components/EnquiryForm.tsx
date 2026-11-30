"use client";

import { useState } from "react";
import { ArrowUpRight, Check, LoaderCircle } from "lucide-react";
import type { EnquiryType } from "@/lib/types";

export function EnquiryForm({ type = "contact", initialProduct = "", submitLabel = "Send enquiry", compact = false, allowEnquiryTypeSelection = false }: { type?: EnquiryType; initialProduct?: string; submitLabel?: string; compact?: boolean; allowEnquiryTypeSelection?: boolean }) {
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [selectedType, setSelectedType] = useState<EnquiryType>(type);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setState("sending");
    setMessage("");
    const payload = Object.fromEntries(formData.entries());
    payload.type = selectedType;
    payload.source = typeof window !== "undefined" ? window.location.pathname : "website";
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Your enquiry could not be sent.");
      setState("success");
      setMessage(result.message || "Thank you. Your enquiry has been received.");
      form.reset();
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Unable to send your enquiry. Please try again.");
    }
  }

  if (state === "success") return <div className="form-success" role="status"><span className="form-success__icon"><Check size={20} /></span><div><strong>Thank you. We have your enquiry.</strong><p>{message}</p><button type="button" className="text-link" onClick={() => { setState("idle"); setMessage(""); }}>Send another <ArrowUpRight size={15} /></button></div></div>;

  return <form className={`enquiry-form${compact ? " enquiry-form--compact" : ""}`} onSubmit={handleSubmit}>
    {allowEnquiryTypeSelection && <label className="field form-type-field"><span>What do you need?</span><select name="type" value={selectedType} onChange={(event) => setSelectedType(event.target.value as EnquiryType)}><option value="wholesale">Wholesale enquiry</option><option value="quote">Request a quotation</option></select></label>}
    <div className="form-grid">
      <label className="field"><span>Your name <b>*</b></span><input name="name" autoComplete="name" placeholder="Name" required minLength={2} maxLength={100} /></label>
      <label className="field"><span>Company <small>Optional</small></span><input name="company" autoComplete="organization" placeholder="Company or studio" maxLength={120} /></label>
      <label className="field"><span>Email address <b>*</b></span><input name="email" type="email" autoComplete="email" placeholder="you@company.com" required maxLength={254} /></label>
      <label className="field"><span>Phone number <b>*</b></span><input name="phone" type="tel" autoComplete="tel" placeholder="Include country code" required minLength={7} maxLength={30} /></label>
      <label className="field field--full"><span>Products or categories of interest <small>Optional · list multiple if useful</small></span><input name="product" defaultValue={initialProduct} placeholder="Tell us what you are looking for" maxLength={320} /></label>
      <label className="field"><span>Quantity requirement <small>Optional</small></span><input name="quantity" placeholder="Approximate or per-line quantities" maxLength={80} /></label>
      <label className="field field--full"><span>How can we help? <b>*</b></span><textarea name="message" rows={compact ? 3 : 4} placeholder="Share a little about your project or requirement…" required minLength={10} maxLength={3000} /></label>
    </div>
    <label className="honeypot" aria-hidden="true">Leave this field blank<input tabIndex={-1} autoComplete="off" name="website" /></label>
    {state === "error" && <p className="form-error" role="alert">{message}</p>}
    <div className="form-actions"><button className="button button--dark" type="submit" disabled={state === "sending"}>{state === "sending" ? <><LoaderCircle className="spin" size={16} /> Sending…</> : <>{submitLabel} <ArrowUpRight size={16} /></>}</button><small>We’ll use these details to manage and respond to your enquiry.</small></div>
  </form>;
}
