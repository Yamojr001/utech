export interface Program {
  id: string;
  title: string;
  description: string;
  image?: string;
  category: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  image?: string;
}

export interface ProgressUpdate {
  id: string;
  title: string;
  description: string;
  metric: string; // e.g., "1M NGN Won"
  date: string;
  image?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  date: string;
}
