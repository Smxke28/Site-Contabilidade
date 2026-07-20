import React from 'react';
import { ArrowRight, FileText, PieChart, Users, TrendingUp, CheckCircle, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onContactClick: () => void;
}

export function Hero({ onContactClick }: HeroProps) {
  return (
    <div className="relative bg-white overflow-hidden border-b border-slate-200">
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32 pt-10 sm:pt-16 lg:pt-20 px-4 sm:px-6 lg:px-8">
          <main className="mx-auto max-w-7xl sm:mt-12 md:mt-16 lg:mt-20 xl:mt-28">
            <div className="sm:text-center lg:text-left">
              <h1 className="text-4xl tracking-tight font-extrabold text-slate-900 sm:text-5xl md:text-6xl">
                <span className="block xl:inline">Contabilidade digital</span>{' '}
                <span className="block text-blue-900 xl:inline">feita para o seu negócio</span>
              </h1>
              <p className="mt-3 text-base text-slate-600 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                Esqueça a burocracia e as mensagens perdidas no WhatsApp. Oferecemos uma plataforma própria para gestão dos seus documentos e um time de especialistas sempre à disposição.
              </p>
              <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                <div className="rounded-md shadow">
                  <button
                    onClick={onContactClick}
                    className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-900 hover:bg-blue-800 md:py-4 md:text-lg transition-colors"
                  >
                    Falar com Contador
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </button>
                </div>
              </div>
              
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-slate-100">
                <div className="flex items-center text-sm text-slate-600">
                  <FileText className="h-5 w-5 text-blue-900 mr-2 flex-shrink-0" />
                  <span>Portal Exclusivo</span>
                </div>
                <div className="flex items-center text-sm text-slate-600">
                  <PieChart className="h-5 w-5 text-blue-900 mr-2 flex-shrink-0" />
                  <span>Gestão Tributária</span>
                </div>
                <div className="flex items-center text-sm text-slate-600">
                  <Users className="h-5 w-5 text-blue-900 mr-2 flex-shrink-0" />
                  <span>Atendimento Humano</span>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
      
      {/* Elemento Gráfico Decorativo / Infográfico em vez de foto de pessoa */}
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2 bg-slate-50 hidden lg:flex items-center justify-center p-12">
        <div className="relative w-full max-w-lg">
          {/* Main Card */}
          <div className="bg-white rounded-xl shadow-xl border border-slate-100 p-6 relative z-20 transform translate-x-8 -translate-y-4">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">Saúde Financeira</h3>
                <p className="text-xs text-slate-500">Últimos 30 dias</p>
              </div>
              <span className="inline-flex items-center justify-center p-2 bg-emerald-50 rounded-lg">
                <TrendingUp className="h-5 w-5 text-emerald-600" />
              </span>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center mr-3">
                    <FileText className="h-4 w-4 text-blue-900" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">Impostos Apurados</p>
                    <p className="text-xs text-slate-500">Documentação em dia</p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-emerald-600">Regular</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center mr-3">
                    <Users className="h-4 w-4 text-blue-900" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">Folha de Pagamento</p>
                    <p className="text-xs text-slate-500">12 Funcionários</p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-emerald-600">Processado</span>
              </div>
            </div>
            
            <div className="mt-6 pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Carga Tributária Efetiva</span>
                <span className="font-semibold text-slate-900">12.5%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2 mt-2">
                <div className="bg-blue-900 h-2 rounded-full" style={{ width: '65%' }}></div>
              </div>
            </div>
          </div>
          
          {/* Background Card */}
          <div className="absolute top-12 -left-4 w-72 bg-white rounded-xl shadow-md border border-slate-200 p-5 z-10 opacity-90">
            <div className="flex items-center space-x-3 mb-3">
              <ShieldCheck className="h-6 w-6 text-emerald-500" />
              <h4 className="text-sm font-medium text-slate-900">Conformidade Legal</h4>
            </div>
            <div className="flex items-center space-x-2 text-xs text-slate-500">
              <CheckCircle className="h-4 w-4 text-emerald-500" />
              <span>Certidões Negativas OK</span>
            </div>
          </div>
          
          {/* Decorative Pattern */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-50 rounded-full opacity-50 blur-2xl z-0"></div>
          <div className="absolute -bottom-10 left-10 w-40 h-40 bg-slate-200 rounded-full opacity-50 blur-2xl z-0"></div>
        </div>
      </div>
    </div>
  );
}

