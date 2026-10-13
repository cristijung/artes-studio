import { apiFetch } from './api';
import { ClassItem } from '@/types';

export const classService = {
  async getAllClasses(): Promise<ClassItem[]> {
    return apiFetch<ClassItem[]>('/classes');
  },

  async createClass(data: {
    startDate: string;
    endDate: string;
    schedule: string;
    capacity: number;
    courseId: string;
  }): Promise<ClassItem> {
    return apiFetch<ClassItem>('/classes', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};