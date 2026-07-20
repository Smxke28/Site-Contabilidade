import React from 'react';

export function SocialProof() {
  return (
    <div className="bg-blue-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:py-16 sm:px-6 lg:px-8 lg:py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            A contabilidade que impulsiona o seu sucesso
          </h2>
          <p className="mt-3 text-xl text-blue-200 sm:mt-4">
            Números que comprovam nossa eficiência e compromisso com o crescimento sustentável de centenas de empresas.
          </p>
        </div>
        <dl className="mt-10 text-center sm:max-w-3xl sm:mx-auto sm:grid sm:grid-cols-3 sm:gap-8">
          <div className="flex flex-col border-b border-blue-800 p-6 text-center sm:border-0 sm:border-r">
            <dt className="order-2 mt-2 text-lg leading-6 font-medium text-blue-200">
              Clientes Atendidos
            </dt>
            <dd className="order-1 text-5xl font-extrabold text-white">
              +500
            </dd>
          </div>
          <div className="flex flex-col border-t border-b border-blue-800 p-6 text-center sm:border-0 sm:border-l sm:border-r">
            <dt className="order-2 mt-2 text-lg leading-6 font-medium text-blue-200">
              Guias Processadas
            </dt>
            <dd className="order-1 text-5xl font-extrabold text-white">
              10k
            </dd>
          </div>
          <div className="flex flex-col border-t border-blue-800 p-6 text-center sm:border-0 sm:border-l">
            <dt className="order-2 mt-2 text-lg leading-6 font-medium text-blue-200">
              Anos de Mercado
            </dt>
            <dd className="order-1 text-5xl font-extrabold text-white">
              15
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
