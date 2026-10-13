import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class TeachersService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    // Buscando usuários que possuem o papel de PROFESSOR ou que tenham bio preenchida
    return this.prisma.user.findMany({
      where: { role: 'PROFESSOR' },
      orderBy: { createdAt: 'desc' },
    });
  }

  async create(data: { name: string; email: string; bio?: string; specialty?: string; avatarUrl?: string }) {
    return this.prisma.user.create({
      data: {
        ...data,
        role: 'PROFESSOR',
      },
    });
  }
}