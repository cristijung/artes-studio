"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, UserPlus, Save, User, Mail, Award, FileText } from 'lucide-react';
import { teacherService } from '@/services/teacherService';
import { Teacher } from '@/types';

type TeacherFormData = Omit<Teacher, 'id' | 'createdAt'>;

export default function TeachersAdminPage() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<TeacherFormData>({
    name: '',
    email: '',
    bio: '',
    specialty: '',
    avatarUrl: '',
  });

  // carrega os professores --> pode ser adaptado para Server Component se preferir separar a listagem
  useEffect(() => {
    loadTeachers();
  }, []);

  async function loadTeachers() {
    try {
      const data = await teacherService.getAllTeachers();
      setTeachers(data);
    } catch (error) {
      console.error('Erro ao carregar professores:', error);
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await teacherService.createTeacher(formData);
      setFormData({ name: '', email: '', bio: '', specialty: '', avatarUrl: '' });
      setShowForm(false);
      loadTeachers();
    } catch (error) {
      console.error('Erro ao cadastrar professor:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* navegação e voltar */}
      <Link 
        href="/admin" 
        className="inline-flex items-center gap-2 text-muted hover:text-foreground transition-colors mb-8 text-sm font-medium"
      >
        <ArrowLeft size={16} />
        Voltar para o Painel Administrativo
      </Link>

      {/* cabeçalho da seção */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-foreground">Corpo Docente</h1>
          <p className="text-muted text-sm mt-1">
            Gerencie os professores e instrutores vinculados às oficinas do ArteStudio.
          </p>
        </div>
        <button
          onClick={() => setShowForm((prev) => !prev)}
          className="inline-flex items-center justify-center gap-2 bg-brand-teal hover:bg-brand-teal/90 text-white px-5 py-2.5 rounded-lg text-sm font-semibold shadow-sm transition-all cursor-pointer"
        >
          <UserPlus size={18} />
          {showForm ? 'Ver Lista de Professores' : 'Cadastrar Professor'}
        </button>
      </div>

      {/* form retrátil */}
      {showForm ? (
        <div className="bg-card-bg border border-border rounded-2xl p-8 shadow-sm mb-10">
          <h2 className="text-xl font-extrabold text-foreground mb-2">Cadastrar Novo Professor</h2>
          <p className="text-muted text-sm mb-6">
            Preencha os dados do instrutor para disponibilizá-lo na criação de novas oficinas.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">              
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                  Nome Completo
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-muted pointer-events-none">
                    <User size={18} />
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Carlos Eduardo Lima"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:border-brand-teal transition-all"
                  />
                </div>
              </div>

              
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                  E-mail de Contato
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-muted pointer-events-none">
                    <Mail size={18} />
                  </span>
                  <input
                    type="email"
                    required
                    placeholder="carlos.lima@artestudio.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:border-brand-teal transition-all"
                  />
                </div>
              </div>
            </div>

            
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                Especialidade / Área de Atuação
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-muted pointer-events-none">
                  <Award size={18} />
                </span>
                <input
                  type="text"
                  required
                  placeholder="Ex: Escultura em Argila e Cerâmica Contemporânea"
                  value={formData.specialty ?? ''}
                  onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:border-brand-teal transition-all"
                />
              </div>
            </div>

           
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                Mini Biografia
              </label>
              <div className="relative">
                <span className="absolute top-3 left-3 text-muted pointer-events-none">
                  <FileText size={18} />
                </span>
                <textarea
                  rows={3}
                  required
                  placeholder="Breve resumo da trajetória profissional e artística do professor..."
                  value={formData.bio ?? ''}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:border-brand-teal transition-all resize-none"
                />
              </div>
            </div>

            {/* btns do form */}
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
                {loading ? 'Salvando...' : 'Salvar Professor'}
              </button>
            </div>
          </form>
        </div>
      ) : null}

      {/* grid de professores cadastrados */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {teachers.map((teacher) => (
          <div 
            key={teacher.id} 
            className="bg-card-bg border border-border rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:border-brand-teal/40 transition-all"
          >
            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h2 className="text-xl font-bold text-foreground">{teacher.name}</h2>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-brand-ocre mt-1">
                    <Award size={14} />
                    {teacher.specialty}
                  </span>
                </div>
              </div>
              <p className="text-muted text-sm leading-relaxed mb-6">
                {teacher.bio}
              </p>
            </div>

            <div className="pt-4 border-t border-border flex items-center justify-between text-xs text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Mail size={14} />
                {teacher.email}
              </span>
              <span className="text-[11px] bg-background px-2.5 py-1 rounded-md border border-border">
                Cadastrado em {new Date(teacher.createdAt).toLocaleDateString('pt-BR')}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}