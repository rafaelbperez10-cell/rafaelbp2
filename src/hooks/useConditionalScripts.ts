import { useEffect } from 'react';

interface ConsentData {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
  gpcSignal?: boolean;
  userChoice?: boolean;
}

declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    dataLayer: any[];
    fbq: (...args: any[]) => void;
    _fbq: any;
    tempAnalytics?: boolean;
    tempMarketing?: boolean;
  }
  
  interface Navigator {
    globalPrivacyControl?: boolean;
  }
}

export const useConditionalScripts = () => {
  useEffect(() => {
    const checkConsent = (): ConsentData | null => {
      const consentData = localStorage.getItem('lgpd-consent');
      if (!consentData) return null;
      
      try {
        return JSON.parse(consentData) as ConsentData;
      } catch {
        return null;
      }
    };

    const blockTrackingScripts = () => {
      // Block Google Analytics scripts
      document.querySelectorAll('script[src*="googletagmanager.com"]').forEach(script => {
        script.remove();
      });
      
      // Block Facebook Pixel scripts
      document.querySelectorAll('script[src*="facebook.net"]').forEach(script => {
        script.remove();
      });
      
      // Clear existing dataLayer and fbq if they exist
      if (window.dataLayer) {
        window.dataLayer = [];
      }
      if (window.fbq) {
        delete window.fbq;
      }
    };

    const loadGoogleAnalytics = () => {
      // Prevent duplicate loading
      if (document.querySelector('script[src*="googletagmanager.com"]')) {
        return;
      }

      // Google Analytics 4
      const gaScript = document.createElement('script');
      gaScript.async = true;
      gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID';
      gaScript.setAttribute('data-consent', 'analytics');
      document.head.appendChild(gaScript);

      gaScript.onload = () => {
        window.dataLayer = window.dataLayer || [];
        function gtag(...args: any[]) {
          window.dataLayer.push(args);
        }
        window.gtag = gtag;
        
        gtag('js', new Date());
        gtag('config', 'GA_MEASUREMENT_ID', {
          anonymize_ip: true,
          cookie_flags: 'SameSite=None;Secure',
          // Respect user privacy preferences
          allow_google_signals: false,
          allow_ad_personalization_signals: false
        });

        console.log('Google Analytics loaded with user consent');
      };

      gaScript.onerror = () => {
        console.warn('Failed to load Google Analytics');
      };
    };

    const loadFacebookPixel = () => {
      // Prevent duplicate loading
      if (document.querySelector('script[src*="facebook.net"]') || window.fbq) {
        return;
      }

      // Facebook Pixel
      const fbScript = document.createElement('script');
      fbScript.setAttribute('data-consent', 'marketing');
      fbScript.innerHTML = `
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', 'FACEBOOK_PIXEL_ID');
        fbq('track', 'PageView');
      `;
      document.head.appendChild(fbScript);

      // Noscript fallback
      if (!document.querySelector('noscript[data-consent="marketing"]')) {
        const noscript = document.createElement('noscript');
        noscript.setAttribute('data-consent', 'marketing');
        noscript.innerHTML = `
          <img height="1" width="1" style="display:none"
          src="https://www.facebook.com/tr?id=FACEBOOK_PIXEL_ID&ev=PageView&noscript=1" />
        `;
        document.head.appendChild(noscript);
      }

      console.log('Facebook Pixel loaded with user consent');
    };

    const handleConsentChange = (event: CustomEvent<ConsentData>) => {
      const consent = event.detail;
      
      // Always block scripts first
      blockTrackingScripts();
      
      // Load scripts based on consent
      if (consent.analytics) {
        // Defer loading to improve performance
        setTimeout(() => {
          loadGoogleAnalytics();
        }, 100);
      }

      if (consent.marketing) {
        // Defer loading to improve performance
        setTimeout(() => {
          loadFacebookPixel();
        }, 200);
      }
      
      console.log('Consent updated:', consent);
    };

    // Initial consent check
    const consent = checkConsent();
    
    if (consent) {
      // Load scripts based on existing consent
      if (consent.analytics) {
        setTimeout(() => {
          loadGoogleAnalytics();
        }, 100);
      }

      if (consent.marketing) {
        setTimeout(() => {
          loadFacebookPixel();
        }, 200);
      }
    } else {
      // No consent given, block all tracking scripts
      blockTrackingScripts();
    }

    // Listen for consent changes via custom event
    const consentChangeHandler = (e: Event) => {
      handleConsentChange(e as CustomEvent<ConsentData>);
    };
    
    window.addEventListener('consentChange', consentChangeHandler);
    
    // Legacy support for storage events (from old implementation)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'lgpd-consent' && e.newValue) {
        try {
          const newConsent = JSON.parse(e.newValue) as ConsentData;
          handleConsentChange(new CustomEvent('consentChange', { detail: newConsent }));
        } catch (error) {
          console.warn('Error parsing consent data:', error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('consentChange', consentChangeHandler);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  // Helper function to track events (only if consent is given)
  const trackEvent = (eventName: string, parameters?: Record<string, any>) => {
    const consent = localStorage.getItem('lgpd-consent');
    if (!consent) return;

    try {
      const consentData = JSON.parse(consent) as ConsentData;
      
      if (consentData.analytics && window.gtag) {
        window.gtag('event', eventName, {
          ...parameters,
          // Ensure privacy-friendly tracking
          custom_parameter: true,
          send_to: 'GA_MEASUREMENT_ID'
        });
      }

      if (consentData.marketing && window.fbq) {
        window.fbq('track', 'CustomEvent', { 
          event_name: eventName, 
          ...parameters 
        });
      }
    } catch (error) {
      console.warn('Error tracking event:', error);
    }
  };

  // Helper to check current consent status
  const getConsentStatus = (): ConsentData | null => {
    const consent = localStorage.getItem('lgpd-consent');
    if (!consent) return null;
    
    try {
      return JSON.parse(consent) as ConsentData;
    } catch {
      return null;
    }
  };

  // Helper to update consent (useful for preference centers)
  const updateConsent = (newConsent: Partial<ConsentData>) => {
    const currentConsent = getConsentStatus();
    const updatedConsent: ConsentData = {
      necessary: true, // Always true
      analytics: newConsent.analytics ?? currentConsent?.analytics ?? false,
      marketing: newConsent.marketing ?? currentConsent?.marketing ?? false,
      timestamp: new Date().toISOString(),
      gpcSignal: navigator.globalPrivacyControl === true,
      userChoice: true,
      ...newConsent
    };
    
    localStorage.setItem('lgpd-consent', JSON.stringify(updatedConsent));
    
    // Trigger consent change
    window.dispatchEvent(new CustomEvent('consentChange', { 
      detail: updatedConsent 
    }));
  };

  return { 
    trackEvent, 
    getConsentStatus, 
    updateConsent 
  };
};