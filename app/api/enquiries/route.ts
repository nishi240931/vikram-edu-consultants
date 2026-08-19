import { NextRequest, NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validations/enquirySchema";
import { saveEnquiryToDatabase } from "@/lib/supabase/client";
import {
  sendInternalLeadNotification,
  sendStudentConfirmationEmail,
} from "@/lib/email/resend";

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

    // 2. Persist to Database (Supabase)
    const dbResult = await saveEnquiryToDatabase(validatedData);
    if (!dbResult.success) {
      console.warn("[API Notice] Supabase database persistence notice:", dbResult.error);
    }

    // 3. Send Emails in parallel
    // Email 1: Internal lead notification to info@vikrameduconsultants.com
    // Email 2: Student confirmation to validatedData.email
    const [internalEmailResult, studentEmailResult] = await Promise.allSettled([
      sendInternalLeadNotification(validatedData),
      sendStudentConfirmationEmail(validatedData),
    ]);

    const isInternalSuccess = internalEmailResult.status === "fulfilled" && internalEmailResult.value.success;
    const isStudentSuccess = studentEmailResult.status === "fulfilled" && studentEmailResult.value.success;

    if (!isInternalSuccess) {
      const err = internalEmailResult.status === "fulfilled" ? internalEmailResult.value.error : internalEmailResult.reason;
      console.warn("[API Notice] Internal lead notification email issue:", err);
    }

    if (!isStudentSuccess) {
      const err = studentEmailResult.status === "fulfilled" ? studentEmailResult.value.error : studentEmailResult.reason;
      console.warn("[API Notice] Student confirmation email issue:", err);
    }

    // If at least one channel captured the lead (DB or Emails), return a friendly success state!
    if (dbResult.success || isInternalSuccess || isStudentSuccess) {
      return NextResponse.json({
        success: true,
        message: `Thank you, ${validatedData.name}! Your enquiry has been received. We've sent a confirmation email to ${validatedData.email}. Our counselling team will contact you shortly.`,
        studentName: validatedData.name,
        studentEmail: validatedData.email,
        id: dbResult.id || `lead-${Date.now()}`,
      });
    }

    // Complete failure of all three systems
    console.error("[API Error] All channels failed for enquiry:", {
      dbError: dbResult.error,
      internalEmailError: internalEmailResult,
      studentEmailError: studentEmailResult,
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
