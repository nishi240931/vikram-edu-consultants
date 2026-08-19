-- ==============================================================================
-- Vikram Edu Consultants: Production Database Schema & Migration
-- ==============================================================================

-- 1. Create enquiries table
CREATE TABLE IF NOT EXISTS public.enquiries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  study_interest TEXT NOT NULL,
  country_preference TEXT NOT NULL,
  message TEXT,
  source TEXT DEFAULT 'website',
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Safe migration: Add email column if table pre-existed without it
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 
    FROM information_schema.columns 
    WHERE table_schema = 'public' 
      AND table_name = 'enquiries' 
      AND column_name = 'email'
  ) THEN
    ALTER TABLE public.enquiries ADD COLUMN email TEXT;
  END IF;
END $$;

-- 3. Optimization Indexes
CREATE INDEX IF NOT EXISTS idx_enquiries_created_at ON public.enquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_enquiries_country ON public.enquiries (country_preference);
CREATE INDEX IF NOT EXISTS idx_enquiries_status ON public.enquiries (status);

-- 4. Enable Row Level Security (RLS)
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

-- 5. Policies
-- Drop existing policies if needed to avoid conflicts
DROP POLICY IF EXISTS "Allow public insert to enquiries" ON public.enquiries;
DROP POLICY IF EXISTS "Allow service role full access" ON public.enquiries;

-- Allow website API to insert consultation enquiries
CREATE POLICY "Allow public insert to enquiries" ON public.enquiries
  FOR INSERT
  WITH CHECK (true);

-- Allow service role full access for dashboard and administration
CREATE POLICY "Allow service role full access" ON public.enquiries
  FOR ALL
  USING (auth.role() = 'service_role' OR auth.role() = 'authenticated');
