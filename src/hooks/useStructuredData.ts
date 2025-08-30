import { useEffect } from 'react';

interface FaqItem {
  question: string;
  answer: string;
}

interface StructuredDataProps {
  type: 'FAQPage' | 'PrivacyPolicy';
  faqs?: FaqItem[];
  privacyPolicy?: {
    name: string;
    description: string;
    url: string;
    organization: string;
  };
}

export const useStructuredData = ({ type, faqs, privacyPolicy }: StructuredDataProps) => {
  useEffect(() => {
    // Remove any existing structured data script
    const existingScript = document.querySelector('script[type="application/ld+json"][data-structured-data]');
    if (existingScript) {
      existingScript.remove();
    }

    let structuredData: any = {};

    if (type === 'FAQPage' && faqs) {
      structuredData = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      };
    }

    if (type === 'PrivacyPolicy' && privacyPolicy) {
      structuredData = {
        "@context": "https://schema.org",
        "@type": "PrivacyPolicy",
        "name": privacyPolicy.name,
        "description": privacyPolicy.description,
        "url": privacyPolicy.url,
        "publisher": {
          "@type": "Organization",
          "name": privacyPolicy.organization,
          "url": "https://map-assessoria.com"
        },
        "dateModified": new Date().toISOString(),
        "inLanguage": "pt-BR"
      };
    }

    // Create and inject the structured data script
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-structured-data', 'true');
    script.textContent = JSON.stringify(structuredData);
    document.head.appendChild(script);

    // Cleanup function to remove the script when component unmounts
    return () => {
      const scriptToRemove = document.querySelector('script[type="application/ld+json"][data-structured-data]');
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [type, faqs, privacyPolicy]);
};