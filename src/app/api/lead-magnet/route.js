import { z } from "zod";
import { deliverLeadNotification } from "@/lib/leadDelivery";

const leadMagnetSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address").max(180),
  name: z.string().trim().max(120).optional().default(""),
  // Honeypot anti-spam field
  company_website: z.string().optional().default(""),
});

export async function POST(request) {
  let rawBody;
  try {
    rawBody = await request.json();
  } catch {
    return Response.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = leadMagnetSchema.safeParse(rawBody);
  if (!parsed.success) {
    return Response.json(
      {
        ok: false,
        error: parsed.error.issues?.[0]?.message || "Valid email is required.",
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Silent bot discard
  if (data.company_website && data.company_website.trim().length > 0) {
    return Response.json({ ok: true, filtered: true }, { status: 200 });
  }

  // Forward lead notification if provider is configured; never block download on missing provider
  try {
    await deliverLeadNotification({
      subject: `[Agency0101 Checklist Download] ${data.email}`,
      replyTo: data.email,
      textBody: [
        "New Lead Magnet Download — Free Website Audit Checklist",
        `Email: ${data.email}`,
        `Name: ${data.name || "Not provided"}`,
        `Captured At: ${new Date().toISOString()}`,
      ].join("\n"),
      formspreePayload: {
        email: data.email,
        name: data.name,
        lead_magnet: "Free Website Audit Checklist",
      },
    });
  } catch (err) {
    console.warn("[api/lead-magnet] notification warning:", err);
  }

  return Response.json(
    {
      ok: true,
      downloadUrl: "/downloads/Agency0101-Website-Audit-Checklist.html",
      fileName: "Agency0101-Website-Audit-Checklist.html",
    },
    { status: 200 }
  );
}
