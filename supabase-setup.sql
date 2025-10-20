-- Enable RLS (Row Level Security)
ALTER TABLE auth.users ENABLE ROW LEVEL SECURITY;

-- Create documents table
CREATE TABLE public.documents (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    file_url TEXT NOT NULL,
    file_type TEXT NOT NULL,
    course TEXT NOT NULL,
    branch TEXT NOT NULL,
    subject TEXT NOT NULL,
    subject_code TEXT NOT NULL,
    regulation TEXT NOT NULL,
    year TEXT NOT NULL,
    semester TEXT NOT NULL,
    tags TEXT[] DEFAULT '{}',
    uploader_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    uploader_name TEXT NOT NULL,
    uploader_avatar TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    likes INTEGER DEFAULT 0,
    loves INTEGER DEFAULT 0,
    happy INTEGER DEFAULT 0,
    shared INTEGER DEFAULT 0,
    views INTEGER DEFAULT 0,
    downloads INTEGER DEFAULT 0
);

-- Create comments table
CREATE TABLE public.comments (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    document_id UUID REFERENCES public.documents(id) ON DELETE CASCADE,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    user_name TEXT NOT NULL,
    user_avatar TEXT,
    content TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on tables
ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;

-- RLS Policies for documents
CREATE POLICY "Documents are viewable by everyone" ON public.documents
    FOR SELECT USING (true);

CREATE POLICY "Users can insert their own documents" ON public.documents
    FOR INSERT WITH CHECK (auth.uid() = uploader_id);

CREATE POLICY "Users can update their own documents" ON public.documents
    FOR UPDATE USING (auth.uid() = uploader_id);

CREATE POLICY "Users can update reaction counts" ON public.documents
    FOR UPDATE USING (true);

-- RLS Policies for comments
CREATE POLICY "Comments are viewable by everyone" ON public.comments
    FOR SELECT USING (true);

CREATE POLICY "Users can insert their own comments" ON public.comments
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own comments" ON public.comments
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own comments" ON public.comments
    FOR DELETE USING (auth.uid() = user_id);

-- Create storage bucket for documents
INSERT INTO storage.buckets (id, name, public) VALUES ('documents', 'documents', true);

-- Storage policies
CREATE POLICY "Anyone can view documents" ON storage.objects
    FOR SELECT USING (bucket_id = 'documents');

CREATE POLICY "Authenticated users can upload documents" ON storage.objects
    FOR INSERT WITH CHECK (bucket_id = 'documents' AND auth.role() = 'authenticated');

-- Function to increment reaction counts
CREATE OR REPLACE FUNCTION increment_reaction(document_id UUID, reaction_type TEXT)
RETURNS VOID AS $$
BEGIN
  CASE reaction_type
    WHEN 'likes' THEN
      UPDATE public.documents SET likes = likes + 1 WHERE id = document_id;
    WHEN 'loves' THEN
      UPDATE public.documents SET loves = loves + 1 WHERE id = document_id;
    WHEN 'happy' THEN
      UPDATE public.documents SET happy = happy + 1 WHERE id = document_id;
    WHEN 'shared' THEN
      UPDATE public.documents SET shared = shared + 1 WHERE id = document_id;
    WHEN 'views' THEN
      UPDATE public.documents SET views = views + 1 WHERE id = document_id;
    WHEN 'downloads' THEN
      UPDATE public.documents SET downloads = downloads + 1 WHERE id = document_id;
  END CASE;
END;
$$ LANGUAGE plpgsql;

-- Indexes for better performance
CREATE INDEX idx_documents_created_at ON public.documents(created_at DESC);
CREATE INDEX idx_documents_uploader_id ON public.documents(uploader_id);
CREATE INDEX idx_documents_course ON public.documents(course);
CREATE INDEX idx_documents_branch ON public.documents(branch);
CREATE INDEX idx_documents_subject ON public.documents(subject);
CREATE INDEX idx_documents_subject_code ON public.documents(subject_code);
CREATE INDEX idx_documents_regulation ON public.documents(regulation);
CREATE INDEX idx_documents_year ON public.documents(year);
CREATE INDEX idx_documents_semester ON public.documents(semester);
CREATE INDEX idx_documents_file_type ON public.documents(file_type);
CREATE INDEX idx_documents_tags ON public.documents USING GIN(tags);
CREATE INDEX idx_comments_document_id ON public.comments(document_id);
CREATE INDEX idx_comments_created_at ON public.comments(created_at DESC);