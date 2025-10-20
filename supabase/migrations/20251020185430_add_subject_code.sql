-- Add subject_code column to documents table
ALTER TABLE public.documents 
ADD COLUMN subject_code TEXT NOT NULL DEFAULT '';