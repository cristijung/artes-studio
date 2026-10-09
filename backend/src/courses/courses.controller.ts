import { Controller, Get, Post, Body } from '@nestjs/common';
import { CoursesService } from './courses.service.js';

@Controller('courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @Get()
  findAll() {
    return this.coursesService.findAll();
  }

  @Post()
  create(@Body() body: { title: string; description: string; price: number; duration: string }) {
    return this.coursesService.create(body);
  }
}