import React from 'react';
import { Briefcase, Calculator, Users } from 'lucide-react';

const SERVICES = [
  {
    id: 'mei',
    name: 'Abertura de MEI e Empresas',
    description: 'Cuidamos de toda a burocracia para você começar a empreender com segurança e rapidez.',
    icon: <Briefcase className="h-6 w-6 text-blue-900" />
  },
  {
    id: 'taxes',
    name: 'Gestão de Impostos',
    description: 'Apuração mensal de tributos, entrega de declarações e planejamento tributário estratégico.',
    icon: <Calculator className="h-6 w-6 text-blue-900" />
  },
  {
    id: 'payroll',
    name: 'Folha de Pagamento',
    description: 'Gestão completa de pró-labore, folha de funcionários, férias, rescisões e encargos trabalhistas.',
    icon: <Users className="h-6 w-6 text-blue-900" />
  }
];

export function Services() {
  return (
    <div className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base font-semibold text-blue-900 tracking-wide uppercase">Nossos Serviços</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Soluções completas para sua tranquilidade
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {SERVICES.map((service) => (
            <div key={service.id} className="pt-6">
              <div className="flow-root bg-white rounded-lg px-6 pb-8 h-full shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                <div className="-mt-6">
                  <div>
                    <span className="inline-flex items-center justify-center p-3 bg-blue-50 rounded-md shadow-sm border border-blue-100">
                      {service.icon}
                    </span>
                  </div>
                  <h3 className="mt-8 text-lg font-medium text-slate-900 tracking-tight">{service.name}</h3>
                  <p className="mt-5 text-base text-slate-600">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

