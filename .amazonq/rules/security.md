# Regras de Segurança - Chatbot Português

## Gerenciamento de Credenciais

**Descrição**: Nunca expor credenciais AWS no código  
**Aplica-se a**: Todo o código  
**Severidade**: Alta

### Padrões:
- Usar variáveis de ambiente para todas as credenciais AWS
- Nunca fazer commit de arquivos .env para controle de versão
- Usar roles IAM em ambientes de produção
- Rotacionar credenciais regularmente

## Validação de Entrada

**Descrição**: Validar todas as entradas do usuário antes do processamento  
**Aplica-se a**: Rotas da API  
**Severidade**: Alta

### Padrões:
- Sanitizar mensagens do usuário antes de enviar para serviços AWS
- Validar comprimento e conteúdo das mensagens
- Implementar rate limiting para endpoints da API
- Registrar atividades suspeitas em logs

## Tratamento de Erros

**Descrição**: Tratar erros sem expor informações sensíveis  
**Aplica-se a**: Todo o código  
**Severidade**: Média

### Padrões:
- Retornar mensagens de erro genéricas para usuários
- Registrar erros detalhados apenas no servidor
- Nunca expor detalhes de erros AWS para o frontend
- Implementar respostas de fallback adequadas

## Conformidade LGPD

**Descrição**: Garantir proteção de dados pessoais conforme LGPD  
**Aplica-se a**: Todo o projeto  
**Severidade**: Alta

### Padrões:
- Anonimizar dados pessoais em logs e armazenamento
- Implementar consentimento explícito para coleta de dados
- Permitir exclusão de dados do usuário
- Criptografar dados sensíveis em trânsito e em repouso
- Documentar tratamento de dados pessoais
