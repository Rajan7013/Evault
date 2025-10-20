-- Create user_reactions table to track individual user reactions
CREATE TABLE public.user_reactions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    document_id UUID REFERENCES public.documents(id) ON DELETE CASCADE,
    reaction_type TEXT NOT NULL CHECK (reaction_type IN ('likes', 'loves', 'happy', 'shared')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, document_id) -- One reaction per user per document
);

-- Create document_views table to track views
CREATE TABLE public.document_views (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    document_id UUID REFERENCES public.documents(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create document_downloads table to track downloads
CREATE TABLE public.document_downloads (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    document_id UUID REFERENCES public.documents(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.user_reactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.document_views ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.document_downloads ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "User reactions are viewable by everyone" ON public.user_reactions FOR SELECT USING (true);
CREATE POLICY "Users can manage their own reactions" ON public.user_reactions FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Document views are viewable by everyone" ON public.document_views FOR SELECT USING (true);
CREATE POLICY "Users can create their own views" ON public.document_views FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Document downloads are viewable by everyone" ON public.document_downloads FOR SELECT USING (true);
CREATE POLICY "Users can create their own downloads" ON public.document_downloads FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Function to handle user reactions (add/remove/change)
CREATE OR REPLACE FUNCTION handle_user_reaction(p_document_id UUID, p_reaction_type TEXT, p_user_id UUID)
RETURNS JSON AS $$
DECLARE
    existing_reaction TEXT;
    reaction_counts JSON;
BEGIN
    -- Get existing reaction
    SELECT reaction_type INTO existing_reaction 
    FROM public.user_reactions 
    WHERE user_id = p_user_id AND document_id = p_document_id;
    
    -- If same reaction, remove it
    IF existing_reaction = p_reaction_type THEN
        DELETE FROM public.user_reactions 
        WHERE user_id = p_user_id AND document_id = p_document_id;
        
        -- Decrease count
        CASE p_reaction_type
            WHEN 'likes' THEN UPDATE public.documents SET likes = GREATEST(0, likes - 1) WHERE id = p_document_id;
            WHEN 'loves' THEN UPDATE public.documents SET loves = GREATEST(0, loves - 1) WHERE id = p_document_id;
            WHEN 'happy' THEN UPDATE public.documents SET happy = GREATEST(0, happy - 1) WHERE id = p_document_id;
            WHEN 'shared' THEN UPDATE public.documents SET shared = GREATEST(0, shared - 1) WHERE id = p_document_id;
        END CASE;
    ELSE
        -- If different reaction exists, decrease old count
        IF existing_reaction IS NOT NULL THEN
            CASE existing_reaction
                WHEN 'likes' THEN UPDATE public.documents SET likes = GREATEST(0, likes - 1) WHERE id = p_document_id;
                WHEN 'loves' THEN UPDATE public.documents SET loves = GREATEST(0, loves - 1) WHERE id = p_document_id;
                WHEN 'happy' THEN UPDATE public.documents SET happy = GREATEST(0, happy - 1) WHERE id = p_document_id;
                WHEN 'shared' THEN UPDATE public.documents SET shared = GREATEST(0, shared - 1) WHERE id = p_document_id;
            END CASE;
        END IF;
        
        -- Insert/Update new reaction
        INSERT INTO public.user_reactions (user_id, document_id, reaction_type)
        VALUES (p_user_id, p_document_id, p_reaction_type)
        ON CONFLICT (user_id, document_id) 
        DO UPDATE SET reaction_type = p_reaction_type, created_at = NOW();
        
        -- Increase new count
        CASE p_reaction_type
            WHEN 'likes' THEN UPDATE public.documents SET likes = likes + 1 WHERE id = p_document_id;
            WHEN 'loves' THEN UPDATE public.documents SET loves = loves + 1 WHERE id = p_document_id;
            WHEN 'happy' THEN UPDATE public.documents SET happy = happy + 1 WHERE id = p_document_id;
            WHEN 'shared' THEN UPDATE public.documents SET shared = shared + 1 WHERE id = p_document_id;
        END CASE;
    END IF;
    
    -- Return updated counts
    SELECT json_build_object(
        'likes', likes,
        'loves', loves,
        'happy', happy,
        'shared', shared,
        'user_reaction', (SELECT reaction_type FROM public.user_reactions WHERE user_id = p_user_id AND document_id = p_document_id)
    ) INTO reaction_counts
    FROM public.documents WHERE id = p_document_id;
    
    RETURN reaction_counts;
END;
$$ LANGUAGE plpgsql;

-- Function to track document view
CREATE OR REPLACE FUNCTION track_document_view(p_document_id UUID, p_user_id UUID)
RETURNS VOID AS $$
BEGIN
    -- Insert view record
    INSERT INTO public.document_views (user_id, document_id) 
    VALUES (p_user_id, p_document_id);
    
    -- Increment view count
    UPDATE public.documents SET views = views + 1 WHERE id = p_document_id;
END;
$$ LANGUAGE plpgsql;

-- Function to track document download
CREATE OR REPLACE FUNCTION track_document_download(p_document_id UUID, p_user_id UUID)
RETURNS VOID AS $$
BEGIN
    -- Insert download record
    INSERT INTO public.document_downloads (user_id, document_id) 
    VALUES (p_user_id, p_document_id);
    
    -- Increment download count
    UPDATE public.documents SET downloads = downloads + 1 WHERE id = p_document_id;
END;
$$ LANGUAGE plpgsql;

-- Indexes for performance
CREATE INDEX idx_user_reactions_user_document ON public.user_reactions(user_id, document_id);
CREATE INDEX idx_document_views_document ON public.document_views(document_id);
CREATE INDEX idx_document_downloads_document ON public.document_downloads(document_id);