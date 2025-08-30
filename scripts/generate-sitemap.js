// Generate sitemap and robots.txt for production build
import { writeFileSync } from 'fs';
import { resolve } from 'path';

const DOMAIN = 'https://map-assessoria.com';
const BUILD_DATE = new Date().toISOString().split('T')[0];

// Static routes
const routes = [
  {
    path: '/',
    changefreq: 'weekly',
    priority: '1.0',
    lastmod: BUILD_DATE
  },
  {
    path: '/politica-de-privacidade',
    changefreq: 'monthly', 
    priority: '0.5',
    lastmod: BUILD_DATE
  }
];

// Generate sitemap.xml
const generateSitemap = () => {
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${routes.map(route => `  <url>
    <loc>${DOMAIN}${route.path}</loc>
    <lastmod>${route.lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
    <xhtml:link rel="alternate" hreflang="pt-BR" href="${DOMAIN}${route.path}" />
  </url>`).join('\n')}
</urlset>`;
  
  return sitemap;
};

// Generate robots.txt
const generateRobots = () => {
  return `User-agent: *
Allow: /

# Sitemap
Sitemap: ${DOMAIN}/sitemap.xml

# Block admin areas (if any)
Disallow: /admin/
Disallow: /api/
Disallow: /*.json$

# SEO directives
Crawl-delay: 1

# Social media bots
User-agent: facebookexternalhit/*
Allow: /

User-agent: Twitterbot
Allow: /`;
};

// Write files
try {
  const sitemapContent = generateSitemap();
  const robotsContent = generateRobots();
  
  writeFileSync(resolve('public/sitemap.xml'), sitemapContent);
  writeFileSync(resolve('public/robots.txt'), robotsContent);
  
  console.log('✅ Sitemap and robots.txt generated successfully!');
  console.log(`📍 Domain: ${DOMAIN}`);
  console.log(`📅 Build date: ${BUILD_DATE}`);
  console.log(`📄 Routes: ${routes.length} pages`);
} catch (error) {
  console.error('❌ Error generating sitemap/robots:', error);
  process.exit(1);
}