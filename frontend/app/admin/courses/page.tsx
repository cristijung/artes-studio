"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, BookPlus, Save, BookOpen, Tag, DollarSign, User as UserIcon } from 'lucide-react';
import { courseService } from '@/services/courseService';
import { teacherService } from '@/services/teacherService';
import { Course, Teacher } from '@/types';

type CourseFormData = {
  title: string;
  description: string;
  price: string;
  teacherId: string;
};

export default function CoursesAdminPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState<CourseFormData>({
    title: '',
    description: '',
    price: '',
    teacherId: '',
  });

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const [coursesData, teachersData] = await Promise.all([
        courseService.getAllCourses(),
        teacherService.getAllTeachers(),
      ]);
      setCourses(coursesData);
      setTeachers(teachersData);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await courseService.createCourse({
        title: formData.title,
        description: formData.description,
        price: Number(formData.price),
        teacherId: formData.teacherId || null,
      });

      setFormData({ title: '', description: '', price: '', teacherId: '' });
      setShowForm(false);
      loadData();
    } catch (error) {
      console.error('Erro ao cadastrar curso:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Navegação e Voltar */}
      <Link 
        href="/admin" 
        className="inline-flex items-center gap-2 text-muted hover:text-foreground transition-colors mb-8 text-sm font-medium"
      >
        <ArrowLeft size={16} />
        Voltar para o Painel Administrativo
      </Link>

      {/* Cabeçalho da Seção */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-foreground">Cursos & Oficinas</h1>
          <p className="text-muted text-sm mt-1">
            Cadastre novas ementas, defina valores e atribua os professores responsáveis.
          </p>
        </div>
        <button
          onClick={() => setShowForm((prev) => !prev)}
          className="inline-flex items-center justify-center gap-2 bg-brand-teal hover:bg-brand-teal/90 text-white px-5 py-2.5 rounded-lg text-sm font-semibold shadow-sm transition-all cursor-pointer"
        >
          <BookPlus size={18} />
          {showForm ? 'Ver Lista de Cursos' : 'Cadastrar Novo Curso'}
        </button>
      </div>

      {/* Formulário de Cadastro de Curso */}
      {showForm && (
        <div className="bg-card-bg border border-border rounded-2xl p-8 shadow-sm mb-10">
          <h2 className="text-xl font-extrabold text-foreground mb-2">Criar Oficina</h2>
          <p className="text-muted text-sm mb-6">
            Preencha os detalhes da oficina e escolha o instrutor do corpo docente correspondente.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Título */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                  Título da Oficina
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-muted pointer-events-none">
                    <BookOpen size={18} />
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Pintura em Óleo Avançada"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:border-brand-teal transition-all"
                  />
                </div>
              </div>

              {/* Preço */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                  Valor (R$)
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-muted pointer-events-none">
                    <DollarSign size={18} />
                  </span>
                  <input
                    type="number"
                    step="0.01"
                    required
                    placeholder="250.00"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:border-brand-teal transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Professor Responsável */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                Professor Responsável
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-muted pointer-events-none">
                  <UserIcon size={18} />
                </span>
                <select
                  value={formData.teacherId}
                  onChange={(e) => setFormData({ ...formData, teacherId: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:border-brand-teal transition-all cursor-pointer"
                >
                  <option value="">Selecione um professor...</option>
                  {teachers.map((teacher) => (
                    <option key={teacher.id} value={teacher.id}>
                      {teacher.name} ({teacher.specialty || 'Geral'})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Descrição */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                Descrição e Ementa
              </label>
              <textarea
                rows={3}
                required
                placeholder="Detalhes sobre o conteúdo programático da oficina..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:border-brand-teal transition-all resize-none"
              />
            </div>

            {/* Botões */}
            <div className="pt-4 border-t border-border flex justify-end gap-4">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-5 py-2.5 rounded-xl border border-border text-sm font-semibold text-muted hover:text-foreground transition-all cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 bg-brand-teal hover:bg-brand-teal/90 text-white px-6 py-2.5 rounded-xl text-sm font-semibold shadow-sm transition-all disabled:opacity-50 cursor-pointer"
              >
                <Save size={18} />
                {loading ? 'Salvando...' : 'Salvar Curso'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Grid de Cursos Cadastrados */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((course) => (
          <div 
            key={course.id} 
            className="bg-card-bg border border-border rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:border-brand-teal/40 transition-all"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-ocre/10 text-brand-ocre">
                  <Tag size={14} />
                  Oficina
                </span>
                <span className="text-lg font-extrabold text-brand-teal">
                  R$ {Number(course.price).toFixed(2)}
                </span>
              </div>
              <h2 className="text-xl font-bold text-foreground mb-2">{course.title}</h2>
              <p className="text-muted text-sm leading-relaxed mb-6 line-clamp-3">
                {course.description || 'Sem descrição informada.'}
              </p>
            </div>

            <div className="pt-4 border-t border-border flex items-center justify-between text-xs text-muted">
              <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                <UserIcon size={14} className="text-brand-teal" />
                {course.teacher?.name || 'Professor não atribuído'}
              </span>
              <span>{new Date(course.createdAt).toLocaleDateString('pt-BR')}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}