#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🚀 Configurando o projeto Chatbot Português...\n');

// Verificar se o arquivo .env.local existe
const envPath = path.join(process.cwd(), '.env.local');
const envExamplePath = path.join(process.cwd(), '.env.local.example');

if (!fs.existsSync(envPath)) {
  if (fs.existsSync(envExamplePath)) {
    fs.copyFileSync(envExamplePath, envPath);
    console.log('✅ Arquivo .env.local criado a partir do exemplo');
    console.log('⚠️  IMPORTANTE: Configure suas credenciais AWS no arquivo .env.local\n');
  } else {
    console.log('❌ Arquivo .env.local.example não encontrado');
  }
} else {
  console.log('✅ Arquivo .env.local já existe\n');
}

// Verificar se as dependências estão instaladas
const nodeModulesPath = path.join(process.cwd(), 'node_modules');
if (!fs.existsSync(nodeModulesPath)) {
  console.log('📦 Instalando dependências...');
  const { execSync } = require('child_process');
  try {
    execSync('npm install', { stdio: 'inherit' });
    console.log('✅ Dependências instaladas com sucesso\n');
  } catch (error) {
    console.log('❌ Erro ao instalar dependências:', error.message);
    process.exit(1);
  }
} else {
  console.log('✅ Dependências já instaladas\n');
}

console.log('📋 Próximos passos:');
console.log('1. Configure suas credenciais AWS no arquivo .env.local');
console.log('2. Configure um bot no Amazon Lex em português (pt-BR)');
console.log('3. Solicite acesso aos modelos do Amazon Bedrock');
console.log('4. Execute "npm run dev" para iniciar o servidor de desenvolvimento');
console.log('\n📚 Consulte o README.md para instruções detalhadas');
console.log('\n🎉 Setup concluído! Bom desenvolvimento!');
