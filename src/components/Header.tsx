import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import CtaButton from '@/components/ui/cta-button';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navigationItems = [
    { label: 'Início', href: '#inicio' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'Método MAP', href: '#metodo-map' },
    { label: 'Comparação', href: '#comparacao' },
    { label: 'Metodologia', href: '#metodologia' },
    { label: 'Tecnologia', href: '#tecnologia' },
    { label: 'Depoimentos', href: '#depoimentos' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Cases', href: '#cases' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Contato', href: '#contato' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    setIsMenuOpen(false);
  };

  return (
    <header className={`floating-nav ${isScrolled ? 'backdrop-blur-md bg-background/90' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <span className="text-2xl font-montserrat font-bold">
              <span className="text-accent">MAP</span>
              <span className="text-foreground">.</span>
            </span>
          </div>

      <nav 
        className="hidden lg:flex items-center space-x-8"
        role="navigation"
        aria-label="Navegação principal"
      >
        {navigationItems.map((item) => (
          <button
            key={item.label}
            onClick={() => scrollToSection(item.href)}
            className="text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background focus:text-foreground"
          >
            {item.label}
          </button>
        ))}
      </nav>

          {/* CTA Button - Desktop */}
          <div className="hidden lg:block">
            <CtaButton 
              variant="success" 
              size="md"
              onClick={() => scrollToSection('#contato')}
            >
              Fale Conosco
            </CtaButton>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav 
            className="lg:hidden py-4 border-t border-border"
            role="navigation"
            aria-label="Navegação móvel"
          >
            <div className="flex flex-col space-y-4">
              {navigationItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className="text-left text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background focus:text-foreground"
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4">
                <CtaButton 
                  variant="success" 
                  size="md" 
                  className="w-full"
                  onClick={() => scrollToSection('#contato')}
                >
                  Fale Conosco
                </CtaButton>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;