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

    // 2. Persist to Database (Supabase) and Send Email (Resend)
    const [dbResult, emailResult] = await Promise.allSettled([
      saveEnquiryToDatabase(validatedData),
      sendEnquiryNotificationEmail(validatedData),
    ]);

    const isDbSuccess = dbResult.status === "fulfilled" && dbResult.value.success;
    const isEmailSuccess = emailResult.status === "fulfilled" && emailResult.value.success;

    const dbError = dbResult.status === "fulfilled" ? dbResult.value.error : String(dbResult.reason);
    const emailError = emailResult.status === "fulfilled" ? emailResult.value.error : String(emailResult.reason);

    // If at least one channel captured the lead, return success!
    if (isDbSuccess || isEmailSuccess) {
      const enquiryId = (dbResult.status === "fulfilled" && dbResult.value.id) || `lead-${Date.now()}`;
      
      if (!isDbSuccess) {
        console.warn("[API Notice] Database capture encountered an issue, but Email notification succeeded:", dbError);
      }
      if (!isEmailSuccess) {
        console.warn("[API Notice] Email notification encountered an issue, but Database capture succeeded:", emailError);
      }

      return NextResponse.json({
        success: true,
        message: "Thank you! Your enquiry has been received. Our senior counsellor will get in touch with you shortly.",
        id: enquiryId,
      });
    }

    // Both channels failed
    console.error("[API Error] Both Database and Email notification failed:", {
      databaseError: dbError,
      emailError: emailError,
    });

    return NextResponse.json(
      {
        success: false,
        error: "We could not process your enquiry right now. Please call or WhatsApp us directly at 98852 98821.",
      },
      { status: 500 }
    );
  } catch (error: any) {
    console.error("[API Exception] Unexpected enquiry handler error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Something went wrong while processing your request. Please try again or reach out at 98852 98821.",
      },
      { status: 500 }
    );
  }
}
