export type User = {
  id: string;
  name: string;
  avatarUrl: string;
};

export type Comment = {
  id: string;
  text: string;
  user: {
    name: string;
    avatarUrl: string;
  };
  userId: string;
  createdAt: any;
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
  uploadDate: any;
  fileUrl: string;
  thumbnailUrl: string;
  thumbnailHint: string;
  downloads: number;
  views: number;
  likes: number;
};

export type FirestoreDocument = Omit<Document, 'id' | 'uploader'> & {
  uploader: {
    name: string;
    avatarUrl: string;
  }
};
