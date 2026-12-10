import { agency } from "@/data/siteConfig";

/**
 * Sends a validated lead/inquiry payload via Resend or Formspree when configured.
 * Returns { delivered: boolean, provider?: string, reason?: string }.
 */
export async function deliverLeadNotification({
  subject,
  replyTo,
  textBody,
  formspreePayload,
}) {
  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || agency.email;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Agency0101 <onboarding@resend.dev>";

  if (resendKey) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: replyTo || undefined,
        subject,
        text: textBody,
      }),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "Resend request failed");
      throw new Error(`Resend delivery error (${res.status}): ${errText}`);
    }

    return { delivered: true, provider: "resend" };
  }

  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT;
  if (formspreeEndpoint) {
    const res = await fetch(formspreeEndpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formspreePayload),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "Formspree request failed");
      throw new Error(`Formspree delivery error (${res.status}): ${errText}`);
    }

    return { delivered: true, provider: "formspree" };
  }

  return {
    delivered: false,
    reason:
      "No email provider configured (set RESEND_API_KEY or FORMSPREE_ENDPOINT in environment variables).",
  };
}
