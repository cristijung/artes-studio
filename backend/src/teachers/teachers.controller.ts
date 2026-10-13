import { Controller, Get, Post, Body } from '@nestjs/common';
import { TeachersService } from './teachers.service.js';

@Controller('teachers')
export class TeachersController {
  constructor(private readonly teachersService: TeachersService) {}

  @Get()
  findAll() {
    return this.teachersService.findAll();
  }

  @Post()
  create(@Body() createTeacherDto: any) {
    return this.teachersService.create(createTeacherDto);
  }
}