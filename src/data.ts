import { Client, ClientDocument } from './types';

export const INITIAL_CLIENTS: Client[] = [
  {
    id: 'c1',
    name: 'Carlos Mendes',
    companyName: 'Mendes Tecnologia Ltda',
    cnpj: '12.345.678/0001-90',
    email: 'carlos@mendes.com.br',
    onboardingStatus: 'active',
  },
  {
    id: 'c2',
    name: 'Ana Souza',
    companyName: 'Ana Souza Consultoria',
    cnpj: '98.765.432/0001-10',
    email: 'ana@souza.com.br',
    onboardingStatus: 'in_progress',
  },
  {
    id: 'c3',
    name: 'Roberto Alves',
    companyName: 'Padaria Pão Quente',
    cnpj: '45.678.901/0001-23',
    email: 'roberto@paoquente.com.br',
    onboardingStatus: 'new',
  }
];

export const INITIAL_DOCUMENTS: ClientDocument[] = [
  {
    id: 'd1',
    clientId: 'c1',
    title: 'Notas Fiscais de Serviço (NFS-e)',
    month: '07/2026',
    status: 'pending',
    dueDate: '2026-08-05',
  },
  {
    id: 'd2',
    clientId: 'c1',
    title: 'Extrato Bancário Mensal',
    month: '06/2026',
    status: 'received',
    uploadedAt: '2026-07-02T10:00:00Z',
    dueDate: '2026-07-05',
  },
  {
    id: 'd3',
    clientId: 'c2',
    title: 'Contrato Social',
    month: '-',
    status: 'pending',
    dueDate: '2026-07-20',
  },
  {
    id: 'd4',
    clientId: 'c2',
    title: 'Comprovante de Endereço',
    month: '-',
    status: 'pending',
    dueDate: '2026-07-20',
  }
];

