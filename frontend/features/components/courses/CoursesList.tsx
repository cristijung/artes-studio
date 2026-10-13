import { BookOpen } from 'lucide-react';
import { courseService } from '@/services/courseService';
import { CourseCard } from './CourseCard';
import { Course } from '@/types';

export async function CoursesList() {
  let courses: Course[] = [];
  let errorMsg: string | null = null;

  try {
    courses = await courseService.getAllCourses();
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    errorMsg = 'Não foi possível conectar ao servidor NestJS na porta 3000. Verifique se o backend está em execução.';
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12 text-center sm:text-left">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground mb-3">
          Oficinas de <span className="text-brand-teal">Criação</span>
        </h1>
        <p className="text-muted text-lg max-w-2xl">
          Explore os nossos cursos e oficinas artísticas. Desenvolva o seu potencial criativo com orientação especializada.
        </p>
      </div>

      {errorMsg && (
        <div className="bg-brand-vermelho/10 border border-brand-vermelho text-brand-vermelho p-4 rounded-lg mb-8 text-center sm:text-left">
          <p className="font-semibold">Atenção:</p>
          <p>{errorMsg}</p>
        </div>
      )}

      {!errorMsg && courses.length === 0 ? (
        <div className="text-center py-16 bg-card-bg border border-border rounded-xl">
          <BookOpen className="mx-auto h-12 w-12 text-muted mb-4" />
          <h3 className="text-lg font-medium text-foreground">Nenhuma oficina encontrada</h3>
          <p className="text-muted text-sm mt-1">Ainda não há cursos cadastrados no sistema.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}