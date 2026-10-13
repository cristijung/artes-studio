"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, CalendarPlus, Save, Calendar, Clock, Users, BookOpen } from 'lucide-react';
import { classService } from '@/services/classService';
import { courseService } from '@/services/courseService';
import { ClassItem, Course } from '@/types';

type ClassFormData = {
  startDate: string;
  endDate: string;
  schedule: string;
  capacity: number;
  courseId: string;
};

export default function ClassesAdminPage() {
  const [classesList, setClassesList] = useState<ClassItem[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState<ClassFormData>({
    startDate: '',
    endDate: '',
    schedule: '',
    capacity: 15,
    courseId: '',
  });

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    // 1. Carrega os cursos com sucesso
    try {
      const coursesData = await courseService.getAllCourses();
      setCourses(coursesData);
    } catch (error) {
      console.error('Erro ao carregar cursos:', error);
    }

    // 2. Tenta carregar as turmas de forma isolada para não bloquear os cursos
    try {
      const classesData = await classService.getAllClasses();
      setClassesList(classesData);
    } catch (error) {
      console.warn('Endpoint de turmas ainda não implementado no backend:', error);
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await classService.createClass({
        ...formData,
        capacity: Number(formData.capacity),
      });

      setFormData({ startDate: '', endDate: '', schedule: '', capacity: 15, courseId: '' });
      setShowForm(false);
      loadData();
    } catch (error) {
      console.error('Erro ao cadastrar turma:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Voltar */}
      <Link 
        href="/admin" 
        className="inline-flex items-center gap-2 text-muted hover:text-foreground transition-colors mb-8 text-sm font-medium"
      >
        <ArrowLeft size={16} />
        Voltar para o Painel Administrativo
      </Link>

      {/* Cabeçalho */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-foreground">Turmas & Horários</h1>
          <p className="text-muted text-sm mt-1">
            Organize o calendário das oficinas, defina datas, horários e capacidade de vagas.
          </p>
        </div>
        <button
          onClick={() => setShowForm((prev) => !prev)}
          className="inline-flex items-center justify-center gap-2 bg-brand-ocre hover:bg-brand-ocre/90 text-white px-5 py-2.5 rounded-lg text-sm font-semibold shadow-sm transition-all cursor-pointer"
        >
          <CalendarPlus size={18} />
          {showForm ? 'Ver Lista de Turmas' : 'Abrir Nova Turma'}
        </button>
      </div>

      {/* Formulário */}
      {showForm && (
        <div className="bg-card-bg border border-border rounded-2xl p-8 shadow-sm mb-10">
          <h2 className="text-xl font-extrabold text-foreground mb-2">Agendar Nova Turma</h2>
          <p className="text-muted text-sm mb-6">
            Selecione a oficina correspondente e estabeleça o período e os horários das aulas.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Seleção do Curso */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                Oficina / Curso Vinculado
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-muted pointer-events-none">
                  <BookOpen size={18} />
                </span>
                <select
                  required
                  value={formData.courseId}
                  onChange={(e) => setFormData({ ...formData, courseId: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:border-brand-ocre transition-all cursor-pointer"
                >
                  <option value="">Selecione um curso...</option>
                  {courses.map((course) => (
                    <option key={course.id} value={course.id}>
                      {course.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {/* Data de Início */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                  Início das Aulas
                </label>
                <input
                  type="date"
                  required
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:border-brand-ocre transition-all"
                />
              </div>

              {/* Data de Término */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                  Término das Aulas
                </label>
                <input
                  type="date"
                  required
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:border-brand-ocre transition-all"
                />
              </div>

              {/* Capacidade de Vagas */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                  Limite de Vagas
                </label>
                <input
                  type="number"
                  required
                  min={1}
                  value={formData.capacity}
                  onChange={(e) => setFormData({ ...formData, capacity: Number(e.target.value) })}
                  className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:border-brand-ocre transition-all"
                />
              </div>
            </div>

            {/* Horário */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                Horário e Dias da Semana
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-muted pointer-events-none">
                  <Clock size={18} />
                </span>
                <input
                  type="text"
                  required
                  placeholder="Ex: Terças e Quintas, das 19h às 21h30"
                  value={formData.schedule}
                  onChange={(e) => setFormData({ ...formData, schedule: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:border-brand-ocre transition-all"
                />
              </div>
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
                className="inline-flex items-center gap-2 bg-brand-ocre hover:bg-brand-ocre/90 text-white px-6 py-2.5 rounded-xl text-sm font-semibold shadow-sm transition-all disabled:opacity-50 cursor-pointer"
              >
                <Save size={18} />
                {loading ? 'Salvando...' : 'Salvar Turma'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Grid de Turmas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {classesList.map((item) => (
          <div 
            key={item.id} 
            className="bg-card-bg border border-border rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:border-brand-ocre/40 transition-all"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-ocre/10 text-brand-ocre">
                  <Calendar size={14} />
                  Turma Ativa
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-muted">
                  <Users size={14} />
                  {item.capacity} vagas
                </span>
              </div>
              <h2 className="text-xl font-bold text-foreground mb-2">
                {item.course?.title || 'Curso vinculado'}
              </h2>
              <p className="text-muted text-sm flex items-center gap-2 mb-4">
                <Clock size={16} className="text-brand-ocre" />
                {item.schedule}
              </p>
            </div>

            <div className="pt-4 border-t border-border flex items-center justify-between text-xs text-muted">
              <span>Início: {new Date(item.startDate).toLocaleDateString('pt-BR')}</span>
              <span>Término: {new Date(item.endDate).toLocaleDateString('pt-BR')}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}