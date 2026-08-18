import { NextRequest, NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validations/enquirySchema";
import { saveEnquiryToDatabase } from "@/lib/supabase/client";
import { sendEnquiryNotificationEmail } from "@/lib/email/resend";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // 1. Server-side Zod validation
    const parseResult = enquirySchema.safeParse(body);
    if (!parseResult.success) {
      const errorMessages = parseResult.error.issues.map((issue) => issue.message).join(", ");
      return NextResponse.json(
        {
          success: false,
          error: errorMessages || "Invalid enquiry submission data.",
        },
        { status: 400 }
      );
    }

    const validatedData = parseResult.data;

    // 2. Persist to Database (Supabase with dev-safe fallback)
    const dbResult = await saveEnquiryToDatabase(validatedData);
    if (!dbResult.success) {
      console.error("[API Error] Database save failed:", dbResult.error);
      return NextResponse.json(
        {
          success: false,
          error: "We could not process your enquiry right now. Please call or WhatsApp us directly at 98852 98821.",
        },
        { status: 500 }
      );
    }

    // 3. Send Email Notification (Resend with dev-safe fallback)
    const emailResult = await sendEnquiryNotificationEmail(validatedData);
    if (!emailResult.success) {
      console.warn("[API Warning] Email notification failed:", emailResult.error);
      // We still return success to the user if the record was saved in DB
    }

    return NextResponse.json({
      success: true,
      message: "Thank you! Your enquiry has been received. Our senior counsellor will get in touch with you shortly.",
      id: dbResult.id,
    });
  } catch (error: any) {
    console.error("[API Exception] Unexpected enquiry error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Something went wrong while processing your request. Please try again or reach out at 98852 98821.",
      },
      { status: 500 }
    );
  }
}
