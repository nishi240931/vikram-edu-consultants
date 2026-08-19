import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { EnquiryFormData } from "../validations/enquirySchema";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
  supabaseUrl.startsWith("http") &&
  supabaseKey &&
  !supabaseUrl.includes("your-project")
);

let supabaseInstance: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured) {
    return null;
  }
  if (!supabaseInstance && supabaseUrl && supabaseKey) {
    supabaseInstance = createClient(supabaseUrl, supabaseKey);
  }
  return supabaseInstance;
}

export interface SaveEnquiryResult {
  success: boolean;
  id?: string;
  error?: string;
  isMock?: boolean;
}

export async function saveEnquiryToDatabase(data: EnquiryFormData): Promise<SaveEnquiryResult> {
  const isProd = process.env.NODE_ENV === "production";
  const supabase = getSupabaseClient();

  if (!supabase) {
    if (isProd) {
      console.error("[CRITICAL] Supabase is not configured in production environment. Please verify NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.");
      return {
        success: false,
        error: "Database service is not configured. Please contact administrator.",
      };
    }

    // Safe Development-only logging fallback
    console.log("[DEV MOCK DATABASE] Saving enquiry locally:", {
      id: `dev-${Date.now()}`,
      ...data,
      created_at: new Date().toISOString(),
    });

    return {
      success: true,
      id: `mock-${Date.now()}`,
      isMock: true,
    };
  }

  try {
    const payload = {
      name: data.name,
      email: data.email,
      phone: data.phone,
      study_interest: data.studyInterest,
      country_preference: data.country,
      message: data.message || null,
      source: data.source || "website",
      status: "pending",
      created_at: new Date().toISOString(),
    };

    // Primary insert with email
    let { data: record, error } = await supabase
      .from("enquiries")
      .insert([payload])
      .select("id");

    // If error indicates table doesn't exist yet
    if (error && (error.code === "PGRST205" || error.message?.includes("Could not find the table"))) {
      console.error(
        "[Supabase Schema Missing] The 'enquiries' table was not found in Supabase. Please execute the SQL migration in supabase/schema.sql in your Supabase SQL Editor.",
        error
      );
      return {
        success: false,
        error: "Table 'enquiries' does not exist in Supabase database. Please run supabase/schema.sql.",
      };
    }

    // If error is due to missing 'email' column on a pre-existing table
    if (error && error.message && error.message.toLowerCase().includes("email")) {
      console.warn("[Supabase Notice] Email column missing in enquiries table. Falling back to appending email to message field while preserving data.");
      const fallbackPayload = {
        name: data.name,
        phone: data.phone,
        study_interest: data.studyInterest,
        country_preference: data.country,
        message: `[Student Email: ${data.email}] ${data.message || ""}`.trim(),
        source: data.source || "website",
        status: "pending",
        created_at: new Date().toISOString(),
      };

      const fallbackResult = await supabase
        .from("enquiries")
        .insert([fallbackPayload])
        .select("id");

      if (!fallbackResult.error) {
        return {
          success: true,
          id: fallbackResult.data?.[0]?.id || `enquiry-${Date.now()}`,
        };
      }
    }

    if (error) {
      console.error("[Supabase Error] Failed to insert enquiry:", error);
      return {
        success: false,
        error: error.message || "Failed to save enquiry to database",
      };
    }

    return {
      success: true,
      id: record?.[0]?.id || `enquiry-${Date.now()}`,
    };
  } catch (err: any) {
    console.error("[Supabase Exception] Failed to save enquiry:", err);
    return {
      success: false,
      error: err.message || "Unexpected database error",
    };
  }
}
