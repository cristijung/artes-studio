import { Controller, Get, Post, Body } from '@nestjs/common';
import { ClassesService } from './classes.service.js';

@Controller('classes')
export class ClassesController {
  constructor(private readonly classesService: ClassesService) {}

  @Get()
  findAll() {
    return this.classesService.findAll();
  }

  @Post()
  create(@Body() body: any) {
    return this.classesService.create(body);
  }
}