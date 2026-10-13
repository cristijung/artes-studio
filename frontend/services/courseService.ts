import { apiFetch } from './api';
import { Course } from '@/types';

export const courseService = {
  // lista todas as oficinas com os dados dos professores integrados
  async getAllCourses(): Promise<Course[]> {
    return apiFetch<Course[]>('/courses');
  },

  // cria uma nova oficina
  async createCourse(data: { title: string; description?: string; price: number; teacherId?: string }): Promise<Course> {
    return apiFetch<Course[]>('/courses', {
      method: 'POST',
      body: JSON.stringify(data),
    }) as unknown as Course;
  },
};