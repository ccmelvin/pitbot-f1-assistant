// Mock responses for development when AWS services aren't configured

export const mockLexResponses: Record<string, string> = {
  'olá': 'Olá! Como posso ajudá-lo hoje?',
  'oi': 'Oi! Em que posso ser útil?',
  'bom dia': 'Bom dia! Como posso ajudá-lo?',
  'boa tarde': 'Boa tarde! Como posso ajudá-lo?',
  'boa noite': 'Boa noite! Como posso ajudá-lo?',
  'planos': 'Temos três planos disponíveis: Básico, Intermediário e Premium. Qual gostaria de conhecer?',
  'preços': 'Nossos preços variam conforme o plano escolhido. Posso explicar cada um deles.',
  'valores': 'Os valores dos nossos serviços são competitivos. Gostaria de saber sobre algum plano específico?',
  'cancelar': 'Entendo que deseja cancelar. Posso ajudá-lo a encontrar uma solução que atenda melhor suas necessidades?',
  'suporte': 'Estou aqui para ajudar! Qual problema você está enfrentando?',
  'reclamação': 'Lamento que tenha tido uma experiência ruim. Pode me contar o que aconteceu para que eu possa ajudar?',
  'problema': 'Sinto muito pelo inconveniente. Pode me explicar qual problema está enfrentando?',
  'ajuda': 'Claro! Posso ajudar com informações sobre planos, suporte técnico, cancelamentos e muito mais.',
  'obrigado': 'De nada! Fico feliz em ajudar. Há mais alguma coisa que posso fazer por você?',
  'obrigada': 'De nada! Fico feliz em ajudar. Há mais alguma coisa que posso fazer por você?',
  'tchau': 'Até logo! Foi um prazer ajudá-lo. Volte sempre que precisar!',
  'adeus': 'Até mais! Estarei aqui quando precisar de ajuda.',
  'como funciona': 'Nosso sistema é muito simples de usar. Posso explicar o funcionamento de alguma funcionalidade específica?',
  'informações': 'Posso fornecer informações sobre nossos serviços, planos e suporte. O que gostaria de saber?',
};

export function getMockResponse(message: string): string {
  const lowerMessage = message.toLowerCase().trim();
  
  // Procurar por palavras-chave na mensagem
  for (const [keyword, response] of Object.entries(mockLexResponses)) {
    if (lowerMessage.includes(keyword)) {
      return response;
    }
  }
  
  // Resposta padrão mais natural
  return 'Obrigado pela sua mensagem! Este é o modo de demonstração do chatbot. Para funcionalidade completa com IA, configure os serviços AWS Lex e Bedrock. Como posso ajudá-lo hoje?';
}

export function getMockBedrockResponse(prompt: string): string {
  const lowerPrompt = prompt.toLowerCase();
  
  // Respostas mais contextuais baseadas no prompt
  if (lowerPrompt.includes('plano') || lowerPrompt.includes('preço')) {
    return 'Oferecemos três planos principais: Básico (R$ 29,90/mês), Intermediário (R$ 59,90/mês) e Premium (R$ 99,90/mês). Cada plano inclui diferentes funcionalidades. Gostaria de saber mais detalhes sobre algum deles?';
  }
  
  if (lowerPrompt.includes('suporte') || lowerPrompt.includes('ajuda')) {
    return 'Nosso suporte está disponível 24/7 para ajudá-lo. Você pode entrar em contato conosco por chat, email ou telefone. Qual tipo de ajuda você precisa hoje?';
  }
  
  if (lowerPrompt.includes('cancelar') || lowerPrompt.includes('cancelamento')) {
    return 'Entendo sua preocupação. Antes de prosseguir com o cancelamento, gostaria de entender se há algo específico que podemos melhorar. Talvez possamos encontrar uma solução que atenda melhor às suas necessidades.';
  }
  
  if (lowerPrompt.includes('problema') || lowerPrompt.includes('reclamação')) {
    return 'Lamento muito pelo inconveniente. Sua satisfação é muito importante para nós. Pode me contar mais detalhes sobre o problema para que eu possa ajudá-lo da melhor forma possível?';
  }
  
  // Respostas gerais mais naturais
  const responses = [
    'Entendo sua solicitação. Como assistente virtual, estou aqui para ajudá-lo com informações sobre nossos serviços, planos e suporte técnico. Em que posso ser útil?',
    'Obrigado por entrar em contato! Sou seu assistente virtual e posso ajudá-lo com diversas questões. Pode me contar mais sobre o que precisa?',
    'Fico feliz em poder ajudá-lo hoje! Tenho informações sobre nossos produtos, serviços e posso esclarecer suas dúvidas. O que gostaria de saber?',
    'Seja bem-vindo! Como seu assistente virtual, posso fornecer informações detalhadas sobre nossos serviços. Como posso ajudá-lo hoje?',
  ];
  
  return responses[Math.floor(Math.random() * responses.length)];
}

export function shouldUseMockMode(): boolean {
  // Verificar se o modo mock está explicitamente habilitado
  if (process.env.USE_MOCK_MODE === 'true') {
    return true;
  }
  
  // Se USE_MOCK_MODE está explicitamente false, não usar mock mesmo sem Lex
  if (process.env.USE_MOCK_MODE === 'false') {
    return false;
  }
  
  // Usar modo mock se as credenciais AWS não estiverem configuradas adequadamente
  const hasProfile = process.env.AWS_PROFILE;
  const hasCredentials = process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY;
  
  // Se não tem nem profile nem credenciais, usar mock
  return (!hasProfile && !hasCredentials);
}
