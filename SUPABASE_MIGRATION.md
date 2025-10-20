# Supabase Migration Guide

## Setup Steps

1. **Create Supabase Project**
   - Go to https://supabase.com/dashboard
   - Click "New project"
   - Choose organization and enter project details
   - Wait for project to be ready

2. **Get Project Credentials**
   - Go to Settings > API
   - Copy the Project URL and anon public key
   - Update `.env.local`:
     ```
     NEXT_PUBLIC_SUPABASE_URL=your_project_url
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
     ```

3. **Setup Database**
   - Go to SQL Editor in Supabase dashboard
   - Copy and paste the contents of `supabase-setup.sql`
   - Run the SQL to create tables, policies, and functions

4. **Configure Authentication**
   - Go to Authentication > Settings
   - Configure email templates if needed
   - Enable email confirmations (optional)

5. **Test the Application**
   - Run `npm run dev`
   - Try signing up, logging in, and uploading documents

## Key Changes Made

- ✅ Replaced Firebase with Supabase
- ✅ Updated authentication system
- ✅ Created PostgreSQL database schema
- ✅ Added Row Level Security (RLS) policies
- ✅ Configured file storage
- ✅ Updated all components to use Supabase
- ✅ Removed all Firebase dependencies

## Features Available

- User authentication (signup/login/logout)
- Document upload and storage
- Document viewing and reactions
- Comments system
- Search functionality
- User profiles

## Next Steps

1. Update environment variables
2. Run the SQL setup script
3. Test all functionality
4. Deploy to production when ready