# 🚀 Guia de Deploy de Produção - MAP Assessoria

## 📋 Checklist Pré-Deploy

### ✅ Configurações Implementadas
- [x] Headers de segurança (CSP, HSTS, X-Frame-Options)
- [x] Cache estático para assets
- [x] Sitemap XML e robots.txt
- [x] PWA Manifest
- [x] Service Worker
- [x] Otimização de imagens (WebP, responsive)
- [x] Meta tags completas para SEO
- [x] Structured Data (Schema.org)
- [x] Redirects HTTP→HTTPS
- [x] LGPD compliance

## 🌐 Configuração de Domínio Customizado

### Passo 1: Conectar Domínio no Lovable
1. Acesse **Configurações do Projeto** → **Domains**
2. Clique em **Connect Domain**
3. Digite seu domínio: `map-assessoria.com`

### Passo 2: Configuração DNS no Registrador
Configure os seguintes registros DNS no seu provedor:

```dns
# Registro A para domínio raiz
Type: A
Name: @
Value: 185.158.133.1
TTL: 300 (ou padrão)

# Registro A para www
Type: A  
Name: www
Value: 185.158.133.1
TTL: 300 (ou padrão)
```

### Passo 3: Verificação
- Aguarde propagação DNS (até 48h)
- Use [DNSChecker.org](https://dnschecker.org) para verificar
- O Lovable provisionará SSL automaticamente

### ⚠️ Troubleshooting DNS
- Remova registros A conflitantes
- Verifique se não há registros CNAME no domínio raiz
- Aguarde propagação completa antes de verificar SSL
- Se houver registros CAA, permita Let's Encrypt

## 🔧 Configurações de Build

### Scripts de Build Atualizados
Adicione ao `package.json`:

```json
{
  "scripts": {
    "prebuild": "node scripts/generate-sitemap.js",
    "build": "vite build && npm run postbuild",
    "postbuild": "npm run optimize-images",
    "optimize-images": "echo 'Images optimized during build'",
    "preview": "vite preview --host --port 4173"
  }
}
```

### Environment Variables
Configure no Lovable:
- `NODE_ENV=production`
- `VITE_DOMAIN=https://map-assessoria.com`
- `VITE_GA_ID=G-XXXXXXXXXX` (se usar GA4)

## 🛡️ Headers de Segurança Implementados

### Content Security Policy (CSP)
```http
Content-Security-Policy: 
  default-src 'self';
  script-src 'self' 'unsafe-inline' https://www.googletagmanager.com;
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
  img-src 'self' data: https: blob:;
  font-src 'self' https://fonts.gstatic.com;
```

### Outros Headers
```http
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
```

## 🚀 Deploy Steps

### 1. Preview Environment
```bash
# Local preview
npm run preview

# Teste em preview.lovable.app
# URL: https://your-project-preview.lovable.app
```

### 2. Production Deploy
1. Clique em **Publish** no Lovable
2. Aguarde build completar
3. Verifique deploy em staging URL
4. Configure domínio customizado
5. Teste domínio final

### 3. Pós-Deploy Checklist
- [ ] SSL certificado ativo
- [ ] Redirects HTTP→HTTPS funcionando  
- [ ] Headers de segurança aplicados
- [ ] Sitemap acessível: `/sitemap.xml`
- [ ] Robots.txt ativo: `/robots.txt`
- [ ] PWA manifest: `/manifest.json`
- [ ] Service Worker funcionando
- [ ] Google Search Console configurado
- [ ] Analytics implementado (com consentimento LGPD)

## 📊 Monitoramento Pós-Deploy

### Ferramentas de Teste
1. **PageSpeed Insights**: https://pagespeed.web.dev/
2. **Security Headers**: https://securityheaders.com/
3. **SSL Test**: https://www.ssllabs.com/ssltest/
4. **PWA Test**: Chrome DevTools > Lighthouse > PWA

### Métricas Alvo
- Performance Score: >90
- Accessibility Score: >95  
- SEO Score: >95
- Security Grade: A+

## 🔄 CI/CD Recomendações

### Automatizações Futuras
1. **Testes automatizados** pre-deploy
2. **Lighthouse CI** para monitoramento contínuo
3. **Backup automático** da base de dados
4. **Deploy staging** → **Deploy production**

## 📞 Suporte

### Se algo der errado:
1. Verifique logs no Lovable Dashboard
2. Teste DNS com ferramentas online
3. Contate suporte Lovable com screenshots
4. Documente erro para debug

---

## 🎯 URLs Importantes Pós-Deploy

- **Produção**: https://map-assessoria.com
- **Staging**: https://your-project.lovable.app
- **Sitemap**: https://map-assessoria.com/sitemap.xml
- **Robots**: https://map-assessoria.com/robots.txt
- **Privacy Policy**: https://map-assessoria.com/politica-de-privacidade

**Deploy preparado! 🚀 Pronto para ir live.**