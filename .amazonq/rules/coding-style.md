# Regras de Estilo de Código - Chatbot Português

## Nomenclatura Consistente

**Descrição**: Use nomes claros e descritivos para intents, slots e funções Lambda  
**Aplica-se a**: Todo o código  
**Severidade**: Média

### Padrões:
- Nomes de funções Lambda DEVEM usar camelCase e incluir propósito
  - Exemplo: `generateBedrockResponse`
- Nomes de intents no Lex DEVEM usar kebab-case
  - Exemplo: `consulta-planos`

## Idioma Obrigatório

**Descrição**: As mensagens e prompts devem estar em português (pt-BR)  
**Aplica-se a**: Intents do Lex  
**Severidade**: Alta

### Padrões:
- Utterances e frases de exemplo DEVEM estar em português
- Usar acentuação correta e gramática brasileira

## Nomenclatura de Intents Brasileiras

**Descrição**: Nomes de intenções devem refletir contexto brasileiro  
**Aplica-se a**: Intents do Lex  
**Severidade**: Média

### Padrões:
- Use nomes que brasileiros reconheçam facilmente
- Exemplos recomendados:
  - `ConsultarPlanos`
  - `SolicitarSuporte` 
  - `ReclamarServico`
- Evite traduções literais do inglês
- Considere variações regionais brasileiras

## Mensagens de Erro em Português

**Descrição**: Mensagens de erro devem ser claras em português  
**Aplica-se a**: Todo o código  
**Severidade**: Alta

### Padrões:
- Evite jargões técnicos em mensagens para usuários
- Use linguagem cordial e brasileira
- Exemplo: "Ops! Algo deu errado. Tente novamente em alguns instantes."
- Ofereça alternativas quando possível
- Mantenha tom amigável e profissional
