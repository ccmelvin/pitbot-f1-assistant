export interface Message {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  isLoading?: boolean;
}

export interface ChatSession {
  sessionId: string;
  messages: Message[];
  isActive: boolean;
}

export interface LexResponse {
  messages?: Array<{
    content: string;
    contentType: string;
  }>;
  sessionState?: {
    intent?: {
      name: string;
      state: string;
    };
  };
}

export interface BedrockRequest {
  prompt: string;
  maxTokens?: number;
  temperature?: number;
  topP?: number;
}

export interface BedrockResponse {
  completion: string;
  stop_reason?: string;
}

export interface ChatbotConfig {
  botName: string;
  welcomeMessage: string;
  placeholderText: string;
  maxMessages: number;
  enableTypingIndicator: boolean;
}

export interface Intent {
  name: string;
  description: string;
  sampleUtterances: string[];
  requiresBedrockResponse: boolean;
}
