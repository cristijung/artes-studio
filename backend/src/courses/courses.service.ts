import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class CoursesService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.course.findMany({
      include: {
        teacher: true, // traz os dados do professor associado ao curso
      },
    });
  }

  async create(data: { title: string; description?: string; price: number; teacherId?: string }) {
    return this.prisma.course.create({
      data: {
        title: data.title,
        description: data.description,
        price: data.price,
        teacherId: data.teacherId, // associa o ID do professor se enviado
      },
      include: {
        teacher: true,
      },
    });
  }
}