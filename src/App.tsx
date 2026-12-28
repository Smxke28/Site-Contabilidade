import { Building2 } from 'lucide-react';
import { Services } from './components/Services';
import { ENDERECO, HORARIO, INSTAGRAM, WHATSAPP } from './config';

const ext = { target: '_blank', rel: 'noreferrer' };

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 h-16 px-4 flex items-center justify-between">
        <span className="flex items-center gap-2 text-xl font-bold text-slate-900"><Building2 className="h-7 w-7 text-blue-900" />Nexus Contábil</span>
        <a href={INSTAGRAM} {...ext} className="text-sm font-medium text-blue-900">Instagram</a>
      </header>
      <main>
        <section className="bg-white px-4 py-24 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900">Contabilidade <span className="text-blue-900">feita para o seu negócio</span></h1>
          <p className="mt-6 text-lg text-slate-600 max-w-xl mx-auto">Abertura de empresas, impostos e folha de pagamento, com atendimento direto em Juiz de Fora.</p>
          <a href={WHATSAPP} {...ext} className="inline-block mt-8 px-8 py-4 rounded-md bg-blue-900 text-white font-medium">Falar com um contador</a>
        </section>
        <Services />
      </main>
      <footer className="bg-slate-900 text-slate-300 text-sm text-center px-4 py-10 space-y-2">
        <p>{ENDERECO}. {HORARIO}.</p>
        <p className="flex justify-center gap-6 text-white"><a href={WHATSAPP} {...ext}>WhatsApp</a><a href={INSTAGRAM} {...ext}>Instagram</a></p>
        <p className="text-slate-500">Nexus Contábil. Site de demonstração, empresa fictícia.</p>
      </footer>
      <a href={WHATSAPP} {...ext} className="fixed bottom-4 right-4 z-50 px-6 py-4 rounded-full bg-emerald-600 text-white font-bold shadow-lg">WhatsApp</a>
    </div>
  );
}
