import type { Note, Task } from './db';
import { allNotes, allTasks, replaceAllData } from './db';
import { deriveVaultKey, encryptText, decryptText } from './crypto';
import { supabase } from './supabase';

type Snapshot = { notes: Note[]; tasks: Task[]; exportedAt: number };
type EncryptedRow = { user_id: string; salt: string; iv: string; ciphertext: string; schema_version: number; updated_at: string };
const toB64 = (bytes: number[]) => btoa(String.fromCharCode(...bytes));
const fromB64 = (value: string) => Array.from(atob(value), c => c.charCodeAt(0));

function requireClient() { if (!supabase) throw new Error('Supabase is not configured. Add the VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY environment variables.'); return supabase; }

export async function signIn(email: string, password: string) {
  const { data, error } = await requireClient().auth.signInWithPassword({ email, password });
  if (error) throw error; return data.user;
}
export async function signUp(email: string, password: string) {
  const { data, error } = await requireClient().auth.signUp({ email, password });
  if (error) throw error; return data.user;
}
export async function signOut() { const { error } = await requireClient().auth.signOut(); if (error) throw error; }
export async function currentUser() { const { data, error } = await requireClient().auth.getUser(); if (error) throw error; return data.user; }

// Explicit manual snapshot upload. Data is encrypted before Supabase receives it.
export async function pushEncryptedSnapshot(encryptionPassphrase: string) {
  const client = requireClient();
  const user = await currentUser();
  if (!user) throw new Error('Sign in before syncing.');
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await deriveVaultKey(encryptionPassphrase, salt);
  const snapshot: Snapshot = { notes: await allNotes(), tasks: await allTasks(), exportedAt: Date.now() };
  const encrypted = await encryptText(JSON.stringify(snapshot), key);
  const row: EncryptedRow = { user_id: user.id, salt: toB64(Array.from(salt)), iv: toB64(encrypted.iv), ciphertext: toB64(encrypted.ciphertext), schema_version: 1, updated_at: new Date().toISOString() };
  const { error } = await client.from('vault_snapshots').upsert(row, { onConflict: 'user_id' });
  if (error) throw error;
}

// Pull replaces local data only after the snapshot has authenticated and decrypted successfully.
export async function pullEncryptedSnapshot(encryptionPassphrase: string) {
  const client = requireClient();
  const user = await currentUser();
  if (!user) throw new Error('Sign in before syncing.');
  const { data, error } = await client.from('vault_snapshots').select('salt,iv,ciphertext,schema_version').eq('user_id', user.id).single();
  if (error) throw error;
  if (data.schema_version !== 1) throw new Error('Unsupported vault snapshot version.');
  const key = await deriveVaultKey(encryptionPassphrase, new Uint8Array(fromB64(data.salt)));
  const plaintext = await decryptText({ iv: fromB64(data.iv), ciphertext: fromB64(data.ciphertext) }, key);
  const snapshot = JSON.parse(plaintext) as Snapshot;
  if (!Array.isArray(snapshot.notes) || !Array.isArray(snapshot.tasks)) throw new Error('The decrypted snapshot has an invalid format.');
  await replaceAllData(snapshot.notes, snapshot.tasks);
}
