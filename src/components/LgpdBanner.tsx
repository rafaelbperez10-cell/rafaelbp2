import React, { useState, useEffect } from 'react';
import { X, Cookie, CheckCircle, Shield, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';
import CtaButton from '@/components/ui/cta-button';

interface ConsentData {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
  gpcSignal?: boolean;
  userChoice?: boolean; // true if user explicitly made a choice
}

const LgpdBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [gpcDetected, setGpcDetected] = useState(false);

  useEffect(() => {
    // Check for existing consent
    const consent = localStorage.getItem('lgpd-consent');
    
    // Check for GPC signal
    const hasGPC = navigator.globalPrivacyControl === true;
    setGpcDetected(hasGPC);
    
    if (!consent) {
      // If GPC is enabled, automatically set to necessary only
      if (hasGPC) {
        const gpcConsent: ConsentData = {
          necessary: true,
          analytics: false,
          marketing: false,
          timestamp: new Date().toISOString(),
          gpcSignal: true,
          userChoice: false
        };
        localStorage.setItem('lgpd-consent', JSON.stringify(gpcConsent));
        
        // Trigger consent change event
        window.dispatchEvent(new CustomEvent('consentChange', { 
          detail: gpcConsent 
        }));
        
        return; // Don't show banner if GPC handled it
      }
      
      setIsVisible(true);
    }
  }, []);

  const handleAcceptAll = () => {
    const consent: ConsentData = {
      necessary: true,
      analytics: true,
      marketing: true,
      timestamp: new Date().toISOString(),
      gpcSignal: gpcDetected,
      userChoice: true
    };
    
    localStorage.setItem('lgpd-consent', JSON.stringify(consent));
    setIsVisible(false);
    
    // Trigger consent change event
    window.dispatchEvent(new CustomEvent('consentChange', { 
      detail: consent 
    }));
  };

  const handleAcceptNecessary = () => {
    const consent: ConsentData = {
      necessary: true,
      analytics: false,
      marketing: false,
      timestamp: new Date().toISOString(),
      gpcSignal: gpcDetected,
      userChoice: true
    };
    
    localStorage.setItem('lgpd-consent', JSON.stringify(consent));
    setIsVisible(false);
    
    // Trigger consent change event
    window.dispatchEvent(new CustomEvent('consentChange', { 
      detail: consent 
    }));
  };

  const handleCustomConsent = (analytics: boolean, marketing: boolean) => {
    const consent: ConsentData = {
      necessary: true,
      analytics,
      marketing,
      timestamp: new Date().toISOString(),
      gpcSignal: gpcDetected,
      userChoice: true
    };
    
    localStorage.setItem('lgpd-consent', JSON.stringify(consent));
    setIsVisible(false);
    
    // Trigger consent change event
    window.dispatchEvent(new CustomEvent('consentChange', { 
      detail: consent 
    }));
  };

  const handleClose = () => {
    handleAcceptNecessary();
  };

  if (!isVisible) return null;

  return (
    <div 
      className="fixed bottom-0 left-0 right-0 z-50 p-4"
      role="dialog"
      aria-labelledby="consent-banner-title"
      aria-describedby="consent-banner-description"
    >
      <div className="glass-effect rounded-2xl shadow-premium max-w-4xl mx-auto">
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <Cookie size={24} className="text-accent flex-shrink-0" aria-hidden="true" />
              <h3 id="consent-banner-title" className="font-montserrat font-semibold text-lg">
                Cookies e Privacidade
              </h3>
              {gpcDetected && (
                <div className="flex items-center space-x-1 bg-success/10 px-2 py-1 rounded-full">
                  <Shield size={14} className="text-success" aria-hidden="true" />
                  <span className="text-xs text-success font-medium">GPC Detectado</span>
                </div>
              )}
            </div>
            <button
              onClick={handleClose}
              className="text-muted-foreground hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background"
              aria-label="Fechar banner e aceitar apenas cookies necessários"
            >
              <X size={20} />
            </button>
          </div>

          <p id="consent-banner-description" className="text-muted-foreground mb-6 leading-relaxed">
            Utilizamos cookies essenciais e tecnologias similares de acordo com nossa{' '}
            <Link 
              to="/politica-de-privacidade" 
              className="text-accent hover:underline focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background"
            >
              Política de Privacidade
            </Link>
            . Você pode consentir com o uso de cookies para analytics e marketing para nos ajudar a melhorar nossos serviços.
            {gpcDetected && (
              <span className="block mt-2 text-sm text-success">
                <Shield size={14} className="inline mr-1" aria-hidden="true" />
                Detectamos seu sinal de privacidade global (GPC). Respeitamos sua preferência de privacidade.
              </span>
            )}
          </p>

          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-success/10 p-4 rounded-lg border border-success/20">
              <div className="flex items-center space-x-2 mb-2">
                <CheckCircle size={16} className="text-success" aria-hidden="true" />
                <span className="text-sm font-medium">Necessários</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Essenciais para o funcionamento do site. Sempre ativos.
              </p>
            </div>
            
            <div className="bg-accent/10 p-4 rounded-lg border border-accent/20">
              <div className="flex items-center space-x-2 mb-2">
                <Cookie size={16} className="text-accent" aria-hidden="true" />
                <span className="text-sm font-medium">Analytics</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Google Analytics para melhorar a experiência
              </p>
            </div>
            
            <div className="bg-purple/20 p-4 rounded-lg border border-purple/30">
              <div className="flex items-center space-x-2 mb-2">
                <Cookie size={16} className="text-purple" aria-hidden="true" />
                <span className="text-sm font-medium">Marketing</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Facebook Pixel para conteúdo personalizado
              </p>
            </div>
          </div>

          {!showDetails ? (
            <div className="flex flex-col sm:flex-row gap-3">
              <CtaButton 
                variant="success" 
                size="md"
                onClick={handleAcceptAll}
                className="flex-1"
                disabled={gpcDetected}
                aria-describedby={gpcDetected ? "gpc-notice" : undefined}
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
              <CtaButton 
                variant="ghost" 
                size="md"
                onClick={() => setShowDetails(true)}
                className="sm:w-auto"
                aria-expanded="false"
                aria-controls="detailed-options"
              >
                <Settings size={18} className="mr-2" aria-hidden="true" />
                Personalizar
              </CtaButton>
            </div>
          ) : (
            <div id="detailed-options" className="space-y-4">
              <CustomConsentOption
                id="analytics-consent"
                title="Analytics (Google Analytics)"
                description="Nos ajuda a entender como os visitantes usam nosso site"
                defaultValue={false}
                disabled={gpcDetected}
                onChange={(checked) => window.tempAnalytics = checked}
              />
              <CustomConsentOption
                id="marketing-consent"
                title="Marketing (Facebook Pixel)"
                description="Permite anúncios personalizados e mensuração de campanhas"
                defaultValue={false}
                disabled={gpcDetected}
                onChange={(checked) => window.tempMarketing = checked}
              />
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border">
                <CtaButton 
                  variant="success" 
                  size="md"
                  onClick={() => handleCustomConsent(
                    (window as any).tempAnalytics || false, 
                    (window as any).tempMarketing || false
                  )}
                  className="flex-1"
                >
                  Salvar Preferências
                </CtaButton>
                <CtaButton 
                  variant="outline" 
                  size="md"
                  onClick={() => setShowDetails(false)}
                  className="flex-1"
                  aria-expanded="true"
                >
                  Voltar
                </CtaButton>
              </div>
            </div>
          )}

          {gpcDetected && (
            <p id="gpc-notice" className="text-xs text-success text-center mt-4">
              <Shield size={12} className="inline mr-1" aria-hidden="true" />
              Seu navegador enviou um sinal de controle de privacidade global. Cookies não essenciais foram desabilitados automaticamente.
            </p>
          )}

          <p className="text-xs text-muted-foreground text-center mt-4">
            Você pode alterar suas preferências a qualquer momento acessando nossa{' '}
            <Link 
              to="/politica-de-privacidade" 
              className="text-accent hover:underline focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background"
            >
              Política de Privacidade
            </Link>.
          </p>
        </div>
      </div>
    </div>
  );
};

// Custom consent option component
interface CustomConsentOptionProps {
  id: string;
  title: string;
  description: string;
  defaultValue: boolean;
  disabled?: boolean;
  onChange: (checked: boolean) => void;
}

const CustomConsentOption: React.FC<CustomConsentOptionProps> = ({
  id,
  title,
  description,
  defaultValue,
  disabled = false,
  onChange
}) => {
  const [checked, setChecked] = useState(defaultValue);

  const handleChange = (newChecked: boolean) => {
    if (disabled) return;
    setChecked(newChecked);
    onChange(newChecked);
  };

  return (
    <div className="flex items-start space-x-3 p-3 rounded-lg bg-secondary/30">
      <button
        role="switch"
        aria-checked={checked}
        aria-labelledby={`${id}-label`}
        aria-describedby={`${id}-description`}
        disabled={disabled}
        onClick={() => handleChange(!checked)}
        className={`
          relative inline-flex h-6 w-11 items-center rounded-full transition-colors
          focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background
          ${checked && !disabled ? 'bg-accent' : 'bg-muted'}
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        `}
      >
        <span
          className={`
            inline-block h-4 w-4 transform rounded-full bg-white transition-transform
            ${checked ? 'translate-x-6' : 'translate-x-1'}
          `}
        />
      </button>
      <div className="flex-1">
        <label id={`${id}-label`} className="text-sm font-medium text-foreground">
          {title}
        </label>
        <p id={`${id}-description`} className="text-xs text-muted-foreground mt-1">
          {description}
        </p>
      </div>
    </div>
  );
};

export default LgpdBanner;