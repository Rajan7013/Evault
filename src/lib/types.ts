export type User = {
  id: string;
  name: string;
  avatarUrl: string;
};

export type Comment = {
  id: string;
  text: string;
  user: User;
  createdAt: string;
};

export type Document = {
  id: string;
  title: string;
  description: string;
  regulation: string;
  course: string;
  branch: string;
  year: number;
  semester: number;
  subject: string;
  subjectCode: string;
  documentType: string;
  tags: string[];
  uploader: User;
  uploadDate: string;
  views: number;
  downloads: number;
  likes: number;
  hearts: number;
  smiles: number;
  comments: Comment[];
  fileUrl: string;
  thumbnailUrl: string;
  thumbnailHint: string;
};
