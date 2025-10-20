-- Create document_downloads table for tracking user downloads
CREATE TABLE IF NOT EXISTS document_downloads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  document_id UUID NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  downloaded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(document_id, user_id, downloaded_at)
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_document_downloads_user_id ON document_downloads(user_id);
CREATE INDEX IF NOT EXISTS idx_document_downloads_document_id ON document_downloads(document_id);

-- Enable RLS
ALTER TABLE document_downloads ENABLE ROW LEVEL SECURITY;

-- RLS policies
CREATE POLICY "Users can view their own downloads" ON document_downloads
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own downloads" ON document_downloads
  FOR INSERT WITH CHECK (auth.uid() = user_id);