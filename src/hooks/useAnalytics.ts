import { useEffect, useState } from 'react';

interface ConsentSettings {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
}

export const useAnalytics = () => {
  const [consent, setConsent] = useState<ConsentSettings | null>(null);

  useEffect(() => {
    const storedConsent = localStorage.getItem('lgpd-consent');
    if (storedConsent) {
      try {
        const parsedConsent = JSON.parse(storedConsent);
        setConsent(parsedConsent);
        
        // Initialize analytics based on consent
        if (parsedConsent.analytics) {
          initializeGA4();
        }
        
        if (parsedConsent.marketing) {
          initializePixel();
        }
      } catch (error) {
        console.error('Error parsing consent settings:', error);
      }
    }
  }, []);

  const initializeGA4 = () => {
    // Google Analytics 4 initialization
    // Uncomment and configure with your GA4 measurement ID
    /*
    const GA_MEASUREMENT_ID = 'G-XXXXXXXXXX';
    
    // Load gtag script
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);

    // Initialize gtag
    window.dataLayer = window.dataLayer || [];
    function gtag(...args: any[]) {
      window.dataLayer.push(args);
    }
    
    gtag('js', new Date());
    gtag('config', GA_MEASUREMENT_ID, {
      page_title: document.title,
      page_location: window.location.href,
    });

    // Make gtag globally available
    (window as any).gtag = gtag;
    */
    
    console.log('GA4 would be initialized here');
  };

  const initializePixel = () => {
    // Facebook/Meta Pixel initialization
    // Uncomment and configure with your Pixel ID
    /*
    const PIXEL_ID = 'XXXXXXXXXXXXXXX';
    
    !(function(f: any, b: any, e: any, v: any, n?: any, t?: any, s?: any) {
      if (f.fbq) return;
      n = f.fbq = function() {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = !0;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = !0;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

    window.fbq('init', PIXEL_ID);
    window.fbq('track', 'PageView');
    */
    
    console.log('Facebook Pixel would be initialized here');
  };

  const trackEvent = (eventName: string, parameters?: Record<string, any>) => {
    if (!consent) return;

    // GA4 Event Tracking
    if (consent.analytics && (window as any).gtag) {
      (window as any).gtag('event', eventName, parameters);
    }

    // Facebook Pixel Event Tracking
    if (consent.marketing && (window as any).fbq) {
      (window as any).fbq('track', eventName, parameters);
    }

    console.log(`Event tracked: ${eventName}`, parameters);
  };

  const trackPageView = (path: string) => {
    if (!consent) return;

    // GA4 Page View
    if (consent.analytics && (window as any).gtag) {
      (window as any).gtag('config', 'GA_MEASUREMENT_ID', {
        page_path: path,
      });
    }

    // Facebook Pixel Page View
    if (consent.marketing && (window as any).fbq) {
      (window as any).fbq('track', 'PageView');
    }

    console.log(`Page view tracked: ${path}`);
  };

  return {
    consent,
    trackEvent,
    trackPageView,
    hasAnalyticsConsent: consent?.analytics || false,
    hasMarketingConsent: consent?.marketing || false,
  };
};