import { Resend } from "resend";

export type NotificationEmailParams = {
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: Date;
};

export type EmailSendResult = {
  sent: boolean;
  skipped?: boolean;
  error?: string;
};

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildHtmlTemplate(params: NotificationEmailParams): string {
  const safeName = escapeHtml(params.name);
  const safeEmail = escapeHtml(params.email);
  const safeSubject = escapeHtml(params.subject);
  const safeMessage = escapeHtml(params.message).replace(/\n/g, "<br />");
  const timestamp = escapeHtml(
    params.submittedAt.toLocaleString("en-US", {
      timeZone: "Asia/Karachi",
      dateStyle: "medium",
      timeStyle: "short",
    }) + " (PKT)"
  );

  return `
<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#080A08;font-family:Inter,Segoe UI,Arial,sans-serif;color:#FFFFFF;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#121812;border:1px solid rgba(137,233,0,0.25);border-radius:12px;overflow:hidden;">
      <tr>
        <td style="padding:20px 24px;background-color:#101410;border-bottom:1px solid rgba(137,233,0,0.18);">
          <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#89E900;font-family:monospace;">
            // NEW PORTFOLIO INQUIRY
          </p>
          <h1 style="margin:8px 0 0;font-size:20px;color:#FFFFFF;">
            ${safeSubject}
          </h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:20px;background-color:#101410;border:1px solid rgba(137,233,0,0.12);border-radius:8px;">
            <tr>
              <td style="padding:12px 16px;font-size:13px;color:#A0A69B;">
                <strong style="color:#FFFFFF;">From:</strong> ${safeName}<br />
                <strong style="color:#FFFFFF;">Email:</strong> <a href="mailto:${safeEmail}" style="color:#89E900;text-decoration:none;">${safeEmail}</a><br />
                <strong style="color:#FFFFFF;">Submitted:</strong> ${timestamp}
              </td>
            </tr>
          </table>
          <p style="margin:0 0 8px;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#89E900;font-family:monospace;">
            Message
          </p>
          <div style="padding:16px;background-color:#080A08;border:1px solid rgba(137,233,0,0.12);border-radius:8px;font-size:14px;line-height:1.6;color:#E5E7EB;">
            ${safeMessage}
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding:14px 24px;background-color:#101410;border-top:1px solid rgba(137,233,0,0.12);font-size:12px;color:#A0A69B;">
          Reply directly to this email to respond to ${safeName}.
        </td>
      </tr>
    </table>
  </body>
</html>`.trim();
}

/** Sends an HTML + text notification email via Resend when server env vars are configured. */
export async function sendContactNotificationEmail(
  params: NotificationEmailParams
): Promise<EmailSendResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_EMAIL?.trim();
  const fromEmail =
    process.env.EMAIL_FROM?.trim() || "Portfolio <onboarding@resend.dev>";

  if (!apiKey || !toEmail || apiKey === "your_resend_api_key") {
    console.warn(
      "[contact-email] RESEND_API_KEY or CONTACT_EMAIL not configured; skipping email notification."
    );
    return { sent: false, skipped: true };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: params.email,
      subject: `[Portfolio] ${params.subject}`,
      html: buildHtmlTemplate(params),
      text: `New Portfolio Message\n\nFrom: ${params.name} (${params.email})\nSubject: ${params.subject}\nSubmitted: ${params.submittedAt.toISOString()}\n\n${params.message}`,
    });

    if (error) {
      console.error("[contact-email] Resend returned an error:", error.message);
      return { sent: false, error: error.message };
    }

    return { sent: true };
  } catch (err) {
    console.error("[contact-email] Failed to send email:", err);
    return { sent: false, error: "Email delivery failed." };
  }
}
