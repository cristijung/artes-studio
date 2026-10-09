import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Role } from '@prisma/client';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.user.findMany({
      include: { enrollments: true },
    });
  }

  async create(data: { email: string; name: string; role?: Role }) {
    return this.prisma.user.create({
      data: {
        email: data.email,
        name: data.name,
        role: data.role || Role.ALUNO,
      },
    });
  }
}