import { z } from "zod";
import { deliverLeadNotification } from "@/lib/leadDelivery";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Enter a valid email address").max(180),
  service: z.string().trim().min(1, "Please select a project type").max(120),
  budget: z.string().trim().max(120).optional().default(""),
  details: z
    .string()
    .trim()
    .min(10, "Please share a few details (at least 10 characters)")
    .max(4000),
  business_name: z.string().trim().max(160).optional().default(""),
  phone: z.string().trim().max(40).optional().default(""),
  // Honeypot anti-spam field (must remain empty)
  website: z.string().optional().default(""),
});

export async function POST(request) {
  let rawBody;
  try {
    rawBody = await request.json();
  } catch {
    return Response.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(rawBody);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues?.[0]?.message || "Invalid form data.";
    return Response.json(
      {
        ok: false,
        error: firstIssue,
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Silent discard for bots filling the honeypot field
  if (data.website && data.website.trim().length > 0) {
    return Response.json({ ok: true, filtered: true }, { status: 200 });
  }

  const textBody = [
    "New Project Inquiry — Agency0101",
    "----------------------------------------",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Business: ${data.business_name || "Not provided"}`,
    `Phone / WhatsApp: ${data.phone || "Not provided"}`,
    `Project Type: ${data.service}`,
    `Budget Range: ${data.budget || "Not specified"}`,
    "",
    "Message:",
    data.details,
  ].join("\n");

  try {
    const delivery = await deliverLeadNotification({
      subject: `[Agency0101 Inquiry] ${data.service} — ${data.name}`,
      replyTo: data.email,
      textBody,
      formspreePayload: {
        name: data.name,
        email: data.email,
        business_name: data.business_name,
        phone: data.phone,
        project_type: data.service,
        budget_range: data.budget,
        message: data.details,
        _subject: `[Agency0101 Inquiry] ${data.service} — ${data.name}`,
      },
    });

    if (!delivery.delivered) {
      return Response.json(
        {
          ok: false,
          code: "PROVIDER_NOT_CONFIGURED",
          error:
            "Contact delivery is not configured on the server yet. Please use WhatsApp or direct email below while we finalize mail routing.",
        },
        { status: 503 }
      );
    }

    return Response.json(
      { ok: true, provider: delivery.provider },
      { status: 200 }
    );
  } catch (err) {
    console.error("[api/contact] delivery failed:", err);
    return Response.json(
      {
        ok: false,
        error:
          "We could not deliver your inquiry right now. Please try again or reach us directly via WhatsApp or email.",
      },
      { status: 502 }
    );
  }
}
