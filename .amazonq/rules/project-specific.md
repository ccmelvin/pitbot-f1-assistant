# Regras Específicas do Projeto - Chatbot Português

## Idioma Português Brasileiro

**Descrição**: Garantir que todo conteúdo seja em português brasileiro (pt-BR)  
**Aplica-se a**: Componentes frontend  
**Severidade**: Alta

### Padrões:
- Todo texto da UI deve estar em português com acentos corretos
- Mensagens de erro devem ser amigáveis em português
- Usar convenções do português brasileiro
- Exemplo: "Olá! Como posso ajudá-lo hoje?"
- Evitar estrangeirismos desnecessários
- Usar formatação brasileira para datas, números e moeda (R$)

## Fluxo do Chatbot

**Descrição**: Manter fluxo adequado de conversa para usuários brasileiros  
**Aplica-se a**: API de chat  
**Severidade**: Alta

### Padrões:
- Sempre processar através do Lex primeiro para detecção de intenções
- Usar Bedrock para geração de linguagem natural em pt-BR
- Manter contexto da conversa entre mensagens
- Tratar cenários de fallback com cortesia brasileira
- Reconhecer expressões e gírias brasileiras comuns

## Conformidade com LGPD

**Descrição**: Garantir conformidade com a Lei Geral de Proteção de Dados  
**Aplica-se a**: Todo o projeto  
**Severidade**: Alta

### Padrões:
- Anonimizar dados pessoais em logs
- Não armazenar CPF, RG ou dados sensíveis sem consentimento
- Implementar mecanismos de exclusão de dados
- Informar sobre coleta e uso de dados
- Usar IDs anônimos para rastreamento

## Contexto Cultural Brasileiro

**Descrição**: Adaptar respostas para contexto cultural brasileiro  
**Aplica-se a**: Prompts do Bedrock  
**Severidade**: Média

### Padrões:
- Usar referências culturais brasileiras quando apropriado
- Considerar fuso horário brasileiro (UTC-3)
- Adaptar exemplos para realidade brasileira
- Usar moeda brasileira (Real - R$) em exemplos financeiros
- Reconhecer feriados e datas importantes do Brasil

## Estrutura de Componentes

**Descrição**: Seguir convenções do Next.js 14 App Router  
**Aplica-se a**: Componentes TypeScript  
**Severidade**: Média

### Padrões:
- Usar diretiva 'use client' para componentes cliente
- Implementar estados de carregamento adequados
- Tratar operações assíncronas com Suspense
- Usar interfaces TypeScript de types/chatbot.ts
- Comentários de código podem ser em inglês para clareza técnica
