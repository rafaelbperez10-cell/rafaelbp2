import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Section from '@/components/ui/section';
import SectionHeader from '@/components/ui/section-header';
import CtaButton from '@/components/ui/cta-button';
import KpiBadge from '@/components/ui/kpi-badge';
import TestimonialCard from '@/components/ui/testimonial-card';
import ContactForm from '@/components/ui/contact-form';
import BaseCard from '@/components/ui/base-card';
import { ArrowRight, Target, TrendingUp, Users, Award, CheckCircle, Zap, Shield, Star } from 'lucide-react';
import heroImage from '@/assets/hero-image.jpg';

const Index = () => {
  const services = [
    {
      icon: Target,
      title: 'Consultoria Estratégica',
      description: 'Desenvolvimento de estratégias personalizadas para acelerar o crescimento do seu negócio com metodologias comprovadas.',
    },
    {
      icon: TrendingUp,
      title: 'Otimização de Performance',
      description: 'Análise profunda dos processos organizacionais para identificar oportunidades de melhoria e maximização de resultados.',
    },
    {
      icon: Users,
      title: 'Desenvolvimento de Liderança',
      description: 'Capacitação de líderes e equipes para alta performance através de programas customizados e mentoria especializada.',
    },
  ];

  const methodology = [
    {
      step: '01',
      title: 'Diagnóstico Profundo',
      description: 'Análise completa da situação atual da empresa, identificando desafios e oportunidades estratégicas.',
    },
    {
      step: '02',
      title: 'Estratégia Personalizada',
      description: 'Desenvolvimento de plano de ação específico baseado nos objetivos e características únicas do negócio.',
    },
    {
      step: '03',
      title: 'Implementação Guiada',
      description: 'Acompanhamento próximo durante a execução, garantindo aderência às melhores práticas.',
    },
    {
      step: '04',
      title: 'Resultados Mensuráveis',
      description: 'Monitoramento contínuo e otimização baseada em métricas de performance e ROI.',
    },
  ];

  const testimonials = [
    {
      name: 'Carlos Mendes',
      role: 'CEO',
      company: 'TechCorp',
      content: 'A MAP transformou completamente nossa visão estratégica. Em 6 meses, aumentamos nossa receita em 40% e nossa eficiência operacional em 35%.',
      rating: 5,
    },
    {
      name: 'Ana Silva',
      role: 'Diretora Comercial',
      company: 'GrowthLab',  
      content: 'Parceria excepcional! A metodologia da MAP nos ajudou a estruturar processos que geraram resultados sustentáveis e crescimento consistente.',
      rating: 5,
    },
    {
      name: 'Roberto Santos',
      role: 'Fundador',
      company: 'InnovaCorp',
      content: 'Profissionais altamente qualificados com uma abordagem prática e focada em resultados. Recomendo sem hesitação.',
      rating: 5,
    },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href) as HTMLElement;
    if (element) {
      const headerHeight = 80;
      const targetPosition = element.offsetTop - headerHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <Section id="inicio" className="hero-gradient min-h-screen flex items-center" fullWidth>
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="mb-6 text-balance">
                Transforme seu negócio com
                <span className="text-gradient"> alta performance</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Assessoria especializada em estratégias inovadoras que geram resultados excepcionais 
                e crescimento sustentável para empresas visionárias.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <CtaButton 
                  variant="success" 
                  size="lg"
                  onClick={() => scrollToSection('#contato')}
                >
                  Agendar Consultoria
                  <ArrowRight size={20} className="ml-2" />
                </CtaButton>
                <CtaButton 
                  variant="outline" 
                  size="lg"
                  onClick={() => scrollToSection('#servicos')}
                >
                  Conhecer Serviços
                </CtaButton>
              </div>
            </div>
            <div className="relative">
              <img 
                src={heroImage} 
                alt="Equipe MAP em reunião estratégica"
                className="rounded-2xl shadow-premium w-full h-auto"
              />
              <div className="absolute -bottom-6 -left-6 bg-gradient-accent p-6 rounded-xl shadow-accent">
                <div className="text-white text-center">
                  <div className="text-3xl font-bold">+200%</div>
                  <div className="text-sm opacity-90">ROI Médio</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* KPIs Section */}
      <Section className="bg-purple/10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          <KpiBadge 
            value="500+" 
            label="Empresas Atendidas" 
            variant="accent"
          />
          <KpiBadge 
            value="95%" 
            label="Taxa de Sucesso" 
            variant="success"
          />
          <KpiBadge 
            value="10+" 
            label="Anos de Experiência" 
            variant="accent"
          />
          <KpiBadge 
            value="200%" 
            label="ROI Médio" 
            variant="success"
          />
        </div>
      </Section>

      {/* Services Section */}
      <Section id="servicos">
        <SectionHeader
          subtitle="Nossos Serviços"
          title="Soluções que geram resultados excepcionais"
          description="Oferecemos consultoria estratégica personalizada para transformar desafios em oportunidades de crescimento sustentável."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <BaseCard key={index}>
              <service.icon size={48} className="text-accent mb-6" />
              <h3 className="mb-4">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </BaseCard>
          ))}
        </div>
      </Section>

      {/* Methodology Section */}
      <Section id="metodologia" className="bg-gradient-subtle">
        <SectionHeader
          subtitle="Nossa Metodologia"
          title="Processo comprovado para alta performance"
          description="Desenvolvemos uma metodologia única que combina análise estratégica, implementação prática e acompanhamento contínuo."
        />
        <div className="grid md:grid-cols-2 gap-8">
          {methodology.map((item, index) => (
            <BaseCard key={index} className="flex items-start space-x-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-xl font-bold">
                  {item.step}
                </div>
              </div>
              <div className="flex-grow">
                <h4 className="mb-3">{item.title}</h4>
                <p className="text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </BaseCard>
          ))}
        </div>
      </Section>

      {/* Testimonials Section */}
      <Section id="cases">
        <SectionHeader
          subtitle="Cases de Sucesso"
          title="O que nossos clientes dizem"
          description="Resultados reais de empresas que transformaram seus negócios com nossa assessoria especializada."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>
      </Section>

      {/* About Section */}
      <Section id="sobre" className="bg-gradient-subtle">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeader
              subtitle="Sobre a MAP"
              title="Especialistas em alta performance empresarial"
              description="Somos uma consultoria boutique especializada em transformação de negócios através de estratégias inovadoras e metodologias comprovadas."
              centered={false}
            />
            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3">
                <CheckCircle size={20} className="text-success" />
                <span>Mais de 10 anos de experiência no mercado</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle size={20} className="text-success" />
                <span>Metodologia proprietária comprovada</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle size={20} className="text-success" />
                <span>Equipe multidisciplinar especializada</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle size={20} className="text-success" />
                <span>Acompanhamento personalizado em todo processo</span>
              </div>
            </div>
            <CtaButton 
              variant="accent" 
              size="lg"
              onClick={() => scrollToSection('#contato')}
            >
              Conhecer Nossa Equipe
            </CtaButton>
          </div>
          <div className="space-y-6">
            <BaseCard>
              <div className="flex items-center space-x-4 mb-4">
                <Zap size={24} className="text-accent" />
                <h4>Inovação Constante</h4>
              </div>
              <p className="text-muted-foreground">
                Utilizamos as mais avançadas ferramentas e metodologias do mercado para garantir resultados superiores.
              </p>
            </BaseCard>
            <BaseCard>
              <div className="flex items-center space-x-4 mb-4">
                <Shield size={24} className="text-success" />
                <h4>Confiabilidade</h4>
              </div>
              <p className="text-muted-foreground">
                Relacionamentos duradouros baseados em transparência, ética e entrega consistente de valor.
              </p>
            </BaseCard>
            <BaseCard>
              <div className="flex items-center space-x-4 mb-4">
                <Award size={24} className="text-accent" />
                <h4>Excelência</h4>
              </div>
              <p className="text-muted-foreground">
                Compromisso com a excelência em cada projeto, superando expectativas e gerando impacto real.
              </p>
            </BaseCard>
          </div>
        </div>
      </Section>

      {/* Contact Section */}
      <Section id="contato">
        <SectionHeader
          subtitle="Entre em Contato"
          title="Pronto para transformar seu negócio?"
          description="Agende uma consultoria gratuita e descubra como podemos acelerar o crescimento da sua empresa."
        />
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h3 className="mb-6">Vamos conversar sobre seus desafios</h3>
            <p className="text-muted-foreground text-lg mb-8">
              Nossa equipe está pronta para entender suas necessidades e apresentar soluções personalizadas 
              que gerem resultados excepcionais para seu negócio.
            </p>
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                  <CheckCircle size={20} className="text-accent" />
                </div>
                <div>
                  <h5 className="font-semibold mb-1">Consultoria Gratuita</h5>
                  <p className="text-sm text-muted-foreground">Primeira análise sem compromisso</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center">
                  <Target size={20} className="text-success" />
                </div>
                <div>
                  <h5 className="font-semibold mb-1">Estratégia Personalizada</h5>
                  <p className="text-sm text-muted-foreground">Soluções sob medida para sua empresa</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                  <TrendingUp size={20} className="text-accent" />
                </div>
                <div>
                  <h5 className="font-semibold mb-1">Resultados Garantidos</h5>
                  <p className="text-sm text-muted-foreground">Compromisso com o seu sucesso</p>
                </div>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </Section>

      <Footer />
    </div>
  );
};

export default Index;