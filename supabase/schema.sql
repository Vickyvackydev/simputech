-- Supabase Database Schema & Storage Setup for SimpuTech Portfolio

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
    message TEXT NOT NULL,
    budget TEXT,
    timeline TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Enable RLS (or set basic policies)
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;

-- Allow public read access to projects
CREATE POLICY "Allow public read access to projects" 
ON public.projects FOR SELECT USING (true);

-- Allow public insert/update/delete to projects (or restrict with auth)
CREATE POLICY "Allow public full access to projects" 
ON public.projects FOR ALL USING (true);

-- Allow public insert to inquiries
CREATE POLICY "Allow public insert to inquiries" 
ON public.inquiries FOR INSERT WITH CHECK (true);

-- Allow public read/delete access to inquiries
CREATE POLICY "Allow public read access to inquiries" 
ON public.inquiries FOR SELECT USING (true);

CREATE POLICY "Allow public delete access to inquiries" 
ON public.inquiries FOR DELETE USING (true);

-- 4. Create Storage Bucket for Project Images (Execute in Supabase Storage UI or SQL)
INSERT INTO storage.buckets (id, name, public) 
VALUES ('project-images', 'project-images', true)
ON CONFLICT (id) DO NOTHING;

-- Storage Policy to allow public read & upload
CREATE POLICY "Public Read Access" 
ON storage.objects FOR SELECT USING (bucket_id = 'project-images');

CREATE POLICY "Public Upload Access" 
ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'project-images');
