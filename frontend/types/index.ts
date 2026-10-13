export interface Teacher {
  id: string;
  name: string;
  email: string;  
}

export interface Course {
  id: string;
  title: string;
  description?: string | null;
  price: number | string;
  teacherId?: string | null;
  teacher?: {
    id: string;
    name: string;
  } | null;
  createdAt: string;
}

export interface Teacher {
  id: string;
  name: string;
  email: string;
  role?: 'ALUNO' | 'PROFESSOR' | 'ADMIN';
  bio?: string | null;
  specialty?: string | null;
  avatarUrl?: string | null;
  createdAt: string;
}

export interface ClassItem {
  id: string;
  startDate: string;
  endDate: string;
  schedule: string;
  capacity: number;
  courseId: string;
  course?: {
    id: string;
    title: string;
    price: number | string;
  } | null;
  createdAt: string;
}