import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { CoursesModule } from './courses/courses.module.js';

@Module({
  imports: [
    PrismaModule,   // disponibiliza o PrismaService para toda a aplicação
    CoursesModule,  // registra o módulo de gestão de cursos e oficinas
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}