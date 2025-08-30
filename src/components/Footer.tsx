import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Instagram } from 'lucide-react';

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
          {/* Logo e Descrição */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <span className="text-3xl font-montserrat font-bold">
                <span className="text-accent">MAP</span>
                <span className="text-foreground">.</span>
              </span>
            </div>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Assessoria de alta performance especializada em transformar negócios através de estratégias inovadoras e resultados excepcionais.
            </p>
            <div className="flex space-x-4">
              <a href="#" aria-label="LinkedIn" className="text-muted-foreground hover:text-accent transition-colors">
                <Linkedin size={24} />
              </a>
              <a href="#" aria-label="Instagram" className="text-muted-foreground hover:text-accent transition-colors">
                <Instagram size={24} />
              </a>
            </div>
          </div>

          {/* Links Rápidos */}
          <div>
            <h4 className="font-montserrat font-semibold text-foreground mb-6">
              Menu
            </h4>
            <nav className="space-y-4 mb-6">
              {[
                { label: 'Início', href: '#inicio' },
                { label: 'Serviços', href: '#servicos' },
                { label: 'Método MAP', href: '#metodo-map' },
                { label: 'Comparação', href: '#comparacao' },
                { label: 'Metodologia', href: '#metodologia' },
                { label: 'Depoimentos', href: '#depoimentos' },
                { label: 'Cases', href: '#cases' }
              ].map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className="block text-muted-foreground hover:text-accent transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Contato */}
          <div>
            <h4 className="font-montserrat font-semibold text-foreground mb-6">
              Contato
            </h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-accent" />
                <span className="text-muted-foreground">contato@map.assessoria.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-accent" />
                <span className="text-muted-foreground">(11) 9999-9999</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin size={18} className="text-accent" />
                <span className="text-muted-foreground">São Paulo, SP</span>
              </div>
            </div>
          </div>
        </div>

        {/* Linha divisória e copyright */}
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm">
            © {currentYear} MAP Assessoria. Todos os direitos reservados.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="/politica-de-privacidade" className="text-muted-foreground hover:text-accent text-sm transition-colors">
              Política de Privacidade
            </a>
            <span className="text-muted-foreground text-sm">
              Termos de Uso
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;