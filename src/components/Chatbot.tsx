'use client';

import { ChatbotConfig, Message } from '@/types/chatbot';
import { Bot, Loader2, Send, User, Zap } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';

interface ChatbotProps {
  config?: Partial<ChatbotConfig>;
}

const defaultConfig: ChatbotConfig = {
  botName: 'PitBot',
  welcomeMessage: 'Olá! Sou o PitBot, seu copiloto inteligente no mundo da Fórmula 1! 🏁 Pergunte sobre pilotos, equipes, corridas, história da F1 e muito mais!',
  placeholderText: 'Pergunte sobre F1...',
  maxMessages: 100,
  enableTypingIndicator: true,
};

export default function Chatbot({ config = {} }: ChatbotProps) {
  const finalConfig = { ...defaultConfig, ...config };
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: finalConfig.welcomeMessage,
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue.trim(),
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage.content,
          sessionId: 'default-session',
        }),
      });

      if (!response.ok) {
        throw new Error('Falha na comunicação com o servidor');
      }

      const data = await response.json();

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: data.response || 'Desculpe, não consegui processar sua mensagem.',
        sender: 'bot',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Erro ao enviar mensagem:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: 'Desculpe, ocorreu um erro. Tente novamente.',
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="flex flex-col h-[700px] w-full max-w-lg mx-auto bg-gradient-to-b from-gray-900 to-black rounded-2xl shadow-2xl border border-red-500/20 backdrop-blur-sm overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 via-red-500 to-red-600 p-6 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-red-600/50 to-red-400/50">
          <div className="absolute top-2 left-4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
          <div className="absolute bottom-3 right-6 w-0.5 h-0.5 bg-white/40 rounded-full animate-pulse delay-1000"></div>
        </div>
        
        <div className="relative flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl border border-white/30">
              <span className="text-2xl">🏎️</span>
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">{finalConfig.botName}</h4>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-white/80 text-sm">Online</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full border border-white/20">
            <Zap className="w-4 h-4 text-yellow-400" />
            <span className="text-white text-xs font-semibold">Claude 3.7</span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gradient-to-b from-gray-900/50 to-black/80 backdrop-blur-sm">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`flex items-start space-x-3 max-w-[85%] ${
                message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-lg ${
                  message.sender === 'user' 
                    ? 'bg-gradient-to-br from-red-500 to-red-600 border-2 border-red-400/50' 
                    : 'bg-gradient-to-br from-gray-700 to-gray-800 border-2 border-gray-600/50'
                }`}
              >
                {message.sender === 'user' ? (
                  <User className="w-5 h-5 text-white" />
                ) : (
                  <span className="text-lg">🏁</span>
                )}
              </div>
              
              <div className="flex flex-col">
                <div
                  className={`px-5 py-3 rounded-2xl shadow-lg backdrop-blur-sm border ${
                    message.sender === 'user'
                      ? 'bg-gradient-to-br from-red-500 to-red-600 text-white border-red-400/30'
                      : 'bg-gradient-to-br from-gray-800/80 to-gray-900/80 text-gray-100 border-gray-600/30'
                  }`}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                </div>
                
                <span className={`text-xs mt-2 px-2 ${
                  message.sender === 'user' ? 'text-right text-red-300' : 'text-left text-gray-400'
                }`}>
                  {message.timestamp.toLocaleTimeString('pt-BR', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              </div>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex items-start space-x-3 max-w-[85%]">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-700 to-gray-800 border-2 border-gray-600/50 flex items-center justify-center shadow-lg">
                <span className="text-lg">🏁</span>
              </div>
              <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm border border-gray-600/30 px-5 py-3 rounded-2xl shadow-lg">
                <div className="flex items-center space-x-3">
                  <Loader2 className="w-4 h-4 animate-spin text-red-400" />
                  <span className="text-sm text-gray-300">Analisando F1...</span>
                  <div className="flex space-x-1">
                    <div className="w-1 h-1 bg-red-400 rounded-full animate-bounce"></div>
                    <div className="w-1 h-1 bg-red-400 rounded-full animate-bounce delay-100"></div>
                    <div className="w-1 h-1 bg-red-400 rounded-full animate-bounce delay-200"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-6 bg-gradient-to-r from-gray-900 to-black border-t border-red-500/20">
        <div className="flex space-x-3">
          <div className="flex-1 relative">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={finalConfig.placeholderText}
              disabled={isLoading}
              className="w-full px-5 py-4 bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-600/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50 disabled:opacity-50 text-white placeholder-gray-400 text-sm transition-all duration-200"
            />
            {inputValue && (
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              </div>
            )}
          </div>
          
          <button
            onClick={sendMessage}
            disabled={!inputValue.trim() || isLoading}
            className="px-6 py-4 bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:ring-offset-2 focus:ring-offset-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-red-500/25 border border-red-500/30"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex items-center justify-center mt-4 gap-2 text-xs text-gray-500">
          <div className="w-1 h-1 bg-red-500 rounded-full"></div>
          <span>Powered by Claude 3.7 Sonnet</span>
          <div className="w-1 h-1 bg-red-500 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}
