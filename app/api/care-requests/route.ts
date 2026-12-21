import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
const clean = (value: unknown, max: number) => typeof value === "string" ? value.trim().slice(0, max) : "";
export async function POST(request: Request) {
  try { const body = await request.json(); const full_name = clean(body.fullName, 120), phone = clean(body.phone, 40), city = clean(body.city, 100), care_type = clean(body.careType, 100), preferred_timeframe = clean(body.timeframe, 160); if (!full_name || !phone || !city || !care_type || !preferred_timeframe || body.consent !== true) return NextResponse.json({ error: "Please complete the required fields." }, { status: 400 });
    const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY; if (!url || !key) return NextResponse.json({ error: "Care requests are not configured yet." }, { status: 503 });
    const supabase = createClient(url, key); const { error } = await supabase.from("care_requests").insert({ full_name, phone, email: clean(body.email, 254) || null, state: clean(body.state, 80), city, care_type, preferred_contact_method: clean(body.contactMethod, 40), preferred_timeframe, enquiry: clean(body.enquiry, 1500) || null, consent_at: new Date().toISOString() }); if (error) throw error; return NextResponse.json({ ok: true }, { status: 201 });
  } catch { return NextResponse.json({ error: "Unable to submit request." }, { status: 500 }); }
}
