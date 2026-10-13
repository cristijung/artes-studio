import { apiFetch } from './api';
import { Course } from '@/types';

export const courseService = {
  // lista todas as oficinas com os dados dos professores integrados
  async getAllCourses(): Promise<Course[]> {
    return apiFetch<Course[]>('/courses');
  },

  // busca uma oficina específica pelo ID
  async getCourseById(id: string): Promise<Course> {
    return apiFetch<Course>(`/courses/${id}`);
  },

  // cria uma nova oficina
  async createCourse(data: {title: string; description?: string | null; price: number; teacherId?: string | null}): Promise<Course> {
    return apiFetch<Course>('/courses', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};
