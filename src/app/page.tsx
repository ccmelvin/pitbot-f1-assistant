import Chatbot from '@/components/Chatbot';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/pit-stop.jpg"
          alt="F1 Pit Stop"
          fill
          className="object-cover opacity-10"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/80 to-black/90"></div>
      </div>

      {/* Subtle Grid Pattern (F1 Style) */}
      <div className="absolute inset-0 z-10 opacity-5">
        <div className="w-full h-full" style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="relative z-20 min-h-screen py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header - F1 Official Style */}
          <div className="text-center mb-16">
            {/* F1 Style Logo/Brand */}
            <div className="mb-8">
              <div className="inline-flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-red-600 rounded-sm flex items-center justify-center">
                  <span className="text-white text-2xl font-black">F1</span>
                </div>
                <div className="text-left">
                  <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-none">
                    PITBOT
                  </h1>
                  <div className="h-1 w-full bg-red-600 mt-1"></div>
                </div>
              </div>
            </div>

            {/* F1 Style Navigation/Tagline */}
            <div className="max-w-4xl mx-auto mb-8">
              <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-semibold text-gray-300 uppercase tracking-wider mb-6">
                <span className="text-red-400">PILOTOS</span>
                <span className="w-1 h-1 bg-gray-500 rounded-full"></span>
                <span>EQUIPES</span>
                <span className="w-1 h-1 bg-gray-500 rounded-full"></span>
                <span>CIRCUITOS</span>
                <span className="w-1 h-1 bg-gray-500 rounded-full"></span>
                <span>ESTATÍSTICAS</span>
                <span className="w-1 h-1 bg-gray-500 rounded-full"></span>
                <span>HISTÓRIA</span>
              </div>
              
              <h2 className="text-xl md:text-2xl font-light text-gray-300 leading-relaxed">
                Seu copiloto inteligente no mundo da Fórmula 1
              </h2>
            </div>

            {/* F1 Style Description */}
            <div className="max-w-3xl mx-auto">
              <p className="text-base md:text-lg text-gray-400 leading-relaxed font-light">
                Acompanhe pilotos, equipes, circuitos e curiosidades com a ajuda de uma IA treinada para entender tudo sobre a F1 — de estatísticas históricas a bastidores da temporada atual.
              </p>
            </div>

            {/* F1 Style Powered By */}
            <div className="mt-8">
              <div className="inline-flex items-center gap-2 bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 px-4 py-2 rounded-full">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-gray-300 text-sm font-medium">Powered by Claude 3.7 Sonnet</span>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Chatbot Section */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                {/* Glow Effect */}
                <div className="absolute -inset-4 bg-gradient-to-r from-red-600/20 to-red-400/20 rounded-2xl blur-xl"></div>
                <div className="relative">
                  <Chatbot />
                </div>
              </div>
            </div>

            {/* Features Section */}
            <div className="space-y-8">
              {/* What I Know Section */}
              <div className="bg-gradient-to-r from-gray-800/40 to-gray-900/40 backdrop-blur-sm border border-gray-600/30 p-8 rounded-2xl">
                <h3 className="text-xl font-bold text-white mb-6 text-center">
                  Sobre o que você quer saber?
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-gray-300">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      <span>Pilotos & Estatísticas</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-300">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span>Equipes & Construtores</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-300">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>Circuitos & Corridas</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-gray-300">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <span>Regulamentos & Regras</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-300">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span>História & Recordes</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-300">
                      <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                      <span>Temporada Atual</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Questions */}
              <div className="bg-gradient-to-r from-red-600/20 to-red-500/10 backdrop-blur-sm border border-red-400/30 p-8 rounded-2xl">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center justify-center gap-3">
                  <span className="text-lg">💬</span>
                  Experimente perguntar
                </h3>
                <div className="space-y-3">
                  {[
                    "Quem é o maior campeão da F1?",
                    "Como funciona o DRS?",
                    "Me conte sobre Ayrton Senna",
                    "Qual é a diferença entre soft e hard tires?",
                    "Como está o campeonato atual?"
                  ].map((question, index) => (
                    <div key={index} className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors cursor-pointer group">
                      <div className="w-1.5 h-1.5 bg-red-500 rounded-full group-hover:bg-red-400 transition-colors"></div>
                      <span className="text-sm">{question}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Call to Action */}
              <div className="text-center">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-red-600/20 to-red-500/20 backdrop-blur-sm border border-red-400/30 px-6 py-3 rounded-full">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-white text-sm font-medium">Pronto para conversar sobre F1!</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer - F1 Official Style */}
          <div className="text-center mt-20 pt-12 border-t border-gray-800">
            <div className="flex items-center justify-center gap-6 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-red-600 rounded-sm flex items-center justify-center">
                  <span className="text-white text-xs font-black">F1</span>
                </div>
                <span className="text-red-400 font-bold text-sm">PITBOT</span>
              </div>
              <div className="h-4 w-px bg-gray-700"></div>
              <span className="text-gray-500 text-sm">Powered by Claude 3.7 Sonnet</span>
            </div>
            <p className="text-gray-600 text-xs uppercase tracking-wider">
              Desenvolvido com Next.js, Tailwind CSS e Amazon Bedrock
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
