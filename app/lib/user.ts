// user.js
// Helper functions for managing credentials in localStorage

import { v4 as uuidv4 } from 'uuid'; // for generating unique IDs

const STORAGE_KEY = 'vault_credentials';

export interface Credential {
  id: string;
  website: string;
  username: string;
  email: string;
  password: string;
  notes: string;
  createdAt: string;
  lastModified: string;
}

/** Get all credentials from localStorage */
export function getCredentials(): Credential[] {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

/** Save all credentials to localStorage */
function saveCredentials(credentials: Credential[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(credentials));
}

/** Add a new credential */
export function addCredential(credential: Omit<Credential, 'id' | 'createdAt' | 'lastModified'>) {
  const all = getCredentials();
  const newCred: Credential = {
    id: uuidv4(),
    ...credential,
    createdAt: new Date().toISOString(),
    lastModified: new Date().toISOString(),
  };
  all.push(newCred);
  saveCredentials(all);
  return newCred;
}

/** Update an existing credential by id */
export function updateCredential(id: string, updates: Partial<Omit<Credential, 'id' | 'createdAt'>>) {
  const all = getCredentials();
  const index = all.findIndex(c => c.id === id);
  if (index === -1) throw new Error('Credential not found');

  all[index] = {
    ...all[index],
    ...updates,
    lastModified: new Date().toISOString(),
  };

  saveCredentials(all);
  return all[index];
}

/** Delete a credential by id */
export function deleteCredential(id: string) {
  const all = getCredentials();
  const filtered = all.filter(c => c.id !== id);
  saveCredentials(filtered);
  return filtered;
}

/** Search credentials by query (website, username, email) */
export function searchCredentials(query: string): Credential[] {
  const all = getCredentials();
  return all.filter(c =>
    c.website.toLowerCase().includes(query.toLowerCase()) ||
    c.username.toLowerCase().includes(query.toLowerCase()) ||
    c.email.toLowerCase().includes(query.toLowerCase())
  );
}

/** Example usage:

import { addCredential, getCredentials, updateCredential, deleteCredential } from './user';

const newCred = addCredential({ website: 'github.com', username: 'johndoe', email: 'john@example.com', password: '123', notes: '' });
const all = getCredentials();
const updated = updateCredential(newCred.id, { password: '456' });
const remaining = deleteCredential(newCred.id);

*/
