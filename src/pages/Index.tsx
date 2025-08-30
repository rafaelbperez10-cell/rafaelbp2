import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Section from '@/components/ui/section';
import SectionHeader from '@/components/ui/section-header';
import CtaButton from '@/components/ui/cta-button';
import TestimonialCard from '@/components/ui/testimonial-card';
import ContactForm from '@/components/ui/contact-form';
import BaseCard from '@/components/ui/base-card';
import Stepper from '@/components/ui/stepper';
import TabsCustom from '@/components/ui/tabs-custom';
import ComparisonTable from '@/components/ui/comparison-table';
import LogoCloud from '@/components/ui/logo-cloud';
import FaqAccordion from '@/components/ui/faq-accordion';
import { useStructuredData } from '@/hooks/useStructuredData';
import { 
  GoogleAnalyticsLogo, 
  HubSpotLogo, 
  SalesforceLogo, 
  PowerBILogo, 
  SlackLogo, 
  NotionLogo, 
  ZapierLogo, 
  TableauLogo, 
  MondayLogo, 
  AsanaLogo 
} from '@/components/TechnologyLogos';
import { ArrowRight, Target, TrendingUp, Users, Award, CheckCircle, Zap, Shield, Lightbulb, BarChart3, Settings, Mail } from 'lucide-react';

const Index = () => {
  const faqData = [
    {
      question: "Quanto tempo leva para ver resultados com a metodologia MAP?",
      answer: "Os primeiros resultados começam a aparecer entre 30 a 60 dias após o início da implementação. Resultados mais significativos, como aumento de ROI e eficiência operacional, são observados entre 3 a 6 meses. Nossa metodologia foi desenvolvida para gerar impacto rápido mantendo sustentabilidade a longo prazo."
    },
    {
      question: "A MAP trabalha com empresas de que porte?",
      answer: "Atendemos desde startups em crescimento até grandes corporações. Nosso foco está em empresas que buscam crescimento acelerado e têm faturamento anual entre R$ 1 milhão e R$ 100 milhões. Cada projeto é personalizado conforme o porte e necessidades específicas do cliente."
    },
    {
      question: "Qual o diferencial da MAP em relação a outras consultorias?",
      answer: "Nossa metodologia proprietária integra 4 pilares: Branding, Marketing, Arquitetura de Vendas e Dados. Oferecemos acompanhamento personalizado por 12 meses, ROI médio de 200%+ comprovado em mais de 500 empresas, e uma equipe multidisciplinar dedicada exclusivamente ao seu projeto."
    },
    {
      question: "Como funciona o processo de diagnóstico inicial?",
      answer: "O diagnóstico MAP é realizado em 3 etapas: (1) Análise estratégica completa da empresa, mercado e concorrência; (2) Auditoria de processos internos e tecnologias utilizadas; (3) Identificação de oportunidades e definição de objetivos mensuráveis. Todo o processo leva de 2 a 3 semanas."
    },
    {
      question: "A MAP oferece garantia de resultados?",
      answer: "Sim, oferecemos garantia de resultados baseada em KPIs pré-definidos em contrato. Caso os resultados acordados não sejam atingidos no prazo estabelecido, estendemos o acompanhamento sem custos adicionais até que as metas sejam alcançadas."
    },
    {
      question: "Posso cancelar o projeto durante a implementação?",
      answer: "Oferecemos flexibilidade contratual com cláusulas de saída transparentes. O cancelamento pode ser feito com 30 dias de antecedência, pagando apenas pelos serviços já executados. Nosso histórico mostra 98% de satisfação e conclusão dos projetos iniciados."
    },
    {
      question: "A equipe MAP fica dedicada ao meu projeto?",
      answer: "Sim, cada projeto conta com uma equipe multidisciplinar dedicada composta por: consultor estratégico sênior, especialista em marketing digital, analista de dados e gerente de projetos. A equipe tem disponibilidade semanal garantida e acesso direto via WhatsApp e reuniões regulares."
    },
    {
      question: "Como é feito o acompanhamento dos resultados?",
      answer: "Utilizamos dashboards em tempo real com KPIs estratégicos, relatórios executivos semanais, reuniões de acompanhamento quinzenais e reviews mensais com toda a equipe. Você tem acesso 24/7 aos dados através da nossa plataforma exclusiva de monitoramento."
    }
  ];

  // Generate structured data for FAQ
  useStructuredData({
    type: 'FAQPage',
    faqs: faqData
  });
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

  const processSteps = [
    {
      title: 'Analisar',
      description: 'Diagnóstico completo da situação atual, identificando oportunidades e gargalos estratégicos do seu negócio.',
    },
    {
      title: 'Planejar',
      description: 'Desenvolvimento de estratégia personalizada com objetivos claros, métricas definidas e cronograma realista.',
    },
    {
      title: 'Executar',
      description: 'Implementação guiada com acompanhamento contínuo, ajustes estratégicos e monitoramento de resultados.',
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

  const servicesData = [
    {
      id: 'consultoria-estrategica',
      label: 'Consultoria Estratégica',
      title: 'Consultoria Estratégica',
      intro: 'Desenvolvemos estratégias personalizadas que transformam desafios em oportunidades de crescimento sustentável e alta performance.',
      features: [
        'Diagnóstico completo do negócio',
        'Planejamento estratégico personalizado',
        'Análise de mercado e concorrência',
        'Definição de objetivos e KPIs',
        'Roadmap de implementação',
        'Acompanhamento mensal de resultados'
      ]
    },
    {
      id: 'otimizacao-performance',
      label: 'Otimização de Performance',
      title: 'Otimização de Performance',
      intro: 'Identificamos gargalos e implementamos soluções que maximizam a eficiência operacional e aceleram o crescimento dos resultados.',
      features: [
        'Auditoria de processos organizacionais',
        'Mapeamento de fluxos de trabalho',
        'Implementação de metodologias ágeis',
        'Automação de processos repetitivos',
        'Treinamento de equipes',
        'Monitoramento contínuo de performance'
      ]
    },
    {
      id: 'desenvolvimento-lideranca',
      label: 'Desenvolvimento de Liderança',
      title: 'Desenvolvimento de Liderança',
      intro: 'Capacitamos líderes e equipes para alta performance através de programas customizados de desenvolvimento e mentoria especializada.',
      features: [
        'Assessment de competências de liderança',
        'Programas de coaching executivo',
        'Treinamentos comportamentais',
        'Desenvolvimento de soft skills',
        'Planos de carreira estruturados',
        'Mentoria contínua e feedback'
      ]
    },
    {
      id: 'transformacao-digital',
      label: 'Transformação Digital',
      title: 'Transformação Digital',
      intro: 'Guiamos sua empresa na jornada de transformação digital, implementando tecnologias que impulsionam a inovação e competitividade.',
      features: [
        'Diagnóstico de maturidade digital',
        'Estratégia de transformação tecnológica',
        'Implementação de ferramentas digitais',
        'Integração de sistemas e processos',
        'Cultura data-driven',
        'Gestão da mudança organizacional'
      ]
    }
  ];

  const serviceTabs = servicesData.map(service => ({
    id: service.id,
    label: service.label,
    content: (
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-montserrat font-bold mb-4 text-foreground">
            {service.title}
          </h3>
          <p className="text-xl text-muted-foreground leading-relaxed">
            {service.intro}
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {service.features.map((feature, index) => (
            <div key={index} className="flex items-start space-x-3">
              <CheckCircle size={20} className="text-success flex-shrink-0 mt-0.5" />
              <span className="text-muted-foreground">{feature}</span>
            </div>
          ))}
        </div>

        <div className="text-center">
          <CtaButton 
            variant="accent" 
            size="lg"
            onClick={() => scrollToSection('#contato')}
          >
            Falar com Especialista
            <ArrowRight size={20} className="ml-2" />
          </CtaButton>
        </div>
      </div>
    )
  }));

  const comparisonData = [
    {
      criteria: 'Diagnóstico Estratégico Completo',
      prestador: false,
      agencia: 'Parcial',
      map: true,
      tooltip: 'Análise 360° incluindo mercado, concorrência, processos internos e oportunidades'
    },
    {
      criteria: 'Metodologia Proprietária',
      prestador: false,
      agencia: false,
      map: true,
      tooltip: 'Método MAP exclusivo com 10+ anos de refinamento e cases de sucesso comprovados'
    },
    {
      criteria: 'Acompanhamento Personalizado',
      prestador: 'Limitado',
      agencia: 'Básico',
      map: true,
      tooltip: 'Mentoria semanal com especialistas dedicados durante toda a implementação'
    },
    {
      criteria: 'ROI Garantido',
      prestador: false,
      agencia: false,
      map: '200%+',
      tooltip: 'Histórico comprovado de ROI médio superior a 200% em 12 meses'
    },
    {
      criteria: 'Implementação Integrada',
      prestador: 'Fragmentada',
      agencia: 'Pontual',
      map: true,
      tooltip: 'Integração completa entre branding, marketing, vendas e dados'
    },
    {
      criteria: 'Equipe Multidisciplinar',
      prestador: false,
      agencia: 'Limitada',
      map: true,
      tooltip: 'Especialistas em estratégia, marketing, tecnologia e gestão'
    },
    {
      criteria: 'Relatórios Executivos',
      prestador: 'Básicos',
      agencia: 'Mensais',
      map: 'Semanais',
      tooltip: 'Dashboards em tempo real com insights estratégicos e recomendações'
    },
    {
      criteria: 'Suporte Pós-Implementação',
      prestador: false,
      agencia: '30 dias',
      map: '12 meses',
      tooltip: 'Suporte contínuo para garantir sustentabilidade dos resultados'
    },
    {
      criteria: 'Cases de Sucesso Comprovados',
      prestador: 'Poucos',
      agencia: 'Alguns',
      map: '500+',
      tooltip: 'Mais de 500 empresas transformadas com resultados mensuráveis'
    },
    {
      criteria: 'Certificações e Reconhecimentos',
      prestador: false,
      agencia: 'Limitadas',
      map: true,
      tooltip: 'Certificações ISO, premiações de mercado e reconhecimento internacional'
    }
  ];

  const extendedTestimonials = [
    {
      name: 'Carlos Eduardo Mendes',
      role: 'CEO',
      company: 'TechCorp Solutions',
      content: 'A MAP transformou completamente nossa visão estratégica. Em apenas 6 meses, aumentamos nossa receita em 40% e nossa eficiência operacional em 35%. A metodologia deles é realmente diferenciada no mercado.',
      rating: 5,
    },
    {
      name: 'Ana Beatriz Silva',
      role: 'Diretora Comercial',
      company: 'GrowthLab Ventures',  
      content: 'Parceria excepcional! A metodologia da MAP nos ajudou a estruturar processos que geraram resultados sustentáveis e crescimento consistente. O acompanhamento personalizado fez toda a diferença.',
      rating: 5,
    },
    {
      name: 'Roberto Santos',
      role: 'Fundador',
      company: 'InnovaCorp',
      content: 'Profissionais altamente qualificados com uma abordagem prática e focada em resultados. O ROI que obtivemos superou todas as expectativas. Recomendo sem hesitação para qualquer empresa que busca crescimento real.',
      rating: 5,
    },
    {
      name: 'Mariana Costa',
      role: 'VP de Marketing',
      company: 'ScaleUp Digital',
      content: 'O Método MAP revolucionou nossa estratégia de marketing. Implementamos processos data-driven que triplicaram nossos leads qualificados em 8 meses. A equipe é excepcional e muito dedicada.',
      rating: 5,
    },
    {
      name: 'João Pedro Lima',
      role: 'Diretor Executivo',
      company: 'NextGen Business',
      content: 'A transformação digital que a MAP conduziu em nossa empresa foi surpreendente. Automatizamos 70% dos processos manuais e aumentamos nossa produtividade significativamente. Investimento que se paga rapidamente.',
      rating: 5,
    },
    {
      name: 'Fernanda Oliveira',
      role: 'Sócia-Diretora',
      company: 'Pinnacle Consulting',
      content: 'Trabalhar com a MAP foi uma das melhores decisões que tomamos. Eles não apenas entregaram resultados, mas nos capacitaram para manter o crescimento sustentável. A metodologia é realmente eficaz.',
      rating: 5,
    }
  ];

  const technologyLogos = [
    { name: 'Google Analytics', logo: <GoogleAnalyticsLogo /> },
    { name: 'HubSpot', logo: <HubSpotLogo /> },
    { name: 'Salesforce', logo: <SalesforceLogo /> },
    { name: 'Microsoft Power BI', logo: <PowerBILogo /> },
    { name: 'Slack', logo: <SlackLogo /> },
    { name: 'Notion', logo: <NotionLogo /> },
    { name: 'Zapier', logo: <ZapierLogo /> },
    { name: 'Tableau', logo: <TableauLogo /> },
    { name: 'Monday.com', logo: <MondayLogo /> },
    { name: 'Asana', logo: <AsanaLogo /> }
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
      {/* Skip to main content link for keyboard users */}
      <a 
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 bg-accent text-accent-foreground px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
      >
        Pular para o conteúdo principal
      </a>
      
    <Header />

    <main id="main-content" role="main">
        {/* Hero Section */}
        <Section 
          id="inicio" 
          className="min-h-screen flex items-center justify-center" 
          fullWidth
          role="banner"
          aria-labelledby="hero-title"
        >
          <div 
            className="w-full min-h-screen flex items-center justify-center"
            style={{ backgroundColor: '#0A0A0A' }}
          >
            <div className="container mx-auto px-4 text-center">
              <div className="max-w-4xl mx-auto">
                {/* Main Title */}
                <h1 id="hero-title" className="text-5xl md:text-6xl lg:text-7xl font-montserrat font-bold text-white mb-6 leading-tight">
                  Transforme seu negócio com{' '}
                  <span style={{ color: '#F5B400' }}>alta performance</span>
                </h1>
                
                {/* Sub-headline */}
                <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-3xl mx-auto leading-relaxed">
                  Assessoria especializada em estratégias inovadoras que geram{' '}
                  <span style={{ color: '#F5B400' }}>resultados excepcionais</span>{' '}
                  e crescimento sustentável para empresas visionárias.
                </p>

                {/* Primary CTA */}
                <div className="mb-20">
                  <CtaButton 
                    variant="success" 
                    size="lg"
                    onClick={() => scrollToSection('#contato')}
                    className="text-lg px-12 py-5"
                    aria-describedby="cta-description"
                  >
                    Comece Agora
                    <ArrowRight size={24} className="ml-3" aria-hidden="true" />
                  </CtaButton>
                  <p id="cta-description" className="sr-only">
                    Clique para ir para a seção de contato e iniciar sua transformação
                  </p>
                </div>

                {/* KPIs Grid */}
                <section aria-labelledby="kpis-title" className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
                  <h2 id="kpis-title" className="sr-only">Nossos números e resultados</h2>
                  
                  <div className="text-center">
                    <div className="text-4xl md:text-5xl font-montserrat font-bold mb-2" style={{ color: '#F5B400' }} aria-label="500 empresas atendidas">
                      500+
                    </div>
                    <div className="text-white/70 font-medium text-sm md:text-base">
                      Empresas Atendidas
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-4xl md:text-5xl font-montserrat font-bold mb-2" style={{ color: '#33C46A' }} aria-label="95 por cento de taxa de sucesso">
                      95%
                    </div>
                    <div className="text-white/70 font-medium text-sm md:text-base">
                      Taxa de Sucesso
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-4xl md:text-5xl font-montserrat font-bold mb-2" style={{ color: '#F5B400' }} aria-label="Mais de 10 anos de experiência">
                      10+
                    </div>
                    <div className="text-white/70 font-medium text-sm md:text-base">
                      Anos de Experiência
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-4xl md:text-5xl font-montserrat font-bold mb-2" style={{ color: '#33C46A' }} aria-label="200 por cento de ROI médio">
                      200%
                    </div>
                    <div className="text-white/70 font-medium text-sm md:text-base">
                      ROI Médio
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </Section>

        {/* Process Section */}
        <Section as="section" aria-labelledby="process-title">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Headline and Support Text */}
            <div>
              <h2 id="process-title" className="mb-6 text-balance">
                Nossa abordagem <span style={{ color: '#F5B400' }}>sistemática</span> para seu sucesso
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Desenvolvemos uma metodologia comprovada que combina análise estratégica, 
                planejamento personalizado e execução orientada por resultados. 
                Cada etapa é cuidadosamente estruturada para maximizar o impacto e 
                garantir a transformação sustentável do seu negócio.
              </p>
            </div>

            {/* Right Column - Process Steps */}
            <div>
              <Stepper steps={processSteps} />
            </div>
          </div>

          {/* Bridge Paragraph */}
          <div className="mt-16 max-w-4xl mx-auto text-center">
            <p className="text-lg text-muted-foreground leading-relaxed">
              A MAP estrutura cada projeto com base nessa metodologia, oferecendo 
              <span style={{ color: '#F5B400' }}> serviços especializados</span> que se 
              complementam para gerar resultados excepcionais. Nossa equipe multidisciplinar 
              trabalha de forma integrada, garantindo que cada etapa seja executada com
            excelência e foco total no seu crescimento.
          </p>
        </div>
      </Section>

      {/* Services Section */}
      <Section as="section" id="servicos" aria-labelledby="services-title">
        <SectionHeader
          subtitle="Nossos Serviços"
          title="Soluções que geram resultados excepcionais"
          description="Oferecemos consultoria estratégica personalizada para transformar desafios em oportunidades de crescimento sustentável."
        />
        
        <TabsCustom tabs={serviceTabs} />
      </Section>

      {/* Método MAP Section */}
      <Section as="section" id="metodo-map" className="bg-gradient-subtle" aria-labelledby="metodo-map-title">
        <SectionHeader
          subtitle="Metodologia Exclusiva"
          title="Método MAP"
          description="Nossa abordagem integrada combina 4 pilares fundamentais para transformar seu negócio em uma máquina de alta performance e resultados sustentáveis."
        />
        
        {/* Método MAP Section - Improved accessibility and structure */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {/* Pilar 1: Branding */}
          <BaseCard className="text-center">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Award size={32} className="text-accent" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-montserrat font-semibold mb-4 text-foreground">
              Branding
            </h3>
            <ul className="text-muted-foreground space-y-2 text-left" role="list">
              <li className="flex items-start" role="listitem">
                <span className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0" aria-hidden="true"></span>
                Identidade visual consistente
              </li>
              <li className="flex items-start" role="listitem">
                <span className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0" aria-hidden="true"></span>
                Posicionamento estratégico
              </li>
              <li className="flex items-start" role="listitem">
                <span className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0" aria-hidden="true"></span>
                Diferenciação competitiva
              </li>
              <li className="flex items-start" role="listitem">
                <span className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0" aria-hidden="true"></span>
                Experiência do cliente
              </li>
            </ul>
          </BaseCard>

          {/* Pilar 2: Marketing */}
          <BaseCard className="text-center">
            <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <TrendingUp size={32} className="text-success" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-montserrat font-semibold mb-4 text-foreground">
              Marketing
            </h3>
            <ul className="text-muted-foreground space-y-2 text-left" role="list">
              <li className="flex items-start" role="listitem">
                <span className="w-2 h-2 bg-success rounded-full mt-2 mr-3 flex-shrink-0" aria-hidden="true"></span>
                Estratégias multicanal
              </li>
              <li className="flex items-start" role="listitem">
                <span className="w-2 h-2 bg-success rounded-full mt-2 mr-3 flex-shrink-0" aria-hidden="true"></span>
                Geração de leads qualificados
              </li>
              <li className="flex items-start" role="listitem">
                <span className="w-2 h-2 bg-success rounded-full mt-2 mr-3 flex-shrink-0" aria-hidden="true"></span>
                Automação inteligente
              </li>
              <li className="flex items-start" role="listitem">
                <span className="w-2 h-2 bg-success rounded-full mt-2 mr-3 flex-shrink-0" aria-hidden="true"></span>
                ROI mensurável
              </li>
            </ul>
          </BaseCard>

          {/* Pilar 3: Arquitetura de Vendas */}
          <BaseCard className="text-center">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Target size={32} className="text-accent" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-montserrat font-semibold mb-4 text-foreground">
              Arquitetura de Vendas
            </h3>
            <ul className="text-muted-foreground space-y-2 text-left" role="list">
              <li className="flex items-start" role="listitem">
                <span className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0" aria-hidden="true"></span>
                Processos estruturados
              </li>
              <li className="flex items-start" role="listitem">
                <span className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0" aria-hidden="true"></span>
                CRM personalizado
              </li>
              <li className="flex items-start" role="listitem">
                <span className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0" aria-hidden="true"></span>
                Capacitação de equipes
              </li>
              <li className="flex items-start" role="listitem">
                <span className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0" aria-hidden="true"></span>
                Funil otimizado
              </li>
            </ul>
          </BaseCard>

          {/* Pilar 4: Dados */}
          <BaseCard className="text-center">
            <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Zap size={32} className="text-success" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-montserrat font-semibold mb-4 text-foreground">
              Dados
            </h3>
            <ul className="text-muted-foreground space-y-2 text-left" role="list">
              <li className="flex items-start" role="listitem">
                <span className="w-2 h-2 bg-success rounded-full mt-2 mr-3 flex-shrink-0" aria-hidden="true"></span>
                Analytics avançadas
              </li>
              <li className="flex items-start" role="listitem">
                <span className="w-2 h-2 bg-success rounded-full mt-2 mr-3 flex-shrink-0" aria-hidden="true"></span>
                KPIs estratégicos
              </li>
              <li className="flex items-start" role="listitem">
                <span className="w-2 h-2 bg-success rounded-full mt-2 mr-3 flex-shrink-0" aria-hidden="true"></span>
                Business Intelligence
              </li>
              <li className="flex items-start" role="listitem">
                <span className="w-2 h-2 bg-success rounded-full mt-2 mr-3 flex-shrink-0" aria-hidden="true"></span>
                Tomada de decisão data-driven
              </li>
            </ul>
          </BaseCard>
        </div>

        {/* CTA Secundário */}
        <div className="text-center">
          <CtaButton 
            variant="success" 
            size="lg"
            onClick={() => scrollToSection('#contato')}
            aria-describedby="metodo-map-cta-description"
          >
            Comece Agora!
            <ArrowRight size={20} className="ml-2" aria-hidden="true" />
          </CtaButton>
          <p id="metodo-map-cta-description" className="sr-only">
            Clique para entrar em contato e começar a implementar a metodologia MAP
          </p>
        </div>
      </Section>

      {/* Comparison Section */}
      <Section as="section" id="comparacao" className="bg-gradient-subtle" aria-labelledby="comparison-title">
        <SectionHeader
          subtitle="Por que escolher a MAP?"
          title="Compare e veja a diferença"
          description="Descubra os diferenciais que fazem da MAP a escolha certa para transformar seu negócio com resultados comprovados."
        />
        
        <ComparisonTable data={comparisonData} />
        
        <div className="text-center mt-12">
          <CtaButton 
            variant="success" 
            size="lg"
            onClick={() => scrollToSection('#contato')}
            aria-describedby="comparison-cta-description"
          >
            Quero estes Diferenciais
            <ArrowRight size={20} className="ml-2" aria-hidden="true" />
          </CtaButton>
          <p id="comparison-cta-description" className="sr-only">
            Clique para entrar em contato e obter estes diferenciais para sua empresa
          </p>
        </div>
      </Section>

      {/* Methodology Section */}
      <Section as="section" id="metodologia" className="bg-gradient-subtle" aria-labelledby="methodology-title">
        <SectionHeader
          subtitle="Nossa Metodologia"
          title="Processo comprovado para alta performance"
          description="Desenvolvemos uma metodologia única que combina análise estratégica, implementação prática e acompanhamento contínuo."
        />
          <div className="grid md:grid-cols-2 gap-8">
            {methodology.map((item, index) => (
              <BaseCard key={index} className="flex items-start space-x-6">
                <div className="flex-shrink-0">
                  <div 
                    className="w-16 h-16 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-xl font-bold"
                    aria-label={`Etapa ${item.step}`}
                  >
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

        {/* Technology Section */}
        <Section as="section" id="tecnologia" aria-labelledby="technology-title">
          <SectionHeader
            subtitle="Tecnologias & Ferramentas"
            title="Integramos as melhores soluções do mercado"
            description="Utilizamos um ecossistema de ferramentas líderes de mercado para maximizar a eficiência e gerar insights estratégicos que impulsionam resultados."
          />
          
          <LogoCloud logos={technologyLogos} />
          
          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-8 max-w-3xl mx-auto">
              Nossa metodologia integra essas tecnologias de forma inteligente, 
              criando um <span className="text-accent font-semibold">ecossistema otimizado</span> que 
              automatiza processos, centraliza dados e acelera a tomada de decisões estratégicas.
            </p>
            <CtaButton 
              variant="accent" 
              size="lg"
              onClick={() => scrollToSection('#contato')}
              aria-describedby="tech-cta-description"
            >
              Ver Nossa Stack Completa
              <ArrowRight size={20} className="ml-2" aria-hidden="true" />
            </CtaButton>
            <p id="tech-cta-description" className="sr-only">
              Clique para entrar em contato e conhecer todas as tecnologias que utilizamos
            </p>
          </div>
        </Section>

        {/* Testimonials Section */}
        <Section 
          as="section"
          id="depoimentos" 
          className="relative"
          style={{ backgroundColor: '#1A1A1A' }}
          aria-labelledby="testimonials-title"
        >
          <div 
            className="absolute inset-0 border border-opacity-30 rounded-3xl mx-4"
            style={{ borderColor: '#333333' }}
            aria-hidden="true"
          />
          <div className="relative z-10">
            <SectionHeader
              subtitle="Depoimentos"
              title="O que nossos clientes dizem"
              description="Histórias reais de transformação e sucesso de empresas que escolheram a MAP para acelerar seu crescimento."
            />
            <div className="grid md:grid-cols-2 gap-8 auto-rows-fr">
              {extendedTestimonials.map((testimonial, index) => (
                <TestimonialCard key={index} {...testimonial} />
              ))}
            </div>
            
            <div className="text-center mt-16">
              <CtaButton 
                variant="success" 
                size="lg"
                onClick={() => scrollToSection('#contato')}
                aria-describedby="testimonials-cta-description"
              >
                Quero Resultados Assim
                <ArrowRight size={20} className="ml-2" aria-hidden="true" />
              </CtaButton>
              <p id="testimonials-cta-description" className="sr-only">
                Clique para entrar em contato e obter resultados similares para sua empresa
              </p>
            </div>
          </div>
        </Section>

        {/* Cases Section */}
        <Section as="section" id="cases" aria-labelledby="cases-title">
          <SectionHeader
            subtitle="Cases de Sucesso"
            title="Resultados reais comprovados"
            description="Resultados reais de empresas que transformaram seus negócios com nossa assessoria especializada."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
        </Section>

        {/* About Section */}
        <Section as="section" id="sobre" className="bg-gradient-subtle" aria-labelledby="about-title">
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
                  <CheckCircle size={20} className="text-success" aria-hidden="true" />
                  <span>Mais de 10 anos de experiência no mercado</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle size={20} className="text-success" aria-hidden="true" />
                  <span>Metodologia proprietária comprovada</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle size={20} className="text-success" aria-hidden="true" />
                  <span>Equipe multidisciplinar especializada</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle size={20} className="text-success" aria-hidden="true" />
                  <span>Acompanhamento personalizado em todo processo</span>
                </div>
              </div>
              <CtaButton 
                variant="accent" 
                size="lg"
                onClick={() => scrollToSection('#contato')}
                aria-describedby="about-cta-description"
              >
                Conhecer Nossa Equipe
              </CtaButton>
              <p id="about-cta-description" className="sr-only">
                Clique para entrar em contato e conhecer nossa equipe especializada
              </p>
            </div>
            <div className="space-y-6">
              <BaseCard>
                <div className="flex items-center space-x-4 mb-4">
                  <Zap size={24} className="text-accent" aria-hidden="true" />
                  <h4>Inovação Constante</h4>
                </div>
                <p className="text-muted-foreground">
                  Utilizamos as mais avançadas ferramentas e metodologias do mercado para garantir resultados superiores.
                </p>
              </BaseCard>
              <BaseCard>
                <div className="flex items-center space-x-4 mb-4">
                  <Shield size={24} className="text-success" aria-hidden="true" />
                  <h4>Confiabilidade</h4>
                </div>
                <p className="text-muted-foreground">
                  Relacionamentos duradouros baseados em transparência, ética e entrega consistente de valor.
                </p>
              </BaseCard>
              <BaseCard>
                <div className="flex items-center space-x-4 mb-4">
                  <Award size={24} className="text-accent" aria-hidden="true" />
                  <h4>Excelência</h4>
                </div>
                <p className="text-muted-foreground">
                  Compromisso com a excelência em cada projeto, superando expectativas e gerando impacto real.
                </p>
              </BaseCard>
            </div>
          </div>
        </Section>

        {/* FAQ Section */}
        <Section as="section" id="faq" className="bg-gradient-subtle" aria-labelledby="faq-title">
          <SectionHeader
            subtitle="Perguntas Frequentes"
            title="Tire suas dúvidas sobre a MAP"
            description="Respostas para as principais questões sobre nossa metodologia, processos e como podemos transformar seu negócio."
          />
          
          <div className="max-w-4xl mx-auto">
            <FaqAccordion items={faqData} />
            
            <div className="text-center mt-12">
              <p className="text-muted-foreground mb-6">
                Não encontrou a resposta que procurava?
              </p>
              <CtaButton 
                variant="accent" 
                size="lg"
                onClick={() => scrollToSection('#contato')}
                aria-describedby="faq-cta-description"
              >
                Fale com Nossa Equipe
                <ArrowRight size={20} className="ml-2" aria-hidden="true" />
              </CtaButton>
              <p id="faq-cta-description" className="sr-only">
                Clique para entrar em contato e esclarecer suas dúvidas com nossa equipe
              </p>
            </div>
          </div>
        </Section>

        {/* Contact Section */}
        <Section as="section" id="contato" aria-labelledby="contact-title">
          <SectionHeader
            subtitle="Entre em Contato"
            title="Pronto para transformar seu negócio?"
            description="Agende uma consultoria gratuita e descubra como podemos acelerar o crescimento da sua empresa."
          />
          <div className="grid lg:grid-cols-3 gap-8 items-start">
            {/* Email Card */}
            <BaseCard className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Mail size={32} className="text-accent" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-montserrat font-semibold mb-4 text-foreground">
                Fale Conosco por E-mail
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Envie sua mensagem diretamente para nossa equipe. 
                Responderemos em até 24 horas com uma proposta personalizada.
              </p>
              <CtaButton 
                variant="accent"
                size="lg"
                className="w-full"
                onClick={() => window.location.href = 'mailto:contato@mapassessoria.com.br?subject=Interesse nos serviços MAP&body=Olá! Gostaria de saber mais sobre os serviços da MAP.'}
                aria-describedby="email-cta-description"
              >
                <Mail size={18} className="mr-2" aria-hidden="true" />
                Abrir E-mail
              </CtaButton>
              <p id="email-cta-description" className="sr-only">
                Clique para abrir seu cliente de email e enviar uma mensagem para nossa equipe
              </p>
            </BaseCard>

            {/* Schedule Card */}
            <BaseCard className="text-center">
              <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target size={32} className="text-success" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-montserrat font-semibold mb-4 text-foreground">
                Agende uma Reunião
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Marque uma consultoria gratuita de 30 minutos para discutir 
                seus desafios e como podemos ajudar.
              </p>
              <CtaButton 
                variant="success"
                size="lg"
                className="w-full"
                onClick={() => window.open('https://calendly.com/map-assessoria', '_blank')}
                aria-describedby="schedule-cta-description"
              >
                <CheckCircle size={18} className="mr-2" aria-hidden="true" />
                Agende Agora
              </CtaButton>
              <p id="schedule-cta-description" className="sr-only">
                Clique para abrir o calendário e agendar uma consultoria gratuita de 30 minutos
              </p>
            </BaseCard>

            {/* Contact Form */}
            <div>
              <ContactForm />
            </div>
          </div>
      </Section>
    </main>

    <Footer />
    </div>
  );
};

export default Index;