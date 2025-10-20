-- Create storage bucket for documents
INSERT INTO storage.buckets (id, name, public) 
VALUES ('documents', 'documents', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies (with IF NOT EXISTS equivalent)
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Anyone can view documents' AND tablename = 'objects') THEN
        CREATE POLICY "Anyone can view documents" ON storage.objects
            FOR SELECT USING (bucket_id = 'documents');
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Authenticated users can upload documents' AND tablename = 'objects') THEN
        CREATE POLICY "Authenticated users can upload documents" ON storage.objects
            FOR INSERT WITH CHECK (bucket_id = 'documents' AND auth.role() = 'authenticated');
    END IF;
END $$;