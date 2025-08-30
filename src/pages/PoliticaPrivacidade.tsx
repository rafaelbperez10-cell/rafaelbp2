import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Section from '@/components/ui/section';
import SectionHeader from '@/components/ui/section-header';
import CtaButton from '@/components/ui/cta-button';
import TableOfContents from '@/components/ui/table-of-contents';
import Breadcrumbs from '@/components/ui/breadcrumbs';
import { useStructuredData } from '@/hooks/useStructuredData';

const PoliticaPrivacidade = () => {
  const currentDate = new Date().toLocaleDateString('pt-BR');

  // Add meta tags and structured data
  useEffect(() => {
    // Update page title
    document.title = 'Política de Privacidade - MAP Assessoria | LGPD Compliance';
    
    // Add meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Política de Privacidade da MAP Assessoria. Saiba como protegemos seus dados pessoais em conformidade com a LGPD.');
    }

    // Add robots meta
    const existingRobots = document.querySelector('meta[name="robots"]');
    if (existingRobots) {
      existingRobots.remove();
    }
    const robotsMeta = document.createElement('meta');
    robotsMeta.name = 'robots';
    robotsMeta.content = 'index, follow';
    document.head.appendChild(robotsMeta);

    // Add canonical URL
    const existingCanonical = document.querySelector('link[rel="canonical"]');
    if (existingCanonical) {
      existingCanonical.remove();
    }
    const canonical = document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = 'https://map-assessoria.com/politica-de-privacidade';
    document.head.appendChild(canonical);

    return () => {
      // Cleanup
      document.title = 'MAP - Assessoria de Alta Performance | Consultoria Estratégica';
      const robotsToRemove = document.querySelector('meta[name="robots"]');
      if (robotsToRemove) robotsToRemove.remove();
      const canonicalToRemove = document.querySelector('link[rel="canonical"]');
      if (canonicalToRemove) canonicalToRemove.remove();
    };
  }, []);

  // Generate structured data for Privacy Policy
  useStructuredData({
    type: 'PrivacyPolicy',
    privacyPolicy: {
      name: 'Política de Privacidade - MAP Assessoria',
      description: 'Política de Privacidade da MAP Assessoria de Alta Performance em conformidade com a LGPD.',
      url: 'https://map-assessoria.com/politica-de-privacidade',
      organization: 'MAP Assessoria de Alta Performance'
    }
  });

  const tocItems = [
    { id: 'introducao', title: '1. Introdução', level: 1 },
    { id: 'consentimento', title: '2. Consentimento', level: 1 },
    { id: 'definicoes', title: '3. Definições', level: 1 },
    { id: 'uso-dados', title: '4. Uso de Dados Pessoais', level: 1 },
    { id: 'menores-18', title: '5. Menores de 18 Anos', level: 1 },
    { id: 'dados-coletados', title: '6. Dados Coletados', level: 1 },
    { id: 'direitos-titular', title: '7. Direitos do Titular', level: 1 },
    { id: 'alteracoes', title: '8. Alterações na Política', level: 1 }
  ];

  const breadcrumbItems = [
    { label: 'Início', href: '/' },
    { label: 'Política de Privacidade', current: true }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur-md sticky top-0 z-40">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center">
              <span className="text-2xl font-montserrat font-bold">
                <span className="text-accent">MAP</span>
                <span className="text-foreground">.</span>
              </span>
            </Link>
            <Link to="/">
              <CtaButton variant="ghost">
                <ArrowLeft size={18} className="mr-2" />
                Voltar ao Site
              </CtaButton>
            </Link>
          </div>
          
          {/* Breadcrumbs */}
          <div className="mt-4">
            <Breadcrumbs items={breadcrumbItems} />
          </div>
        </div>
      </header>

      <Section>
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Table of Contents */}
          <div className="lg:col-span-1">
            <TableOfContents items={tocItems} />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <SectionHeader
              title="Política de Privacidade"
              description="Esta Política de Privacidade descreve como a MAP Assessoria de Alta Performance coleta, usa, armazena e protege suas informações pessoais, em conformidade com a Lei Geral de Proteção de Dados (LGPD)."
              centered={false}
            />

            <div className="prose prose-lg max-w-none space-y-12">
              <div className="text-muted-foreground">
                <strong>Última atualização:</strong> {currentDate}
              </div>

              {/* 1. Introdução */}
              <section id="introducao">
                <h2 className="text-2xl font-montserrat font-bold text-foreground mb-4">
                  1. Introdução
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    A MAP Assessoria de Alta Performance (&quot;MAP&quot;, &quot;nós&quot;, &quot;nosso&quot; ou &quot;nossa&quot;) está comprometida em proteger e respeitar sua privacidade. Esta Política de Privacidade explica como coletamos, usamos, divulgamos e protegemos suas informações quando você utiliza nossos serviços.
                  </p>
                  <p>
                    Esta política aplica-se a todos os dados pessoais que processamos sobre você, seja como visitante do nosso site, cliente dos nossos serviços ou de qualquer outra forma que interaja conosco.
                  </p>
                  <p>
                    Para questões relacionadas a esta política, entre em contato conosco através do e-mail{' '}
                    <a href="mailto:privacidade@mapassessoria.com.br" className="text-accent hover:underline">
                      privacidade@mapassessoria.com.br
                    </a>
                  </p>
                </div>
              </section>

              {/* 2. Consentimento */}
              <section id="consentimento">
                <h2 className="text-2xl font-montserrat font-bold text-foreground mb-4">
                  2. Consentimento
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Ao utilizar nossos serviços, acessar nosso site ou fornecer suas informações pessoais, você consente com a coleta, uso e divulgação de suas informações conforme descrito nesta Política de Privacidade.
                  </p>
                  <p>
                    Você tem o direito de retirar seu consentimento a qualquer momento, entrando em contato conosco através do e-mail{' '}
                    <a href="mailto:contato@mapassessoria.com.br" className="text-accent hover:underline">
                      contato@mapassessoria.com.br
                    </a>. 
                    A retirada do consentimento não afeta a legalidade do processamento baseado no consentimento antes da sua retirada.
                  </p>
                </div>
              </section>

              {/* 3. Definições */}
              <section id="definicoes">
                <h2 className="text-2xl font-montserrat font-bold text-foreground mb-4">
                  3. Definições
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>Para os fins desta política, consideramos:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Dados Pessoais:</strong> Qualquer informação relacionada a uma pessoa natural identificada ou identificável.</li>
                    <li><strong>Tratamento:</strong> Toda operação realizada com dados pessoais, como coleta, armazenamento, uso, divulgação ou eliminação.</li>
                    <li><strong>Controlador:</strong> A MAP Assessoria, responsável pelas decisões referentes ao tratamento de dados pessoais.</li>
                    <li><strong>Titular dos Dados:</strong> A pessoa natural a quem se referem os dados pessoais.</li>
                    <li><strong>Encarregado (DPO):</strong> Pessoa indicada pela MAP para atuar como canal de comunicação entre o controlador, os titulares dos dados e a ANPD.</li>
                  </ul>
                </div>
              </section>

              {/* 4. Uso de Dados Pessoais */}
              <section id="uso-dados">
                <h2 className="text-2xl font-montserrat font-bold text-foreground mb-4">
                  4. Uso de Dados Pessoais
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>Utilizamos seus dados pessoais para as seguintes finalidades:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Prestação de Serviços:</strong> Executar contratos de consultoria e assessoria empresarial</li>
                    <li><strong>Comunicação:</strong> Responder solicitações, fornecer suporte e enviar informações relevantes</li>
                    <li><strong>Marketing:</strong> Enviar materiais informativos e promocionais (com seu consentimento)</li>
                    <li><strong>Melhorias:</strong> Analisar e melhorar a qualidade dos nossos serviços</li>
                    <li><strong>Conformidade Legal:</strong> Cumprir obrigações legais e regulamentares</li>
                    <li><strong>Proteção:</strong> Proteger nossos direitos, propriedade e segurança</li>
                  </ul>
                  <p>
                    As bases legais para o tratamento incluem consentimento, execução de contrato, cumprimento de obrigação legal e legítimo interesse.
                  </p>
                </div>
              </section>

              {/* 5. Menores de 18 Anos */}
              <section id="menores-18">
                <h2 className="text-2xl font-montserrat font-bold text-foreground mb-4">
                  5. Menores de 18 Anos
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Nossos serviços são direcionados a empresas e profissionais. Não coletamos intencionalmente dados pessoais de menores de 18 anos sem o consentimento expresso dos pais ou responsáveis legais.
                  </p>
                  <p>
                    Caso tomemos conhecimento de que coletamos dados de menores sem o devido consentimento, tomaremos medidas imediatas para deletar essas informações.
                  </p>
                  <p>
                    Se você é pai, mãe ou responsável legal e acredita que seu filho forneceu dados pessoais, entre em contato conosco através do e-mail{' '}
                    <a href="mailto:privacidade@mapassessoria.com.br" className="text-accent hover:underline">
                      privacidade@mapassessoria.com.br
                    </a>
                  </p>
                </div>
              </section>

              {/* 6. Dados Coletados */}
              <section id="dados-coletados">
                <h2 className="text-2xl font-montserrat font-bold text-foreground mb-4">
                  6. Dados Coletados
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>Coletamos as seguintes categorias de dados pessoais:</p>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Dados de Identificação:</h4>
                      <ul className="list-disc pl-6 space-y-1">
                        <li>Nome completo</li>
                        <li>E-mail</li>
                        <li>Telefone</li>
                        <li>Cargo e empresa</li>
                        <li>Endereço comercial</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Dados de Navegação:</h4>
                      <ul className="list-disc pl-6 space-y-1">
                        <li>Endereço IP</li>
                        <li>Tipo de navegador e dispositivo</li>
                        <li>Páginas visitadas e tempo de permanência</li>
                        <li>Origem do tráfego</li>
                        <li>Cookies e tecnologias similares</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Dados de Interação:</h4>
                      <ul className="list-disc pl-6 space-y-1">
                        <li>Formulários preenchidos</li>
                        <li>Downloads realizados</li>
                        <li>Preferências de comunicação</li>
                        <li>Histórico de atendimento</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              {/* 7. Direitos do Titular */}
              <section id="direitos-titular">
                <h2 className="text-2xl font-montserrat font-bold text-foreground mb-4">
                  7. Direitos do Titular
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>De acordo com a LGPD, você possui os seguintes direitos:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Confirmação e Acesso:</strong> Confirmar a existência e solicitar acesso aos seus dados</li>
                    <li><strong>Correção:</strong> Solicitar correção de dados incompletos, inexatos ou desatualizados</li>
                    <li><strong>Anonimização ou Eliminação:</strong> Solicitar anonimização ou eliminação de dados desnecessários</li>
                    <li><strong>Portabilidade:</strong> Solicitar a portabilidade dos dados a outro fornecedor</li>
                    <li><strong>Eliminação:</strong> Solicitar eliminação dos dados tratados com base no consentimento</li>
                    <li><strong>Informação:</strong> Obter informações sobre o compartilhamento de dados com terceiros</li>
                    <li><strong>Oposição:</strong> Se opor ao tratamento realizado com base no legítimo interesse</li>
                    <li><strong>Revogação:</strong> Revogar o consentimento</li>
                  </ul>
                  <p>
                    Para exercer qualquer desses direitos, entre em contato conosco através do e-mail{' '}
                    <a href="mailto:privacidade@mapassessoria.com.br" className="text-accent hover:underline">
                      privacidade@mapassessoria.com.br
                    </a>{' '}
                    ou pelo telefone{' '}
                    <a href="tel:+5511999999999" className="text-accent hover:underline">
                      (11) 9999-9999
                    </a>
                  </p>
                </div>
              </section>

              {/* 8. Alterações */}
              <section id="alteracoes">
                <h2 className="text-2xl font-montserrat font-bold text-foreground mb-4">
                  8. Alterações na Política
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Esta Política de Privacidade pode ser atualizada periodicamente para refletir mudanças em nossas práticas de dados ou requisitos legais. Recomendamos que você revise esta política regularmente.
                  </p>
                  <p>
                    Quando houver alterações significativas, notificaremos você através do nosso site, e-mail ou outros meios apropriados. A data da última atualização será sempre indicada no topo desta política.
                  </p>
                  <p>
                    Sua continuidade no uso dos nossos serviços após as alterações constituirá sua aceitação da política revisada.
                  </p>
                </div>
              </section>

              {/* Contato */}
              <section className="bg-card p-8 rounded-2xl border border-border">
                <h3 className="text-xl font-montserrat font-semibold text-foreground mb-4">
                  Fale com Nosso Encarregado de Dados (DPO)
                </h3>
                <div className="space-y-3 text-muted-foreground">
                  <p>
                    <strong>E-mail:</strong>{' '}
                    <a href="mailto:dpo@mapassessoria.com.br" className="text-accent hover:underline">
                      dpo@mapassessoria.com.br
                    </a>
                  </p>
                  <p>
                    <strong>Telefone:</strong>{' '}
                    <a href="tel:+5511999999999" className="text-accent hover:underline">
                      (11) 9999-9999
                    </a>
                  </p>
                  <p>
                    <strong>Endereço:</strong> São Paulo, SP - Brasil
                  </p>
                  <p className="text-sm">
                    Responderemos suas solicitações em até 15 dias úteis conforme previsto na LGPD.
                  </p>
                </div>
              </section>
            </div>

            <div className="mt-12 pt-8 border-t border-border text-center">
              <Link to="/">
                <CtaButton variant="accent" size="lg">
                  <ArrowLeft size={18} className="mr-2" />
                  Voltar ao Site
                </CtaButton>
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default PoliticaPrivacidade;