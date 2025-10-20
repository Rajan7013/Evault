export type User = {
  id: string;
  name: string;
  avatarUrl: string;
};

export type Comment = {
  id: string;
  content: string;
  user_name: string;
  user_avatar: string | null;
  user_id: string;
  document_id: string;
  created_at: string;
};

export type Document = {
  id: string;
  title: string;
  description: string;
  regulation: string;
  course: string;
  branch: string;
  subject: string;
  subject_code: string;
  year: string;
  semester: string;
  file_type: string;
  tags: string[];
  uploader_id: string;
  uploader_name: string;
  uploader_avatar: string | null;
  created_at: string;
  updated_at: string;
  file_url: string;
  downloads: number;
  views: number;
  likes: number;
  loves: number;
  happy: number;
  shared: number;
};

export type ReactionType = 'likes' | 'loves' | 'happy' | 'shared';
