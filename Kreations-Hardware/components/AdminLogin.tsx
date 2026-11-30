"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowUpRight, Eye, EyeOff, LoaderCircle, LockKeyhole } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

export function AdminLogin() {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    try {
      const response = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to sign in.");
      window.location.href = "/admin";
    } catch (err) { setError(err instanceof Error ? err.message : "Unable to sign in."); setBusy(false); }
  }
  return <div className="admin-login"><div className="admin-login__visual"><span className="admin-login__grid" /><span className="admin-login__orbit" /><div className="admin-login__visual-copy"><BrandMark inverse /><p>THE DETAIL IS<br /><em>IN GOOD HANDS.</em></p><span>PRIVATE ADMINISTRATION / 01—01</span></div><span className="admin-login__visual-foot">KREATIONS HARDWARE — DIGITAL SHOWROOM</span></div><div className="admin-login__form-side"><Link className="admin-login__back" href="/"><ArrowLeft size={15} /> Back to the showroom</Link><div className="admin-login__form-wrap"><span className="admin-login__lock"><LockKeyhole size={20} /></span><span className="eyebrow">PRIVATE ADMINISTRATION</span><h1>Welcome<br /><em>back.</em></h1><p>Sign in to manage verified product information, catalogues and wholesale enquiries.</p><form onSubmit={submit}><label>Password<input autoComplete="current-password" type={show ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} required minLength={1} placeholder="Enter your admin password" /></label><button type="button" className="admin-login__show" onClick={() => setShow((value) => !value)} aria-label={show ? "Hide password" : "Show password"}>{show ? <EyeOff size={16} /> : <Eye size={16} />}</button>{error && <p className="admin-login__error" role="alert">{error}</p>}<button className="button button--dark admin-login__submit" type="submit" disabled={busy}>{busy ? <><LoaderCircle size={16} className="spin" /> Signing in…</> : <>Sign in <ArrowUpRight size={16} /></>}</button></form><div className="admin-login__foot"><span>SECURE SESSION · HTTP-ONLY COOKIE</span><span>NO E-COMMERCE FEATURES</span></div></div></div></div>;
}
