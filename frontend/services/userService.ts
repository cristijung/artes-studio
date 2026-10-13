import { apiFetch } from './api';
import { Teacher } from './courseService';

export const userService = {
  async getAllUsers(): Promise<Teacher[]> {
    return apiFetch<Teacher[]>('/users');
  },
};