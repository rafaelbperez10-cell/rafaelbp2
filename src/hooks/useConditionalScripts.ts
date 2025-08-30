import { useEffect } from 'react';

interface ConsentData {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
}

declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    dataLayer: any[];
    fbq: (...args: any[]) => void;
    _fbq: any;
  }
}

export const useConditionalScripts = () => {
  useEffect(() => {
    const checkConsent = () => {
      const consentData = localStorage.getItem('lgpd-consent');
      if (!consentData) return null;
      
      try {
        return JSON.parse(consentData) as ConsentData;
      } catch {
        return null;
      }
    };

    const loadGoogleAnalytics = () => {
      // Google Analytics 4
      const gaScript = document.createElement('script');
      gaScript.async = true;
      gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID';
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
          cookie_flags: 'SameSite=None;Secure'
        });
      };
    };

    const loadFacebookPixel = () => {
      // Facebook Pixel
      const fbScript = document.createElement('script');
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
      const noscript = document.createElement('noscript');
      noscript.innerHTML = `
        <img height="1" width="1" style="display:none"
        src="https://www.facebook.com/tr?id=FACEBOOK_PIXEL_ID&ev=PageView&noscript=1" />
      `;
      document.head.appendChild(noscript);
    };

    const consent = checkConsent();
    
    if (consent) {
      // Load scripts based on consent
      if (consent.analytics) {
        // Defer loading to avoid blocking
        setTimeout(() => {
          loadGoogleAnalytics();
        }, 1000);
      }

      if (consent.marketing) {
        // Defer loading to avoid blocking
        setTimeout(() => {
          loadFacebookPixel();
        }, 1500);
      }
    }

    // Listen for consent changes
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'lgpd-consent' && e.newValue) {
        // Reload page to apply new consent settings
        window.location.reload();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  // Helper function to track events (only if analytics consent is given)
  const trackEvent = (eventName: string, parameters?: Record<string, any>) => {
    const consent = localStorage.getItem('lgpd-consent');
    if (!consent) return;

    try {
      const consentData = JSON.parse(consent) as ConsentData;
      
      if (consentData.analytics && window.gtag) {
        window.gtag('event', eventName, parameters);
      }

      if (consentData.marketing && window.fbq) {
        window.fbq('track', 'CustomEvent', { event_name: eventName, ...parameters });
      }
    } catch (error) {
      console.warn('Error tracking event:', error);
    }
  };

  return { trackEvent };
};