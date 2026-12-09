-- Supabase Database Schema & Hardened Security Policies for SimpuTech

-- 1. Create Projects Table
CREATE TABLE IF NOT EXISTS public.projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    client TEXT NOT NULL,
    summary TEXT NOT NULL,
    challenge TEXT NOT NULL,
    solution TEXT NOT NULL,
    result TEXT NOT NULL,
    technologies TEXT[] NOT NULL DEFAULT '{}',
    is_confidential BOOLEAN DEFAULT FALSE,
    public_url TEXT,
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create Inquiries Table
CREATE TABLE IF NOT EXISTS public.inquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    company TEXT,
    email TEXT NOT NULL,
    inquiry_type TEXT,
    message TEXT NOT NULL,
    budget TEXT,
    timeline TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Ensure inquiry_type exists on existing installations
ALTER TABLE public.inquiries ADD COLUMN IF NOT EXISTS inquiry_type TEXT;

-- 3. Enable Row Level Security (RLS)
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;

-- Drop legacy overly-permissive public write/read policies if present
DROP POLICY IF EXISTS "Allow public full access to projects" ON public.projects;
DROP POLICY IF EXISTS "Allow public read access to inquiries" ON public.inquiries;
DROP POLICY IF EXISTS "Allow public delete access to inquiries" ON public.inquiries;

-- Public visitors can read portfolio case studies
CREATE POLICY "Allow public read access to projects"
ON public.projects FOR SELECT USING (true);

-- Only authenticated Supabase Admin users can create/update/delete projects
CREATE POLICY "Allow authenticated admin full access to projects"
ON public.projects FOR ALL
USING (auth.role() = 'authenticated')
WITH CHECK (auth.role() = 'authenticated');

-- Public visitors can submit new inquiries
CREATE POLICY "Allow public insert to inquiries"
ON public.inquiries FOR INSERT WITH CHECK (true);

-- Only authenticated Supabase Admin users can read or delete customer inquiries
CREATE POLICY "Allow authenticated admin read access to inquiries"
ON public.inquiries FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated admin delete access to inquiries"
ON public.inquiries FOR DELETE USING (auth.role() = 'authenticated');

-- 4. Create Storage Bucket for Project Images
INSERT INTO storage.buckets (id, name, public)
VALUES ('project-images', 'project-images', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public Upload Access" ON storage.objects;

CREATE POLICY "Public Read Access"
ON storage.objects FOR SELECT USING (bucket_id = 'project-images');

CREATE POLICY "Authenticated Admin Upload Access"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'project-images' AND auth.role() = 'authenticated');
