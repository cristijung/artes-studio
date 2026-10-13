import Link from 'next/link';
import { Tag, User, ArrowRight } from 'lucide-react';
import { Course } from '@/types';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <div className="bg-card-bg border border-border rounded-xl p-6 shadow-sm hover:border-brand-teal transition-all duration-200 flex flex-col justify-between group">
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-ocre/10 text-brand-ocre">
            <Tag size={12} />
            Oficina de Criação
          </span>
          <span className="text-lg font-bold text-brand-teal">
            R$ {Number(course.price).toFixed(2)}
          </span>
        </div>

        <h2 className="text-xl font-bold text-foreground group-hover:text-brand-teal transition-colors mb-2">
          {course.title}
        </h2>
        <p className="text-muted text-sm line-clamp-3 mb-6">
          {course.description || 'Uma jornada imersiva para explorar novas técnicas e expandir a sua expressão artística.'}
        </p>
      </div>

      <div>
        {course.teacher && (
          <div className="flex items-center gap-2 pt-4 border-t border-border mb-6 text-sm text-muted">
            <User size={16} className="text-brand-ocre" />
            <span>Instrutor(a): <strong className="text-foreground">{course.teacher.name}</strong></span>
          </div>
        )}

        <Link
          href={`/courses/${course.id}`}
          className="w-full flex items-center justify-center gap-2 bg-brand-teal hover:bg-brand-teal/90 text-white font-semibold py-2.5 px-4 rounded-lg text-sm transition-all shadow-sm"
        >
          Ver Detalhes & Inscrição
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}