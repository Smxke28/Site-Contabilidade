import { Client, ClientDocument } from '../types';
import { INITIAL_CLIENTS, INITIAL_DOCUMENTS } from '../data';

const CLIENTS_KEY = 'nexus_clients_v2';
const DOCS_KEY = 'nexus_docs_v2';

export function getClients(): Client[] {
  const stored = localStorage.getItem(CLIENTS_KEY);
  if (stored) return JSON.parse(stored);
  localStorage.setItem(CLIENTS_KEY, JSON.stringify(INITIAL_CLIENTS));
  return INITIAL_CLIENTS;
}

export function saveClients(clients: Client[]) {
  localStorage.setItem(CLIENTS_KEY, JSON.stringify(clients));
}

export function getDocuments(): ClientDocument[] {
  const stored = localStorage.getItem(DOCS_KEY);
  if (stored) return JSON.parse(stored);
  localStorage.setItem(DOCS_KEY, JSON.stringify(INITIAL_DOCUMENTS));
  return INITIAL_DOCUMENTS;
}

export function saveDocuments(docs: ClientDocument[]) {
  localStorage.setItem(DOCS_KEY, JSON.stringify(docs));
}
