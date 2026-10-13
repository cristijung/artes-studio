import { apiFetch } from './api';
import { Teacher } from '@/types';

export const userService = {
  // lista todos os instrutores/usuários
  async getAllTeachers(): Promise<Teacher[]> {
    return apiFetch<Teacher[]>('/users'); // ou a rota correta do seu backend para usuários/professores
  },
};