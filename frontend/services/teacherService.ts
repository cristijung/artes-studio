import { apiFetch } from './api';
import { Teacher } from '@/types';

export const teacherService = {
  // lista todos os professores cadastrados
  async getAllTeachers(): Promise<Teacher[]> {
    return apiFetch<Teacher[]>('/teachers');
  },

  // cadastra um novo professor
  async createTeacher(data: Omit<Teacher, 'id' | 'createdAt'>): Promise<Teacher> {
    return apiFetch<Teacher>('/teachers', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};