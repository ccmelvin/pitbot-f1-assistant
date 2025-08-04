import { NextRequest, NextResponse } from 'next/server';
import { sendMessageToLex, shouldUseBedrockForIntent } from '@/lib/lex';
import { invokeBedrockModel } from '@/lib/bedrock';
import { getMockResponse, getMockBedrockResponse, shouldUseMockMode } from '@/lib/mock';

export async function POST(request: NextRequest) {
  try {
    const { message, sessionId } = await request.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Mensagem é obrigatória' },
        { status: 400 }
      );
    }

    // Verificar se deve usar modo mock
    if (shouldUseMockMode()) {
      console.log('🔧 Usando modo mock - Configure as credenciais AWS para funcionalidade completa');
      
      // Simular delay de resposta
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockResponse = getMockResponse(message);
      
      return NextResponse.json({
        response: mockResponse,
        intent: 'MockIntent',
        sessionId: sessionId || 'mock-session',
        mode: 'mock'
      });
    }

    console.log('🏎️ Usando F1 Assistant - Processando pergunta sobre Fórmula 1');

    // Tentar usar Lex primeiro, mas se falhar, usar Bedrock diretamente
    let intentName = 'F1GeneralIntent';
    let shouldUseBedrock = true;

    try {
      // Primeiro, tentar enviar para o Lex para análise de intenção
      const lexResponse = await sendMessageToLex(message, sessionId);
      intentName = lexResponse.sessionState?.intent?.name || 'F1GeneralIntent';
      shouldUseBedrock = shouldUseBedrockForIntent(intentName);
      console.log('✅ Lex funcionou - Intent detectada:', intentName);
    } catch (lexError) {
      console.log('⚠️ Lex não disponível, usando F1 Bedrock diretamente:', lexError);
      // Se Lex falhar, usar Bedrock diretamente
      shouldUseBedrock = true;
    }

    let finalResponse = '';

    if (shouldUseBedrock) {
      // Usar Bedrock para gerar uma resposta especializada em F1
      try {
        // O prompt já está otimizado para F1 no sistema, então passamos a pergunta diretamente
        const f1Prompt = message;

        console.log('🏁 Invocando F1 Assistant via Claude 3.7 Sonnet (Inference Profile)...');
        finalResponse = await invokeBedrockModel({
          prompt: f1Prompt,
          maxTokens: 300, // Reduced for shorter responses
          temperature: 0.7,
        });
        console.log('✅ F1 Assistant respondeu com sucesso');
      } catch (bedrockError) {
        console.error('❌ Erro no F1 Bedrock:', bedrockError);
        // Fallback para resposta genérica sobre F1
        finalResponse = 'Desculpe, tivemos um problema técnico no nosso sistema F1. Como um safety car na pista, estamos trabalhando para resolver rapidamente! Tente novamente em alguns instantes. 🏎️🔧';
      }
    } else {
      // Usar resposta direta do Lex (se disponível)
      finalResponse = 'Não entendi sua pergunta sobre F1. Pode reformular? Estou aqui para falar sobre pilotos, equipes, corridas e tudo sobre Fórmula 1! 🏁';
    }

    return NextResponse.json({
      response: finalResponse,
      intent: intentName,
      sessionId,
      mode: 'f1-production'
    });

  } catch (error) {
    console.error('❌ Erro na API do F1 Assistant:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
