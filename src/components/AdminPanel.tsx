import React, { useState, useEffect } from 'react';
import { Client, ClientDocument } from '../types';
import { getClients, getDocuments } from '../lib/storage';
import { CheckCircle, Clock, AlertCircle, Building2, ChevronDown, ChevronUp } from 'lucide-react';

export function AdminPanel() {
  const [clients, setClients] = useState<Client[]>([]);
  const [documents, setDocuments] = useState<ClientDocument[]>([]);
  const [expandedClient, setExpandedClient] = useState<string | null>(null);

  useEffect(() => {
    setClients(getClients());
    setDocuments(getDocuments());
  }, []);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'new':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">Novo</span>;
      case 'in_progress':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">Em andamento</span>;
      case 'active':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">Ativo</span>;
      default:
        return null;
    }
  };

  const toggleClient = (clientId: string) => {
    setExpandedClient(expandedClient === clientId ? null : clientId);
  };

  return (
    <div className="max-w-6xl mx-auto mt-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Painel do Escritório</h1>
        <p className="text-slate-600 mt-2 text-sm">Visão geral da carteira de clientes e status das obrigações.</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Cliente
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Contato
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Onboarding
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Pendências
                </th>
                <th scope="col" className="relative px-6 py-3">
                  <span className="sr-only">Ações</span>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {clients.map((client) => {
                const clientDocs = documents.filter(d => d.clientId === client.id);
                const pendingCount = clientDocs.filter(d => d.status === 'pending').length;
                const isExpanded = expandedClient === client.id;

                return (
                  <React.Fragment key={client.id}>
                    <tr className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 bg-slate-100 rounded-full flex items-center justify-center">
                            <Building2 className="h-5 w-5 text-slate-500" />
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-slate-900">{client.companyName}</div>
                            <div className="text-sm text-slate-500">{client.cnpj}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-slate-900">{client.name}</div>
                        <div className="text-sm text-slate-500">{client.email}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusBadge(client.onboardingStatus)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {pendingCount > 0 ? (
                          <span className="inline-flex items-center text-sm font-medium text-amber-600">
                            <AlertCircle className="h-4 w-4 mr-1" />
                            {pendingCount} documento(s)
                          </span>
                        ) : (
                          <span className="inline-flex items-center text-sm font-medium text-emerald-600">
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Tudo ok
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button 
                          onClick={() => toggleClient(client.id)}
                          className="text-blue-900 hover:text-blue-700 flex items-center ml-auto"
                        >
                          Detalhes
                          {isExpanded ? <ChevronUp className="h-4 w-4 ml-1" /> : <ChevronDown className="h-4 w-4 ml-1" />}
                        </button>
                      </td>
                    </tr>
                    {isExpanded && (
                      <tr>
                        <td colSpan={5} className="bg-slate-50 px-6 py-4">
                          <h4 className="text-sm font-semibold text-slate-900 mb-3">Documentos e Obrigações</h4>
                          {clientDocs.length === 0 ? (
                            <p className="text-sm text-slate-500">Nenhum documento registrado.</p>
                          ) : (
                            <ul className="space-y-3">
                              {clientDocs.map(doc => (
                                <li key={doc.id} className="flex items-center justify-between bg-white p-3 rounded-md border border-slate-200 shadow-sm">
                                  <div className="flex items-center">
                                    {doc.status === 'pending' ? (
                                      <Clock className="h-5 w-5 text-amber-500 mr-3" />
                                    ) : (
                                      <CheckCircle className="h-5 w-5 text-emerald-500 mr-3" />
                                    )}
                                    <div>
                                      <p className="text-sm font-medium text-slate-900">{doc.title}</p>
                                      <p className="text-xs text-slate-500">
                                        Ref: {doc.month} • Venc: {new Date(doc.dueDate).toLocaleDateString('pt-BR')}
                                      </p>
                                    </div>
                                  </div>
                                  <span className="text-xs font-medium">
                                    {doc.status === 'pending' ? (
                                      <span className="text-amber-700 bg-amber-50 px-2 py-1 rounded">Aguardando cliente</span>
                                    ) : (
                                      <span className="text-emerald-700 bg-emerald-50 px-2 py-1 rounded">Recebido</span>
                                    )}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
