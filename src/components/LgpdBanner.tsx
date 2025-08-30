import React, { useState, useEffect } from 'react';
import { X, Cookie, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import CtaButton from '@/components/ui/cta-button';

const LgpdBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const consent = localStorage.getItem('lgpd-consent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem('lgpd-consent', JSON.stringify({
      necessary: true,
      analytics: true,
      marketing: true,
      timestamp: new Date().toISOString()
    }));
    setIsVisible(false);
    
    // Trigger script loading by dispatching storage event
    window.dispatchEvent(new StorageEvent('storage', {
      key: 'lgpd-consent',
      newValue: localStorage.getItem('lgpd-consent')
    }));
  };

  const handleAcceptNecessary = () => {
    localStorage.setItem('lgpd-consent', JSON.stringify({
      necessary: true,
      analytics: false,
      marketing: false,
      timestamp: new Date().toISOString()
    }));
    setIsVisible(false);
  };

  const handleClose = () => {
    handleAcceptNecessary();
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4">
      <div className="glass-effect rounded-2xl shadow-premium max-w-4xl mx-auto">
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <Cookie size={24} className="text-accent flex-shrink-0" />
              <h3 className="font-montserrat font-semibold text-lg">
                Cookies e Privacidade
              </h3>
            </div>
            <button
              onClick={handleClose}
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Fechar banner"
            >
              <X size={20} />
            </button>
          </div>

          <p className="text-muted-foreground mb-6 leading-relaxed">
            Utilizamos cookies essenciais e tecnologias similares de acordo com nossa{' '}
            <Link 
              to="/politica-de-privacidade" 
              className="text-accent hover:underline"
            >
              Política de Privacidade
            </Link>
            . Você pode consentir com o uso de cookies para analytics e marketing para nos ajudar a melhorar nossos serviços.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-success/10 p-4 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <CheckCircle size={16} className="text-success" />
                <span className="text-sm font-medium">Necessários</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Essenciais para o funcionamento do site
              </p>
            </div>
            
            <div className="bg-accent/10 p-4 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Cookie size={16} className="text-accent" />
                <span className="text-sm font-medium">Analytics</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Nos ajudam a melhorar a experiência
              </p>
            </div>
            
            <div className="bg-purple/20 p-4 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Cookie size={16} className="text-purple" />
                <span className="text-sm font-medium">Marketing</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Para conteúdo personalizado
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <CtaButton 
              variant="success" 
              size="md"
              onClick={handleAcceptAll}
              className="flex-1"
            >
              Aceitar Todos os Cookies
            </CtaButton>
            <CtaButton 
              variant="outline" 
              size="md"
              onClick={handleAcceptNecessary}
              className="flex-1"
            >
              Apenas Necessários
            </CtaButton>
          </div>

          <p className="text-xs text-muted-foreground text-center mt-4">
            Você pode alterar suas preferências a qualquer momento.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LgpdBanner;