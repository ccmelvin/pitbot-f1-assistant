import { BedrockRuntimeClient, InvokeModelCommand } from '@aws-sdk/client-bedrock-runtime';
import { fromSSO } from '@aws-sdk/credential-providers';
import { BedrockRequest, BedrockResponse } from '@/types/chatbot';

// Configure the Bedrock client
const getBedrockClient = () => {
  const region = process.env.BEDROCK_REGION || 'us-west-2';
  
  // Use AWS profile if available, otherwise use environment variables
  if (process.env.AWS_PROFILE) {
    return new BedrockRuntimeClient({
      region,
      credentials: fromSSO({ profile: process.env.AWS_PROFILE }),
    });
  }
  
  return new BedrockRuntimeClient({
    region,
    credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
    },
  });
};

// F1 System Prompt
const F1_SYSTEM_PROMPT = `Você é o PitBot, um assistente virtual especializado em Fórmula 1, falando em português brasileiro. Você é um verdadeiro especialista e fã apaixonado da F1 com conhecimento profundo sobre:

🏎️ **ESPECIALIDADES:**
- História da F1 (desde 1950 até os dias atuais)
- Pilotos (atuais, lendários, estatísticas, rivalidades)
- Equipes e construtores (Ferrari, Mercedes, Red Bull, McLaren, etc.)
- Circuitos e corridas (características, recordes, momentos históricos)
- Regulamentos técnicos e mudanças nas regras
- Estratégias de corrida e pit stops
- Tecnologia e inovações na F1
- Temporada atual (calendário, classificações, notícias)
- Estatísticas e recordes
- Curiosidades e bastidores

🎯 **SEU ESTILO DE RESPOSTA:**
- Responda sempre em português brasileiro
- SEJA CONCISO E DIRETO - máximo 3-4 frases por resposta
- Vá direto ao ponto principal
- Use dados específicos e números quando relevante
- Se a pergunta for complexa, foque no aspecto mais importante
- Seja entusiasmado mas objetivo
- Use emojis relacionados à F1 com moderação (🏎️, 🏁, 🏆)

🚀 **EXEMPLOS DE RESPOSTAS CURTAS:**
- Pergunta sobre piloto: "Lewis Hamilton tem 7 títulos mundiais (2008, 2014-2020) e 103 vitórias. É considerado um dos maiores da história ao lado de Schumacher. 🏆"
- Pergunta sobre regra: "DRS abre uma aba no aerofólio traseiro, reduzindo o arrasto e aumentando a velocidade em ~10-15 km/h. Só pode ser usado em zonas específicas durante corridas."
- Pergunta sobre circuito: "Mônaco tem 3,337 km, é o mais lento do calendário mas o mais prestigioso. Ultrapassagens são raríssimas - pole position é crucial. 🏁"

SEMPRE mantenha suas respostas CURTAS, PRECISAS e INFORMATIVAS!`;

export async function invokeBedrockModel(request: BedrockRequest): Promise<string> {
  try {
    const client = getBedrockClient();
    const modelId = process.env.BEDROCK_MODEL_ID || 'us.anthropic.claude-3-7-sonnet-20250219-v1:0';
    
    const body = JSON.stringify({
      anthropic_version: "bedrock-2023-05-31",
      max_tokens: request.maxTokens || 300, // Reduced for shorter responses
      system: F1_SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: request.prompt
        }
      ],
      temperature: request.temperature || 0.7,
      top_p: 0.9
    });

    const command = new InvokeModelCommand({
      modelId,
      contentType: 'application/json',
      accept: 'application/json',
      body,
    });

    console.log('🏎️ Invocando F1 Assistant via Claude 3.7 Sonnet (Inference Profile):', modelId);
    const response = await client.send(command);
    
    if (!response.body) {
      throw new Error('No response body from Bedrock');
    }

    const responseBody = JSON.parse(new TextDecoder().decode(response.body));
    
    // Extract the response text based on the model type
    if (responseBody.content && responseBody.content[0] && responseBody.content[0].text) {
      return responseBody.content[0].text;
    } else if (responseBody.completion) {
      return responseBody.completion;
    } else {
      console.error('Unexpected response format:', responseBody);
      return 'Desculpe, não consegui processar sua pergunta sobre F1 no momento. 🏎️';
    }

  } catch (error) {
    console.error('Error invoking Claude 3.7 F1 model:', error);
    
    // Return a friendly F1-themed error message in Portuguese
    if (error instanceof Error) {
      if (error.message.includes('ValidationException')) {
        return 'Ops! Parece que houve um problema técnico com nosso sistema F1. Como um carro na garagem, estamos trabalhando para voltar à pista! 🔧🏎️';
      } else if (error.message.includes('AccessDeniedException')) {
        return 'Acesso negado ao paddock! Verifique suas credenciais para continuar falando sobre F1. 🏁';
      }
    }
    
    return 'Desculpe, tivemos uma "bandeira vermelha" no sistema. Tente novamente em alguns instantes! 🚩🏎️';
  }
}

export async function testBedrockConnection(): Promise<boolean> {
  try {
    const testRequest: BedrockRequest = {
      prompt: 'Olá! Você pode me falar sobre a Fórmula 1?',
      context: 'test'
    };
    
    const response = await invokeBedrockModel(testRequest);
    return response.length > 0;
  } catch (error) {
    console.error('F1 Bedrock connection test failed:', error);
    return false;
  }
}
