-- Enhanced RLS policies for documents table
DROP POLICY IF EXISTS "Documents are viewable by everyone" ON documents;
DROP POLICY IF EXISTS "Users can insert their own documents" ON documents;
DROP POLICY IF EXISTS "Users can update their own documents" ON documents;
DROP POLICY IF EXISTS "Users can delete their own documents" ON documents;

-- Documents policies
CREATE POLICY "Documents are viewable by everyone" ON documents
  FOR SELECT USING (true);

CREATE POLICY "Users can insert their own documents" ON documents
  FOR INSERT WITH CHECK (auth.uid() = uploader_id);

CREATE POLICY "Users can update their own documents" ON documents
  FOR UPDATE USING (auth.uid() = uploader_id);

CREATE POLICY "Users can delete their own documents" ON documents
  FOR DELETE USING (auth.uid() = uploader_id);

-- Enhanced RLS policies for comments table
DROP POLICY IF EXISTS "Comments are viewable by everyone" ON comments;
DROP POLICY IF EXISTS "Users can insert their own comments" ON comments;
DROP POLICY IF EXISTS "Users can update their own comments" ON comments;
DROP POLICY IF EXISTS "Users can delete their own comments" ON comments;

-- Comments policies
CREATE POLICY "Comments are viewable by everyone" ON comments
  FOR SELECT USING (true);

CREATE POLICY "Users can insert their own comments" ON comments
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own comments" ON comments
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own comments" ON comments
  FOR DELETE USING (auth.uid() = user_id);

-- Enhanced RLS policies for user_reactions table
DROP POLICY IF EXISTS "Reactions are viewable by everyone" ON user_reactions;
DROP POLICY IF EXISTS "Users can manage their own reactions" ON user_reactions;

-- User reactions policies
CREATE POLICY "Reactions are viewable by everyone" ON user_reactions
  FOR SELECT USING (true);

CREATE POLICY "Users can manage their own reactions" ON user_reactions
  FOR ALL USING (auth.uid() = user_id);

-- Add content length constraints
ALTER TABLE documents ADD CONSTRAINT title_length CHECK (char_length(title) <= 200);
ALTER TABLE documents ADD CONSTRAINT description_length CHECK (char_length(description) <= 1000);
ALTER TABLE comments ADD CONSTRAINT content_length CHECK (char_length(content) <= 500);

-- Add rate limiting function
CREATE OR REPLACE FUNCTION check_rate_limit(user_id UUID, action_type TEXT, max_actions INTEGER, time_window INTERVAL)
RETURNS BOOLEAN AS $$
DECLARE
  action_count INTEGER;
BEGIN
  -- Count actions in time window
  SELECT COUNT(*) INTO action_count
  FROM (
    SELECT created_at FROM documents WHERE uploader_id = user_id AND created_at > NOW() - time_window
    UNION ALL
    SELECT created_at FROM comments WHERE user_id = check_rate_limit.user_id AND created_at > NOW() - time_window
  ) actions;
  
  RETURN action_count < max_actions;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;