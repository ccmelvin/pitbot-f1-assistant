# Regras de Integração AWS - Chatbot Português

## Uso do AWS SDK

**Descrição**: Usar AWS SDK v3 com tratamento adequado de erros  
**Aplica-se a**: Código TypeScript com AWS  
**Severidade**: Alta

### Padrões:
- Sempre usar sintaxe do AWS SDK v3 com imports modulares
- Envolver chamadas AWS em blocos try-catch
- Usar variáveis de ambiente para configuração
- Exemplo: `import { LexRuntimeV2Client } from "@aws-sdk/client-lex-runtime-v2"`

## Otimização do Bedrock

**Descrição**: Otimizar chamadas da API do Amazon Bedrock para custo e performance  
**Aplica-se a**: API do Bedrock  
**Severidade**: Média

### Padrões:
- Definir limites apropriados de max_tokens
- Usar respostas em streaming quando possível
- Implementar cache para consultas repetidas
- Monitorar uso de tokens nos logs

## Configuração do Lex

**Descrição**: Garantir configuração adequada do Amazon Lex para português  
**Aplica-se a**: Configuração do Lex  
**Severidade**: Alta

### Padrões:
- Sempre usar locale pt_BR
- Incluir gerenciamento adequado de sessão
- Tratar falhas de reconhecimento de intenção graciosamente
- Registrar resultados de detecção de intenção para debugging

## Políticas IAM Restritivas

**Descrição**: Aplicar princípio do menor privilégio em políticas IAM  
**Aplica-se a**: Configurações IAM  
**Severidade**: Alta

### Padrões:
- Evitar uso de wildcards (*) em políticas
- Especificar ARNs de recursos exatos
- Limitar ações apenas ao necessário
- Revisar permissões regularmente

## Monitoramento e Logs

**Descrição**: Implementar logging adequado para debugging e auditoria  
**Aplica-se a**: Todo código AWS  
**Severidade**: Média

### Padrões:
- Registrar todas as chamadas de API AWS
- Incluir IDs de sessão para rastreamento
- Anonimizar dados pessoais em logs
- Usar níveis de log apropriados (INFO, WARN, ERROR)
