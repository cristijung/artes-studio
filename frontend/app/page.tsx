import Link from 'next/link';
import Image from 'next/image';
import { Palette, Sparkles, Users, Award, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-full">
      
      {/* seção sero  */}
      <section className="relative overflow-hidden py-20 lg:py-32 bg-card-bg border-b border-border transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* texto principal */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-brand-ocre/10 text-brand-ocre mb-6 border border-brand-ocre/20">
                <Sparkles size={14} />
                Espaço de Expressão e Criatividade
              </span>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground mb-6 leading-tight">
                Transforme a sua paixão em <span className="text-brand-teal">Arte Viva</span>
              </h1>
              
              <p className="text-muted text-lg sm:text-xl mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Bem-vindo ao <strong className="text-foreground">ArteStudio</strong>. Um ambiente imersivo criado para nutrir talentos, ensinar técnicas clássicas e contemporâneas e conectar criadores através de oficinas especializadas.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link
                  href="/courses"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-brand-teal hover:bg-brand-teal/90 text-white font-semibold py-3.5 px-8 rounded-xl shadow-md transition-all text-base"
                >
                  Conhecer Oficinas
                  <ArrowRight size={18} />
                </Link>
                
                <Link
                  href="/admin"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 border border-border bg-background hover:border-brand-ocre text-foreground font-semibold py-3.5 px-8 rounded-xl transition-all text-base"
                >
                  Área Administrativa
                </Link>
              </div>
            </div>

            {/* logótipo em destaque/img */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full border-2 border-brand-ocre/40 p-4 bg-background shadow-xl flex items-center justify-center group">
                <div className="absolute inset-0 rounded-full bg-brand-teal/5 group-hover:bg-brand-teal/10 transition-colors" />
                <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border border-brand-ocre shadow-inner">
                  <Image
                    src="/hero-img.jpg"
                    alt="ArteStudio Logotipo"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    priority
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Seção de Pilares / Diferenciais */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Por que escolher o <span className="text-brand-teal">ArteStudio</span>?
            </h2>
            <p className="text-muted text-base sm:text-lg">
              Oferecemos uma experiência pedagógica única, unindo tradição artística e infraestrutura digital moderna.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1 */}
            <div className="bg-card-bg border border-border p-8 rounded-2xl shadow-sm hover:border-brand-teal transition-all">
              <div className="w-12 h-12 rounded-xl bg-brand-teal/10 text-brand-teal flex items-center justify-center mb-6">
                <Palette size={24} />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Instrutores Especializados</h3>
              <p className="text-muted text-sm leading-relaxed">
                Aprenda diretamente com artistas e profissionais renomados que compartilham técnicas avançadas e visão de mercado.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-card-bg border border-border p-8 rounded-2xl shadow-sm hover:border-brand-teal transition-all">
              <div className="w-12 h-12 rounded-xl bg-brand-ocre/10 text-brand-ocre flex items-center justify-center mb-6">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Comunidade Criativa</h3>
              <p className="text-muted text-sm leading-relaxed">
                Faça parte de um ecossistema colaborativo onde ideias se encontram, gerando projetos inovadores e parcerias duradouras.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-card-bg border border-border p-8 rounded-2xl shadow-sm hover:border-brand-teal transition-all">
              <div className="w-12 h-12 rounded-xl bg-brand-bordo/10 text-brand-bordo dark:text-brand-ocre flex items-center justify-center mb-6">
                <Award size={24} />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Certificação e Prática</h3>
              <p className="text-muted text-sm leading-relaxed">
                Oficinas estruturadas com foco no desenvolvimento prático do seu portfólio e certificação ao concluir os módulos.
              </p>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}