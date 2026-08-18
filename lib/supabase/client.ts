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
      console.error("[CRITICAL] Supabase is not configured in production environment.");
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
    const { data: record, error } = await supabase
      .from("enquiries")
      .insert([
        {
          name: data.name,
          phone: data.phone,
          email: data.email || null,
          study_interest: data.studyInterest,
          country_preference: data.country,
          message: data.message || null,
          source: data.source || "website",
          status: "pending",
          created_at: new Date().toISOString(),
        },
      ])
      .select("id")
      .single();

    if (error) {
      console.error("[Supabase Error] Failed to insert enquiry:", error);
      return {
        success: false,
        error: error.message || "Failed to save enquiry to database",
      };
    }

    return {
      success: true,
      id: record?.id,
    };
  } catch (err: any) {
    console.error("[Supabase Exception] Failed to save enquiry:", err);
    return {
      success: false,
      error: err.message || "Unexpected database error",
    };
  }
}
