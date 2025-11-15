export type Book = {
  id: number;
  title: string;
  author: string;
  status: 'planning' | 'reading' | 'done';
  created_at: number;
};