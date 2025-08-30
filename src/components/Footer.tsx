import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Instagram, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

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
    <footer className="bg-gradient-primary border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo, Slogan e Descrição */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <span className="text-3xl font-montserrat font-bold">
                <span className="text-accent">MAP</span>
                <span className="text-foreground">.</span>
              </span>
              <p className="text-accent font-semibold text-sm mt-2 uppercase tracking-wider">
                Transformando Negócios em Máquinas de Alta Performance
              </p>
            </div>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Assessoria de alta performance especializada em transformar negócios através de 
              estratégias inovadoras, metodologia proprietária e resultados excepcionais comprovados.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://linkedin.com/company/map-assessoria" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="LinkedIn da MAP"
                className="text-muted-foreground hover:text-accent transition-colors duration-200 p-2 rounded-lg hover:bg-accent/10 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background"
              >
                <Linkedin size={24} />
              </a>
              <a 
                href="https://instagram.com/map.assessoria" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Instagram da MAP"
                className="text-muted-foreground hover:text-accent transition-colors duration-200 p-2 rounded-lg hover:bg-accent/10 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background"
              >
                <Instagram size={24} />
              </a>
              <a 
                href="https://wa.me/5511999999999?text=Olá! Gostaria de saber mais sobre os serviços da MAP." 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="WhatsApp da MAP"
                className="text-muted-foreground hover:text-success transition-colors duration-200 p-2 rounded-lg hover:bg-success/10 focus:outline-none focus:ring-2 focus:ring-success focus:ring-offset-2 focus:ring-offset-background"
              >
                <MessageCircle size={24} />
              </a>
            </div>
          </div>

          {/* Links Rápidos */}
          <div>
            <h4 className="font-montserrat font-semibold text-foreground mb-6">
              Navegação
            </h4>
            <nav className="space-y-4">
              {[
                { label: 'Início', href: '#inicio' },
                { label: 'Serviços', href: '#servicos' },
                { label: 'Método MAP', href: '#metodo-map' },
                { label: 'Comparação', href: '#comparacao' },
                { label: 'Tecnologia', href: '#tecnologia' },
                { label: 'Depoimentos', href: '#depoimentos' },
                { label: 'FAQ', href: '#faq' }
              ].map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className="block text-muted-foreground hover:text-accent transition-colors duration-200 focus:outline-none focus:text-accent focus:underline"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Contato e Links Úteis */}
          <div>
            <h4 className="font-montserrat font-semibold text-foreground mb-6">
              Contato & Links
            </h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-accent flex-shrink-0" />
                <a 
                  href="mailto:contato@mapassessoria.com.br"
                  className="text-muted-foreground hover:text-accent transition-colors duration-200 focus:outline-none focus:text-accent focus:underline"
                >
                  contato@mapassessoria.com.br
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-accent flex-shrink-0" />
                <a 
                  href="tel:+5511999999999"
                  className="text-muted-foreground hover:text-accent transition-colors duration-200 focus:outline-none focus:text-accent focus:underline"
                >
                  (11) 9999-9999
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <MessageCircle size={18} className="text-success flex-shrink-0" />
                <a 
                  href="https://wa.me/5511999999999?text=Olá! Gostaria de saber mais sobre os serviços da MAP."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-success transition-colors duration-200 focus:outline-none focus:text-success focus:underline"
                >
                  WhatsApp
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin size={18} className="text-accent flex-shrink-0" />
                <span className="text-muted-foreground">São Paulo, SP</span>
              </div>
              
              {/* Links Úteis */}
              <div className="pt-4 border-t border-border/30">
                <Link 
                  to="/politica-de-privacidade" 
                  className="block text-muted-foreground hover:text-accent transition-colors duration-200 mb-2 focus:outline-none focus:text-accent focus:underline"
                >
                  Política de Privacidade
                </Link>
                <button
                  onClick={() => scrollToSection('#contato')}
                  className="block text-muted-foreground hover:text-accent transition-colors duration-200 focus:outline-none focus:text-accent focus:underline"
                >
                  Fale Conosco
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Linha divisória e copyright */}
        <div className="border-t border-border mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <p className="text-muted-foreground text-sm">
                © {currentYear} MAP Assessoria de Alta Performance. Todos os direitos reservados.
              </p>
              <p className="text-muted-foreground text-xs mt-1">
                CNPJ: 00.000.000/0001-00 • Desenvolvido com excelência
              </p>
            </div>
            <div className="flex flex-wrap justify-center md:justify-end gap-6">
              <Link 
                to="/politica-de-privacidade" 
                className="text-muted-foreground hover:text-accent text-sm transition-colors duration-200 focus:outline-none focus:text-accent focus:underline"
              >
                Privacidade
              </Link>
              <span className="text-muted-foreground text-sm">
                Termos de Uso
              </span>
              <a 
                href="https://wa.me/5511999999999" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-success hover:text-success/80 text-sm transition-colors duration-200 focus:outline-none focus:underline"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;