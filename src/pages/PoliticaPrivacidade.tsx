import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Section from '@/components/ui/section';
import CtaButton from '@/components/ui/cta-button';

const PoliticaPrivacidade = () => {
  const currentDate = new Date().toLocaleDateString('pt-BR');

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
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
        </div>
      </header>

      <Section>
        <div className="max-w-4xl mx-auto">
          <h1 className="mb-8">Política de Privacidade</h1>
          
          <div className="prose prose-invert max-w-none space-y-8">
            <div>
              <p className="text-muted-foreground text-lg">
                <strong>Última atualização:</strong> {currentDate}
              </p>
            </div>

            <section>
              <h2>1. Informações Gerais</h2>
              <p>
                A MAP Assessoria de Alta Performance ("MAP", "nós", "nosso" ou "nossa") respeita sua privacidade e está comprometida em proteger os dados pessoais que você compartilha conosco. Esta Política de Privacidade descreve como coletamos, usamos, armazenamos e protegemos suas informações pessoais.
              </p>
            </section>

            <section>
              <h2>2. Dados Coletados</h2>
              <p>Coletamos os seguintes tipos de informações:</p>
              <ul>
                <li><strong>Dados de Identificação:</strong> Nome, e-mail, telefone, empresa, cargo</li>
                <li><strong>Dados de Navegação:</strong> Endereço IP, tipo de navegador, páginas visitadas</li>
                <li><strong>Dados de Interação:</strong> Formulários preenchidos, downloads realizados, tempo de permanência</li>
                <li><strong>Cookies e Tecnologias Similares:</strong> Para melhorar a experiência do usuário</li>
              </ul>
            </section>

            <section>
              <h2>3. Finalidade do Tratamento</h2>
              <p>Utilizamos seus dados pessoais para:</p>
              <ul>
                <li>Responder a solicitações de contato e fornecer suporte</li>
                <li>Enviar materiais informativos sobre nossos serviços</li>
                <li>Melhorar nossos serviços e experiência do usuário</li>
                <li>Cumprir obrigações legais e regulamentares</li>
                <li>Realizar análises estatísticas e de performance</li>
              </ul>
            </section>

            <section>
              <h2>4. Base Legal</h2>
              <p>O tratamento dos seus dados pessoais está fundamentado em:</p>
              <ul>
                <li><strong>Consentimento:</strong> Para comunicações de marketing</li>
                <li><strong>Legítimo Interesse:</strong> Para melhorar nossos serviços</li>
                <li><strong>Execução de Contrato:</strong> Para prestar nossos serviços</li>
                <li><strong>Cumprimento de Obrigação Legal:</strong> Quando exigido por lei</li>
              </ul>
            </section>

            <section>
              <h2>5. Compartilhamento de Dados</h2>
              <p>
                Não vendemos, alugamos ou compartilhamos seus dados pessoais com terceiros, exceto nas seguintes situações:
              </p>
              <ul>
                <li>Com prestadores de serviços que nos auxiliam na operação do site</li>
                <li>Quando exigido por lei ou ordem judicial</li>
                <li>Para proteger nossos direitos, propriedade ou segurança</li>
                <li>Com seu consentimento explícito</li>
              </ul>
            </section>

            <section>
              <h2>6. Retenção de Dados</h2>
              <p>
                Mantemos seus dados pessoais pelo tempo necessário para cumprir as finalidades descritas nesta política, 
                observando os prazos legais de retenção e nossos legítimos interesses comerciais.
              </p>
            </section>

            <section>
              <h2>7. Seus Direitos</h2>
              <p>De acordo com a LGPD, você tem os seguintes direitos:</p>
              <ul>
                <li><strong>Acesso:</strong> Saber quais dados temos sobre você</li>
                <li><strong>Correção:</strong> Solicitar correção de dados incompletos ou inexatos</li>
                <li><strong>Exclusão:</strong> Solicitar a eliminação de dados desnecessários</li>
                <li><strong>Portabilidade:</strong> Receber seus dados em formato estruturado</li>
                <li><strong>Oposição:</strong> Se opor ao tratamento baseado em legítimo interesse</li>
                <li><strong>Revogação:</strong> Retirar consentimento a qualquer momento</li>
              </ul>
            </section>

            <section>
              <h2>8. Segurança</h2>
              <p>
                Implementamos medidas técnicas e organizacionais adequadas para proteger seus dados pessoais contra 
                acesso não autorizado, alteração, divulgação ou destruição.
              </p>
            </section>

            <section>
              <h2>9. Cookies</h2>
              <p>
                Utilizamos cookies para melhorar sua experiência em nosso site. Você pode gerenciar suas preferências 
                de cookies através das configurações do seu navegador.
              </p>
            </section>

            <section>
              <h2>10. Alterações na Política</h2>
              <p>
                Podemos atualizar esta Política de Privacidade periodicamente. Notificaremos sobre mudanças significativas 
                através do nosso site ou por e-mail.
              </p>
            </section>

            <section>
              <h2>11. Contato</h2>
              <p>
                Para exercer seus direitos ou esclarecer dúvidas sobre esta política, entre em contato conosco:
              </p>
              <ul>
                <li><strong>E-mail:</strong> privacidade@map.assessoria.com</li>
                <li><strong>Telefone:</strong> (11) 9999-9999</li>
                <li><strong>Endereço:</strong> São Paulo, SP</li>
              </ul>
            </section>

            <section>
              <h2>12. Encarregado de Dados (DPO)</h2>
              <p>
                Nosso Encarregado de Proteção de Dados pode ser contatado através do e-mail: dpo@map.assessoria.com
              </p>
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
      </Section>
    </div>
  );
};

export default PoliticaPrivacidade;