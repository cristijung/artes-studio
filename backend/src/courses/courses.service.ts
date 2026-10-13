import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class CoursesService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.course.findMany({
      include: { teacher: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const course = await this.prisma.course.findUnique({
      where: { id },
      include: { teacher: true },
    });

    if (!course) {
      throw new NotFoundException(`Curso com ID ${id} não encontrado.`);
    }

    return course;
  }

  async create(data: { title: string; description?: string; price: number; teacherId?: string }) {
    return this.prisma.course.create({
      data,
      include: { teacher: true },
    });
  }
}