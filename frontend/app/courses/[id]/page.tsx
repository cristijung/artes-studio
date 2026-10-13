import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { ArrowLeft, Tag, User, Calendar } from 'lucide-react';
import { courseService } from '@/services/courseService';
import { CourseDetailsClient } from './CourseDetailsClient';

interface CourseDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function CourseDetailPage({ params }: CourseDetailPageProps) {
  const { id } = await params;

  let course;
  try {
    course = await courseService.getCourseById(id);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    notFound();
  }

  if (!course) {
    notFound();
  }

  return (
    <Suspense fallback={<div className="text-center py-20 text-muted">A carregar detalhes da oficina...</div>}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Botão de Voltar */}
        <Link 
          href="/courses"
          className="inline-flex items-center gap-2 text-muted hover:text-foreground transition-colors mb-8 text-sm font-medium"
        >
          <ArrowLeft size={16} />
          Voltar para a lista de oficinas
        </Link>

        {/* cabeçalho do curso */}
        <div className="bg-card-bg border border-border rounded-2xl p-8 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-brand-ocre/10 text-brand-ocre">
              <Tag size={14} />
              Oficina de Criação
            </span>
            <span className="text-2xl font-extrabold text-brand-teal">
              R$ {Number(course.price).toFixed(2)}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-4">
            {course.title}
          </h1>

          <p className="text-muted text-lg leading-relaxed mb-8">
            {course.description || 'Uma jornada imersiva para explorar novas técnicas, dominar ferramentas e expandir a sua expressão artística com acompanhamento dedicado.'}
          </p>

          {/* info do instrutor e data */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-border mb-8">
            {course.teacher && (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-ocre/20 flex items-center justify-center text-brand-ocre">
                  <User size={20} />
                </div>
                <div>
                  <p className="text-xs text-muted">Instrutor(a) Responsável</p>
                  <p className="text-sm font-semibold text-foreground">{course.teacher.name}</p>
                </div>
              </div>
            )}

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-teal/20 flex items-center justify-center text-brand-teal">
                <Calendar size={20} />
              </div>
              <div>
                <p className="text-xs text-muted">Cadastrado em</p>
                <p className="text-sm font-semibold text-foreground">
                  {new Date(course.createdAt).toLocaleDateString('pt-BR')}
                </p>
              </div>
            </div>
          </div>

          {/* btn de inscrição interativo isolado no componente client */}
          <CourseDetailsClient courseId={course.id} />
        </div>
      </div>
    </Suspense>
  );
}