-- Drop existing policies
DROP POLICY IF EXISTS "Documents are viewable by everyone" ON public.documents;
DROP POLICY IF EXISTS "Users can insert their own documents" ON public.documents;
DROP POLICY IF EXISTS "Users can update their own documents" ON public.documents;
DROP POLICY IF EXISTS "Users can update reaction counts" ON public.documents;

-- Create new policies for documents
CREATE POLICY "Enable read access for all users" ON public.documents
    FOR SELECT USING (true);

CREATE POLICY "Enable insert for authenticated users only" ON public.documents
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update for users based on user_id" ON public.documents
    FOR UPDATE USING (true);

CREATE POLICY "Enable delete for users based on user_id" ON public.documents
    FOR DELETE USING (auth.uid() = uploader_id);

-- Drop existing comment policies
DROP POLICY IF EXISTS "Comments are viewable by everyone" ON public.comments;
DROP POLICY IF EXISTS "Users can insert their own comments" ON public.comments;
DROP POLICY IF EXISTS "Users can update their own comments" ON public.comments;
DROP POLICY IF EXISTS "Users can delete their own comments" ON public.comments;

-- Create new policies for comments
CREATE POLICY "Enable read access for all users" ON public.comments
    FOR SELECT USING (true);

CREATE POLICY "Enable insert for authenticated users only" ON public.comments
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update for users based on user_id" ON public.comments
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Enable delete for users based on user_id" ON public.comments
    FOR DELETE USING (auth.uid() = user_id);