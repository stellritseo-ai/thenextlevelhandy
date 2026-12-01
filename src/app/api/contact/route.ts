import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface LabeledField {
  label: string;
  value: string;
}

interface ContactPayload {
  formName?: string;
  pageUrl?: string;
  replyTo?: string;
  honeypot?: string;
  labeledFields?: LabeledField[];
  values?: Record<string, string>;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, message: "Invalid form submission." },
        { status: 400 }
      );
    }

    // Silent drop if hidden honeypot field was filled by a bot
    if (body.honeypot && body.honeypot.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Your submission was successful.",
      });
    }

    const formName = (body.formName || "Website Contact Form").trim().slice(0, 120);
    const pageUrl = (body.pageUrl || "").trim().slice(0, 500);

    // Normalize fields into clean label/value rows
    let rows: LabeledField[] = [];
    if (Array.isArray(body.labeledFields) && body.labeledFields.length > 0) {
      rows = body.labeledFields
        .map((f) => ({
          label: String(f?.label || "Field").trim().slice(0, 100),
          value: String(f?.value ?? "").trim().slice(0, 4000),
        }))
        .filter((f) => f.value.length > 0);
    } else if (body.values && typeof body.values === "object") {
      rows = Object.entries(body.values)
        .map(([k, v]) => ({
          label: k.trim().slice(0, 100),
          value: String(v ?? "").trim().slice(0, 4000),
        }))
        .filter((f) => f.value.length > 0);
    }

    if (rows.length === 0) {
      return NextResponse.json(
        { ok: false, message: "Please fill out the required form fields." },
        { status: 400 }
      );
    }

    const smtpHost = process.env.SMTP_HOST || "smtppro.zoho.com";
    const smtpPort = Number(process.env.SMTP_PORT || "465");
    const smtpSecure =
      process.env.SMTP_SECURE !== undefined
        ? process.env.SMTP_SECURE === "true"
        : smtpPort === 465;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const fromEmail = process.env.CONTACT_FROM_EMAIL || smtpUser;
    const toEmail = process.env.CONTACT_TO_EMAIL || "jack@stellrit.com";

    if (!smtpUser || !smtpPass || !fromEmail) {
      console.error("Missing SMTP_USER or SMTP_PASS environment variables.");
      return NextResponse.json(
        {
          ok: false,
          message:
            "Email service is not configured yet. Please call (815) 401-2059 directly.",
        },
        { status: 500 }
      );
    }

    // Determine visitor Reply-To email if provided
    let replyTo =
      body.replyTo && isValidEmail(body.replyTo) ? body.replyTo.trim() : undefined;
    if (!replyTo) {
      const emailRow = rows.find(
        (r) => /email/i.test(r.label) && isValidEmail(r.value)
      );
      if (emailRow) replyTo = emailRow.value;
    }

    // Extract visitor name for subject line if present
    const nameRow = rows.find((r) => /name/i.test(r.label));
    const senderTag = nameRow ? ` — ${nameRow.value.slice(0, 60)}` : "";
    const subject = `[The Next Level Handyman] ${formName}${senderTag}`;

    const submittedAt = new Date().toLocaleString("en-US", {
      timeZone: "America/Chicago",
      dateStyle: "medium",
      timeStyle: "short",
    });

    const plainTextLines = [
      `New submission from ${formName}`,
      `Submitted: ${submittedAt} (CT)`,
      pageUrl ? `Page: ${pageUrl}` : "",
      "",
      ...rows.map((r) => `${r.label}: ${r.value}`),
    ].filter(Boolean);

    const htmlRows = rows
      .map(
        (r) => `
          <tr>
            <td style="padding:12px 16px;border-bottom:1px solid #E2E8F0;width:34%;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#475569;vertical-align:top;background:#F8FAFC;">
              ${escapeHtml(r.label)}
            </td>
            <td style="padding:12px 16px;border-bottom:1px solid #E2E8F0;font-size:14px;line-height:1.6;color:#0F172A;vertical-align:top;white-space:pre-wrap;">
              ${escapeHtml(r.value)}
            </td>
          </tr>`
      )
      .join("");

    const html = `
      <!doctype html>
      <html>
        <body style="margin:0;padding:24px;background:#F1F5F9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:640px;margin:0 auto;background:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #E2E8F0;">
            <tr>
              <td style="background:#0F172A;padding:24px 28px;border-bottom:4px solid #FF6B00;">
                <div style="font-size:11px;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:#FF8C38;margin-bottom:6px;">
                  The Next Level Handyman LLC
                </div>
                <div style="font-size:21px;font-weight:800;color:#FFFFFF;line-height:1.25;">
                  New Website Lead: ${escapeHtml(formName)}
                </div>
                <div style="font-size:12px;color:#CBD5E1;margin-top:6px;">
                  Received ${escapeHtml(submittedAt)} (Central Time)
                </div>
              </td>
            </tr>
            <tr>
              <td style="padding:24px 28px;">
                <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border:1px solid #E2E8F0;border-radius:10px;border-collapse:collapse;overflow:hidden;">
                  ${htmlRows}
                </table>
                ${
                  pageUrl
                    ? `<p style="margin:18px 0 0;font-size:12px;color:#64748B;">Submitted from: <a href="${escapeHtml(pageUrl)}" style="color:#FF6B00;text-decoration:none;">${escapeHtml(pageUrl)}</a></p>`
                    : ""
                }
              </td>
            </tr>
            <tr>
              <td style="padding:14px 28px;background:#F8FAFC;border-top:1px solid #E2E8F0;font-size:11px;color:#64748B;">
                Reply directly to this email to respond to the visitor${
                  replyTo ? ` (${escapeHtml(replyTo)})` : ""
                }.
              </td>
            </tr>
          </table>
        </body>
      </html>
    `;

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"The Next Level Handyman Website" <${fromEmail}>`,
      to: toEmail,
      replyTo,
      subject,
      text: plainTextLines.join("\n"),
      html,
    });

    return NextResponse.json({
      ok: true,
      message: "Thank you! Your message has been sent successfully.",
    });
  } catch (err) {
    console.error("Contact form email error:", err);
    return NextResponse.json(
      {
        ok: false,
        message:
          "We could not send your message right now. Please try again or call (815) 401-2059.",
      },
      { status: 500 }
    );
  }
}
