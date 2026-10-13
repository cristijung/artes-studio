import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class ClassesService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.classItem.findMany({
      include: { course: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async create(data: { startDate: string; endDate: string; schedule: string; capacity: number; courseId: string }) {
    return this.prisma.classItem.create({
      data: {
        startDate: new Date(data.startDate),
        endDate: new Date(data.endDate),
        schedule: data.schedule,
        capacity: Number(data.capacity),
        courseId: data.courseId,
      },
      include: { course: true },
    });
  }
}