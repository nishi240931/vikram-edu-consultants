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

export async function sendEnquiryNotificationEmail(data: EnquiryFormData): Promise<SendEmailResult> {
  const isProd = process.env.NODE_ENV === "production";

  if (!resend) {
    if (isProd) {
      console.error("[CRITICAL] Resend email service is not configured in production environment. Please verify RESEND_API_KEY.");
      return {
        success: false,
        error: "Email notification service is not configured.",
      };
    }

    // Safe Development-only logging fallback
    console.log("[DEV MOCK EMAIL] Simulating enquiry notification email:", {
      to: notificationEmail,
      subject: `New Study Abroad Enquiry from ${data.name} (${data.country})`,
      data,
    });

    return {
      success: true,
      id: `mock-email-${Date.now()}`,
      isMock: true,
    };
  }

  const emailHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background-color: #F8F6F1; padding: 24px; border-radius: 8px;">
      <div style="background-color: #071C33; padding: 20px; border-radius: 6px 6px 0 0; text-align: center;">
        <h1 style="color: #D6A32A; margin: 0; font-size: 22px;">Vikram Edu Consultants</h1>
        <p style="color: #FFFFFF; margin: 4px 0 0 0; font-size: 14px;">New Student Consultation Request</p>
      </div>
      <div style="background-color: #FFFFFF; padding: 24px; border-radius: 0 0 6px 6px; border: 1px solid #E7DFD1;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr style="border-bottom: 1px solid #F1ECE3;">
            <td style="padding: 10px 0; color: #071C33; font-weight: bold; width: 40%;">Student Name:</td>
            <td style="padding: 10px 0; color: #333333;">${data.name}</td>
          </tr>
          <tr style="border-bottom: 1px solid #F1ECE3;">
            <td style="padding: 10px 0; color: #071C33; font-weight: bold;">Email Address:</td>
            <td style="padding: 10px 0; color: #333333;"><a href="mailto:${data.email}" style="color: #071C33; text-decoration: underline;">${data.email}</a></td>
          </tr>
          <tr style="border-bottom: 1px solid #F1ECE3;">
            <td style="padding: 10px 0; color: #071C33; font-weight: bold;">WhatsApp Number:</td>
            <td style="padding: 10px 0; color: #333333;"><a href="https://wa.me/${data.phone.replace(/[^0-9]/g, "")}" style="color: #071C33; text-decoration: underline;">${data.phone}</a></td>
          </tr>
          <tr style="border-bottom: 1px solid #F1ECE3;">
            <td style="padding: 10px 0; color: #071C33; font-weight: bold;">Study Interest:</td>
            <td style="padding: 10px 0; color: #333333;">${data.studyInterest}</td>
          </tr>
          <tr style="border-bottom: 1px solid #F1ECE3;">
            <td style="padding: 10px 0; color: #071C33; font-weight: bold;">Country Preference:</td>
            <td style="padding: 10px 0; color: #333333;"><strong>${data.country}</strong></td>
          </tr>
          ${data.message ? `
          <tr style="border-bottom: 1px solid #F1ECE3;">
            <td style="padding: 10px 0; color: #071C33; font-weight: bold;">Message:</td>
            <td style="padding: 10px 0; color: #333333;">${data.message}</td>
          </tr>` : ""}
          <tr>
            <td style="padding: 10px 0; color: #071C33; font-weight: bold;">Source:</td>
            <td style="padding: 10px 0; color: #666666; font-size: 12px;">${data.source || "Hero Counselling Form"}</td>
          </tr>
        </table>
        <div style="margin-top: 24px; padding: 14px; background-color: #FCF9EE; border-left: 4px solid #D6A32A; border-radius: 4px;">
          <p style="margin: 0; font-size: 13px; color: #6C4B0C;">
            💡 <strong>Action:</strong> Please reach out to the student within 2 business hours via WhatsApp or phone.
          </p>
        </div>
      </div>
    </div>
  `;

  const subject = `🎓 New Consultation Request: ${data.name} - ${data.country}`;

  try {
    const primaryFrom = process.env.RESEND_FROM_EMAIL || "Vikram Edu Consultants <notifications@vikrameduconsultants.com>";

    // Attempt 1: Production verified domain
    let emailResponse = await resend.emails.send({
      from: primaryFrom,
      to: [notificationEmail],
      replyTo: data.email || undefined,
      subject,
      html: emailHtml,
    });

    // Attempt 2: If custom domain unverified, try onboarding@resend.dev to notificationEmail
    if (emailResponse.error && (emailResponse.error.message?.toLowerCase().includes("domain") || emailResponse.error.name === "validation_error")) {
      console.warn("[Resend Notice] Custom domain not yet verified. Retrying via onboarding@resend.dev...");
      emailResponse = await resend.emails.send({
        from: "Vikram Edu Consultants <onboarding@resend.dev>",
        to: [notificationEmail],
        replyTo: data.email || undefined,
        subject,
        html: emailHtml,
      });
    }

    // Attempt 3: If destination email rejected in sandbox/testing mode, deliver to registered owner email
    if (emailResponse.error && emailResponse.error.message?.includes("send testing emails to your own email address")) {
      const match = emailResponse.error.message.match(/\(([^)]+)\)/);
      const ownerEmail = match ? match[1] : "gudurunishithareddy@gmail.com";
      console.warn(`[Resend Sandbox] Delivering test lead to registered account email: ${ownerEmail}`);
      
      emailResponse = await resend.emails.send({
        from: "Vikram Edu Consultants <onboarding@resend.dev>",
        to: [ownerEmail],
        replyTo: data.email || undefined,
        subject: `[Lead for info@vikrameduconsultants.com] ${subject}`,
        html: emailHtml,
      });
    }

    if (emailResponse.error) {
      console.warn("[Resend Warning] Failed to send email:", emailResponse.error);
      return {
        success: false,
        error: emailResponse.error.message || "Failed to send notification email",
      };
    }

    return {
      success: true,
      id: emailResponse.data?.id,
    };
  } catch (err: any) {
    console.error("[Resend Exception] Error sending email:", err);
    return {
      success: false,
      error: err.message || "Unexpected email error",
    };
  }
}
