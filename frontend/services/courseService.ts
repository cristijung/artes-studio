import { apiFetch } from './api';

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

export const courseService = {
  // Lista todas as oficinas com os dados dos professores integrados
  async getAllCourses(): Promise<Course[]> {
    return apiFetch<Course[]>('/courses');
  },

  // Cria uma nova oficina
  async createCourse(data: { title: string; description?: string; price: number; teacherId?: string }): Promise<Course> {
    return apiFetch<Course[]>('/courses', {
      method: 'POST',
      body: JSON.stringify(data),
    }) as unknown as Course;
  },
};