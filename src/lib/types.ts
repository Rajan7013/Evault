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
  uploaderId: string;
  uploader: User;
  uploadDate: string;
};

export type FirestoreDocument = Omit<Document, 'uploader'> & {
  uploader: {
    name: string;
    avatarUrl: string;
  }
};