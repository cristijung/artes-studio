import Link from 'next/link';
import { BookOpen, Users, Calendar, ShieldCheck, ArrowRight } from 'lucide-react';

export default function AdminDashboardPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Cabeçalho da Área Restrita */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-border">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-brand-teal/10 text-brand-teal mb-3">
            <ShieldCheck size={14} />
            Área Restrita / Gestão
          </div>
          <h1 className="text-3xl font-extrabold text-foreground">
            Painel Administrativo ArteStudio
          </h1>
          <p className="text-muted text-sm mt-1">
            Gerencie os cursos, turmas e o corpo docente da plataforma de forma centralizada.
          </p>
        </div>
      </div>

      {/* Grid de Atalhos Administrativos */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card: Cursos */}
        <Link
          href="/admin/courses"
          className="bg-card-bg border border-border rounded-2xl p-6 shadow-sm hover:border-brand-teal transition-all flex flex-col justify-between group cursor-pointer"
        >
          <div>
            <div className="w-12 h-12 rounded-xl bg-brand-teal/10 flex items-center justify-center text-brand-teal mb-4 group-hover:scale-105 transition-transform">
              <BookOpen size={24} />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-2">Cursos & Oficinas</h2>
            <p className="text-muted text-sm mb-6">
              Cadastre novas ementas, defina valores, descrições detalhadas e categorias.
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-teal pt-4 border-t border-border">
            <span>Acessar gestão de cursos</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

        {/* Card: Turmas */}
        <Link
          href="/admin/classes"
          className="bg-card-bg border border-border rounded-2xl p-6 shadow-sm hover:border-brand-ocre transition-all flex flex-col justify-between group cursor-pointer"
        >
          <div>
            <div className="w-12 h-12 rounded-xl bg-brand-ocre/10 flex items-center justify-center text-brand-ocre mb-4 group-hover:scale-105 transition-transform">
              <Calendar size={24} />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-2">Turmas & Horários</h2>
            <p className="text-muted text-sm mb-6">
              Abra novas turmas vinculadas aos cursos, configure datas, horários e vagas.
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-ocre pt-4 border-t border-border">
            <span>Acessar gestão de turmas</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

        {/* Card: Professores */}
        <Link
          href="/admin/teachers"
          className="bg-card-bg border border-border rounded-2xl p-6 shadow-sm hover:border-brand-amarelo transition-all flex flex-col justify-between group cursor-pointer"
        >
          <div>
            <div className="w-12 h-12 rounded-xl bg-brand-amarelo/10 flex items-center justify-center text-brand-amarelo mb-4 group-hover:scale-105 transition-transform">
              <Users size={24} />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-2">Corpo Docente</h2>
            <p className="text-muted text-sm mb-6">
              Cadastre novos professores, atualize biografias e contatos dos instrutores.
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-amarelo pt-4 border-t border-border">
            <span>Acessar gestão de professores</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

      </div>
    </div>
  );
}