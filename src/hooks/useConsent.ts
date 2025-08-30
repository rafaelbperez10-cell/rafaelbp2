import { useState, useEffect } from 'react';

interface ConsentData {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
  gpcSignal?: boolean;
  userChoice?: boolean;
}

export const useConsent = () => {
  const [consent, setConsent] = useState<ConsentData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing consent on mount
    const checkStoredConsent = () => {
      try {
        const stored = localStorage.getItem('lgpd-consent');
        if (stored) {
          const parsed = JSON.parse(stored) as ConsentData;
          setConsent(parsed);
        }
      } catch (error) {
        console.warn('Error parsing stored consent:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkStoredConsent();

    // Listen for consent changes
    const handleConsentChange = (event: CustomEvent<ConsentData>) => {
      setConsent(event.detail);
    };

    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === 'lgpd-consent') {
        if (event.newValue) {
          try {
            const newConsent = JSON.parse(event.newValue) as ConsentData;
            setConsent(newConsent);
          } catch (error) {
            console.warn('Error parsing consent from storage event:', error);
          }
        } else {
          setConsent(null);
        }
      }
    };

    window.addEventListener('consentChange', handleConsentChange as EventListener);
    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('consentChange', handleConsentChange as EventListener);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const updateConsent = (newConsent: Partial<ConsentData>) => {
    const updatedConsent: ConsentData = {
      necessary: true, // Always required
      analytics: newConsent.analytics ?? false,
      marketing: newConsent.marketing ?? false,
      timestamp: new Date().toISOString(),
      gpcSignal: navigator.globalPrivacyControl === true,
      userChoice: true,
      ...newConsent
    };

    localStorage.setItem('lgpd-consent', JSON.stringify(updatedConsent));
    setConsent(updatedConsent);

    // Trigger global consent change event
    window.dispatchEvent(new CustomEvent('consentChange', {
      detail: updatedConsent
    }));
  };

  const revokeConsent = () => {
    localStorage.removeItem('lgpd-consent');
    setConsent(null);

    // Trigger consent change with null
    window.dispatchEvent(new CustomEvent('consentChange', {
      detail: {
        necessary: true,
        analytics: false,
        marketing: false,
        timestamp: new Date().toISOString(),
        gpcSignal: navigator.globalPrivacyControl === true,
        userChoice: true
      }
    }));
  };

  const hasConsent = (type: 'analytics' | 'marketing'): boolean => {
    return consent?.[type] === true;
  };

  const isGpcActive = (): boolean => {
    return navigator.globalPrivacyControl === true;
  };

  const getConsentAge = (): number | null => {
    if (!consent?.timestamp) return null;
    
    const consentDate = new Date(consent.timestamp);
    const now = new Date();
    return Math.floor((now.getTime() - consentDate.getTime()) / (1000 * 60 * 60 * 24)); // days
  };

  const needsConsentRefresh = (): boolean => {
    const age = getConsentAge();
    return age !== null && age > 365; // Refresh consent after 1 year
  };

  return {
    consent,
    isLoading,
    updateConsent,
    revokeConsent,
    hasConsent,
    isGpcActive,
    getConsentAge,
    needsConsentRefresh,
    // Convenience getters
    hasAnalytics: hasConsent('analytics'),
    hasMarketing: hasConsent('marketing'),
    hasNecessary: true // Always true
  };
};