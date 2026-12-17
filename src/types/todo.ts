export interface Todo {
  id: string;
  title: string;
  description: string | null;
  done: boolean;
  userId: string;
  createdAt: string;
  updatedAt: string;
}
