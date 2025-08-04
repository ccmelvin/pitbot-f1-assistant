import { LexRuntimeV2Client, RecognizeTextCommand } from '@aws-sdk/client-lex-runtime-v2';
import { LexResponse } from '@/types/chatbot';

const client = new LexRuntimeV2Client({
  region: process.env.AWS_REGION || 'us-east-1',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
});

export async function sendMessageToLex(
  message: string,
  sessionId: string = 'default-session'
): Promise<LexResponse> {
  try {
    const command = new RecognizeTextCommand({
      botId: process.env.LEX_BOT_ID!,
      botAliasId: process.env.LEX_BOT_ALIAS_ID!,
      localeId: process.env.LEX_LOCALE_ID || 'pt_BR',
      sessionId,
      text: message,
    });

    const response = await client.send(command);
    
    return {
      messages: response.messages?.map(msg => ({
        content: msg.content || '',
        contentType: msg.contentType || 'PlainText'
      })),
      sessionState: {
        intent: {
          name: response.sessionState?.intent?.name || '',
          state: response.sessionState?.intent?.state || ''
        }
      }
    };
  } catch (error) {
    console.error('Erro ao enviar mensagem para o Lex:', error);
    throw new Error('Falha na comunicação com o chatbot');
  }
}

export function shouldUseBedrockForIntent(intentName: string): boolean {
  // Intents que devem usar Bedrock para respostas mais naturais
  const bedrockIntents = [
    'DuvidasGerais',
    'InformacoesPlanos',
    'Suporte',
    'Reclamacao',
    'FallbackIntent'
  ];
  
  return bedrockIntents.includes(intentName);
}
