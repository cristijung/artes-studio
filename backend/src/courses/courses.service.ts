import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class CoursesService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.course.findMany();
  }

  async create(data: { title: string; description?: string; price: number }) {
    return this.prisma.course.create({
      data: {
        title: data.title,
        description: data.description,
        price: data.price, // O Prisma aceita number diretamente e converte para Decimal no banco
      },
    });
  }
}