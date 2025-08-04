# Chatbot Português - Amazon Bedrock

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![AWS](https://img.shields.io/badge/AWS-Bedrock-FF9900?style=flat-square&logo=amazon-aws)](https://aws.amazon.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)
[![Portuguese](https://img.shields.io/badge/Language-Português_BR-green?style=flat-square&logo=brazil)]()

Um chatbot inteligente em português que utiliza a IA generativa do Amazon Bedrock para oferecer respostas naturais e contextuais.

## 🚀 Tecnologias Utilizadas

- **Next.js 14** - Framework React para aplicações web
- **TypeScript** - Tipagem estática para JavaScript
- **Tailwind CSS 4** - Framework CSS utilitário
- **Amazon Bedrock** - Serviço de IA generativa para respostas naturais
- **AWS SDK** - Integração com serviços AWS
- **Lucide React** - Ícones para a interface

## 🏗️ Arquitetura da Solução

```
Usuário → Next.js Frontend → API Route → Amazon Bedrock → Resposta
```

1. **Frontend (Next.js)**: Interface do chatbot com React e Tailwind CSS
2. **API Route**: Endpoint Next.js que gerencia as requisições
3. **Amazon Bedrock**: Gera respostas naturais usando modelos como Claude
4. **Resposta**: Retorna ao usuário uma resposta contextual em português

## 🛠️ Configuração do Projeto

### Pré-requisitos

- Node.js 18+ instalado
- Conta AWS com acesso ao Bedrock
- Credenciais AWS configuradas

### Instalação

1. Clone o repositório:
```bash
git clone <repository-url>
cd chatbot-portugues-bedrock
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.local.example .env.local
```

4. Edite o arquivo `.env.local` com suas credenciais AWS:
```env
# AWS Configuration
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_access_key_here
AWS_SECRET_ACCESS_KEY=your_secret_key_here

# Amazon Bedrock Configuration
BEDROCK_MODEL_ID=anthropic.claude-3-sonnet-20240229-v1:0
BEDROCK_REGION=us-east-1
```

### Configuração do Amazon Bedrock

1. Acesse o console do Amazon Bedrock
2. Solicite acesso aos modelos (Claude, Mistral, etc.)
3. Aguarde a aprovação (pode levar algumas horas)
4. Configure as permissões IAM necessárias

## 🚀 Executando o Projeto

### Desenvolvimento
```bash
npm run dev
```

### Build para Produção
```bash
npm run build
npm start
```

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── api/chat/          # API route para o chatbot
│   ├── globals.css        # Estilos globais
│   ├── layout.tsx         # Layout principal
│   └── page.tsx           # Página inicial
├── components/
│   └── Chatbot.tsx        # Componente principal do chatbot
├── lib/
│   ├── bedrock.ts         # Utilitários do Amazon Bedrock
│   └── lex.ts             # Utilitários do Amazon Lex
└── types/
    └── chatbot.ts         # Definições de tipos TypeScript
```

## 🔧 Funcionalidades

- ✅ Interface de chat responsiva
- ✅ Respostas naturais com Amazon Bedrock
- ✅ Suporte completo ao português brasileiro
- ✅ Indicador de digitação
- ✅ Histórico de mensagens
- ✅ Tratamento de erros
- ✅ Design moderno com Tailwind CSS

## 🎯 Casos de Uso

- **Atendimento ao Cliente**: Automatize respostas para dúvidas frequentes
- **Suporte Técnico**: Forneça soluções para problemas comuns
- **Vendas**: Apresente produtos e serviços
- **FAQ Inteligente**: Responda perguntas de forma natural
- **Triagem de Solicitações**: Direcione usuários para o setor correto

## 🔒 Segurança

- Credenciais AWS armazenadas em variáveis de ambiente
- Validação de entrada nas API routes
- Tratamento seguro de erros
- Políticas IAM com menor privilégio necessário

## 📊 Monitoramento

- Logs detalhados para debugging
- Métricas de uso do Bedrock
- Tratamento de erros com fallbacks

## 🤝 Contribuindo

Contribuições são bem-vindas! Para manter a qualidade do projeto, siga estas diretrizes:

### 📋 Reportando Issues

Use nossos templates de issues para reportar problemas ou sugerir melhorias:

- 🐛 **[Bug Report](.github/ISSUE_TEMPLATE/bug_report.md)** - Para reportar problemas
- ✨ **[Feature Request](.github/ISSUE_TEMPLATE/feature_request.md)** - Para sugerir funcionalidades
- ❓ **[Question](.github/ISSUE_TEMPLATE/question.md)** - Para fazer perguntas
- 📚 **[Documentation](.github/ISSUE_TEMPLATE/documentation.md)** - Para melhorias na documentação

### 🔄 Processo de Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'feat: add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

### 📝 Padrões de Commit

Use [Conventional Commits](https://www.conventionalcommits.org/):
- `feat:` - Nova funcionalidade
- `fix:` - Correção de bug
- `docs:` - Mudanças na documentação
- `style:` - Formatação, sem mudança de código
- `refactor:` - Refatoração de código
- `test:` - Adição ou correção de testes

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 🆘 Suporte

Se você encontrar algum problema ou tiver dúvidas:

1. **Verifique a documentação**: Consulte este README e a documentação dos serviços AWS
2. **Issues existentes**: Procure por problemas similares nas [issues abertas](https://github.com/ccmelvin/chatbot-portugues-bedrock/issues)
3. **Crie uma issue**: Use nossos [templates de issues](.github/ISSUE_TEMPLATE/) para reportar problemas
4. **Discussões**: Participe das [discussões da comunidade](https://github.com/ccmelvin/chatbot-portugues-bedrock/discussions)

### 🔍 Troubleshooting Rápido

- Verifique se todas as variáveis de ambiente estão configuradas
- Confirme se tem acesso aos serviços AWS necessários
- Consulte os logs do console para erros específicos
- Teste as credenciais AWS com AWS CLI

## 📚 Recursos Adicionais

- [Documentação do Amazon Bedrock](https://docs.aws.amazon.com/bedrock/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
