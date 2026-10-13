import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { CoursesModule } from './courses/courses.module.js';
import { UsersModule } from './users/users.module.js';
import { EnrollmentsModule } from './enrollments/enrollments.module.js';
import { TeachersModule } from './teachers/teachers.module.js';
import { ClassesModule } from './classes/classes.module.js';

@Module({
  imports: [
    PrismaModule,   // disponibiliza o PrismaService para toda a aplicação
    CoursesModule,  // registra o módulo de gestão de cursos e oficinas
    UsersModule,    // registra o módulo de gestão de usuários  
    EnrollmentsModule, // registra o módulo de gestão de matrículas
    TeachersModule, // registra o módulo de gestão de professores
    ClassesModule,  // registra o módulo de gestão de turmas
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}