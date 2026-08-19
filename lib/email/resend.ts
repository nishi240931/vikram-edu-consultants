import { Resend } from "resend";
import { EnquiryFormData } from "../validations/enquirySchema";

const resendApiKey = process.env.RESEND_API_KEY;
const notificationEmail = process.env.NOTIFICATION_EMAIL || "info@vikrameduconsultants.com";

export const isResendConfigured = Boolean(
  resendApiKey &&
  resendApiKey.startsWith("re_") &&
  !resendApiKey.includes("your_api_key")
);

const resend = isResendConfigured ? new Resend(resendApiKey) : null;

export interface SendEmailResult {
  success: boolean;
  id?: string;
  error?: string;
  isMock?: boolean;
}

/**
 * EMAIL 1 — INTERNAL LEAD NOTIFICATION
 * Sent to Vikram Edu Consultants team (info@vikrameduconsultants.com)
 */
export async function sendInternalLeadNotification(data: EnquiryFormData): Promise<SendEmailResult> {
  const isProd = process.env.NODE_ENV === "production";

  if (!resend) {
    if (isProd) {
      console.error("[CRITICAL] Resend is not configured in production. Please check RESEND_API_KEY.");
      return { success: false, error: "Email service not configured." };
    }
    console.log("[DEV MOCK INTERNAL EMAIL] Notification to consultancy:", { to: notificationEmail, data });
    return { success: true, id: `mock-internal-${Date.now()}`, isMock: true };
  }

  const subject = `🎓 New Consultation Request: ${data.name} – ${data.country}`;

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #F8F6F1; padding: 24px; border-radius: 8px;">
      <div style="background-color: #071C33; padding: 24px 20px; border-radius: 6px 6px 0 0; text-align: center; border-bottom: 3px solid #D6A32A;">
        <h1 style="color: #D6A32A; margin: 0; font-size: 22px; font-weight: 700; letter-spacing: 0.5px;">VIKRAM EDU CONSULTANTS</h1>
        <p style="color: #FFFFFF; margin: 6px 0 0 0; font-size: 13px; opacity: 0.9;">New Student Consultation Request</p>
      </div>
      <div style="background-color: #FFFFFF; padding: 28px 24px; border-radius: 0 0 6px 6px; border: 1px solid #E7DFD1; border-top: none;">
        <p style="margin: 0 0 16px 0; font-size: 15px; color: #071C33; font-weight: 600;">
          A new enquiry was submitted through the website:
        </p>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr style="border-bottom: 1px solid #F1ECE3;">
            <td style="padding: 11px 0; color: #071C33; font-weight: 600; width: 42%;">Student Name:</td>
            <td style="padding: 11px 0; color: #1F2937; font-weight: 500;">${data.name}</td>
          </tr>
          <tr style="border-bottom: 1px solid #F1ECE3;">
            <td style="padding: 11px 0; color: #071C33; font-weight: 600;">Email Address:</td>
            <td style="padding: 11px 0; color: #1F2937;"><a href="mailto:${data.email}" style="color: #071C33; text-decoration: underline;">${data.email}</a></td>
          </tr>
          <tr style="border-bottom: 1px solid #F1ECE3;">
            <td style="padding: 11px 0; color: #071C33; font-weight: 600;">WhatsApp Number:</td>
            <td style="padding: 11px 0; color: #1F2937;"><a href="https://wa.me/${data.phone.replace(/[^0-9]/g, "")}" style="color: #071C33; text-decoration: underline; font-weight: 600;">${data.phone}</a></td>
          </tr>
          <tr style="border-bottom: 1px solid #F1ECE3;">
            <td style="padding: 11px 0; color: #071C33; font-weight: 600;">Study Level:</td>
            <td style="padding: 11px 0; color: #1F2937;">${data.studyInterest}</td>
          </tr>
          <tr style="border-bottom: 1px solid #F1ECE3;">
            <td style="padding: 11px 0; color: #071C33; font-weight: 600;">Preferred Destination:</td>
            <td style="padding: 11px 0; color: #071C33; font-weight: 700;">${data.country}</td>
          </tr>
          ${data.message ? `
          <tr style="border-bottom: 1px solid #F1ECE3;">
            <td style="padding: 11px 0; color: #071C33; font-weight: 600;">Message:</td>
            <td style="padding: 11px 0; color: #374151;">${data.message}</td>
          </tr>` : ""}
          <tr>
            <td style="padding: 11px 0; color: #6B7280; font-size: 12px;">Submission Source:</td>
            <td style="padding: 11px 0; color: #6B7280; font-size: 12px;">${data.source || "Hero Counselling Form"}</td>
          </tr>
        </table>
        <div style="margin-top: 24px; padding: 14px 16px; background-color: #FCF9EE; border-left: 4px solid #D6A32A; border-radius: 4px;">
          <p style="margin: 0; font-size: 13px; color: #6C4B0C; line-height: 1.5;">
            ⚡ <strong>Next Action:</strong> Contact the student within 2 business hours via WhatsApp or call.
          </p>
        </div>
      </div>
    </div>
  `;

  try {
    const primaryFrom = process.env.RESEND_FROM_EMAIL || "Vikram Edu Consultants <notifications@vikrameduconsultants.com>";

    let emailResponse = await resend.emails.send({
      from: primaryFrom,
      to: [notificationEmail],
      replyTo: data.email || undefined,
      subject,
      html,
    });

    // Fallback if custom domain unverified during sandbox/staging
    if (emailResponse.error && (emailResponse.error.message?.toLowerCase().includes("domain") || emailResponse.error.name === "validation_error")) {
      console.warn("[Resend Notice] Retrying internal notification via onboarding@resend.dev...");
      emailResponse = await resend.emails.send({
        from: "Vikram Edu Consultants <onboarding@resend.dev>",
        to: [notificationEmail],
        replyTo: data.email || undefined,
        subject,
        html,
      });
    }

    // Fallback if destination address restricted in sandbox
    if (emailResponse.error && emailResponse.error.message?.includes("send testing emails to your own email address")) {
      const match = emailResponse.error.message.match(/\(([^)]+)\)/);
      const ownerEmail = match ? match[1] : "gudurunishithareddy@gmail.com";
      console.warn(`[Resend Sandbox] Delivering internal test lead to account email: ${ownerEmail}`);

      emailResponse = await resend.emails.send({
        from: "Vikram Edu Consultants <onboarding@resend.dev>",
        to: [ownerEmail],
        replyTo: data.email || undefined,
        subject: `[Internal Lead for ${notificationEmail}] ${subject}`,
        html,
      });
    }

    if (emailResponse.error) {
      console.warn("[Resend Warning] Internal lead notification failed:", emailResponse.error);
      return { success: false, error: emailResponse.error.message || "Failed to send internal email" };
    }

    return { success: true, id: emailResponse.data?.id };
  } catch (err: any) {
    console.error("[Resend Exception] Error sending internal email:", err);
    return { success: false, error: err.message || "Unexpected internal email error" };
  }
}

/**
 * EMAIL 2 — STUDENT CONFIRMATION EMAIL
 * Sent directly to the student's submitted email address
 */
export async function sendStudentConfirmationEmail(data: EnquiryFormData): Promise<SendEmailResult> {
  const isProd = process.env.NODE_ENV === "production";

  if (!resend) {
    if (isProd) {
      console.error("[CRITICAL] Resend is not configured in production. Cannot send student confirmation.");
      return { success: false, error: "Email service not configured." };
    }
    console.log("[DEV MOCK STUDENT EMAIL] Confirmation to student:", { to: data.email, data });
    return { success: true, id: `mock-student-${Date.now()}`, isMock: true };
  }

  const subject = "Thank You for Contacting Vikram Edu Consultants 🎓";

  const studentHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${subject}</title>
    </head>
    <body style="margin: 0; padding: 0; background-color: #F8F6F1; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
      <table border="0" cellpadding="0" cellspacing="0" width="100%" style="table-layout: fixed;">
        <tr>
          <td align="center" style="padding: 32px 16px;">
            <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #FFFFFF; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 16px rgba(7, 28, 51, 0.08); border: 1px solid #E7DFD1;">
              
              <!-- Brand Header -->
              <tr>
                <td style="background-color: #071C33; padding: 32px 24px; text-align: center; border-bottom: 3px solid #D6A32A;">
                  <table border="0" cellpadding="0" cellspacing="0" width="100%">
                    <tr>
                      <td align="center">
                        <span style="font-size: 20px; font-weight: 800; color: #D6A32A; letter-spacing: 1px; text-transform: uppercase;">VIKRAM EDU CONSULTANTS</span>
                        <p style="margin: 6px 0 0 0; font-size: 13px; color: #F8F6F1; opacity: 0.9; font-weight: 500;">
                          Your Trusted Partner in Global Higher Education
                        </p>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>

              <!-- Main Content -->
              <tr>
                <td style="padding: 36px 32px 24px 32px; color: #1F2937; line-height: 1.6;">
                  <h2 style="margin: 0 0 16px 0; font-size: 19px; color: #071C33; font-weight: 700;">
                    Hi ${data.name},
                  </h2>
                  <p style="margin: 0 0 16px 0; font-size: 15px; color: #374151; line-height: 1.65;">
                    Thank you for approaching <strong>Vikram Edu Consultants</strong>.
                  </p>
                  <p style="margin: 0 0 24px 0; font-size: 15px; color: #374151; line-height: 1.65;">
                    We have successfully received your study-abroad enquiry. Our counselling team will review your details and get in touch with you shortly.
                  </p>

                  <!-- Submitted Details Card -->
                  <div style="background-color: #F8F6F1; border-radius: 8px; padding: 20px 24px; margin: 24px 0; border: 1px solid #E7DFD1;">
                    <h3 style="margin: 0 0 14px 0; font-size: 12px; font-weight: 800; color: #071C33; text-transform: uppercase; letter-spacing: 1px;">
                      YOUR SUBMITTED DETAILS
                    </h3>
                    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="font-size: 14px;">
                      <tr>
                        <td style="padding: 6px 0; color: #4B5563; font-weight: 600; width: 45%;">Name:</td>
                        <td style="padding: 6px 0; color: #071C33; font-weight: 600;">${data.name}</td>
                      </tr>
                      <tr>
                        <td style="padding: 6px 0; color: #4B5563; font-weight: 600;">Email Address:</td>
                        <td style="padding: 6px 0; color: #071C33;">${data.email}</td>
                      </tr>
                      <tr>
                        <td style="padding: 6px 0; color: #4B5563; font-weight: 600;">WhatsApp Number:</td>
                        <td style="padding: 6px 0; color: #071C33;">${data.phone}</td>
                      </tr>
                      <tr>
                        <td style="padding: 6px 0; color: #4B5563; font-weight: 600;">Study Level:</td>
                        <td style="padding: 6px 0; color: #071C33;">${data.studyInterest}</td>
                      </tr>
                      <tr>
                        <td style="padding: 6px 0; color: #4B5563; font-weight: 600;">Preferred Destination:</td>
                        <td style="padding: 6px 0; color: #071C33; font-weight: 700;">${data.country}</td>
                      </tr>
                    </table>
                  </div>

                  <!-- Services List -->
                  <p style="margin: 24px 0 12px 0; font-size: 15px; color: #071C33; font-weight: 600;">
                    We are here to support you throughout your study-abroad journey, including:
                  </p>
                  <table border="0" cellpadding="0" cellspacing="0" width="100%" style="font-size: 14px; color: #374151; margin-bottom: 24px;">
                    <tr><td style="padding: 4px 0;">• Country and course selection</td></tr>
                    <tr><td style="padding: 4px 0;">• University shortlisting</td></tr>
                    <tr><td style="padding: 4px 0;">• Application assistance</td></tr>
                    <tr><td style="padding: 4px 0;">• Admission guidance</td></tr>
                    <tr><td style="padding: 4px 0;">• Visa guidance</td></tr>
                    <tr><td style="padding: 4px 0;">• Pre-departure support</td></tr>
                  </table>

                  <!-- Assistance Box -->
                  <div style="background-color: #FCF9EE; border-left: 4px solid #D6A32A; border-radius: 6px; padding: 16px 20px; margin: 24px 0;">
                    <p style="margin: 0 0 8px 0; font-size: 14px; font-weight: 700; color: #071C33;">
                      Need immediate assistance? You can reach us directly:
                    </p>
                    <p style="margin: 4px 0; font-size: 14px; color: #374151;">
                      📞 <strong>Phone:</strong> <a href="tel:9885298821" style="color: #071C33; text-decoration: underline; font-weight: 600;">98852 98821</a>
                    </p>
                    <p style="margin: 4px 0; font-size: 14px; color: #374151;">
                      ✉️ <strong>Email:</strong> <a href="mailto:info@vikrameduconsultants.com" style="color: #071C33; text-decoration: underline;">info@vikrameduconsultants.com</a>
                    </p>
                  </div>

                  <!-- Sign-off -->
                  <p style="margin: 24px 0 4px 0; font-size: 15px; color: #374151;">
                    Regards,<br>
                    <strong>Vikram Edu Consultants</strong>
                  </p>
                  <p style="margin: 4px 0 0 0; font-size: 13px; color: #D6A32A; font-weight: 700; letter-spacing: 0.3px;">
                    Your Study-Abroad Journey Starts Here
                  </p>
                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td style="background-color: #041222; padding: 24px; text-align: center; color: #9CA3AF; font-size: 12px; line-height: 1.5; border-top: 1px solid #1E293B;">
                  <p style="margin: 0 0 4px 0; color: #E5E7EB; font-weight: 600;">Vikram Edu Consultants</p>
                  <p style="margin: 0 0 8px 0;">FF 1, Seetharama Residency, Yenamalakuduru, Vijayawada – 520007</p>
                  <p style="margin: 0; color: #6B7280; font-size: 11px;">
                    © ${new Date().getFullYear()} Vikram Edu Consultants. All rights reserved.
                  </p>
                </td>
              </tr>

            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;

  try {
    const primaryFrom = process.env.RESEND_FROM_EMAIL || "Vikram Edu Consultants <notifications@vikrameduconsultants.com>";

    // Attempt 1: Send directly to student email
    let emailResponse = await resend.emails.send({
      from: primaryFrom,
      to: [data.email],
      replyTo: notificationEmail,
      subject,
      html: studentHtml,
    });

    // Fallback if custom domain unverified during sandbox/staging
    if (emailResponse.error && (emailResponse.error.message?.toLowerCase().includes("domain") || emailResponse.error.name === "validation_error")) {
      console.warn("[Resend Notice] Retrying student confirmation via onboarding@resend.dev...");
      emailResponse = await resend.emails.send({
        from: "Vikram Edu Consultants <onboarding@resend.dev>",
        to: [data.email],
        replyTo: notificationEmail,
        subject,
        html: studentHtml,
      });
    }

    // Fallback for Resend sandbox mode if domain or recipient is restricted
    const errObj = emailResponse.error as any;
    if (
      errObj &&
      (errObj.message?.includes("send testing emails to your own email address") ||
        errObj.message?.includes("testing email address") ||
        errObj.message?.includes("Invalid `to` field") ||
        errObj.statusCode === 403 ||
        errObj.statusCode === 422 ||
        errObj.name === "validation_error")
    ) {
      const match = errObj.message?.match(/\(([^)]+)\)/);
      const ownerEmail = match ? match[1] : "gudurunishithareddy@gmail.com";
      console.warn(`[Resend Sandbox] Sandbox recipient restriction; delivering student confirmation preview to: ${ownerEmail}`);

      emailResponse = await resend.emails.send({
        from: "Vikram Edu Consultants <onboarding@resend.dev>",
        to: [ownerEmail],
        replyTo: notificationEmail,
        subject: `[Student Confirmation for ${data.email}] ${subject}`,
        html: studentHtml,
      });
    }

    if (emailResponse.error) {
      console.warn("[Resend Warning] Student confirmation email failed:", emailResponse.error);
      return { success: false, error: emailResponse.error.message || "Failed to send student confirmation" };
    }

    return { success: true, id: emailResponse.data?.id };
  } catch (err: any) {
    console.error("[Resend Exception] Error sending student confirmation email:", err);
    return { success: false, error: err.message || "Unexpected student confirmation email error" };
  }
}

/**
 * Backward-compatible wrapper sending both emails
 */
export async function sendEnquiryNotificationEmail(data: EnquiryFormData): Promise<SendEmailResult> {
  const [internalResult, studentResult] = await Promise.allSettled([
    sendInternalLeadNotification(data),
    sendStudentConfirmationEmail(data),
  ]);

  const isInternalSuccess = internalResult.status === "fulfilled" && internalResult.value.success;
  const isStudentSuccess = studentResult.status === "fulfilled" && studentResult.value.success;

  if (isInternalSuccess || isStudentSuccess) {
    const internalId = internalResult.status === "fulfilled" ? internalResult.value.id : undefined;
    const studentId = studentResult.status === "fulfilled" ? studentResult.value.id : undefined;
    return {
      success: true,
      id: internalId || studentId || undefined,
    };
  }

  const errMessage = internalResult.status === "fulfilled" ? internalResult.value.error : String(internalResult.reason);
  return { success: false, error: errMessage || "Failed to send notification emails" };
}
