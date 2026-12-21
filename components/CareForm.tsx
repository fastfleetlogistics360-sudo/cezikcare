"use client";
import { FormEvent, useState } from "react";

const initial = { fullName: "", phone: "", email: "", state: "Lagos", city: "", careType: "", contactMethod: "Phone", timeframe: "", enquiry: "", consent: false };
export default function CareForm() {
  const [form, setForm] = useState(initial); const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const change = (name: keyof typeof form, value: string | boolean) => setForm((x) => ({ ...x, [name]: value }));
  async function submit(e: FormEvent) { e.preventDefault(); setStatus("sending"); try { const r = await fetch("/api/care-requests", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) }); if (!r.ok) throw new Error(); setStatus("done"); setForm(initial); } catch { setStatus("error"); } }
  if (status === "done") return <div className="form-success"><span>Request received</span><h3>Thank you for reaching out.</h3><p>We’ll use your preferred contact method to follow up about your enquiry.</p><button onClick={() => setStatus("idle")}>Send another request</button></div>;
  return <form className="care-form" onSubmit={submit}>
    <div className="form-grid"><Field label="Full name" required value={form.fullName} onChange={(v) => change("fullName", v)} /><Field label="Phone number" required type="tel" value={form.phone} onChange={(v) => change("phone", v)} /><Field label="Email address" type="email" value={form.email} onChange={(v) => change("email", v)} /><Field label="City or area" required value={form.city} onChange={(v) => change("city", v)} />
      <label>State<select value={form.state} onChange={(e) => change("state", e.target.value)}><option>Lagos</option><option>Other</option></select></label>
      <label>Type of care<select required value={form.careType} onChange={(e) => change("careType", e.target.value)}><option value="">Select a care need</option><option>Home healthcare</option><option>Elderly care</option><option>Post-hospitalisation support</option><option>Corporate healthcare coordination</option></select></label>
      <label>Preferred contact<select value={form.contactMethod} onChange={(e) => change("contactMethod", e.target.value)}><option>Phone</option><option>WhatsApp</option><option>Email</option></select></label><Field label="Preferred date or timeframe" required value={form.timeframe} onChange={(v) => change("timeframe", v)} />
    </div><label>How can we help?<textarea value={form.enquiry} onChange={(e) => change("enquiry", e.target.value)} maxLength={1500} placeholder="Please don’t include medical records, diagnoses, or prescription details." /></label>
    <label className="consent"><input type="checkbox" required checked={form.consent} onChange={(e) => change("consent", e.target.checked)} /> <span>I agree that CEZIK CARE may use these details to respond to my enquiry in line with its privacy policy.</span></label>
    {status === "error" && <p className="form-error">We couldn’t send your request. Please try again shortly.</p>}<button className="button dark" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send care request"}</button>
  </form>;
}
function Field({ label, value, onChange, type = "text", required = false }: { label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean }) { return <label>{label}<input type={type} required={required} value={value} onChange={(e) => onChange(e.target.value)} /></label>; }
