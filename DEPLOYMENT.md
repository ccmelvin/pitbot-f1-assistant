# Guia de Deploy - Chatbot Português

Este guia mostra como fazer o deploy do chatbot em diferentes plataformas.

## 🚀 Deploy na Vercel (Recomendado)

### Pré-requisitos
- Conta na Vercel
- Repositório no GitHub
- Credenciais AWS configuradas

### Passos

1. **Conecte seu repositório à Vercel**
   ```bash
   npm install -g vercel
   vercel login
   vercel
   ```

2. **Configure as variáveis de ambiente na Vercel**
   - Acesse o dashboard da Vercel
   - Vá em Settings > Environment Variables
   - Adicione todas as variáveis do `.env.local`:
     - `AWS_REGION`
     - `AWS_ACCESS_KEY_ID`
     - `AWS_SECRET_ACCESS_KEY`
     - `BEDROCK_MODEL_ID`
     - `BEDROCK_REGION`
     - `LEX_BOT_ID`
     - `LEX_BOT_ALIAS_ID`
     - `LEX_LOCALE_ID`
     - `LEX_SESSION_ID`

3. **Deploy automático**
   - Faça push para o branch main
   - A Vercel fará o deploy automaticamente

## 🐳 Deploy com Docker

### Dockerfile
```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

### Docker Compose
```yaml
version: '3.8'
services:
  chatbot:
    build: .
    ports:
      - "3000:3000"
    environment:
      - AWS_REGION=${AWS_REGION}
      - AWS_ACCESS_KEY_ID=${AWS_ACCESS_KEY_ID}
      - AWS_SECRET_ACCESS_KEY=${AWS_SECRET_ACCESS_KEY}
      - BEDROCK_MODEL_ID=${BEDROCK_MODEL_ID}
      - BEDROCK_REGION=${BEDROCK_REGION}
      - LEX_BOT_ID=${LEX_BOT_ID}
      - LEX_BOT_ALIAS_ID=${LEX_BOT_ALIAS_ID}
      - LEX_LOCALE_ID=${LEX_LOCALE_ID}
      - LEX_SESSION_ID=${LEX_SESSION_ID}
    env_file:
      - .env.local
```

### Comandos Docker
```bash
# Build da imagem
docker build -t chatbot-portugues .

# Executar container
docker run -p 3000:3000 --env-file .env.local chatbot-portugues

# Com Docker Compose
docker-compose up -d
```

## ☁️ Deploy na AWS (EC2 + Application Load Balancer)

### 1. Configurar EC2

```bash
# Conectar à instância EC2
ssh -i your-key.pem ec2-user@your-ec2-ip

# Instalar Node.js
curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
sudo yum install -y nodejs

# Instalar PM2 para gerenciamento de processos
sudo npm install -g pm2

# Clonar o repositório
git clone your-repository-url
cd chatbot-portugues-bedrock

# Instalar dependências
npm install

# Configurar variáveis de ambiente
cp .env.local.example .env.local
# Editar .env.local com suas credenciais

# Build da aplicação
npm run build

# Iniciar com PM2
pm2 start npm --name "chatbot" -- start
pm2 startup
pm2 save
```

### 2. Configurar Application Load Balancer

1. Crie um Application Load Balancer
2. Configure o Target Group apontando para a porta 3000
3. Configure o Security Group para permitir tráfego HTTP/HTTPS
4. Adicione um certificado SSL via AWS Certificate Manager

### 3. Configurar Route 53 (Opcional)

1. Crie um registro A apontando para o ALB
2. Configure o domínio personalizado

## 🌐 Deploy na Netlify

### Configuração

1. **Conecte o repositório**
   - Faça login na Netlify
   - Conecte seu repositório GitHub

2. **Configure o build**
   ```toml
   # netlify.toml
   [build]
     command = "npm run build"
     publish = ".next"

   [build.environment]
     NODE_VERSION = "18"

   [[redirects]]
     from = "/api/*"
     to = "/.netlify/functions/:splat"
     status = 200
   ```

3. **Configure as variáveis de ambiente**
   - Vá em Site Settings > Environment Variables
   - Adicione todas as variáveis necessárias

## 🔧 Configurações de Produção

### Next.js Config
```javascript
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone', // Para Docker
  experimental: {
    serverComponentsExternalPackages: ['@aws-sdk']
  },
  env: {
    CUSTOM_KEY: process.env.CUSTOM_KEY,
  },
}

module.exports = nextConfig
```

### Otimizações de Performance

1. **Habilitar compressão**
   ```javascript
   // next.config.js
   const nextConfig = {
     compress: true,
     poweredByHeader: false,
   }
   ```

2. **Configurar cache**
   ```javascript
   // Configurar cache headers nas API routes
   res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate')
   ```

## 🔒 Segurança em Produção

### 1. Variáveis de Ambiente
- Nunca commite credenciais no código
- Use serviços de gerenciamento de secrets (AWS Secrets Manager)
- Rotacione credenciais regularmente

### 2. HTTPS
- Sempre use HTTPS em produção
- Configure certificados SSL válidos
- Use HSTS headers

### 3. Rate Limiting
```javascript
// Implementar rate limiting nas API routes
import rateLimit from 'express-rate-limit'

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100 // máximo 100 requests por IP
})
```

## 📊 Monitoramento

### 1. Logs
```javascript
// Configurar logging estruturado
import winston from 'winston'

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
})
```

### 2. Métricas AWS
- Configure CloudWatch para monitorar uso do Lex e Bedrock
- Configure alertas para erros e uso excessivo
- Monitore latência das APIs

### 3. Health Checks
```javascript
// pages/api/health.js
export default function handler(req, res) {
  res.status(200).json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    version: process.env.npm_package_version 
  })
}
```

## 🚨 Troubleshooting

### Problemas Comuns

1. **Erro de credenciais AWS**
   - Verifique se as variáveis de ambiente estão corretas
   - Confirme se o usuário IAM tem as permissões necessárias

2. **Timeout nas requisições**
   - Aumente o timeout das funções serverless
   - Otimize as chamadas para AWS

3. **Erro de CORS**
   ```javascript
   // Configurar CORS nas API routes
   res.setHeader('Access-Control-Allow-Origin', '*')
   res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS')
   ```

### Logs Úteis
```bash
# Vercel
vercel logs

# Docker
docker logs container-name

# PM2
pm2 logs chatbot
```

## 📈 Escalabilidade

### 1. Horizontal Scaling
- Use múltiplas instâncias EC2 com Load Balancer
- Configure Auto Scaling Groups
- Use containers com Kubernetes

### 2. Caching
- Implemente Redis para cache de sessões
- Use CDN para assets estáticos
- Cache respostas frequentes do Bedrock

### 3. Database
- Se necessário, adicione RDS para persistência
- Use DynamoDB para dados de sessão
- Implemente backup e recovery

Este guia cobre os principais cenários de deploy. Escolha a opção que melhor se adequa às suas necessidades e orçamento.
