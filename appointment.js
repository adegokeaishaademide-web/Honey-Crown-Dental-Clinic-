// Vercel serverless function: POST /api/appointment  ->  email via Resend
const HC = require("../public/js/config.js");

const clean = (v, max) => String(v ?? "").replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, "").trim().slice(0, max);
const line = (v, max) => clean(v, max).replace(/\n/g, " ");

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ ok: false, error: "Method not allowed" });
  const b = req.body && typeof req.body === "object" ? req.body : {};
  if (b.website) return res.status(400).json({ ok: false, error: "Request rejected" }); // spam trap

  const name = line(b.name, 80), phone = line(b.phone, 20), email = line(b.email, 120);
  const date = line(b.date, 10), time = line(b.time, 5), message = clean(b.message, 1000);
  const service = HC.services.find(s => s.id === b.service);
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Lagos" }).format(new Date());

  if (name.length < 2 || !/^\+?[\d\s()-]{7,20}$/.test(phone) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !service || !/^\d{4}-\d{2}-\d{2}$/.test(date) || date < today || !/^\d{2}:\d{2}$/.test(time))
    return res.status(400).json({ ok: false, error: "Please check your details and try again." });

  const { RESEND_API_KEY, FROM_EMAIL, TO_EMAIL } = process.env;
  if (!RESEND_API_KEY || !FROM_EMAIL) {
    console.error("Missing RESEND_API_KEY or FROM_EMAIL");
    return res.status(503).json({ ok: false, error: "Online booking is not set up yet." });
  }

  const submitted = new Date().toLocaleString("en-NG", { timeZone: "Africa/Lagos", dateStyle: "full", timeStyle: "short" });
  const text = `NEW APPOINTMENT REQUEST

Patient Information:

Full Name: ${name}
Phone Number: ${phone}
Email Address: ${email}
Selected Service: ${service.name}
Preferred Appointment Date: ${date}
Preferred Appointment Time: ${time} (WAT)
Additional Message: ${message || "None"}

Submission Date and Time: ${submitted} (WAT)

This is a request only. Please contact the patient to confirm.`;

  try {
    const headers = { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" };
    const key = line(b.requestId, 64);
    if (key) headers["Idempotency-Key"] = key; // stops duplicate emails on retry
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST", headers, signal: AbortSignal.timeout(9000),
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [TO_EMAIL || "honeycrowndentalclinic@gmail.com"],
        reply_to: email,
        subject: "New Appointment Request - Honey Crown Dental Clinic",
        text
      })
    });
    if (!r.ok) { console.error("Resend error", r.status, await r.text()); return res.status(502).json({ ok: false, error: "We could not send your request." }); }
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error("Send failed", e.message);
    return res.status(502).json({ ok: false, error: "We could not send your request." });
  }
};
