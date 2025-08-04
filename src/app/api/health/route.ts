import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Verificar se as variáveis de ambiente essenciais estão configuradas
    const requiredEnvVars = [
      'AWS_REGION',
      'AWS_ACCESS_KEY_ID',
      'AWS_SECRET_ACCESS_KEY',
      'LEX_BOT_ID',
      'LEX_BOT_ALIAS_ID'
    ];

    const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);

    return NextResponse.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      version: '1.0.0',
      environment: process.env.NODE_ENV || 'development',
      services: {
        lex: {
          configured: !!process.env.LEX_BOT_ID,
          region: process.env.AWS_REGION,
          locale: process.env.LEX_LOCALE_ID || 'pt_BR'
        },
        bedrock: {
          configured: !!process.env.BEDROCK_MODEL_ID,
          model: process.env.BEDROCK_MODEL_ID || 'anthropic.claude-3-sonnet-20240229-v1:0',
          region: process.env.BEDROCK_REGION || 'us-east-1'
        }
      },
      configuration: {
        missingEnvironmentVariables: missingVars,
        isReady: missingVars.length === 0
      }
    });
  } catch (error) {
    return NextResponse.json(
      { 
        status: 'error', 
        message: 'Health check failed',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
