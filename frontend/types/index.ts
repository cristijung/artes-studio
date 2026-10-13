export interface Teacher {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface Course {
  id: string;
  title: string;
  description?: string;
  price: number | string;
  teacherId?: string;
  teacher?: Teacher;
  createdAt: string;
}