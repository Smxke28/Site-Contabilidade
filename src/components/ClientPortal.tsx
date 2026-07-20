import React, { useState, useEffect } from 'react';
import { Client, ClientDocument } from '../types';
import { getClients, getDocuments, saveDocuments } from '../lib/storage';
import { UploadCloud, CheckCircle, Clock, FileText, UserCircle } from 'lucide-react';

export function ClientPortal() {
  const [clients, setClients] = useState<Client[]>([]);
  const [activeClient, setActiveClient] = useState<Client | null>(null);
  const [documents, setDocuments] = useState<ClientDocument[]>([]);
  const [isUploading, setIsUploading] = useState<string | null>(null);

  useEffect(() => {
    setClients(getClients());
    setDocuments(getDocuments());
  }, []);

  const handleLogin = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const client = clients.find(c => c.id === e.target.value);
    setActiveClient(client || null);
  };

  const handleUpload = (docId: string) => {
    setIsUploading(docId);
    // Simulate upload delay
    setTimeout(() => {
      const updatedDocs = documents.map(d => 
        d.id === docId 
          ? { ...d, status: 'received' as const, uploadedAt: new Date().toISOString() } 
          : d
      );
      setDocuments(updatedDocs);
      saveDocuments(updatedDocs);
      setIsUploading(null);
    }, 1500);
  };

  if (!activeClient) {
    return (
      <div className="max-w-md mx-auto mt-20 p-6 bg-white rounded-lg shadow-sm border border-slate-200">
        <div className="text-center mb-8">
          <UserCircle className="h-12 w-12 text-blue-900 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-slate-900">Acesso ao Portal</h2>
          <p className="text-slate-600 mt-2 text-sm">Selecione uma conta para simular o login do cliente.</p>
        </div>
        <select
          className="w-full border-slate-300 rounded-md shadow-sm focus:border-blue-900 focus:ring-blue-900 py-3 px-4 border bg-white"
          onChange={handleLogin}
          defaultValue=""
        >
          <option value="" disabled>Selecione um cliente...</option>
          {clients.map(c => (
            <option key={c.id} value={c.id}>{c.companyName} ({c.name})</option>
          ))}
        </select>
      </div>
    );
  }

  const clientDocs = documents.filter(d => d.clientId === activeClient.id);
  const pendingDocs = clientDocs.filter(d => d.status === 'pending');
  const receivedDocs = clientDocs.filter(d => d.status === 'received');

  return (
    <div className="max-w-5xl mx-auto mt-8 px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Olá, {activeClient.name}</h1>
          <p className="text-slate-600">{activeClient.companyName}</p>
        </div>
        <button 
          onClick={() => setActiveClient(null)}
          className="text-sm font-medium text-slate-500 hover:text-slate-900"
        >
          Sair
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Pending Documents */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
          <div className="bg-amber-50 px-6 py-4 border-b border-amber-100 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-amber-900 flex items-center">
              <Clock className="h-5 w-5 mr-2" />
              Pendências
            </h2>
            <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
              {pendingDocs.length}
            </span>
          </div>
          <div className="divide-y divide-slate-100">
            {pendingDocs.length === 0 ? (
              <div className="p-6 text-center text-slate-500 text-sm">Nenhuma pendência. Tudo certo!</div>
            ) : (
              pendingDocs.map(doc => (
                <div key={doc.id} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-medium text-slate-900">{doc.title}</h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Ref: {doc.month} • Vencimento: {new Date(doc.dueDate).toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                  <button
                    onClick={() => handleUpload(doc.id)}
                    disabled={isUploading === doc.id}
                    className="inline-flex items-center justify-center px-4 py-2 border border-blue-900 rounded-md shadow-sm text-sm font-medium text-blue-900 bg-white hover:bg-blue-50 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isUploading === doc.id ? (
                      'Enviando...'
                    ) : (
                      <>
                        <UploadCloud className="h-4 w-4 mr-2" />
                        Enviar Arquivo
                      </>
                    )}
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Received Documents */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
          <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center">
            <CheckCircle className="h-5 w-5 mr-2 text-emerald-600" />
            <h2 className="text-lg font-semibold text-slate-900">Documentos Entregues</h2>
          </div>
          <div className="divide-y divide-slate-100">
            {receivedDocs.length === 0 ? (
              <div className="p-6 text-center text-slate-500 text-sm">Nenhum documento enviado ainda.</div>
            ) : (
              receivedDocs.map(doc => (
                <div key={doc.id} className="p-6 flex items-start">
                  <FileText className="h-5 w-5 text-slate-400 mr-3 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-medium text-slate-900">{doc.title}</h3>
                    <p className="text-xs text-slate-500 mt-1">Ref: {doc.month}</p>
                    <p className="text-xs text-emerald-600 mt-1 flex items-center">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Recebido em {new Date(doc.uploadedAt!).toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
