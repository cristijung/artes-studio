import { Controller, Get, Post, Body } from '@nestjs/common';
import { EnrollmentsService } from './enrollments.service.js';
import { EnrollmentStatus } from '@prisma/client';

@Controller('enrollments')
export class EnrollmentsController {
  constructor(private readonly enrollmentsService: EnrollmentsService) {}

  @Get()
  findAll() {
    return this.enrollmentsService.findAll();
  }

  @Post()
  create(@Body() body: { userId: string; courseId: string; status?: EnrollmentStatus }) {
    return this.enrollmentsService.create(body);
  }
}