import { storage } from '@/lib/storage';

/**
 * MMKV-backed storage adapter matching the interface supabase-js expects for session
 * persistence in React Native (async get/set/remove of raw strings, not the JSON-typed
 * wrapper `@/lib/storage` exposes elsewhere in this template).
 */
export const supabaseStorageAdapter = {
  getItem: (key: string): Promise<string | null> => {
    const value = storage.getString(key);
    return Promise.resolve(value ?? null);
  },
  setItem: (key: string, value: string): Promise<void> => {
    storage.set(key, value);
    return Promise.resolve();
  },
  removeItem: (key: string): Promise<void> => {
    storage.remove(key);
    return Promise.resolve();
  },
};
